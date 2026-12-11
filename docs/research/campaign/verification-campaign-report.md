# Benchmark Verification Campaign

研究基线为 `6139afc45ff7757f2332a105b0a5e61cfd4837e9`，独立工作树创建时与远端 main 一致，无修改或未跟踪文件。原工作区 main 位于 `7f8199d`，落后六个提交，工作树干净。本 PR 只用于研究。

|工作组|对象|主要反例|
|---|---|---|
|A|GSM8K、ARC-AGI-2|同数错源、错行、误消解冲突、版本变化|
|B|HumanEval、3DSRBench、LLM API Performance|公式、分组键、分母与时间窗|
|C|LIBERO、HealthBench|训练示范冒充 rollout、受限内容进入产物|
|D|AA-Image-T2I|私有提示、未知许可、锚点及票数|

六字段 Schema 的 SHA-256 为 `b4c3ff43d6a05567cb3679dff3bebbC27d112c0955cc524e6bc081cbe032441c`。沿用现有人工记录校验器及 GSM8K 命令，PR CI 负责回归与构建，Pages 工作流只由主线触发。本分支保持草稿，等全部实验完成后汇总。
