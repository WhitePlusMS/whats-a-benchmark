"""Exercise the production manual validator on independent in-memory ARC records."""
import copy
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_verification_records import CONTRACT, validate_manual

original = json.loads((HERE.parent / "verification-results/arc-agi-2.json").read_bytes())
url = next(iter(original["evidence"]))
claim = ("results", 0, "observed", "claims", 0)
edits = {
    "missing revision": ("evidence", url, "revision"),
    "missing digest": ("evidence", url, "sha256"),
    "missing location": (*claim, "source"),
    "missing quote": (*claim, "quote"),
    "missing scope": (*claim, "scope"),
    "missing conflict reason": ("results", 0, "observed", "unresolvedBecause"),
}

def exercise(name, record, expected):
    try:
        validate_manual(record)
        accepted = True
    except ValueError:
        accepted = False
    result = dict(field="manualRecord.accepted", status="passed" if accepted == expected else "failed",
                  claim=expected, observed=accepted, evidence=[url],
                  reason=None if accepted == expected else "SEMANTIC_ERROR_ACCEPTED")
    CONTRACT.validate(result)
    return dict(card="arc-agi-2", case=name, expected=expected, actual=accepted, result=result)

rows = [exercise("original", original, True)]
for name, path in edits.items():
    record = copy.deepcopy(original)
    parent = record
    for key in path[:-1]:
        parent = parent[key]
    del parent[path[-1]]
    rows.append(exercise(name, record, False))
record = copy.deepcopy(original)
record["evidence"][url]["filePath"] = "other.md"
rows.append(exercise("identity URL disagrees", record, False))
del record["results"][0]["observed"]["claims"][0]["quote"]
rows.append(exercise("wrong identity plus missing quote", record, False))
record = copy.deepcopy(original)
record["results"][0].update(status="passed", claim=2, reason=None)
rows.append(exercise("unconditional two despite intact conflicting citations", record, False))
rows.append(exercise("restore", original, True))
(HERE / "manual-boundaries.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
assert [r["case"] for r in rows if r["expected"] != r["actual"]] == ["unconditional two despite intact conflicting citations"]
