# /// script
# requires-python = ">=3.10"
# dependencies = ["pyarrow>=18", "PyYAML>=6", "requests>=2.32", "jsonschema>=4.18"]
# ///
"""Verify the GSM8K author card against immutable official files."""
import argparse
from dataclasses import asdict, dataclass, replace
from datetime import datetime, timezone
from fnmatch import fnmatchcase
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from uuid import uuid4

from jsonschema import Draft202012Validator
import pyarrow as pa
import pyarrow.parquet as pq
import requests
import yaml


ROOT = Path(__file__).resolve().parents[1]
RESULT_CONTRACT = Draft202012Validator(json.loads((ROOT / "scripts/verification/verification-result.schema.json").read_bytes()))
HF_REPO = "openai/gsm8k"
GH_REPO = "openai/grade-school-math"
TEST_PATH = "grade_school_math/data/test.jsonl"
SCORE_PATH = "grade_school_math/dataset.py"
SPLITS = [(config, split) for config in ("main", "socratic") for split in ("train", "test")]
# The exact upstream file and Chinese explanation reviewed together in the pilot.
REVIEWED_CODE = "c22b81bccaaebfd1123be296e8b3c3dca3ddc704c46b70bf4a50603bb627e197"
REVIEWED_DESCRIPTION = "fe0d815b3d382b1a99a64d6abb242e4fc89d1da4cfe1e7ff79f8648f574fadb8"


def project_pilot_card(body: bytes, samples: bytes):
    completed = subprocess.run(
        ["node", "--import", "tsx", "--input-type=module", "--eval", """
import { readFileSync } from "node:fs";
import { projectBenchmark } from "./scripts/benchmark-entry.ts";
import { benchmarkSampleFileSchema } from "./scripts/benchmark-samples.ts";
const [card, examples] = JSON.parse(readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(projectBenchmark(card, benchmarkSampleFileSchema.parse(examples))));
"""],
        cwd=ROOT,
        input=b"[" + body + b"," + samples + b"]",
        capture_output=True,
    )
    if completed.returncode:
        raise ValueError(completed.stderr.decode("utf-8", errors="replace").strip())
    return json.loads(completed.stdout)


@dataclass(frozen=True)
class EvidenceIdentity:
    provider: str
    repository: str
    revision: str
    filePath: str

    def url(self):
        if self.provider == "huggingface":
            return f"https://huggingface.co/datasets/{self.repository}/resolve/{self.revision}/{self.filePath}"
        return f"https://raw.githubusercontent.com/{self.repository}/{self.revision}/{self.filePath}"


def download(identity):
    response = requests.get(identity.url(), timeout=(10, 45))
    response.raise_for_status()
    return response.content


class VerificationContext:
    def __init__(self, reader=download):
        self.reader = reader
        self.cache = {}
        self.evidence = {}

    def read(self, identity):
        key = identity.url()
        if identity not in self.cache:
            self.evidence[key] = asdict(identity)
            data = self.reader(identity)
            self.cache[identity] = data
            self.evidence[key].update(sha256=sha256(data).hexdigest(), bytes=len(data))
        return self.cache[identity]


def pinned(urls, provider, path):
    repo = HF_REPO if provider == "huggingface" else GH_REPO
    base = f"https://huggingface.co/datasets/{repo}/resolve/" if provider == "huggingface" else f"https://github.com/{repo}/blob/"
    pattern = re.escape(base) + r"([a-f0-9]{40})/" + re.escape(path)
    revisions = {match[1] for url in urls if (match := re.fullmatch(pattern, url))}
    if len(revisions) != 1:
        raise ValueError(f"Expected exactly one registered, immutable {repo}/{path} reference")
    return EvidenceIdentity(provider, repo, revisions.pop(), path)


def result(field, status, claim, observed, evidence, reason=None):
    finding = dict(field=field, status=status, claim=claim, observed=observed,
                   evidence=[item.url() for item in evidence], reason=reason)
    RESULT_CONTRACT.validate(finding)
    return finding


def compare(field, expected, observed, evidence, reason):
    passed = expected == observed
    return result(field, "passed" if passed else "failed", expected, observed, evidence,
                  None if passed else reason)


