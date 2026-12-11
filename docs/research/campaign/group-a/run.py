"""Run from any directory. Mutations affect only in-memory copies."""
import copy
import hashlib
import json
from pathlib import Path
import sys
import requests

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
sys.path.insert(0, str(ROOT))
from scripts import verify_gsm8k as gsm
from scripts.validate_verification_records import CONTRACT, validate_manual

cases = []
def save(card, name, expected, finding):
    CONTRACT.validate(finding)
    cases.append(dict(card=card, case=name, expected=expected, actual=finding["status"], result=finding))

card = json.loads((ROOT / "content/benchmarks/gsm8k.json").read_bytes())
ctx = gsm.VerificationContext()
def verify(c):
    return {r["field"]: r for r in gsm.verify(c, ctx)}
normal = verify(card)
for f in normal.values():
    save("gsm8k", "baseline " + f["field"], "passed", f)
for name, field, reason in [
    ("count +1", "dataProfile.scale[main/train]", "COUNT_MISMATCH"),
    ("equal count wrong config", "dataProfile.scale[main/test]", "SOURCE_IDENTITY_MISMATCH"),
    ("wrong sample row", "sampleSet.samples[0]", "RECORD_MISMATCH"),
]:
    c = copy.deepcopy(card)
    scales = c["dataProfile"]["scale"]
    if name == "count +1":
        scales[0] = scales[0].replace("7473", "7474")
    elif name == "equal count wrong config":
        scales[1] = scales[1].replace("（main/test", "（socratic/test")
    else:
        s = c["sampleSet"]["samples"][0]
        s["source"] = s["source"].replace("#L1", "#L2")
    finding = verify(c)[field]
    assert finding["reason"] == reason, finding
    save("gsm8k", name, "failed", finding)
    save("gsm8k", "restore " + name, "passed", verify(card)[field])

arc = json.loads((ROOT / "docs/research/verification-results/arc-agi-2.json").read_bytes())
validate_manual(arc)
conflict, = arc["results"]
url, = conflict["evidence"]
r = requests.get(url, timeout=30)
r.raise_for_status()
assert hashlib.sha256(r.content).hexdigest() == arc["evidence"][url]["sha256"]
for c in conflict["observed"]["claims"]:
    assert c["quote"] in r.text.splitlines()[int(c["source"].split("#L")[1])-1]
save("arc-agi-2", "baseline disclosed conflict", "conflicted", conflict)
for kind in ("remove disclosure", "drop competing claim", "generalize competition rule"):
    mutated = copy.deepcopy(arc)
    f = mutated["results"][0]
    if kind == "remove disclosure":
        del f["observed"]["unresolvedBecause"]
    elif kind == "drop competing claim":
        f["observed"]["claims"].pop()
    else:
        f.update(status="passed", claim=2, observed=2, reason=None)
    try:
        validate_manual(mutated)
    except ValueError as exc:
        rejected = dict(field=f["field"], status="failed", claim=kind, observed=str(exc),
                        evidence=[url], reason="REVIEW_RECORD_INVALID")
        save("arc-agi-2", kind, "failed", rejected)
    else:
        raise AssertionError(kind)
    validate_manual(arc)
    save("arc-agi-2", "restore " + kind, "conflicted", conflict)

(HERE / "cases.json").write_text(json.dumps(cases, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
(HERE / "evidence.json").write_text(json.dumps({**ctx.evidence, **arc["evidence"]},indent=2)+"\n",encoding="utf8")
assert all(row["actual"] == row["expected"] for row in cases)
print(len(cases), "cases", len(ctx.evidence)+1, "fixed files")
