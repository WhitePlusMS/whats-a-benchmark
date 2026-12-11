"""Exercise real cache keys and the report writer with two offline test revisions."""
import contextlib
import io
import json
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path[:0] = [str(ROOT), str(ROOT / "tests")]
from test_verify_gsm8k import VerificationTests, pilot

fixture = VerificationTests()
fixture.setUp()
card = json.dumps(fixture.card)
with tempfile.TemporaryDirectory() as folder:
    directory = Path(folder)
    reports = directory / "reports"
    source = directory / "card.json"
    snapshots = {}
    for revision in ("a" * 40, "b" * 40):
        source.write_text(card.replace("740312add88f781978c0658806c59bc2815b9866", revision), encoding="utf8")
        ctx = pilot.VerificationContext(fixture.read)
        with patch.object(pilot, "VerificationContext", return_value=ctx), patch.object(sys, "argv", ["verify", "--card", str(source), "--reports", str(reports)]), contextlib.redirect_stdout(io.StringIO()):
            pilot.main()
        new, = set(reports.glob("*.json")) - snapshots.keys()
        snapshots[new] = new.read_bytes()
        evidence = json.loads(snapshots[new])["evidence"].values()
        assert len({e["filePath"] for e in evidence if e["revision"] == revision}) == 5
        assert len({e["revision"] for e in evidence}) == 2
    assert all(file.read_bytes() == content for file, content in snapshots.items())
    assert len({json.loads(body)["cardSHA256"] for body in snapshots.values()}) == 2
rows = []
for state in ("passed", "failed", "conflicted", "insufficient"):
    observations = [r["result"] for p in HERE.glob("group-*/cases.json") for r in json.loads(p.read_bytes()) if r["result"]["status"] == state]
    assert observations
    for finding in observations:
        value = finding["observed"] if finding["status"] == "passed" else None
        assert state == "passed" or value is None
    rows.append({"status":state,"tested":len(observations),"unconditionalValueAllowed":state=="passed"})
print("Two distinct reports retained; two source revisions per run; five files share each dataset revision.")
print(rows)
