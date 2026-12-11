"""Run on a disposable checkout with dependencies. Mutates only its src/main.ts, then restores and rebuilds."""
import json
import os
from pathlib import Path
import subprocess
import sys
import time
here=Path(__file__).resolve().parent
lab=Path(sys.argv[1]).resolve()
if any((lab/p).exists() for p in [".git"]) or not (lab/"dist").is_dir():
    raise ValueError("supply isolated extracted checkout with successful baseline dist")
main=lab/"src/main.ts"
old=main.read_bytes()
marks=["CAMPAIGN_SYNTHETIC_DIALOG_40417","CAMPAIGN_SYNTHETIC_RUBRIC_91822"]
npm="npm.cmd" if os.name=="nt" else "npm"
def build(stage):
    start=time.monotonic()
    with (lab/(stage+".log")).open("wb") as log:
        code=subprocess.call([npm,"run","build"],stdout=log,stderr=subprocess.STDOUT,cwd=lab)
    matches={m:[p.relative_to(lab/"dist").as_posix() for p in (lab/"dist/assets").glob("*.js") if m.encode() in p.read_bytes()] for m in marks}
    return dict(exitCode=code,seconds=round(time.monotonic()-start,2),clientBundles=matches)
try:
    main.write_bytes(old+b"\nconsole.info("+json.dumps(marks).encode()+b");\n")
    injected=build("client-injection")
finally:
    main.write_bytes(old)
    restored=build("client-restored")
assert all(injected["clientBundles"].values()) and injected["exitCode"]==0
assert not any(restored["clientBundles"].values()) and restored["exitCode"]==0
(here/"compile-result.json").write_text(json.dumps(dict(injected=injected,restored=restored),indent=2)+"\n",encoding="utf8")