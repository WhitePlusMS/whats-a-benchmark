"""Route published cards to review queues. Signals are not verification outcomes."""
import json
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
rows = []
for path in sorted((ROOT / "content/benchmarks").glob("*.json")):
    card = json.loads(path.read_bytes())
    if card["status"] != "published":
        continue
    hints = {}
    urls = [s["url"] for s in card.get("sources", [])]
    pinned = [u for u in urls if re.search(r"/(?:blob|resolve)/[0-9a-f]{40}/", u)]
    body = json.dumps({k: card.get(k) for k in ("metric","officialDefinition","dataProfile","limitations")}, ensure_ascii=False)
    data = next((u for u in pinned if re.search(r"\.(parquet|jsonl|csv|tsv)(\.gz)?(?:#|$)", u)), None)
    if data:
        hints["dataset_recount"] = data
    code = next((u for u in pinned if re.search(r"\.(py|js|ts|R)(?:#|$)", u)), None)
    if code:
        hints["scoring_code"] = code
    for group, pattern in [
        ("document_disagreement", r"来源冲突|描述不一致|两种表述|规则冲突|3 trials|Task success criterion"),
        ("robot_rollout", r"rollout|机器人轨迹|仿真示范"),
        ("human_preference", r"Bradley.Terry|Elo|人类偏好|成对偏好"),
        ("dynamic_performance", r"TTFT|TTFAT|滚动窗口|动态榜单|吞吐量"),
    ]:
        match = re.search(pattern, body, re.I)
        if match:
            hints[group] = match[0]
    policy = card.get("reusePolicy", {}).get("status")
    access = card.get("sampleAccess", {}).get("status")
    if policy in ("unknown","restricted","prohibited") or access in ("restricted","private","gated","license-pending"):
        hints["restricted_samples"] = f"reuse={policy}, access={access}"
    rows.append({"id":card["id"], "pinnedSourceCount":len(pinned), "signals":hints})
counts = Counter(key for row in rows for key in row["signals"])
result = {"method":"Nonexclusive candidate queues; unmatched cards require triage. A pinned URL or keyword does not establish a fact.", "total":len(rows),"counts":dict(counts),"unmatched":sum(not r["signals"] for r in rows),"cards":rows}
(HERE/"catalog-routing.json").write_text(json.dumps(result,indent=2,ensure_ascii=False)+"\n",encoding="utf8")
print(result["total"], counts, result["unmatched"])
