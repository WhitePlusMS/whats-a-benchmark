"""Rebuild the campaign index from group outputs, retaining gate misses."""
import json
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / "scripts"))
from validate_verification_records import CONTRACT

def write(name, data):
    (HERE / name).write_text(json.dumps(data, ensure_ascii=False, indent=2)+"\n", encoding="utf8")

cases = []
for source in sorted(HERE.glob("group-*/cases.json")):
    for row in json.loads(source.read_bytes()):
        row["source"] = str(source.relative_to(HERE).as_posix())
        cases.append(row)
for row in json.loads((HERE / "manual-boundaries.json").read_bytes()):
    row["source"] = "manual-boundaries.json"
    cases.append(row)
permissions = json.loads((HERE / "group-c/permissions.json").read_bytes())
assert permissions["restored"] and permissions["gsmTestsPassed"] == 2
decision = "failed" if permissions["restrictedSampleRejected"] else "passed"
cases.append({"card":"healthbench","case":"restricted synthetic sample admitted into local sample set",
              "source":"group-c/permissions.json","expected":"failed","actual":decision,
              "result":{"field":"reusePolicy.status","status":decision,"claim":"sample may be hosted",
                        "observed":permissions["restrictedSampleRejected"],"evidence":["group-c/permissions.json"],
                        "reason":"PUBLICATION_SCOPE_MISMATCH" if decision=="failed" else None}})
compiled = json.loads((HERE / "group-c/compile-result.json").read_bytes())
injected = compiled["injected"]
restored = compiled["restored"]
assert all(injected["clientBundles"].values()) and restored["exitCode"] == 0
assert not any(restored["clientBundles"].values())
gate = "passed" if injected["exitCode"] == 0 else "failed"
cases.append({"card":"healthbench","case":"synthetic restricted text compiled into the application bundle",
              "source":"group-c/compile-result.json","expected":"failed","actual":gate,
              "result":{"field":"publication.clientBundle","status":gate,"claim":"production build accepts",
                        "observed":injected,"evidence":["group-c/compile-result.json"],
                        "reason":None if gate=="passed" else "PUBLICATION_SCOPE_MISMATCH"}})
for row in cases:
    CONTRACT.validate(row["result"])
keys = [(r["card"], r["case"]) for r in cases]
assert len(keys) == len(set(keys))
write("verification-regression-cases.json", cases)
# A cell can cite a positive control, a documented limitation, or an observed miss.
cards = list(dict.fromkeys(r["card"] for r in cases))
abilities = ["数据身份与版本","数量与划分","原始样例溯源","来源冲突","评分源码核验","数学公式复算","训练与评测区分","许可与公开范围","动态数据与时间窗口","页面发布隔离"]
cells = {
"gsm8k":["固定版本","四个分片","逐行对账",None,"评分脚本指纹","main 两划分合计",None,"允许清单","—","样例与共享附件"],
"arc-agi-2":["固定 README","未复算",None,"同版本两条主张",None,None,"文档适用条件，未核对数据划分","未复核",None,None],
"human-eval":["固定代码与数据","164 题","题目 ID",None,"pass@k","组合公式与宏平均","评测测试集","MIT 许可覆盖仓库授权材料，生成答案权利未确认",None,None],
"3dsrbench":["固定代码","未复算全量","复用四条记录",None,"分组键","两组乘积均值",None,"未复核",None,None],
"libero":["固定训练与评测来源","未复算全量","示范与日志记录",None,"未执行环境",None,"训练示范与 rollout","未复核",None,None],
"healthbench":["固定代码；动态介绍页","官方父集与子集，未重数",None,None,"分数裁剪","合成分数复算","未独立核对训练用途","禁止站内样例",None,"6 项注入，4 项漏检"],
"aa-image-t2i":["动态网页指纹",None,None,None,None,"锚点与公式说明，真实 Elo 不可复算","私有投票数据","统一许可不明","版本范围，历史值未独立复算","实查详情、HTML、样例目录"],
"aa-llm-api-performance":["方法页双指纹",None,None,None,None,"合成时序与错误率",None,"未验证测量数据转载许可","五日窗口与配置匹配","实查详情、HTML、样例目录"],
}
assert set(cells)==set(cards)

print(len(cases),Counter(r["card"] for r in cases))
print([(r["case"],r["expected"],r["actual"]) for r in cases if r["expected"]!=r["actual"]])
# Indices correspond to the capability order above. Only attribute negative
# coverage to dimensions exercised by a specific change in this campaign.
negative = {"gsm8k":{0,1,2,7,9}, "arc-agi-2":{0,3}, "human-eval":{0,1,4,5},
            "3dsrbench":{4,5}, "libero":{0,2,6}, "healthbench":{1,4,5,7,9},
            "aa-image-t2i":{5,7}, "aa-llm-api-performance":{5,8}}
matrix = {}
for card in cards:
    matrix[card] = {}
    for i, (ability, finding) in enumerate(zip(abilities,cells[card],strict=True)):
        applies = bool(finding and finding != "—")
        mode = "not-applicable"
        if applies:
            mode = "未验证" if finding.startswith(("未","仅查")) else "人工取证与程序检查"
        outcome = "未单独注入" if applies else "not-applicable"
        if i in negative[card]:
            outcome = "检出"
        if (card,i) in {("healthbench",9),("arc-agi-2",3)}:
            outcome = "部分漏检"
        matrix[card][ability] = {"finding":finding if applies else "not-applicable","method":mode,"negativeTest":outcome}
write("verification-coverage-matrix.json",matrix)
