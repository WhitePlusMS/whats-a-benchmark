"""Recompute scoring examples. Downloads only the registered reference files on cache miss."""
import ast
import gzip
import hashlib
import html
import itertools
import json
import math
import re
from pathlib import Path
from statistics import mean, median
from typing import List, Union

import numpy as np
import requests
from jsonschema import Draft202012Validator

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CACHE = ROOT / ".scratch/campaign-b"
SOURCES = {item["filePath"]: item for item in json.loads((HERE / "evidence.json").read_bytes())}
CONTRACT = Draft202012Validator(json.loads((ROOT / "docs/research/verification-result.schema.json").read_bytes()))
CASES = []


def read(name):
    spec = SOURCES[name]
    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / Path(name).name
    if not path.exists():
        response = requests.get(spec["url"], timeout=45)
        response.raise_for_status()
        path.write_bytes(response.content)
    data = path.read_bytes()
    if name == "performance-benchmarking":
        visible = " ".join(html.unescape(re.sub("<[^>]+>", " ", data.decode())).split())
        region = visible[visible.index("Workload Types Workload type"):visible.index("Known Limitations", visible.index("Failure Handling:"))]
        assert hashlib.sha256(region.encode()).hexdigest() == spec["methodologyTextSHA256"], "methodology changed"
    else:
        assert hashlib.sha256(data).hexdigest() == spec["sha256"], name
    return data


def ref(name, position):
    return SOURCES[name]["url"] + "#" + position


def compare(card, case, field, good, candidate, refs, reason, category):
    status = "passed" if good == candidate else "failed"
    return dict(card=card, case=case, category=category, expected=category == "mutation" and "failed" or "passed",
                actual=status, result=dict(field=field, status=status, claim=candidate, observed=good,
                                           evidence=refs, reason=reason if status == "failed" else None))


def trial(card, field, good, mutated, refs, reason):
    for label, candidate in [("baseline", good), ("mutation", mutated), ("restored", good)]:
        CASES.append(compare(card, field + "." + label, field, good, candidate, refs, reason, label))


def check(card, field, observed, claim, refs):
    CASES.append(compare(card, field, field, observed, claim, refs, "BASELINE_MISMATCH", "baseline"))


def human():
    card = "human-eval"
    author = json.loads((ROOT / "content/benchmarks/human-eval.json").read_bytes())
    data = "data/HumanEval.jsonl.gz"
    rows = [json.loads(line) for line in gzip.decompress(read(data)).splitlines()]
    assert len({row["task_id"] for row in rows}) == len(rows) == 164
    assert str(len(rows)) in author["dataProfile"]["scale"][0]
    evidence = [ref(data, "records=HumanEval/0..163")]
    trial(card, "test.count", len(rows), len(rows) + 1, evidence, "COUNT_MISMATCH")
    original = {row["task_id"]: row for row in rows}
    for sample in author["sampleSet"]["samples"]:
        assert sample["raw"] == original[sample["id"]]
        assert sample["source"].endswith(SOURCES[data]["revision"] + "/" + data)
    trial(card, "test.identity", SOURCES[data]["url"], SOURCES[data]["url"].replace("HumanEval", "HumanEvalPlus"),
          evidence, "SOURCE_IDENTITY_MISMATCH")

    evaluation = "human_eval/evaluation.py"
    tree = ast.parse(read(evaluation))
    # Only the pure statistic is compiled; generated completions and execution.py are never run.
    fn = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "estimate_pass_at_k")
    ns = dict(np=np, Union=Union, List=List, itertools=itertools)
    exec(compile(ast.Module([fn], type_ignores=[]), evaluation, "exec"), ns)
    docs = [ref(evaluation, "L13-L37"), ref(evaluation, "L78-L91")]
    statuses = [["passed", "timed out"], ["passed", "failed", "failed", "failed"]]
    nsamples = [len(s) for s in statuses]
    successes = [s.count("passed") for s in statuses]

    def official(k, counts):
        if min(nsamples) < k:
            return None
        return round(float(np.mean(ns["estimate_pass_at_k"](nsamples, counts, k))), 12)

    for k, expected in [(1, .375), (2, .75)]:
        assert official(k, successes) == expected
        check(card, "pass@" + str(k), official(k, successes), mean(
            1 - math.comb(n-c, k)/math.comb(n, k) for n, c in zip(nsamples, successes)), docs)
    trial(card, "pass@2.withReplacement", official(2, successes),
          mean(1 - (1-c/n)**2 for n,c in zip(nsamples, successes)), docs, "FORMULA_MISMATCH")
    trial(card, "pass@1.micro", official(1, successes), sum(successes)/sum(nsamples), docs, "AGGREGATION_MISMATCH")
    trial(card, "pass@3.insufficientSamples", official(3, successes), .75, docs, "UNSUPPORTED_K")
    execution = read("human_eval/execution.py").decode()
    assert 'result.append("timed out")' in execution and 'result[0] == "passed"' in execution
    assert "not a security sandbox" in execution.lower()
    trial(card, "pass@1.timeout", official(1, successes), official(1, [2, 1]),
          docs+[ref("human_eval/execution.py", "L50-L88")], "TIMEOUT_COUNTED_AS_PASS")
    check(card, "execution.execEnabled", 'exec(check_program, exec_globals)' in [
        l.strip() for l in execution.splitlines()], True, [ref("human_eval/execution.py","L40-L50")])
    assert "sandbox" in read("README.md").decode().lower() and "MIT License" in read("LICENSE").decode()