def dataset_checks(card, ctx, registered):
    profile = card["dataProfile"]
    readme = pinned(registered.intersection(profile["sourceUrls"]), "huggingface", "README.md")
    try:
        metadata = yaml.safe_load(ctx.read(readme).decode().split("---", 2)[1])
        patterns = {(config["config_name"], item["split"]): item["path"]
                    for config in metadata["configs"] for item in config["data_files"]}
        declared = {(info["config_name"], s["name"]): s["num_examples"]
                    for info in metadata["dataset_info"] for s in info["splits"]}
    except (OSError, ValueError, IndexError, KeyError, TypeError, yaml.YAMLError) as exc:
        yield result("dataProfile.sourceUrls", "insufficient", "fixed dataset manifest", str(exc), [readme], "MANIFEST_UNAVAILABLE")
        return

    counts = {}
    for config, split in SPLITS:
        key = (config, split)
        label = f"{config}/{split}"
        field = f"dataProfile.scale[{label}]"
        lines = [line for line in profile["scale"] if line.startswith(label + "：")]
        match = re.fullmatch(re.escape(label) + r"：(\d+) 条（([a-z0-9/-]+\.parquet)）", lines[0]) if len(lines) == 1 else None
        if not match:
            yield result(field, "failed", lines, "one count and file path required", [readme], "INVALID_CLAIM")
            continue
        expected, path = int(match[1]), match[2]
        # The pilot supports a complete single shard for each of the four fixed splits.
        # A future multi-shard layout needs its full file list before it can be counted.
        if key not in patterns or key not in declared:
            yield result(field, "insufficient", label, "split absent from manifest", [readme], "UNKNOWN_SPLIT")
            continue
        if not fnmatchcase(path, patterns[key]) or path != label + "-00000-of-00001.parquet":
            yield result(field, "failed", path, patterns[key], [readme], "SOURCE_IDENTITY_MISMATCH")
            continue
        file = replace(readme, filePath=path)
        try:
            parquet = pq.ParquetFile(pa.BufferReader(ctx.read(file)))
            if not {"question", "answer"} <= set(parquet.schema_arrow.names):
                raise ValueError("missing question or answer column")
            count = sum(batch.num_rows for batch in parquet.iter_batches(columns=["question", "answer"]))
        except (OSError, ValueError, pa.ArrowException) as exc:
            yield result(field, "insufficient", expected, str(exc), [readme, file], "DATA_UNAVAILABLE")
            continue
        counts[key] = count
        if count != declared[key]:
            yield result(field, "conflicted", expected, {"file": count, "manifest": declared[key]}, [readme, file], "SOURCE_CONFLICT")
        else:
            yield compare(field, expected, count, [readme, file], "COUNT_MISMATCH")
    totals = re.findall(r"main 配置合计 (\d+) 题", profile["summary"])
    if all(("main", split) in counts for split in ("train", "test")):
        files = [replace(readme, filePath=f"main/{split}-00000-of-00001.parquet") for split in ("train", "test")]
        yield compare("dataProfile.summary[main]", int(totals[0]) if len(totals) == 1 else None,
                      counts["main", "train"] + counts["main", "test"], files, "TOTAL_MISMATCH")
    else:
        yield result("dataProfile.summary[main]", "insufficient", profile["summary"], None,
                     [readme], "MISSING_VERIFIED_SPLIT")


def fingerprints(question, answer):
    """Keep per-field digests instead of repeating the sample in its audit history."""
    return {key: sha256(value.encode()).hexdigest()
            for key, value in (("question", question), ("answer", answer))}


