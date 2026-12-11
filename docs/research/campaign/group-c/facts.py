"""Execute from group-c. Dependencies: requests, numpy, pyarrow, jsonschema."""
import ast
import hashlib
import re
import io
import json
import sys
import time
from pathlib import Path
from types import SimpleNamespace
import numpy
import pyarrow.parquet as parquet
import requests
from jsonschema import validate

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
rows = []
identities = []
def load(path):
    return json.loads(path.read_bytes())
def dump(name, value):
    (HERE/name).write_text(json.dumps(value, ensure_ascii=False, indent=2)+"\n",encoding="utf8")
def fetch(url, sha=None):
    start=time.monotonic()
    response=requests.get(url,timeout=90)
    response.raise_for_status()
    body=response.content
    digest=hashlib.sha256(body).hexdigest()
    if sha and digest!=sha:
        raise ValueError(f"unexpected evidence hash: {url}")
    identities.append(dict(url=url,sha256=digest,bytes=len(body),seconds=round(time.monotonic()-start,3)))
    return body
def record(card,name,field,claim,observed,evidence,expected,reason):
    status="passed" if claim==observed else "failed"
    result=dict(field=field,status=status,claim=claim,observed=observed,evidence=evidence,reason=None if status=="passed" else reason)
    validate(result,load(ROOT/"docs/research/verification-result.schema.json"))
    rows.append(dict(card=card,case=name,expected=expected,actual=status,result=result))
lib=load(ROOT/"docs/research/verification-results/libero.json")
urls=list(lib["evidence"])
blobs=[fetch(url,lib["evidence"][url]["sha256"]) for url in urls]
meta=json.loads(blobs[0])
episode=next(r for r in parquet.read_table(io.BytesIO(blobs[1]),columns=["episode_index","length","tasks"]).to_pylist() if r["episode_index"]==0)
roll=json.loads(blobs[2].splitlines()[0])
assert b"success_rate = num_success / cfg.eval.n_eval" in blobs[3]
obs=lib["results"][0]["observed"]
train=obs["training"]
assert meta["splits"]["train"].startswith("0:")
assert train["row"]["tasks"]==episode["tasks"]
record("libero","baseline demonstration identity","training",[train["row"]["episode_index"],train["row"]["length"],train["fps"]],[episode["episode_index"],episode["length"],meta["fps"]],urls[:2],"passed","SOURCE_IDENTITY_MISMATCH")
record("libero","demonstration mislabeled rollout","training.role","single_evaluation_rollout","training_demonstration",urls[:2],"failed","SOURCE_IDENTITY_MISMATCH")
fields=["task_id","trial","attempt","seed","action_steps","success"]
for name,edits in [("baseline rollout",{}),("change seed",{"seed":8}),("change task",{"task_id":1}),("restore rollout",{})]:
    stated={**obs["rollout"]["record"],**edits}
    record("libero",name,"rollout.identity",{k:stated[k] for k in fields},{k:roll[k] for k in fields},urls[2:3],"failed" if edits else "passed","RECORD_MISMATCH")
record("libero","single success asserted overall","rollout.aggregateSuccessRate",1.0,None,urls[2:],"failed","AGGREGATION_SCOPE_MISMATCH")
record("libero","aggregate assertion withdrawn","rollout.aggregateSuccessRate",obs["aggregateSuccessRate"],None,urls[2:],"passed","AGGREGATION_SCOPE_MISMATCH")
scorer="https://raw.githubusercontent.com/openai/simple-evals/652c89d0ca9df547706735883097e9537d40dc47/healthbench_eval.py"
source=fetch(scorer,"b763d8c1f53ecd165f0d170a32bc948216b3dfeadafe238b2083328e1af4b2df")
tree=ast.parse(source)
targets=["RubricItem","calculate_score","_compute_clipped_stats"]
nodes=[n for n in tree.body if getattr(n,"name",None) in targets]
assert len(nodes)==len(targets)
ns={"np":numpy}
exec(compile(ast.Module(body=nodes,type_ignores=[]),scorer,"exec"),ns)
items=[ns["RubricItem"].from_dict(dict(criterion="synthetic",points=p,tags=["synthetic"])) for p in [4,2,-3]]
score=ns["calculate_score"](items,[{"criteria_met":x} for x in [True,False,True]])
mean=float(ns["_compute_clipped_stats"]([-0.5,1],"mean"))
record("healthbench","synthetic normalization","scoring.normalized",1/6,score,[scorer+"#L136-L154"],"passed","SCORER_BEHAVIOR_MISMATCH")
record("healthbench","per-example clip before aggregate","scoring.aggregate",0.5,mean,[scorer+"#L220-L267"],"failed","SCORER_BEHAVIOR_MISMATCH")
record("healthbench","correct aggregate","scoring.aggregate",0.25,mean,[scorer+"#L220-L267"],"passed","SCORER_BEHAVIOR_MISMATCH")
health=load(ROOT/"content/benchmarks/healthbench.json")
page="https://openai.com/index/healthbench/"
# Manual source reading: Introducing HealthBench (2025-05-12), Dataset description, The HealthBench family.
text=json.dumps(health["dataProfile"],ensure_ascii=False)
assert all(x in text for x in ["5,000","3,671","1,000","子集"])
card_counts = [int(v.replace(",","")) for v in [re.search(r"[\d,]+", health["dataProfile"]["scale"][0])[0], *re.findall(r"[\d,]+", health["dataProfile"]["splits"][0])]]
record("healthbench","parent and named subsets","dataProfile.splits",card_counts,[5000,3671,1000],[page],"passed","COUNT_MISMATCH")
record("healthbench","incorrect added subsets","dataProfile.parent",9671,5000,[page],"failed","COUNT_MISMATCH")
report=load(HERE/"publication.json")
record("healthbench","baseline card and official link, zero examples","sampleAccess.status",health["sampleAccess"]["status"],"restricted" if report["baseline"] else "unknown",[page,"publication.json"],"passed","PUBLICATION_SCOPE_MISMATCH")
for r in report["rows"]:
    # claim is whether the deliberately contaminated output is clean; status follows production gate.
    record("healthbench","dist injection "+r["type"],"publication."+r["relative"],"clean","contaminated" if r["rejected"] else "clean",["publication.json","scripts/verify-public-output.ts"],"failed","PUBLICATION_SCOPE_MISMATCH")
record("healthbench","dist restored","publication.restored",True,report["restored"],["publication.json"],"passed","PUBLICATION_SCOPE_MISMATCH")
dump("fact-evidence.json",identities)
dump("cases.json",rows)