def spatial():
    card = "3dsrbench"
    file = "compute_3drbench_results_circular.py"
    lines = read(file).decode().splitlines()
    from textwrap import dedent
    # This reviewed fragment handles one populated result row, without pandas or the random baseline.
    fragment = compile(dedent("\n".join(lines[36:49])), file, "exec")
    qids = ["VIN6MS3J", "VIN6MS3J-1", "VIN6MS3J-flip", "VIN6MS3J-flip-1"]

    def groups(hits):
        out = {}
        for qid, hit in zip(qids,hits,strict=True):
            row = [None]*13
            row[1],row[8],row[12] = qid,"height_higher",hit
            exec(fragment,dict(row=row, results=out, subtypes=["height_higher"]))
        return {k:v[0] for k,v in out.items()}

    doc = [ref(file,"L34-L55")]
    baseline = groups([1,1,1,0])
    assert mean(baseline.values()) == .5 and len(baseline) == 2
    author = json.loads((ROOT/"content/benchmarks/3dsrbench.json").read_bytes())
    assert "原图组与翻转图组分别计分" in author["metric"]["description"]
    trial(card,"scorer.literalFlipRemoved", len(baseline)==1,True,doc,"SCORER_BEHAVIOR_MISMATCH")
    trial(card,"scorer.groupKeys",baseline,{"VIN6MS3J":0},doc,"GROUP_KEY_MISMATCH")
    revised = groups([1,1,1,1])
    trial(card,"scorer.changedHit",mean(revised.values()),mean(baseline.values()),doc,"STALE_GROUP_SCORE")

def api():
    card = "aa-llm-api-performance"
    name = "performance-benchmarking"
    page = html.unescape(read(name).decode()).lower()
    assert all(word in page for word in ("first answer token","first token","error rate","3.0.0"))
    author = json.loads((ROOT/"content/benchmarks/aa-llm-api-performance.json").read_bytes())
    assert "3.0.0" in author["name"]
    refs = [ref(name,"Key-Metrics")]
    # Tuple columns are request start, first output, first answer, end, reasoning and answer tokens.
    turns = [(0,1,3,5,8,12),(12,14,16,18,12,12)]
    first = mean(t[1]-t[0] for t in turns)
    answer = mean(t[2]-t[0] for t in turns)
    seconds = sum(t[3]-t[0] for t in turns)
    tokens = sum(t[4]+t[5] for t in turns)
    assert (first,answer,tokens/seconds) == (1.5,3.5,4)
    trial(card,"latency.firstAnswer",answer,first,refs,"LATENCY_DEFINITION_MISMATCH")
    trial(card,"speed.toolTime",tokens/seconds,tokens/(turns[-1][3]-turns[0][0]),refs,"TOOL_TIME_INCLUDED")
    trial(card,"speed.reasoningTokens",tokens/seconds,sum(t[5] for t in turns)/seconds,refs,"REASONING_TOKENS_EXCLUDED")
    # Failures count by session, invalid credentials are excluded.
    sessions = [["ok"],["timeout"],["invalid-key"],["ok","endpoint-error"]]
    eligible = [s for s in sessions if "invalid-key" not in s]
    failures = sum(any(x!="ok" for x in s) for s in eligible)
    trial(card,"errorRate.sessionDenominator",failures/len(eligible),failures/sum(map(len,eligible)),refs,"TURN_DENOMINATOR")
    # Artificial runs within five days. One old run is outside the window.
    runs = [(0,[1,1,100]),(4,[9]),(8,[1000])]
    recent = [samples for age,samples in runs if age<5]
    aggregate = mean(median(samples) for samples in recent)
    assert aggregate == 5
    trial(card,"aggregate.withinRun",aggregate,mean(x for s in recent for x in s),refs,"RUN_MEDIAN_IGNORED")
    trial(card,"aggregate.timeWindow",aggregate,mean(median(s) for _,s in runs),refs,"WINDOW_MISMATCH")
    configs = [("model-A","endpoint-A",1,"week-A"),("model-A","endpoint-A",8,"week-A")]
    trial(card,"comparison.sameCohort",len(set(configs))==1,True,refs,"INCOMPARABLE_CONFIGURATION")
    def completed_speed(answered):
        if not answered:
            return 0
        return sum(t[4]+t[5] for t in answered)/sum(t[3]-t[0] for t in answered)

    trial(card,"speed.partialSession",completed_speed(turns[:1]),0,refs,"ANSWERED_TURN_DISCARDED")
    check(card,"speed.noAnsweredRequests",completed_speed([]),0,refs)
    status="insufficient"
    CASES.append(dict(card=card,case="hardware.identity",category="boundary",expected=status,actual=status,
        result=dict(field="hardware.identity",status=status,claim="被测端点使用相同硬件",observed=None,
        evidence=refs,reason="NO_PROVIDER_HARDWARE_EVIDENCE")))


if __name__ == "__main__":
    human()
    spatial()
    api()
    for case in CASES:
        CONTRACT.validate(case["result"])
        assert case["expected"] == case["actual"], case
    (HERE/"cases.json").write_text(json.dumps(CASES,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"{len(CASES)} cases")