def sample_checks(card, ctx, registered):
    file = pinned(registered.intersection(card["sampleAccess"]["sourceUrls"]), "github", TEST_PATH)
    base = f"https://github.com/{GH_REPO}/blob/{file.revision}/{TEST_PATH}"
    samples = card["sampleSet"]["samples"]
    if not samples:
        yield result("sampleSet.samples", "failed", [], "no author samples to verify", [], "EMPTY_SAMPLE_SET")
        return
    try:
        rows = [json.loads(line) for line in ctx.read(file).splitlines()]
    except (OSError, ValueError) as exc:
        yield result("sampleSet.samples", "insufficient", [s["id"] for s in samples], str(exc), [file], "SAMPLES_UNAVAILABLE")
        return
    for sample in samples:
        field = f"sampleSet.samples[{sample['id']}]"
        match = re.fullmatch(re.escape(base) + r"#L([1-9]\d*)", sample["source"])
        if not match or sample["split"] != "test" or int(match[1]) > len(rows):
            yield result(field, "failed", {"source": sample["source"], "split": sample["split"]},
                         {"source": base, "split": "test", "lines": len(rows)}, [file], "SOURCE_IDENTITY_MISMATCH")
            continue
        line = int(match[1])
        source = rows[line - 1]
        if not isinstance(source, dict) or not all(isinstance(source.get(k), str) for k in ("question", "answer")):
            yield result(field, "insufficient", sample["source"], {"line": line}, [file], "INVALID_SOURCE_RECORD")
            continue
        observed = fingerprints(source["question"], source["answer"])
        claim = {"line": line, "raw": fingerprints(sample["raw"]["question"], sample["raw"]["answer"]),
                 "display": fingerprints(sample["prompt"], sample["answer"])}
        yield compare(field, claim, {"line": line, "raw": observed, "display": observed}, [file], "RECORD_MISMATCH")


def score_checks(card, ctx, registered):
    metric = card["metric"]
    file = pinned(registered.intersection(metric["sourceUrls"]), "github", SCORE_PATH)
    claim = {"sourceSHA256": REVIEWED_CODE, "descriptionSHA256": REVIEWED_DESCRIPTION,
             "name": "正确率", "direction": "higher"}
    try:
        source = ctx.read(file)
    except OSError as exc:
        yield result("metric", "insufficient", claim, str(exc), [file], "CODE_UNAVAILABLE")
        return
    observed = {"sourceSHA256": sha256(source).hexdigest(), "descriptionSHA256": sha256(metric["description"].encode()).hexdigest(),
                "name": metric["name"], "direction": metric["direction"]}
    matches = claim == observed
    yield result("metric", "passed" if matches else "insufficient", claim, observed, [file],
                 None if matches else "SCORE_REVIEW_REQUIRED")


def verify(card, ctx):
    if card["id"] != "gsm8k":
        raise ValueError("Expected GSM8K author card")
    registered = {source["url"] for source in card["sources"]}
    findings = []
    for field, check in [("dataProfile", dataset_checks), ("sampleSet", sample_checks), ("metric", score_checks)]:
        try:
            findings.extend(check(card, ctx, registered))
        except (KeyError, IndexError, ValueError, TypeError, AttributeError) as exc:
            findings.append(result(field, "failed", "valid GSM8K input and pinned references", str(exc), [], "INVALID_INPUT"))
    return findings


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--card", type=Path, default=ROOT / "content/benchmarks/gsm8k/benchmark.json")
    parser.add_argument("--reports", type=Path, default=ROOT / "artifacts/verification/gsm8k")
    args = parser.parse_args()
    ctx = VerificationContext()
    now = datetime.now(timezone.utc)
    run_id = now.strftime("%Y%m%dT%H%M%SZ-") + uuid4().hex
    card_hash = sample_hash = None
    try:
        body = args.card.read_bytes()
        card_hash = sha256(body).hexdigest()
        samples = args.card.with_name("samples.json").read_bytes()
        sample_hash = sha256(samples).hexdigest()
        findings = verify(project_pilot_card(body, samples), ctx)
    except (OSError, ValueError, KeyError, TypeError) as exc:
        findings = [result("card", "failed", "readable GSM8K JSON", str(exc), [], "INVALID_INPUT")]
    report = dict(runId=run_id, startedAt=now.isoformat(), benchmarkId="gsm8k", cardSHA256=card_hash, samplesSHA256=sample_hash,
                  verifierSHA256=sha256(Path(__file__).read_bytes()).hexdigest(), evidence=ctx.evidence, results=findings)
    args.reports.mkdir(parents=True, exist_ok=True)
    path = args.reports / f"{run_id}.json"
    temporary = path.with_suffix(".tmp")
    with temporary.open("x", encoding="utf-8") as stream:
        json.dump(report, stream, ensure_ascii=False, indent=2)
    temporary.replace(path)
    for item in findings:
        print(item["status"], item["field"], item["reason"] or "")
    print(path)
    return int(any(item["status"] != "passed" for item in findings))


if __name__ == "__main__":
    raise SystemExit(main())
