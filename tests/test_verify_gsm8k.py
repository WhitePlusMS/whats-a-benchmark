"""Offline regression cases for the separate GSM8K verification command."""
import copy
import json
import unittest

import pyarrow as pa
import pyarrow.parquet as pq
import yaml

from scripts import verify_gsm8k as pilot


class VerificationTests(unittest.TestCase):
    def setUp(self):
        self.card = pilot.project_pilot_card(
            (pilot.ROOT / "content/benchmarks/gsm8k/benchmark.json").read_bytes(),
            (pilot.ROOT / "content/benchmarks/gsm8k/samples.json").read_bytes(),
        )
        self.card["dataProfile"]["scale"] = [
            f"{c}/{s}：2 条（{c}/{s}-00000-of-00001.parquet）" for c, s in pilot.SPLITS
        ]
        self.card["dataProfile"]["summary"] = "测试 main 配置合计 4 题。"
        metadata = {"configs": [], "dataset_info": []}
        for config in ("main", "socratic"):
            metadata["configs"].append({"config_name": config, "data_files": [
                {"split": s, "path": f"{config}/{s}-*"} for s in ("train", "test")]})
            metadata["dataset_info"].append({"config_name": config, "splits": [
                {"name": s, "num_examples": 2} for s in ("train", "test")]})
        self.files = {"README.md": ("---\n" + yaml.safe_dump(metadata) + "---\n").encode()}
        for config, split in pilot.SPLITS:
            data = pa.table({"question": [config, split], "answer": ["a", "b"]})
            buf = pa.BufferOutputStream()
            pq.write_table(data, buf)
            self.files[f"{config}/{split}-00000-of-00001.parquet"] = buf.getvalue().to_pybytes()
        samples = self.card["sampleSet"]["samples"]
        rows = [dict(question="unused", answer="unused") for _ in range(19)]
        for s in samples:
            rows[int(s["source"].split("#L")[1])-1] = s["raw"]
        self.files[pilot.TEST_PATH] = b"\n".join(json.dumps(r).encode() for r in rows)
        self.files[pilot.SCORE_PATH] = b"unreviewed source"
        self.reads = []

    def read(self, identity):
        self.reads.append(identity)
        return self.files[identity.filePath]

    def results(self):
        findings = pilot.verify(self.card, pilot.VerificationContext(self.read))
        return {r["field"]: r for r in findings}

    def test_counts_samples_cache_and_unreviewed_score(self):
        original = copy.deepcopy(self.card)
        results = self.results()
        self.assertEqual(len(results), 13)
        self.assertTrue(all(r["status"] == "passed" for k, r in results.items() if k != "metric"))
        self.assertEqual(results["metric"]["reason"], "SCORE_REVIEW_REQUIRED")
        self.assertEqual(sum(x.filePath == pilot.TEST_PATH for x in self.reads), 1)
        self.assertEqual(self.card, original)

    def test_wrong_count_equal_count_wrong_file_and_wrong_line(self):
        scale = self.card["dataProfile"]["scale"]
        scale[0] = scale[0].replace("2 条", "3 条")
        scale[1] = scale[1].replace("（main/test", "（socratic/test")
        self.card["sampleSet"]["samples"][0]["source"] = self.card["sampleSet"]["samples"][0]["source"].replace("#L1", "#L2")
        results = self.results()
        self.assertEqual(results["dataProfile.scale[main/train]"]["reason"], "COUNT_MISMATCH")
        self.assertEqual(results["dataProfile.scale[main/test]"]["reason"], "SOURCE_IDENTITY_MISMATCH")
        self.assertEqual(results["dataProfile.summary[main]"]["status"], "insufficient")
        self.assertEqual(results["sampleSet.samples[0]"]["reason"], "RECORD_MISMATCH")

    def test_recomputed_count_wrong_source_and_unresolved_claims_share_one_result_shape(self):
        field = "dataProfile.scale[main/test]"
        counted = self.results()[field]
        scale = self.card["dataProfile"]["scale"]
        scale[1] = scale[1].replace("（main/test", "（socratic/test")
        wrong_source = self.results()[field]

        record_path = pilot.ROOT / "scripts/verification/verification-results/arc-agi-2.json"
        record = json.loads(record_path.read_bytes())
        self.assertEqual((record["benchmarkId"], record["method"]), ("arc-agi-2", "manual_source_review"))
        conflict, = record["results"]
        findings = [counted, wrong_source, conflict]
        for item in findings:
            self.assertEqual(set(item), {"field", "status", "claim", "observed", "evidence", "reason"})
        self.assertEqual([(r["status"], r["reason"]) for r in findings], [
            ("passed", None), ("failed", "SOURCE_IDENTITY_MISMATCH"), ("conflicted", "SOURCE_CONFLICT"),
        ])
        # Consumer of a single numeric answer must consult status before reading observed.
        self.assertEqual([r["observed"] if r["status"] == "passed" else None for r in findings], [2, None, None])
        self.assertEqual(counted["claim"], counted["observed"])
        self.assertEqual(wrong_source["claim"], "socratic/test-00000-of-00001.parquet")
        self.assertEqual(wrong_source["observed"], "main/test-*")

        self.assertEqual(conflict["field"], "attemptsPerTestInput")
        self.assertIsNone(conflict["claim"])
        source, = conflict["evidence"]
        revision = "f3283f727488ad98fe575ea6a5ac981e4a188e49"
        self.assertEqual(source, f"https://raw.githubusercontent.com/arcprize/ARC-AGI-2/{revision}/readme.md")
        self.assertEqual(record["evidence"][source]["sha256"],
                         "dec0cfb64aa83fc6659c6b81970ce38fddb30e6c43dc7eb3c6cf746d0142e44c")
        observation = conflict["observed"]
        self.assertEqual(observation["unit"], "次／测试输入")
        self.assertIsNone(observation["sameExecutionProtocol"])
        self.assertTrue(observation["unresolvedBecause"].strip())
        self.assertEqual([(c["value"], c["source"], c["section"]) for c in observation["claims"]], [
            (2, source + "#L25", "Task success criterion"), (3, source + "#L46", "Task file format"),
        ])
        for c in observation["claims"]:
            self.assertTrue(c["scope"].strip())
            self.assertTrue(c["quote"].strip())

    def test_conflicting_manifest_and_missing_source(self):
        self.files["README.md"] = self.files["README.md"].replace(b"num_examples: 2", b"num_examples: 7", 1)
        def unavailable(identity):
            if identity.filePath == pilot.SCORE_PATH:
                raise OSError("fixture offline")
            return self.read(identity)
        results = pilot.verify(self.card, pilot.VerificationContext(unavailable))
        self.assertTrue(any(r["status"] == "conflicted" for r in results))
        self.assertEqual(results[-1]["reason"], "CODE_UNAVAILABLE")
        self.assertEqual(results[-1]["status"], "insufficient")

    def test_identity_separates_versions_and_failed_reads_can_retry(self):
        calls = []
        def read(identity):
            calls.append(identity)
            if len(calls) == 1:
                raise OSError("retry")
            return identity.revision.encode()
        ctx = pilot.VerificationContext(read)
        first, second = [pilot.EvidenceIdentity("github", pilot.GH_REPO, c*40, pilot.SCORE_PATH) for c in "ab"]
        with self.assertRaises(OSError):
            ctx.read(first)
        self.assertEqual(ctx.read(first), ctx.read(first))
        self.assertNotEqual(ctx.read(first), ctx.read(second))
        self.assertEqual(calls, [first, first, second])


if __name__ == "__main__":
    unittest.main()
