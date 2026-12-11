"""Replay the scoped AA-Image-T2I review against the repository's current card."""
import argparse
import copy
import hashlib
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
CARD = ROOT / "content/benchmarks/aa-image-t2i.json"
EVIDENCE = json.loads((HERE / "evidence.json").read_text(encoding="utf-8"))
EVIDENCE_SHA = hashlib.sha256((HERE / "evidence.json").read_text(encoding="utf-8").encode("utf-8")).hexdigest()
BASE = json.loads(CARD.read_text(encoding="utf-8"))
ROWS = []


def check(case, field, claim, observed, ok, evidence, expected, reason, unknown=False):
    status = "insufficient" if unknown else "passed" if ok else "failed"
    if evidence not in EVIDENCE["entries"]:
        raise ValueError(evidence)
    result = dict(field=field, status=status, claim=claim, observed=observed,
                  evidence=[f"evidence.json#{evidence} (sha256={EVIDENCE_SHA})"],
                  reason=None if status == "passed" else reason)
    ROWS.append(dict(card="aa-image-t2i", case=case, expected=expected, actual=status, result=result))


def access(card):
    value = card["dataAccess"]["status"]
    return value, "partial", value == "partial" and card["dataProfile"]["disclosure"] == "partial"


def rights(card):
    value = card["reusePolicy"]["license"]
    return value, "unknown", card["reusePolicy"]["status"] == "unknown" and "MIT" not in value


def scale(card):
    entries = card["dataProfile"]["scale"]
    return entries, {"sample_unit": "model row", "fixed_prompt_count": None}, all(
        entry.startswith(("用途：", "能力：")) for entry in entries
    ) and len(entries) == 2


def anchor(card):
    metric = card["metric"]["description"]
    match = re.search(r"锚定([^；]+)", metric)
    value = match.group(1) if match else None
    reference = f'{EVIDENCE["anchor_model"]}={EVIDENCE["anchor_value"]}'
    return value, reference, reference == value


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true", help="refresh cases.json")
    args = parser.parse_args()
    faults = [
        ("download", "dataAccess.status", access, "dataAccess", "status", "public",
         "method-rotation", "已审读资料只支持部分公开，完整下载缺少可验证入口。"),
        ("license", "reusePolicy.license", rights, "reusePolicy", "license", "MIT",
         "rights", "MIT 发布主张缺少权利凭证，应拒绝；真实授权情况继续保留 unknown。"),
        ("vote-count", "dataProfile.scale", scale, "dataProfile", "scale",
         [f'固定题集共 {EVIDENCE["example_row_samples"]} 条'], "board-row", "把模型榜单行的计数当作固定题数，统计单位错误。"),
        ("anchor", "metric.description", anchor, "metric", "description",
         BASE["metric"]["description"].replace("=1000", "=1500"), "method-anchor", "固定方法摘记规定的锚点与主张不符。"),
    ]
    for name, field, evaluate, section, key, injected, ref, reason in faults:
        candidate = copy.deepcopy(BASE)
        saved = copy.deepcopy(candidate[section][key])
        for phase, value, expected in [("baseline", saved, "passed"), ("fault", injected, "failed"),
                                       ("restore", saved, "passed")]:
            candidate[section][key] = value
            claim, observed, ok = evaluate(candidate)
            check(f"{name}/{phase}", field, claim, observed, ok, ref, expected, reason)
        if candidate != BASE:
            raise AssertionError(name)
    for name, fragment, ref in [("pairwise-fit", "有效成对票联合拟合Bradley–Terry", "method-fit"),
                                ("equal-weight", "用途与能力等权", "method-weight")]:
        value = BASE["metric"]["description"]
        check(name, "metric.description", value, fragment, fragment in value, ref, "passed", "卡片缺少已核对的方法描述。")
    source = BASE["sampleAccess"]
    check("official-examples", "sampleAccess", source["url"], "https://artificialanalysis.ai/image/arena",
          source["status"] == "official" and source["url"] == "https://artificialanalysis.ai/image/arena"
          and "sampleSet" not in BASE, "arena", "passed", "公开素材入口不符。")
    for name, field, claim, ref in [
        ("private-pool", "dataProfile.scale", "完整轮换提示池的固定行数", "method-rotation"),
        ("recompute-elo", "metric.elo", "从公开数据独立复算真实模型 Elo", "method-votes"),
        ("grant", "reusePolicy.license", "所有提示与图像的统一转载权", "rights"),
        ("launch-date", "version.releaseDate", "从模型 Released 推断评测发布日期", "board-row"),
    ]:
        check(name, field, claim, None, False, ref, "insufficient", "所审读证据不足以支持该结论。", unknown=True)
    versions = BASE["interpretation"]["versionChanges"]["text"]
    check("version-scope", "interpretation.versionChanges", versions,
          {"method_version": "v2.1", "released_column": "model date"},
          BASE["version"] == "v2.1" and "Released栏是模型日期" in versions and "每月刷新" in versions,
          "board-row", "passed", "版本、刷新周期与榜单日期需分别保留。")
    if any(row["expected"] != row["actual"] for row in ROWS):
        raise SystemExit("unexpected experiment outcome")
    target = HERE / "cases.json"
    if args.write:
        target.write_text(json.dumps(ROWS, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    elif ROWS != json.loads(target.read_text(encoding="utf-8")):
        raise SystemExit("recorded cases differ from replay")
    print(f"{len(ROWS)} cases matched")


if __name__ == "__main__":
    main()
