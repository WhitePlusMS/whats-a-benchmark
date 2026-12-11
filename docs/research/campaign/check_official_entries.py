"""Audit official-entry-only cards against one completed production dist."""
import json
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
dist = Path(sys.argv[1]).resolve()
rows = []
for card in ("aa-image-t2i","aa-llm-api-performance","healthbench"):
    detail, = (dist / "details").glob(card+".*.json")
    page = (dist/"benchmarks"/card/"index.html").read_text(encoding="utf8")
    data = json.loads(detail.read_bytes())
    official = data["sampleAccess"]["url"]
    row = {"card":card, "detail":detail.name, "entry":official, "entryRendered":official in page,
           "hasSampleFile":any((dist/"samples").glob(card+"*.json")),
           "hasEmbeddedSampleSet":bool(data.get("sampleSet"))}
    assert row["entryRendered"] and not row["hasSampleFile"] and not row["hasEmbeddedSampleSet"],row
    rows.append(row)
(here/"official-entries.json").write_text(json.dumps(rows,indent=2)+"\n",encoding="utf8")
