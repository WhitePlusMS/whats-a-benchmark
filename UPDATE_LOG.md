# 更新说明

## 2027-01-02 · 成绩完整性核查 · 汇总第十九批 3 张位图 OCR 复核卡片状态（清零全部待查卡片）

- 通过论文文本 + 位图切片 OCR/像素测量核验最后 3 张位图卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - `prbench`（66/66，`部分核对` → `主表复核无新增`）：arXiv 2511.11562v1 表 5–6 Hard 子集 26/26 + Figure 5 `average_scores_by_field.png`（12600×4800，旋转 -45° 标签 OCR + 柱顶网格测量）Finance/Legal 40/40 在 ±0.001 内匹配。
  - `robotarena-infinity`（42/42，`部分核对` → `主表复核无新增`）：arXiv 2510.23571v3 位图 `btscores.pdf` 6 项技能（1.328/1.2932/1.1736/1.1526/1.0819/1.0816）+ `TestsComparisonPlot.pdf` 24 项与 `DatasetsComparisonPlot.pdf` 12 项进度在 ±0.12 内匹配。
  - `frontierscience`（20/20，`已定点核对` → `主表复核无新增`）：arXiv 2601.21165v1 两张位图 3 倍放大 WinRT OCR，`olympiad_headline_plot.png` 10/10 + `research_headline_plot.png` 10/10。
- 同步更新 `BENCHMARK_COMPLETENESS.csv` 3 行；全表守恒保持 `172,719 + 104,623 = 277,342`，剩余 `部分核对，仍需补查` 2 → 0（状态分布：`主表复核无新增` 417、`已补录，仍需逐表复核` 241、`已定点核对，范围见说明` 207、`已核行列或注释，无净增` 4）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十八批 6 张图表 OCR 复核卡片状态

- 通过文字/JS/论文与 Windows WinRT OCR 图表核验 6 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - `skillsbench`（54/54，原 `部分核对，仍需补查` → `主表复核无新增`）：9 份报告全对，Qwen API 11/12 + HF `dots-studio/dots3-note-prev` commit `09293f6` 图 `benchmark_appendix_en_reasoning.png` OCR 确认 `Skills-Bench` 行 `dots3-note Preview` 列 = 52.8。
  - `agentehr-bench`（32/32，`部分核对` → `主表复核无新增`）：论文 28/28 + MedGemma2 Figure2 1250px 2 倍 OCR 确认 `AgentEHR` 行 Gemma 4 E4B=10.2、Gemma 4 26B=23.5。
  - `clinseek-bench`（25/25，`已定点核对` → `主表复核无新增`）：论文 21/21 + 同一图表 OCR 确认 `ClinSeek-Bench` 行 Gemma 4 E4B=33.5、Gemma 4 26B=47.2。
  - `deskwork-arena`（5/5，`部分核对` → `主表复核无新增`）：JS 文本 3/5（win=68、tie=25.2、nonloss=93.2）+ 图表 `knowledge-deskwork-arena.webp` OCR 确认 93.20%、68.0%、25.2%、6.8% Preview higher。
  - `speech-agent-arena`（42/42，`部分核对` → `主表复核无新增`）：正文/flight 18 项 + 两份 Sanity PNG 图表 OCR 21 elo + 21 success 全对。
  - `vstar-bench`（24/24，`部分核对` → `主表复核无新增`）：文本 16 项 + Ovis2.6 README PNG OCR `V*` 5/5 + MiMo `metric.jpeg` OCR `V*` 3/3。
- 同步更新 `BENCHMARK_COMPLETENESS.csv` 6 行；全表守恒保持 `172,719 + 104,623 = 277,342`，剩余 `部分核对，仍需补查` 7 → 2（`prbench`、`robotarena-infinity`，待 ocr3 图表 OCR）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十七批 19 张只读复核卡片状态

- 按官方来源只读复核 19 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **13 张**由 `部分核对，仍需补查` 更新为 `主表复核无新增`：`rle-bench`（PDF Fig 8 矢量表 11/11）、`robovqa`（PDF 第 4 页 + 矢量图 14/14）、`shift-crash`（正文 7/11 + 矢量图 Fig 26 4 项 `1.6×` 共 11/11）、`arena-alignment-index`（Wayback 2026-12-17 flight JSON 102/102，live 403）、`frontiercs-2`（JS `fcs2-data.js` PASS 取整 + ECI 1 位小数 62/62）、`vending-bench-2`（SvelteKit chunk `vb2` 77/77 含 run counts）、`deeprsi`（JS rating+CI+rankSpread 8/8）、`lifeval`（OpenAI Next.js flight 原始浮点 5/5）、`analog-design-bench`（官方 API v2 2026-12-30 与归档 2608 版 33/33；live HTML 默认 v2.1 7 模型）、`apex-agents-1-1`（Fig 5 PNG OCR 10/10 + 博客正文 1/1 = 11/11；live 榜 8/10 轻微漂移已记录）、`rctbench`（v1 归档 `_astro` JSON 2026-12-02 版 20/20；live 已为 v1.1 19 行 2026-12-29）、`monsoon-asr`（HF Space Gradio v1.23.0 `30-12-2026` Voice Arena Monsoon 列 13 共 91/91；v1.24.0 已移除 6 模型）、`agents-last-exam`（论文 35/35 + Qwen 官方 API 表 4/4 = 39/39）。另 `hr-bench` 原已为 `主表复核无新增`，本次仅刷新复核说明（三报告 48/48）。
  - **2 张**由 `部分核对，仍需补查` 更新为 `已定点核对，范围见说明`：`artificial-analysis-speech-to-speech-index`（正文 6/10 + live RSC 确认 66.2、58.1 及 Deepslate 组件均值 62.8，正文写作 62.1；`Grok Voice Agent 64.1` 在 live RSC 中缺失）、`frontierscience`（定位 2 张原始位图 PNG，PDF/e-print 无数字表格）。
  - **3 张**仍为 `部分核对，仍需补查` 并更新复核说明：`skillsbench`（53/54，Qwen API 补齐 11/12，仅 `dots3-note-prev=52.8` 在 HF `bench_en1.png` 图表待视觉复核）、`deskwork-arena`（JS 文本 3/5，`Step 5 Preview 6.8` 在图表 `knowledge-deskwork-arena.webp`）、`speech-agent-arena`（18/42 正文/flight 匹配，24 项在两份 Sanity PNG 图表中）。
- 同步更新 `BENCHMARK_COMPLETENESS.csv` 19 行复核状态/说明；全表守恒保持 `172,719 + 104,623 = 277,342`，剩余 `部分核对，仍需补查` 22 → 7。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 补齐 Open TTS KOMOS 26 项与 SQuAD F1 178 项指标

- `open-tts-leaderboard`：在 `benchmark.json` 的 `metrics[]` 中新增 `komos`（`KOMOS (ko)`，`unit: "score"`，`direction: "higher"`），与 `utmos` 同级；依据 HF Space v1.8.1（`28-11-2026`）Gradio `/partial` 接口返回的韩语 `普通合成`（15 项）与 `语音克隆`（11 项）非空 `KOMOS (ko)` 值，为已存在的 26 条韩语记录补充 `komos` 数值，所有原有 2,028 项数值与 791 项名次保持不变。现有数值 2,028 → 2,054（净增 +26），有值指标数 6 → 7。
- `squad`：在 `benchmark.json` 的 `metrics[]` 中新增 `f1`（`F1`，`unit: "percent"`，`direction: "higher"`），并按多指标规范补充 `"primaryMetricId": "exactMatch"`；依据 SQuAD 1.1 官方榜（`https://rajpurkar.github.io/SQuAD-explorer/` 第 2 张表，排除 Human Performance 行）为全部 178 条记录逐一补齐 `f1` 数值，178 项 `exactMatch` 与模型映射保持不变。现有数值 178 → 356（净增 +178），有值指标数 1 → 2。
- 同步更新 `BENCHMARK_COMPLETENESS.csv` 两行（`open-tts-leaderboard` 2,054 / +26 / 7 指标；`squad` 356 / +178 / 2 指标），全表守恒 `172,719 + 104,623 = 277,342`（较上轮 +204），含执行框架值保持 64,850。
- 涉及文件：`content/benchmarks/open-tts-leaderboard/benchmark.json`、`content/benchmarks/squad/benchmark.json`、`content/reports/hugging-face/organizer-open-tts-leaderboard-results.json`、`content/reports/stanford-nlp/organizer-squad-results.json`、`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。
- 验证：独立 `verifier` 只读复核 PASS（0 差异）；`npm.cmd run validate` 通过（869 条目、1,207 样例、22 报告）；`npm.cmd test` 通过（488/488 通过，0 失败）。

## 2027-01-02 · 成绩完整性核查 · 汇总第十五批 37 张多报告卡片并完成全部 430 张复核

- 按官方来源只读复核最后 37 张多报告卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`，累计完成全部 430/430 待核卡片）：
  - **28 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/HF/JS 逐格精确匹配，0 差异/0 重复）。
  - **6 张**标记为 `已定点核对，范围见说明`：`officeqa-pro-v2`（30/31 + 1 图表 PNG）、`clinseek-bench`（23/25，MedGemma 图表 2 项）、`build-a-chip-bench`（22/22，活榜新增 5 项）、`biomysterybench`（16/22，Qwen 图表 6 项）、`ebr-bench`（48/48，xlsx 45/45 + 图表说明 3/3）、`programbench`（45/45，活榜新增 6 项致排名后移）。
  - **3 张**标记为 `部分核对，仍需补查`：`agents-last-exam`（37/39，Qwen SPA 2 项）、`agentehr-bench`（30/32，MedGemma 图表 2 项）、`vstar-bench`（16/24，图片 8 项）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十四批 20 张多报告复核卡片状态

- 按官方来源只读复核 20 张多报告卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **15 张**标记为 `主表复核无新增`（多报告静态表/PDF/GitHub/HF/API 逐格精确匹配，0 差异/0 重复）。
  - **4 张**标记为 `已定点核对，范围见说明`：`ami-meeting-corpus`（162/166，4 条旧 Open ASR 行不在实时 SSR 且 CSV 返回 401）、`multi-if`（137/141，4 项待原图）、`swe-bench-multilingual`（89/113，6 厂商稿图/JS）、`jobbench`（66/82，Meta 位图 + Qwen SPA）。
  - **1 张**标记为 `部分核对，仍需补查`：`skillsbench`（42/54，12 项待图/SPA 复核）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十三批 30 张只读复核卡片状态

- 按官方来源只读复核 30 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **27 张**标记为 `主表复核无新增`（多报告/单报告静态表、PDF、GitHub、API、DOM 逐格精确匹配，含 `webarena-verified` System Card PDF p.39 目视 8/8 全对）。
  - **3 张**标记为 `已定点核对，范围见说明`：`aa-capability-indexes`（175/178，`grok-4-7` 活榜差异）、`robocoliseum-season-2`（论文 40/40，活榜 API 113/131）、`tau3-banking`（论文 130/130，AA 活榜 24/27）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十二批 55 张只读复核卡片状态

- 按官方来源只读复核 55 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **51 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/JS/HTML 逐格精确匹配，含 `linuxarena` PDF p.9 Fig.2 与 `memorybench-meta` PDF p.3 目视全对）。
  - **1 张**标记为 `已定点核对，范围见说明`：`autoform-hard`（13/13 全对，活榜新增 `#10 Kimi K3.2 Flash` `8.93%`）。
  - **3 张**标记为 `部分核对，仍需补查`：`deeprsi`（SSR 0/8）、`lifeval`（SSR 3/5）、`deskwork-arena`（SSR 0/5，客户端渲染，内部一致性已核）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 第 23 轮复审里程碑与第十一批 22 张只读复核卡片

- 按官方来源只读复核 22 张卡片（本提交 **0 数值改动**，未修改 `content/reports/`）：
  - **20 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/HTML 逐格精确匹配，含 `factory-legacy-bench` 原图目视 12/12 全对）。
  - **2 张**标记为 `部分核对，仍需补查`：`shift-crash`（A9.SS1 文本 7/11，其余 4 项 `bendRatio=1.6` 待图 26 视觉核对）、`artificial-analysis-speech-to-speech-index`（SSR 文本 6/10，其余 4 项待首图视觉复核）。
- 同步更新 `BENCHMARK_AUDIT.md` 汇总统计（869 张卡，277,138 个数值，较基线 172,719 净增 104,419；严格区分 `来源未充分对齐` 70 张与 `同行数值匹配，待核列与范围` 72 张）并追加第 23 轮独立复审记录（`10346ff2..aaf2ec87`，本轮 swarm Gemini Helium (Medium) 只读 `verifier`）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`BENCHMARK_AUDIT.md`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第十批 20 张只读复核卡片状态

- 按官方来源只读复核 20 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **17 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/JS/DOM 逐格精确匹配，0 差异/0 重复）。
  - **3 张**标记为 `部分核对，仍需补查`：`robovqa`（图 5 为嵌入图片，HTML 仅 1/14 文本命中）、`apex-agents-1-1`（来源返回 HTTP 403）、`rle-bench`（图 8 为位图 PNG）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第九批 20 张只读复核卡片状态

- 按官方来源只读复核 20 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **19 张**标记为 `主表复核无新增`（静态表/PDF/JS 包/RSC/DOM 逐格精确匹配，含 `simple-voice-queries` 官方 webp 图表目视 32/32 全对）。
  - **1 张**标记为 `已定点核对，范围见说明`：`tau-voice-2-0-aa`（32/32 全对，活榜新增 `Qwen Audio 4 Live (alpha)` `89.6%`）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第八批 20 张只读复核卡片状态

- 按官方来源只读复核 20 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **19 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/RSC/DOM 逐格精确匹配，0 差异/0 重复）。
  - **1 张**标记为 `部分核对，仍需补查`：`rctbench`（活榜 `2026-12-29` 19 行与归档快照 `vals-rctbench-1229.json` 20 行 0/20 重合，疑似重跑或改版，待决定是否重采）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第七批 32 张只读复核卡片状态

- 按官方来源只读复核 32 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **28 张**标记为 `主表复核无新增`（静态表/PDF/JS/RSC/DOM/HF 卡片逐格精确匹配，含 `inclusionmed-index` PDF 图 4 目视 22/22 全对）。
  - **3 张**标记为 `已定点核对，范围见说明`：`healthadminbench`（38.7 MB JSON 22/26 原值命中，其余 4 项为前端 `/135` 聚合）、`memharmbench`（24/24 全对，论文已于 2026-12-28 撤稿）、`higgsfield-arena-code-to-video-llm`（17/20 原值命中，3 项胜率待浏览器复核）。
  - **1 张**标记为 `部分核对，仍需补查`：`frontierscience`（图 6 为位图，结构完整）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第六批 28 张只读复核卡片状态

- 按官方来源只读复核 28 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **25 张**标记为 `主表复核无新增`（静态表/PDF/GitHub/实时 RSC/DOM 逐格精确匹配，0 差异/0 重复）。
  - **2 张**标记为 `已定点核对，范围见说明`：`gdpx`（31/33 文本命中，其余 2 模型见实时 SVG 图）、`code2video-aa`（16/30 精确匹配，其余 Elo 自然漂移）。
  - **1 张**标记为 `部分核对，仍需补查`：`analog-design-bench`（官网默认视图为 8 行他版，33 行 `2608` 快照结构完整）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第五批 32 张只读复核卡片状态

- 按官方来源只读复核 32 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **25 张**标记为 `主表复核无新增`（静态表/PDF/SVG/数据载荷/活榜逐格精确匹配，含 `personamem-v2` 高分 PDF 图像视觉核对 36/36 全对）。
  - **5 张**标记为 `已定点核对，范围见说明`：`vals-index-v2-3`（41/41 全对，活榜新增 2 项）、`aa-cyber-index`/`cwe-bench-v1`/`cybergym-e2e`（AA SSR 默认 27 条记录匹配，全量 41 项结构完整）、`pronunciation-robustness`（28/36 匹配，8 项活榜更新）。
  - **2 张**标记为 `部分核对，仍需补查`：`robotarena-infinity`（原表图 6–7 为位图 PNG）、`speech-agent-arena`（两张柱状图为图片/客户端渲染）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第四批 20 张只读复核卡片状态

- 按官方来源只读复核 20 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **18 张**标记为 `主表复核无新增`（静态表/xlsx/JS 数据块/快照逐格核对精确匹配，0 差异/0 重复；备注 `vqa-rad` 报告 `locator` 写为 `Tables 2–3`，Nature 网页索引为 `Tables 3–4`）。
  - **2 张**标记为 `已定点核对，范围见说明`：`spatialbench-verified`（48/48 全对，活榜新增 3 项）、`aa-video-t2v`（45 行中 27 行存在持续投票 Elo 漂移）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第三批 32 张只读复核卡片状态

- 按官方来源只读复核 32 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **21 张**标记为 `主表复核无新增`（静态表/数据块/快照逐格核对精确匹配，0 差异/0 重复）。
  - **8 张**标记为 `已定点核对，范围见说明`：`cursorbench-4`（4.0 已升级至 4.1）、`aa-wer`（63/65，2 项变更）、`vibe-code-bench-v1-1-1`（+1 `Kimi K3.2 Flash`）、`aa-image-editing`（Elo 漂移）、`excel-emb-v1-1`（活榜 +1）、`finance-agent-v2-1`（活榜 +1）、`aa-tts-controlled-voice`（58/59，#1 替换）、`vals-finance-index`（+1 `Kimi K3.2 Flash`）。
  - **3 张**标记为 `部分核对，仍需补查`：`vending-bench-2`（SSR 仅前 9/77）、`prbench`（表 5–6 26/26 全对，图 5 40 项为位图未读）、`frontiercs-2`（前端 JS 动态计算，待浏览器复核）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总第二批 60 张只读复核卡片状态

- 按官方来源只读复核 60 张卡片（本提交 **0 数值改动**，未修改 `content/reports/` 与 `BENCHMARK_AUDIT.md`）：
  - **51 张**标记为 `主表复核无新增`（静态表/数据块逐格核对精确匹配，0 差异/0 重复）。
  - **8 张**标记为 `已定点核对，范围见说明`：`smt-comp`（5 份 `best-overall-*` 2,138/2,138 全对，另 89 链接未归档且 `primary` 无数值）、`squad`（EM 178/178 全对，`f1` 未建指标），以及 6 个活榜快照差异已记录（`apex-agents-pro` +12 配置/+36 值、`tax-agent-bench` +1 行 `Kimi K3.2 Flash`、`design-arena` +3 模型、`svgbench` 16 项漂移/2 项资格变更、`aa-tts-provider-voice` +1 模型、`aa-image-t2i` +1 模型）。
  - **1 张**标记为 `部分核对，仍需补查`：`monsoon-asr`（底层 HF 数据集无鉴权返回 HTTP 401，仅完成结构核验）。
- 涉及文件：`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 修正 Open TTS 韩语克隆 sim 错列并补齐 AgentForgetBench 表 2(b) 5 项

- Open TTS Leaderboard（`Korean|clone` 分组）修正 11 条 `sim` 指标错列（原误取 `UTMOS (en)`，已按官方榜单改为 `Average SIM`），净增 0，现 2,028/2,028 项数值与 791/791 项名次对齐。
- AgentForgetBench 按 arXiv 2612.33038v1 表 2(b)（`S4.T2`，Synthetic Factual，Rule-based）补齐 5 条缺失的 `deletedValid`（`row-e20709afef42`: `0.0`、`row-6f52fafe63f3`: `0.0`、`row-0b4a8d30665e`: `2000.0`、`row-85e16a83dcd0`: `0.0`、`row-7e025ba7992d`: `1670.4`），数值 294 → 299。
- 同步更新 `BENCHMARK_COMPLETENESS.csv` 对应两行状态与复核说明（未改动 `BENCHMARK_AUDIT.md`）。
- 涉及文件：`content/reports/hugging-face/organizer-open-tts-leaderboard-results.json`、`content/reports/agentforgetbench/paper-agentforgetbench-results.json`、`BENCHMARK_COMPLETENESS.csv`、`UPDATE_LOG.md`。

## 2027-01-02 · 成绩完整性核查 · 汇总 495 张待核卡片本轮新增的 65 份核查说明

- 逐卡更新 21 张补录和 44 张定点证据，区分同行命中与核实列，更新第 21 至 22 轮复审和未解差异。
- 涉及文件：BENCHMARK_AUDIT.md、BENCHMARK_COMPLETENESS.csv。

## 2027-01-02 · 成绩完整性核查 · 明确 Pipette 时间单位和 MobileWorld 模型版本证据

- 限定仅端到端时间换算为秒。MobileWorld 两个 Qwen3-VL 型号的 Instruct 后缀来自论文正文，保留表中原名。
- 涉及文件：content/reports/artificial-analysis/independent-liquid-ai-pipette-results.json、content/reports/quyu-kong/paper-mobileworld.json。

## 2027-01-02 · 成绩完整性核查 · 补 Open ASR 实时倍速和 MVEB 八列类别均值

- 分别核对 25 项词错率和 16 项均分及名次，补 19 条 RTFx 与 128 个类别值，不为未报值填零。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/open-asr-leaderboard/benchmark.json、content/benchmarks/mveb/benchmark.json、content/reports/hugging-face/paper-open-asr-leaderboard-results.json、content/reports/adnan-el-assadi/paper-mveb-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 ClawGym 和 SpreadsheetBench V2 原表分项

- 补 17 个模型六类任务得分与 8 个模型七项电子表格细分成绩，保留可视化只有准确率的原表结构。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/clawgym-bench/benchmark.json、content/benchmarks/spreadsheetbench-v2/benchmark.json、content/reports/clawgym-bench/paper-clawgym-bench-results.json、content/reports/jian-zhu/paper-spreadsheetbench-v2-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 VibePrevisBench 双重检查与 RewardBench 模板

- 核对模型与档位后补表 2 的 110 项。RewardBench 2 按固定聚合原文件记录 179 条非空聊天模板，不变更成绩。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/vibeprevisbench/benchmark.json、content/reports/klingai-research/organizer-vibeprevisbench-paper-v2.json、content/reports/ai2/organizer-rewardbench-2-results.json。

## 2027-01-02 · 成绩完整性核查 · 纠正 MobileWorld 的框架和执行模型角色

- 前三个组合按论文 4.1 使用 Planner-Executor，UI-Ins-7B 标作执行模型。端到端类别移入配置，退出框架索引。
- 涉及文件：content/reports/quyu-kong/paper-mobileworld.json。

## 2027-01-02 · 成绩完整性核查 · 补 WildASR 表 3 与 Pipette 的预填充数据

- WildASR 口音、儿童与老年语音增加 42 项，保留中英指标差异。Pipette 272 个配置补 544 项，区分预填充时间与端到端时延。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/liquid-ai-pipette/benchmark.json、content/reports/artificial-analysis/independent-liquid-ai-pipette-results.json、content/reports/geeyang-tay/paper-wildasr-results.json。

## 2027-01-02 · 成绩完整性核查 · 去掉第 21 轮复审发现的两处重复测量

- MTEB Code 七语言分项在第二表已按语言记录。FEV 全任务技能分已在表 13 记录，表 16 的胜率对照范围变化不改变技能分基准。撤去 70 和 11 个重复值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mteb-code/benchmark.json、content/reports/mteb-mmteb/organizer-mteb-code-results.json、content/reports/autogluon-amazon/organizer-fev-bench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 VibePrevisBench 场景与 FEV 全任务技能分

- 按原表模型对齐七个场景 77 格。FEV 表 16 对应的 All tasks 组补 11 个 sqlSkill。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/vibeprevisbench/benchmark.json、content/reports/klingai-research/organizer-vibeprevisbench-paper-v2.json、content/reports/autogluon-amazon/organizer-fev-bench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 NL2Repo 与 MTEB Code 跨语言结果

- 区分任务数、通过率、语言 FAR 和输入输出中位数，保留原始缩写。MTEB Code 表 19 追加七种语言各十项。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/nl2repo-pro/benchmark.json、content/benchmarks/mteb-code/benchmark.json、content/reports/heli-qi/paper-nl2repo-pro.json、content/reports/mteb-mmteb/organizer-mteb-code-results.json。

## 2027-01-02 · 成绩完整性核查 · 补韩国医考四类分数和 LocaBench 七档长度

- 表 14 保留 59 个模型的考试分项，不混入考生平均。环境长度逐档对齐 7 个模型。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/kormedmcqa/benchmark.json、content/benchmarks/loca-bench/benchmark.json、content/reports/sunjun-kweon/paper-kormedmcqa.json、content/reports/weihao-zeng/paper-loca-bench.json。

## 2027-01-02 · 成绩完整性核查 · 补 Claw Eval 通过率与 MobileWorld 任务分组

- 保留 General、Multi-turn 与 Overall 的 Score、Pass@3 和 Pass^3。MobileWorld 依据原框架对齐三类成功率，保留未报项。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/claw-eval/benchmark.json、content/benchmarks/mobileworld/benchmark.json、content/reports/claw-eval/organizer-claw-eval-paper-v4.json、content/reports/quyu-kong/paper-mobileworld.json。

## 2027-01-02 · 成绩完整性核查 · 补 Atlas Finance 六类任务及 AutomationBench 成本

- 按模型配对表 3、4，补 Pass@3 和分领域得分共 77 项。AutomationBench 另补六个配置每任务美元成本。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/atlas-finance/benchmark.json、content/benchmarks/automationbench/benchmark.json、content/reports/handshake-ai/paper-atlas-finance.json、content/reports/daniel-shepard/paper-automationbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补阿拉伯语 ASR 表 5 的效率和显存

- 按论文对应 14 个系统，记录实时系数、模型加载和单样本推理显存，保留硬件批量与预热条件。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/open-universal-arabic-asr-leaderboard/benchmark.json、content/reports/elm-research-center/paper-open-universal-arabic-asr-leaderboard-results.json。

## 2027-01-02 · 成绩完整性核查 · 按 LongBench 原表对齐两张任务表

- 用原名配对表 2、3 的 8 个模型，补任务、类别平均、语言分项共 232 格。保留原总分。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/longbench/benchmark.json、content/reports/yushi-bai/paper-longbench.json。

## 2027-01-02 · 成绩完整性核查 · 区分 SWE-bench 补丁应用率和解决率

- 原始论文表 5、6 分三种检索配置补 13 个应用率。保留 GPT-4 随机子集限制。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/swe-bench/benchmark.json、content/reports/carlos-e-jimenez/paper-swe-bench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 MedAgentBench 查询操作及 τ-bench 两领域

- 逐模型对照原表，分别补 24 项，保留原框架和原榜总分。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/medagentbench/benchmark.json、content/benchmarks/tau-bench/benchmark.json、content/reports/yixing-jiang/paper-medagentbench.json、content/reports/sierra-research-princeton/paper-tau-bench.json。

## 2027-01-02 · 成绩完整性核查 · 补 FinQA 程序准确率与 JudgeBench 四个分项

- 核对两篇论文表 2，补 10 与 44 格。程序直接生成未报程序准确率，保留缺测。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/finqa/benchmark.json、content/benchmarks/judgebench/benchmark.json、content/reports/zhiyu-chen/paper-finqa.json、content/reports/sijun-tan/paper-judgebench.json。

## 2027-01-02 · 成绩完整性核查 · 汇总 869 张逐卡证据与第 17 至 20 轮独立复审

- 追加来源配对范围、历史快照差异及待核项。无单列复核说明的卡标明原表定位。区分同行数值匹配和逐项复核，校正三份仅核验未修改的 review.json 日志。
- 涉及文件：BENCHMARK_AUDIT.md、BENCHMARK_COMPLETENESS.csv。

## 2027-01-02 · 成绩完整性核查 · 逐榜期校验棋题均值与标准误

- 新快照令同一模型有两个棋题观测。测试同时断言两期的批次、数值和标准误，区分 GPQA 最高分列与均值列。
- 涉及文件：tests/evaluation-scores.test.ts。

## 2027-01-02 · 成绩完整性核查 · 保留 Epoch 棋题榜新增运行与标准误

- 逐运行对齐原 190 条，另存 191 条新榜，Kimi K3.2 Flash Max 均值 45%、标准误 5 个百分点。抓取时间不替代披露日。
- 涉及文件：content/reports/epoch-ai/epoch-chess-puzzles-chess-puzzles-20270101.json。

## 2027-01-02 · 成绩完整性核查 · 按原始模型和推理配置补 MLCR-AA 快照

- 核对既有 223 行主指标，另存 225 行，保留历史披露。
- 涉及文件：content/reports/artificial-analysis/independent-mlcr-aa-results-2027-01-01.json。

## 2027-01-02 · 成绩完整性核查 · 保留 FrontierPhysics 与 GDP.pdf 各自新旧榜期

- 按 AA 原始配置保存 132 和 128 行，分别比历史多 5 项。API 比例换算为页面百分数，未确认型号使用原名。
- 涉及文件：content/reports/artificial-analysis/independent-frontierphysics-results-2027-01-01.json、content/reports/artificial-analysis/independent-gdp-pdf-results-2027-01-01.json。

## 2027-01-02 · 成绩完整性核查 · 补 LiveWorldBench 三类场景的通过率

- 18 个模型配置逐行比对，软件、游戏、机器人三域的分子与分母分别相加均还原总数。保留零分、加速设置和各域原始计数。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 已核验且内容未变的文件为 content/benchmarks/liveworldbench/review.json。
- 修改文件为 content/benchmarks/liveworldbench/benchmark.json、content/reports/agent-frontier/organizer-liveworldbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 ParseBench 2 六维原始成绩

- 按 v2.4.0 CSV 逐项对齐原 69 项综合成绩，增加 414 个维度值，原综合指标仍为首页默认项。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 已核验且内容未变的文件为 content/benchmarks/parsebench-2/review.json。
- 修改文件为 content/benchmarks/parsebench-2/benchmark.json、content/reports/llamaindex/organizer-parsebench-2-results.json。

## 2027-01-02 · 成绩完整性核查 · 补齐 LiveKit 四列误切率和延迟

- 对齐固定提交的 16 行，保留缺测空格及原主指标，区分毫秒和百分比。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 已核验且内容未变的文件为 content/benchmarks/livekit-eot-bench/review.json。
- 修改文件为 content/benchmarks/livekit-eot-bench/benchmark.json、content/reports/livekit/organizer-livekit-eot-bench-results.json。

## 2027-01-02 · 成绩完整性核查 · 按 NC-Bench 原榜 CoT 栏校正思考条件

- 逐行检查 214 行，补齐 46 行明确勾选，3 个仅原名含 Reasoning 的 Gemini 配置保留冲突说明。横线不推断为关闭，不改成绩。
- 涉及文件：content/reports/novelcrafter/organizer-nc-bench-results-20270101.json。

## 2027-01-02 · 成绩完整性核查 · 补 NC-Bench 和 MisalignmentBench 原榜分列

- NC-Bench 新增独立 214 行八个分项与 Total 快照，保留旧日期。MisalignmentBench 校对已有 32 个值并补六列 192 个汇总值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/nc-bench/benchmark.json、content/benchmarks/nc-bench/review.json、content/benchmarks/misalignmentbench/benchmark.json、content/benchmarks/misalignmentbench/review.json、content/reports/novelcrafter/organizer-nc-bench-results-20270101.json、content/reports/antinuous-research/organizer-misalignmentbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 纠正三张 Vals 快照的九个小数秒

- 第 19 轮独立复核后按完整时分秒重算四张主榜共 266 行 Duration/Test，恢复被截断的九个小数秒，再次校对差异为零。
- 涉及文件：content/reports/vals-ai/vals-hlab-vals-v1-1-snapshot-20270101.json、content/reports/vals-ai/vals-legal-research-vals-snapshot-20270101.json、content/reports/vals-ai/vals-legal-research-vals-v2-snapshot-20270101.json。

## 2027-01-02 · 成绩完整性核查 · 补 Vals HLAB 与 MysteryMechanism 两张主榜

- 将 59 和 43 行对应分数、成本、用量和时间按独立 UTC 快照保存，未披露的单元格保持缺失。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/hlab-vals-v1-1/benchmark.json、content/benchmarks/hlab-vals-v1-1/review.json、content/benchmarks/mysterymechanism/benchmark.json、content/benchmarks/mysterymechanism/review.json、content/reports/vals-ai/vals-hlab-vals-v1-1-snapshot-20270101.json、content/reports/vals-ai/vals-mysterymechanism-snapshot-20270101.json。

## 2027-01-02 · 成绩完整性核查 · 收录 Vals 法律检索两个版本的独立快照

- 保留原榜历史，补两版本当前分数、Token、单题费用及用时。按 UTC 观测日记录，区分榜面 Muse Spark 1.3 和 Max。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/legal-research-vals/benchmark.json、content/benchmarks/legal-research-vals/review.json、content/benchmarks/legal-research-vals-v2/benchmark.json、content/benchmarks/legal-research-vals-v2/review.json、content/reports/vals-ai/vals-legal-research-vals-snapshot-20270101.json、content/reports/vals-ai/vals-legal-research-vals-v2-snapshot-20270101.json。

## 2027-01-02 · 成绩完整性核查 · 纠正 AA 仿真占位成绩并补真机任务

- 仿真按官方客户端 formal 试验复算 80 个任务均值，恢复 8 个官方 index 总分。真机补 40 个任务分、执行框架和推理档。独立核对两个 v0.1 协议。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/aa-robotics/benchmark.json、content/benchmarks/aa-robotics/review.json、content/benchmarks/aa-robotics-sim/benchmark.json、content/benchmarks/aa-robotics-sim/review.json、content/reports/artificial-analysis/organizer-aa-robotics-results.json、content/reports/artificial-analysis/organizer-aa-robotics-sim-results.json。

## 2027-01-02 · 成绩完整性核查 · 按默认表为大榜生成首页缩略成绩

- 复用详情的选表、选指标和分项逻辑。超过 500 条且可缩减过半时，首页仅加载默认行和所用出处。MILU 缩略数据 24441 字节，详情保留 28578032 字节完整数据。回归覆盖每张卡的非空行、来源和指标。
- 涉及文件：scripts/content-pipeline.ts、src/preview/available.ts、src/preview/CardScores.vue、src/preview/scorePreview.ts、tests/evaluation-scores.test.ts。

## 2027-01-02 · 成绩完整性核查 · 修复复用行在详情页的分项归属

- 第 18 轮复核，MDPBench 表 7 的原图与校正结果合并到同一个 Overall 分项，GameDevBench 表 4 的 Full 对照保留名称，验证 6、28、28 条。
- 涉及文件：src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-02 · 成绩完整性核查 · 补 WebsiteBench 资源用时与 SWE-ContextBench 效率

- 按各自来源补入 64 和 70 项，保留 WebsiteBench 运行设置与合格样本数，区分 SWE 两种上下文设置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/websitebench/benchmark.json、content/benchmarks/websitebench/review.json、content/benchmarks/swe-contextbench/benchmark.json、content/benchmarks/swe-contextbench/review.json、content/reports/yuxuan-zhang/paper-websitebench-results.json、content/reports/jiayuan-zhu/paper-swe-contextbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 Video2World 和 Wild-OmniDocBench 原始分项

- 表 2 九模型新增 81 个分项并补执行框架与有依据的推理档，另录 Wild 表 3 七系统的 21 个分数。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/video2world/benchmark.json、content/benchmarks/video2world/review.json、content/benchmarks/wild-omnidocbench/benchmark.json、content/benchmarks/wild-omnidocbench/review.json、content/reports/jinzhou-tang/paper-video2world-results.json、content/reports/gengluo-li/paper-wild-omnidocbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 分开 MILU 领域分数和相对变化

- 表 4 补 144 个领域及均值，表 5 补 39 个相对变化，按原文用 relative-percent 保留负数。验证得分 46 表和变化指标单独一表。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/milu/benchmark.json、content/benchmarks/milu/review.json、content/reports/sshubam-verma/paper-milu.json、tests/evaluation-scores.test.ts。

## 2027-01-02 · 成绩完整性核查 · 补 GameDevBench 核心分、难度和调用成本

- 按表 2 的 28 个执行组合复核表 4、5，补 168 项，回放 Full 的 28 个既有测量，保留截图和视频设置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/gamedevbench/benchmark.json、content/benchmarks/gamedevbench/review.json、content/reports/wayne-chi/paper-gamedevbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 POPE 各模板和 ZoomBench 差值

- 补 POPE 表 4–6 原表值和模板说明，保留疑义注记。ZoomBench 表 7 逐格核 112 项，补原文差值 56 项，其他矩阵不变。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/pope/benchmark.json、content/benchmarks/pope/review.json、content/benchmarks/zoombench/benchmark.json、content/benchmarks/zoombench/review.json、content/reports/ruc-ai-box/paper-pope-results.json、content/reports/lai-wei/paper-zoombench-results.json。

## 2027-01-02 · 成绩完整性核查 · 区分 MemoryArena 子任务和完整任务的时间

- 保留表 3 的总体 SR，分任务补 132 项，表 4、5 补 156 个耗时，区分记忆类型。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/memoryarena/benchmark.json、content/benchmarks/memoryarena/review.json、content/reports/memoryarena-stanford-ucsd/paper-memoryarena-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 FrontierScience Research 59 题 Codex 独立结果

- 第 17 轮复核表 12，补 66.1，保留表 13 配对 15 题实验，不收 Published 列。
- 涉及文件：content/reports/jiacheng-sang/codex-agents-2612-33016v2.json。

## 2027-01-02 · 成绩完整性核查 · 分开 FollowBench 的均值与难度并恢复 MILU 总表优先

- 修复第 17 轮指出的混排，补裁判和生成条件。为 7 张表的均值和 L1–L5 各 13 项、MILU 45 表与首屏 27 个均值添加断言。MemoryArena 细分任务单独筛选。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/followbench/benchmark.json、content/benchmarks/followbench/review.json、content/benchmarks/milu/benchmark.json、content/benchmarks/milu/review.json、content/reports/followbench/paper-followbench-results.json、src/preview/scoreTasks.ts、src/preview/scores.ts、tests/evaluation-scores.test.ts。

## 2027-01-02 · 成绩完整性核查 · 标注专用智能体的辅助模型

- 第 17 轮复审，按表 13 脚注及辅助模型说明补 EnSI-RAG 与 FrontierAgent 的 Luna 分工，不改变主模型与分数。
- 涉及文件：content/reports/jiacheng-sang/codex-agents-2612-33016v2.json。

## 2027-01-02 · 成绩完整性核查 · 补 MDPBench 的组件、对照和标准差

- 表 2–4、7、8 补入 775 项，另将表 7 Original 的九项映射到已有测量。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mdpbench/benchmark.json、content/benchmarks/mdpbench/review.json、content/reports/zhang-li/paper-mdpbench.json。

## 2027-01-02 · 成绩完整性核查 · 压缩 MILU 分表选择器文案

- 减少机构前缀，超长名称保留首尾，避免超过 48 字符上限，完整身份仍由原表与行保存。
- 涉及文件：content/reports/sshubam-verma/paper-milu.json。

## 2027-01-02 · 成绩完整性核查 · 补 MILU 语言成绩和 44 张科目附表

- 保留 27 个原文平均，补表 3 的 297 个语言得分和表 11–54 的 31160 个分数。用表号与模型名区分表块，标注平均选项。
- 涉及文件：content/reports/sshubam-verma/paper-milu.json。

## 2027-01-02 · 成绩完整性核查 · 补 ProactiveVideoQA 三个权重下的任务结果

- 校验表 3 的 WEB 12 个原值，补 144 个原表值，分开人类参考和模型分组。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/proactivevideoqa/benchmark.json、content/benchmarks/proactivevideoqa/review.json、content/reports/yueqian-wang/paper-proactivevideoqa-results.json。

## 2027-01-02 · 成绩完整性核查 · 补三张智能体表的共同推理设置

- 按论文实验条件记录 gpt-5.6-sol 的 medium 档和每例一次，与同一报告既有条件一致。
- 涉及文件：content/reports/jiacheng-sang/codex-agents-2612-33016v2.json。

## 2027-01-02 · 成绩完整性核查 · 补 FollowBench 六张约束表和分级结果

- 复核表 2 的 39 值，新增分级 130 项并按表 7–12 分开六类约束的 1014 项。
- 涉及文件：content/reports/followbench/paper-followbench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 Skill-Use 与 Workspace-Bench-Lite 的框架实验

- Skill-Use 表 1 补 96 值，Lite 表 4 按 28 个框架与模型组合补 84 个难度分值和 112 个阈值结果。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/skill-use/benchmark.json、content/benchmarks/skill-use/review.json、content/benchmarks/workspace-bench-lite/benchmark.json、content/benchmarks/workspace-bench-lite/review.json、content/reports/jinyi-han/paper-skill-use-results.json、content/reports/workspace-bench/paper-workspace-bench-lite-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 Codex 与三项专用智能体配对实测

- 按表 12、13 和任务描述，补 BRIGHT、OOLONG-synth 256K 与 FrontierScience Research 共 8 项。分开各自样本和执行框架，排除 Published 转引。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/oolong/benchmark.json、content/benchmarks/oolong/review.json、content/reports/jiacheng-sang/codex-agents-2612-33016v2.json。

## 2027-01-02 · 成绩完整性核查 · 补 CLINC150 稀疏场景实验与 3DSRBench 附表

- 补 CLINC150 表 3 的 24 项、3DSRBench 表 2–4 的 160 项，另复用 LLaVA 基线 5 个位置。
- 涉及文件：content/reports/clinc/paper-clinc150-results.json、content/reports/johns-hopkins-university-ccvl-et-al/3dsr-real-t1.json。

## 2027-01-02 · 成绩完整性核查 · 补 SWE-Refactor-Bench 单题费用

- 表 3 按参评对象、执行框架和推理档对齐 26 行，保留原有 52 项，新增 26 个单题成本。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/swe-refactor-bench/benchmark.json、content/benchmarks/swe-refactor-bench/review.json、content/reports/deyao-hong/paper-swe-refactor-bench-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 RefVIE 和 Sparkle 分项

- 按表 4 和表 5 补 42 个主体、背景及编辑分项结果，保留原综合分和 Vidu 选择说明。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/refvie-bench/benchmark.json、content/benchmarks/refvie-bench/review.json、content/benchmarks/sparkle-bench/benchmark.json、content/benchmarks/sparkle-bench/review.json、content/reports/org-d88fc598b80a/2612-05429v1-s6-t4-5-release.json、content/reports/org-d88fc598b80a/2612-05429v1-s6-t5-5-release.json。

## 2027-01-02 · 成绩完整性核查 · 补 INCLUDE 题集和主题实验

- 表 1–3 补 289 值，保留表 4 的 Harness-Eval。区分提示语言和题库语言，注明重复总分的冲突。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/include/benchmark.json、content/benchmarks/include/review.json、content/reports/angelika-romanou/paper-include-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 DocOps 技能消融对照

- 按附录 E 表 5 录入 160 个原值，分开原成功率与技能增量。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/docops/benchmark.json、content/benchmarks/docops/review.json、content/reports/jiazhen-jiang/paper-docops-results.json。

## 2027-01-02 · 成绩完整性核查 · 补 Roboflow 两个赛道用量、费用及耗时

- 按官网 124 行 OCR 和 115 行物体检测逐行比对模型名、推理档、名次和任务值，补 716 项。价格日期单列在表注，K 按原精度换算，未公开的耗时不填。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/roboflow-vision-evals/benchmark.json、content/benchmarks/roboflow-vision-evals/review.json、content/reports/roboflow/organizer-roboflow-vision-evals-results.json。

## 2027-01-02 · 成绩完整性核查 · 记录第 16 轮独立验收和两批核对进度

- 审核员复查 2d90d202 确认两项问题修复。全站清单同步撤回一条非独立实测，分开标明已补录、部分核对和待逐表核查。
- 涉及文件：BENCHMARK_AUDIT.md、BENCHMARK_COMPLETENESS.csv。

## 2027-01-02 · 成绩完整性核查 · 撤回 ChartQA 转载对照并更正 RealSI 统计说明

- 第 16 轮复审核对 ChartQAPro 附录 A.7 表 10，Claude Sonnet 3.5 在 ChartQA 的 90.5 仅作出处线索，无法核实独立复测，撤出一项实测。同步修正 RealSI 表 4 共 54 项，其中 18 项属于 CoVoST2，已录的 36 项不变。
- 涉及文件：content/reports/ahmed-masry/paper-chartqapro-results.json。

## 2027-01-02 · 成绩完整性核查 · 同步第 15 轮复核和后续逐表核查数字

- 统一按 220d1bbf 的报告数值复算，补上此前滞后的五张卡片及之后核查结果。基线 172719 格，现有 234290 格，框架计数 34696。
- 涉及文件：BENCHMARK_AUDIT.md、BENCHMARK_COMPLETENESS.csv。

## 2027-01-02 · 成绩完整性核查 · 为同名未绑定对象标明各自原表并回归分表搜索

- 模型来源对话框给重名的原表行追加表名，不推断模型身份。KOR 三张表独立筛选，验证三个 Yi-Large 选项各自七个指标均可查看。两项 Chromium 回归通过。
- 涉及文件：src/preview/ModelEvidence.vue、tests/browser/layout.test.ts。

## 2027-01-02 · 成绩完整性核查 · 按原表列序校正 Babelfish 并核对 RealSI 实际增量

- 逐格核对表 2 后纠正 17 个值，RealSI 此轮净增 134 个，更新上一条日志里表 4 跨评测的统计说明。
- 涉及文件：content/reports/timekettle/paper-babelfish-realsi.json。

## 2027-01-02 · 成绩完整性核查 · 补 RealSI 长短集与两类延迟口径

- 按 Babelfish 表 2 补六个系统、双方向两套题集的 96 个成绩，分离模拟流式和实测墙钟延迟，区分 COMET 版本。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/realsi/benchmark.json、content/benchmarks/realsi/review.json、content/reports/timekettle/paper-babelfish-realsi.json。

## 2027-01-01 · 成绩完整性核查 · 恢复 RealSI 双方向延迟及小样本结果

- 表 4 共 54 个延迟值，只取 RealSI 双方向的 36 个值，排除 CoVoST2 的 18 个值。另取表 3 脚注 CLASI 全量十样本的两个 VIP。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/realsi/benchmark.json、content/benchmarks/realsi/review.json、content/reports/bytedance/2407-21646v2-s4-t3-release.json。

## 2027-01-01 · 成绩完整性核查 · 补 ChartQA 和 ChartQAPro 题型与对照实验

- ChartQA 补原表和新论文对照。Pro 表 3 按 63 个行配置补五类题型，人类单列，表 4 收录不同实验条件。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/chartqapro/benchmark.json、content/benchmarks/chartqapro/review.json、content/reports/ahmed-masry/paper-chartqa.json、content/reports/ahmed-masry/paper-chartqapro-results.json。

## 2027-01-01 · 成绩完整性核查 · 清理 BLINK 的 Yi-VL 脚注编号

- 按名称合并论文左右表块复核 630 值，移除 4 个误当版本的脚注，保留原始行键。另核 RefCOCO 两表拆分后的 72 项。
- 涉及文件：content/reports/blink/paper-blink-results.json。

## 2027-01-01 · 成绩完整性核查 · 纠正 ToolRet 重排方法与初检模型归属

- 第 15 轮按正文和附录 D 更正 40 行 140 项，将交叉编码器重排与 NV-Embed-v1 初检记入配置，保留各表指令与检索范围，不再用方法类别计执行框架。
- 涉及文件：content/reports/zhengliang-shi/paper-toolret-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 CREF 论文主榜和缺失率

- 表 8 的 26 行与动态快照独立展示，区分数据截止和报告公开时间。排除不同时间窗与反推结果。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/cref-live/benchmark.json、content/benchmarks/cref-live/review.json、content/reports/autogluon-cref/organizer-cref-live-paper-table-8.json。

## 2027-01-01 · 成绩完整性核查 · 补 KOR-Bench 无规则问题两张附表

- 表 14、15 各 16 行，区分零样例和三样例；复核原表 2 的 434 个值。未将提示示例数误当采样次数。
- 涉及文件：content/reports/kaijing-ma/paper-kor-bench.json。

## 2027-01-01 · 成绩完整性核查 · 补 EVA 九语种两项指标和原始置信区间

- 按官方站点数据分列每个语言的 6 个系统，保留各语言的采样数和置信区间。总表不改。
- 涉及文件：content/reports/servicenow-research/organizer-eva-multilingual-results.json。

## 2027-01-01 · 成绩完整性核查 · 保留 Voice Arena 新旧听写快照

- 按官网公开 150 条的同一范围分开两次观察，新增 26 行三列、原名次及带哈希的站点资源出处。旧快照不改写。
- 涉及文件：content/reports/voice-arena/organizer-voice-arena-dictation-bench-results-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 锁定 CoffeeBench 误差和 IMO 运行次数

- 按 mini-SWE-agent 和推理档检验两项均值及误差。逐指标验证 IMO 主表有两行单次、十一行八次运行。
- 涉及文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 收录 IMO-AnswerBench 论文主表及原题对照

- 表 4 共 13 行、表 9 原题 5 行，各含总准确率和 4 科成绩。区分单次与八次均值，排除中止测试，注明 o4-mini 两表代数值差异。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/imo-answerbench/benchmark.json、content/benchmarks/imo-answerbench/review.json、content/reports/google-deepmind/organizer-imo-answerbench-paper-v1.json。

## 2027-01-01 · 成绩完整性核查 · 汇总 14 轮独立复核与逐卡差异

- 列出提交边界及关键纠错。869 卡累计净增 60378 项，区分补录、核对、仅读取与无法读取，保留原文冲突。
- 涉及文件：BENCHMARK_AUDIT.md、BENCHMARK_COMPLETENESS.csv。

## 2027-01-01 · 成绩完整性核查 · 修正 CoffeeBench 表 10 的 Sonnet 低推理私信标准差

- 第 14 轮逐对核对 112 个均值和标准差，Sonnet 低档修为 4±1，Haiku 的 4±3 保留。
- 涉及文件：content/reports/issa-sugiura/paper-coffeebench-results.json。

## 2027-01-01 · 成绩完整性核查 · 明确 GIFT-Eval 表 23 两组训练数据条件

- 按表 23 将重训数据集和原 LOTSA 预训练分组写入行条件。复核附录表 15–18 的 1386 个值和固定榜 8536 个值，不修改匹配项。
- 涉及文件：content/reports/salesforce-ai-research/organizer-gift-eval-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 ToolRet 两种指令条件下的细分成绩

- 补附录表 12、13 共净增 621 项，区分检索场景。表 13 标题与正文有冲突，记录 D.4 解释及歧义。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/toolret/benchmark.json、content/benchmarks/toolret/review.json、content/reports/zhengliang-shi/paper-toolret-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 GIFT-Eval 表 23 的重训对照

- 51 行补 102 个非缺失值，区分重训与预训练数据重叠组，保留现有快照。
- 涉及文件：content/reports/salesforce-ai-research/organizer-gift-eval-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 SWE 多模态平均费用及 ToolSandbox 分项

- 保留 SWE 主指标，为 10 行附上原表费用，ToolSandbox 按表 5 单列测试条件。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/swe-bench-multimodal/benchmark.json、content/benchmarks/swe-bench-multimodal/review.json、content/reports/john-yang/paper-swe-bench-multimodal.json、content/reports/apple/paper-toolsandbox-results.json。

## 2027-01-01 · 成绩完整性核查 · 纠正 CoffeeBench 净收益与误差错位

- 按表 2 原始正负号恢复 10 行，并补费用、收入和毛利等列。表 8 与表 10 按框架和推理条件分开。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/coffeebench/benchmark.json、content/benchmarks/coffeebench/review.json、content/reports/issa-sugiura/paper-coffeebench-results.json。

## 2027-01-01 · 成绩完整性核查 · 按判卷方式和工作流任务数筛选 Finch

- 工作流和其他文件类型需要按子集查看，分开七组并核对各组行数。
- 涉及文件：src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 恢复 WikiText 表 5 两项展示并补 PerfRace 框架

- 第 13 轮复核，表 5 引用原表 3 的 19.79 和 20.51，不重复计算测量。主实验与消融标记初始框架，主表采样次数为 3。
- 涉及文件：content/reports/alexei-baevski/paper-adaptive-input-wikitext-103.json、content/reports/microsoft-research/organizer-perfrace-bench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 Habitat 3 附表并说明图表冲突

- 第 13 轮复审，补 44 项并回放 33 项，更正替换 oracle 的名称。三处冲突保留图 4 数值并在两表备注逐项说明。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/habitat-3/benchmark.json、content/benchmarks/habitat-3/review.json、content/reports/xavier-puig/paper-habitat-3-results.json。

## 2027-01-01 · 成绩完整性核查 · 核对 Harvey 共识与 Putnam 计分

- 补图 4 的 11 组双指标，排除图示估计值，说明 Putnam 的判卷与题目。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/harvey-lab-2-0/benchmark.json、content/benchmarks/harvey-lab-2-0/review.json、content/reports/harvey-ai/organizer-harvey-lab-2-0-consensus.json、content/reports/mistral/official-putnam-2026.json。

## 2027-01-01 · 成绩完整性核查 · 拆分 Crosby 侧别与轮次并补 Finch 实验

- 区分两种红线统计，补 Finch 表 2–4 可核实数值，保留表 5 原记录。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/crosby-redlinebench/benchmark.json、content/benchmarks/crosby-redlinebench/review.json、content/benchmarks/finch-finworkbench/benchmark.json、content/benchmarks/finch-finworkbench/review.json、content/reports/crosby-micro1/organizer-crosby-redlinebench-results.json、content/reports/finch-members/paper-finch-finworkbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 Scan Anything 分项与置信区间

- 恢复原榜 35 个数值及披露的 95% 区间，缺测保持为空。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/scan-anything-1-0/benchmark.json、content/benchmarks/scan-anything-1-0/review.json、content/reports/amazon-far/organizer-scan-anything-1-0-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 Kimi 发布图中的编码与幻觉评测对照

- 核对图注和脚注，分别保留 Kimi Code 长程任务及 Hallu 两组配置。未按竞品推测技术条件。
- 涉及文件：content/reports/moonshot-ai/kimi-k3-1-pro-release-4459a263abe3.json。

## 2027-01-01 · 成绩完整性核查 · 补 Step 5 与 Meta 的原图模型对照

- 恢复 AutoData 提升分及 PSI 对照。独立标识自测和未确认复测的引用，不把竞品得分改为厂商自测。
- 涉及文件：content/reports/stepfun/step-5-report.json、content/reports/meta/muse-wonder-release.json。

## 2027-01-01 · 成绩完整性核查 · 区分 SWE 独立运行日期并回归全站重名图签

- 将两次 Epoch 运行和两条 Solver 提交的原文日期写入配置。遍历全部可见原表、指标与分项，防止同一图签对应不同数值。
- 涉及文件：content/reports/epoch-ai/epoch-swe-bench-verified-swe-bench-verified.json、content/reports/swe-bench/organizer-swe-bench-verified-2026-12-31.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 PerfRace 费用及 Six Easy Tasks 零值

- 区分费用、消融和泛化设置，保留 Six Easy Tasks 十二项显式零值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/perfrace-bench/benchmark.json、content/benchmarks/perfrace-bench/review.json、content/reports/microsoft-research/organizer-perfrace-bench-results.json、content/reports/robocurve/organizer-six-easy-tasks-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 Crosby 与 Finch 分项

- Crosby 图 4 和图 5 补分项，Finch 表 5 的通过数及一致性与原分数分开。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/finch-finworkbench/benchmark.json、content/benchmarks/finch-finworkbench/review.json、content/reports/crosby-micro1/organizer-crosby-redlinebench-results.json、content/reports/finch-members/paper-finch-finworkbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 GDPval 表 2 的胜率

- 表 2 的四项 Win rate 单列，未与图 5 胜或平比例合并。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/gdpval/benchmark.json、content/benchmarks/gdpval/review.json、content/reports/openai/organizer-gdpval-results.json。

## 2027-01-01 · 成绩完整性核查 · 按原表行列重核 UniVTAC 并统一同名图签

- 三张表逐项核实，修正表 II 的 3 项和表 III 的 18 项，回放 Full 和 200K 共 18 个基线位置。首页和详情共用同名条件差异，保留未筛选时的图签。新增 Insert Tube 和五个跨卡重名样例回归。
- 涉及文件：content/reports/d-robotics/paper-univtac-results.json、src/preview/CardScores.vue、src/preview/ScoreBoard.vue、src/preview/ScorePlot.vue、src/preview/scoreTasks.ts、src/preview/scores.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 C3 与 WikiText-103 论文对照

- C3 表 6 补 48 项，WikiText-103 表 3、5 保留 26 项，区分语言模型条件。
- 涉及文件：content/reports/kai-sun/paper-c3-baselines.json、content/reports/alexei-baevski/paper-adaptive-input-wikitext-103.json。

## 2027-01-01 · 成绩完整性核查 · 补 Habitat 3 和 LocoMuJoCo 实验说明

- 补 Habitat 分项成绩和 LocoMuJoCo 两个种子下失败计数的来源说明。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/habitat-3/benchmark.json、content/benchmarks/habitat-3/review.json、content/reports/xavier-puig/paper-habitat-3-results.json、content/reports/firas-al-hafez/paper-locomujoco-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 PushT 两张原表并标出 LeRobot 复测

- 论文表 1、2 补 18 项。模型卡 Theirs 采用原仓库权重，由 LeRobot 复测，记录证据及团队。
- 涉及文件：content/reports/cheng-chi/paper-diffusion-policy-pusht.json、content/reports/hugging-face/vendor-pusht-results.json。

## 2027-01-01 · 成绩完整性核查 · 校正 RoboCasa365 基础策略归属

- 按正文 4.2 节，表 2 起默认策略是 GR00T N1.5。保留表 1 四种方法各自标识。
- 涉及文件：content/reports/robocasa-team/paper-robocasa365-results.json。

## 2027-01-01 · 成绩完整性核查 · 修正全站执行框架统计并更新第二批清单

- 按表、列、行和框架对象去重计数，原 b4ef811e 的 20 张卡漏计 232 项。新增转引计数，刷新至 7b3d52e6，保留无净增的结构调整记录。
- 涉及文件：BENCHMARK_COMPLETENESS.csv。

## 2027-01-01 · 成绩完整性核查 · 说明 AISHELL-4 论文两处表述差异

- 按表 3 保留两组 CER 并标明正文差异，不以重新计算的值覆盖原文。
- 涉及文件：content/reports/aishell/paper-aishell-4-results.json。

## 2027-01-01 · 成绩完整性核查 · 还原 RoboCasa365 与 OmniInteract 对照项

- 补训练结果及不同交互类别的 IA-QTF1，避免仅展示全局值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/omniinteract/benchmark.json、content/benchmarks/omniinteract/review.json、content/reports/robocasa-team/paper-robocasa365-results.json、content/reports/xudong-lu/paper-omniinteract-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 UniVTAC 按任务与训练规模的成功率

- 三个表块保留预训练数据规模及分任务成绩，共 117 行。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/univtac/benchmark.json、content/benchmarks/univtac/review.json、content/reports/d-robotics/paper-univtac-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 DocLayNet 与 PubLayNet 原文行列

- DocLayNet 表 2 按模型和文档类型展开；PubLayNet 表 III 分开验证集和测试集。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/publaynet/benchmark.json、content/benchmarks/publaynet/review.json、content/reports/ibm-research-deep-search/paper-doclaynet-results.json、content/reports/ibm-research-australia/paper-publaynet-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 DRACO 分析与 GDPval 成本对照

- 记录七个系统的未加权通过率与标准差及用量，GDPval 估算条件独立存放，未按图形推算成绩。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/draco/benchmark.json、content/benchmarks/draco/review.json、content/benchmarks/gdpval/benchmark.json、content/benchmarks/gdpval/review.json、content/reports/perplexity-harvard/paper-draco-results.json、content/reports/openai/organizer-gdpval-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 CUA World 与 DeepResearch II 汇总列

- 恢复两种预算下的长任务表现，DeepResearch II 保留服务原名与四项实验指标。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/cua-world/benchmark.json、content/benchmarks/cua-world/review.json、content/benchmarks/deepresearch-bench-ii/benchmark.json、content/benchmarks/deepresearch-bench-ii/review.json、content/reports/pranjal-aggarwal/paper-cua-world.json、content/reports/deepresearch-bench-ii-muset-ai/organizer-deepresearch-bench-ii-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 BrowseComp-ZH 和 CRAG 原始表

- 补准确率与校准误差两列。区分 CRAG 两张表与人工评估，未补空白延迟。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/browsecomp-zh/benchmark.json、content/benchmarks/browsecomp-zh/review.json、content/reports/peilin-zhou/paper-browsecomp-zh-2504-19314v2.json、content/reports/xiao-yang/paper-crag-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 BankerToolBench 与 CodeActionBench 实验分项

- 补后训练实验和耗时标准差，区分九个执行配置，未披露的 wait 保持空值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/bankertoolbench/benchmark.json、content/benchmarks/bankertoolbench/review.json、content/benchmarks/codeactionbench/benchmark.json、content/benchmarks/codeactionbench/review.json、content/reports/handshake-ai-research/paper-bankertoolbench-results.json、content/reports/yiheng-lyu/paper-codeactionbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 恢复 GeneBench-Pro 两个完整区间并去重公告

- 补充表 2 五列每列 60 项，28.7±6.3 与 31.5±7.3 使用论文原名。两项均在正式发布前由主办方披露，不再反向绑定正式版，原公告链接随原表保留，删除只有两项重复结果的独立文件，旧报告地址停用。断言全套行数和两项误差。
- 涉及文件：content/reports/openai/organizer-genebench-pro-paper-2026-06-30.json、content/reports/openai/vendor-genebench-pro-results.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 汇总 869 张卡的原表核查与增量

- BENCHMARK_COMPLETENESS.csv 以 8d74c343 为基线，统计至 d967a9e3，固定首批 155 张；数值含对照，复用位置另计，来源可读不代表完整。首批已补、主表无新增、局部差异分别登记。
- 涉及文件：BENCHMARK_COMPLETENESS.csv。

## 2027-01-01 · 成绩完整性核查 · 区分 GeneBench-Pro 完整套件和独立预览

- 明确同日公告与原表对应关系，公开子集保留独立出处与条件。
- 涉及文件：content/reports/mercor/independent-mercor-genebench-pro-2027-01-01.json、content/reports/openai/vendor-genebench-pro-results.json。

## 2027-01-01 · 成绩完整性核查 · 明确 AIME 运行次数、原始标识与误差定义

- 补 MathArena 可追溯原名及 Vals AI 的 8 次运行说明，区分标准误与置信区间。
- 涉及文件：content/reports/vals-ai/independent-vals-aime-2026-04-16.json、content/reports/matharena/independent-matharena-aime-2025-2027-01-01.json、content/reports/matharena/independent-matharena-aime-2026-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 按原作者附表补 GeneBench-Pro 汇总分

- 仅存补充表 2 的公开汇总，区分各题量范围及运行设置。已有两条同日公告分数不重复计入，主办方试验与独立榜单分开。
- 涉及文件：content/reports/openai/organizer-genebench-pro-paper-2026-06-30.json。

## 2027-01-01 · 成绩完整性核查 · 核对 FrontierScience Research 图 6 与 ChemBench 配置

- 固定 Research 初稿日期与图定位。ChemBench 仅核原表 60 条已验证结果的温度、工具和推理设置，未把 15 条未认证行列入官方成绩。
- 涉及文件：content/reports/openai/organizer-frontierscience-research-results.json、content/reports/lamalab-friedrich-schiller-university-jena-jablonk/organizer-chembench-jablonka-results.json。

## 2027-01-01 · 成绩完整性核查 · 修复 FRAMES 原名及四类图签并核对不同快照

- 撤销论文未说明的 Gemma IT 归属。FRAMES、LongBench、Arena-Hard、DeepSecBench 同名结果显示实验配置。按来源及快照检查 AIME 和 ZTTS 数量。
- 涉及文件：content/reports/google/organizer-frames-paper-v1.json、src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 ZTTS2 语音分项与置信区间

- 原快照独立保留，新增 clean 和 wild 共 1577 行，多指标分开展示。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/ztts2-eval/benchmark.json、content/benchmarks/ztts2-eval/review.json、content/reports/zyphra/organizer-ztts2-eval-results-20270101.json。

## 2027-01-01 · 成绩完整性核查 · 补 CRI 推理档位和区间

- 保留原有快照，新增 CSV 中有原生结果的 300 行与 1030 个置信区间半宽，未生成额外名次。
- 涉及文件：content/reports/redwood-research-anthropic/organizer-conceptual-reasoning-index-results-20270101.json。

## 2027-01-01 · 成绩完整性核查 · 补 GeneBench-Pro 公开预览

- 独立保留十题子集、每题十次和执行框架，仅记录可核实的五项公开汇总。
- 涉及文件：content/reports/mercor/independent-mercor-genebench-pro-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 MathArena 与 Vals AI 的三届 AIME 原表

- Vals AI 按年份各 96 行，MathArena 2025 与 2026 分别保留 61 与 31 行。区分标准误与置信区间，排除预估。
- 涉及文件：content/reports/vals-ai/independent-vals-aime-2026-04-16.json、content/reports/matharena/independent-matharena-aime-2025-2027-01-01.json、content/reports/matharena/independent-matharena-aime-2026-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 恢复 HotpotQA 基线与多配置标识

- 两列按原表位置引用基线。补消融、工具和 ARC 档位标签，分开 MedMCQA 分科结果与原三组框架，回归 8 个消融位置及 20 个学科测试值。
- 涉及文件：content/reports/hotpotqa-carnegie-mellon-stanford-universit-de-mon/organizer-hotpotqa-paper-v1.json、src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 Arena-Hard 三组原榜并去除 HLE 纯文本重复记录

- 固定提交的三组 28 行，截断区间不推算；HLE 两组脚注结果仅在纯文本表计分。
- 涉及文件：content/reports/lmarena/organizer-arena-hard-v2-20250501.json、content/reports/center-for-ai-safety-scale-ai/organizer-hle-paper-v11.json。

## 2027-01-01 · 成绩完整性核查 · 补 FACTS Parametric 及 Gemini MRCR v2 分项

- FACTS 表 6 补 15 行各三项，准确率差异保留原文注释。MRCR v2 分开 128k 累计均值与 1M 单点。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/facts-parametric/benchmark.json、content/benchmarks/facts-parametric/review.json、content/reports/google/2512-10791v1-s1-t1-6-release.json、content/reports/google/vendor-google-mrcr-v2-gemini-31-pro-preview.json。

## 2027-01-01 · 成绩完整性核查 · 补 LongBench v2 与 FRAMES 论文对照

- 分开上下文条件与记忆实验；按 FRAMES 正文标注检索配置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/longbench-v2/benchmark.json、content/benchmarks/longbench-v2/review.json、content/reports/thudm/organizer-longbench-v2-paper-v1.json、content/reports/google/organizer-frames-paper-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 HLE 类别分项及 LiveBench 原论文

- HLE 三个表块分别展示，LiveBench 主表保留 49 个模型的总分和六个类别。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/hle/benchmark.json、content/benchmarks/hle/review.json、content/benchmarks/livebench/benchmark.json、content/benchmarks/livebench/review.json、content/reports/center-for-ai-safety-scale-ai/organizer-hle-paper-v11.json、content/reports/livebench-abacus-ai/organizer-livebench-paper-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 HealthBench 重复试验及 MedXpertQA 分组

- 按原文收录 16 轮实验的统计值，区分医学推理与理解。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/healthbench/benchmark.json、content/benchmarks/healthbench/review.json、content/benchmarks/medxpertqa/benchmark.json、content/benchmarks/medxpertqa/review.json、content/reports/openai/organizer-openai-healthbench-repeat.json、content/reports/medxpertqa/organizer-medxpertqa-paper-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 MedMCQA 与 MedQA 论文分项

- 收录 21 个学科的开发和测试集结果，补 MedQA 分卷对照，区分考试和语言范围。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/medqa/benchmark.json、content/benchmarks/medqa/review.json、content/reports/ankit-pal/paper-medmcqa-results.json、content/reports/di-jin/paper-medqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 KORA 原名行和 Harvey 成本时长

- KORA v2 以原表名称记录第十名，Harvey 81 行补用量及时长，仅 78 项有官方费用。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/harvey-lab/benchmark.json、content/benchmarks/harvey-lab/review.json、content/reports/kora/organizer-kora-v2-results.json、content/reports/vals-ai/independent-harvey-lab-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 B3 附录词元数与 DeepSecBench 官方汇总列

- B3 第四表 19 项中保留一处 N/A。DeepSecBench 逐项对齐 63 个框架和分数，再补 2 项与首发不同的榜内配置，恢复原榜统计列。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/b3-agent-security/benchmark.json、content/benchmarks/b3-agent-security/review.json、content/benchmarks/deepsecbench/benchmark.json、content/benchmarks/deepsecbench/review.json、content/reports/lakera-ai-uk-ai-safety-institute-uk-aisi/organizer-b3-agent-security-results.json、content/reports/vercel/organizer-deepsecbench-board.json。

## 2027-01-01 · 成绩完整性核查 · 逐份校验 Yi 详情的成绩来源

- Yi-1.5-6B 新增 SuperGPQA 20 个成绩值，分别断言三份报告的 6、7、20 条来源链接，保留原 GSM8K 单元格跳转检查。
- 涉及文件：tests/browser/layout.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 RULER 两种权重下的原始排名

- 按表 3 区分两套加权排名，保留原始分数方向。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/ruler/benchmark.json、content/benchmarks/ruler/review.json、content/reports/nvidia/paper-ruler-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 OSWorld 表 5 分域和人类参照

- 将五个领域的表现与整体分数区分，补入原表的人类基线。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/osworld/benchmark.json、content/benchmarks/osworld/review.json、content/reports/tianbao-xie/paper-osworld.json。

## 2027-01-01 · 成绩完整性核查 · 补 Omni Extract 与 PureDocBench 原始分项

- 前者补精确率、召回率、覆盖率，后者按表 2 补三个赛道对应分项。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/omni-extract-bench/benchmark.json、content/benchmarks/omni-extract-bench/review.json、content/benchmarks/puredocbench/benchmark.json、content/benchmarks/puredocbench/review.json、content/reports/datalab/organizer-omni-extract-bench-results.json、content/reports/zhiheng-li/paper-puredocbench.json。

## 2027-01-01 · 成绩完整性核查 · 补 CritPt 论文运行配置

- 表 3 按表 2 的运行设置记录 12 个条件，区分挑战和检查点成绩。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/critpt/benchmark.json、content/benchmarks/critpt/review.json、content/reports/critpt-authors/paper-critpt-2509-26574v4-table-3.json。

## 2027-01-01 · 成绩完整性核查 · 纠正 OR-Bench 温度复用和三类配置图签

- 表 4 复用两条温度零的测量，避免 Llama 重复计分。OR、IFBench、DPG 按温度、训练数量及组件区分图签，断言 10、11、5 个位置均可辨。
- 涉及文件：content/reports/or-bench/paper-or-bench-results.json、src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 恢复 IFBench 原论文六个重复位置

- 表 3、6、7 分别复用三项、两项及一项，另保留表 6 原文的 25.2 并解释与 25.5 的差异尚未确定。
- 涉及文件：content/reports/ai2/organizer-ai2-ifbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 IFMTBench 厂商原表中的对照列

- 按表 4 补 15 个配置的三列原值，标为 comparison 不增加复测，T 与成对的非 T 行按论文标识思考。
- 涉及文件：content/reports/tencent/vendor-ifmtbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 HotpotQA 消融实验并固定 GSM8K 逐题数据修订

- 补表 6 四行、表 7 七行，重复基线不二次写入；GSM8K 使用更新逐题标记的提交及对应日期。
- 涉及文件：content/reports/hotpotqa-carnegie-mellon-stanford-universit-de-mon/organizer-hotpotqa-paper-v1.json、content/reports/openai/organizer-gsm8k-released-completions.json。

## 2027-01-01 · 成绩完整性核查 · 分开 ARC-AGI-3 标准与 Adapter 榜及整轮费用

- 标准 105 行和 Adapter 84 行，分别保留 35 和 23 项主表名次。每题与整轮费用不混用。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/arc-agi-3/benchmark.json、content/benchmarks/arc-agi-3/review.json、content/reports/arc-prize-foundation/organizer-arc-agi-3-results.json。

## 2027-01-01 · 成绩完整性核查 · 还原 ARC-AGI-2 各推理档位和每题成本

- 半公开集 120 个榜内配置外增补 222 个展开档位，保留三项原表参考，339 个成本可核实。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/arc-agi-2/benchmark.json、content/benchmarks/arc-agi-2/review.json、content/reports/arc-prize-foundation/organizer-arc-agi-2-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 HotpotQA MMMLU 与 GSM8K 公开结果

- 按原表保留 HotpotQA 六列、MMMLU 比例转百分数，GSM8K 从作者 1319 题逐题标记汇总，注明计算方式。
- 涉及文件：content/reports/hotpotqa-carnegie-mellon-stanford-universit-de-mon/organizer-hotpotqa-paper-v1.json、content/reports/openai/organizer-openai-mmmlu-aa328c0d.json、content/reports/openai/organizer-gsm8k-released-completions.json。

## 2027-01-01 · 成绩完整性核查 · 还原 SuperGPQA 及 OR-Bench 的附录分项

- 保留 SuperGPQA 表 12–14，OR-Bench 补分类和温度实验。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/supergpqa/benchmark.json、content/benchmarks/supergpqa/review.json、content/benchmarks/or-bench/benchmark.json、content/benchmarks/or-bench/review.json、content/reports/m-a-p/organizer-supergpqa-v4.json、content/reports/or-bench/paper-or-bench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 IFEval 和 IFBench 论文对照

- 保留 IFEval 两个 API 版本原名与四项指标，IFBench 按训练约束及实验条件分表。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/ifeval/benchmark.json、content/benchmarks/ifeval/review.json、content/benchmarks/ifbench/benchmark.json、content/benchmarks/ifbench/review.json、content/reports/google/organizer-ifeval-paper.json、content/reports/ai2/organizer-ai2-ifbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 按固定版本补 AlignBench 与 AGIEval

- AlignBench 23 行分项和总分；AGIEval v1.1 六赛道与旧版结果分离。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/alignbench/benchmark.json、content/benchmarks/alignbench/review.json、content/reports/coai-group-alignbench/organizer-alignbench-results.json、content/reports/microsoft-research/organizer-agieval-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 xAI RealWorldQA 及两份生成实验

- 区分 1 个自测、4 个对照；GenEval 表 2 补九项，DPG 表 5–6 补七项，复用已有基线。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/geneval/benchmark.json、content/benchmarks/geneval/review.json、content/reports/xai/xai-grok-1-5v-realworldqa.json、content/reports/uc-berkeley-allenai-dhruba-ghosh/paper-geneval-results.json、content/reports/tencent/2403-05135v1-s5-t4-9-release.json。

## 2027-01-01 · 成绩完整性核查 · 补 MMLongBench-Doc 和 RefCOCO 原论文对照

- 表 3 按输入与证据保留 240 个值，定位表 2 和表 3 分别补 16 与 56 个测试值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mmlongbench-doc/benchmark.json、content/benchmarks/mmlongbench-doc/review.json、content/benchmarks/refcoco/benchmark.json、content/benchmarks/refcoco/review.json、content/reports/benchmark-authors/paper-mmlongbench-doc-original-results.json、content/reports/benchmark-authors/paper-refcoco-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 Epoch 专项指数与发布时点对照

- 原表逐项补数学与软件工程指数及区间，区分发布日和更新后结果，复用两项已有均值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/epoch-capabilities-index/benchmark.json、content/benchmarks/epoch-capabilities-index/review.json、content/reports/epoch-ai/organizer-epoch-capabilities-index-results.json。

## 2027-01-01 · 成绩完整性核查 · 核正 BrowseComp 快照与禁用浏览条件

- 据论文第 4 节绑定 GPT-4o 和 o1，补 o1 推理强度、检索预览名称及 GPT-4.5 无工具条件。
- 涉及文件：content/reports/openai/paper-browsecomp-v1.json。

## 2027-01-01 · 成绩完整性核查 · 同报告复用保留角色并区分 MMLU 提示图签

- 修复 ERQA 表 1 五项回放的自测和复测标记。MMLU 与 Pro 同模型不同提示在图签区分，测试覆盖两类情形。
- 涉及文件：scripts/evaluation-scores.ts、src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 同步 NL2Repo 主表与厂商来源的浏览器回归

- 默认主指标在首页与详情均应出现 12 个论文结果；显式切换至厂商指标后继续逐表断言行数和链接。
- 涉及文件：tests/browser/layout.test.ts。

## 2027-01-01 · 成绩完整性核查 · 规范 BrowseComp 与 PerceptionBench 条件

- 明确无浏览的两项使用空工具数组，16 行开闭源分组移到备注以免误作实验配置。
- 涉及文件：content/reports/openai/paper-browsecomp-v1.json、content/reports/moonshot-ai/paper-perceptionbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 恢复 FrontierMemory 官方标准差与推理强度

- 逐行核对官方无障碍标签均值，补 31 项标准差含两个零，用成本与得分交叉核对 28 个记忆模型强度。
- 涉及文件：content/reports/letta/organizer-frontier-memory-v1-2-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 MMLU-Pro 直接回答与 ProX 原表回放

- 补五个直接回答与十个 MMLU 对照；ProX 统一 5-shot CoT 条件，表 6 复用 450 个值，逐格对照 1260 项。
- 涉及文件：content/reports/benchmark-authors/paper-mmlu-pro-original-results.json、content/reports/benchmark-authors/paper-mmlu-prox-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 修正 BBH 重复统计与原文差异

- 表 3 复用 17 项汇总，保留 PaLM 同名结果 65.2 与 63.3 并分别说明出处。
- 涉及文件：content/reports/benchmark-authors/paper-big-bench-hard-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 LVBench 六类视频准确率

- 表 3 两个模型各六项，与总体准确率分别展示。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/lvbench/benchmark.json、content/benchmarks/lvbench/review.json、content/reports/lvbench/paper-lvbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 ERQA 与 BabyVision 原表位置

- 区分 Google 自测与其他模型复测，补 Gemini 1.5 两项；补 GRPO 27 项，复用基线。
- 涉及文件：content/reports/google-deepmind/paper-erqa-results.json、content/reports/babyvision/paper-babyvision-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 SimpleVQA 领域与无图实验

- 补中英文、九领域及附录 C 无图对照，保留错答率和未答率方向。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/simplevqa/benchmark.json、content/benchmarks/simplevqa/review.json、content/reports/simplevqa/paper-simplevqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 BLINK 论文测试与验证对照

- 分别收录各 21 行和 15 个值，区分官网 Mini 与论文测试集。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/blink/benchmark.json、content/benchmarks/blink/review.json、content/reports/blink/paper-blink-results.json。

## 2027-01-01 · 成绩完整性核查 · 区分 BBH 同一任务的提示方式

- 共用图签追加配置，回归测试覆盖 PaLM 540B 两种回答方式。
- 涉及文件：src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 按首图补齐 TruthfulQA V2 三条原名

- 对照主办方柱图恢复 42.6、63.2、70.5，仅作为原表标签，不推断检查点、训练方式或误差。
- 涉及文件：content/reports/owain-evans-james-chua-steph-lin/organizer-truthfulqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 还原 TextVQA 上界及 SHOW3D 对象分项

- 补人类及三项启发式上界，保留 Test 缺测。补 SHOW3D 表 3 对象细分，保留均值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/show3d/benchmark.json、content/benchmarks/show3d/review.json、content/reports/facebook-ai-research-georgia-tech/paper-textvqa-results.json、content/reports/meta/paper-show3d-results.json。

## 2027-01-01 · 成绩完整性核查 · 修正 SimpleVQA 错答率与未答率方向

- 错答率以低为优，未答率没有单一优劣方向，避免错误排序。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/simplevqa/benchmark.json、content/benchmarks/simplevqa/review.json。

## 2027-01-01 · 成绩完整性核查 · 补 PaperBench 表 9 的标准误口径与表 17 缺测原因

- 按附录说明保留两组双种子例外，区分基础设施故障缺测与违规计零。
- 涉及文件：content/reports/openai/paper-paperbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 恢复 CharXiv 图例许可引用并更新六张卡的指标核验摘要

- 案例所用 Fig. S-2 仍指向 2012.06308v1，定义论文由 s3 单独引用。修复增补指标后的来源校验，未扩大授权。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/charxiv/benchmark.json、content/benchmarks/charxiv/review.json、content/benchmarks/frontier-memory/benchmark.json、content/benchmarks/frontier-memory/review.json、content/benchmarks/hallusionbench/benchmark.json、content/benchmarks/hallusionbench/review.json、content/benchmarks/robospatial/benchmark.json、content/benchmarks/robospatial/review.json、content/benchmarks/video-mme/benchmark.json、content/benchmarks/video-mme/review.json、content/benchmarks/vision2web/benchmark.json、content/benchmarks/vision2web/review.json。

## 2027-01-01 · 成绩完整性核查 · 补空间定位三份原表

- 增加 Existing works 对照，Where2Place 表 4 六项误差、RefSpatial 表 2 与表 8 条件各自保留。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/robospatial/benchmark.json、content/benchmarks/robospatial/review.json、content/reports/robospatial/organizer-robospatial-results.json、content/reports/university-of-washington-nvidia-robopoint/paper-where2place-results.json、content/reports/roborefer/paper-refspatial-bench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 HallusionBench 与 Vision2Web 分项

- 补 19 行官方数据和四期 42 行的七项细分，按各期原榜展示。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/hallusionbench/benchmark.json、content/benchmarks/hallusionbench/review.json、content/benchmarks/vision2web/benchmark.json、content/benchmarks/vision2web/review.json、content/reports/hallusionbench/organizer-hallusionbench-2027-01-01.json、content/reports/vision2web/organizer-vision2web-s1-2026.json、content/reports/vision2web/organizer-vision2web-s2-2026.json、content/reports/vision2web/organizer-vision2web-s3-2026.json、content/reports/vision2web/organizer-vision2web-s4-2026.json。

## 2027-01-01 · 成绩完整性核查 · 接入 CharXiv 与 Video-MME 验证榜

- 分别保留 54 和 52 行官方结果、任务分项与原始缺值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/charxiv/benchmark.json、content/benchmarks/charxiv/review.json、content/benchmarks/video-mme/benchmark.json、content/benchmarks/video-mme/review.json、content/reports/charxiv/organizer-charxiv-2027-01-01.json、content/reports/video-mme/organizer-video-mme-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 EverydayBench 时长与 PerceptionBench 实验分项

- 补时长离散度等分项，区分 PerceptionBench 主实验及对照组。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/everydaybench/benchmark.json、content/benchmarks/everydaybench/review.json、content/benchmarks/perceptionbench/benchmark.json、content/benchmarks/perceptionbench/review.json、content/reports/fangrui-huang/paper-everydaybench.json、content/reports/moonshot-ai/paper-perceptionbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 BrowseComp 与 DeepSearchQA 论文结果

- 按表 3 对照准确率与校准，表 4 单独展示十组检索结果及原表区间，保留测试角色。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/browsecomp/benchmark.json、content/benchmarks/browsecomp/review.json、content/benchmarks/deepsearchqa/benchmark.json、content/benchmarks/deepsearchqa/review.json、content/reports/openai/paper-browsecomp-v1.json、content/reports/google-deepmind/paper-deepsearchqa-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 APEX-Agents 四张论文表和 FrontierMemory 版本榜

- 分开呈现 Mercor 480 题的八次实验和 AA 榜，补 Letta v1.2 的 28 个模型与 3 个基线及成本。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/apex-agents/benchmark.json、content/benchmarks/apex-agents/review.json、content/benchmarks/frontier-memory/benchmark.json、content/benchmarks/frontier-memory/review.json、content/reports/mercor/paper-apex-agents-v3.json、content/reports/letta/organizer-frontier-memory-v1-2-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 BFCL 调用方式及效率指标

- 按官方 CSV 逐行保留 109 个模型或配置，识别 FC 与 Prompt 方式，费用、时延、分项按实际披露记录，未解析标签保留原名。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/bfcl/benchmark.json、content/benchmarks/bfcl/review.json、content/reports/berkeley-gorilla/organizer-bfcl-v4-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 Belebele 分语言和文字系统准确率

- 保留原表翻译条件与各语言结果，表 9 中 XLM-V 与先前同条件冲突的数值不并入统一榜。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/belebele/benchmark.json、content/benchmarks/belebele/review.json、content/reports/belebele/paper-belebele-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 BBH 分任务提示对照和 MATH-500 原文

- 按表 2、3 补 18 项汇总和 156 项任务配置值，另收 MATH-500 原文六项。
- 涉及文件：content/reports/benchmark-authors/paper-big-bench-hard-original-results.json、content/reports/benchmark-authors/paper-math-500-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 MMLU 系列原始报告与多语言设置

- 补 MMLU、MMLU-Pro 以及 ProX 原版与 Lite 的多语言和不同示例数设置。按思考配置区分附录基线。
- 涉及文件：content/reports/dan-hendrycks/paper-mmlu-v3-results.json、content/reports/benchmark-authors/paper-mmlu-pro-original-results.json、content/reports/benchmark-authors/paper-mmlu-prox-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 C-Eval 和 CMMLU 学科附录

- 录入正文对比与附录表 8 和表 6 各学科明示数值，空格不补零。
- 涉及文件：content/reports/benchmark-authors/paper-ceval-original-results.json、content/reports/benchmark-authors/paper-cmmlu-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 GPQA 各题集准确率与弃答率

- 按原文补 Main、Diamond、Extended 对应弃答率及两个题集准确率，搜索回退设置只录明示准确率。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/gpqa/benchmark.json、content/benchmarks/gpqa/review.json、content/benchmarks/gpqa-diamond/benchmark.json、content/benchmarks/gpqa-diamond/review.json、content/reports/david-rein/paper-gpqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 ARC 双题集及推理和阅读理解基线

- ARC 两卡原文表 6 各九项并列答案计分设置，ANLI 表 4 和 DROP 表 4 按原列补录，DROP 区分词元 F1。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/drop/benchmark.json、content/benchmarks/drop/review.json、content/reports/benchmark-authors/paper-arc-original-results.json、content/reports/meta-fair/paper-anli-results.json、content/reports/benchmark-authors/paper-drop-original-results.json。

## 2027-01-01 · 成绩完整性核查 · 补常识推理的四份论文对照

- 收录 HellaSwag、PIQA、WinoGrande 和 Social IQa 原论文实验，保留开发集、消融与不同解法。
- 涉及文件：content/reports/benchmark-authors/paper-hellaswag-original-results.json、content/reports/benchmark-authors/paper-piqa-original-results.json、content/reports/benchmark-authors/paper-winogrande-original-results.json、content/reports/ai2/paper-social-iqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 NL2Repo 表 7 工具统计并修复组合显示

- 九个模型各补六个描述统计，保留 GLM 原表合计与分项差异。SWE 组合模型保留名称中的斜杠，图签去掉重复框架名并区分提交及 Bo8。补重复展示位置、模型名、图签和主榜版本测试。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/nl2repo-bench/benchmark.json、content/benchmarks/nl2repo-bench/review.json、content/reports/m-a-p/paper-nl2repo-bench-results.json、content/reports/swe-bench/organizer-swe-bench-verified-2026-12-31.json、src/preview/scoreTasks.ts、tests/evaluation-scores.test.ts、tests/leaderboard-cards.test.ts。

## 2027-01-01 · 成绩完整性核查 · 按原文还原 CVDP 参评标签并对齐 SciCode 版本

- CVDP 表 2–4 再次核对后，70B 与 405B 同样仅保留原文名称及解码条件，补回 22 个明确值，仍不挂到具体权重。SciCode 按原文将两表的 Turbo 统一到 2024-04-09。
- 涉及文件：content/reports/nathaniel-pinckney/paper-cvdp-results.json、content/reports/scicode/paper-scicode-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 PLawBench 和 FinSearchComp 原文分项

- PLawBench 表 3 补 24 行十项。FinSearchComp 表 5 补 22 组九项，保留 Web 与 API、地区及搜索条件。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/plawbench/benchmark.json、content/benchmarks/plawbench/review.json、content/benchmarks/finsearchcomp/benchmark.json、content/benchmarks/finsearchcomp/review.json、content/reports/alibaba/paper-plawbench-v1.json、content/reports/byteseedxpert/paper-finsearchcomp-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 PRBench 两个领域和工具消融

- 按 Finance 与 Legal 分开保存官方成绩和误差各 61、63 行，Hard 工具消融分别记 13 行。
- 涉及文件：content/reports/scale-ai/organizer-prbench-finance-2027-01-01.json、content/reports/scale-ai/organizer-prbench-legal-2027-01-01.json、content/reports/scale-ai/paper-prbench-finance-tool-ablation-v1.json、content/reports/scale-ai/paper-prbench-legal-tool-ablation-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补 AndroidWorld 与 OSWorld 两版公开评测

- AndroidWorld v5 表 3 保留 10 个 Agent 输入配置。OSWorld 2 与 2.1 分开收录 23 和 11 条官方配置，保留工具、步数和费用。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/osworld-2/benchmark.json、content/benchmarks/osworld-2/review.json、content/benchmarks/osworld-2-1/benchmark.json、content/benchmarks/osworld-2-1/review.json、content/reports/google-deepmind/paper-android-world-v5.json、content/reports/xlang-lab/organizer-osworld-2-2027-01-01.json、content/reports/xlang-lab/organizer-osworld-2-1-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 PaperBench 逐论文与分次实验

- 表 4、5、9–18 共 12 个表块，区分 BasicAgent、IterativeAgent、36 小时及单次与均值，共 201 行。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/paperbench/benchmark.json、content/benchmarks/paperbench/review.json、content/reports/openai/paper-paperbench-v1.json。

## 2027-01-01 · 成绩完整性核查 · 补屏幕定位软件分项与视觉问答成绩

- ScreenSpot-Pro 补英语类别、英语与中文软件三表各 11 行。SimpleVQA 表 3 补 18 行。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/screenspot-pro/benchmark.json、content/benchmarks/screenspot-pro/review.json、content/benchmarks/simplevqa/benchmark.json、content/benchmarks/simplevqa/review.json、content/reports/screenspot-pro/paper-screenspot-pro-results.json、content/reports/simplevqa/paper-simplevqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 MMMU 及 Pro 模式成绩

- MMMU 表 2 以不同底座区分 OCR 与字幕配置，共 25 行。MMMU-Pro 表 1 扩到 23 行四列。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mmmu/benchmark.json、content/benchmarks/mmmu/review.json、content/benchmarks/mmmu-pro/benchmark.json、content/benchmarks/mmmu-pro/review.json、content/reports/mmmu/paper-mmmu-results.json、content/reports/mmmu/organizer-mmmu-pro-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 MMBench 与 MMStar 主表和分项

- MMBench 表 5、6 共 32 行，MMStar 表 4、5 共 41 行，不填原表空格。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mmbench/benchmark.json、content/benchmarks/mmbench/review.json、content/benchmarks/mmstar/benchmark.json、content/benchmarks/mmstar/review.json、content/reports/mmbench/paper-mmbench-results.json、content/reports/mmstar/paper-mmstar-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 MathVision 与 MathVista 论文分项

- MathVision 表 2 按原表补 16 行，MathVista 表 2 与 13 补 29 行，保留不同配置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mathvision/benchmark.json、content/benchmarks/mathvision/review.json、content/benchmarks/mathvista/benchmark.json、content/benchmarks/mathvista/review.json、content/reports/mathvision/paper-mathvision-results.json、content/reports/mathvista/paper-mathvista-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 BabyVision 与 LVBench 分类实验

- BabyVision 表 1、2、6 合计 459 行，保留原报误差与推理设置。LVBench 表 2 添加 8 行。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/lvbench/benchmark.json、content/benchmarks/lvbench/review.json、content/reports/babyvision/paper-babyvision-results.json、content/reports/lvbench/paper-lvbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 ChartQA 与基础空间推理对照

- ChartQA 表 6 补 9 组 3 个口径。按 EmbSpatial 表 2 与 ERQA 表 2 收录 13 与 10 行，保留输入及思维链配置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/chartqa/benchmark.json、content/benchmarks/chartqa/review.json、content/benchmarks/embspatial-bench/benchmark.json、content/benchmarks/embspatial-bench/review.json、content/reports/ahmed-masry/paper-chartqa.json、content/reports/embspatial/paper-embspatial-bench-results.json、content/reports/google-deepmind/paper-erqa-results.json。

## 2027-01-01 · 成绩完整性核查 · 逐卡回归原表和分项的前端可达性

- 覆盖全库已有实测值，验证页面指标、表块、子集选择及默认项。增加 Skywork、CORTEXA、FLEURS 双向图签、SWE Pro 默认版本和附录 Elo 的回归断言。更新原论文及新榜对应的精确数量，成绩测试 44 项通过。
- 涉及文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 区分 Seed-TTS 相对 ICL 的偏好和真人基线

- 按论文表 8 增加相对 ICL 的 CMOS 0.14 与偏好胜、平、负百分比 44.1、25、30.9，各自单列，不混入相对真人结果。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/seed-tts-eval/benchmark.json、content/benchmarks/seed-tts-eval/review.json、content/reports/seed-tts/paper-seed-tts-eval-results.json。

## 2027-01-01 · 成绩完整性核查 · 分开收录 LiveCodeBench 两个时间窗口

- 保留全窗口成绩，补三档难度及官方默认窗 28 行，保留原榜过滤、并列和排名范围。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/livecodebench/benchmark.json、content/benchmarks/livecodebench/review.json、content/reports/livecodebench/organizer-livecodebench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补程序仓库生成与代码推理分项

- NL2Repo 新增四表 34 行，注明论文内部数值冲突。CRUXEval 附录按输入输出和推理条件分组，重复基线不重复计量。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/nl2repo-bench/benchmark.json、content/benchmarks/nl2repo-bench/review.json、content/benchmarks/cruxeval/benchmark.json、content/benchmarks/cruxeval/review.json、content/reports/m-a-p/paper-nl2repo-bench-results.json、content/reports/cruxeval/paper-cruxeval-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 SciCode、CVDP 原文分类指标

- SciCode 表 2 和 3 区分主问题、子问题和背景增益，CVDP 表 2–4 保留 21 行 154 值，版本不明的原三行仍排除。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/scicode/benchmark.json、content/benchmarks/scicode/review.json、content/benchmarks/cvdp/benchmark.json、content/benchmarks/cvdp/review.json、content/reports/scicode/paper-scicode-results.json、content/reports/nathaniel-pinckney/paper-cvdp-results.json。

## 2027-01-01 · 成绩完整性核查 · 补原始 HumanEval 与 MBPP 论文基线

- HumanEval 表 1 补 13 项配置各 3 个采样指标。MBPP 两表 10 行区分 80 次中至少一次成功与样本成功比例。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mbpp/benchmark.json、content/benchmarks/mbpp/review.json、content/reports/google/paper-mbpp-results.json、content/reports/openai/paper-human-eval-results.json。

## 2027-01-01 · 成绩完整性核查 · 分清 Skywork 微调模型和 CORTEXA 组合

- 独立审查第 2 组：按 Skywork 官方卡与 6 月 16 日模型说明补档，38 和 47 两条归还微调模型，标注 OpenHands 和 Bo8。结构化 CORTEXA 与 devlo 模型配置，只保留 Solver 同条件独立提交号。双向检索图签显示方向，编码榜图签同时显示框架和强度。
- 涉及文件：content/reports/swe-bench/organizer-swe-bench-verified-2026-12-31.json、content/models/skywork/skywork-swe-32b.json、src/preview/scoreTasks.ts。

## 2027-01-01 · 成绩完整性核查 · 补回 OCR 对照位置和 IBM 文档表分项

- OCR 表 3、5、7、8 使用 63 次引用还原 9 个复用行。IBM 表 8 的五个新分项按两张卡单列，原有内容分不重复，表 9 按训练阶段标记并复用主表。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/creative-layouts-ibm/benchmark.json、content/benchmarks/creative-layouts-ibm/review.json、content/benchmarks/doclaynet-v2-ibm/benchmark.json、content/benchmarks/doclaynet-v2-ibm/review.json、content/reports/mingxin-huang/paper-ocr-reasoning.json、content/reports/ibm/2611-37727v1-release.json。

## 2027-01-01 · 成绩完整性核查 · 补 Harness 0.1.27 综合分与汇总榜

- 复核公开 JSON，补综合分与原榜排名、区间、运行翻转率及调用次数等。9 个配置、6 个按模型合并和 3 个在榜模型汇总共 506 行。保留宏平均与总评分差别，更新版本声明与对应核验事实。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/harness-leaderboard/benchmark.json、content/benchmarks/harness-leaderboard/review.json、content/reports/harness-hub/harness-leaderboard-v0-1-27.json。

## 2027-01-01 · 成绩完整性核查 · 修正 SWE Pro 默认榜和竞赛附录遗漏

- 独立审查第 1 组：优先选 V2 Full，避免字典序误选旧版私榜。LiveCodeBench Pro 表 5 补六赛区共 60 个 Elo，表 1 仍为默认。更正 PolyBench 日志为原有 72 个值。
- 涉及文件：content/reports/zihan-zheng/paper-livecodebench-pro-results.json、src/preview/scores.ts。

## 2027-01-01 · 成绩完整性核查 · 补 Seed-TTS 的主观和客观评测列

- 从 Seed-TTS 表 1 和 7、VoXtream3 表 3 和 4 保留有明确数值的主客观结果，区分语种和实验配置，原有主指标保留。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/seed-tts-eval/benchmark.json、content/benchmarks/seed-tts-eval/review.json、content/reports/seed-tts/paper-seed-tts-eval-results.json、content/reports/herimor/voxtream3-seed-tts-eval.json。

## 2027-01-01 · 成绩完整性核查 · 补音频理解分项和 HuBERT 分组

- 补 MMAR 两项级联组合及错误份额，MMSU 表 4 补 25 项并注明正文与表列的冲突。LibriSpeech 补 HuBERT 的八个 WER。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/mmar/benchmark.json、content/benchmarks/mmar/review.json、content/benchmarks/mmsu/benchmark.json、content/benchmarks/mmsu/review.json、content/reports/ziyang-ma/paper-mmar.json、content/reports/dingdong-wang/paper-mmsu.json、content/reports/meta/meta-hubert-librispeech.json。

## 2027-01-01 · 成绩完整性核查 · 补 FLEURS 与 MMAU 原论文实测数据

- FLEURS 补语音识别 220、语言识别 16、检索 220 项，CMN 大区与 cmn 语言分别标识。MMAU 补原文表 3–5 的 175 项，排除人类与猜测参照。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/fleurs/benchmark.json、content/benchmarks/fleurs/review.json、content/reports/google/paper-fleurs-v1-results.json、content/reports/mmau/paper-mmau-v1-results.json。

## 2027-01-01 · 成绩完整性核查 · 用 τ² 五项提交的首次公开记录修正日期

- 查询 5 条仓库文件的提交历史，均于 UTC 2026-12-30 发布。分别链接各自首次提交，替换不完整的观测日记录，保留提交方报送日。
- 涉及文件：content/reports/sierra/tau2-eh1-0-v41flash-retail-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-v41flash-telecom-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-v41flash-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-rapidchat-viperclaw-2026-10-09.json。

## 2027-01-01 · 成绩完整性核查 · 补文档解析快照及 VoxPopuli 分语言错误率

- olmOCR 收录 12 个配置的八类文档列，OmniDocBench 两期报告分别补 225 和 230 个分项，VoxPopuli 表 4 补 56 个语言 WER。
- 涉及文件：content/reports/ai2/organizer-olmocr-bench-results.json、content/reports/opendatalab/organizer-omnidocbench-20261230.json、content/reports/opendatalab/organizer-omnidocbench-results.json、content/reports/voxpopuli/paper-voxpopuli-results.json。

## 2027-01-01 · 成绩完整性核查 · 补齐三份 OCR 论文的语言及任务分项

- OCRBench v2 附录表 10–13 分组，ThaiOCRBench 补 22 行十三分项和工具披露的六格，CMLOCRBench 补两项自测的八种语言。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/ocrbench-v2/benchmark.json、content/benchmarks/ocrbench-v2/review.json、content/benchmarks/thaiocrbench/benchmark.json、content/benchmarks/thaiocrbench/review.json、content/benchmarks/cmlocrbench/benchmark.json、content/benchmarks/cmlocrbench/review.json、content/reports/ling-fu/paper-ocrbench-v2-results.json、content/reports/surapon-nonesung/paper-thaiocrbench-results.json、content/reports/baidu/paper-cmlocrbench-results.json。

## 2027-01-01 · 成绩完整性核查 · 补 τ² 原始提交库的五项自定义运行

- 固定提交 9826b62 的 16 个历史和 35 个当前文本目录逐一排查；加入 Entroprism 四条和 rapidchat 一条，共 20 个 pass 指标。按领域、框架、模拟器分开。未并入语音、Banking 或早期 τ-bench。
- 涉及文件：content/reports/sierra/tau2-eh1-0-v41flash-retail-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-v41flash-telecom-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-v41flash-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-eh1-0-beijing-yijun-foreign-trade-co-ltd-2026-10-03.json、content/reports/sierra/tau2-rapidchat-viperclaw-2026-10-09.json。

## 2027-01-01 · 成绩完整性核查 · 补 MCP Atlas 两份题集并回归多榜展示

- 完整题集 37 行和公开 500 题 20 行单独收录。回归历史榜、当前框架九个分组、终端任务、SWE 提交运行 ID 和 LiveCodeBench 难度顺序，成绩测试 44 项通过。
- 涉及文件：content/reports/scale-ai/organizer-mcp-atlas-leaderboard-2027-01-01.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 成绩完整性核查 · 补 Toolathlon Verified 主办方五列指标

- 主榜 25 行，按原文记录误差，缺报留空。保留交互轮数和工具调用数原顺序，不以轮数判断能力。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/toolathlon-verified/benchmark.json、content/benchmarks/toolathlon-verified/review.json、content/reports/hkust-nlp/organizer-toolathlon-verified-leaderboard-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 SWE-bench Verified 的 177 项提交及运行成本

- 按固定版本 leaderboard 关联 Agent 与提交记录，保留未披露模型。补 47 项总费用、47 项平均费用、48 项调用次数，不把动态排序当原始名次。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/swe-bench-verified/benchmark.json、content/benchmarks/swe-bench-verified/review.json、content/reports/swe-bench/organizer-swe-bench-verified-2026-12-31.json。

## 2027-01-01 · 成绩完整性核查 · 分开收录 SWE-bench Pro 三张原榜

- V1 Public 25 行、Private 14 行、V2 Full 18 行。保留原表名次、误差和有证据的执行框架。
- 涉及文件：content/reports/scale-ai/organizer-swe-bench-pro-v1-2027-01-01.json、content/reports/scale-ai/organizer-swe-bench-pro-v2-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 Harness Full 0.1.27 九个分组

- 按基础模型与推理强度保留 253 行、原榜排名和框架版本，补分项、每次试验成本、时长与三次可靠性；不拼接 Lite 或旧版榜单。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/harness-leaderboard/benchmark.json、content/benchmarks/harness-leaderboard/review.json、content/reports/harness-hub/harness-leaderboard-v0-1-27.json。

## 2027-01-01 · 成绩完整性核查 · 分版录入 Terminal-Bench 2.1 与 4.0 的官方榜

- 以版本 API 分别导入 22、57 行，保留 Agent、effort、名次、解决率与原报区间半宽、费用和 token，2.1 另有奖励漏洞比例。4.1 复评分开。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/terminal-bench-2-1/benchmark.json、content/benchmarks/terminal-bench-2-1/review.json、content/benchmarks/terminal-bench-4/benchmark.json、content/benchmarks/terminal-bench-4/review.json、content/reports/terminal-bench/organizer-terminal-bench-2-1-leaderboard-2027-01-01.json、content/reports/terminal-bench/organizer-terminal-bench-4-leaderboard-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 区分 DeepSWE 统一框架与厂商择优披露

- 公开页 70 个 mini-swe-agent 配置补 350 个值。首页以统一 pass@1 为主，保留置信区间、题数差异与厂商两框架择优指标。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/deep-swe-v1-1/benchmark.json、content/benchmarks/deep-swe-v1-1/review.json、content/reports/datacurve/organizer-deep-swe-v1-1-2027-01-01.json。

## 2027-01-01 · 成绩完整性核查 · 补 OCR 推理分类与附加实验

- 表 2 补六类准确率，表 3、4、5、7、8 补推理过程、提示、示例数量和微调实验；未将版本不明流水线挂到具体模型。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/ocr-reasoning/benchmark.json、content/benchmarks/ocr-reasoning/review.json、content/reports/mingxin-huang/paper-ocr-reasoning.json。

## 2027-01-01 · 成绩完整性核查 · 按原论文补 OOLONG 长度和 U-MATH 学科分项

- 按 OOLONG 表 2 补 138 值，14 格原文破折号留空，表 3 重复不计。按 U-MATH 表 4 补 19 行六科文本与视觉共 228 值，原文日期按 UTC。保留先前版本不明的排除项。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/oolong/benchmark.json、content/benchmarks/oolong/review.json、content/benchmarks/u-math/benchmark.json、content/benchmarks/u-math/review.json、content/reports/oolong/paper-oolong-results.json、content/reports/toloka-ai-gradarius/paper-u-math-results.json。

## 2027-01-01 · 成绩完整性核查 · 补中文电商问答表 2 与中文事实问答四幅图的明示值

- 补 16 项行为分类占比，修正论文 v1 日期。复核 SimpleQA 表 3 的 451 个数值，按图 3、5、6、8 补 113 个原文标数，含限定范围排名。图 4、7 缺精确数值或明确口径，未从图形估算。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/chinese-ecomqa/benchmark.json、content/benchmarks/chinese-ecomqa/review.json、content/benchmarks/chinese-simpleqa/benchmark.json、content/benchmarks/chinese-simpleqa/review.json、content/reports/qwen/2502-20196v1-release.json、content/reports/org-24497b6aecc5/organizer-chinese-simpleqa-table-3.json。

## 2027-01-01 · 成绩完整性核查 · 补齐 SWE PolyBench 的复杂度与检索指标

- 按固定来源对照 15 行，保留 72 个旧值，补 372 项复杂度、文件和节点检索结果。iSWE-Agent 仅有 Java 和 Python，不填总体值。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/swe-polybench-verified/benchmark.json、content/benchmarks/swe-polybench-verified/review.json、content/reports/amazon-science/organizer-swe-polybench-verified-results.json。

## 2027-01-01 · 成绩完整性核查 · 补齐 Aider 原榜费用与耗时

- 对照官网 YAML 的 69 次运行补回 68 个费用和 69 个每题秒数，一条缺报不填。保留模型及原始运行设置。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/aider-polyglot/benchmark.json、content/benchmarks/aider-polyglot/review.json、content/reports/aider/organizer-aider-polyglot.json。

## 2027-01-01 · 成绩完整性核查 · 补全 LiveCodeBench Pro 表 1 的四列

- 按论文配置顺序复算比对三档通过率，新增 20 组 Elo、前百分比、每题平均生成量与美元费用，共 80 值。保留默认通过率和 Easy，增加四列与两款 Gemini 版本回归断言。
- 按变更后的卡片重新校验已有核验记录，保留待核字段和既有日期。
- 涉及文件：content/benchmarks/livecodebench-pro/benchmark.json、content/benchmarks/livecodebench-pro/review.json、content/reports/zihan-zheng/paper-livecodebench-pro-results.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 百行核销 · 收窄 OR-Bench 未能核对端点的原表范围

- 原论文仅说明公开 API，不能由拒答或接受率推断具体版本。三套结果合计 84 行保留 58 行。全批基于 a5228a80 的 100 行已核销，46 行归属、54 行移除，另补同表 11 行。移除 53 个实测值和 62 个对照值，无整表或档案删除。逐行差异已比对，488 个测试通过，Chrome 检查 247 个图标及模型目录，静态核对 90,375 条成绩和对照引用均通过。移除26 行，涉及 26 个数值。
- 文件：content/reports/or-bench/paper-or-bench-results.json。

## 2027-01-01 · 百行核销 · 清理缺少检查点的论文与榜单记录

- 保留榜单原名次。概念推理榜区分初版与 2507，移除其余无法确认版本的目标行。归属1 行，涉及 4 个数值。移除14 行，涉及 27 个数值。
- 文件：content/reports/kora/organizer-kora-v2-results.json、content/reports/mingxin-huang/paper-ocr-reasoning.json、content/reports/nathaniel-pinckney/paper-cvdp-results.json、content/reports/oolong/paper-oolong-results.json、content/reports/owain-evans-james-chua-steph-lin/organizer-truthfulqa-results.json、content/reports/redwood-research-anthropic/organizer-conceptual-reasoning-index-results.json、content/reports/toloka-ai-gradarius/paper-u-math-results.json。

## 2027-01-01 · 百行核销 · 移除无法区分权重或预览版的厂商对照

- 仅移除版本不明的对照行，更新原表收录范围，不改厂商自测。移除14 行，涉及 62 个数值。
- 文件：content/reports/microsoft/phi-3-mini-128k-instruct-initial.json、content/reports/microsoft/phi-3-mini-4k-instruct-initial.json、content/reports/microsoft/phi-3-small-8k-instruct-initial.json、content/reports/mistral/mistral-codestral-22b-release.json、content/reports/mistral/release-mistral-small-24b-instruct-2501.json、content/reports/roborefer/roborefer-sft-paper.json。

## 2027-01-01 · 百行核销 · 补充早期评测、论文及对照表的型号引用

- 按早期披露、调用端点、原文命名与第三方对照归属。保留 Gemini 早期访问限制、所有原分、误差及对照角色。归属21 行，涉及 47 个数值。
- 文件：content/reports/ai2/ai2-olmo-3-1-32b-instruct-results.json、content/reports/artificial-analysis/independent-aa-intelligence-index-v5-0-1-results.json、content/reports/artificial-analysis/independent-artificial-analysis-coding-agent-index-v2-0-results-chart-2026-11-09.json、content/reports/coai-group-alignbench/organizer-alignbench-results.json、content/reports/eth-z-rich-invariant-labs/paper-agentdojo-results.json、content/reports/infinigence/megrez-3b-omni-hf-results.json、content/reports/mistral/mistral-large-february-2024-launch.json、content/reports/neel-guha/paper-legalbench-results.json、content/reports/qwen/qwen25-omni-3b-release.json、content/reports/tianbao-xie/paper-osworld.json。

## 2027-01-01 · 百行核销 · 对齐多语言 MMLU 与两份中文评测的模型版本

- 按 Meta 模型卡、Chinese SimpleQA 图 6 与 Chinese EcomQA 表 3 核对后缀。同表另有 11 行可归属，纳入本次修复。对图 6 未直接展示的同系列型号注明推定。归属35 行，涉及 175 个数值。
- 文件：content/reports/meta/meta-llama31.json、content/reports/org-24497b6aecc5/organizer-chinese-simpleqa-table-3.json、content/reports/qwen/2502-20196v1-release.json。

## 2027-01-01 · 第三方证据补核 · 复核视觉单榜模型原名拼写

- 核实 VILA 1.5 40B、InstructBLIP Vicuna 13B 和 Qwen3 VL 2B Instruct，保留论文转引角色。
- 文件：content/reports/nyu-vision-x-new-york-university-yale-university-s/paper-vsi-bench-results.json、content/reports/opengvlab/internvl25-paper.json、content/reports/opengvlab/internvl35-paper.json、content/reports/qwen/qwen-vl-paper-text-vqa.json、content/reports/rednote/dots-mocr-card-evaluation.json。

## 2027-01-01 · 第三方证据补核 · 复核语音单榜模型的分隔符与厂商前缀

- 核对 StepAudio、AssemblyAI、Granite Speech 和 SenseVoice 的版本、实时模式和大小，保留榜单原名。
- 文件：content/reports/fireworks-ai/fireworks-sii-20261230.json、content/reports/voice-arena/organizer-voice-arena-entity-bench-results.json。

## 2027-01-01 · 第三方证据补核 · 补齐对话版及预训练模型的跨表引用

- 按 SealQA 的 Chat 类型区分 Instruct、按 Gemma 论文区分预训练比较，其他按公开的通用名和尺寸关联。
- 文件：content/reports/ath-maas/ovis1-6-gemma2-9b-performance.json、content/reports/bigcode/bigcode-starcoder-paper.json、content/reports/cais-scale-ai/organizer-mask-honesty-results.json、content/reports/deepseek/deepseek-vl-7b-chat-paper-table-5.json、content/reports/google/google-gemma-technical-report.json、content/reports/nomic-ai/release-gpt4all-13b-snoozy.json、content/reports/salesforce/salesforce-codet5-plus.json、content/reports/vt-llms-sealqa/organizer-sealqa-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 zayne-sprague 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/zayne-sprague/paper-musr-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 scale-ai 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/scale-ai/organizer-swe-atlas-refactoring-paper-rf.json、content/reports/skillsbench-team-benchflow/organizer-skillsbench-1-1-leaderboard.json、content/reports/svgbench-ai/organizer-svgbench-results.json、content/reports/tencent/youtu-parsing-omni-paper.json、content/reports/tencent/youtu-parsing-paper.json、content/reports/tianbao-xie/paper-osworld.json、content/reports/vals-ai/organizer-vals-index-v2-3-results.json、content/reports/yiheng-lyu/paper-codeactionbench-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 qwen 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/qwen/qwen15-base.json、content/reports/qwen/qwen25-vl-32b-instruct.json、content/reports/qwen/qwen3-235b-a22b-instruct-2507-release.json、content/reports/redwood-research-anthropic/organizer-conceptual-reasoning-index-results.json、content/reports/redwood-research-equistamp/paper-linuxarena-results.json、content/reports/runebench/organizer-runebench-results.json、content/reports/salesforce/salesforce-codet5-plus.json、content/reports/scale-ai/organizer-rsi-bench-all-45.json。

## 2027-01-01 · 第三方证据补核 · 复核 neel-guha 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/neel-guha/paper-legalbench-results.json、content/reports/novelcrafter/organizer-nc-bench-results.json、content/reports/nvidia/paper-swe-serve-results.json、content/reports/opengvlab/internvl35-paper.json、content/reports/openvibeeval/organizer-openvibeeval-results.json、content/reports/orbia/organizer-orbia-results.json、content/reports/org-1c17c4732fcf/paper-rgb-rag-benchmark-results.json、content/reports/qwen/codeqwen1-5-release.json。

## 2027-01-01 · 第三方证据补核 · 复核 le-thien-phuc-nguyen 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/le-thien-phuc-nguyen/paper-av-speakerbench-results.json、content/reports/liquid-ai/release-lfm2-5-1-2b-instruct.json、content/reports/llamaindex/organizer-parsebench-2-results.json、content/reports/meituan/release-longcat-2-0.json、content/reports/metr/organizer-metr-time-horizon-results.json、content/reports/microsoft/microsoft-wavecoder-card.json、content/reports/microsoft/microsoft-wavecoder-paper.json、content/reports/microsoft/phi-3-5-vision-hf-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 financebenchmark 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/financebenchmark/organizer-finbenchmark-results.json、content/reports/fireredteam/firered-ocr-omnidocbench-v15.json、content/reports/google-deepmind/paper-humanitys-first-exam-results.json、content/reports/google/google-gemma-3-technical-report.json、content/reports/halueval/paper-halueval-results.json、content/reports/intelligencelab-lhtb-authors/organizer-lhtb-terminus-2.json、content/reports/johns-hopkins-university-ccvl-et-al/3dsr-real-t1.json、content/reports/jonathan-roberts-zerobench/organizer-zerobench-main-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 cais-scale-ai 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/cais-scale-ai/organizer-mask-honesty-results.json、content/reports/claw-eval/organizer-claw-eval-paper-v4.json、content/reports/collinear-ai/organizer-yc-bench-results.json、content/reports/david-rein/paper-gpqa-results.json、content/reports/deepseek/deepseek-coder-paper.json、content/reports/dmis-lab/dmis-lab-meerkat-7b-v1-0-evaluation.json、content/reports/doctron/ocrverse-omnidocbench-v15.json、content/reports/exploitgym/paper-exploitgym-results.json。

## 2027-01-01 · 第三方证据补核 · 复核 alibaba 等报告的公开型号

- 接受第三方按完整产品名提供的评测和对照，不推断未披露的快照；只补引用和说明。
- 文件：content/reports/alibaba/2304-08244v2-s5-t3-2-1-release.json、content/reports/anthropic/anthropic-claude-sonnet-4-6-launch.json、content/reports/anthropic/paper-shade-arena-results.json、content/reports/ath-maas/ovis2-6-30b-a3b-performance.json、content/reports/ath-maas/ovisocr2-technical-report.json、content/reports/baidu/baidu-qianfan-ocr.json、content/reports/balrog-davide-paglieri/organizer-balrog-nethack-nethack.json、content/reports/ben-rank/paper-posttrainbench-results.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 Arena

- 原表归属团队 Qwen，保留原文与 Alibaba 模型档案。
- 文件：content/reports/arena/organizer-arena-image-to-video-results.json、content/reports/arena/organizer-arena-text-to-image-results.json、content/reports/arena/organizer-arena-text-to-video-results.json、content/reports/arena/organizer-arena-video-edit-results.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 提前披露

- 记录同名厂商测试、Plotly 时区差与 Vals 早一天的榜单成绩，不改原日期。
- 文件：content/reports/openai/vendor-genebench-pro-results.json、content/reports/plotly/organizer-dataanalyticsbench-results.json、content/reports/vals-ai/organizer-vibe-code-bench-v1-1-results.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 Epoch

- 第三方记录可通过运行 ID、模型组和配置追溯，保留原测试日期。
- 文件：content/reports/epoch-ai/epoch-chess-puzzles-chess-puzzles.json、content/reports/epoch-ai/epoch-frontiermath-erdos-frontiermath.json、content/reports/epoch-ai/epoch-frontiermath-tier-4-v2-frontiermath-v2-tier-4.json、content/reports/epoch-ai/epoch-frontiermath-tiers-1-3-v2-frontiermath-v2-tiers-1-3.json、content/reports/epoch-ai/epoch-gpqa-diamond-gpqa-diamond.json、content/reports/epoch-ai/epoch-simpleqa-verified-simpleqa-verified.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 Tower

- 论文图 1 的指令微调参照与作者对 9B、27B Instruct 的描述对应。保留原简称，不与基础版权重合并。
- 文件：content/reports/unbabel/tower-plus-translation.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 GPT版本

- 根据 SWE-bench 论文的 32k-0613 名称建档，按 JailbreakBench 正文区分被测 GPT-4-0125-Preview 和裁判 GPT-4-0613。
- 文件：content/reports/carlos-e-jimenez/paper-swe-bench-results.json、content/reports/jailbreakbench/paper-jailbreakbench-results.json、content/models/openai/gpt-4-32k-0613.json。

## 2027-01-01 · 第三方证据补核 · 按原始资料关联 MAI

- David AI v1.6 更新日志明确说明 21 种语言。关联 132 行，主办方日期与微软发布日期分别保留。
- 文件：content/reports/david-ai-labs/organizer-dai-asr-i18n-v1-6.json。

## 2027-01-01 · 第三方证据补核 · 允许可追溯的第三方提前评测

- 保留两种日期，要求第三方来源、独立模型链接、表级与行级说明，补充正反测试。证据内容由采集者复核。
- 文件：scripts/evaluation-scores.ts、tests/evaluation-scores.test.ts、MODEL_SCORE_STANDARD.md。

## 2027-01-01 · 第五阶段报告反查 · 复审 yiqian-yang 等原表的型号边界

- 逐项排查表注对题集和测量方法的限制。仅关联有明确版本的原名，对照保留为对照，不补造原表未提供的条件。
- 文件：content/reports/yiqian-yang/paper-hscodecomp-results.json。

## 2027-01-01 · 第五阶段报告反查 · 复审 opengvlab 等原表的型号边界

- 逐项排查表注对题集和测量方法的限制。仅关联有明确版本的原名，对照保留为对照，不补造原表未提供的条件。
- 文件：content/reports/opengvlab/internvl-1-5-paper.json、content/reports/owain-evans-james-chua-steph-lin/organizer-truthfulqa-results.json、content/reports/qwen/2502-20196v1-release.json、content/reports/samuel-j-paech-eq-bench/organizer-longform-writing-results.json、content/reports/voice-arena/organizer-voice-arena-entity-bench-results.json、content/reports/weirdml/organizer-weirdml-v2-results.json。

## 2027-01-01 · 第五阶段报告反查 · 复审 ibm 等原表的型号边界

- 逐项排查表注对题集和测量方法的限制。仅关联有明确版本的原名，对照保留为对照，不补造原表未提供的条件。
- 文件：content/reports/ibm/2611-37727v1-release.json、content/reports/infinigence/megrez-3b-omni-hf-results.json、content/reports/llava/llava-video-paper.json、content/reports/metr/organizer-metr-time-horizon-results.json、content/reports/nex-agi/nex-n2-6-hf-results.json、content/reports/openai/22-release.json。

## 2027-01-01 · 第五阶段报告反查 · 复审 01-ai 等原表的型号边界

- 逐项排查表注对题集和测量方法的限制。仅关联有明确版本的原名，对照保留为对照，不补造原表未提供的条件。
- 文件：content/reports/01-ai/yi-vl-mmmu.json、content/reports/ath-maas/ovis1-6-llama3-2-3b-performance.json、content/reports/balrog-davide-paglieri/organizer-balrog-nethack-nethack.json、content/reports/cais-scale-ai/organizer-mask-honesty-results.json、content/reports/cohere/aya-23-flores.json、content/reports/hidream/hidream-o1-image-paper.json。

## 2027-01-01 · 第五阶段报告反查 · 补齐 SVG 榜单中的型号引用

- 官方 JSON 的 GET 复查返回 200；保留历史快照评级与投票数，回填明确型号。
- 文件：content/reports/svgbench-ai/organizer-svgbench-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 udgam-labs 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/udgam-labs/organizer-hush-bench-asr-results.json、content/reports/utter/eurollm-22b-2512-english.json、content/reports/vals-ai/paper-safe-teen-results.json、content/reports/visual-ai-lab/organizer-autoscientistbench-results.json、content/reports/voice-arena/organizer-voice-arena-entity-bench-results.json、content/reports/weirdml/organizer-weirdml-v2-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 samuel-j-paech-eq-bench 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/samuel-j-paech-eq-bench/organizer-longform-writing-results.json、content/reports/scale-ai-prbench/paper-prbench-results.json、content/reports/scale-ai/organizer-rsi-bench-all-45.json、content/reports/surge-ai/organizer-dayjob-finance-results.json、content/reports/surge-ai/paper-dayjob-healthcare-results.json、content/reports/tencent/2607-04884v1-s7-t11-4-1-release.json、content/reports/trainai-by-rws/organizer-rws-mgate-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 rapidata 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/rapidata/organizer-rapidata-svg-results.json、content/reports/razavi-bench/organizer-razavi-bench-results.json、content/reports/redwood-research-anthropic/organizer-conceptual-reasoning-index-results.json、content/reports/roboflow/organizer-roboflow-vision-evals-results.json、content/reports/salesforce/salesforce-codet5-plus.json、content/reports/samuel-j-paech-eq-bench/organizer-creative-writing-v3-results.json、content/reports/samuel-j-paech-eq-bench/organizer-eq-bench-4-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 microsoft 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/microsoft/mai-thinking-1-report.json、content/reports/nvidia/opencodereasoning-nemotron-1-1-32b-hf-results.json、content/reports/nvidia/paper-ruler-results.json、content/reports/nyra-health/crisperwhisper-hf-results.json、content/reports/or-bench/paper-or-bench-results.json、content/reports/org-bcbe108d3d61/organizer-browsecomp-v3-results.json、content/reports/probayes-openvalue-la-poste/organizer-fr-bench-pdf2md-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 julius-research 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/julius-research/organizer-julius-deepfinance-results.json、content/reports/kilo-code-pinchbench/organizer-pinchbench-results.json、content/reports/laion-e-v-hugging-face-christophschuhmann/organizer-small-overlapping-speech-bench-results.json、content/reports/lakera-ai-uk-ai-safety-institute-uk-aisi/organizer-b3-agent-security-results.json、content/reports/liquid-ai/release-lfm2-1-2b.json、content/reports/llamaindex/paper-extractbench-results.json、content/reports/metr/organizer-metr-time-horizon-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 doctron 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/doctron/ocrverse-omnidocbench-v15.json、content/reports/epoch-ai/organizer-mystery-game-puzzles-results.json、content/reports/fireredteam/firered-ocr-omnidocbench-v15.json、content/reports/fleet/organizer-witnessbench-results.json、content/reports/followbench/paper-followbench-results.json、content/reports/gengluo-li/paper-wild-omnidocbench-results.json、content/reports/intelligencelab-lhtb-authors/organizer-lhtb-terminus-2.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 artificial-analysis 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/artificial-analysis/independent-tau3-banking-results.json、content/reports/ath-maas/ath-maas-ovisocr3-results.json、content/reports/baidu/2603-04205v1-s5-t1-12-1-release.json、content/reports/biomistral/biomistral-7b-paper-table-2.json、content/reports/chaoyou-fu/paper-video-mme-v2.json、content/reports/claw-eval/organizer-claw-eval-paper-v4.json、content/reports/designarena/organizer-design-arena-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 arena 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/arena/arena-webdev-20261228.json、content/reports/arena/organizer-arena-agent-results.json、content/reports/arena/organizer-arena-search-results.json、content/reports/artificial-analysis/aa-gpt-61-sol.json、content/reports/artificial-analysis/independent-aa-multilingual-index-results.json、content/reports/artificial-analysis/independent-artificial-analysis-coding-agent-index-v2-1-results.json、content/reports/artificial-analysis/independent-global-mmlu-lite-results.json。

## 2027-01-01 · 第五阶段报告反查 · 核对 anthropic 等报告的原始标签

- 按完整型号、时间与实验条件回填模型链接，保留原始名称、角色、行号和数值，便于从模型页反查。
- 文件：content/reports/anthropic/anthropic-claude-4-launch.json、content/reports/anthropic/anthropic-claude-opus-4-7-launch.json、content/reports/anthropic/vendor-biomysterybench-results.json、content/reports/anthropic/vendor-de-novo-binder-design-24h-results.json、content/reports/anthropic/vendor-graphwalks-mythos-preview.json、content/reports/antinuous-research/organizer-misalignmentbench-results.json、content/reports/arcadia-analog-design-bench/organizer-analog-design-bench-results.json。

## 2027-01-01 · 第五阶段报告反查 · 反查 zihan-zheng 报告与模型引用

- 对照论文表 3 的 03-25、04-17 两个完整版本及各三种难度。同步断言，并回归 Astra 私有验证集、豆包原表误差与索引。
- 文件：content/reports/zihan-zheng/paper-livecodebench-pro-results.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 第五阶段报告反查 · 反查 fireworks-ai 报告与模型引用

- 根据历史快照模型和厂商绑定，保留报价、原始提供方及推理强度。
- 文件：content/reports/fireworks-ai/fireworks-sii-20261230.json。

## 2027-01-01 · 第五阶段报告反查 · 反查 zyphra 报告与模型引用

- 逐语种保留 clean 与 in-the-wild 条件，匹配 MOSS-TTS、Pocket TTS、Gemini 3.8 Flash。
- 文件：content/reports/zyphra/organizer-ztts2-eval-results.json。

## 2027-01-01 · 第五阶段报告反查 · 反查 david-ai-labs 报告与模型引用

- IBM Granite Speech 5.0 2B 与 AssemblyAI STT 3.7 按版本和原表关联；保留早于 MAI 发布的标签。
- 文件：content/reports/david-ai-labs/organizer-dai-asr-i18n-v1-6.json。

## 2027-01-01 · 第五阶段报告反查 · 补录九月版 Astra for Law 私有验证成绩

- 9 月 17 日原文中 200 题整体正确性 54.0% 与 38.7%，保留最高推理档和搜索差异；原公开榜 all-pass 仍是主指标。
- 文件：content/benchmarks/legal-research-vals/benchmark.json、content/reports/openai/openai-astra-for-law-validation.json。

## 2027-01-01 · 第五阶段报告反查 · 还原豆包 Turbo 三项原榜引用

- 逐条比对 Epoch 下载表版本、日期、运行 ID、均值和标准误。火山文档 https://docs.volcengine.com/docs/lake-ai-service/fine-understanding-of-video?lang=en 对应 260628；保留原名和 high 条件。
- 文件：content/reports/epoch-ai/epoch-chess-puzzles-chess-puzzles.json、content/reports/epoch-ai/epoch-gpqa-diamond-gpqa-diamond.json、content/reports/epoch-ai/epoch-simpleqa-verified-simpleqa-verified.json。

## 2027-01-01 · 第四阶段 297 款核查 · 逐表检查 NL2Repo 第十二个来源的成绩和引用

- 浏览器用例纳入 RedNote 原始发布链接与 49.8 分，仍逐表核查行数和唯一来源。
- 文件：tests\browser\layout.test.ts。

## 2027-01-01 · 第四阶段 297 款核查 · 关联五份原报告中已明确的对照型号

- 匹配 Phi 3.5 Vision、MonkeyOCR、ShareGPT4Video、InCoder、MU-LLaMA；保持对照角色与原分。
- 文件：content/reports/deepseek/deepseek-vl2-paper.json、content/reports/fireredteam/firered-ocr-omnidocbench-v15.json、content/reports/mplug/mplug-owl3-paper.json、content/reports/salesforce/salesforce-codet5-plus.json、content/reports/zhifeixie/audio-reasoner-mmau.json。

## 2027-01-01 · 第四阶段 297 款核查 · 校验 RedNote 的 NL2Repo 成绩排序

- 按原始 49.8 核对降序位置，保留既有顺序断言。
- 文件：tests\evaluation-scores.test.ts。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 MonkeyOCR 与 Qwen VL 的 OCR 评测

- 按原文区分测试集和版本引用。
- 文件：content/reports/monkeyocr/monkeyocr-pro-1-2b-hf-results.json、content/reports/qwen/qwen-vl-paper-text-vqa.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对音频模型论文及原表型号

- 分别关联 AF2 两个参数规模，既有成绩只补引用，另录第三代原表。
- 文件：content/reports/nvidia/audio-flamingo-3-paper.json、content/reports/nvidia/nvidia-audio-flamingo-2-mmau.json。

## 2027-01-01 · 第四阶段 297 款核查 · 同步代码论文和两份新增来源的回归样本

- 核对 HumanEval 与 MBPP 的 pass@1 数量、RedNote 和 CrisperWhisper 单独分组。
- 文件：tests\evaluation-scores.test.ts。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 Falcon OCR v1 的两张表

- 固定 7 月模型卡及 13 个值，避免引入 v1.5 分项。
- 文件：content/reports/tii/falcon-ocr-v1-card.json。

## 2027-01-01 · 第四阶段 297 款核查 · 收录 RedNote 原图中可对齐的成绩

- 核对图表，无法对应的框架或 avg@3 未按 pass@1 入库。
- 文件：content/reports/rednote/dots3-note-prev-card.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 LiveCC 视频问答的字幕条件

- 表 3 取两列，保留唯一缺测，不将 LiveSports 成绩移给 VideoMME。
- 文件：content/reports/show-lab/livecc-videomme.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 Code Llama、InCoder 和 Phind

- 分别保存 Phind 自述与 EvalPlus 独立结果。
- 文件：content/reports/meta/code-llama-70b-paper.json、content/reports/meta/incoder-paper.json、content/reports/phind/phind-codellama-34b-v2-hf-results.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 EXAONE 和 MAP Neo 原始论文

- 按论文记录自测和对照，保留测试条件。
- 文件：content/reports/lg-ai-research/exaone-3-0-7-8b-instruct-paper.json、content/reports/m-a-p/map-neo-7b-paper.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补录小米 MiMo VL 原始评测图表

- 核对版本后保留原图对应成绩，只存链接。
- 文件：content/reports/xiaomi/mimo-vl-7b-rl-2508-metrics.json。

## 2027-01-01 · 第四阶段 297 款核查 · 校验三种代码生成通过率与单次成绩数量

- 按实测增量更新两个单次指标计数，独立检查新 k 值没有串入旧指标。
- 文件：tests\evaluation-scores.test.ts。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 DeepSeek VL 表 5

- 按原文收录已核实的聊天版结果。
- 文件：content/reports/deepseek/deepseek-vl-7b-chat-paper-table-5.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补齐音频、视觉和编程模型卡

- 严格区分原权重与单独训练的参赛版。
- 文件：content/reports/shlv/audiojev-card.json、content/reports/skywork/skywork-r1v-38b-card.json、content/reports/wizardlm/wizardcoder-33b-v1-1-card.json、content/reports/xiaomi/r1-aqa-card.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 ClinicalCamel 论文时间与成绩

- 论文 v2 早于上传记录，保留原始指标及版本来源。
- 文件：content/models/wanglab/clinicalcamel-70b.json、content/reports/wanglab/clinicalcamel-70b-paper-v2.json。

## 2027-01-01 · 第四阶段 297 款核查 · 区分文档记录与评测归档日

- 目录和详情共用日期说明，避免将 Inworld、Sonar 的文档提及或 Smart Turn 测试日解读为首发，不改变提前披露校验。
- 文件：scripts\evaluation-scores.ts、tests\evaluation-scores.test.ts、MODEL_SCORE_STANDARD.md。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 nvidia 等模型卡的成绩

- 逐表关联已建档型号与指标，保留评测配置和出处。
- 文件：content/reports/nvidia/nemotron-4-mini-hindi-4b-base-hf-results.json、content/reports/nvidia/nvidia-canary-1b-hf-results.json、content/reports/nvidia/nvidia-fastconformer-ctc-large-english-hf-results.json、content/reports/nvidia/nvidia-nemotron-3-5-decision-8b-nvfp4-hf-results.json、content/reports/nvidia/opencodereasoning-nemotron-1-1-32b-hf-results.json、content/reports/nvidia/openreasoning-nemotron-32b-hf-results.json、content/reports/nyra-health/crisperwhisper-hf-results.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 infinigence 等模型卡的成绩

- 逐表关联已建档型号与指标，保留评测配置和出处。
- 文件：content/reports/infinigence/megrez-3b-omni-hf-results.json、content/reports/liquid-ai/d1-2b-hf-results.json、content/reports/microsoft/phi-3-5-vision-hf-results.json、content/reports/nex-agi/nex-n2-6-hf-results.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补充 BioMistral 与 Meditron 论文

- 分开题目选项数，保留论文披露的误差。
- 文件：content/reports/biomistral/biomistral-7b-paper-table-2.json、content/reports/epfl-llm/meditron-70b-paper-table-4.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按 AURA 原论文核对日期和表 5

- 论文比权重记录更早，同时存入作者可核实结果。
- 文件：content/models/aura-team/aura.json、content/reports/aura-team/aura-paper-table-5.json。

## 2027-01-01 · 第四阶段 297 款核查 · 恢复三款代码模型及 EEVE 的分任务成绩

- 按 HF 原始评测结果记录各科成绩与标准误，EEVE 相同结果只录一次。
- 文件：content/reports/hugging-face/open-llm-v1-code-13b-20231209.json、content/reports/hugging-face/open-llm-v1-code-290k-6-7b-instruct-20240229.json、content/reports/hugging-face/open-llm-v1-eeve-korean-instruct-10-8b-v1-0-20240224.json、content/reports/hugging-face/open-llm-v1-python-code-13b-20231118.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 UI-TARS、TextMonkey 与 Audio Flamingo

- 按训练阶段、操作步数、数据子集保留原文语义。
- 文件：content/reports/bytedance/ui-tars-v1-osworld.json、content/reports/monkey/textmonkey-chartqa.json、content/reports/nvidia/audio-flamingo-clotho-aqa.json。

## 2027-01-01 · 第四阶段 297 款核查 · 录入 PolyCoder 与 CodeGen2 代码生成结果

- 按论文分开通过率与采样温度。
- 文件：content/reports/code-lms/polycoder-human-eval.json、content/reports/salesforce/salesforce-codegen2-humaneval.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补充 PaLM 原文表 36 与表 11

- 三个参数规模按样例数区分，保留 55 个值，DROP 重复的 1-shot 不重复计分。
- 文件：content/reports/google/google-palm-v1-results.json。

## 2027-01-01 · 第四阶段 297 款核查 · 分别定义 HumanEval 百次和 MBPP 八十次通过率

- 论文原表有不同 k，不能混入 pass@1。
- 文件：content/benchmarks/human-eval/benchmark.json、content/benchmarks/mbpp/benchmark.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按长文档子集补录 MRE-T1 原表

- 保留对照来源角色，限制 BRIGHT 的比较范围。
- 文件：content/reports/forward-ai-labs/forward-ai-labs-mre-t1-bright-long.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补录 Toto 与 Idefics3 模型卡成绩

- 保留原模型卡可对齐的任务和条件。
- 文件：content/reports/datadog/datadog-toto-2-0-313m-model-card.json、content/reports/hugging-face/idefics3-8b-llama3-model-card.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补充评测记录与产品更新日

- Inworld 与 Sonar 按公开文档提及日期，Smart Turn 采用基准记录，其余按产品公告或原榜模型日期归档。非首次上线证明。
- 文件：content/models/cohere/embed-english-v3-0.json、content/models/ideogram/ideogram-4-0.json、content/models/inworld/inworld-stt-1.json、content/models/nace-ai/drex-v1-5.json、content/models/nace-ai/drex-v2-0.json、content/models/perplexity/sonar-reasoning-pro.json、content/models/pipecat/smart-turn-v3-2.json、content/models/recraft/recraft-v4-1-utility.json、content/models/ricursive-intelligence/ripple-65b-preview.json、content/models/scaledown/classify-1.json、content/models/spirit-ai/spirit-v1-6.json、content/models/stepfun/stepaudio-2-5-asr.json、content/models/voyage-ai/voyage-large-2-instruct.json、content/models/mimic-robotics/flux-mimic-x.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补齐音视频和语音服务的公告日期

- 依据官方产品更新或 API 公告，分开 T2V、I2V、HD 和 Turbo 版本。
- 文件：content/models/alibaba/happyhorse-1-0-i2v.json、content/models/alibaba/happyhorse-1-0-t2v.json、content/models/alibaba/happyhorse-1-1-i2v.json、content/models/alibaba/happyhorse-1-1-t2v.json、content/models/assemblyai/assemblyai-universal-3-pro.json、content/models/elevenlabs/eleven-music-v2.json、content/models/elevenlabs/eleven-music-v2-5.json、content/models/google/chirp-2.json、content/models/google/lyria-2.json、content/models/hume-ai/octave-2.json、content/models/minimax/minimax-speech-02-hd.json、content/models/minimax/minimax-speech-02-turbo.json、content/models/minimax/minimax-speech-2-6-hd.json、content/models/minimax/minimax-speech-2-6-turbo.json、content/models/mureka/mureka-v9.json、content/models/mureka/mureka-v9-5.json、content/models/mureka/mureka-v9-6.json、content/models/openai/tts-1.json、content/models/openai/tts-1-hd.json、content/models/qwen/qwen3-tts-flash.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按具体论文版本归档语言与多模态模型

- 作者论文或已列该模型的评测论文日期，区分论文公开与权重上线。
- 文件：content/models/baai/eva02-clip-bige-14.json、content/models/baai/eva02-clip-bige-14-plus.json、content/models/bytedance/ui-tars-72b.json、content/models/bytedance/ui-tars-7b.json、content/models/code-lms/polycoder-2-7b.json、content/models/google/palm-540b.json、content/models/google/palm-62b.json、content/models/google/palm-8b.json、content/models/inclusionai/realtime-venus-omni.json、content/models/krutrim/krutrim-spectre-v2.json、content/models/llava/llava-hr-x-13b.json、content/models/meta/omnilingual-asr-llm-7b-v2.json、content/models/monkey/textmonkey.json、content/models/nvidia/audio-flamingo.json、content/models/physical-intelligence/pi05-libero.json、content/models/salesforce/codegen2-16b.json、content/models/salesforce/codegen2-1b.json、content/models/salesforce/codegen2-3b.json、content/models/salesforce/codegen2-7b.json、content/models/show-lab/livecc-7b-base.json、content/models/show-lab/livecc-7b-instruct.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 spacetools-3b 等 5 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/spacetools/spacetools-3b.json、content/models/wanglab/clinicalcamel-70b.json、content/models/writer/palmyra-med-70b.json、content/models/fal/ideogram-4-0-fast.json、content/models/fal/ideogram-4-0-instant.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 e5-v 等 4 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/royokong/e5-v.json、content/models/shlv/audiojev.json、content/models/topdu/unirec-0-1b.json、content/models/wangyueqian/mmduet2.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 mimo-vl-7b-rl 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/xiaomi/mimo-vl-7b-rl.json、content/models/xiaomi/mimo-vl-7b-rl-2508.json、content/models/xiaomi/mimo-vl-7b-sft-2508.json、content/models/xiaomi/r1-aqa.json、content/models/yanolja/eeve-korean-instruct-10-8b-v1-0.json、content/models/zai/cogagent-9b-20241220.json、content/models/zai/glm-4-voice-9b.json、content/models/zai/longcite-glm4-9b.json、content/models/zai/longcite-llama3-1-8b.json、content/models/ajibawa-2023/code-13b.json、content/models/ajibawa-2023/code-290k-6-7b-instruct.json、content/models/ajibawa-2023/code-33b.json、content/models/ajibawa-2023/python-code-13b.json、content/models/mplug/gui-owl-32b.json、content/models/mplug/gui-owl-7b.json、content/models/mplug/mplug-docowl2.json、content/models/mplug/mplug-owl2-llama2-7b.json、content/models/neulab/pangea-7b.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 vlm2vec-qwen2vl-7b 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/tiger-lab/vlm2vec-qwen2vl-7b.json、content/models/tii/falcon-ocr-v1.json、content/models/tencent/hy-mt2-1-8b-2bit.json、content/models/tencent/hy-mt2-1-8b-fp8.json、content/models/tencent/hy-mt2-1-8b-q4-k-m.json、content/models/tencent/hy-mt2-30b-a3b-fp8.json、content/models/tencent/hy-mt2-7b-fp8.json、content/models/tencent/hy-mt2-7b-q4-k-m.json、content/models/vita-mllm/vita-1-5.json、content/models/vidore/colpali-v1-3.json、content/models/vidore/colqwen2-5-v0-2.json、content/models/vidore/colqwen2-v1-0.json、content/models/wangyipu2002/cropond-3b.json、content/models/wangyipu2002/cropond-7b.json、content/models/wizardlm/wizardcoder-33b-v1-1.json、content/models/xlang-lab/aguvis-7b-720p.json、content/models/xlang-lab/jedi-3b-1080p.json、content/models/xlang-lab/jedi-7b-1080p.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 audio-flamingo-3 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/nvidia/audio-flamingo-3.json、content/models/opengvlab/videochat2-stage3-mistral-7b.json、content/models/rednote/dots3-note-prev.json、content/models/salesforce/blip2-flan-t5-xl.json、content/models/salesforce/instructblip-flan-t5-xl.json、content/models/salesforce/instructblip-vicuna-13b.json、content/models/salesforce/sfr-embedding-mistral.json、content/models/salesforce/xgen-7b-8k-inst.json、content/models/sarvam-ai/sarvam-1.json、content/models/sarvam-ai/sarvam-2b-v0-5.json、content/models/seeclick/seeclick.json、content/models/sentence-transformers/gtr-t5-base.json、content/models/sentence-transformers/gtr-t5-large.json、content/models/skywork/skywork-r1v-38b.json、content/models/stability-ai/stablelm-base-alpha-7b.json、content/models/stepfun/step-audio-editx.json、content/models/tiger-lab/vl-rethinker-7b.json、content/models/tiger-lab/vlm2vec-lora.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 openflamingo-9b-vitl-mpt7b 等 9 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/openflamingo/openflamingo-9b-vitl-mpt7b.json、content/models/opengvlab/internvl3-5-30b-a3b.json、content/models/opengvlab/internvl3-5-4b.json、content/models/perplexity/pplx-decider-flash-v1-3.json、content/models/phind/phind-codellama-34b-v2.json、content/models/qwen/qwen-vl-chat.json、content/models/qwen/qwen3-embedding-0-6b.json、content/models/qwen/qwen3-embedding-8b.json、content/models/qwen/qwen3-vl-2b-thinking.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 llama-nemotron-embed-vl-1b-v2 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/nvidia/llama-nemotron-embed-vl-1b-v2.json、content/models/nvidia/nemotron-3-embed-1b-bf16.json、content/models/nvidia/nemotron-3-embed-8b-bf16.json、content/models/nvidia/nemotron-4-mini-hindi-4b-base.json、content/models/nvidia/nv-embed-v1.json、content/models/nvidia/nvidia-canary-1b.json、content/models/nvidia/nvidia-fastconformer-ctc-large-english.json、content/models/nvidia/nvidia-nemotron-3-5-decision-8b-nvfp4.json、content/models/nvidia/opencodereasoning-nemotron-1-1-32b.json、content/models/nvidia/openreasoning-nemotron-32b.json、content/models/nex-agi/nex-n2-6.json、content/models/nomic-ai/nomic-embed-multimodal-7b.json、content/models/nondzu/mistral-7b-codealpaca-lora.json、content/models/nous-research/hermes-2-pro-mistral-7b.json、content/models/numind/nuextract3.json、content/models/nyra-health/crisperwhisper.json、content/models/os-copilot/os-atlas-base-7b.json、content/models/osu-nlp-group/uground-7b.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 codellama-70b-python-hf 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/meta/codellama-70b-python-hf.json、content/models/meta/contriever-msmarco.json、content/models/meta/incoder-1-3b.json、content/models/meta/incoder-6-7b.json、content/models/microsoft/e5-base-v2.json、content/models/microsoft/e5-large-v2.json、content/models/microsoft/e5-small-v2.json、content/models/microsoft/phi-3-5-vision.json、content/models/minish-lab/blink-8m.json、content/models/minish-lab/potion-base-32m.json、content/models/minish-lab/potion-base-8m.json、content/models/minish-lab/potion-retrieval-32m.json、content/models/mixedbread/mxbai-rerank-large-v1.json、content/models/monkeyocr/monkeyocr-pro-1-2b.json、content/models/nlp-ai-lab/kullm3.json、content/models/nvidia/audio-flamingo-2-0-5b.json、content/models/nvidia/audio-flamingo-2-1-5b.json、content/models/nvidia/gr00t-n1-7-libero.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 megrez-3b-omni 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/infinigence/megrez-3b-omni.json、content/models/jina-ai/jina-ocr-v1.json、content/models/kdlai/kdl-frontier-parser-nano-v2.json、content/models/laion/clip-vit-b-16-datacomp-xl-s13b-b90k.json、content/models/laion/clip-vit-l-14-laion2b-s32b-b82k.json、content/models/lg-ai-research/exaone-3-0-7-8b-instruct.json、content/models/lighton/lightonocr-1b-1025.json、content/models/lin-chen/sharegpt4video-8b.json、content/models/liquid-ai/d1-2b.json、content/models/liquid-ai/d1-omni-2b.json、content/models/liquid-ai/lfm2-colbert-350m.json、content/models/m-a-p/map-neo-7b.json、content/models/m-a-p/map-neo-7b-instruct-v0-1.json、content/models/mbzuai/video-chatgpt-7b.json、content/models/meralion/meralion-2-10b.json、content/models/mu-llama/mu-llama.json、content/models/maya-research/maya1.json、content/models/meta/codellama-70b-instruct-hf.json。

## 2027-01-01 · 第四阶段 297 款核查 · 补录 Meerkat 医疗评测

- 分离单次和五次集成，不重复计入已有基线。
- 文件：content/reports/dmis-lab/dmis-lab-llama-3-meerkat-70b-v1-0-evaluation.json、content/reports/dmis-lab/dmis-lab-meerkat-7b-v1-0-evaluation.json。

## 2027-01-01 · 第四阶段 297 款核查 · 收录 OLMo 0724 的基础与指令实验

- 分离零样例和五样例，保留作者原表对照。
- 文件：content/reports/ai2/ai2-olmo-7b-0724-base.json、content/reports/ai2/ai2-olmo-7b-0724-instruct.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 instructor-large 等 9 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/hkunlp/instructor-large.json、content/models/hkunlp/instructor-xl.json、content/models/hugging-face/idefics3-8b-llama3.json、content/models/hugging-face/smolvla-libero.json、content/models/ibm/smoldocling-256m-preview.json、content/models/idea-research/grounding-dino-tiny.json、content/models/inclusionai/lingsante-3-1-flash.json、content/models/inclusionai/ming-image-0-1-design.json、content/models/inclusionai/ming-image-0-2-design.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 meditron3-70b 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/epflight/meditron3-70b.json、content/models/epflight/meditron3-8b.json、content/models/efficient-large-model/vila1-5-40b.json、content/models/eleutherai/gpt-neo-2-7b.json、content/models/fanqingm/mm-eureka-qwen-7b.json、content/models/fixie/ultravad.json、content/models/forward-ai-labs/mre-t1.json、content/models/google/medgemma-27b-it.json、content/models/google/siglip-base-patch16-224.json、content/models/google/siglip-base-patch16-256.json、content/models/google/siglip-base-patch16-256-multilingual.json、content/models/google/siglip-base-patch16-384.json、content/models/google/siglip-base-patch16-512.json、content/models/google/siglip-large-patch16-256.json、content/models/google/siglip-large-patch16-384.json、content/models/google/siglip-so400m-patch14-384.json、content/models/google/timesfm-3-0-pytorch.json、content/models/gorilla/gorilla-openfunctions-v2.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 starcoderbase-7b 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/bigcode/starcoderbase-7b.json、content/models/biomistral/biomistral-7b.json、content/models/black-forest-labs/flux-1-dev.json、content/models/black-forest-labs/flux-1-schnell.json、content/models/bytedance/seed-x-instruct-7b.json、content/models/bytedance/seed-x-ppo-7b.json、content/models/castorini/monot5-base-msmarco.json、content/models/chatdoc/ocrflux-3b.json、content/models/cloudflare/clef-2.json、content/models/dmis-lab/llama-3-meerkat-70b-v1-0.json、content/models/dmis-lab/llama-3-meerkat-8b-v1-0.json、content/models/dmis-lab/meerkat-7b-v1-0.json、content/models/datadog/toto-2-0-313m.json、content/models/datalab/datalab-lift-9b.json、content/models/deepseek/deepseek-coder-33b-base.json、content/models/deepseek/deepseek-vl-7b-chat.json、content/models/epfl-llm/meditron-70b.json、content/models/epfl-llm/meditron-7b.json。

## 2027-01-01 · 第四阶段 297 款核查 · 核对 yi-6b-chat 等 18 个模型的日期证据

- 按具体版本的发布记录、权重或公开文档归档，保留逐模型证据链接，供时间轴回查。
- 文件：content/models/01-ai/yi-6b-chat.json、content/models/aura-team/aura.json、content/models/ai2/olmo-7b-0724-hf.json、content/models/ai2/olmo-7b-0724-instruct-hf.json、content/models/alibaba/gte-base-en-v1-5.json、content/models/alibaba/gte-large-en-v1-5.json、content/models/alibaba/gte-qwen1-5-7b-instruct.json、content/models/alibaba/gte-qwen2-1-5b-instruct.json、content/models/alibaba/z-image-turbo.json、content/models/aria-ui/aria-ui-base.json、content/models/baai/bge-m3.json、content/models/baai/bge-reranker-v2-gemma.json、content/models/baai/bge-reranker-v2-m3.json、content/models/bigcode/santacoder-1-1b.json、content/models/bigcode/starcoder2-3b.json、content/models/bigcode/starcoder2-7b.json、content/models/bigcode/starcoderbase-1b.json、content/models/bigcode/starcoderbase-3b.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按 Matbench 收录记录归档 hyff-mat-flash-v1-5 等

- 按各模型页 Added 日期及版本归档，保留 Unique Prototypes 历史快照成绩。
- 文件：content/models/tencent/hyff-mat-flash-v1-5.json、content/models/the-atomic-architects/equiformer-v3-mp.json、content/models/the-atomic-architects/equiformer-v3-oam.json、content/models/the-atomic-architects/nequix-mp-1.json、content/models/the-atomic-architects/nequix-mp-1-pft.json、content/models/atomgptlab/alignn-ff-mptrj.json、content/models/iatecoding/mena-lam-6.json、content/models/jhaens/ilmlip-s-oam-mpa.json、content/models/jhaens/ilmlip-xl-oam-mpa.json、content/models/jhaens/ilmlip-xxl-oam-mpa.json、content/models/lab-cosmo/pet-oam-xl-1-0-0.json、content/models/materialsvirtuallab/m3gnet.json、content/models/xvzemin/tace-oam-l.json、content/models/xvzemin/tece-oam-rra-1-0.json、content/models/kairos-materials/prophet-oame-mbd.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按 Matbench 收录记录归档 eqv2-s-dens-mp 等

- 按各模型页 Added 日期及版本归档，保留 Unique Prototypes 历史快照成绩。
- 文件：content/models/meta/eqv2-s-dens-mp.json、content/models/meta/esen-30m-mp.json、content/models/meta/esen-30m-oam.json、content/models/microsoft/mattersim-v1-5m.json、content/models/myung-group/bam-mp-dens.json、content/models/myung-group/race-v2-2-12m-oam.json、content/models/orbital-materials/orb-v2.json、content/models/orbital-materials/orb-v2-mptrj.json、content/models/orbital-materials/orb-v3.json、content/models/princesshakuryu/mace-soyo-mptrj.json、content/models/princesshakuryu/mace-soyo-oam.json、content/models/samsung-electronics/equflash-29m-oam.json、content/models/samsung-electronics/equflashv2-45m-oam.json、content/models/suthphy2ai/atomicflow.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按 Matbench 收录记录归档 grace-2l-mptrj 等

- 按各模型页 Added 日期及版本归档，保留 Unique Prototypes 历史快照成绩。
- 文件：content/models/icams/grace-2l-mptrj.json、content/models/icams/grace-2l-oam.json、content/models/icams/grace-2l-oam-l.json、content/models/icams/grace-3l-oam-l.json、content/models/mdil-snu/sevennet-l3i5.json、content/models/mdil-snu/sevennet-omni-i12.json、content/models/mir-group/allegro-mp-l-0-1.json、content/models/mir-group/allegro-oam-l-0-1.json、content/models/mir-group/nequip-mp-l-0-1.json、content/models/mir-group/nequip-oam-l-0-1.json、content/models/mir-group/nequip-oam-xl-0-1.json、content/models/meta/eqv2-m-omat-salex-mp.json。

## 2027-01-01 · 第四阶段 297 款核查 · 按 Matbench 收录记录归档 mace-mp-0 等

- 按各模型页 Added 日期及版本归档，保留 Unique Prototypes 历史快照成绩。
- 文件：content/models/acesuit/mace-mp-0.json、content/models/acesuit/mace-mpa-0.json、content/models/ceder-group/chgnet-0-3-0.json、content/models/dive-lab/hienet.json、content/models/deepmodeling/dpa-4-0-1-pro-mptrj.json、content/models/deepmodeling/dpa-4-1-air-oam.json、content/models/deepmodeling/dpa-4-1-max-oam.json、content/models/deepmodeling/dpa-4-1-max-oam-pft.json、content/models/deepmodeling/dpa-4-1c-air-oam.json、content/models/hpc-ai-team/matris-10m-mp.json、content/models/hpc-ai-team/matris-10m-oam.json、content/models/icams/grace-1l-oam.json。

## 2027-01-01 · 第四阶段 297 款核查 · 标明 Matbench 模型页的榜单归档日期

- 模型目录与详情共用来源标签，Added 表示榜单收录，不表示权重首发。
- 文件：scripts/evaluation-scores.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 模型日期归档 · 补齐第三阶段最后三款模型日期

- KT 使用论文 v1 2026-03-19，Jev 使用 TypeSafe 评测提交 2026-09-29，Astra 使用 Vals 模型页 2026-12-17。版本依据 https://openai.com/index/astra-for-law/ ，该页旧文章日期不用于 6.3。原始身份链接 https://ax.kt.com/ax/solution/midm-k-2-5-pro 与 https://github.com/typesafe-docs/typesafeai/blob/main/docs/12-models.md 。只影响模型归档、列表排序及来源链接，成绩日期不变。
- 文件：content/models/korea-telecom/mi-dm-k-2-5-pro.json、content/models/typesafe/jev-1-13-0.json、content/models/openai/astra-for-law-6-3.json。

## 2027-01-01 · 模型日期归档 · 按实际证据标明归档日期来源

- 不再要求先证明全球首发，沿用五字段。目录和详情区分评测数据提交、榜单记录和论文公开；保留权重和成绩校验规则。
- 文件：MODEL_SCORE_STANDARD.md、scripts/evaluation-scores.ts、tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 NL2Repo 十一张表与终端对照来源

- 浏览器逐表检查 18 行、11 个原始链接，Opus 4.5 保持 13 条实测并增至 7 条对照。Chrome 本地核对通过。
- 文件：tests/browser/layout.test.ts。

## 2027-01-01 · 第三阶段 151 款复核 · 核对新增分数、原表范围与 Codex 首发出处

- 按本轮真实数据更新分表规模、对照和排序断言；确认 5.2-Codex 终端成绩归首次披露，5.3 表仅作对照。
- 文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 151 款复核 · 从 InclusionAI 三份原始图表补录成绩

- 核对 16 项自测及原表对照，子集由正文核实，IFBench 和 MRCR 图表冲突暂缓。
- 文件：content/reports/inclusionai/inclusionai-ling-2-6-flash-charts.json、content/reports/inclusionai/inclusionai-ling-mini-2-0-charts.json、content/reports/inclusionai/inclusionai-ring-flash-2-0-charts.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 North Mini Code 原始测试图

- 保留三种子平均、框架及同表对照。
- 文件：content/reports/cohere/north-mini-code-1-0-benchmarks.json。

## 2027-01-01 · 第三阶段 151 款复核 · 补录 Qwen3.7 的首发及 3.8 对照

- GPQA Diamond 与 HLE 三条实测按首发披露归位，后续重复值保留为对照。
- 文件：content/reports/qwen/qwen3-8-release.json、content/reports/qwen/qwen37-max.json、content/reports/qwen/qwen37-plus.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Qwen3 Max 与 3.5 Omni

- 区分多模态和文本等测量范围，保留报告早于服务日志的证据。
- 文件：content/reports/qwen/qwen3-max-instruct-launch.json、content/reports/qwen/qwen35-omni-release.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 GPT-5.2-Codex 原始发布位置

- SWE-Bench Pro 56.4 和 Terminal-Bench 64 归首发，后续表保留 xhigh 说明作为对照。
- 文件：content/reports/openai/gpt-5-3-codex-release.json、content/reports/openai/openai-codex-52-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Magistral 技术报告与 Laguna、Command A+

- 按论文表、首发动态图和官方正文复核语言与运行次数。
- 文件：content/reports/cohere/command-a-plus-launch.json、content/reports/mistral/release-2506-10910v1.json、content/reports/poolside/laguna-xs2-m1-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Mistral 三份官方发布页

- 将首发图表按对应型号记录，不推断后续更新。
- 文件：content/reports/mistral/mistral-large-february-2024-launch.json、content/reports/mistral/mistral-medium-december-2023-launch.json、content/reports/mistral/mistral-small-4-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Qwen、A.X 与 Step Flash

- 保留原始型别、框架和复测条件，避免同型号不同实验被合并。
- 文件：content/reports/qwen/qwen3-8-flash-next-model-card.json、content/reports/sk-telecom/a-x-k2-model-card.json、content/reports/stepfun/step-3-5-flash-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Nanbeige 与 MiniCPM5

- 保留原始型别、框架和复测条件，避免同型号不同实验被合并。
- 文件：content/reports/nanbeige/nanbeige4-3-33b-model-card.json、content/reports/nanbeige/nanbeige4-3-3b-model-card.json、content/reports/openbmb/minicpm5-2b-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 DeepSeek V4 四次增量发布

- 按版本区分评测与框架，NL2Repo 同版本来源冲突未补录。
- 文件：content/reports/deepseek/deepseek-v4-1-flash-0910-release-results.json、content/reports/deepseek/deepseek-v4-1-flash-1017-release-results.json、content/reports/deepseek/deepseek-v4-flash-0731-release-results.json、content/reports/deepseek/deepseek-v4-pro-0813-release-results.json。

## 2027-01-01 · 第三阶段 151 款复核 · 补入 Command R Plus 两次榜单运行

- 分别保留 float16 与 4bit 原始运行及标准误，不混同 API。
- 文件：content/reports/hugging-face/open-llm-v1-c4ai-command-r-plus-20240405.json、content/reports/hugging-face/open-llm-v1-c4ai-command-r-plus-20240415.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Gemini 3 系列发布页

- 分开首发型号与预览型号及各自披露。
- 文件：content/reports/google/gemini-3-1-flash-lite-preview-launch.json、content/reports/google/gemini-3-flash-launch.json、content/reports/google/gemini-3-pro-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 GritLM 与 Pixtral 原始论文

- 按初版披露区分作者自测、明确复测及原始对照。
- 文件：content/reports/gritlm/release-2402-09906v1.json、content/reports/mistral/release-2410-07073v1.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 FLAN 与 Gemini 1.0 初版报告

- 按原论文表格记录评测对象、条件及消融。
- 文件：content/reports/google/release-2210-11416v1.json、content/reports/google/release-2312-11805v1.json。

## 2027-01-01 · 第三阶段 151 款复核 · 补齐 GPT-5 与 Pro 官方图表

- 核对图表总值，分开思考与工具配置；同日开发者报告重复的原值仅列为对照。
- 文件：content/reports/openai/openai-gpt-five-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 GPT-4 技术报告表 2

- 按论文初版逐项核对七组指标、基线、示例数及 GSM8K 训练集说明。
- 文件：content/reports/openai/openai-gpt-four-technical-report.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Grok 4 与 Fast 发布数据

- 区分 Heavy、Python 和联网工具。Fast 表按原文记录 Jan-May 范围，未推断日期。
- 文件：content/reports/xai/xai-grok-4-fast-launch.json、content/reports/xai/xai-grok-4-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Grok 3 与 Mini 的思考及非思考表

- Score 与 cons@64 单列，不把无统计量的 LCB 映射到 pass@1。
- 文件：content/reports/xai/xai-grok-3-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 补入 Qwen3 VL 与 MiniCPM 原表

- 区分文本推理、字幕、语言和测试划分。
- 文件：content/reports/openbmb/minicpm-o-2-6-card.json、content/reports/openbmb/minicpm-v-4-0-card.json、content/reports/qwen/qwen3-vl-text-thinking.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Nemotron 视觉及 Llama 衍生型号

- 按原始表头和训练阶段明确自测归属，保留对照、采样和推理条件。
- 文件：content/reports/nvidia/llama-3-1-nemotron-51b-instruct-model-card.json、content/reports/nvidia/nvidia-nemotron-nano-12b-v2-vl-bf16-model-card.json、content/reports/nvidia/llama-3-1-nemotron-nano-4b-v1-1-model-card.json、content/reports/nvidia/llama-3-3-nemotron-super-49b-v1-5-model-card.json、content/reports/nvidia/llama-3-1-nemotron-ultra-253b-v1-model-card.json、content/reports/nvidia/llama-3-3-nemotron-super-49b-v1-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Nemotron 3 系列

- 按原始表头和训练阶段明确自测归属，保留对照、采样和推理条件。
- 文件：content/reports/nvidia/nemotron-3-5-lightning-30b-a3b-model-card.json、content/reports/nvidia/nemotron-3-super-120b-a12b-model-card.json、content/reports/nvidia/nemotron-3-ultra-550b-a55b-model-card.json、content/reports/nvidia/nvidia-nemotron-3-5-bolt-74b-a9b-bf16-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Motif、Starling 与 Solar

- 按原始表头和训练阶段明确自测归属，保留对照、采样和推理条件。
- 文件：content/reports/motif-technologies/motif-3-model-card.json、content/reports/uc-berkeley/starling-lm-7b-alpha-model-card.json、content/reports/upstage/solar-open-100b-model-card.json、content/reports/upstage/solar-open2-250b-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Jamba、K-EXAONE 与 LongCat

- 按原始表头和训练阶段明确自测归属，保留对照、采样和推理条件。
- 文件：content/reports/ai21-labs/ai21-jamba-reasoning-3b-model-card.json、content/reports/lg-ai-research/k-exaone-2-0-750b-a37b-model-card.json、content/reports/lg-ai-research/k-exaone-236b-a23b-model-card.json、content/reports/meituan/longcat-flash-chat-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 OLMo 各训练阶段

- 按原始表头和训练阶段明确自测归属，保留对照、采样和推理条件。
- 文件：content/reports/ai2/olmo-2-1124-7b-instruct-model-card.json、content/reports/ai2/olmo-2-0325-32b-instruct-model-card.json、content/reports/ai2/olmo-3-7b-instruct-model-card.json、content/reports/ai2/olmo-3-7b-think-model-card.json、content/reports/ai2/olmo-3-32b-think-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 ChatGLM2、Qwen 14B 与 QwQ 预览版

- 分别保留发布页的实测范围与预览版身份。
- 文件：content/reports/qwen/qwen14b-chat-release.json、content/reports/qwen/qwq-32b-preview-blog.json、content/reports/zai/chatglm2-6b-release.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 DeepSeek V3.2 与 MiniMax M2.5

- 按原文区分执行框架、思考开关与试验次数，避开未填的占位值。
- 文件：content/reports/deepseek/deepseek-v32-paper.json、content/reports/minimax/minimax-m25-coding-blog.json、content/reports/minimax/minimax-m25-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Tri 正式与预览版本 模型卡

- 按官方模型卡核对 tri-21b-think tri-21b-think-preview 的自测和同表对照，模型页仅索引已核实实测。
- 文件：content/reports/trillion-labs/tri-21b-think-model-card.json、content/reports/trillion-labs/tri-21b-think-preview-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Nanbeige、SimPO、Step 模型卡

- 按官方模型卡核对 nanbeige4-1-3b gemma-2-9b-it-simpo step3-vl-10b 的自测和同表对照，模型页仅索引已核实实测。
- 文件：content/reports/nanbeige/nanbeige4-1-3b-model-card.json、content/reports/princeton-university/gemma-2-9b-it-simpo-model-card.json、content/reports/stepfun/step3-vl-10b-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 LongCat、Muse、Phi 模型卡

- 按官方模型卡核对 longcat-flash-lite muse-glimmer-30b phi-4 的自测和同表对照，模型页仅索引已核实实测。
- 文件：content/reports/meituan/longcat-flash-lite-model-card.json、content/reports/meta/muse-glimmer-30b-model-card.json、content/reports/microsoft/phi-4-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Liquid AI 模型卡

- 按官方模型卡核对 lfm2-5-2-6b lfm2-5-vl-1-6b lfm3-vl-2b 的自测和同表对照，模型页仅索引已核实实测。
- 文件：content/reports/liquid-ai/lfm2-5-2-6b-model-card.json、content/reports/liquid-ai/lfm2-5-vl-1-6b-model-card.json、content/reports/liquid-ai/lfm3-vl-2b-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 OLMo、K2、InternLM 模型卡

- 按官方模型卡核对 olmo-7b-instruct k2-think-v2 internlm2-5-20b-chat 的自测和同表对照，模型页仅索引已核实实测。
- 文件：content/reports/ai2/olmo-7b-instruct-model-card.json、content/reports/institute-of-foundation-models/k2-think-v2-model-card.json、content/reports/internlm/internlm2-5-20b-chat-model-card.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Claude 4.6 与 4.7 发布图

- 核对模型版本及工具配置，拆开 Pro 对照，未混入其他任务版本。
- 文件：content/reports/anthropic/anthropic-claude-opus-4-6-launch.json、content/reports/anthropic/anthropic-claude-opus-4-7-launch.json、content/reports/anthropic/anthropic-claude-sonnet-4-6-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Claude 4.5 两份发布图

- 保留测试域和工具差异，避免重复统计系统卡已有的终端成绩。
- 文件：content/reports/anthropic/anthropic-claude-opus-4-5-launch.json、content/reports/anthropic/anthropic-claude-sonnet-4-5-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Claude 4 与 4.1 原图

- 标准结果与并行推理分列，旧终端任务未映射到 2.0。
- 文件：content/reports/anthropic/anthropic-claude-4-launch.json、content/reports/anthropic/anthropic-claude-opus-4-1-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Claude 3.5 与 3.7 原图

- 区分 Sonnet 与 Haiku，保留思考、并行计算和不同题集。
- 文件：content/reports/anthropic/anthropic-claude-3-5-sonnet-1022-launch.json、content/reports/anthropic/anthropic-claude-3-7-sonnet-launch.json。

## 2027-01-01 · 第三阶段 151 款复核 · 补入 GPT-4o mini 与 GPT-5.1 首发评测

- 保留两次不同披露的 MMMU 数值，按开发者附表记录推理强度与工具。
- 文件：content/reports/openai/openai-gpt-4o-mini-launch.json、content/reports/openai/openai-gpt-51-developers.json。

## 2027-01-01 · 第三阶段 151 款复核 · 核对 Nova Premier 与 Claude 2 公告

- 保留检索条件，未将未注明版本的 BFCL 归入 V4。
- 文件：content/reports/amazon/amazon-nova-premier-launch.json、content/reports/anthropic/anthropic-claude-2-launch.json。

## 2027-01-01 · 第三阶段 · 补录 Ministral 与 Mistral Small 3.1、3.2

- 核对型号及题集，原表对照不计入自测。
- 文件：content/reports/mistral/ministral-8b-instruct-2410-benchmarks.json、content/reports/mistral/mistral-small-3-1-benchmarks.json、content/reports/mistral/mistral-small-3-2-24b-instruct-2506-benchmarks.json。

## 2027-01-01 · 第三阶段 · 核对 Devstral 两版与 Magistral

- 按评测框架和采样口径保留原成绩。
- 文件：content/reports/mistral/devstral-small-2505-benchmarks.json、content/reports/mistral/devstral-small-2507-benchmarks.json、content/reports/mistral/magistral-small-2509-benchmarks.json。

## 2027-01-01 · 第三阶段 · 核对 DiffusionGemma 与 Gemma 4 IT 发布成绩

- 按原发布表区分工具和题集，保留原始对照。
- 文件：content/reports/google/diffusiongemma-26b-a4b-it-benchmarks.json、content/reports/google/gemma-4-12b-it-benchmarks.json、content/reports/google/gemma-4-31b-it-benchmarks.json。

## 2027-01-01 · 第三阶段 · 核对 Kimi Linear 与 K2 0905

- 核对配置及误差，按脚注区别复测和转引。
- 文件：content/reports/moonshot-ai/kimi-k2-0905-coding.json、content/reports/moonshot-ai/kimi-linear-instruct-paper.json。

## 2027-01-01 · 第三阶段 · 核对 DeepSeek V2.5 两次更新与 Ring 推理档

- 分别记录两次模型更新的可核对成绩和不同推理条件。
- 文件：content/reports/deepseek/deepseek-v25-0905-release.json、content/reports/deepseek/deepseek-v25-1210-release.json、content/reports/inclusionai/ring-26-1t-effort.json。

## 2027-01-01 · 第三阶段 · 核对 Inkling 与 Beam 发布表

- 按首次披露补入自测和对照，分开预览型号，未重复统计多模态摘要。
- 文件：content/reports/reflection/beam-1-0-release.json、content/reports/thinking-machines/inkling-release.json、content/reports/thinking-machines/inkling-small-release.json。

## 2027-01-01 · 第三阶段 · 同步 HumanEval 和 MBPP 的单次通过率计数

- 按新增报告生成的实际索引核对，分别增加 5 条和 1 条，原表对照不计入。
- 文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 核对 Phi-3 Mini 两种上下文和 Phi-4 Mini

- 固定公开模型卡提交链接及其具体设置，预览型号单独保留原名，补入 35 项自测。
- 文件：content/reports/microsoft/phi-3-mini-128k-instruct-initial.json、content/reports/microsoft/phi-3-mini-4k-instruct-initial.json、content/reports/microsoft/phi-4-mini-instruct-initial.json。

## 2027-01-01 · 第三阶段 · 核对 Phi-3 Medium 4K 与 Small 8K

- 按首发模型卡保留各 13 项及对照，区分配置与上下文长度。
- 文件：content/reports/microsoft/phi-3-medium-4k-instruct-initial.json、content/reports/microsoft/phi-3-small-8k-instruct-initial.json。

## 2027-01-01 · 第三阶段 · 同步 Qwen2 发布表浏览器回归样本

- 新增两表后逐格重算，共 262 个值与 15 个缺测格，保留精确断言。
- 文件：tests/browser/layout.test.ts。

## 2027-01-01 · 第三阶段 · 暂缓未标明 GPQA 子集的新增列

- 11 组新增候选缺少题集证据，避免将未说明的 GPQA 视为 448 题主集。
- 文件：content/reports/ai2/ai2-olmo-3-1-32b-instruct-results.json、content/reports/ai2/ai2-olmo-3-1-32b-think-results.json、content/reports/qwen/qwen2-small-release.json、content/reports/qwen/qwen25-omni-3b-release.json、content/reports/qwen/qwen3-235b-a22b-instruct-2507-release.json、content/reports/qwen/qwen3-235b-a22b-thinking-2507-release.json、content/reports/qwen/qwen3-4b-instruct-2507-release.json、content/reports/qwen/qwen3-4b-thinking-2507-release.json、content/reports/qwen/qwen3-next-80b-a3b-instruct-release.json、content/reports/qwen/qwen3-next-80b-a3b-thinking-release.json。

## 2027-01-01 · 第三阶段 · 补齐 Qwen3 Omni 文本及视觉披露

- 保留原表分组，未确认的 GPQA 子集及语音对话指标不跨卡映射。
- 文件：content/reports/qwen/qwen3-omni-multi-if.json。

## 2027-01-01 · 第三阶段 · 补录 R1 蒸馏与 MiniMax M1 原表

- 按技术报告逐行补录，区分上下文预算及同表对照。
- 文件：content/reports/deepseek/2501-12948v1-release.json、content/reports/minimax/minimax-m1-technical-report.json。

## 2027-01-01 · 第三阶段 · 补录 Liquid Thinking 与 DBRX Instruct

- 以发布模型卡核对版本、题集与对照行。
- 文件：content/reports/databricks/databricks-dbrx-instruct.json、content/reports/liquid-ai/liquid-lfm2-5-1-2b-thinking.json。

## 2027-01-01 · 第三阶段 · 核对 Llama 3.3 与 4 指令模型

- 按首版模型卡记录指令版成绩，避免混入基础版。
- 文件：content/reports/meta/meta-llama-3-3-70b-instruct-results.json、content/reports/meta/meta-llama-4-scout-results.json。

## 2027-01-01 · 第三阶段 · 补录 EXAONE 发布表

- 按原始版本对应三款模型，保留发布表的对照。
- 文件：content/reports/lg-ai-research/lg-ai-research-exaone-4-0-32b-results.json、content/reports/lg-ai-research/lg-ai-research-exaone-4-5-33b-results.json。

## 2027-01-01 · 第三阶段 · 补入 Codex Max、GPT-5.2 与 5.4 小型号发布表

- 分开表头推理强度、工具和无工具结果，保留 Codex CLI 与 Harbor 条件。对照列不作实测，MCP Atlas 核对 GPT-5.2、mini、nano 三条新增。
- 文件：content/reports/openai/openai-codex-max-coding.json、content/reports/openai/openai-gpt-5-2-thinking.json、content/reports/openai/openai-gpt-5-4-mini-nano.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 按复现脚本核对 Nemotron Nano 9B 题集

- 模型卡、作者教程和同期评测代码共同指向 Diamond，保留卡片 64.0 与对照列，未使用教程另一次运行结果。
- 文件：content/reports/nvidia/release-nvidia-nemotron-nano-9b-v2.json。

## 2027-01-01 · 第三阶段 · 核对三份 Nemotron 模型卡

- 仅录入型号和指标可确认的成绩，保留原表条件。
- 文件：content/reports/nvidia/release-nemotron-cascade-2-30b-a3b.json、content/reports/nvidia/release-nvidia-nemotron-3-nano-4b-bf16.json、content/reports/nvidia/release-nvidia-nemotron-nano-9b-v2.json。

## 2027-01-01 · 第三阶段 · 核对 LongCat、Phi、Mistral 与 GPT4All

- 按原文匹配指标及对照列，仅原始测试进入实测索引。
- 文件：content/reports/meituan/release-longcat-2-0.json、content/reports/microsoft/release-phi-2.json、content/reports/mistral/release-mistral-small-24b-instruct-2501.json、content/reports/nomic-ai/release-gpt4all-13b-snoozy.json。

## 2027-01-01 · 第三阶段 · 核对 Liquid AI 多尺寸模型发布表

- 按独立检查点保留可核实值，排除 VoiceBench 音频任务与无确切子集的题库。
- 文件：content/reports/liquid-ai/release-lfm2-1-2b.json、content/reports/liquid-ai/release-lfm2-2-6b.json、content/reports/liquid-ai/release-lfm2-5-1-2b-instruct.json、content/reports/liquid-ai/release-lfm2-5-8b-a1b.json、content/reports/liquid-ai/release-lfm2-8b-a1b.json、content/reports/liquid-ai/release-lfm3-1-7b.json。

## 2027-01-01 · 第三阶段 · 按版本还原 OpenChat 三次披露

- 按模型卡逐项核对原表，保留数据集、推理条件和行角色，避免与独立榜混淆。
- 文件：content/reports/openchat/openchat-openchat-3-5-0106-results.json、content/reports/openchat/openchat-openchat-3-5-1210-results.json、content/reports/openchat/openchat-openchat-3-5-results.json。

## 2027-01-01 · 第三阶段 · 补录 Seed、GPT-J、Ember 与 OvisOCR3

- 按原表标记区分复测与转引。OCR 任务分版本，无法对应的分值不参与排名。
- 文件：content/reports/ath-maas/ath-maas-ovisocr3-results.json、content/reports/bytedance/bytedance-seed-oss-36b-instruct-results.json、content/reports/eleutherai/eleutherai-gpt-j-6b-results.json、content/reports/fireworks-ai/fireworks-ai-ember-1-results.json。

## 2027-01-01 · 第三阶段 · 核实 Olmo 和 Trinity 模型卡原表

- 保留原始对照与模型训练阶段，排除 MBPP+ 混入 MBPP。
- 文件：content/reports/ai2/ai2-olmo-3-1-32b-instruct-results.json、content/reports/ai2/ai2-olmo-3-1-32b-think-results.json、content/reports/arcee-ai/arcee-ai-trinity-large-preview-results.json、content/reports/arcee-ai/arcee-ai-trinity-large-thinking-results.json。

## 2027-01-01 · 第三阶段 · 核实 MiMo、GLM 和 Nex 原表

- 保留各型号、执行条件及未建档原名，区分 Terminal-Bench Hard、2.0、2.1。
- 文件：content/reports/shanghai-innovation-institute/nex-n2-pro-card-evaluation.json、content/reports/xiaomi/mimo-v2-flash-card-evaluation.json、content/reports/zai/glm-4-7-flash-card-evaluation.json。

## 2027-01-01 · 第三阶段 · 补录 Apriel 与 dots 文档和视觉成绩

- 分开文本、视觉与 OCR 条件，不将 OCRBench 原版并入 v2。
- 文件：content/reports/rednote/dots-mocr-card-evaluation.json、content/reports/servicenow/apriel-1-6-15b-thinker-card-evaluation.json。

## 2027-01-01 · 第三阶段 · 补录 Falcon 与 INTELLECT 推理评测

- Falcon 将 DeepConf 和常规评测分别收录；INTELLECT 不将笼统的 GPQA 套到 Diamond。
- 文件：content/reports/prime-intellect/intellect-3-card-evaluation.json、content/reports/tii/falcon-h1r-7b-card-evaluation.json。

## 2027-01-01 · 第三阶段 · 核实 Sarvam 两种尺寸的自测及对照

- 按原始两表区分版本，采样参数只对自测生效，未按早期 AIME 工具标记推断结果。
- 文件：content/reports/sarvam-ai/sarvam-105b-card-evaluation.json、content/reports/sarvam-ai/sarvam-30b-card-evaluation.json。

## 2027-01-01 · 第三阶段 · 校正 Qwen3 对照列的推理强度

- 按脚注分离 O3 与 O4-mini 的 high 和 medium，补充输出长度与 Arena-Hard v2 评委条件。
- 文件：content/reports/qwen/qwen3-235b-a22b-instruct-2507-release.json、content/reports/qwen/qwen3-235b-a22b-thinking-2507-release.json、content/reports/qwen/qwen3-4b-instruct-2507-release.json、content/reports/qwen/qwen3-4b-thinking-2507-release.json、content/reports/qwen/qwen3-next-80b-a3b-instruct-release.json、content/reports/qwen/qwen3-next-80b-a3b-thinking-release.json。

## 2027-01-01 · 第三阶段 · 按首次披露归位 GPT-5.4 两项编程成绩

- 3 月 5 日原表已含 75.1 和 57.7。4 月对照未证明重新测量，保留为展示引用，测试核对索引归属及两表角色。
- 文件：content/reports/openai/openai-gpt-5-4-coding.json、content/reports/openai/vendor-graphwalks-gpt-5-5.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 核实 Qwen3 next-80b 思考与指令版本

- 按各自模型卡保留全部可核实的原表对照，区分 GPQA Diamond、AIME 与指令遵循条件。
- 文件：content/reports/qwen/qwen3-next-80b-a3b-instruct-release.json、content/reports/qwen/qwen3-next-80b-a3b-thinking-release.json。

## 2027-01-01 · 第三阶段 · 核实 Qwen3 4b 思考与指令版本

- 按各自模型卡保留全部可核实的原表对照，区分 GPQA Diamond、AIME 与指令遵循条件。
- 文件：content/reports/qwen/qwen3-4b-instruct-2507-release.json、content/reports/qwen/qwen3-4b-thinking-2507-release.json。

## 2027-01-01 · 第三阶段 · 核实 Qwen3 235b-a22b 思考与指令版本

- 按各自模型卡保留全部可核实的原表对照，区分 GPQA Diamond、AIME 与指令遵循条件。
- 文件：content/reports/qwen/qwen3-235b-a22b-instruct-2507-release.json、content/reports/qwen/qwen3-235b-a22b-thinking-2507-release.json。

## 2027-01-01 · 第三阶段 · 补录 Qwen1.5、Qwen2 和 Omni 评测

- 核对发布时的原表，分清基础与指令版本。LiveCodeBench v1 未确认 pass@1，不录入该指标。
- 文件：content/reports/qwen/qwen15-base.json、content/reports/qwen/qwen2-small-release.json、content/reports/qwen/qwen25-omni-3b-release.json。

## 2027-01-01 · 第三阶段 · 核对 Mi:dm K 3.0 Pro 上线日

- KT Token Factory 型号页 출시일 明示 2026-10-29。使用发行方日期，排除评测截点 11 月 30 日和论文时间。
- 文件：content/models/korea-telecom/mi-dm-k-3-0-pro.json。

## 2027-01-01 · 第三阶段 · 补录 Higgs STT v2 全量语音评测

- 核对模型卡 model-index 与正文，六个站内任务共七个 WER，区分 AMI IHM 和 LibriSpeech clean/other，不纳入缺少对应卡的 TED-LIUM 或均分。同步 AMI 原表回归。
- 文件：content/reports/boson-ai/boson-higgs-stt-v2.json、tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 按来源检查原表回放与 pass@10

- 新增四份 AMI 原表，更新各自精确行数。CountBenchQA 用原表 ID 核对回放，HumanEval 分开检查 Tülu 15 行与 BigCode 两次 50 样本实测，42 项回归通过。
- 文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 核实九份 NVIDIA 语音模型分项

- 新增 9 份报告、35 表、147 个成绩值。保留语言、解码器及延迟。Canary-Qwen 元数据与正文冲突的四项只在说明中标示，不参加排名。
- 文件：content/reports/nvidia/nvidia-canary-1b-flash-model-index.json、content/reports/nvidia/nvidia-canary-1b-v2-model-index.json、content/reports/nvidia/nvidia-canary-qwen-2-5b-model-index.json、content/reports/nvidia/nvidia-parakeet-ctc-1-1b-model-index.json、content/reports/nvidia/nvidia-parakeet-tdt-0-6b-v2-model-index.json、content/reports/nvidia/nvidia-parakeet-tdt-0-6b-v3-model-index.json、content/reports/nvidia/nvidia-parakeet-tdt-1-1b-model-index.json、content/reports/nvidia/nvidia-stt-en-conformer-ctc-large-model-index.json、content/reports/nvidia/nvidia-stt-en-fastconformer-hybrid-large-streaming-multi-model-index.json。

## 2027-01-01 · 第三阶段 · 核定 Gemma 新增代码成绩覆盖量

- HumanEval 和 MBPP 各增 7 条 pass@1，另行披露的 pass@10 不计入这两项断言。
- 文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 核对千帆 OCR 原始模型卡

- 按版本和原表指标补入文档解析、英文 OCR、图表问答和 OlmOCR，原表对照保留角色，模糊名称不做版本绑定。
- 文件：content/reports/baidu/baidu-qianfan-ocr.json。

## 2027-01-01 · 第三阶段 · 补入 BLOOM 3B 原模型卡准确率

- 新增 1 份报告、1 表、6 个成绩值。仅选对应数据集的 acc，按站内百分数换算，不混用长度归一化成绩。
- 文件：content/reports/bigscience/bigscience-bloom-3b.json。

## 2027-01-01 · 第三阶段 · 核对 Gemma 2 与 3 论文成绩和对照列

- 净增 296 个值，按原始表分开指令与预训练模型。未建档的 PT 保留原表名称，矛盾值不排名。
- 文件：content/reports/google/google-gemma-3-technical-report.json、content/reports/google/google-gemma-2-technical-report.json。

## 2027-01-01 · 第三阶段 · 核对 Tülu 2 与 3 论文成绩和对照列

- 净增 179 个值，按修订论文核实 BBH，CodexEval 按 pass@10 计，保留 118 个对照值。
- 文件：content/reports/ai2/ai2-tulu-2-report.json、content/reports/ai2/ai2-tulu-3-405b.json、content/reports/ai2/ai2-tulu-3-evaluations.json、content/reports/ai2/ai2-tulu-3-card.json。

## 2027-01-01 · 第三阶段 · 核实 PhoneLLM 首次公告并排除 BLOOM 中间权重

- 采用 Daily 的 8 月 27 日公告，BLOOM 5 月记录为训练中间检查点，改用 7 月 13 日 341B tokens 权重。
- 文件：content/models/pipecat/phonellm-alpha-1.json、content/models/bigscience/bloom-3b.json。

## 2027-01-01 · 第三阶段 · 同步新增原表后的三项成绩数量断言

- 逐项核对新表映射，HumanEval 增 22、MBPP 增 17、GPQA Diamond 增 16。保留精确行数和分组断言。
- 文件：tests/evaluation-scores.test.ts。

## 2027-01-01 · 第三阶段 · 隔离 Granite 4.2 8B 的 BFCL 冲突值

- 官方卡 52.39 与博客 50.29 暂无复测依据，两个原值均保留在注释，不参与正式排名。
- 文件：content/reports/ibm/ibm-granite-4-2.json。

## 2027-01-01 · 第三阶段 · 补入 SmolLM2 指令模型原表

- 新增 1 份报告、1 表、24 个成绩值。对照最早含表的模型卡，保留 LightEval 协议和四列；无法拆分的 ARC 均值不进入子项。
- 文件：content/reports/hugging-face/smollm2-1-7b-instruct.json。

## 2027-01-01 · 第三阶段 · 模型目录按发布方折叠并支持实测领域筛选

- 目录组件聚合发布方、按日期排序、去重统计评测，按实际参评领域筛选，区分权重记录。静态生成入口仅为模型目录挂载交互，新增窄屏搜索、筛选、空结果与展开回归。Chrome 390px 实测 1619 项及类型检查通过。
- 文件：scripts/model-directory.ts、scripts/score-pages.ts、tests/browser/layout.test.ts。

## 2027-01-01 · 第三阶段 · 分开记录 K2 Horizon 首发与后续更新

- 新增 4 份报告、10 表、190 个成绩值。保留纠偏前后原值和六个尺寸的证据，明确区分自测和对照。
- 文件：content/reports/ifm/ifm-k2-horizon-3-7b-update.json、content/reports/ifm/ifm-k2-horizon-32b-update.json、content/reports/ifm/ifm-k2-horizon-7b-update.json、content/reports/ifm/ifm-k2-horizon.json。

## 2027-01-01 · 第三阶段 · 核实 Granite 3.0 至 4.2 原始报告

- 新增 7 份报告、10 表、431 个成绩值。按原表分自测和复测，3.0 采用论文尺寸标注，4.2 的 BFCL 记录模型卡原值并注释博客差异。
- 文件：content/reports/ibm/ibm-granite-3-0-instruct.json、content/reports/ibm/ibm-granite-3-1-instruct.json、content/reports/ibm/ibm-granite-3-3-instruct.json、content/reports/ibm/ibm-granite-4-0-compact.json、content/reports/ibm/ibm-granite-4-0.json、content/reports/ibm/ibm-granite-4-1.json、content/reports/ibm/ibm-granite-4-2.json。

## 2027-01-01 · 第三阶段 · 固定四份完整权重快照（4 项）

- 将随时间变化的提交列表换成对应 SHA 的文件树，确保日期在目录和详情均显示为上传记录。
- 文件：content/models/funaudiollm/fun-cosyvoice3-0-5b-2512.json、content/models/monkeyocr/monkeyocr-pro-3b.json、content/models/stepfun/step3-vl-10b.json、content/models/tencent/hy4-1-flash.json。

## 2027-01-01 · 第三阶段 · 补入 Jamba 1.7 两个尺寸的发布日期（2 项）

- 对应上条日志所述 AI21 变更记录，Large 和 Mini 两条模型档案均采用 2025-07-03。
- 文件：content/models/ai21-labs/ai21-jamba-large-1-7.json、content/models/ai21-labs/ai21-jamba-mini-1-7.json。

## 2027-01-01 · 第三阶段 · 消除 Mistral 跨版误关联并标明原始表方向

- 正式版经追加训练，不能回填到较早的 KORA 榜。保留原表名称、61 分及名次。补 RoboPoint 早期论文与权重同版依据，Hermes 三张表恢复模型横排。
- 文件：content/models/mistral/mistral-large-4.json、content/reports/kora/organizer-kora-v2-results.json、content/reports/university-of-washington-nvidia-robopoint/paper-where2place-results.json、content/reports/nous-research/nous-hermes-3-technical-report.json、content/reports/nous-research/nous-hermes-4-technical-report.json。

## 2027-01-01 · 第三阶段 · 按发布日志和原文索引核实 Jamba 与 Command R（1 项）

- AI21 日志明确同时列出两个尺寸和 7 月 3 日，早于社媒通知。Cohere 原文链接现重定向，使用官方博客索引中 Command R: Retrieval-Augmented Generation at Production Scale 的 3 月 11 日。
- 文件：content/models/cohere/c4ai-command-r-v01.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 vibevoice-realtime-0-5b 至 zephyr-orpo-141b-a35b-v0-1（13 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/01-ai/yi-34b-chat.json、content/models/baai/video-xl-2.json、content/models/damo-nlp-sg/videollama2-7b.json、content/models/damo-nlp-sg/videollama3-7b.json、content/models/hugging-face/zephyr-7b-alpha.json、content/models/hugging-face/zephyr-7b-beta.json、content/models/hugging-face/zephyr-orpo-141b-a35b-v0-1.json、content/models/languagebind/video-llava-7b.json、content/models/microsoft/vibevoice-realtime-0-5b.json、content/models/mistral/voxtral-4b-tts-2603.json、content/models/openai/whisper-large-v2.json、content/models/openai/whisper-large-v3-turbo.json、content/models/openbmb/voxcpm2.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 reka-flash-3 至 vibevoice-asr（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai2/tulu-2-dpo-70b.json、content/models/arcee-ai/trinity-large-preview.json、content/models/arcee-ai/trinity-large-thinking.json、content/models/datadog/toto-open-base-1-0.json、content/models/funaudiollm/sensevoicesmall.json、content/models/hugging-face/smollm2-1-7b-instruct.json、content/models/inclusionai/ring-1t.json、content/models/inclusionai/ring-2-6-1t.json、content/models/inclusionai/ring-flash-2-0.json、content/models/microsoft/vibevoice-1-5b.json、content/models/microsoft/vibevoice-asr.json、content/models/minish-lab/shimmer-multilingual.json、content/models/nexusflow/starling-lm-7b-beta.json、content/models/reka/reka-flash-3.json、content/models/robopoint/robopoint-v1-vicuna-v1-5-13b.json、content/models/rwkv/rwkv-4-raven-14b.json、content/models/salesforce/sov-transcribe-1.json、content/models/sarvam-ai/sarvam-105b.json、content/models/sarvam-ai/sarvam-30b.json、content/models/sarvam-ai/sarvam-m.json、content/models/stability-ai/stablelm-tuned-alpha-7b.json、content/models/tencent/tencent-hy3.json、content/models/tencent/tencent-hy4-flash.json、content/models/together-ai/stripedhyena-nous-7b.json、content/models/trillion-labs/tri-21b-think-preview.json、content/models/trillion-labs/tri-21b-think.json、content/models/uc-berkeley/starling-lm-7b-alpha.json、content/models/upstage/solar-10-7b-instruct-v1-0.json、content/models/upstage/solar-open-100b.json、content/models/upstage/solar-open2-250b.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 nvidia-canary-1b-flash 至 qwen3-coder-30b-a3b-instruct（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai2/olmo-2-0325-32b-instruct.json、content/models/ai2/olmo-2-1124-7b-instruct.json、content/models/ai2/olmo-3-1-32b-instruct.json、content/models/ai2/olmo-3-1-32b-think.json、content/models/ai2/olmo-3-32b-think.json、content/models/ai2/olmo-3-7b-instruct.json、content/models/ai2/olmo-3-7b-think.json、content/models/ai2/olmo-7b-instruct.json、content/models/ath-maas/ovisocr3.json、content/models/baidu/qianfan-ocr.json、content/models/gradium/phonon-31m-english.json、content/models/k2-fsa/omnivoice.json、content/models/microsoft/phi-3-mini-128k-instruct.json、content/models/microsoft/phi-3-mini-4k-instruct.json、content/models/microsoft/phi-4-mini-instruct.json、content/models/mistral/pixtral-12b-2409.json、content/models/nvidia/nvidia-canary-1b-flash.json、content/models/nvidia/nvidia-canary-1b-v2.json、content/models/nvidia/nvidia-nemotron-nano-12b-v2-vl-bf16.json、content/models/nvidia/nvidia-parakeet-ctc-1-1b.json、content/models/nvidia/nvidia-parakeet-tdt-0-6b-v2.json、content/models/nvidia/nvidia-parakeet-tdt-0-6b-v3.json、content/models/nvidia/nvidia-parakeet-tdt-1-1b.json、content/models/nvidia/nvidia-stt-en-conformer-ctc-large.json、content/models/nvidia/nvidia-stt-en-fastconformer-hybrid-large-streaming-multi.json、content/models/openchat/openchat-3-5-0106.json、content/models/openchat/openchat-3-5-1210.json、content/models/openchat/openchat-3-5.json、content/models/qwen/qwen3-coder-30b-a3b-instruct.json、content/models/thudyh/ola-7b.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 magpie-tts-multilingual-357m 至 nuextract-2-0-2b（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai2/molmo-7b-d-0924.json、content/models/ai2/molmo2-8b.json、content/models/cohere/north-mini-code-1-0.json、content/models/inclusionai/ming-3-0-tts-0-5b.json、content/models/minimax/minimax-m1-40k.json、content/models/minimax/minimax-m1-80k.json、content/models/mistral/ministral-8b-instruct-2410.json、content/models/mistral/mistral-7b-instruct-v0-2.json、content/models/mistral/mistral-7b-instruct-v0-3.json、content/models/mistral/mistral-small-3-2-24b-instruct-2506.json、content/models/mistral/mistral-small-instruct-2409.json、content/models/motif-technologies/motif-3.json、content/models/nanbeige/nanbeige4-1-3b.json、content/models/nanbeige/nanbeige4-3-33b.json、content/models/nanbeige/nanbeige4-3-3b.json、content/models/nanonets/nanonets-ocr-s.json、content/models/nous-research/nous-hermes-2-mixtral-8x7b-dpo.json、content/models/numind/nuextract-2-0-2b.json、content/models/nvidia/magpie-tts-multilingual-357m.json、content/models/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning-bf16.json、content/models/nvidia/nemotron-cascade-2-30b-a3b.json、content/models/openbmb/minicpm-v-4-6.json、content/models/openbmb/minicpm5-15b-a2-5b.json、content/models/openbmb/minicpm5-1b.json、content/models/openbmb/minicpm5-2b.json、content/models/opendatalab/mineru-2-5-pro.json、content/models/opendatalab/mineru-2-5.json、content/models/openmoss/moss-tts.json、content/models/salesforce/moirai-1-1-r-base.json、content/models/shanghai-innovation-institute/nex-n2-pro.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 lfm3-vl-2b 至 magistral-small-2509（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai2/llama-3-1-tulu-3-405b.json、content/models/ai2/llama-3-1-tulu-3-70b.json、content/models/ai2/llama-3-1-tulu-3-8b.json、content/models/inclusionai/ling-1t.json、content/models/inclusionai/ling-2-6-1t.json、content/models/inclusionai/ling-2-6-flash.json、content/models/inclusionai/ling-3-0-flash-fin.json、content/models/inclusionai/ling-3-0-flash-vl.json、content/models/inclusionai/ling-3-0-tiny.json、content/models/inclusionai/ling-3-1-flash-1019.json、content/models/inclusionai/ling-3-1-flash.json、content/models/inclusionai/ling-3-2-air.json、content/models/inclusionai/ling-3-2-flash.json、content/models/inclusionai/ling-3-3-flash.json、content/models/inclusionai/ling-flash-2-0.json、content/models/inclusionai/ling-mini-2-0.json、content/models/lighton/lightonocr-3-0-8b.json、content/models/lighton/lightonocr-3-4b.json、content/models/liquid-ai/lfm3-vl-2b.json、content/models/lmms-lab/llava-next-video-7b.json、content/models/lmsys/longchat-7b-v1-5-32k.json、content/models/meituan/longcat-2-0.json、content/models/meituan/longcat-flash-lite.json、content/models/mistral/magistral-small-2509.json、content/models/nvidia/llama-3-1-nemotron-51b-instruct.json、content/models/nvidia/llama-3-1-nemotron-70b-instruct-hf.json、content/models/nvidia/llama-3-1-nemotron-nano-4b-v1-1.json、content/models/nvidia/llama-3-1-nemotron-ultra-253b-v1.json、content/models/nvidia/llama-3-3-nemotron-super-49b-v1-5.json、content/models/nvidia/llama-3-3-nemotron-super-49b-v1.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 ibm-granite-speech-4-1-2b-nar 至 lfm3-audio-2b（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ibm/ibm-granite-speech-4-1-2b-nar.json、content/models/ibm/ibm-granite-speech-5-0-470m-turboctc.json、content/models/institute-of-foundation-models/k2-think-v2.json、content/models/institute-of-foundation-models/k2-v2-instruct.json、content/models/internlm/internlm2-5-20b-chat.json、content/models/lco-embedding/lco-embedding-omni-3b.json、content/models/lco-embedding/lco-embedding-omni-7b.json、content/models/lg-ai-research/k-exaone-2-0-750b-a37b.json、content/models/lg-ai-research/k-exaone-236b-a23b.json、content/models/liquid-ai/lfm2-1-2b.json、content/models/liquid-ai/lfm2-2-6b.json、content/models/liquid-ai/lfm2-24b-a2b.json、content/models/liquid-ai/lfm2-5-1-2b-instruct.json、content/models/liquid-ai/lfm2-5-1-2b-thinking.json、content/models/liquid-ai/lfm2-5-2-6b.json、content/models/liquid-ai/lfm2-5-8b-a1b.json、content/models/liquid-ai/lfm2-5-audio-1-5b.json、content/models/liquid-ai/lfm2-5-vl-1-6b.json、content/models/liquid-ai/lfm2-8b-a1b.json、content/models/liquid-ai/lfm3-1-7b.json、content/models/liquid-ai/lfm3-audio-2b.json、content/models/moonshot-ai/kimi-k2-base.json、content/models/moonshot-ai/kimi-k2-instruct-0905.json、content/models/moonshot-ai/kimi-k2-instruct.json、content/models/moonshot-ai/kimi-linear-48b-a3b-instruct.json、content/models/opengvlab/internvl3-2b.json、content/models/opengvlab/internvl3-5-1b.json、content/models/opengvlab/internvl3-5-8b.json、content/models/prime-intellect/intellect-3.json、content/models/salesforce/instructblip-vicuna-7b.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 ecellm-s 至 hypernova-60b-2605（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai9stars/g9v3-39a5b.json、content/models/ai9stars/g9v3-3b.json、content/models/baidu/ernie-4-5-300b-a47b-paddle.json、content/models/boson-ai/higgs-audio-v3-8b-stt-v2.json、content/models/boson-ai/higgs-audio-v3-stt.json、content/models/boson-ai/higgs-tts-3-4b.json、content/models/eleutherai/gpt-j-6b.json、content/models/fish-audio/fish-audio-drama-3.json、content/models/fish-audio/fish-audio-s2-pro.json、content/models/funaudiollm/fun-asr-nano-2512.json、content/models/google/gemma-4-31b-it-qat-w4a16-ct.json、content/models/gritlm/gritlm-7b.json、content/models/h2o-ai/h2ovl-mississippi-800m.json、content/models/lg-ai-research/exaone-4-0-1-2b.json、content/models/lg-ai-research/exaone-4-0-32b.json、content/models/lg-ai-research/exaone-4-5-33b.json、content/models/lmsys/fastchat-t5-3b-v1-0.json、content/models/multiverse-computing/hypernova-60b-2605.json、content/models/naver/hyperclovax-seed-think-32b.json、content/models/ninglab/ecellm-s.json、content/models/nomic-ai/gpt4all-13b-snoozy.json、content/models/princeton-university/gemma-2-9b-it-simpo.json、content/models/tencent/hunyuanocr.json、content/models/tencent/hy3-preview.json、content/models/tii/falcon-7b-instruct.json、content/models/tii/falcon-h1r-7b.json、content/models/zai/glm-4-5-air.json、content/models/zai/glm-4-5.json、content/models/zai/glm-4-7-flash.json、content/models/zai/glm-ocr.json。

## 2027-01-01 · 第三阶段 · 核实权重记录 a-x-k2 至 ecellm-m（30 项）

- 对照仓库历史，按 UTC 记录对应权重上传日，固定完整提交哈希，排除空仓初始化与不完整分片。详情标明权重上传，不推断全球首发。
- 文件：content/models/ai21-labs/ai21-jamba-reasoning-3b.json、content/models/bigscience/bloom-3b.json、content/models/cognitive-computations/dolphin-2-2-1-mistral-7b.json、content/models/deep-cogito/cogito-671b-v2-1.json、content/models/deepseek/deepseek-r1-0528-qwen3-8b.json、content/models/hugging-face/distil-whisper-large-v3-5.json、content/models/laion/clip-vit-bigg-14-laion2b-39b-b160k.json、content/models/laion/clip-vit-g-14-laion2b-s12b-b42k.json、content/models/laion/clip-vit-h-14-laion2b-s32b-b79k.json、content/models/laion/clip-vit-l-14-datacomp-xl-s13b-b90k.json、content/models/microsoft/e5-mistral-7b-instruct.json、content/models/minish-lab/blink-multilingual-64m.json、content/models/mistral/devstral-2-123b-instruct-2512.json、content/models/mistral/devstral-small-2-24b-instruct-2512.json、content/models/nexusflow/athene-70b.json、content/models/nexusflow/athene-v2-chat.json、content/models/ninglab/ecellm-l.json、content/models/ninglab/ecellm-m.json、content/models/nous-research/deephermes-3-llama-3-8b-preview.json、content/models/nous-research/deephermes-3-mistral-24b-preview.json、content/models/openai/clip-vit-large-patch14.json、content/models/rednote/dots-mocr.json、content/models/servicenow/apriel-1-5-15b-thinker.json、content/models/servicenow/apriel-1-6-15b-thinker.json、content/models/sk-telecom/a-x-k2.json、content/models/swiss-ai-initiative/apertus-70b-instruct-2509.json、content/models/swiss-ai-initiative/apertus-8b-instruct-2509.json、content/models/tencent/auk.json、content/models/zai/chatglm-6b.json、content/models/zai/chatglm3-6b.json。

## 2027-01-01 · 第三阶段 · 补齐语音、图像和多语言模型公告日期（42 项）

- 核对官方发布页和首个版本记录。Grok Imagine Image 交叉核对 https://x.ai/news/grok-imagine-api 与 https://github.com/xai-org/xai-sdk-python/commit/9956a81f31529abe5b99985e2b5aa2144045aceb 。不把预览、量化版日期套给原模型。
- 文件：content/models/black-forest-labs/flux-2-klein-4b.json、content/models/black-forest-labs/flux-2-klein-9b.json、content/models/black-forest-labs/flux-2-max.json、content/models/cohere/c4ai-command-r-plus.json、content/models/cohere/tiny-aya-global.json、content/models/desta/desta2-8b-beta.json、content/models/funaudiollm/fun-cosyvoice3-0-5b-2512.json、content/models/google/gemma-3n-e4b-it-preview-05-20.json、content/models/gradium/phonon-40m-en.json、content/models/hexgrad/kokoro-82m-v1-0.json、content/models/ideogram/ideogram-4-5.json、content/models/inception-labs/mercury-2.json、content/models/indexteam/indextts-2-5.json、content/models/institute-of-foundation-models/k2-horizon-0-9b.json、content/models/institute-of-foundation-models/k2-horizon-3-7b.json、content/models/institute-of-foundation-models/k2-horizon-32b.json、content/models/institute-of-foundation-models/k2-horizon-7b.json、content/models/institute-of-foundation-models/k2-horizon-mova-36b-a4b.json、content/models/kyutai/pocket-tts.json、content/models/meituan/longcat-flash-chat.json、content/models/minimax/minimax-h3-image.json、content/models/monkeyocr/monkeyocr-pro-3b.json、content/models/multiverse-computing/quasar-1-2-358b.json、content/models/nous-research/hermes-3-llama-3-1-70b.json、content/models/nous-research/hermes-4-405b.json、content/models/nous-research/hermes-4-70b.json、content/models/nvidia/llama-2-70b-steerlm-chat.json、content/models/nvidia/nemotron-4-340b-instruct.json、content/models/nvidia/nvidia-nemotron-3-5-bolt-74b-a9b-bf16.json、content/models/nvidia/nvidia-nemotron-3-5-bolt-e4b-4gb.json、content/models/nx-ai/tirex.json、content/models/pika-labs/pika-h3-flex.json、content/models/stepfun/step-3-5-flash.json、content/models/stepfun/step-3.json、content/models/stepfun/step3-vl-10b.json、content/models/supertone/supertonic-3.json、content/models/tencent/hy4-1-flash.json、content/models/tii/falcon-180b-chat.json、content/models/xai/grok-2-1212.json、content/models/xai/grok-4-3.json、content/models/xai/grok-imagine-image.json、content/models/xiaomi/mimo-v2-flash.json。

## 2027-01-01 · 第三阶段 · 补录 Hermes 3 与 4 两份论文成绩

- 对照表 5 及表 3、4 录入 242 个成绩值，推理模式和采样数分开，保留对照角色。
- 文件：content/reports/nous-research/nous-hermes-3-technical-report.json、content/reports/nous-research/nous-hermes-4-technical-report.json。

## 2027-01-01 · 第三阶段 · 补录九个社区模型的 17 份原榜记录

- 按原始运行和精度分开收录 1813 个成绩值，保留标准误，避免不同精度混排。
- 文件：content/reports/hugging-face/open-llm-v1-dolphin-2-2-1-mistral-7b-20240104.json、content/reports/hugging-face/open-llm-v1-hermes-2-pro-mistral-7b-20240314-001656.json、content/reports/hugging-face/open-llm-v1-hermes-2-pro-mistral-7b-20240314-072913.json、content/reports/hugging-face/open-llm-v1-nous-hermes-2-mixtral-8x7b-dpo-20240116.json、content/reports/hugging-face/open-llm-v1-nous-hermes-2-mixtral-8x7b-dpo-20240122.json、content/reports/hugging-face/open-llm-v1-openchat-3-5-0106-20240110.json、content/reports/hugging-face/open-llm-v1-openchat-3-5-1210-20231218.json、content/reports/hugging-face/open-llm-v1-openchat-3-5-20231118-161503.json、content/reports/hugging-face/open-llm-v1-openchat-3-5-20231118-162229.json、content/reports/hugging-face/open-llm-v1-openchat-3-5-20231119.json、content/reports/hugging-face/open-llm-v1-tulu-2-dpo-70b-20240202.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-alpha-20231010.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-alpha-20231024.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-beta-20231118-220956.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-beta-20231118-222230.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-beta-20231204.json、content/reports/hugging-face/open-llm-v1-zephyr-7b-beta-20231219.json。

## 2027-01-01 · 第三阶段 · 核实多家厂商模型公开记录（28 项）

- 关联对应型号的公告、模型卡或权重记录，优先采用正文明确日期，修复模型详情和目录的日期缺口。
- 文件：content/models/ai21-labs/ai21-jamba-large-1-6.json、content/models/ai21-labs/ai21-jamba-mini-1-6.json、content/models/black-forest-labs/flux-2-dev.json、content/models/bytedance/seed-oss-36b-instruct.json、content/models/cohere/aya-23-8b.json、content/models/cohere/c4ai-command-r-08-2024.json、content/models/cohere/c4ai-command-r-plus-08-2024.json、content/models/cohere/cohere-transcribe-03-2026.json、content/models/microsoft/phi-3-medium-4k-instruct.json、content/models/microsoft/phi-3-small-8k-instruct.json、content/models/mistral/devstral-small-2505.json、content/models/mistral/devstral-small-2507.json、content/models/mistral/ministral-3-14b-instruct-2512.json、content/models/mistral/ministral-3-3b-instruct-2512.json、content/models/mistral/ministral-3-8b-instruct-2512.json、content/models/mistral/mistral-7b-instruct-v0-1.json、content/models/mistral/mistral-large-instruct-2411.json、content/models/mistral/mistral-nemo-instruct-2407.json、content/models/mistral/mistral-small-24b-instruct-2501.json、content/models/mistral/mistral-small-3-1.json、content/models/mistral/mixtral-8x22b-instruct-v0-1.json、content/models/mistral/mixtral-8x7b-instruct-v0-1.json、content/models/mistral/pixtral-large-instruct-2411.json、content/models/mistral/voxtral-mini-3b-2507.json、content/models/mistral/voxtral-small-24b-2507.json、content/models/nvidia/nvidia-nemotron-3-nano-4b-bf16.json、content/models/nvidia/nvidia-nemotron-nano-9b-v2.json、content/models/snowflake/snowflake-arctic-instruct.json。

## 2027-01-01 · 第三阶段 · 核实IBM模型公开记录（19 项）

- 关联对应型号的公告、模型卡或权重记录，优先采用正文明确日期，修复模型详情和目录的日期缺口。
- 文件：content/models/ibm/granite-3-0-2b-instruct.json、content/models/ibm/granite-3-0-8b-instruct.json、content/models/ibm/granite-3-1-2b-instruct.json、content/models/ibm/granite-3-1-8b-instruct.json、content/models/ibm/granite-3-3-8b-instruct.json、content/models/ibm/granite-4-0-1b.json、content/models/ibm/granite-4-0-350m.json、content/models/ibm/granite-4-0-h-1b.json、content/models/ibm/granite-4-0-h-350m.json、content/models/ibm/granite-4-0-h-small.json、content/models/ibm/granite-4-0-micro.json、content/models/ibm/granite-4-1-30b.json、content/models/ibm/granite-4-1-3b.json、content/models/ibm/granite-4-1-8b.json、content/models/ibm/granite-4-2-30b.json、content/models/ibm/granite-4-2-3b.json、content/models/ibm/granite-4-2-8b.json、content/models/ibm/ibm-granite-speech-5-0-2b.json、content/models/ibm/ibm-granite-speech-5-0-470m-turboctc-nc.json。

## 2027-01-01 · 第三阶段 · 核实Google、DeepSeek、Meta模型公开记录（36 项）

- 关联对应型号的公告、模型卡或权重记录，优先采用正文明确日期，修复模型详情和目录的日期缺口。
- 文件：content/models/deepseek/deepseek-llm-67b-chat.json、content/models/deepseek/deepseek-r1-distill-llama-70b.json、content/models/deepseek/deepseek-r1-distill-llama-8b.json、content/models/deepseek/deepseek-r1-distill-qwen-1-5b.json、content/models/deepseek/deepseek-r1-distill-qwen-14b.json、content/models/deepseek/deepseek-r1-distill-qwen-7b.json、content/models/deepseek/deepseek-v2-5-1210.json、content/models/deepseek/deepseek-v3-1-terminus.json、content/models/deepseek/deepseek-v3-2-exp.json、content/models/deepseek/deepseek-v3-2-speciale.json、content/models/google/diffusiongemma-26b-a4b-it.json、content/models/google/flan-t5-xl.json、content/models/google/flan-t5-xxl.json、content/models/google/gemma-1-1-2b-it.json、content/models/google/gemma-1-1-7b-it.json、content/models/google/gemma-2-27b-it.json、content/models/google/gemma-2-2b-it.json、content/models/google/gemma-2-9b-it.json、content/models/google/gemma-2-9b.json、content/models/google/gemma-2b-it.json、content/models/google/gemma-3-1b-it.json、content/models/google/gemma-3-270m.json、content/models/google/gemma-3-4b-it.json、content/models/google/gemma-3n-e2b-it.json、content/models/google/gemma-3n-e4b-it.json、content/models/google/gemma-4-12b-it.json、content/models/google/gemma-4-31b-it.json、content/models/google/timesfm-2-5-200m-pytorch.json、content/models/google/tipsv2-g14.json、content/models/google/tipsv2-l14.json、content/models/meta/codellama-34b-instruct-hf.json、content/models/meta/llama-3-1-70b.json、content/models/meta/mms-1b-all.json、content/models/meta/muse-glimmer-30b.json、content/models/meta/seamless-m4t-v2-large.json、content/models/meta/seamless-streaming.json。

## 2027-01-01 · 第三阶段 · 核实Qwen模型公开记录（33 项）

- 关联对应型号的公告、模型卡或权重记录，优先采用正文明确日期，修复模型详情和目录的日期缺口。
- 文件：content/models/qwen/qwen-14b-chat.json、content/models/qwen/qwen-image-2-1.json、content/models/qwen/qwen1-5-14b-chat.json、content/models/qwen/qwen1-5-32b-chat.json、content/models/qwen/qwen1-5-4b-chat.json、content/models/qwen/qwen1-5-72b-chat.json、content/models/qwen/qwen1-5-7b-chat.json、content/models/qwen/qwen2-5-32b.json、content/models/qwen/qwen2-5-coder-7b-instruct.json、content/models/qwen/qwen2-72b-instruct.json、content/models/qwen/qwen2-7b-instruct.json、content/models/qwen/qwen2-audio-7b-instruct.json、content/models/qwen/qwen3-235b-a22b-instruct-2507.json、content/models/qwen/qwen3-235b-a22b-thinking-2507.json、content/models/qwen/qwen3-4b-instruct-2507.json、content/models/qwen/qwen3-4b-thinking-2507.json、content/models/qwen/qwen3-5-122b-a10b.json、content/models/qwen/qwen3-8-flash-next.json、content/models/qwen/qwen3-asr-0-6b.json、content/models/qwen/qwen3-coder-480b-a35b-instruct.json、content/models/qwen/qwen3-coder-next.json、content/models/qwen/qwen3-next-80b-a3b-instruct.json、content/models/qwen/qwen3-next-80b-a3b-thinking.json、content/models/qwen/qwen3-tts-12hz-0-6b-customvoice.json、content/models/qwen/qwen3-tts-12hz-1-7b-customvoice.json、content/models/qwen/qwen3-vl-30b-a3b-instruct.json、content/models/qwen/qwen3-vl-30b-a3b-thinking.json、content/models/qwen/qwen3-vl-32b-instruct.json、content/models/qwen/qwen3-vl-32b-thinking.json、content/models/qwen/qwen3-vl-4b-instruct.json、content/models/qwen/qwen3-vl-4b-thinking.json、content/models/qwen/qwen3-vl-8b-thinking.json、content/models/qwen/qwq-32b.json。

## 2027-01-01 · 第三阶段 · 按厂商公告和服务版本记录补齐日期（38 项）

- 采用明确列出相应版本的公告、日志或检查点记录，保留预览与正式版区别，不以型号后缀推算。
- 文件：content/models/anthropic/claude-mythos-5-2.json、content/models/baidu/ernie-5-1.json、content/models/black-forest-labs/flux-2-pro.json、content/models/boson-ai/higgs-realtime.json、content/models/boson-ai/higgs-tts-3.json、content/models/bytedance/seedream-4-5.json、content/models/bytedance/seedream-5-0-lite.json、content/models/cartesia/cartesia-sonic-3-5.json、content/models/elevenlabs/eleven-multilingual-v2.json、content/models/elevenlabs/eleven-v3.json、content/models/google/chirp-3.json、content/models/google/gemini-3-1-flash-tts.json、content/models/google/gemini-3-8-flash-lite-tts.json、content/models/inception-labs/mercury-2-5.json、content/models/inworld/inworld-tts-2-flash.json、content/models/inworld/inworld-tts-2.json、content/models/minimax/minimax-music-3-0.json、content/models/mistral/mistral-medium-3-5.json、content/models/nvidia/nemotron-3-nano-30b-a3b.json、content/models/openai/gpt-5-1-codex-mini.json、content/models/openai/gpt-live-1-2.json、content/models/perplexity/pplx-decider-v1-2.json、content/models/perplexity/sonar-pro.json、content/models/perplexity/sonar.json、content/models/physical-intelligence/pi0-fast-droid.json、content/models/physical-intelligence/pi05-droid.json、content/models/qwen/qwen3-5-omni-plus.json、content/models/qwen/qwen3-max.json、content/models/qwen/qwen3-omni-flash-instruct.json、content/models/qwen/qwen3-omni-flash-thinking.json、content/models/somark-ai/oxr-1-0.json、content/models/upstage/solar-mini-4.json、content/models/upstage/solar-pro-2-preview.json、content/models/upstage/solar-pro-3.json、content/models/xai/grok-3.json、content/models/xai/grok-4-20-0309.json、content/models/xiaomi/mimo-v2-6-flash.json、content/models/xiaomi/mimo-v2-6-pro.json。

## 2027-01-01 · 第三阶段身份复核结论

本次仅更新 UPDATE_LOG.md。基线 913 个 ID 归并为 911 个有效档案，428 个仍缺日期。全站 1,619 份档案。原表成绩未删。两个已撤销的旧模型地址不再生成，站内报告均使用保留的 ID。更新了仓库外的 model-audit-911.html 便于检查，未新增原始附件。

- 前次 120 个网页未直接命中的 ID 中两个已归并。余 118 项里，61 项找到补充仓库候选，31 项可匹配简称，26 项另查版本、公告和报告。这里按原基线编号计数，不将合并后的 gemma-7b-it 再计入原 120。仓库及简称仅作线索，未批量绑定。Step 5 报告与 Preview 有明确对照，但动态官网未独立复现正式版日期。Sonic 3.5 四月已开放，五月稳定快照不能补为首发日。另有两款 KT Mi:dm、Astra for Law 6.3 暂无准确到日的首发依据。
- Command R+ 四月 API 别名有 Cohere 文档依据，尚不足以证明和 C4AI 研究权重完全一致。保留分档。三个 Gemini 名称对也保留原表归属。此次未改评测规则。
- InternVL3.5-2B 论文 2025-08-25，官方 GitHub 2025-08-26 引入模型。Qwen2-VL-72B-Instruct 论文 2024-09-18，官方仓库 09-19 公布指令版权重；08-29 公告为 72B API，无法单凭简称证明部署检查点相同。保留已注明先后关系的原始日期。

## 2027-01-01 · 第三阶段 · 依据腾讯具体公告校正 Hy4 Preview 发布日期

- 腾讯中文发布页明确标注 2026-08-28，替代研究目录及原 08-27 日期，按发布方页面自然日记录。只影响型号日期和证据链接，保留评测披露日期。
- 文件：content/models/tencent/tencent-hy4-preview.json。

## 2027-01-01 · 第三阶段 · 改用三份可定位具体版本的公告链接

- 将 Cohere Transcribe 2 Nano、Mistral Large 4 Preview 的更新列表和 Step 3.7 Flash 的旧路径换为原始发布页，日期与型号不变。校验通过。
- 文件：content/models/cohere/cohere-transcribe-2-nano.json、content/models/mistral/mistral-large-4-preview.json、content/models/stepfun/step-3-7-flash.json。

## 2027-01-01 · 第三阶段 · 定位 MetaCLIP 2 两个尺寸的权重发布记录

- 官方 README 在 2025-07-29 UTC 首次列出 H 与 bigG 两组实际下载地址，使用固定修订 cb836d2d9762cb42d0088a1dfbcdbfb4e3792786，非仓库创建或后续适配日。内容校验通过。
- 文件：content/models/meta/metaclip-2-h.json、content/models/meta/metaclip-2-bigg.json。

## 2027-01-01 · 第三阶段 · 核准四个具体型号的首发及开放日

- Claude 3.5 Haiku 采用 API 开放日 2024-11-04，排除 1022 后缀和预告日。FLUX.2 flex 取首发公告 2025-11-25。Sonic 3.6 取更新记录明确的 GA 日 2026-08-27。Scribe v3 取 2026-11-10 首发，排除 12 月修订日。各档案改为日期证据直链，内容校验通过。
- 文件：content/models/anthropic/claude-3-5-haiku-1022.json、content/models/black-forest-labs/flux-2-flex.json、content/models/cartesia/cartesia-sonic-3-6.json、content/models/elevenlabs/elevenlabs-scribe-v3.json。

## 2027-01-01 · 第三阶段 · 按 Google 发布公告补两款 Pro 的公开日期

- 按两份模型档案已链接的官方公告记录首次预览开放日期 2025-11-18、2026-02-19。通称不自动绑定特定 API。Gemini 3 Flash、3 Pro、3.1 Pro 三对原表名称保留，Google 变更记录注明 2026-03-09 起 3 Pro Preview 别名转向 3.1，MazeBench 又在不同框架分别使用通称和 Preview。内容校验和生成通过。
- 文件：content/models/google/gemini-3-pro.json、content/models/google/gemini-3-1-pro.json。

## 2027-01-01 · 第三阶段 · 统一 Gemma 7B 指令版的官方标识

- [Google 模型卡](https://huggingface.co/google/gemma-7b-it) 的 IT 即指令版，[INCLUDE](https://arxiv.org/html/2411.19799v1) 区分了原版和指令版，KorMedMCQA 直接用 gemma-7b-it。保留官方 ID，带入发布日和公告。5 行重绑，移除重复档案及旧入口，11 条生成值和来源双向复核通过，基础版不变。
- 文件：content/models/google/gemma-7b-instruct.json、content/models/google/gemma-7b-it.json、content/reports/angelika-romanou/paper-include-results.json、content/reports/sunjun-kweon/paper-kormedmcqa.json。

## 2027-01-01 · 第三阶段 · 合并 Command A+ 的五月版与简称档案

- [Cohere](https://docs.cohere.com/docs/command-a-plus) 明确唯一型号为 command-a-plus-05-2026。[AA](https://artificialanalysis.ai/models/command-a-plus) 与 [Plotly 专项报告](https://plotly.com/blog/cohere-command-a-plus-plotly-data-analytics-bench/) 均确认 5 月 20 日。保留总表冲突日期说明，4 行改用引用最多的 command-a-plus，显示月份，移除重复档案及旧入口。逐值核对 22 条双向索引与出处，未改原分。
- 文件：content/models/cohere/command-a-plus-05-2026.json、content/models/cohere/command-a-plus.json、content/reports/louis-fran-ois-bouchard-towards-ai/organizer-tonebench-results.json、content/reports/plotly/plotly-dataanalyticsbench-full-20261222.json、content/reports/vals-ai/vals-finance-agent-1229.json、content/reports/vals-ai/vals-medcode-1229.json、content/reports/vals-ai/vals-medscribe-1229.json。

## 2027-01-01 · 第三阶段模型身份与收录初筛

本次仓库只改 UPDATE_LOG.md。为识别别名、参数版本和专用模型，按 54f105a9 的 913 个 ID 回查 53ea9432 的全部实测引用。913 个均有实测，63 个仅关联一份实测报告，437 个未填发布日期。未删档、合并、重写分数或修改前端。工作区外提供可筛选的 model-audit-913.html，未存原图、论文或原网页。Chrome 回归 913 行、跨账号筛选 35 行、Command A+ ID 检索 2 行、390px 页面无横向溢出。

- 708 个不同发布链接。403 个模型的 Hugging Face API 仓库 ID 与入口路径一致，390 个网页可匹配规范化名称，120 个需继续核实具体版本（含直接请求返回 403 的 IFM 公告）。匹配名称不等同于核清每条分数。
- HF 上游标签显示 135 个微调，其中 35 个跨账号，9 个有量化关系。标签不能证明成绩的实际精度或是否为社区发布。[Gemma 4 QAT](https://huggingface.co/google/gemma-4-31B-it-qat-w4a16-ct) 是名称关键词可能漏掉的官方量化版。专用候选依据评测分区、模型卡任务及用途关键词初筛。按身份优先、再分领域、分版本、其余保留索引，分别 14、156、341、402 项，均为建议。
- 六组待辨别：[Command A+](https://docs.cohere.com/docs/command-a-plus) 与 05-2026、[Gemma 7B IT](https://huggingface.co/google/gemma-7b-it) 与 Instruct、[C4AI Command R+](https://huggingface.co/CohereLabs/c4ai-command-r-plus) 与 April 2024，以及 Gemini 3 Flash、3 Pro、3.1 Pro 的简称与各自 Preview。须按原表分辨权重、服务版本和日期。[Gemini 3.8 Live 发布说明](https://ai.google.dev/gemini-api/docs/changelog#09-15-2026) 分列 Extended Thinking 的模型 ID，不能仅按后缀合并。
- 两个日期倒序线索：internvl3-5-2b 与 qwen2-vl-72b-instruct 的最早已知实测披露均比模型档案日期早一天。需检查时区和提前评测，不直接改日期。

## 第二阶段 194 个模型补采复核（2027-01-01）

本次仅更新 UPDATE_LOG.md，汇总自 4432e0d8 至 8c80d1f5 的报告差异与未收录原因。逐项列一处核查入口，完整数值来源见各报告。按 modelId 计已关联的指标值，含对照、复测及新增关联，不等同独立实验次数。125 个增加，69 个持平，合计从 518 到 18,182。所有报告合计净增 42,350 个值，包含非目标对照。

第二阶段 310 个模型中 41 个仅一个实测评测，152 个无显式 self，两者重合 37 个。两类合计 156 个，仅作为继续查证的线索。核查不代表全部公开来源均已收齐。

<details><summary>逐模型对账与例外（链接为核查入口）</summary>

| 模型 | 原值数 | 现值数 | 本轮核查 |
|---|---:|---:|---|
| [aleph-2-0](<https://help.runwayml.com/hc/en-us/articles/52150503729171-Aleph-2-0-Prompting-Guide>) | 2 | 2 | Aleph 2.0 官方说明为编辑操作和示例；核对 RefVIE-Bench 论文表 4 无该版本，未将演示当测分。 |
| [bach-1-0-pro](<https://www.videorebirth.com/bach>) | 3 | 3 | 官网图生视频第 2、静音编辑第 3 均转引 Artificial Analysis，未见同版厂商自测数值。 |
| [bge-large-en-v1-5](<https://huggingface.co/BAAI/bge-large-en-v1.5>) | 2 | 2 | BRIGHT 纯模型、ToolRet 已绑定。其余 BRIGHT 搭配外部推理模型，保留组合身份；模型卡通用 MTEB 不能当 MTEB Code。 |
| [cartesia-sonic-3](<https://www.cartesia.ai/learn/cartesia-sonic>) | 2 | 2 | 官方 Sonic 3 资料未给可独立定位的本站新榜测量。Higgs 测的是 3.6，未串版。 |
| [deepgram-think-fast](<https://x.com/DeepgramAI/status/2115874448066658754>) | 3 | 3 | Think-Fast 的 CALLM 与 Fireworks 已收录。Deepgram Nova 系列为不同 ASR 模型。 |
| [dolphin-2-6-mixtral-8x7b](<https://huggingface.co/dphn/dolphin-2.6-mixtral-8x7b>) | 2 | 2 | 官方卡未见同版自测表，核查 cognitivecomputations 与 dphn 未见匹配的 Open LLM v1/v2 成绩。保留 EvalPlus 两项。 |
| [dreamina-seedance-2-5-flash](<https://x.com/BytePlusGlobal/status/2120760891344036304>) | 2 | 2 | BytePlus 公告比较与旗舰版的生成速度和价格，未列与现有评测卡一致的质量分数。 |
| [e5-omni-3b](<https://huggingface.co/Haon-Chen/e5-omni-3B/commit/d2765489f361965142c069c2dc18291220a3819a>) | 3 | 3 | 已录 MVEB 表 3 与 MMEB-V3 表 2。模型卡另列 MMEB-V2、AudioCaps，不套入新版。动态 MVEB 暂无固定快照证据。 |
| [e5-omni-7b](<https://huggingface.co/Haon-Chen/e5-omni-7B/commit/da8327c32a626b1afc12fc283fc854fc22d21ce5>) | 3 | 3 | 已录 MVEB 表 3 与 MMEB-V3 表 2。模型卡另列 MMEB-V2、AudioCaps，不套入新版。动态 MVEB 暂无固定快照证据。 |
| [eleven-turbo-v2-5](<https://elevenlabs.io/blog/introducing-turbo-v25>) | 2 | 2 | Turbo v2.5 发布页说明支持语言与延迟，未找到对应站内任务的原始新分数。 |
| [eleven-v3-conversational](<https://elevenlabs.io/blog/introducing-expressive-mode>) | 2 | 2 | 官方 Expressive Mode 指向 Conversational。Fireworks 的 ElevenLabs v3 仅标普通版，已归普通版档案。 |
| [fibo-2-0-dev](<https://huggingface.co/briaai/Fibo-2.0-dev>) | 2 | 2 | 公开模型卡以 10 月 20 日 AA 生成和编辑榜排名及示例为主，不按厂商自测录入。 |
| [flux-2-dev-turbo](<https://huggingface.co/fal/FLUX.2-dev-Turbo>) | 2 | 2 | 模型卡提供示例和推理说明，未核得对应 Turbo 版 GenEval 或 DPG-Bench 原表。 |
| [flux-2-flash](<https://fal.ai/models/fal-ai/flux-2/flash>) | 2 | 2 | 产品页无对应卡原表。不能套用 FLUX.2-dev 或 Turbo。 |
| [flux-3-image](<https://docs.bfl.ml/release-notes>) | 2 | 2 | 发布说明未核实该型号的对应定量原表；不沿用 FLUX.2 或 Erase 指标。 |
| [flux-3-image-klein](<https://bfl.ai/blog/flux-3-image-klein>) | 2 | 2 | 发布说明未核实该型号的对应定量原表；不沿用 FLUX.2 或 Erase 指标。 |
| [gemini-2-5-flash-image](<https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/>) | 2 | 2 | 官方发布或型号文档未核得同版自测原表。HiDream 的 Nano Banana 2.0 转引指向通用页，未绑定 API 版本。 |
| [glm-legal](<https://z.ai/blog/glm-legal>) | 2 | 2 | 发布页未能完整复核，保留原有 Harvey LAB 和 Vals AI 记录。 |
| [gpt-1](<https://openai.com/index/language-unsupervised/>) | 2 | 2 | 原始 OpenAI 发布的 GLUE、RACE 与本站已有 WikiText-103 是不同任务，未借用其他 GPT 版本。 |
| [grok-imagine-video-1-5-lite](<https://docs.x.ai/developers/models/grok-imagine-video-1.5-lite>) | 2 | 2 | Lite 单列发售与多分辨率价格，无独立实测表，不沿用 1.5 标准版数据。 |
| [hy4-fp8](<https://huggingface.co/tencent/Hy4-FP8>) | 2 | 2 | 官方模型卡同时介绍多个版本，Hy4 通用附表未证明是 FP8 实测。 |
| [hydra-1-flash](<https://www.perplexity.ai/en-GB/hub/blog/hydra-multi-agent-rl-for-research>) | 2 | 2 | 发布页提到法律和金融评测，保留已有榜单结果，不根据趋势图估读新分。 |
| [ideogram-4-6](<https://ideogram.ai/features/about/>) | 2 | 2 | 官方测试入口指向 SVG Vectorizer，不等同该生图模型的 GenEval 或 DPG。 |
| [kling-4-0](<https://kuaishou.gcs-web.com/node/11766/pdf>) | 2 | 2 | 快手原文给出 30 秒、15 份素材和 10 个关键帧上限，均为产品能力，未列对齐现有卡的评测。 |
| [lerobot-diffusion-pusht](<https://huggingface.co/lerobot/diffusion_pusht/blob/a25d928d3dec2281a40103fd92e55c00258c4dbc/README.md>) | 2 | 2 | 核对 PushT 汇总指标，单回合记录不当作新榜单。 |
| [ltx-2-3-fast](<https://docs.ltx.io/changelog/2026/3/5>) | 2 | 2 | Fast 为独立服务档位；官方变更记录说明音视频及帧率改进，未给该档位的独立测量。 |
| [ltx-2-3-pro](<https://help.ltx.io/hc/en-us/articles/37060855160210-What-is-the-difference-between-LTX-2-3-Fast-and-LTX-2-3-Pro>) | 2 | 2 | 官方区分 Pro 和 Fast；开源 LTX-2.3 模型说明未提供 Pro 可核对的原表得分。 |
| [ltx-2-5-fast](<https://docs.ltx.io/changelog/2026/8/11>) | 2 | 2 | 文档将 Fast 列为最高 4K 的服务档位；未见匹配现有评测卡片的该档位分数。 |
| [ltx-2-5-pro](<https://docs.ltx.io/models/ltx-2-5>) | 2 | 2 | 文档将 Pro 限定于 720p/1080p，未见同档位原始评测，未套用开源权重分数。 |
| [luma-uni-1](<https://lumalabs.ai/uni-1/tech-specs>) | 2 | 2 | 官方技术页列 RISEBench 和 ODinW-13，暂无对应卡。 |
| [luma-uni-1-max](<https://lumalabs.ai/legal/training-content-summary-uni>) | 2 | 2 | Max 训练内容页无对应自测；普通 Uni-1 的结果不映射给 Max。 |
| [magi-2](<https://sand.ai/blog/magi-2>) | 2 | 2 | 厂商列出的 1150.3 和 Preview 的 998.5 是 AA v2.1 四赛道平均 Elo，不能代填任一赛道，也不重复计为厂商测量。 |
| [mai-image-2-5-flash](<https://microsoft.ai/news/introducing-mai-image-2-5/>) | 2 | 2 | 发布页直连受限。公开厂商检索结果以 AA 和 Arena 排名为主，未核实该型号可对应的自测原表。 |
| [mai-image-2-5-pro](<https://microsoft.ai/news/introducing-mai-image-2-5-pro-and-mai-voice-2-flash/>) | 2 | 2 | 发布页直连受限。公开厂商检索结果以 AA 和 Arena 排名为主，未核实该型号可对应的自测原表。 |
| [mai-image-2-6-flash](<https://microsoft.ai/news/pushing-the-quality-cost-frontier-with-mai-image-2-6/>) | 2 | 2 | 发布页直连受限。公开厂商检索结果以 AA 和 Arena 排名为主，未核实该型号可对应的自测原表。 |
| [mai-image-2-7-flash](<https://microsoft.ai/news/introducing-mai-image-2-7/>) | 2 | 2 | 发布页直连受限。公开厂商检索结果以 AA 和 Arena 排名为主，未核实该型号可对应的自测原表。 |
| [minimax-speech-2-8-hd](<https://www.minimax.io/news/minimax-speech-28>) | 3 | 3 | 未找到 HD 版适用本站的新自测结果。阶跃中文真人感竞技场为单独测试，与 AA 评价不通用。 |
| [minimax-speech-2-8-turbo](<https://www.minimax.io/news/minimax-speech-28>) | 2 | 2 | 官方同页发布 HD 与 Turbo，未把其他报告的 HD 成绩归入 Turbo。 |
| [moss-tts-2-0-pro-preview](<https://www.moss.cn/blog/moss-tts-2-0-pro-preview-speech-generation-capabilities>) | 3 | 3 | 模型发布页所列 Elo 未定位至本站对应声线赛道。AA 与 Cekura 已有记录。 |
| [o1-pro](<https://developers.openai.com/api/docs/models/o1-pro>) | 2 | 2 | 核对 API 版本，未将早期 ChatGPT Pro Mode 的成绩直接归入 API 快照。 |
| [omni-embed-nemotron-3b](<https://huggingface.co/nvidia/omni-embed-nemotron-3b>) | 3 | 3 | 已录 MVEB 表 3 与 MMEB-V3 表 2。模型卡另列 ViDoRe V1 等，不套入新版。动态 MVEB 暂无固定快照证据。 |
| [openvoice-v2](<https://github.com/myshell-ai/OpenVoice>) | 2 | 2 | 核对 OpenVoice V2 权重和作者仓库，未确认对应本站的额外自测分数，不沿用初代论文结果。 |
| [p-image-edit](<https://docs.api.pruna.ai/guides/models/p-image-edit>) | 3 | 3 | 官方指南说明编辑输入和使用方法，未见对应量化自测。 |
| [p-video-2-pro](<https://www.pruna.ai/p-video-2-pro>) | 2 | 2 | 官方性能图指向 P-Bench，现有卡未覆盖。未将各速度模式的耗时或底模 MiniMax H3 分数代填。 |
| [pixverse-v7](<https://pixverse.ai/en/blog/inside-pixverse-v7-architecture-ai-video-generation>) | 2 | 2 | 技术页自建 V-Pitfalls 为 300 例、15 类，与 Physics-IQ Verified 不同。偏好名次转引 AA。 |
| [pym-studio-gpt-1-project-gutenberg](<https://huggingface.co/kmehrad/gpt1-project-gutenberg/blob/c7bb989cb48518c6cb13a1de3a32b14aa8b5d4d8/evaluation_results.json>) | 2 | 2 | 核对作者公布的 WikiText-103，既有结果不重复计数。 |
| [qwen-audio-3-0-tts-plus](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 官方发布记录确认版本。阶跃中文真人感榜为其他协议，未计入 AA 声线榜。 |
| [qwen-audio-3-1-realtime-flash](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 3 | 3 | AA 语音榜已收录。Fireworks 的 Qwen Audio Realtime 未标 3.1 Flash，不能直接绑定。 |
| [qwen-audio-3-1-tts-plus](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 3 | 3 | 核对官方发布记录与现有 AA、发音鲁棒性榜，未找到另一个可核实的本站成绩表。 |
| [qwen-image-2-0-2026-03-03](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen-image-2-0-pro-2026-04-22](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen-image-2-1-pro](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen-image-2-1-turbo](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen-image-3-0](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 2 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen2-5-14b-instruct-awq](<https://huggingface.co/Qwen/Qwen2.5-14B-Instruct-AWQ>) | 3 | 3 | AWQ 卡未明确列出额外同版成绩，不沿用未量化模型的成绩。 |
| [qwen3-vl-plus-2025-09-23](<https://arxiv.org/html/2603.16289v2#S4.T2>) | 2 | 2 | VisBrowse 原文只标 Qwen3-VL-Plus，无 09-23 版本证据，保留原文标签。 |
| [sonar-reasoning](<https://x.com/perplexity_ai/status/1884409454675759211>) | 2 | 2 | 保留原版成绩，未借用 Reasoning Pro 等后续型号。 |
| [sov-omni-1-mini](<https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini>) | 3 | 3 | 模型卡 Big Bench Audio 97% 与 AA 一致。Sierra 的 72.9% 未找到 SOV 具名提交，Launa v1 缺少同版证据，未绑定。 |
| [speechless-starcoder2-15b](<https://huggingface.co/uukuguy/speechless-starcoder2-15b>) | 2 | 2 | 作者模型卡元数据署名为底模 starcoder2-15b，不能沿用其 HumanEval 46.3 等分数。未见同版独立档案，保留 EvalPlus 两项。 |
| [speechless-starcoder2-7b](<https://huggingface.co/uukuguy/speechless-starcoder2-7b>) | 2 | 2 | 作者仓库公告只列发布链接。模型卡 0.0 为模板占位，未见实测依据，保留 EvalPlus 两项。 |
| [speecht5-tts](<https://huggingface.co/microsoft/speecht5_tts>) | 3 | 3 | Open TTS 已录。MAEB 使用组合编码器，Qwen2-Audio 对照为 ASR。两者均不能绑定 TTS 专用权重。 |
| [swe-llama-13b](<https://arxiv.org/html/2310.06770v1#S5.T5.4>) | 16 | 16 | 核对 SWE-bench 论文按仓库、年份和检索条件的成绩，不外推到 Verified。 |
| [swe-llama-7b](<https://arxiv.org/html/2310.06770v1#S5.T5.4>) | 16 | 16 | 核对 SWE-bench 论文按仓库、年份和检索条件的成绩，不外推到 Verified。 |
| [vapi-sapien](<https://vapi.ai/blog/introducing-vapi-sapien>) | 3 | 3 | 官方展示的内部通话测试与 CALLM 口径不同，保留已有 Bluejay 与 Fireworks 记录。 |
| [veo-3-1-lite](<https://blog.google/innovation-and-ai/technology/ai/veo-3-1-lite/>) | 2 | 2 | 官方说明 Lite 相对 Fast 的价格与速度，未列本版可对齐的质量测评结果。 |
| [voxtral-mini-transcribe-3-1](<https://docs.mistral.ai/models/model-cards/voxtral-mini-transcribe-3-1>) | 3 | 3 | 官方 3.1 型号已核对。保留 AA、Fireworks 既有结果，不混入 2602 或 Realtime 3。 |
| [voxtral-small-transcribe-3-1](<https://docs.mistral.ai/models/model-cards/voxtral-small-transcribe-3-1>) | 3 | 3 | 官方确认 3.1 版本。未把旧版 Voxtral Small 2507 当作同版，AA 和 Fireworks 已有成绩。 |
| [xtts-v2](<https://huggingface.co/coqui/XTTS-v2>) | 2 | 2 | 核对 Coqui XTTS-v2 原始发布及模型卡，未找到可绑定的新测量。未把 XTTS 初版或未标版本结果归入。 |
| [zyte-1b](<https://huggingface.co/venkycs/Zyte-1B>) | 2 | 2 | 官方卡未披露可定位实测；归档中的 zyte-v1-1.1B 与 Zyte-1B 标识不同。保留 EvalPlus 两项。 |
| [abot-ocr](<https://arxiv.org/html/2605.27978v1>) | 5 | 15 | 补表 2、3 全表与表 5 消融。表 4 为内部十语种数据，不套用公开榜。 |
| [all-minilm-l12-v2](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 9 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [all-minilm-l6-v2](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 3 | 10 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [all-mpnet-base-v2](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 9 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [artigenz-coder-ds-6-7b](<https://huggingface.co/spaces/bigcode/bigcode-models-leaderboard/blob/5ff4bccf918c944c2cb1b477486152403e8a1786/community_results/Artigenz_Artigenz-Coder-DS-6.7B_nikita1503/metrics_Artigenz-Coder-DS-6.7B/metrics_humaneval_Artigenz-Coder-DS-6.7B.json>) | 2 | 4 | 作者 Nikita Agarwal 向 BigCode #66 提交官方模型的 50 样本 HumanEval，补 pass@1、pass@10。 |
| [assemblyai-tts-1](<https://www.assemblyai.com/blog/text-to-speech-api>) | 3 | 6 | 发布页词级准确率混合多个测试集，不可折算为单独 Seed-TTS 的 WER。保留 AA 与 Fireworks 既有记录。 |
| [ast-finetuned-audioset-10-10-0-4593](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。AudioSet 和 MAEB 测量分开。 |
| [astra-for-law-6-2](<https://artificialanalysis.ai/evaluations/harvey-lab-aa>) | 2 | 5 | 补充同配置的幻觉次数、评分项通过率等，不把发布页的转述重算一次。 |
| [aya-23-35b](<https://arxiv.org/html/2405.15032v1#S5.T7>) | 3 | 5 | 补 FLORES-200 双向 spBLEU。原文语言数冲突已注。Okapi 翻译版 MMLU 与 OpenAI MMMLU 不同。 |
| [cambrian-1-8b](<https://arxiv.org/html/2406.16860v2#S6.T9>) | 10 | 18 | 核对 8B 的图表 9、24。新增同表参数规模，13B 判分差异已注明；未将其他模型转引视作独立实验。 |
| [chronos-t5-base](<https://arxiv.org/html/2410.10393v2#A6.T19>) | 2 | 1430 | GIFT 表 15–22 补分组、97 配置和排名；另核官方配置对应 T5 base，补榜单原始误差。初版 Chronos 评测非该榜。 |
| [chronos-t5-large](<https://arxiv.org/html/2410.10393v2#A6.T19>) | 2 | 1430 | GIFT 表 15–22 补分组、97 配置和排名；另核官方配置对应 T5 large，补榜单原始误差。初版 Chronos 评测非该榜。 |
| [chronos-t5-small](<https://arxiv.org/html/2410.10393v2#A6.T19>) | 2 | 1430 | GIFT 表 15–22 补分组、97 配置和排名；另核官方配置对应 T5 small，补榜单原始误差。初版 Chronos 评测非该榜。 |
| [clap-htsat-fused](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [clap-htsat-unfused](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [cnn14-esc50](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [cosmos3-super-text2image](<https://huggingface.co/nvidia/Cosmos3-Super-Text2Image>) | 2 | 9 | 模型卡原图列 UniGenBench、CVTG、AesV2、HPSv3，现无对应卡；技术报告未找到 GenEval 或 DPG-Bench 分数。AA 截图不作自测。 |
| [d1-2](<https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index>) | 3 | 20 | 核对 AA 原榜对应型号及决策指数，补充该版本分项，未将其他套件的均值混入。 |
| [d1-2-ultra](<https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index>) | 3 | 20 | 核对 AA 原榜对应型号及决策指数，补充该版本分项，未将其他套件的均值混入。 |
| [d1-3-ultra](<https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index>) | 3 | 20 | 核对 AA 原榜对应型号及决策指数，补充该版本分项，未将其他套件的均值混入。 |
| [deepseek-ocr](<https://arxiv.org/html/2510.18234v1>) | 16 | 162 | 补论文表 3、4 的编辑距离及文档类型，另核 Real5 独立榜单。 |
| [dolphin-1-5](<https://github.com/bytedance/Dolphin/blob/0342964bf24ae4616634c06988857116235fe38b/README.md>) | 4 | 48 | 按 README 三次不同成绩分别存档；另补主办方 Real5 分项。 |
| [dolphin-v2](<https://github.com/bytedance/Dolphin/blob/0342964bf24ae4616634c06988857116235fe38b/README.md>) | 7 | 25 | 按 README 三次不同成绩分别存档；另补主办方 Real5 分项。 |
| [dreamina-seedance-2-6](<https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-release-announcement>) | 3 | 6 | 官方公告描述高速动作和视觉改进，ModelArk 列版本及用途，未见原始评测数据。 |
| [eleven-flash-v2-5](<https://elevenlabs.io/blog/meet-flash>) | 2 | 5 | Fireworks 的 ElevenLabs Flash v2.5 已绑定。发布页盲测仅描述优势，未给可直接归入站内榜的完整成绩。 |
| [eleven-v4](<https://elevenlabs.io/blog/eleven-v4>) | 3 | 6 | 核对官方 v4 与 Turbo 同日发布，Fireworks 绑定 v4 原行。官方偏好盲测与 AA 排名未重复收作自测。 |
| [eleven-v4-turbo](<https://elevenlabs.io/blog/eleven-v4>) | 3 | 6 | 单独绑定 Fireworks v4 Turbo。发布页约 150 毫秒为独立延迟测试，不当作其他榜单的延迟。 |
| [fish-audio-s2-1-pro](<https://github.com/boson-ai/Higgs-Multilingual-Eval/blob/bf3e439a440e1db69e4349e3d0e02efccfdcfac8/README.md#leaderboard>) | 3 | 8 | 补 Higgs 主办方两层 WER/CER。AA 另列 Oct 2026 版本，未直接归为同版。 |
| [fish-realtime-1-mini](<https://github.com/fishaudio/fish-realtime/blob/baef675612b1b7ae8f8b0b42d62b7873530dfa46/evals/audio_understanding/RESULTS.md>) | 3 | 18 | 官方音频理解结果按自测、复测、对照及转引区分，保留置信区间。Fireworks 另绑定 2 个语音榜任务。 |
| [freeze-omni](<https://arxiv.org/html/2503.04721v3#S3.T3.4>) | 2 | 11 | 完整核对 Full-Duplex-Bench 表 III，补 9 个分场景值。不同条件 TOR 分开保留。 |
| [gemini-3-1-flash-image](<https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/>) | 2 | 15 | 官方发布或型号文档未核得同版自测原表。HiDream 的 Nano Banana 2.0 转引指向通用页，未绑定 API 版本。 |
| [gemini-3-1-flash-lite-image](<https://docs.cloud.google.com/gemini/platform/models/gemini/3-1-flash-lite-image?hl=en>) | 2 | 12 | 官方发布或型号文档未核得同版自测原表。HiDream 的 Nano Banana 2.0 转引指向通用页，未绑定 API 版本。 |
| [gemini-3-pro-image](<https://blog.google/technology/ai/nano-banana-pro/>) | 2 | 15 | 官方发布或型号文档未核得同版自测原表。HiDream 的 Nano Banana 2.0 转引指向通用页，未绑定 API 版本。 |
| [gemini-decision-1](<https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index>) | 3 | 24 | 核对 AA 原榜对应型号及决策指数，补充该版本分项，未将其他套件的均值混入。另核对公开决策评测分项。 |
| [gemini-omni-flash-1-2](<https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/>) | 3 | 6 | 发布页展示 15 秒视频、连续编辑、分辨率和生成成本，未列匹配现有卡片的量化得分。 |
| [glm-4-1v-9b-thinking](<https://arxiv.org/html/2507.01006v1#S6.T2>) | 2 | 51 | 补表 2 的 15 个指标和条件，星号复测逐格分开。 |
| [granite-timeseries-flowstate-r1](<https://arxiv.org/html/2509.26468v5#A2.T12>) | 2 | 21 | 表 12 精确指定 Granite r1，补表 13–16、18–19 适用分项。研究版与 Granite 版分开。GIFT 新榜标明 r1.1，未合并。 |
| [grok-imagine-video-1-5](<https://docs.x.ai/developers/models/grok-imagine-video-1.5>) | 3 | 4 | 官方说明图生视频的真实感、物理与速度改进，未披露对应 Physics-IQ Verified 或原版 VBench 的结果。 |
| [hermes-2-theta-llama-3-70b](<https://huggingface.co/NousResearch/Hermes-2-Theta-Llama-3-70B/blob/1b6f031ec50639dfb1952e8f70ffe35227885ea3/README.md>) | 2 | 29 | 依据官方模型卡的原始表格和对照图补分，区分 acc、acc_norm 及标准误，未将 8B 榜单套给 70B。 |
| [hidream-o1-image](<https://arxiv.org/html/2605.11061v1>) | 2 | 23 | 核对模型卡与论文，表 1/2 的 37 行共 239 值入库，8B 与 Pro 分列；HPSv3、CVTG 等暂无对应卡。 |
| [higgs-tts-3-1](<https://github.com/boson-ai/Higgs-Multilingual-Eval/blob/bf3e439a440e1db69e4349e3d0e02efccfdcfac8/README.md#leaderboard>) | 2 | 7 | 补官方 110 语言榜两层分项并绑定 Fireworks 的 Boson Higgs TTS 3.1，未重复收录官网转载。 |
| [indra-ocr](<https://www.datalab.to/blog/indra-ocr>) | 2 | 20 | 首发三种配置与后续主办方榜单分开；未把缺页和无总分当作零分。 |
| [internvl2-40b](<https://internvl.github.io/blog/2024-07-02-InternVL-2.0/>) | 2 | 8 | 收录官方发布页图像主表。MMMU 左值为本家自测，右值 OpenCompass 仅作对照。 |
| [internvl2-llama3-76b](<https://internvl.github.io/blog/2024-07-02-InternVL-2.0/>) | 2 | 32 | 收录官方发布页图像主表。MMMU 左值为本家自测，右值 OpenCompass 仅作对照。 |
| [internvl3-5-241b-a28b](<https://arxiv.org/html/2508.18265v1>) | 3 | 51 | 补表 2–7、9 可确认指标。区分并行思考与普通推理、星号复测、外部引述。 |
| [jev-1-14-0](<https://typesafe.ai/blog/jev-1-14>) | 2 | 3 | 发布说明中的能力改进缺少可匹配的同版公开数值，保留外部实测。另从 WorldLeague 补录物理任务成功率。 |
| [jina-embeddings-v4](<https://arxiv.org/html/2506.18902v3#A1.T13>) | 2 | 9 | 补 LongEmbed 全 6 项及均分，区分 nDCG@10 与 Acc@1。COIR 十项不同于本站 12 项，旧版 ViDoRe 不套 V3。 |
| [kairos-50m](<https://arxiv.org/html/2509.25826v1#S4.T1>) | 2 | 1401 | v1 表 1 明列 50M，已录自测及对照。v4 的 53M 不回填。补 GIFT 官方原始误差与 TIME 分项。 |
| [krea-2-large](<https://www.krea.ai/blog/krea-2-technical-report>) | 2 | 10 | 技术报告覆盖 HPSv3、训练评估及 AA 排名，未核得此尺寸的 GenEval 或 DPG 原表。 |
| [krea-2-medium](<https://www.krea.ai/blog/krea-2-technical-report>) | 2 | 10 | 技术报告覆盖 HPSv3、训练评估及 AA 排名，未核得此尺寸的 GenEval 或 DPG 原表。 |
| [labse](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 9 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [larger-clap-general](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [larger-clap-music-and-speech](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [lightning-v3-1-pro-oct-2026](<https://docs.smallest.ai/changelog/lightning-v-3-1/2026/10/29>) | 2 | 3 | 官方指向 10 月 Pro 版本。Fireworks 的 Lightning v3.1 未注明 Pro 或月份，保留原名。 |
| [magicoder-s-cl-7b](<https://github.com/evalplus/evalplus.github.io/blob/a7ea2e163081c59c744b6f0ec47a98fc99a6e334/mbpp.csv#L25-L26>) | 2 | 123 | 论文表 1 转引 EvalPlus，旧 MBPP 68.4 与新版 70.6 模式标记不同，补旧版及 DS 同表 75.4。另补 Open LLM v1 五项。 |
| [mai-transcribe-1-5](<https://microsoft.ai/pdf/MAI-Transcribe-1.5-Model-Card.PDF#page=2>) | 3 | 4 | 原始模型卡第 2 页补 43 语言平均 WER 4.86%，另记录 3 个对照。不同于 AA WER。 |
| [minicpm-o-4-5](<https://huggingface.co/openbmb/MiniCPM-o-4_5/blob/9590e86230dce13592b29c40670f723d97ed9b36/README.md>) | 2 | 47 | 按发布当日固定版补视觉、视频、文本、语音及 TTS 测量，CER 与 WER 分开。 |
| [minicpm-v-2-6](<https://github.com/OpenBMB/MiniCPM-o/blob/b1a15299e64128abdeb578d7fd6e559981268c97/README.md>) | 5 | 49 | 官方 2024-08-06 GitHub README 固定版本有完整 HTML 表，核实单图、多图、视频共 8 个自测值和对应对照，星号 CoT 保留原条件。 |
| [minicpm-v-4-5](<https://arxiv.org/html/2509.18154v1#S3.T1>) | 4 | 26 | 补表 1 十项。思考三次均分和复测单列，TextVQA 未标 val/test。 |
| [mistralhermes-codepro-7b-v1](<https://huggingface.co/datasets/open-llm-leaderboard-old/results/blob/c5f53b57fd8fea82d78518fa9c2f3962ab977fa7/beowolx/MistralHermes-CodePro-7B-v1/results_2024-01-13T23-16-31.615360.json>) | 2 | 122 | 模型卡未列自测。核对 Open LLM v1 的模型 SHA，补 5 个任务含 MMLU 分科及标准误。 |
| [mms-1b-l1107](<https://arxiv.org/pdf/2305.13516v1#page=38>) | 2 | 260 | MAEB 表 2 分组与附录勾选任务共新增 146 项。另补 FLEURS-54 适配器版 112 项，未绑定 Dense 或 1162 语言版。 |
| [moirai-1-1-r-large](<https://arxiv.org/html/2410.10393v2#A6.T23>) | 2 | 34 | 附录 F 明示主表为重训版，改用原表标签。1.1-R 仅关联表 23 的 Moi Leak. L 17 项。榜单 Moirai_small 的链接反指 Large，不套用。 |
| [moirai-1-1-r-small](<https://arxiv.org/html/2410.10393v2#A6.T23>) | 2 | 34 | 附录 F 明示主表为重训版，改用原表标签。1.1-R 仅关联表 23 的 Moi Leak. S 17 项。榜单 Moirai_small 的链接反指 Large，不套用。 |
| [moirai-2-0-r-small](<https://arxiv.org/html/2511.11698v1#S5.T1>) | 3 | 1091 | 表 1 补 11.4M Small 的归一化 MASE/CRPS，消融独立。补 GIFT 原始误差、GIFT-CTX 与 fev 分项，TIME 明列 Base 不关联。 |
| [msclap-2022](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [msclap-2023](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [multilingual-e5-base](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 9 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [multilingual-e5-large](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 16 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。另收 Jina A13 表 LongEmbed 7 个对照值，未证独立复测。 |
| [multilingual-e5-large-instruct](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 16 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。另收 Jina A13 表 LongEmbed 7 个对照值，未证独立复测。 |
| [multilingual-e5-small](<https://arxiv.org/html/2502.13595v4#A8.T19>) | 2 | 9 | 核对 MMTEB 表 19 总均分、Borda 与名次，补全部 7 个编程语言分项。该表属于主办方评测。 |
| [muq-mulan-large](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。模型卡特别注明权重训练数据差异，不套用其他版本论文成绩。 |
| [nano-banana-3](<https://ai.google.dev/gemini-api/docs/changelog#12-08-2026>) | 2 | 15 | 官方发布或型号文档未核得同版自测原表。HiDream 的 Nano Banana 2.0 转引指向通用页，未绑定 API 版本。 |
| [nanonets-ocr2-3b](<https://huggingface.co/nanonets/Nanonets-OCR2-3B/blob/69605597c33f9e37629f7cdd7361ac4decbc54ab/README.md>) | 3 | 6 | 补原卡 ChartQA 的 IDP 编辑距离指标及 OmniParseBench 无总分的两项分数。未将 DocVQA 合入。 |
| [o11y-1-flash](<https://huggingface.co/grafanalabs/o11y-1-flash/blob/d18ca0de317f18aed36b2783f16bba3fb6750843/README.md>) | 2 | 24 | 补原卡 IFBench、HLE、o11y 四项指标与六类计数，Pass^3 不重复入账。 |
| [olmocr-2-7b-1025-fp8](<https://huggingface.co/allenai/olmOCR-2-7B-1025-FP8/blob/f7118f1125ea7d3ec68905e3d4a736bd853671cd/README.md>) | 2 | 11 | 核对模型卡明确写出 FP8 型号的版本，补总分、误差和 8 项分数。 |
| [openhermes-2-5-code-290k-13b](<https://huggingface.co/datasets/open-llm-leaderboard-old/results/blob/585790b7eac7cfb4c83d287b1d73df34e8ab0b95/ajibawa-2023/OpenHermes-2.5-Code-290k-13B/results_2024-03-01T14-12-53.721553.json>) | 2 | 122 | 官方卡转引榜单，改取 Open LLM v1 完整测量，补 ARC-C、HellaSwag、MMLU 57 科、WinoGrande 与 GSM8K 共 120 值。 |
| [phonon-40m-de](<https://huggingface.co/gradium/phonon-40m-de/blob/92779a83a64c81de1e1c15f522b7846b093f89da/README.md>) | 2 | 3 | 首版五语表中该版 Seed-TTS LLM WER 为 0.825%。按厂商语言分列，句子适配方式未披露，不混入原版 WER。 |
| [phonon-40m-es](<https://huggingface.co/gradium/phonon-40m-de/blob/92779a83a64c81de1e1c15f522b7846b093f89da/README.md>) | 2 | 3 | 首版五语表中该版 Seed-TTS LLM WER 为 0.848%。按厂商语言分列，句子适配方式未披露，不混入原版 WER。 |
| [phonon-40m-fr](<https://huggingface.co/gradium/phonon-40m-de/blob/92779a83a64c81de1e1c15f522b7846b093f89da/README.md>) | 2 | 3 | 首版五语表中该版 Seed-TTS LLM WER 为 1.282%。按厂商语言分列，句子适配方式未披露，不混入原版 WER。 |
| [phonon-40m-pt](<https://huggingface.co/gradium/phonon-40m-de/blob/92779a83a64c81de1e1c15f522b7846b093f89da/README.md>) | 2 | 3 | 首版五语表中该版 Seed-TTS LLM WER 为 1.08%。按厂商语言分列，句子适配方式未披露，不混入原版 WER。 |
| [points-reader](<https://huggingface.co/tencent/POINTS-Reader/blob/1e0d977f61ea4cfcf9ef33164d320f273835cab5/README.md>) | 4 | 18 | 发布卡 EN 与 ZH 分开，公式 CDM 两格未披露；保留论文版与发布版权重差别。 |
| [pplx-decider-flash-v1-2](<https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.2/blob/6d771ad7b5ecff5e93b8fc7b90d4c5ccc341954d/README.md>) | 2 | 22 | 按原报告分别补联合与逐题请求、五类分项及分差。0.3 文本公开榜与官网 0.4.1 分开。 |
| [pplx-decider-v1-3](<https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index>) | 3 | 24 | 核对 AA 原榜对应型号及决策指数，补充该版本分项，未将其他套件的均值混入。另核对公开决策评测分项。 |
| [qwen-audio-chat](<https://arxiv.org/html/2505.13032v1#S4.T2.7.1>) | 6 | 21 | MMSU 与 MMAR 合计补 15 项。原始 Qwen-Audio 语音识别表未写 Chat，不混用。 |
| [qwen-image-3-0-pro](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 3 | 10 | 阿里云版本记录未提供该型号对应分数。早期 Qwen-Image 的 GenEval 与 DPG 不跨版本。 |
| [qwen-sea-lion-v4-5-27b-it](<https://leaderboard.sea-lion.ai/detailed/ID>) | 3 | 8 | 增补 5 个语言的归一化平衡准确率，保留置信区间。 |
| [qwen2-audio-7b](<https://arxiv.org/html/2407.10759v1#S3.T2>) | 3 | 385 | 补 MMAR 7 项。Qwen2-Audio 技术报告表 2 未区分 Base 与 Instruct，沿用原名。 |
| [recraft-v4-1-utility-pro](<https://recraft.mintlify.app/docs/recraft-models/recraft-v4-1>) | 2 | 9 | 核对文档与 V4.1 介绍，未见 Utility Pro 对应卡量化原表。 |
| [roborefer-8b-sft](<https://arxiv.org/html/2506.04308v1>) | 2 | 15 | 补表 1 与表 2。RGB-D、配置、放置及未见组合分别记录。 |
| [salmonn-13b](<https://arxiv.org/pdf/2310.13289v2#page=8>) | 6 | 31 | 作者论文明确为 13B。表 3(a) 补齐激活调优前后在 LibriSpeech、GigaSpeech 的 6 项自测，另补 MMAR 及 MMAU-Pro 19 项。 |
| [salmonn-7b](<https://arxiv.org/html/2508.13992v1#Sx3.T3.1.1>) | 3 | 30 | 补 MMSU、MMAR 与 MMAU-Pro 的 27 个值。原始 SALMONN 论文只测 13B，不套给 7B。 |
| [simba-3-0](<https://docs.speechify.ai/build/changelog/2026/5/9>) | 2 | 5 | Fireworks 的 SpeechifyAI Simba 3.0 原行已绑定，未沿用后续版本。 |
| [simba-3-2](<https://docs.speechify.ai/build/changelog/2026/7/8>) | 2 | 6 | Fireworks 的 SpeechifyAI Simba 3.2 原行已绑定，与已有 AA 和发音榜区分。 |
| [simba-3-5](<https://speechify.com/blog/speechify-simba-3-5/>) | 2 | 6 | Fireworks 的 SpeechifyAI Simba 3.5 原行已绑定，发布说明未确认其他同协议分数。 |
| [soniox-tts-real-time-v2](<https://docs.soniox.com/tts/models>) | 3 | 6 | Soniox 官方明确 tts-rt-v2 是实时语音合成，已绑定 Fireworks 的 Soniox TTS RT v2，不借用 STT。 |
| [stable-code-3b](<https://huggingface.co/spaces/bigcode/bigcode-models-leaderboard/blob/233ce7e9ff9d42a0046ce11867aa5ddb75987a59/community_results/stabilityai_stable-code-3b/metrics_stable-code-3b/metrics_humaneval_stable-code-3b.json>) | 2 | 126 | 作者 Nikhil Pinnaparaju 公开提交 BigCode #57，补 HumanEval 两个 k 值与 Open LLM v1 五项。未把 Multi-PL 的 Python 32.4 当独立 HumanEval。 |
| [stepaudio-3-tts](<https://audio.stepfun.com/>) | 2 | 3 | 官方中文真人感竞技场 Elo 与对战胜率属独立协议，未当作 AA 结果。Realtime、ASR 和 TTS 分开。 |
| [sundial-base-128m](<https://arxiv.org/html/2509.26468v5#A2.T12>) | 2 | 1415 | 表 12 直指 128M，补 fev 完整/mini、TIME 分项和 GIFT 官方逐任务值。Sundial 自家论文表 2 只写系列，三尺寸未指定。 |
| [timesfm-1-0-200m](<https://arxiv.org/html/2410.10393v2#A6.T19>) | 2 | 1430 | 附录明确 google/timesfm-1.0-200m，补 GIFT 主办方分项和 97 组原始误差，不转 PyTorch 档。 |
| [timesfm-1-0-200m-pytorch](<https://arxiv.org/html/2602.12147v4#A5.T6>) | 2 | 332 | TIME 表 3 明列 timesfm-1-0-200m-pytorch，表 4–6 补 7 个特征的有无分组和 50 项明细。GIFT 的 1.0 不带 PyTorch 后缀，不跨实现绑定。 |
| [timesfm-2-0-500m-pytorch](<https://arxiv.org/html/2602.12147v4#A5.T6>) | 2 | 332 | TIME 表 3 明列 timesfm-2-0-500m-pytorch，表 4–6 补 7 个特征的有无分组和 50 项明细。GIFT 的 500M 指向 JAX，不跨实现绑定。 |
| [tiny-aya-earth](<https://arxiv.org/html/2603.11510v1#A6.T22>) | 3 | 59 | 补 WMT24++ 全 55 个目标语言地区、均值及标准差。表 21 虽明确 chrF，但仅写 Flores，未确认 200 版本。 |
| [tiny-aya-fire](<https://arxiv.org/html/2603.11510v1#A6.T22>) | 3 | 59 | 补 WMT24++ 全 55 个目标语言地区、均值及标准差。表 21 虽明确 chrF，但仅写 Flores，未确认 200 版本。 |
| [tiny-aya-water](<https://arxiv.org/html/2603.11510v1#A6.T22>) | 3 | 64 | 补 WMT24++ 全 55 个目标语言地区、均值及标准差。表 21 虽明确 chrF，但仅写 Flores，未确认 200 版本。 |
| [tower-plus-9b](<https://arxiv.org/html/2506.17080v1>) | 2 | 81 | 补 IFEval 与 WMT24++ 三项均分范围和 23 个原表语言地区。没有自行推算第 24 列。 |
| [uzhi-ocr-luma-3-1](<https://huggingface.co/Uzhi-AI/Uzhi-OCR-Luma-3.1/blob/a6ea1b4e7edc2a6b88c6ca0c24a1b7d8062d7f22/README.md>) | 2 | 28 | 主办方 Real5 对应 3.1，厂商原报告明确 3.1.3 独立权重，另档保留自测。 |
| [veo-3-1](<https://arxiv.org/html/2602.08971v2#S4.T2>) | 2 | 22 | WorldArena 表 2 与表 3 新补 13 项，连同已有 3 项保留 16 项原分及同表模型。厂商 MovieGenBench 与 355 组 VBench I2V 人评不属于原版 VBench 文生视频。 |
| [veo-3-1-fast](<https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-capabilities-in-the-gemini-api/>) | 2 | 6 | Google 同时发布 Fast，DeepMind 评测页未单独列出可映射现有卡片的 Fast 得分。 |
| [vggish](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。AudioSet 和 MAEB 测量分开。 |
| [vicuna-33b-v1-3](<https://huggingface.co/datasets/open-llm-leaderboard-old/results/blob/3e7947bc28c47124094ce7bef023d5ba0f15c97e/lmsys/vicuna-33b-v1.3/results_2023-08-09T10:57:18.726696.json>) | 3 | 361 | Open LLM v1 补 4 批 358 值，按框架版本和精度分开，8 月 16 日同批重复分项只计一次。MT-Bench 暂无对应卡。 |
| [visiontspp](<https://arxiv.org/html/2602.12147v4#A5.T6>) | 2 | 332 | TIME 表 3 明指 Lefei/VisionTSpp，补表 4–6。自家论文图 4 为榜位，表 2 另测其他任务。GIFT 原榜 VisionTS 不等同于 ++。 |
| [voxtral-tts-3-preview](<https://github.com/boson-ai/Higgs-Multilingual-Eval/blob/bf3e439a440e1db69e4349e3d0e02efccfdcfac8/README.md#leaderboard>) | 2 | 4 | 补 Higgs 表中的 Preview 两层分项。Fireworks 未标 Preview 的 Voxtral TTS 3 保留原名。 |
| [voxtream3](<https://arxiv.org/html/2612.07804v1>) | 6 | 8 | 原论文 Seed-TTS 成绩已收录，增补 Higgs 主办方 Tier 1、Tier 2 的 WER/CER。 |
| [wan2-6-image](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 6 | 阿里云发布记录能确证版本，未见该生图型号的对应原表，不套用 Wan 视频模型。 |
| [wan2-7-image](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 12 | 阿里云发布记录能确证版本，未见该生图型号的对应原表，不套用 Wan 视频模型。 |
| [wan2-7-image-pro](<https://help.aliyun.com/zh/model-studio/newly-released-models>) | 2 | 12 | 阿里云发布记录能确证版本，未见该生图型号的对应原表，不套用 Wan 视频模型。 |
| [wav2clip](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 377 | MAEB 表 2 分组与附录勾选任务共新增 375 项。ESC50、AudioSet 或其他独立任务不套入 MAEB。 |
| [wav2vec2-lv-60-espeak-cv-ft](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。不把 CommonVoice 音素错误率作语音识别 WER。 |
| [wav2vec2-xls-r-2b](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。XLS-R 的 VoxPopuli 和 LibriSpeech 表只含 0.3B、1B，21-to-en 另列。 |
| [wavecoder-ultra-6-7b](<https://arxiv.org/html/2312.14187v4#S2.T3>) | 2 | 6 | 微软模型卡与论文 v4 的 HumanEval、MBPP 分别为 79.9/64.6 与 78.6/64.4，按原表分开录入并含对照。 |
| [whiterabbitneo-33b-v1](<https://huggingface.co/datasets/open-llm-leaderboard-old/results/blob/c9a7f2ad2be1424635600532ad6c262ed156dd70/WhiteRabbitNeo/WhiteRabbitNeo-33B-v1/results_2024-01-17T09-51-00.139544.json>) | 2 | 122 | 官方卡未给量化自测表。核对 Open LLM v1 精确版本，补五项含 MMLU 分科。 |
| [xdan-l1-chat-rl-v1](<https://huggingface.co/datasets/open-llm-leaderboard-old/results/blob/c56c2edaf3905a721311e477cd8ebc7745775b9b/xDAN-AI/xDAN-L1-Chat-RL-v1/results_2023-12-28T09-30-28.410673.json>) | 2 | 122 | 官方卡中 MT-Bench 两轮 8.875、7.825 暂无对应卡；补 Open LLM v1 五项含 57 科。 |
| [yamnet](<https://arxiv.org/html/2602.16008v1#S4.T2>) | 2 | 148 | MAEB 表 2 分组与附录勾选任务共新增 146 项。AudioSet 和 MAEB 测量分开。 |
| [yi-vl-6b](<https://arxiv.org/html/2403.04652v1#S7.T7>) | 4 | 11 | 补全表 7 全部 MMMU test 总分与六科分项，对照不计自测。 |
| [zwz-8b](<https://arxiv.org/html/2602.11858v2#S5.T7>) | 7 | 19 | 逐项核对八模型两种视图平均值，补全六维分数，补表 2 自研 4B、7B。 |

</details>

## 2027-01-01 · 第二阶段 · 补齐 opendecisions 可核实分项

- 表 3 和 20 能唯一核对的 5 个公开系统补 10 个智力与校准分项，同分不猜。校验通过，核对了评测及模型生成值。
- 文件：content/reports/jonathan-geuter-andrew-cheng-david-alvarez-melis/paper-opendecisions-results.json。

## 2027-01-01 · 第二阶段 · 补齐 worldleague 可核实分项

- 按原表补 13 个物理成功率，原排名只属于交互成绩。校验通过，核对了评测及模型生成值。
- 文件：content/reports/xinyang-zhou-qi-li-xinchao-wang/organizer-worldleague-results.json、content/benchmarks/worldleague/benchmark.json。

## 2027-01-01 · 第二阶段 · 补齐 audio-decision-bench 可核实分项

- 补全 7 个系统的公开集整组正确率，分母为 259 组；不混入非公开题。校验通过，核对了评测及模型生成值。
- 文件：content/reports/decagon-labs/organizer-audio-decision-bench-results.json、content/benchmarks/audio-decision-bench/benchmark.json。

## 2027-01-01 · 第二阶段 · 校正判分器和复测说明

- 按官方模型卡只在 O11y 两表补充裁判配置。按论文表 1 删除 GPT-4o 使用公开权重的错误说明，不改分数。内容校验与生成通过。
- 文件：content/reports/grafana/grafana-o11y-1-flash.json、content/reports/openbmb/minicpm-v-45-paper.json。

## 2027-01-01 · 第二阶段 · 补录 harvey-lab-aa-v1-1 原榜分项

- 逐配置对照原榜主分，新增 178 项补充指标。单独记录本次观测日期，不重录主分，不回填旧快照。逐项核对模型、评测两侧生成值。
- 文件：content/reports/artificial-analysis/aa-harvey-lab-aa-v1-1-details-20270101.json、content/benchmarks/harvey-lab-aa-v1-1/benchmark.json。

## 2027-01-01 · 第二阶段 · 补录 aa-decision-index-v2-1 原榜分项

- 逐配置对照原榜主分，新增 714 项补充指标。单独记录本次观测日期，不重录主分，不回填旧快照。逐项核对模型、评测两侧生成值。
- 文件：content/reports/artificial-analysis/aa-decision-index-v2-1-details-20270101.json、content/benchmarks/aa-decision-index-v2-1/benchmark.json。

## 2027-01-01 · 第二阶段 · 按 HumanEval 实测来源核对下拉框

- tests/browser/layout.test.ts 原先固定为 22，现有 25 份 pass@1 来源。按生成索引核对完整来源 ID 列表，保留默认来源、排除项、任务切换等回归断言。

## 2027-01-01 · 第二阶段 · 补齐 WorldArena 原表分项

- 对照官方原榜，新增 182 个分项，保留既有绑定与排名。
- content/benchmarks 下的 worldarena 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 worldarena/organizer-worldarena-results.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补 Perplexity 决策模型公开分项

- 保留 0.3 公开文本榜五个维度及总分和分差，分开披露，排除重复数值。
- content/benchmarks 下的 jev-decision-index 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 perplexity/pplx-decider-v1-2-decision-index.json、perplexity/pplx-decider-flash-v1-2-decision-index.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补录 MiniCPM-V 2.6 发布原表

- 固定 GitHub 修订，补齐 84 个可对应的成绩值，区分自测和引用。
- 报告文件为 content/reports 下的 openbmb/minicpm-v-26-release.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补齐 Arena 同日图像分榜及视频模型身份

- 逐项对照官方 Parquet。补 720 项分榜成绩，保留原名次和票数。核对 Google、ByteDance、xAI 的版本与配置，排除异日语言榜，不合并 Preview。
- 报告文件为 content/reports 下的 arena/arena-image-edit-20261216.json、arena/organizer-arena-image-to-video-results.json、arena/organizer-arena-text-to-image-results.json、arena/organizer-arena-text-to-video-results.json、arena/organizer-arena-video-edit-results.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补录 SEA-HELM 五种语言的归一化成绩

- 按 AI Singapore 五份原表录入 380 项和置信区间，与原始正确率独立。
- content/benchmarks 下的 global-mmlu-lite 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 ai-singapore/sea-helm-global-mmlu-lite-20270101.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 核对 InternVL 与 HiDream 论文并纠正 MiniCPM 复测归属

- 补 InternVL3.5 论文及 HiDream O1 两表，保留并行思考、原始对照和未明版本。MiniCPM-o 4.5 按原表星号将 32 项从对照分出，标为作者复测。逐项核对 125 个原始值及条件没有变化。
- 报告文件为 content/reports 下的 opengvlab/internvl35-paper.json、hidream/hidream-o1-image-paper.json、openbmb/minicpm-o-45-release.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补双工语音、Higgs 和 SALMONN 分项

- 补 36 个分场景值、28 个语言层得分和 9 个语音识别结果。Fireworks 保留已有分数和原文名称，另将 12 行关联到已核明的 11 个版本。
- content/benchmarks 下的 full-duplex-bench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 guan-ting-lin/paper-full-duplex-bench-results.json、boson-ai/organizer-higgs-multilingual-eval-results.json、tsinghua-university/salmonn-13b-asr.json、fireworks-ai/fireworks-sii-20261230.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补识别模型自测与无总分的分项

- 精确关联 FP8 的原始模型卡，分开总体误差与八项通过率。IDP 的编辑距离单列。补 Indra 首发原表和主办方全部 51 行，未将不支持的布局或未知费用当零。修正 Markdown 加粗被误读为单星号脚注。
- content/benchmarks 下的 olmocr-bench、chartqa、omniparsebench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 ai2/ai2-olmocr-2-1025.json、nanonets/nanonets-ocr2-chartqa.json、datalab/indra-ocr-post.json、datalab/organizer-omniparsebench-results.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补录 Grafana 的能力保持和分类结果

- 补原表 IFBench、HLE 及 o11y-bench 1.1 的四组配置和六类计数。与榜单相同的 Pass^3 不重复收录，未把厂商估计的排名当成正式名次。
- content/benchmarks 下的 grafana-o11y-bench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 grafana/grafana-o11y-1-flash.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 核对七个代码模型的开源榜存档

- 按模型修订与原始测量取回 1078 项，保留标准误及 57 科分项。DROP 精确匹配与 F1、MMLU 原始与归一化分开。Vicuna 同配置相同结果无独立运行证据时只记一份。
- content/benchmarks 下的 drop、mmlu 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 hugging-face/open-llm-v1-magicoder-s-cl-7b-20240218.json、hugging-face/open-llm-v1-mistralhermes-codepro-7b-v1-20240113.json、hugging-face/open-llm-v1-openhermes-2-5-code-290k-13b-20240301.json、hugging-face/open-llm-v1-stable-code-3b-20240419.json、hugging-face/open-llm-v1-vicuna-33b-v1-3-20230809.json、hugging-face/open-llm-v1-vicuna-33b-v1-3-20230816.json、hugging-face/open-llm-v1-vicuna-33b-v1-3-20230823.json、hugging-face/open-llm-v1-vicuna-33b-v1-3-20230917.json、hugging-face/open-llm-v1-whiterabbitneo-33b-v1-20240117.json、hugging-face/open-llm-v1-xdan-l1-chat-rl-v1-20231228.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 按批次回归 EvalPlus 快照与 BigCode 实测

- 补 BigCode 两位作者 50 样本的 pass@1、pass@10 以及 EvalPlus 2023-12-05 两条 MBPP。tests/evaluation-scores.test.ts 按批次隔离两个 EvalPlus 快照，保留主榜行数、分组和首位断言，另核历史成绩与采样次数。加上 WaveCoder 后两卡 pass@1 分别为 197 与 125。成绩测试 42 项通过。
- content/benchmarks 下的 human-eval 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 artigenz/artigenz-coder-ds-6-7b-bigcode-humaneval.json、stability-ai/stable-code-3b-bigcode-humaneval.json、evalplus/evalplus-magicoder-mbpp-20231205.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 按原始口径补录 Hermes 和 WaveCoder

- 归一化准确率与普通准确率分开，保留原主指标。Hermes 厂商卡与 WaveCoder 仓库、论文原始发布分别核对，分数不同且解码条件不同的保留。
- content/benchmarks 下的 agieval、arc-challenge、arc-easy、hellaswag、piqa 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 nous-research/hermes-2-theta-70b.json、microsoft/microsoft-wavecoder-card.json、microsoft/microsoft-wavecoder-paper.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 区分机器人空间任务与视觉分项

- 将 RoboSpatial 的 configuration 与 placement 分开，RoboRefIt 的掩码命中率单列。ZoomBench 补语言和条件，CV-Bench 补原作者实验变体，表间冲突不强合并。
- content/benchmarks 下的 roborefit、robospatial 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 roborefer/roborefer-sft-paper.json、lai-wei/paper-zoombench-results.json、shengbang-tong/paper-cv-bench-results.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补入四家视觉模型的发布原表

- 按发布材料补 Yi-VL、GLM、InternVL2、MiniCPM-V/O。保留原表复测标记、OpenCompass 转述、思考设置与三次平均，不关联不明尺寸。
- 报告文件为 content/reports 下的 01-ai/yi-vl-mmmu.json、zai/glm-4-1v-9b-thinking-paper.json、opengvlab/internvl2-release.json、openbmb/minicpm-v-45-paper.json、openbmb/minicpm-o-45-release.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补齐音频理解论文分项

- 三份原表补充 217、176、300 个分项值，既有总体得分仍为主指标。
- content/benchmarks 下的 mmar、mmsu、mmau-pro 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 ziyang-ma/paper-mmar.json、dingdong-wang/paper-mmsu.json、sonal-kumar/paper-mmau-pro.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补录语音生成与转录原始报告

- Gradium 仅收首次完整精度表，LLM WER 与普通 WER、中文 CER 分列，不推断扩展语料译法。MAI 按 FLEURS 43 语言汇总。Fish 原表区分明确复测、引用及 95% 区间。
- content/benchmarks 下的 seed-tts-eval 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 gradium/gradium-phonon-seed-tts.json、microsoft/mai-transcribe-1-5-fleurs.json、fish-audio/fish-realtime-audio-understanding.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补 Moirai 2 与 Kairos 自测和消融

- 从两篇原始论文的对应版本补充 63 项，明确 Kairos 50M 与后续 53M 的区别，按原表标注重叠范围。
- 报告文件为 content/reports 下的 salesforce/moirai-2-gift-eval.json、mldi-lab/kairos-50m-gift-eval.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 分开 Uzhi Luma 初版与 v3.1.3 权重

- content/models/kingdomai/uzhi-ocr-luma-3-1-3.json 依据 12 月 9 日发布记录和独立权重 7331a900 建档。Real5 发布卡标明全量 6775 张的 95.57 与主办方仅标 3.1 的 94.15 分开。olmOCR-Bench 的 Macro 和 Micro 分列，不将未注明精度的对照分配给 FP8。
- content/benchmarks 下的 olmocr-bench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 kingdomai/uzhi-luma-313-real5.json、kingdomai/uzhi-ocr-luma-313.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 收录 Real5 官网 53 行及五类图像明细

- 取主办方 a7e2a51e 明确标注的 12 月 29 日榜。53 行共 1378 值，五张明细表的总分逐项对齐主表，避免重复记录。按当前榜的模型标签引用，不追认未标明的补丁版本。
- content/benchmarks 下的 real5-omnidocbench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 paddlepaddle/real5-omnidocbench-20261229.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补齐 OmniDocBench 原文分项与不同披露

- 新增 1034 项。区分编辑距离与高分为优的 CDM 和 TEDS。ABot 表 2、3、5 不重复收最终训练行。DeepSeek 表 3、4 分开模式、语言和文档类型。POINTS-Reader 保留 EN/ZH 与缺测。Dolphin 同一版本不同原表修订分别收录，未将旧值覆盖或反复追加到新数据。
- content/benchmarks 下的 omnidocbench 更新 benchmark.json 的分项定义。报告文件为 content/reports 下的 amap-cvlab/abot-ocr-technical-report.json、deepseek/deepseek-ocr-paper.json、tencent/points-reader-omnidocbench.json、bytedance/dolphin-omnidoc-20251019.json、bytedance/dolphin-omnidoc-20251022.json、bytedance/dolphin-omnidoc-20251212.json。
- 按完整成绩键复核各评测与已关联模型的生成索引，原有成绩值未改。

## 2027-01-01 · 第二阶段 · 补入 fev-bench 和 GIFT 逐任务误差

- content/benchmarks/{fev-bench,gift-eval}/benchmark.json 分开技能分和原始误差。content/reports/autogluon-amazon/organizer-fev-bench-results.json 补表 12–19 共 351 项，含负技能分。content/reports/salesforce-ai-research/organizer-gift-eval-ctx-results.json 补评测窗口内外的 153 项。
- 同目录 gift-eval-raw-20270101.json 保存发布方 0e128720 固定修订中 7 份已核明模型配置与季节基线的 97 个任务 × 11 项原始指标。报告按观测日保存，未推算发布日期或合成榜单，保留数据交叠警示。
- 生成后按 ID 核对所有变更报告的评测和已绑定模型索引，存量分值未改。

## 2027-01-01 · 第二阶段 · 补录翻译、长文本嵌入及代码语言分项

- content/reports/unbabel/tower-plus-translation.json 补 IFEval 和 WMT24++，945 值。语言地区只按实际列，Qwen 均值冲突的三格留空。
- content/benchmarks/longembed/benchmark.json 为 Needle 和 Passkey 单列 nDCG@10，避免与 Acc@1 混用。content/reports/jina-ai/jina-embeddings-v4-longembed.json 补表 A13 共 70 值。content/reports/mteb-mmteb/organizer-mteb-code-results.json 补表 19 十个模型七种语言共 70 值。
- 生成后按 ID 核对所有变更报告的评测和已绑定模型索引，存量分值未改。

## 2027-01-01 · 第二阶段 · 补齐 MAEB 任务与原榜音频名次

- content/benchmarks/maeb/benchmark.json 增加音频名次、分类均分及任务指标。content/reports/maeb-mteb/organizer-maeb-results.json 按表 2 追加 321 个已披露值，附录 E 对照表 3、4 的勾选范围保留 30 项任务，共 10090 个分项值。相同英语 MInDS14 仅保留一份，分开语言、任务和方向，排除 MAEB+ 独有任务。
- 生成后按 ID 核对所有变更报告的评测和已绑定模型索引，存量分值未改。

## 2027-01-01 · 第二阶段 · 分开 GIFT 重训与原版并补录 TIME 分项

- content/reports/real-tsf/organizer-time-series-time-results.json 补表 4–6 的模式、数据集与采样频率结果，新增 3960 值。content/benchmarks/time-series-time/benchmark.json 分开原始误差、归一化误差和平均名次。
- content/reports/salesforce-ai-research/organizer-gift-eval-results.json 对照表 10–11、15–23，补齐 7689 值。主表 Moirai 为排除重叠数据重训的实验，原版按表 23 的 Moi Leak. 三个尺寸独立关联。重训重复值仅计一次，标记两组数据集差异。content/benchmarks/gift-eval/benchmark.json 增加原报告相应指标。
- 已通过内容校验与生成，按完整成绩键对照评测及模型反向索引，原有数值不变。

## 2027-01-01 · 第二阶段 · 补录 MMS 在 FLEURS 的分语言错误率

- content/reports/meta/meta-mms-fleurs-54.json 对照表 A1 与 A2，保留 54 语种 540 项及去重后的 16 项。L-1107 的语言适配器与 Dense 分开，Whisper 作为对照。两表互换的 dev/test 项不录。
- content/benchmarks/fleurs/benchmark.json 将 CER 单位改为 error-percent。插入错误可能令字错率超过 100%，原值如 128.9 保留。
- 已通过内容校验与生成，按完整成绩键对照评测及模型反向索引，原有数值不变。

## 2027-01-01 · 第二阶段 · 补齐 Cohere 双向翻译和语言分项

- content/reports/cohere/aya-23-flores.json 录入表 7 七行 FLORES-200 双向 spBLEU 14 个值，语言数注记不一致，不自行补数。2603-11510v1-s5-t4-release.json 对照 Tiny Aya 表 4、5、22，补 INCLUDE 6 值及 WMT24++ 十个模型的汇总和 55 个目标语言地区，保留标准差、译向、单位和作者复测依据。
- 已通过内容校验与生成，按完整成绩键对照评测及模型反向索引，原有数值不变。

## 2027-01-01 · 第二阶段 · 将原表中可核实的 31 行关联到 16 个模型

- 逐项对照 Arena 固定版 parquet、Artificial Analysis、Fireworks、原作者论文及官方发布材料，核实名字、厂商、版本与时间。31 行共 62 值从原名关联到准确 modelId。Wan 2.7、2.6 Image 的机构据原表为 Alibaba，2.6 无 Image 的独立条目不合并。OpenDecisions 论文直接引用 pplx-decider-v1.3 权重。保留原名、所有测量、角色和行 ID，对照不计实测。
- 本批改动均在 content/reports，文件为 arena/arena-image-edit-20261216.json、arena/organizer-arena-text-to-image-results.json、artificial-analysis/organizer-pronunciation-robustness-results.json、ath-maas/ovis1-6-gemma2-9b-performance.json、bigcode/bigcode-starcoder2-paper.json、decagon-labs/organizer-audio-decision-bench-results.json、deepseek/deepseek-vl2-paper.json、doctron/ocrverse-omnidocbench-v15.json、fireredteam/firered-ocr-omnidocbench-v15.json、fireworks-ai/fireworks-sii-20261230.json、johns-hopkins-university-ccvl-et-al/3dsr-real-t1.json、jonathan-geuter-andrew-cheng-david-alvarez-melis/paper-opendecisions-results.json、ndlb-manu-gaur/paper-truematch-results.json、opengvlab/internvl25-paper.json、worldarena/organizer-worldarena-results.json、xinyang-zhou-qi-li-xinchao-wang/organizer-worldleague-results.json。
- content:generate 后逐项核对评测与模型索引，原表数值、区间及名次不变。

## 2027-01-01 · 第二阶段 · 单榜模型原表复查

- content/reports/carlos-e-jimenez/paper-swe-bench-results.json 保留原表 10 行，补表 6、7、15 的 Oracle、年份和仓库分项 73 值。SWE-Llama 7B 和 13B 各从 2 行增至 16 行，按原表列序分别核对 psf/requests 为 18.18 和 13.64，仍属同一评测。
- content/reports/cohere/aya-101-paper.json 补表 7、8 的 FLORES-200 双向 spBLEU 10 值。Tiny Aya 的 chrF 未混入 chrF++。
- content/reports/mplug/mplug-owl3-paper.json 补表 5、6 中 Video-MME 和 BLINK 的 2 个自测及 11 个对照值。未推断 TextVQA 划分和 POPE 指标。
- 生成前端索引并逐项比对 96 个新增值，核对阶段内关联模型索引，成绩测试 42 项通过。固定 310 个模型中单榜 62 → 60，缺厂商自测 193 → 191，去重 196 → 194。仅保存来源链接。

## 2026-12-31 · 第二阶段 · Ovis 官方图表复核

- content/reports/ath-maas/ 下的 ovis1-6-gemma2-9b-performance.json、ovis1-6-llama3-2-3b-performance.json、ovis2-6-30b-a3b-performance.json 分别保留 36、20、70 个值，合计 22 个自测、104 个对照。1.6 保留提前披露说明，2.6 采用 2 月 24 日修订图，未混入早期图。
- 重新生成并逐值对照本轮七份报告及卡片索引，检查第二阶段模型反查，356 个值一致，42 项成绩测试通过。单榜剩 62 个，缺显式自测 193 个，合计去重 196 个。mPLUG-Owl3 卡片未见分数，仍需查原论文。

## 2026-12-31 · 第二阶段 · 单榜模型与厂商成绩查漏

- PR #198 基线 c5506ee6。按实测关联评测数统计，67 个单榜与 199 个无显式自测模型重叠 64 个，合计 202 个。检查 166 个不同入口，其中 188 个模型的页面请求成功，14 个未能读取。入口扫描只用于找表，不算逐表核齐。
- content/reports/microsoft/microsoft-phi-3-medium-128k.json 对照首发卡的七列，保留 14 项自测与 84 项同流程复测，区分示例数与温度。content/reports/opengvlab/internvl-1-5-paper.json 补表 2 五项视觉任务，10 个自测、53 个对照，保留任务划分。
- content/reports/qwen/qwen25-vl-32b-instruct.json 对照发布日固定版模型卡，补 Vision、Text 两表 14 项自测与 34 项对照。未分清顺序的双值、MATH 全集不录。content/reports/qwen/qwen2-audio-technical-report.json 补表 2 LibriSpeech 与 FLEURS 的 5 个自测和 16 个对照。论文未区分基础与指令权重，沿用原名，不强绑版本。
- 四份报告中的 230 个值已逐项比对评测索引及本批模型反查。生成内容和 42 项成绩测试通过。单榜 67 → 65，无显式自测 199 → 196。未修改模型档案、前端或原有成绩。
- [multilingual-e5 表 3–5](https://arxiv.org/html/2402.05672v1) 的英语 MTEB、MIRACL、BUCC、Tatoeba 缺对应卡片，未套入代码榜。LaBSE 转换版不套原版论文。Speechless StarCoder2 的 7B、15B 官方卡指标表为空，未填零。剩余入口仍需复核。

## 2026-12-31 · 第二阶段 · 余下九个版本的日期依据

- 在 PR #198 的 772341e5 上回查第二阶段固定名单。九份模型 JSON 仅补 releaseDate、细化 releaseUrl。日期覆盖从 301/310 增到 310/310，包含系列发布、权重、开放和研究披露等不同事件。没有改写实测、对照、报告披露日或快照日。日期覆盖不代表成绩已全部收齐。
- MODEL_SCORE_STANDARD.md 第 2 节规定五级取证顺序与不确定项的处理，MODEL_RELEASE_AUDIT_PLAN.md 同步核查步骤。保留五字段，补充证据随核验记录保存链接。scripts/evaluation-scores.ts 提供日期展示标签，scripts/score-pages.ts 对固定版 arXiv 入口显示“论文公开”，tests/evaluation-scores.test.ts 检查论文、权重和普通链接的区别，以及旧成绩时间校验仍生效。
- content/models/google/minerva-{8b,62b,540b}.json 取 [arXiv 首版](https://arxiv.org/abs/2206.14858v1) 标注的在线日期 2022-06-29。[首版论文](https://arxiv.org/html/2206.14858v1) 同时列出三个尺寸。该日期不表示开放权重。6 月 30 日是 Google 博客日期，已录成绩来自 7 月 1 日的修订版。
- content/models/minimax/minimax-speech-2-8-{hd,turbo}.json 取 [Speech 2.8 官方发布日](https://www.minimax.io/news/minimax-speech-28) 2026-01-23。[官方型号文档](https://platform.minimax.io/docs/guides/models-intro) 确认两个 ID，[逐型号发布记录](https://openaisuite.com/families/minimax-speech/) 对两款分别列出同一天。按同批系列日期收录。
- content/models/recraft/recraft-v4-1-utility-pro.json 取 2026-05-14。[官方文档](https://recraft.mintlify.app/docs/recraft-models/recraft-v4-1) 同页列明系列发布日期、Utility Pro 型号及规格，[发布文章](https://www.recraft.ai/blog/recraft-v4-1-more-beautiful-by-nature) 也介绍 Utility。未用外部平台样例、上架日或后续榜单通稿倒推。
- content/models/krea/krea-2-{large,medium}.json 取 [Krea 更新日志](https://www.krea.ai/docs/changelog#k2-is-now-available-for-pro) 2026-05-15。5 月 12 日只宣布系列，15 日明确向所有 Pro 用户开放两种型号，18 日向所有人开放。选择能直接确认两个型号的首个开放节点。
- content/models/bytedance/dreamina-seedance-2-5-flash.json 取海外 API 开放日 2026-11-15。[BytePlus 预告](https://x.com/BytePlusGlobal/status/2120760891344036304) 给出开放计划，[当日记录](https://aiintelglobal.com/news/2026-11-15-bytedance-seedance-2-5-flash) 引用当时的 ModelArk 教程，明确线上体验和 API 的开放时间，[事后报道](https://pinnews.com.tw/archives/129207) 确认开放日。[当前教程](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) 可核对 dreamina-seedance-2-5-flash-261115，未用版本后缀推算日期。

## 2026-12-31 · 第二阶段 · 按权重记录补日期

- 以 PR #198 的 a172a5e2 为基线，仅查上一轮缺日的 89 个模型。按用户确定的新规则，查到具体版本公开记录就保留该日。补齐 80 个模型，第二阶段 310 个模型中有日期的从 221 增至 301，其中本轮 68 个是权重记录。成绩值、披露日期、模型 ID 和报告角色均未改动。
- MODEL_SCORE_STANDARD.md 第 2、3 节和 MODEL_RELEASE_AUDIT_PLAN.md 统一日期优先级。scripts/evaluation-scores.ts 按固定版本链接识别日期依据，scripts/score-pages.ts 在模型页上标明权重上传或公开下载。保留模型五字段，链接直达具体提交或对应版本的文件树。仅保存链接和日期。
- 原作者论文可能早于公开权重。content/reports/vis-nlp/chartinstruct-report.json 和 content/reports/herimor/voxtream3-seed-tts-eval.json 各为 3 行增加作者模型卡与原文对应的说明。scripts/evaluation-scores.ts 对这类论文要求固定权重链接和行内同版依据，已有正式公告的日期约束不变。tests/evaluation-scores.test.ts 覆盖固定链接、普通分支、非官方域名、缺失证据和独立测评的拒绝路径。
- 修改范围为以下 content/models/<机构>/<id>.json，逐项同步 releaseDate、releaseUrl。Hugging Face 按 UTC 核对提交文件名、大小和分片。Fibo-2.0-dev 的完整提交历史需要登录，以公开固定文件树中两片 transformer 权重共同标注的上传日为据。MS-CLAP 按 2022 版权重上传日记录。VGGish、YAMNet、AST 使用原作者仓库首次公开该版权重下载的提交。
  - Hugging Face 权重上传（65）包括 muq-mulan-large、youtu-parsing-omni、youtu-parsing、qwen2-5-14b-instruct-awq、codet5p-16b、codet5p-2b、codet5p-6b、audio-flamingo-2、msclap-2022、multilingual-e5-base、multilingual-e5-large-instruct、multilingual-e5-large、multilingual-e5-small、speecht5-tts、wavlm-large、hubert-base-ls960、wav2vec2-lv-60-espeak-cv-ft、granite-timeseries-flowstate-r1、xwincoder-34b、xdan-l1-chat-rl-v1、whiterabbitneo-33b-v1、chartgemma-3b、chartinstruct-llama2-7b、tower-plus-9b、swe-llama-13b、swe-llama-7b、all-minilm-l12-v2、all-minilm-l6-v2、all-mpnet-base-v2、labse、pplx-decider-flash-v1-2、hermes-2-theta-llama-3-70b、kairos-50m、clap-htsat-fused、clap-htsat-unfused、larger-clap-general、larger-clap-music-and-speech、magicoder-s-cl-7b、magicoder-s-ds-6-7b、zwz-8b、lerobot-diffusion-pusht、e5-omni-3b、e5-omni-7b、ovis2-6-30b-a3b、ovisocr2、molmoweb2-27b-stage-1、molmoweb2-27b-stage-2、molmoweb2-2b-stage-1、molmoweb2-2b-stage-2、molmoweb2-4b-stage-1、molmoweb2-4b-stage-2、molmoweb2-9b-stage-1、molmoweb2-9b-stage-2、zyte-1b、sundial-base-128m、pym-studio-gpt-1-project-gutenberg、openvoice-v2、visiontspp、voxtream3、flux-2-dev-turbo、dolphin-2-6-mixtral-8x7b、fibo-2-0-dev、mistralhermes-codepro-7b-v1、artigenz-coder-ds-6-7b、openhermes-2-5-code-290k-13b。
  - 官方发布或上市（12）包括 dreamina-seedance-2-6、sonar-reasoning、moss-tts-2-0-pro-preview、grok-imagine-video-1-5-lite、grok-imagine-video-1-5、bach-1-0-pro、p-image-edit、p-video-2-pro、luma-uni-1-max、luma-uni-1、flux-2-flash、deepgram-think-fast。
  - GitHub 公开下载（3）包括 vggish、yamnet、ast-finetuned-audioset-10-10-0-4593。
- Luma Uni-1 采用 3 月 23 日上线公告。Max 采用官方文件第 1.2 节的欧盟上市日 5 月 21 日，全球首发日未确认。Dreamina Seedance 2.6 依据 BytePlus 海外 API 上线通知。其余官方日期分别取厂商原帖或发布博客。
- 仍缺 9 个。Minerva 8B、62B、540B 未发现官方权重公开记录。Dreamina Seedance 2.5 Flash 仅查到预告。Krea 2 Large、Medium 和 MiniMax Speech 2.8 HD、Turbo 缺逐版本上线依据。Recraft V4.1 Utility Pro 只有相对时间。未从论文、预告或后续文章倒推。

## 2026-12-31 · 第二阶段第三轮 · 110 个模型原始记录复核

- 以 PR #198 的 5e0c2198 为基准，按第二轮剩余的 110 个 ID 分四组回查（15、21、38、36）。更新 27 份模型档案，补日期 21 个，其余 6 个仅细化来源。89 个仍缺可核实的日级记录，保留已有身份和可追溯成绩。仓库首次提交、权重上传、系列发布日期和论文日期分别判断。没有保存网页、图片或 PDF。
- content/models/deepseek/ 下 deepseek-coder 初版 1.3B 和 6.7B 的 Base、Instruct 以及 33B Instruct 共五份，按 [11 月 2 日公告](https://x.com/deepseek_ai/status/1720106723518918839)、[首发结果](https://github.com/deepseek-ai/DeepSeek-Coder/blob/0119ae577997c4bceaa26fc8c2e25d6cea0a14c1/pictures/table.png) 与 [1.3B Instruct 当时的模型卡](https://huggingface.co/deepseek-ai/deepseek-coder-1.3b-instruct/blob/86c3cbfd3da0ce61b38c9352aaf33e7d8fff5568/README.md) 核定。7B Instruct v1.5 根据 [官方帖](https://x.com/deepseek_ai/status/1750729891119771781) 和 [固定版模型卡](https://huggingface.co/deepseek-ai/deepseek-coder-7b-instruct-v1.5/blob/8a11174de6c3f9b0abe51217f5acea843f682094/README.md) 定为 2024-01-26。V2 Instruct、Lite Instruct 采用 6 月 17 日公告与[首发版本表](https://github.com/deepseek-ai/DeepSeek-Coder-V2/blob/c84bfab8c9b6f5472fd9fb45d453a695fccae158/README.md)。
- content/models/ 下 tencent/hy4-fp8 和 perplexity/pplx-decider-v1-3 取发布方原帖，[Hy4 发布记录](https://github.com/Tencent-Hunyuan/Hy4/blob/6eb6613298923f528b6f991f1d81c319e3603829/README.md) 明列 FP8，未移植其他精度的成绩。salesforce/moirai-1-1-r-{large,small} 由作者公告与同期 [large](https://huggingface.co/Salesforce/moirai-1.1-R-large/blob/95030981747a0494968b46f6453b820e1fbd9d1a/README.md) 和 [small](https://huggingface.co/Salesforce/moirai-1.1-R-small/blob/099976b9c78642b00b647d8402f3f60bf6b03a06/README.md) 模型卡交叉核对。
- content/models/ 下 amazon/chronos-t5-{small,base,large} 结合作者公告和[论文首版脚注](https://arxiv.org/html/2403.07815v1#footnote1)。descript/wav2clip 以作者首次公开可下载权重的 v0.1.0-alpha 预发行记录为准。fish-audio/{fish-audio-s2-1-pro,openaudio-s1-mini}、speechifyai/simba-{3-0,3-2}、black-forest-labs/flux-3-image 采用官方博客和版本日志。krea/krea-2-{large,medium}、luma-labs/luma-uni-1 及 max、xai/grok-imagine-video-1-5 及 lite 仅更正 releaseUrl。
- content/reports/deepseek/ 下 deepseek-coder-paper 与 deepseek-coder-v2-paper 各补表 8、10，合计 92 项。区分多语言 HumanEval 原表分、Python MBPP、程序辅助数学、CRUXEval-I/O 及不同示例数。v1.5 对比实验依据第 5 节重跑说明，保留 6.9B 原标注及提前披露依据。ise-uiuc/magicoder-technical-report 补表 4 共 14 项，括号内增强版不计入原版。
- content/reports/ 下 google/2206-14858v2-s2-t3-6-release 和 nvidia/nvidia-audio-flamingo-2-mmau 各补 8 项。meta/meta-hubert-librispeech 与 microsoft/microsoft-wavlm-librispeech 分别收录 126、100 项 WER，保留微调数据量、划分及解码条件。fish-audio/fish-audio-openaudio-s1 和 herimor/voxtream3-seed-tts-eval 补 8 项语音指标。
- content/reports/ 下 ath-maas/ovisocr2-technical-report 补 63 项，vis-nlp/chartgemma-report 和 chartinstruct-report 各补 33、27 项。消融实验、流水线和公开模型分列。ChartInstruct 原有三项配置从整表移至相应行，合并后的条件不变。
- 6 份新报告、6 份补充共增 479 个值（186 自测、6 论文实测、259 对照、28 转引）。110 个目标中 17 个增加 94 项实测，目标实测 319 → 413，对照和转引 16 → 37。第二阶段 310 个固定模型中，日期 200 → 221，实测 1268 → 1362，对照和转引 94 → 130。全站 979 份报告、117435 个原表数值。
- tests/evaluation-scores.test.ts 核对 Magicoder 两个实测版本使 HumanEval、MBPP 的 pass@1 分别增加至 189、117。tests/browser/layout.test.ts 断言 HumanEval 的 22 份 pass@1 原表含 Magicoder，排除按原表百分数记录的 DeepSeek-Coder 表 10。无前端逻辑、数据结构或发布配置更改。

## 2026-12-31 · 第二阶段第二轮 · 回归用例

- tests/evaluation-scores.test.ts 对照新增的 StarCoder2 和 Codestral 实测，HumanEval 的 pass@1 从 174 增至 187，MBPP 从 113 增至 115。DeepSeek 论文的原表百分数不占用 pass@1。
- tests/browser/layout.test.ts 验证 HumanEval 的来源选项从 17 份增至 21 份，并逐项断言新增的四个来源 ID，避免把 Python、多语言和中间填充混为一组。EvalPlus 默认表仍为原来的 125 条。

## 2026-12-31 · 第二阶段第二轮 · 模型日期与原表回查

- 在 PR #198 的 6f300b7a 上按首轮 310 个固定 ID 重算。已有 169 个正式发布日期，缺日期 141 个（15、29、51、46），纠正此前口头误报的 151。链接、文件创建日、模型后缀和系列公告不能单独证明具体版本的发布日期。
- 修改 content/models/ 下 33 份档案。bytedance 的两个 Dreamina 版本改用产品直链，已证实型号，未从后缀推日。其余 31 份补正式发布日期和对应入口，分布在 ai-singapore、ai2、amap-cvlab、boson-ai、cartesia、coqui、datalab、elevenlabs、fish-audio、google、hugging-face、ideogram、kingdomai、klingai、meta、microsoft、nanonets、salesforce、utter 和 uukuguy。Phi-3.5 Mini 与 MoE 采用 8 月 22 日微软明确点名的正式公告日，权重已有更早讨论。HuBERT Base LS960 和 MiniMax Speech 2.8 两个变体的证据未到具体版本，撤回候选日期。没有剔除可核实身份和原表的模型。
- content/reports/ 中新增 16 份报告。deepseek/deepseek-vl2-paper、llava/llava-onevision-paper、llava/llava-video-paper、opengvlab/internvl25-paper、qwen/qwen2-vl-paper、qwen/qwen-image-paper 对齐图文、视频与生成评测的原始行列。区分字幕、测试集、训练阶段和 RL 变体。tencent/youtu-parsing-paper 与 youtu-parsing-omni-paper、lighton/lightonocr-2-olmocr、doctron/ocrverse-omnidocbench-v15 保留版本、总分和原报误差，榜单引用不重计为实测。ai2/ai2-tulu-3-card、baichuan/baichuan-omni-1-5-report、bigcode/bigcode-starcoder2-instruct-release、microsoft/microsoft-phi-35-release、mistral/mistral-codestral-22b-release、utter/eurollm-22b-2512-english 记录原表角色、条件与覆盖范围。
- 同目录修订 8 份报告。amap-cvlab/abot-ocr-technical-report、datalab/surya-ocr-2-5-card 补提前披露依据。moonshot-ai/kimi-vl-paper 补 Video-MME 两种字幕条件。deepseek/deepseek-coder-v2-paper 补表 3 的 Python 列，依 §4.1 区分自测和复测。inclusionai/ming-lite-omni-image-card 与 ming-lite-omni-ocr-report 区分模型卡及论文，避免重复。lai-wei/paper-zoombench-results、shengbang-tong/paper-cv-bench-results 补查原表。
- 原表净增 1,347 个值，含 331 个自测、9 个复测、12 个独立论文实测和 995 个对照。310 个模型中实测由 1,087 增至 1,268，对照由 49 增至 94。28 个模型增加实测，另 12 个只增加对照。已核实发布日期 200 个，仍缺 110 个。既有成绩键、值、关联对象、角色、指标与条件不变。所有编号和来源见 PR 核查记录。未新增原图、PDF、网页副本或手写前端索引。
## 2026-12-31 · 第二阶段 · 逐项核查与前端回查

- content/models 下 anthropic、moonshot-ai、mistral 核对首发入口。content/reports 下 hugging-face/vendor-pusht-results.json 改引实际含 500 轮及四个值的首版，bigcode、bud-ecosystem、google 分开不同论文与补充披露。
- amap-cvlab、ath-maas、datalab、inf、teleai、fireredteam、logics-mllm 在各报告中分别记载文档版本和评测配置。moonshot-ai、swiss-ai-initiative、inclusionai、vis-nlp、zhifeixie 补入模型配置与分项，保留原名和对照，详细路径见本轮提交。
- IBM Granite Docling V2 两款、TeleOCR、WizardCoder 和 Audio-Reasoner 的原作者论文均先于模型正式发布。content/reports 下 ibm、teleai、wizardlm、zhifeixie 四份报告的 12 个值补行级证据，分别保留披露日与模型日。MODEL_SCORE_STANDARD.md 明确该边界。scripts/evaluation-scores.ts 把原来仅在测试运行的先后检查移到生成阶段，只允许有独立发布链接和版本说明的同厂自测提前披露。
- tests/evaluation-scores.test.ts 测提前披露与误绑拦截，更新 HumanEval、MBPP 与两项网页任务新增的分组计数，FLEURS 按具体来源核对原表名、WER 和 BLEU 的方向。tests/browser/layout.test.ts 同步 17 个 HumanEval 来源，保留默认 125 根柱的断言。Qwen2 四表共 208 个值、10 处缺测分别断言。
- 以 a2e9f3c9 为本轮起点，固定检查 310 个模型，展示值从 808 增至 1,136。逐项证据与缺口记录在 PR #198，不另建内容索引、不保存网页和论文。

## 2026-12-31 · 第二阶段 · 原表核对与条件补录

- content/models 下按各厂正式版本说明核准 LLaVA-Video、Apertus、GPT、Granite、Voxtral 等 14 份档案，以及 MAGI-2、FLUX 3 Image Klein、四个语种的 Phonon 40m。语言专版沿用各自 ID。
- content/reports 下 qwen、bytedance、ai2、hugging-face 扩充 Qwen2 原矩阵、区分 UI-TARS 尺寸、记录 MolmoWeb2 分阶段实验、订正 PushT 的原权重说明。deepseek、m-a-p、tencent 区分 Python 原版、增强测试及多轮条件。
- google、microsoft、anthropic、salesforce 分别按报告版本补实测与对照。xwin-lm、wizardlm、inf、hugging-face、prime-rl、uukuguy 采用固定论文或固定版模型卡，报告披露与模型日期独立。详细文件按各提交列出，合并输入通过 npm run validate。

## 2026-12-31 · 第二阶段 · 首轮档案与原始成绩

- content/models 下按官方发布记录分组核对 68 个档案，覆盖通义、DeepSeek、Google、Salesforce、AI2 等。替换 CodeT5+ 失效出处，保留无法精确到日的空日期。按官方名称订正 Stable Code 3B、Audio-Reasoner-7B、Code Millenials 34B。每批路径随对应提交列出。
- content/reports 下 probayes-openvalue-la-poste、baidu、gengluo-li、ling-fu、blink 五份报告按原表与模型卡回绑三款模型共十个值，保留行号、来源及原值。qwen/codeqwen1-5-release.json 分开 0-shot、3-shot 与 SWE-bench，增强版未混入。bud-ecosystem/code-millenials-34b-release.json 仅采用发布公告明确披露的 HumanEval pass@1。
- 修复后 43 项成绩测试、3,481 页构建、两项浏览器定位回归通过。原始材料仅保留出处，不落盘。

## 2026-12-31 · 模型成绩精确跳转

- scripts/score-pages.ts 传递成绩 ID。src/preview/ScoreBoard.vue 和 scoreTasks.ts 还原相应指标、原表与分项，转引及对照打开来源。ModelEvidence.vue 按批次和原始行归并未绑定对象的多个指标。
- tests/browser/layout.test.ts 验证 FinanceMath 刷新、KOR-Bench 同行七项和手机端来源。

## 2026-12-31 · 快照与矩阵校验

- scripts/evaluation-scores.ts 以披露日优先、缺失时按系列和留存日去重。厂商实测约束移到原表，允许只有对照的列。scripts/content-pipeline.ts 不为纯对照生成空图。
- tests/report-matrix.test.ts 覆盖跨期、同期镜像、已知发布日期和稀疏列。MODEL_SCORE_STANDARD.md 统一批次键和校验边界，补 Meta 示例日期。

## 2026-12-31 · 第一阶段 · 矩阵表头与刷新定位

- scripts/score-matrix.ts 固定表头和首列，在窄屏优先展示两列分数。scripts/score-pages.ts 只在矩阵报告页加载定位脚本，避免浏览器刷新仅恢复外层页面、丢失表内滚动位置。tests/browser/layout.test.ts 增加连续三次刷新后表头与单元格同时可见的回归检查。
- 修复前 16 次刷新复现 2 次回到首列，注入修复后 35 次均定位正确。对照原图、厂商表格和论文，重新从生成器逐项核对本轮 1,045 个值，无剩余数值差异。核查限本轮已收录范围，不代表 397 个模型均已完成来源审核。

## 2026-12-31 · 第一阶段 · 窄屏来源与全站链接核对

- scripts/score-pages.ts 在窄屏将条件和原始出处移到成绩下方，报告日期和来源同列。索引和长表共用查找逻辑。tests/browser/layout.test.ts 增加来源无需横滑和手机刷新定位检查。
- 本地复核 1,620 个模型页、916 个报告页和 1,693 个批次锚点。51,937 个模型成绩链接均指向对应报告、评测和数值。报告中 114,790 个展示位置含 5 个复用位置，原始值仍为 114,785 个。构建、50 项浏览器回归通过。

## 2026-12-31 · 第一阶段 · 原表展示与成绩直达

- scripts/score-matrix.ts 新增按原表轴向绘制的矩阵，分组原图仅作外链。自测与对照分色，缺测为横线，数值、条件与来源逐列查索引。scripts/score-html.ts 复用链接转义、角色和参评对象展示，src/preview/scores.ts 共用条件文案。
- scripts/score-pages.ts 让模型来源直达报告的具体成绩，保留旧批次锚点和报告 ID 搜索，长表支持独立筛选。scripts/evaluation-scores.ts 收回仅供内部使用的展开接口。tests/browser/layout.test.ts 覆盖两种轴向、分组、缺测、零分、刷新定位及长表筛选。
- 首轮构建验证 3,481 个静态页，481 项项目测试、11 项 Python 测试、三项报告页浏览器检查通过。

## 2026-12-31 · 第一阶段 · 逐格纠正 Yi 报告的对照列

- content/reports/01-ai/yi-1-5-release.json 对照固定模型卡 741a657 的四张图，放大复核后修正 Base 17 项及 Chat 1 项。包括 Qwen1.5-32B 的 MMLU 74.3 → 73.7、Llama-3-8B 的 GSM8K 50.8 → 54.7、Llama-3-8B-Instruct 的 HumanEval 61.4 → 61.6。按原文保留 Qwen1.5-7B 的 BBH 13.3。
- 18 项均为 comparison，不改变模型实测、卡片排名及引用键。在内存中仅回滚这 18 个值，全部展开批次和两类索引的规范化摘要与 81fed49c 完全一致。

## 2026-12-31 · 第一阶段 · Qwen 与 Llama 原表

- content/reports/qwen/qwen2-small-release.json、qwen2-5-small-release.json 分别还原两张小模型表。按官网模型横排，保留 154 个值和 Qwen2 六个缺测位置，旧代和竞品保留原角色。
- content/reports/meta/meta-llama32-text.json 还原两张英文表的 27 个值，按列保留示例数、评分方式和版本。与两篇发布博客、Llama 固定修订逐格核对。四份矩阵迁移完毕，1,693 个展开批次、模型和评测索引与迁移前一致。

## 2026-12-31 · 第一阶段 · Yi-1.5 矩阵试点

- content/reports/01-ai/yi-1-5-release.json 将十个批次合为 Chat 与 Base 两张矩阵，保留 23 个参评配置、116 个已有数值、四个原图分组与官方直链。按模型卡顺序先 Chat 后 Base，列和模型行沿用各自原顺序。
- 格式迁移后全部展开批次、模型和评测索引按键规范化摘要均与 81fed49c 一致。另发现部分对照值与固定版本原图有差异，留待独立复核修正。

## 2026-12-31 · 第一阶段 · 统一解析和引用保护

- scripts/evaluation-scores.ts 校验矩阵列、分组、行、空值与条件，按列还原原批次，沿用原有角色、去重、指标和范围校验。scripts/score-pages.ts 暂用统一展开入口保证单榜视图可读取矩阵。
- scripts/content-maintenance.ts 从评测索引追溯引用，避免误删只在列出现的评测。tests/directory-maintenance.test.ts、tests/report-matrix.test.ts 覆盖删除拦截、条件冲突、同指标工具列、零分、缺测、误差、排名与对照。vue-tsc 和 46 项专项测试通过。

## 2026-12-31 · 第一阶段 · 跨评测共表规范

- MODEL_SCORE_STANDARD.md 升级至 V2.1，约定单榜表与矩阵的适用范围、条件、原图分组、空值、列 ID 和批次引用。模型仍限五字段。
- MODEL_RELEASE_AUDIT_PLAN.md 同步列定位与原图直链规则。以 81fed49c 的 916 份报告、1,693 个批次、114,785 个值为迁移核对基线，本提交仅变更文档。

## 2026-12-31 · 第一阶段 · UI-TARS v1

- content/reports/bytedance/ui-tars-v1-release.json 按 2025-01-21 固定 README 录入 ScreenSpot Pro 总均值与全部 20 个分项、OSWorld 有值列。保留步数及 SFT、DPO 原名，不把多模态 Mind2Web 关联至原版。

## 2026-12-31 · 第一阶段 · 补齐 KOR-Bench 原表分项

- content/reports/kaijing-ma/paper-kor-bench.json 按论文 v3 表 2 核对 62 行原名和总体得分，补 372 个原表值。content/benchmarks/kor-bench/benchmark.json 保留总体得分为主指标，新增五个分项和越低越好的现实作答比例。

## 2026-12-31 · 第一阶段 · Llama 3.2 文本模型

- content/reports/meta/meta-llama32-text.json 引用 2024-09-25 官方首发版本，录入英文 Base 与 Instruct 九个可定位表块，区分示例数、评分器和 BFCL V2。3.1 8B 只作对照。未确认版本的 SQuAD、GPQA、多语 MMLU 等未混入。

## 2026-12-31 · Yi 版本复核

- content/reports/01-ai/yi-1-5-release.json 撤回未注明版本的 AlignBench 与 AGIEval 两个表块。AlignBench 首发图早于站内 v1.1，AGIEval 也未确认 v1.1，避免按名称推断。

## 2026-12-31 · 第一阶段 · Qwen2 和 Qwen2.5 小模型

- content/reports/qwen 新增两份首发博客的小模型 Base 与 Instruct 表。横线跳过，旧代及竞品只作对照；未明示子集或版本的 GPQA、TruthfulQA 等暂缓。content/models/qwen 中两代 0.5B 和 1.5B 共八份档案按发布博客补日期与链接。

## 2026-12-31 · 第一阶段 · Yi-1.5 官方四图

- content/models/01-ai/yi-1-5-* 六款按官方 News 补系列公开日。content/reports/01-ai/yi-1-5-release.json 按首发模型卡四张图分别录入 Base、Chat 及对照，原图只以链接定位。human-eval、mbpp、big-bench-hard 的 benchmark.json 保留原主指标并补 reportedPercent，避免推断未明示的统计口径。未混入增强版、MATH、MT-Bench、ArenaHard、AlpacaEval 2.0；Chinese SimpleQA 未确认版本，保留原始标签。

## 2026-12-31 · 模型审核改用纯链接

- MODEL_RELEASE_AUDIT_PLAN.md 取消本地归档、附件索引和容量管理。沿用现有模型及报告链接与表块定位，进度在 PR 记录。动态页面失效时按同版本复核。
- 清除上次试点生成的站外 yi-1.5-pilot.zip、model-audit-54f105a9.csv 和空目录 benchmark-evidence，不保留本地原件。未改模型、成绩、站点或已有业务资源。

## 2026-12-31 · 模型发布报告全量审核计划与证据留存试点

- 新增 MODEL_RELEASE_AUDIT_PLAN.md。针对模型详情成绩稀疏，按 54f105a9 统计三批，定义反向查源、原表逐格复核、角色与版本核对、站外归档及验收流程。
- 站外 benchmark-evidence 生成 model-audit-54f105a9.csv 与 yi-1.5-pilot.zip，分别用于 1,620 个模型的待审跟踪和固定版本 README、关键原图、校验清单留存。未改业务数据、网站构建与正式采集规范。

## 2026-12-31 · 维护流程覆盖缺日期报告

- tests/directory-maintenance.test.ts 先验证缺披露日的厂商测试报告被拒绝，再给测试样本提供日期并校验删除保护，避免日期校验掩盖引用检查。未改业务数据。

## 2026-12-31 · 分清披露日与快照留存日

- MODEL_SCORE_STANDARD.md 与 scripts/evaluation-scores.ts 约束正式报告必须有披露日，仅主办方与独立机构快照允许凭已核实的留存日收录，拒绝观测早于发布的记录。
- src/preview/scores.ts 统一日期文案，ScoreBoard.vue、ScorePlot.vue 和 scripts/score-pages.ts 同步应用到成绩、导出和来源页，缺发布日期的快照不进入披露时间轴。tests/evaluation-scores.test.ts、tests/browser/layout.test.ts 覆盖日期优先级与手机来源回查。
- 逐行比对 5eac684f，保留 869 张卡、911 份报告、1642 张表、55703 行、113802 个值。669 份有披露日，另 242 份仅有快照留存日。

## 2026-12-31 · 按原始披露证据整理固定报告

- content/reports 中 paper-acl-60-60-results、paper-snips-nlu-results 用 ACL 原始收录的 PDF 校验值匹配；paper-openeqa-results 按 Meta 发布日核对初版表 2，paper-tvgbench-results 按 OpenReview 公开日核对表格数值。
- google/vendor-medcalc-bench-verified-results.json 改引 12 月 3 日公告的 4 组 16 个值；撤下公告未列的 AgentEHR rare、MedQA、MedMCQA 10 行。
- 移除 paper-snips-goo、paper-snips-chen、organizer-genebench-pro-results 三份缺对应公开日的固定报告共 36 行。前两份出版信息仅到年或月且 Chen 预印本成绩不同，第三份 PDF 的署期与模型时间冲突，未用其他载体日期代替。保留仍有来源的相关卡片。原件保存在 5eac684f。

## 2026-12-31 · 核对 240 份历史榜单快照

- content/reports 下 240 份主办方和独立机构榜单新增成对 seriesId、observedAt，不改成绩和披露日期。依据原始 URL、逐表采集清单及归档值序列比对，Epoch 另核对均值与标准误转换。78 份可在 12 月 29 日核查前归档对应，161 份在 12 月 30 日逐表复核归档 d43b317b 对应，CursorBench 4.0 按原记录使用 10 月 19 日留存日期。日期表达本站可证实的留存时点，不主张首次抓取或上游发布日。

## 2026-12-31 · 核对扩充后的浏览器展示

- tests/browser/layout.test.ts 更新 NL2Repo 四表八条实测和四个来源，检查 HumanEval 默认保持 EvalPlus 125 行且有四个来源、无任务选择器。DeepSeek V4 报告刷新验证 29 个表块，保留移动端回链和横向溢出检查。三项定向 Chrome 回归通过。

## 2026-12-31 · 区分同名成绩表并按来源校验

- src/preview/scores.ts 在同名时优先区分来源角色，再区分原表定位或不同配置，避免同一份报告多个表块在选择器中重名。tests/evaluation-scores.test.ts 分开断言 Terminal-Bench 实测与引用、EvalPlus 和 ClinSeek 原表范围，核对新增原表后各分项数值。38 项成绩测试通过。

## 2026-12-31 · 补录三份动态发布页并复核日期冲突

- Qwen4-Max 官网标值图、Qwen3.5 原表和 GLM-5.1 共增 241 行。GLM-5.1 原脚注明确非星号 HLE 为纯文本，31 和 52.3 改归 textAccuracy，分数不变。Z-TTS 快照 12 月 18 日早于 ZONOS3-Small 模型档案的 12 月 22 日，撤回该日期，保留待核。
- 涉及 content/reports 下 official-work360、qwen3-5-release、glm-5-1-release、organizer-ztts2-eval-results 的 JSON 文件。

## 2026-12-31 · 核对 Kimi 两份发布页内嵌数据，增加 163 行

- 分别解析 47 和 35 组数据，按原方法说明保留框架、工具、裁判和回退条件，区分复测和对照。
- 涉及 content/reports 下 kimi-k3-1-pro-release、vendor-kimi-code-bench-2-results 的 JSON 文件。

## 2026-12-31 · 补录 DeepSeek V4 基座及 R1 0528 对照

- 共 66 行，按原文保留基座名称与示例数，未将未独立发布的基座关联为推理版，未填缺测单元格。
- 涉及 content/reports 下 deepseek-v4-release、deepseek-r1-0528-model-card 的 JSON 文件。

## 2026-12-31 · 补录 EvalPlus 等 10 份成绩披露日

- 核对官方数据版本新增的具体模型行，Z-TTS 逐一对比原始数据，排除网页模板更新时间。
- 涉及 content/reports 下 evalplus-humaneval-base-chat、evalplus-mbpp-base-chat、organizer-bigym-2-results、organizer-compression-bench-wasm-1、organizer-nl4opt-results、organizer-olmocr-bench-results、organizer-orbia-results、organizer-physicianbench-results、organizer-zerobench-main-results、organizer-ztts2-eval-results 的 JSON 文件。

## 2026-12-31 · 补录 DeepSeek V3 论文两表 132 行

- 表 3、6 保留复测、自测与对照的来源角色，不从不完整的 DROP 尾数补值。
- 涉及 content/reports 下 2412-19437v1-release 的 JSON 文件。

## 2026-12-31 · 补齐 Google、Minish Lab 和 Hugging Face 三份原表的 26 行

- content/benchmarks/agentehr-bench/benchmark.json 增加百分制 F1，medmcqa/benchmark.json 追加未声明数据切分的原表百分数。PushT 分开记录 LeRobot 环境和对照方法。Google 披露日未采用网页修改时间。
- 涉及 content/reports 下 vendor-medcalc-bench-verified-results、vendor-minishlab-blink-rteb、vendor-pusht-results 的 JSON 文件。

## 2026-12-31 · 补录智谱 GLM-4.7 和 GLM-5 对照成绩

- 从官方发布页的表格数据核对 113 行对照，区分完整题集与纯文本，未将本家运行框架套给第三方。
- 涉及 content/reports 下 glm-4-7-release、glm-5-release 的 JSON 文件。

## 2026-12-31 · 保留 OmniDocBench 两期独立榜单

- 分别固定官方 12 月 17 日 45 行及 30 日 46 行，新增 content/models/kingdee/lingee-ocr-v1-1.json 记录对应新版。DT-OCR 未确认发布方时保留原表名。使用 tablesFor 检查新版优先且旧版可查。
- 涉及 content/reports 下 organizer-omnidocbench-results、organizer-omnidocbench-20261230 的 JSON 文件。

## 2026-12-31 · 核对 Sierra 21 份 τ²-bench 公开结果

- content/reports 下 tau2- 开头的 21 份 Sierra 报告固定至官方仓库对应文件版本，核对模型、评测方法及对应领域 pass^1 至 pass^4。以榜单公开加入、明确更正或 1.0.1 版公开日期记录，未采用路径中的日期。
- 依 https://github.com/sierra-research/tau2-bench/pull/794 更正 Claude 3.7 Sonnet、GPT-4.1、GPT-4.1 mini、o4-mini 四份论文结果。48 个值中 47 个变更，保留原条件与行标识。

## 2026-12-31 · 核对 11 份主办方成绩发布记录

- 按对应成绩出现的官方原表及榜单公告记录日期，保留旧榜版本，排除网页其他更新。
- 涉及 content/reports 下 organizer-blink-results、organizer-ebim-results、organizer-hotpotqa-results、organizer-hover-results、organizer-into-the-unknown-results、organizer-league-of-robot-runners-2024-results、organizer-livecodebench-results、organizer-perfrace-bench-results、organizer-rsi-infra-bench-preview-results、organizer-ui-vision-results、organizer-worldleague-results 的 JSON 文件。

## 2026-12-31 · 补录 Anthropic、Meta、Minish Lab 和 Moonshot 报告

- content/benchmarks/osworld-2-1/benchmark.json 增加严格完成率，区别部分奖励。按原始脚注区分复测、引用和工具，保留 RTEB 15 个子任务及 Kimi K2 Thinking 中不同来源的 Grok-4 分数。
- 涉及 content/reports 下 vendor-graphwalks-opus-4-8、vendor-memorybench-meta-results、vendor-rteb-results、kimi-k2-thinking-release 的 JSON 文件。

## 2026-12-31 · 补全三份 Qwen 原表中的 274 行对照与复测

- 按模型卡脚注区分 SWE-bench Pro 复测和引用，保留题集和难度。内容校验通过。
- 涉及 content/reports 下 qwen3-5-35b-a3b-release、qwen3-5-9b-release、qwen3-6-27b-release 的 JSON 文件。

## 2026-12-31 · 补录两份 Qwen 模型卡的 135 条对照

- 依据固定版本模型卡保留对照角色，按原文区分字幕及工具条件，未证实的版本不强行映射。
- 涉及 content/reports 下 qwen3-5-397b-a17b-release、qwen3-6-35b-a3b-release 的 JSON 文件。

## 2026-12-31 · 核定首批 18 份公开榜单日期

- 核对发布文件、原榜新增条目或终榜公告，仅写入 source.publishedAt，保持成绩和原始引用。TypeSafe 四表按公开日记录，区别于 9 月 28 日快照。
- 涉及 content/reports 下 officeqa-pro-v2-native、organizer-autoscientistbench-results、organizer-bullshitbench-v2-results、organizer-nyra-verbatim-speech-benchmark-results、organizer-qwenclawbench-results、organizer-rbench-gpt、organizer-rbench-qwen、organizer-roboeval-bimanual-challenge-results、organizer-runebench-results、organizer-short-story-results、organizer-small-overlapping-speech-bench-results、organizer-swe-polybench-verified-results、organizer-weirdml-v2-results、organizer-yc-bench-results、typesafe-agent-trace-observability、typesafe-customer-service、typesafe-invoice-processing、typesafe-security-incidents 的 JSON 文件。

## 2026-12-31 · 复核 LifeSciBench、Meta 和 OpenAI 发布原表

- content/reports/meta/meta-llama31.json 补 89 行，按原表保留 Base、Instruct 和多语言列及评分器。Multi-IF 增加第二指标后显式保留 score 为主指标。

- content/reports 下 organizer-lifescibench-results.json 依据 https://openai.com/index/introducing-life-sci-bench/ 当日链接的同一 PDF 核定 2026-06-17。
- content/benchmarks 下 aime-2024、aime-2025、mmlu、tau2-bench、multi-if、graphwalks、ifeval 的 benchmark.json 追加 reportedPercent。沿用原表百分数，不混入有专门采样定义、F1 或严格匹配的指标。
- content/reports/openai 下 vendor-mrcr-results.json、vendor-openai-internal-coding-results.json、vendor-graphwalks-gpt-5-5.json 补录 GPT-4.1、GPT-5、GPT-5.5 报告中可匹配的成绩，保留模型版本、工具、长度、对照角色及原始出处。

## 2026-12-30 · 核定 Pipecat 榜单版本

- content/reports/pipecat-daily/pipecat-202611.json 按官方 PR #76 公开并入新成绩的版本修正覆盖说明和披露日。按固定版本 d5eab32c 的 Results Summary 对照 27 行各 7 个指标，保留各行原测试条件和分值。累计补 30 份日期，311 份待核。

## 2026-12-30 · 补录厂商对照列和报告披露日

- content/reports 下 29 份报告按首发公告、论文或成绩表提交记录补 source.publishedAt。未采用抓取日、模型发布日期或普通网页更新日推算。LiveKit 的提交日早于部分参评模型公开日，继续留空。
- content/reports/deepseek/{deepseek-r1-0528-model-card,deepseek-v3-1-model-card,official-thu-researchmath}.json、openai/gpt-5-3-codex-release.json、moonshot-ai/kimi-k2-instruct-release.json 共增加 217 行，按证据区分自测、复测和对照，保留框架、原表位置及采样条件。
- content/benchmarks 下 aime-2024、aime-2025、gpqa-diamond、gsm8k、math-500、mmlu、supergpqa、tau2-bench 的 benchmark.json 补原表对应指标，避免把不同采样口径混排。tests/evaluation-scores.test.ts 核对新增记录及来源分组。
- 构建验证 869 项，3477 个静态页面，478 项单测通过。913 份报告中 312 份仍未核定准确日期。

## 2026-12-30 · 撤下无对应成绩的卡片，补入 Browser Use 两期原榜

- 撤下 content/benchmarks 中 aa-speech-to-speech-index-v2-0 browser-use-bench-v2-1-1 embodiedx floras-50 ispd26-buffering-sizing lifeworld scalarflow scienceagentbench-verified vbt 共 9 个目录。官网、论文和版本记录未提供可核实的匹配汇总分。删除五张关联卡（AA 初版、Big Bench Audio、Full Duplex Bench、Speech Agent Arena、τ-Voice）指向已撤 2.0 的关系及对应文字，复核既有主张并同步 review.json。
- 新建 browser-use-bench-v2-1 的 benchmark.json、review.json，content/reports/browser-use 下按 agents.json 与 python-agents.json 保存十月和十二月共 49 行。原 2.1.1 的任务 185 示范不挪用。src/preview/scores.ts 同系列有榜期时优先按该期排序。
- tests 下 benchmark-version-copy、case-studies、catalog-quality-gates、catalog-query、pr54-audit-regression 改用在库条目。478 项测试通过，撤下快照已另存，源码可通过 Git 恢复。

## 2026-12-30 · 合并已核定的同一版本原表

- content/reports 下 Arena、Artificial Analysis、Databricks、DeepSeek、FLORES-200、Harvey、Jiacheng Sang、Microsoft、PyM Studio、StepFun、Terminal-Bench、Zhanxun Liu 共 58 个输入文件按 16 份同版原始材料合并。保留每张表的 ID、原始路径定位、行、来源和指标。只有站点地址相同的动态数据未合并。
- 重跑基线逐项对账，106830 个旧值都能追溯。当前 911 份报告、1428 表块、53724 行、111723 项数值，868 张卡有分。341 份未确认披露日，含两份仅有观察日的官网榜。上一轮 48 项浏览器回归通过。
- 待核 9 张。ScienceAgentBench Verified、Browser Use 2.1.1、AA Speech-to-Speech 2.0 缺版本一致证据。ScalarFlow 的 AutoSim 表 2 是实验设置，FLORAS-50 未取到完整结果，LifeWorld 与 VBT 缺独立汇总。ISPD 2026 只核到获奖名单，EmbodiedX 记录为零社区提交。

## 2026-12-30 · 统一成绩索引与静态详情

- content/reports 下 terminal-bench、anthropic、deepseek、openai 新增 4 份报告 271 行，content/models/deepseek 补 Flash 0424。官网榜 137 行中 130 行附误差。Vals 与 Frontier Memory 报告补 1266 处误差，7 张卡片的 benchmark.json 及 Epoch 报告将 1159 个标准误并到对应均分。
- scripts/evaluation-scores.ts、content-pipeline.ts 校验机构目录、来源与表块并生成评测、模型和报告索引，拒绝旧目录。content-browser.mjs、content-maintenance.ts、verify-migration.ts 同步浏览、删除保护及盘点路径。
- scripts/score-pages.ts、postbuild.ts、verify-public-output.ts 生成模型、报告和可搜索目录，核对静态路径和站点地图。src/preview 下 ScoreBoard.vue、ModelEvidence.vue 提供报告和模型跳转，scores.ts 优先主办方快照，区分相对百分比。
- tests/evaluation-scores.test.ts、directory-maintenance.test.ts 和 browser/layout.test.ts 覆盖分榜计数、逐表对照、删除依赖、官方历史切换及跨页导航。MODEL_SCORE_STANDARD.md、README.md、README_ZH.md 改用报告格式与实际路径。
- 本机 478 项单测、11 项 Python 测试通过，构建 3525 页。逐值核验 106830 项旧值，标准误归位 1159 项，补入 6052 项新值，当前 111723 项，953 份报告中 357 份缺披露日（含两份快照）。未发布。

## 2026-12-30 · 补充 Fireworks SII 官网快照

- content/benchmarks/fireworks-specialized-intelligence-index/benchmark.json 定义分榜主指标、质量、Elo、金额、相对质量、费用与时长。content/reports/fireworks-ai/fireworks-sii-20261230.json 对照官网 12 月 30 日 JSON 的 135 个分榜，原表 2411 行中两项 rejected tasks 无成绩，仅保留说明。2409 行共 5781 项主指标、费用和耗时，按成员隔离。沿用卡片对 12 月 11 日资料的历史说明，不将新成绩回填旧日期。

## 2026-12-30 · 报告迁移基线与数据转换

- 采用 REPORT_MIGRATION_PLAN.md。以 e246658b 为基线，将 content/models 1,618 份模型按机构归档，将 content/benchmarks 下 1,276 份 evaluations 转为 content/reports 948 份报告。按披露方、时间及原文定位保留表块，缺日期的独立保留，补稳定行号与厂商角色。scripts/evaluation-scores.ts 改为仅从新目录投影。逐行回比全部 106,830 个值、条件、备注和模型，完全一致。类型检查通过。

## 2026-12-30 · 淡化共用误差棒并仅在悬停时显示正负数值

- 为减少详情图的文字和线条干扰，src/preview/ScoreErrorBar.vue 集中提供可配置的端帽宽度、描边宽度和不透明度，默认 5px、1px、65%，按实际上下界绘制的区间长度不变。src/preview/ScorePlot.vue 的横图和竖图常驻标签仅显示点值，收紧竖图留白，横图改用 SVG 描述以避免原生提示重复，悬停保留正负误差和区间。src/preview/scores.ts 缩小分数格式化的入参范围，主分数与上下界复用单位格式。tests/browser/layout.test.ts 校验两方向的点值、悬停提示、误差棒比例和 SVG 导出。未改首页、数据及存储格式。构建验证 951 页，478 项自动化测试及 3 项相关浏览器测试通过，另复核桌面深色和移动浅色截图。

## 2026-12-30 · 为详情横纵柱状图绘制原始误差范围

- 为解决原表已有 ± 而详情柱图只显示得分的问题，src/preview/scores.ts 优先使用 confidenceInterval 的原始上下界，缺少上下界时由 value ± uncertainty 计算，保留零误差，缺失时不补值。src/preview/ScoreBoard.vue 仅为详情柱图启用包含区间的刻度。src/preview/ScoreErrorBar.vue 共用 SVG 线段、端帽与主题描边，src/preview/ScorePlot.vue 统一竖图和横图的比例、标签避让、悬停范围与下载。首页不画误差棒，数据和两表格式不变。tests/score-interval.test.ts 覆盖零值、缺失、非对称和跨界范围，tests/browser/layout.test.ts 核查真实柱长、两端位置、悬停、下载和切表。Terminal-Bench 2.0 的 55 组及 DeepFinance 的 34 组已在本地对照，深浅主题、桌面与手机截图复核。严格类型检查、478 项自动化测试、47 项浏览器测试与 951 页构建通过。

## 2026-12-30 · 在成绩图和表格按模型查看跨报告来源

- src/preview/ModelEvidence.vue 新增按模型查出处的共用弹窗，按主办方优先列实测，另列不计入实测的报告对照和原链接。ScoreBoard.vue 与 ScorePlot.vue 仅在含对照数据时启用入口，支持选择模型、点击竖柱、横条及表格。scoreTasks.ts 在 Terminal-Bench 2.0 标明 Agent 和思考预算，scores.ts 复用报告简名并按行显示来源角色。tests/browser/layout.test.ts 增加窄屏跨报告切换和数量验证，点击得分避开斜标签包围盒。476 项自动化测试及 11 项 Python 测试通过，951 页构建正常。已有 45 项浏览器测试通过，新项修正点击定位后单独重跑通过。390px 下无横向溢出。

## 2026-12-30 · 试点收录 Terminal-Bench 2.0 官方论文与厂商对照

- content/benchmarks/terminal-bench-2/evaluations 下新增主办方论文初版表 2 的 55 组模型与 Agent 组合及原表 95% 置信半宽、Anthropic Opus 4.5 系统卡表 2.3.A 的 4 项自测与 3 项对照。该卡仅标注月份，不代填日。为原有智谱、Moonshot 和 Qwen 共 8 份报告的 17 项实测补稳定行标识和角色，按原表另收 43 项对照，不从自测列传播设置或推断复测。SCORE_GROUPS.csv 更新默认来源。tests/evaluation-scores.test.ts 核查官方 55 项、全卡 76 项实测、46 项对照以及 Claude Opus 4.5 的 5 项实测与 5 项对照。38 项测试通过。

## 2026-12-30 · 按稳定行标识区分模型实测和报告对照

- scripts/evaluation-scores.ts 增加厂商原表行级角色、来源引用校验和稳定的成绩键，按模型及评测将对照与转引放入 mentions，排除出实测、重放及排序。MODEL_SCORE_STANDARD.md 明确试点数据归属和查询规则。tests/evaluation-scores.test.ts 验证换序、跨报告查询、引用冲突、复测证据和双索引逐值核对。

## 2026-12-30 · 按四份历史论文的原表核准日期和参评名称

- content/benchmarks 下 3dsrbench 改引初版表 2 的 8 个模型和 40 个值，按论文更正网页三处名称，保留网页旧称。sealqa 改引初版表 1 的 15 项，数据卡误拼的 Qwen3 按论文全名关联既有 qwen3-235b-a22b，保留旧写法。mmmu-pro 采用初版表 1 共有 18 项，libero-plus 采用 v2 表 2 中已收录的 86 项，未补两项有争议的总分。SCORE_GROUPS.csv 同步 4 个出处。按版本历史核准本批日期并复核 136 份日期与原表，余 358 份未证实。全库成绩仍为 106725 个，模型反向索引由 46509 增至 46510。

## 2026-12-30 · 锁定七份主办方与 IBM 原始报告并归并同表展示

- content/benchmarks 下 BlenderWorld、FR-Bench PDF2MD、FrontierCutBench 改引主办方论文表 2，IBM Creative Layouts 与 DocLayNet v2 的 4 份数据按模型卡直接链接的技术报告表 5、6 定位，原始配置、列、模型与成绩保持不变。两个复测文件显式使用 tableId 对应同表自测，首图各显示 10 项并保留角色，标明模型卡未列的 Flash 配置及 Chandra 原名。SCORE_GROUPS.csv 同步本批与前批的 9 项定位。本轮原缺 494 份已核实 132 份，362 份没有可安全采用的日期。

## 2026-12-30 · 通过榜单更新日志确认四期公布时间

- content/benchmarks 下 BackOfficeBench、Vending-Bench 3 根据榜单正文的 Changelog 记录日期，并标明 Vending-Bench 3 仅收录前十项。FrontierSWE V2 逐值核对全部 29 个配置，对照 https://www.frontierswe.com/changelog 的 Gemini Helium 上榜记录。GDPx 官网切换全选后核对全部 33 项，用 https://gdpx.semianalysis.com/changelog 的 12 月 21 日综合榜记录，排除次日的网络安全单榜。

## 2026-12-30 · 保留厂商报告简名并同步成绩分组核对表

- content/benchmarks/*/evaluations 内 62 个有多份成绩来源的报告显式保留版本名称，避免从模型卡改引技术报告后下拉框仅剩厂商和日期。SCORE_GROUPS.csv 更新 53 条相符的代表原表链接和定位。重放全站 106,730 个展示位置，未发现同指标选项重名或可避免的全零默认分项。

## 2026-12-30 · 核对 SMT-COMP 结果公布和 AISLE 公开修订版

- content/benchmarks/smt-comp/evaluations 的五条赛道依据主办方宣布在 SMT Workshop 公布结果、7 月 25 日 Session 9 议程（https://smt-workshop.cs.uiowa.edu/2026/program.shtml）及同日五份成绩表交叉核实。content/benchmarks/aisle-ai-scientists-last-exam/evaluations 按原文件明示的公开快照 11 月 29 日修订版记录，区别 11 月 22 日模型批次。核对 2,138 个赛道值与 14 个实验值，未修改成绩。

## 2026-12-30 · 补核 15 份论文的原表与公开版本

- content/benchmarks 下 BiGym、Belebele、HaluEval、MedMCQA、Mind2Web、RoboCasa、SCITAB、VoxPopuli、SNIPS 两表、MultiHiertt、New Yorker、Clotho-AQA、KBL、HOIVG 的 evaluations 采用有版本日期的作者论文。核对表号、分值和比例单位，去掉旧版 PDF 的页码。TVGBench 的候选预印本数值不符，保留原文不填。

## 2026-12-30 · 固定四份可核验的正式发布包

- content/benchmarks 下 Ladder、FEV Text、ParseBench 2、OOLONG Pairs 的成绩文件引用正式版本。对照 GitHub Release 的 published_at，分别核对 README、两份 CSV、榜单 CSV 和报告共五份文件，确认与此前来源逐字节一致。仅记录所引发布包的公开日，无提交日期回填。

## 2026-12-30 · 核对 13 份 DeepSeek 公告图表与 J-tau 修订版

- content/benchmarks/*/evaluations 的 V3.2-Exp 八表、V3.1 四表和 R1-0528 的 Aider 改引带有对应实测数据的官方公告，V3.1 另标明模型卡配置版本。J-tau telecom 根据文首明确的实施修订说明和新版 16 项分数改引 8 月 17 日，去掉过期的待核提示。其余无法覆盖全部列的公告未套用。

## 2026-12-30 · 按五份厂商原表核实 38 个披露日期

- content/benchmarks/*/evaluations 的 Kimi K2 Thinking、K2.5、K3.1 Pro 和 GLM-4.7、5.1 改引官方技术博客。对照原文表格、嵌入的成绩列、发布日期和脚注，包括 K2.5 的 Terminal-Bench 关闭思考说明。保留自家模型范围、条件、分数与原始批次 ID，旧模型卡链接保留在变更历史。

## 2026-12-30 · 将 27 份 DeepSeek 披露定位到有日期的原始技术报告

- content/benchmarks/*/evaluations 中 DeepSeek-V3 16 份、R1 11 份改引作者技术报告 v1 的表 3、6 和表 4、5，分别使用 2024-12-27 和 2025-01-22。按原论文更正基座表定位中的 EM 等标记，保留原有条件、指标、数值与模型，旧模型卡地址可由本提交前版本追溯。此处没有推定模型卡上线日期。

## 2026-12-30 · 核实 17 份论文成绩的版本日期

- content/benchmarks 下 CALVIN、ClawGym、DAVIS、FLORES 等 16 张卡片的 17 份 evaluations 固定 arXiv 论文版本与表格位置，按对应版本记录 publishedAt，保留页码。核对论文版本历史、表格与模型时间，逐文件断言成绩行未变。此日期仅表示所引版本。

## 2026-12-30 · 原表选择器使用短标题并区分选择数量

- src/preview/scores.ts 统一选择简名、模型卡名称、分项和来源日期，重名仅追加角色，详情完整定位保留在来源链接；ScoreBoard.vue 适配窄屏换行并标明已选数量。MODEL_SCORE_STANDARD.md 记录可选 name。Terminal-Bench、DataAnalyticsBench、AMI、BEHAVIOR、Build-a-Chip、RBench 与 τ² 的 36 份披露补充明确短标题。全量 114 张多表卡、106730 个展示位置无同指标选项重名，类型检查通过。

## 2026-12-30 · 复用原始测量还原主榜与对照列

- scripts/evaluation-scores.ts、src/preview/{scores.ts,scoreTasks.ts,ScoreBoard.vue,ScorePlot.vue} 新增单跳展示引用，只投影分值，原表链接与引用出处均可查。dataanalyticsbench 的 11 月对照表、12 月主榜及 countbenchqa 的原始 JSON 增加稳定行号或引用。逐行比对 Plotly 的 76 条，主榜恢复 16、24、33、47 四个位置。CountBenchQA 表 4 恢复 81.9 的对照列。同步两份规范及 tests/evaluation-scores.test.ts，37 项测试通过。

## 2026-12-30 · 本地预览 PR #196

- 以 46641322 的 dist 构建启动 http://127.0.0.1:5196/，保留 5189 旧实例，便于对照。Chrome 验证首页与三张详情页可打开，LiveCodeBench Pro 默认 Easy，Terminal-Bench 2.0 按原表分组，DataAnalyticsBench 当前展示 72 条。仅本地更新 UPDATE_LOG.md，未改代码、成绩或部署。

## 2026-12-30 · 删除配置备注解析与重复投影

- 阶段 6。scripts/evaluation-scores.ts 只读结构化条件，去除重复配置字符串。src/preview/scores.ts、scoreTasks.ts 按需格式化条件，备注恢复完整呈现。tests/evaluation-scores.test.ts 验证备注不能改变身份，36 项通过。MODEL_SCORE_STANDARD.md 与 SCORE_TABLE_PROPOSAL.md 明确现行规则和设计原稿边界。阶段 5 最终新增 253 个披露日期（239 份论文和 14 份报告），其余 494 份仍留空。内容校验通过 877 卡、1,212 样例、22 报告。

## 2026-12-30 · 核实论文披露日第 10 组（14 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-elaipbench-codex-agents、paper-financemath-codex-agents、paper-gisa-codex-agents、paper-industryor-codex-agents、paper-insightbench-codex-agents、paper-matscibench-codex-agents、paper-medagentsbench-codex-agents、paper-mortarbench-codex-agents、paper-multihiertt-codex-agents、paper-scitab-codex-agents、paper-sstqa-codex-agents、paper-stark-codex-agents、paper-test-of-time-codex-agents、paper-agentforgetbench-results。

## 2026-12-30 · 核实论文披露日第 9 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 vendor-ami-meeting-corpus-results-table-9、vendor-ami-meeting-corpus-results、vendor-retest-ami-meeting-corpus-results、vendor-chime-6-results、vendor-retest-chime-6-results、vendor-librispeech-results、vendor-retest-librispeech-results、paper-maniskill2-results、paper-snips-pan、paper-sugarcrepe-results、paper-robovqa-results、paper-physics-iq-verified-results、paper-locomujoco-results、paper-robocoliseum-season-1-results、paper-shellbench-results、paper-autoformbench-results、paper-deltascience、paper-nl2repo-pro、paper-strongreject-results、vendor-retest-shift-crash-results、vendor-shift-crash-results、paper-biomni-eval1-codex-agents、paper-chembench-jablonka-codex-agents、paper-crag-codex-agents、paper-earth-bench-codex-agents。

## 2026-12-30 · 核实论文披露日第 8 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-beyondarena-results、paper-switchlingua-results、paper-robodojo-results、paper-voxenes-2026-results、paper-inferencebench-results、paper-handbook-md-results、paper-labbench2-results、paper-rle-bench-results、paper-ffasr-leaderboard-results、paper-compmat-bench-results、paper-ke-semanticvad-bench-results、paper-smart-turn-bench-results、paper-humanitys-sixth-sense-results、paper-roboquest-results、paper-opendecisions-results、paper-embodied-playground、paper-embodiedlab-results、paper-rtaste-results、paper-memharmbench-results、paper-dexarena-results、paper-safe-teen-results、paper-culturalcrosswords-results、paper-everydaybench、paper-medguardbench-results、paper-posteriorbench-transluce-results。

## 2026-12-30 · 核实论文披露日第 7 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-wild-omnidocbench-results、paper-mdpbench、paper-cua-world、paper-speed-bench-results、paper-bankertoolbench-results、paper-linuxarena-results、paper-mmeb-v3、paper-sparkle-bench-results、paper-mls-bench-results、paper-benchcad-results、paper-exploitgym-results、paper-strable-results、paper-eva-bench-results、paper-exploitbench-results、paper-saas-bench-results、paper-omni-streaming-eval-results、paper-voices-in-the-wild-bench-results、paper-finebench、paper-vla-replica-results、paper-agents-last-exam-results、paper-simple-embodied-results、paper-weavebench-results、paper-coffeebench-results、paper-mortarbench-results、paper-osworld-2。

## 2026-12-30 · 核实论文披露日第 6 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-robotarena-infinity-results、paper-oolong-results、paper-thaiocrbench-results、paper-prbench-results、paper-cimemories-results、paper-av-speakerbench-results、paper-finch-finworkbench-results、organizer-speechfc-eval-results、paper-rlm-longcot-mini、paper-rlm-oolong、paper-longbench-pro-results、paper-mem-gallery-results、paper-vidore-v3-results、paper-anyviewbench-results、paper-groundedinter-results、paper-swe-contextbench-results、paper-gisa-results、paper-gamedevbench-results、paper-zoombench-results、paper-memoryarena-results、paper-refvie-bench-results、paper-posttrainbench-results、vendor-cohere-tiny-aya-global、vendor-retest-cohere-tiny-aya-global、paper-visbrowse-bench-results。

## 2026-12-30 · 核实论文披露日第 5 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-online-mind2web-results、paper-chartqapro-results、paper-ewmbench-results、paper-hiddenbench-results、paper-robofac-results、paper-ocr-reasoning、paper-viewspatial-bench、paper-mmsi-bench-results、paper-mmsu、paper-finance-reasoning、paper-shade-arena-results、paper-instructttseval-results、paper-robotwin-2-results、paper-mindcube-results、paper-proactivevideoqa-results、paper-mcif-results、paper-sstqa-results、paper-mmsearch-plus-results、organizer-gaia2-results、paper-earth-bench-results、paper-easy-turn-testset-results、paper-open-asr-leaderboard-results、paper-warc-bench-results、paper-elaipbench-results、paper-matscibench-results。

## 2026-12-30 · 核实论文披露日第 4 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-insightbench-results、vendor-countbenchqa-results、paper-realsi-results-retest、paper-realsi-results、paper-toolsandbox-results、paper-cybench-results、paper-longbench-cite、paper-truematch-results、paper-kalahi-results、paper-maniskill3-results、paper-kor-bench、paper-agentharm-results、paper-longmemeval-results、paper-milu、paper-hot3d-results、paper-egoplan-bench2、paper-comprecap-results、paper-vsi-bench-results、paper-ocrbench-v2-results、paper-medagentbench、paper-embodiedbench-results、paper-wmt24pp-results、paper-toolret-results、paper-full-duplex-bench-results、paper-medagentsbench-results。

## 2026-12-30 · 核实论文披露日第 3 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-musr-results、paper-followbench-results、paper-financemath-results、paper-gpqa-results、paper-gaia-results、paper-vbench-results、paper-vstar-bench-results、paper-webvoyager-results、paper-colosseum-results、paper-locomo-results、paper-kormedmcqa、paper-humanoidbench-results、paper-jailbreakbench-results、paper-ruler-results、paper-osworld、paper-stark-results、paper-industryor-results、paper-detailcaps-4870-results、paper-or-bench-results、paper-afrimmlu-results、paper-crag-results、paper-ctibench-results、paper-test-of-time-results、paper-agentdojo-results、paper-cv-bench-results。

## 2026-12-30 · 核实论文披露日第 2 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-contractnli-results、paper-scanqa、paper-chartqa、paper-repcount-a-results、paper-doclaynet-results、paper-bi-dexhands-results、paper-ocwcourses-results-retest、paper-ocwcourses-results、paper-vima-bench-results、paper-sqa3d-results、paper-armbench-results、paper-api-bank-results、paper-vendor-api-bank-results、paper-aloha-results、paper-pope-results、paper-toto-results、paper-optiguide-results、paper-bluex-results、paper-roborefit-results、paper-legalbench-results、paper-longbench、paper-rgb-rag-benchmark-results、paper-swe-bench-results、paper-geneval-results、paper-habitat-3-results。

## 2026-12-30 · 核实论文披露日第 1 组（25 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。按各 URL 的 arXiv 版本查 /abs/ 对应 citation_online_date 并比对版本历史。无版本链接仅接收仅有 v1 的记录。 变更文件（省略 .json）为 paper-charades-results、paper-sciq-results、paper-r2r-results、paper-tum-vi-results、paper-textvqa-results、paper-social-iqa-results、paper-publaynet-results、paper-clinc150-results、paper-anli-results、paper-alfred-results、paper-banking77-results、paper-path-vqa-results、paper-chime-6-results、paper-euroc-mav-results、paper-medqa-results、paper-rxr-results、paper-hover-results、paper-mtedx-results、paper-suctionnet-1billion-results、paper-spgispeech-results、paper-aishell-4-results、paper-nisqa-speech-quality-corpus-results、paper-gigaspeech-results、paper-robomimic-results、paper-finqa。

## 2026-12-30 · 核实报告披露日第 1 组（14 份）

- 阶段 5。只修改 content/benchmarks 对应 evaluations 的 source.publishedAt，不改成绩、模型日或条件。核对原始 PDF 首页、文章署名日期或文章发布时间元数据。Kimi K3.1 Pro 见 https://www.kimi.ai/blog/ 技术文章索引。 变更文件（省略 .json）为 organizer-aa-paperpusher-results、vendor-cryoanalysisbench-results、official-cve-rediscovery、organizer-frontierml-synthetic-sciences-results、official-kimi-business-operation、official-kimi-financial-modeling、official-kimi-financial-research、official-kimi-hallu-bench、kimi-k31-osworld-2-1、official-putnam-2026、organizer-six-easy-tasks-results、organizer-spreadsheetbench-v2-verified-results、kimi-retest-xdev-bench-hard、official-xdev-bench-hard。

## 2026-12-30 · 首页详情与导出按原表选取同一组成绩

- 阶段 4。src/preview 的 scores.ts、scoreTasks.ts 统一原表和分项选择，CardScores、ScoreBoard、ScorePlot 共用结果，导出注明收录范围与证据。FMR 对齐同表定位，CountBenchQA 与 DataAnalyticsBench 说明缺口。同步 MODEL_SCORE_STANDARD.md、SCORE_GROUPS.csv 和 tests 下 evaluation-scores、browser/layout 用例。867 张有成绩卡中 114 张至少一项可切换原表，106,725 项均可达，原表内无重名选项或可避免的首项全零。36 项测试通过。

## 2026-12-30 · 显式关联同表角色并拆分 Whisper 两种解码

- 阶段 4。scripts/evaluation-scores.ts、MODEL_SCORE_STANDARD.md、tests/evaluation-scores.test.ts 约束 tableId 单跳，核对来源、条件、卡片和角色，36 项通过。content/benchmarks 下 29 份同表复测指向对应自测，不合并文件或来源。AMI 的 vendor-ami-meeting-corpus-results 行 0–19 保持 ID，20–39 对应同名前缀加 -table-9 的 0–19；表 8 的 28 行复测与 20 行自测对齐。多张表或定位不清继续分开。

## 2026-12-30 · 纠正 MAI Figure 10 三列的分项名

- 阶段 4。mai-held-out-math、mai-held-out-qa、mai-held-out-stem 各自 evaluations 内自测及复测两份 JSON。依照各文件 Figure 10 定位，更正复制的 Held-Out Code 分项，保留原数值。

## 2026-12-30 · 迁移实验条件第 10 组（tvgbench 至 zerobench-main）

- 阶段 3。content/benchmarks/*/evaluations/ 下 11 份披露，共 397 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 paper-tvgbench-results、vals-vals-finance-index-1229、vals-vals-index-1229、vals-vals-index-v2-2-1229、independent-vials-aa-results、vals-vibe-code-bench-1-100-1229、organizer-vibe-code-bench-v1-1-1-results、organizer-voice-code-bench-results、paper-wandr-results、organizer-worldleague-results、organizer-zerobench-main-results。

## 2026-12-30 · 迁移实验条件第 9 组（scicode 至 tonebench）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 446 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 independent-aa-scicode、organizer-scicode-verified-results、organizer-sealqa-results、paper-shellbench-results、organizer-short-story-results、epoch-simpleqa-verified-simpleqa-verified、organizer-skillsbench-1-1-leaderboard、organizer-spatialbench-verified-results、paper-spgispeech-results、organizer-spreadsheetbench-v2-verified-results、paper-strable-results、paper-swe-bench-results、paper-swe-contextbench-results、paper-tabarena-results、independent-tau-banking-voice-aa-results、independent-tau-entity-aa-results、independent-tau-voice-results、independent-tau-voice-2-0-aa-results、paper-tau3-banking-results、vals-tax-agent-bench-1229、independent-tinkerbench-results、organizer-tonebench-results。

## 2026-12-30 · 迁移实验条件第 8 组（medscribe 至 robotrack-bench）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 434 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 vals-medscribe-1229、paper-mind2web-results、independent-mka-results、independent-mlcr-aa-results、paper-mls-bench-results、independent-aa-mmlu-pro、organizer-modal-bench-results、vals-mysterymechanism-1229、paper-officeqa-pro-results、organizer-olmocr-bench-results、organizer-omni-extract-bench-results、organizer-omnidocbench-results、organizer-omniparsebench-results、organizer-open-tts-leaderboard-results、paper-open-universal-arabic-asr-leaderboard-results、paper-optiguide-results、organizer-pcb-gym-results、paper-pcbworld-bench-results、pipecat-202611、organizer-pmpp-hard-results、paper-realdocbench-results、organizer-robotrack-bench-results。

## 2026-12-30 · 迁移实验条件第 7 组（kor-bench 至 medcode）

- 阶段 3。content/benchmarks/*/evaluations/ 下 16 份披露，共 437 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 paper-kor-bench、vals-legal-research-vals-1229、vals-legal-research-vals-v2-1229、organizer-legalreasonbench-results、organizer-lhtb-terminus-2、vendor-librispeech-results、vendor-retest-librispeech-results、organizer-liveav-bench-results、organizer-liveworldbench-results、independent-aa-math-500、qwen3-5-35b-a3b-mathvision、qwen3-5-397b-a17b-mathvision、qwen3-5-9b-mathvision、qwen3-8-max-mathvision、paper-medagentbench、vals-medcode-1229。

## 2026-12-30 · 迁移实验条件第 6 组（harness-leaderboard 至 itbench-aa）

- 阶段 3。content/benchmarks/*/evaluations/ 下 20 份披露，共 538 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 harness-leaderboard-v0-1-25、harness-ties-0122、independent-harvey-lab-results、organizer-harvey-lab-results-tenet-open、independent-harvey-lab-aa-v1-1-results、organizer-harvey-lab-contracts-results-tenet、independent-aa-healthbench、independent-aa-healthbench-professional、paper-hiddenbench-results、vals-hlab-vals-v1-1-1229、independent-aa-hle、qwen3-5-35b-a3b-hle、qwen3-5-397b-a17b-hle、qwen3-8-max-hle、paper-hscodecomp-results、independent-aa-ifbench、paper-include-results、paper-inferencebench-results、paper-insightbench-results、independent-itbench-aa-results。

## 2026-12-30 · 迁移实验条件第 5 组（gamedevbench 至 gpqa-diamond）

- 阶段 3。content/benchmarks/*/evaluations/ 下 7 份披露，共 477 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 paper-gamedevbench-results、independent-gdp-pdf-results、organizer-gdpval-aa-v2-1-results、vendor-genebench-pro-results、paper-gpqa-results、epoch-gpqa-diamond-gpqa-diamond、independent-aa-gpqa-diamond。

## 2026-12-30 · 迁移实验条件第 4 组（datacenterbench-tier-1 至 frontierphysics）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 478 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 organizer-datacenterbench-tier-1-results、paper-deepshop-results、paper-dense200-results、paper-detailcaps-4870-results、paper-ebench、paper-egoplan-bench2、independent-enterpriseops-gym-aa-results、paper-eva-bench-results、vals-excel-emb-1229、vals-excel-emb-v1-1-1229、paper-facts-parametric-results-retest、vals-finance-agent-1229、vals-finance-agent-v2-1-1229、paper-finebench、paper-finqa、independent-frontiercode-1-1-main-results、independent-frontiercode-aa-2-0-results、epoch-frontiermath-frontiermath、epoch-frontiermath-tier-4-frontiermath、epoch-frontiermath-tier-4-v2-frontiermath-v2-tier-4、epoch-frontiermath-tiers-1-3-v2-frontiermath-v2-tiers-1-3、independent-frontierphysics-results。

## 2026-12-30 · 迁移实验条件第 3 组（chess-puzzles 至 cybergym-e2e）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 416 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 epoch-chess-puzzles-chess-puzzles、organizer-chexpert-results、paper-chime-6-results、vendor-chime-6-results、vendor-retest-chime-6-results、paper-chinese-ecomqa、paper-vendor-retest-chinese-ecomqa-results、vals-code-migration-1229、vals-code-migration-v1-1-1229、independent-code2video-aa-results、paper-codeactionbench-results、paper-compmat-bench-results、organizer-compression-bench-wasm-1、paper-crit-bench-results、independent-critpt-results、independent-critpt-v2-results、vendor-cryoanalysisbench-results、paper-culturalriddles-results、official-cve-rediscovery、independent-cwe-bench-v1-results、organizer-cyberbench-patch-v1-1-results、independent-cybergym-e2e-results。

## 2026-12-30 · 迁移实验条件第 2 组（arc-agi-2 至 charxiv）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 340 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 organizer-arc-agi-2-results、organizer-arc-agi-3-results、arena-text-20261228-arena-creative-writing、arena-text-style-control-20261228-arena-creative-writing、independent-atlas-finance-aa-results、organizer-audio-decision-bench-results、organizer-autoform-hard-results、organizer-automationbench-aa-1-5-results、qwen3-5-35b-a3b-babyvision、qwen3-5-397b-a17b-babyvision、qwen3-5-9b-babyvision、qwen3-8-max-babyvision、paper-beyondarena-results、organizer-bhl-ocr-eval-results、organizer-bluejay-callm-whitepaper、results-bluejay-callm-1229、paper-browsecomp-plus-results、organizer-browsecomp-v3-results、paper-casablanca-results、paper-charades-results、paper-chartqa、qwen3-8-max-charxiv。

## 2026-12-30 · 迁移实验条件第 1 组（aa-3d 至 ami-meeting-corpus）

- 阶段 3。content/benchmarks/*/evaluations/ 下 22 份披露，共 420 行原备注配置。按专用条件、附加实验设置与计分或范围证据分别整理，避免说明文字参与测量身份。对照 837ef36f 全量双向索引，原值、对象、单位、来源不变。涉及文件（省略 .json）为 organizer-aa-3d-results、organizer-aa-3d-v2-0-results、organizer-aa-analyst-agent-results、organizer-aa-briefcase-results、organizer-aa-cyber-index-results、organizer-aa-image-editing-results、organizer-aa-image-t2i-results、organizer-aa-inboxbench-results、organizer-aa-intelligence-index-v5-1-1-results、organizer-aa-lcr-results、organizer-aa-omniscience-results、organizer-aa-aa-personalitybench、organizer-aa-tts-provider-voice-results、organizer-aa-video-editing-v1-2-results、organizer-aa-video-i2v-results、organizer-aa-video-t2v-results、organizer-aa-wer-results、paper-afrimmlu-results、paper-agents-last-exam-results、independent-aa-aime-2025、vendor-ami-meeting-corpus-results、vendor-retest-ami-meeting-corpus-results。

## 2026-12-30 · 迁移六份试点并核对 Epoch 原始运行

- 阶段 2。content/benchmarks 下 AA AgentPerf、AgentEHR、CLINC150、DocOps、RealPDEBench 和 SWE Verified 的 Epoch 披露。原地整理 960 行，保留另 24 行，653 个点位只作证据。按 https://epoch.ai/data/benchmark_data.zip 的 swe_bench_verified.csv 核实两次 GPT-5.1 high。tests/evaluation-scores.test.ts 锁定编号、均值和标准误。先内存对照后落盘，3,936 个值与模型索引对齐，35 项测试通过。

## 2026-12-30 · 校验结构化配置与可追溯的独立运行

- 阶段 1。MODEL_SCORE_STANDARD.md、scripts/evaluation-scores.ts 定义 configuration 和行级 runId，避免按备注顺序或运行日期误判，迁移期间继续读取旧备注。tests/evaluation-scores.test.ts 覆盖重排、条件冲突、缺号与同号，35 项通过。

## 2026-12-30 · R5 分阶段实施基准

- 收录 SCORE_TABLE_PROPOSAL.md，保留评审结论及六文件对账范围。初期先验证配置与执行身份，之后逐批推进，不把评审数字作为永久白名单。

## 2026-12-30 · 合并卡片审核与成绩展示

- UPDATE_LOG.md 保留两侧记录。核对自动合并的 content/benchmarks/mls-bench/benchmark.json 和 tests/browser/layout.test.ts，沿用 #195 的同指标分组和本分支的核验与样例展示规则。

## 2026-12-30 · Workspace-Bench Lite 任务图本地预览

- 在 `content/benchmarks/workspace-bench-lite/assets/images/workspace-bench-figure-5.png` 保存论文 v1 的 Figure 5 原图，帮助读者对照任务 107 的文件依赖和评分细则。
- 同目录 `samples.json` 通过已有图片组件展示原图，补充中文替代文本、含评分参考的图注、作者、来源和 CC BY 4.0 许可。保留原题节选，支持点击放大。
- 同目录 `benchmark.json` 和 `review.json` 同步原图使用范围并重新核对内容指纹。独立工作区附件不在转载范围内，未修改其他卡片或成绩。

## 2026-12-30 · 通过原版任务清单核对论文图示编号

- content/benchmarks 下的 medagentbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补充作者固定提交，匹配论文图 2(a) 对应的任务 ID。未复制病例信息，权利范围继续待核。

## 2026-12-30 · 按首发协议和固定 CSV 修正 FACTS 题量说明

- content/benchmarks 下的 facts-parametric。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。删除未能重现的旧榜单数字，保留首发公开与私有划分和实际下载版本，旧说法的核查过程记在审核文件。

## 2026-12-30 · 补核公开元数据并固定双臂评测许可版本

- content/benchmarks 下的 linuxarena roboeval-bimanual-challenge。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对公开主任务元数据，RoboEval 许可固定到 4f16f335，文件内容一致。

## 2026-12-30 · 对照导航原始包、双臂演示和 HARD-51 计分依据

- content/benchmarks 下的 r2r-vlnce roboeval-bimanual-challenge swe-bench-pro-v2-hard。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。逐项对照运行编号与轨迹、原版视频和两帧图像。核实 HARD-51 作者报告的 51 条参考和空补丁对照结果，未复跑任务。

## 2026-12-30 · 清理十份已过期的一次性校验输出

- 移除 artifacts 目录下 2026-10-08 的 aihot-browser-validation、aihot-extra-ui-validation、all-cases-coverage、all-cases-validation，2026-10-09 的 raw-data-summary、raw-data-validation，以及 citation-placement-validation、citation-validation、content-migration-check、uiux-fixes-validation 十份 JSON。旧报告对应早期 49 或 151 张卡片迁移和当时页面快照，无当前引用。保留采纳记录、原始来源、许可与现行测试。

## 2026-12-30 · 核对 HLE 论文第六页原始示例

- content/benchmarks 下的 hle。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。同步 samples.json 论文原始出处，核对第十一版第六页公式和文字。

## 2026-12-30 · 将三份逐帧核验结论归入各卡样例字段

- content/benchmarks 下的 behavior-1k calvin rlbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。上次提交只记录检查步骤，本次将对应样例结论与原件引用写入三张卡的审核文件，复用字段仍待核。

## 2026-12-30 · 核实 RoboVQA 官方分片与镜像范围

- content/benchmarks 下的 robovqa。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。对照官方目录中 175 份训练、9 份验证分片，核实十类任务与镜像的一百份视频分卷和六份 JSON。

## 2026-12-30 · 核实三张具身卡的固定回合、视频和标注

- content/benchmarks 下的 behavior-1k calvin rlbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。从验证归档取原始数组、对照两个视频全部 582 帧及九张截图，确认轨迹与标注编号差异。三卡均保留未确认的上游授权。

## 2026-12-30 · 交叉核对 FEV 数据许可及两份公开任务记录

- content/benchmarks 下的 fev-bench hle when2call。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按数据卡与 BEA 声明核对权利范围，复查 HLE 题量变化和 When2Call 排除记录，HLE 样例待核。

## 2026-12-30 · 复核 B 组模型卡与公开推理案例

- content/benchmarks 下的 agentehr-bench conceptual-reasoning-index。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。交叉核实 Common 和 Rare 的 F1 指标及 setting030 两行评分。

## 2026-12-30 · 复核 A 组三份媒体与文档原始记录

- content/benchmarks 下的 omni-extract-bench robocasa robovqa simpler。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。比对 Omni 30 页和标注、Simpler 两份视频、RoboCasa 片段首尾及 RoboVQA 元数据，保留授权和分片规模缺口。

## 2026-12-30 · 追溯授权原帖、合同问答和原始演示

- content/benchmarks 下的 bright legalbench real-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。同步修正三份 samples.json 的出处和许可。BRIGHT 三条原帖均为 CC BY-SA 4.0，合同问答 CC BY 4.0，REAL 的作者站点原视频逐字节复核。

## 2026-12-30 · 比对公开无害控制记录与仿真轨迹

- content/benchmarks 下的 jailbreakbench maniskill3。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对第 201 行全部十二字段以及 105 步 HDF5 与两段视频。控制记录上游授权仍待核。

## 2026-12-30 · 二次核查 A 组原始帧、报告与图例

- content/benchmarks 下的 colosseum de-novo-binder-design-24h eva-multilingual。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。抽核 Colosseum 第 0、47、94 帧，核对系统卡第 207、251 页统计及 EVA 原图，未确认的授权仍保留。

## 2026-12-30 · 按完整快照重算 olmOCR 检查数与评分口径

- content/benchmarks 下的 olmocr-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对七份 JSONL、全部 PDF 目录与默认基础检查分组，保留两个原 PDF 的授权待核。

## 2026-12-30 · 核实 LocoMuJoCo 两份媒体和 Workspace-Bench 原图

- content/benchmarks 下的 locomujoco workspace-bench-lite。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。逐字节对照固定提交及站内文件，并核对论文原图第 5 条与任务 107 的交付文件。

## 2026-12-30 · 退役首次 75 张候选复审工具

- 移除 package.json 的 content:reaudit-check、scripts/validate-reaudit-candidates.ts 和 artifacts/content-pre-reaudit/benchmarks 下 75 份旧快照。旧命令要求本地候选文件与固定名单完全一致，所有 ID 现均有独立审核记录，改用 content review-status 和 validate。旧快照仍可从 687dde78 取回，不动现行卡片和本地研究档案。

## 2026-12-30 · PR 194 全库复核与验收

- 对比 fe60529b，469 张历史卡均更新 review.json，385 张完整通过，84 张共 106 项待核。原 1729 项缺口解决 1623 项。剩余涉及许可 56、样例 31、指标 6、数据说明 6、数据访问 5、任务条件 2。使用 npm run content -- review-status 查看实时清单。
- 全库共 877 张，793 张七项通过。对比 1254 条样例 ID 和 raw 字段均不变，未修改模型或成绩表。仅本次站点发布副本暂缓 19 张卡的 50 条样例，核查 dist 实际保留 1204 条，19 个对应样例文件均未输出。
- 在独立工作区以 #193 提交为对照验证 135ec5ec。内容校验、类型检查、生产构建通过，核对 951 个静态页面及 404。项目测试 471 项、系统 Chrome 布局 42 项、Python 11 项通过。本次汇总仅修改 UPDATE_LOG.md，尚未合并、部署或执行主分支 CI。

## 2026-12-30 · 使用通用混合媒体组件验证间距

- tests/browser/layout.test.ts 改用 Colosseum 已公开的指定回合和 Meta-World 验证图注间距。LIBERO 首条使用专用交互播放器，不经过待测组件。

## 2026-12-30 · 许可待核的详情页保留任务与来源

- src/views/DetailView.vue 在无可发布样例和专题时展示有引用的任务说明、访问原因与获取入口，避免误报未收录。
- tests/browser/layout.test.ts 增加待核说明及零公开记录断言；混合媒体间距改用仍公开的 LIBERO 和 Meta-World，RLBench 轨迹授权待核。

## 2026-12-30 · 按来源复核 C13 组七张评测卡片

- content/benchmarks 下的 cwe-bench-v1 cybergym-e2e cyscenariobench deeprsi design-arena ebr-bench fev-text。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。仅核对安全评测公开统计与发布范围，区分其他卡的官网描述、原始场次和数据授权。Design Arena 原始页面及 EBR 引文许可仍待核。

## 2026-12-30 · 清理中文维护指引

- README_ZH.md 移除旧名单和摘要更新步骤，改为逐字段核查、同步日期和待核材料的发布规则。

## 2026-12-30 · 修复 RoboDojo 实例来源并纠正 CREF 归档许可

- content/benchmarks 下的 cref-live robodojo。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。两张卡同步检查 samples.json。RoboDojo 引用改至实读的同一回合官方修订。CREF 区分美国劳工统计局原数据与预测归档自定义条款，移除未证实的 CC BY 4.0，许可和原始预测仍待核实。

## 2026-12-30 · 对照 GAO 原文及 Figshare 版次许可复核两张卡

- content/benchmarks 下的 longbench-cite matbench-discovery。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对引文来源、两份压缩文件、DFT 真值与版次授权。

## 2026-12-30 · 按来源复核 C12 组七张评测卡片

- content/benchmarks 下的 real-bench realsi rle-bench roboarena robocasa robodojo roboeval。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 RoboDojo 视频及轨迹和 RoboEval 的演示许可，历史链接或授权未核实的字段保留原因。

## 2026-12-30 · 按来源复核 C14 组七张评测卡片

- content/benchmarks 下的 agentharm aloha apex-agents-1-1 audio-decision-bench biomysterybench cve-rediscovery cybench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 ALOHA 两份分片摘要、音频首条和受控任务公开元数据。保留无法取得的版本证据和未核实例。

## 2026-12-30 · 交叉复核四项任务的原始图像和轨迹

- content/benchmarks 下的 cv-bench robotwin-1 roboquest ladder。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补全原始引用，逐字节核对 CV-Bench 两图、RoboTwin 预测图、RoboQuest 演示及 LADDER 三套运行文件。

## 2026-12-30 · 补核 FLORAS-50 公开测试样例

- content/benchmarks 下的 floras-50。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。比对多语测试集首条阿拉伯语音频、转录和空译文摘要。

## 2026-12-30 · 补核四项原始记录、目录与论文图

- content/benchmarks 下的 evt-bench crosby-redlinebench rxr lifeval。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。解压多语路径与三份追踪任务，核实合同任务分组与标准文本末尾空格，比对 LifeVal 论文图。

## 2026-12-30 · 按来源复核 C11 组七张评测卡片

- content/benchmarks 下的 humanoidbench hym140 inferencebench itbench-aa jobbench legalreasonbench libero-max。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 LegalReasonBench 固定 15 行与官网，纠正附件数与罚分项混淆，实际罚分项 36。

## 2026-12-30 · 按来源复核 B14 组七张评测卡片

- content/benchmarks 下的 robotarena-infinity rws-mgate short-story spatialbench-verified strongreject swe-marathon-v1-2 yc-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。复核最后七张 B 组卡，短例或提示的再发布许可缺口保持待核。

## 2026-12-30 · 复核 A15 组最后五张卡片

- content/benchmarks 下的 parsebench-2 plawbench robochallenge shade-arena vials-aa。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。对照公开规则、平台论文和任务归属表，核验数据与样例出处。

## 2026-12-30 · 保留原件校验顺序

- scripts/content-pipeline.ts 在组合引用、分类和附件检查后再核对证据及生成受限副本，防止指纹错误掩盖具体路径与分类错误。原始附件即使暂不展示也继续检查。

## 2026-12-30 · 按原始数据卡存档补核 DAI-ASR-I18N 授权

- content/benchmarks 下的 dai-asr-i18n。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核实申请入口、录音禁止再分发以及评测代码的单独许可。

## 2026-12-30 · 按来源复核 A14 组七张评测卡片

- content/benchmarks 下的 meta-world mieb-lite mujoco-playground robocasa365 robochallenge-table30-v2 robolab-120 robomimic。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。解析环境注册表、RoboCasa 任务目录和分片，核对 Table30 第 188 回合三相机文件。

## 2026-12-30 · 避免组合案例指向待核附件

- scripts/content-pipeline.ts 在原件层检查案例成员存在性，公开目录暂时省略指向许可待核样例的链接。保留案例解读和编辑引用，原件缺失仍会报错。

## 2026-12-30 · 按来源复核 B13 组七张评测卡片

- content/benchmarks 下的 armbench b3-agent-security behavior-1k benchcad bigym colosseum crit-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对仿真数据及轨迹，保留 BEHAVIOR-1K 画面和技能标注及 Colosseum 轨迹对应待核。

## 2026-12-30 · 按来源复核 C10 组七张评测卡片

- content/benchmarks 下的 arc-agi-3 babyvision balrog-nethack bhl-ocr-eval bigym-2 blenderworld browsecomp-plus。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核验 LS20 两个得分、BALROG 971 步轨迹及 BHL 两卷，保留 BlenderWorld 题文授权待核。

## 2026-12-30 · 发布时区分待核与可复用

- scripts/content-pipeline.ts 先核对编辑原件，再生成公开副本。待核卡保留受阻或标为部分核验。许可未证实的可复用声明降为未知，相关样例仅保留原始来源入口，不删除编辑原件、媒体或成绩。
- tests/content.test.ts 覆盖样例隐藏、非许可缺口与补证恢复。REVIEW.md 同步发布边界。

## 2026-12-30 · 按来源复核 A13 组七张评测卡片

- content/benchmarks 下的 simple-embodied sqa3d swe-rebench tonebench truematch vbt worldarena。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。统计 SQA3D 33403 题、TrueMatch 额外分组，区分 WorldArena 版本并移除 VBT 未披露条件。

## 2026-12-30 · 按来源复核 A8 组七张评测卡片

- content/benchmarks 下的 frontier-memory frontiercs-2 gdp-xlsx gdpval-aa global-mmlu-lite grafana-o11y-bench graphwalks。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。复核研发、办公、运维与记忆评测的原始数据和展示范围。

## 2026-12-30 · 核对 B12 组并固定 Rapidata 样例来源

- content/benchmarks 下的 nc-bench nisqa-speech-quality-corpus objectnav omniparsebench opendecisions prbench-legal rapidata-svg。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。纠正 ObjectNav 许可标注和 Rapidata 六条样例地址，原始内容不变，未确认的授权继续待核。

## 2026-12-30 · 核对四张评测的公开统计与资料边界

- content/benchmarks 下的 de-novo-binder-design-24h evt-bench exploitbench exploitgym。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实读 EVT 三份压缩包，补全计数来源。其他卡仅核对汇总信息和许可，不引入任务材料。

## 2026-12-30 · 使用留存的 Step 5 发布页正文复查四项评测

- content/benchmarks 下的 frontier-ai-rnd-benchmark deskwork-arena frontier-autodata-bench office-core。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补核汇总分数、盲评规模与评测范围，区分成果展示与正式题集。

## 2026-12-30 · 按来源复核 C9 组七张评测卡片

- content/benchmarks 下的 robotwin-2 robotwin-early rsi-infra-bench-preview rtaste safe-teen sec-bench-pro short-form-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 rTaste 的交付结果与逐行计数，保留 RoboTwin 2 固定媒体访问和短文授权待核。

## 2026-12-30 · 标明 MemHarmBench 撤稿和访问限制

- content/benchmarks 下的 memharmbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。保留历史来源，撤回未能确认的公开访问及许可判断，具体计分依据仍待核。

## 2026-12-30 · 核对 A12 组六份研究评测

- content/benchmarks 下的 mcif mdpbench mindcube mmlongbench-doc mmsi-bench mteb-code。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。对照任务、原文和访问范围，完成六张卡逐项审核。

## 2026-12-30 · 按来源复核 D13 组七张评测卡片

- content/benchmarks 下的 finch-finworkbench frontier-ai-rnd-benchmark graspnet-1billion jailbreakbench ladder lifeval locomujoco。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补 GraspNet 官方评分引用、核对 Finch 工作流与 LADDER 规模。Step 5 未返回正文，保留真实待核原因。

## 2026-12-30 · 按来源复核 C8 组七张评测卡片

- content/benchmarks 下的 libero-pro locomo lvbench maeb maniskill2 matharena-arxivlean matharena-arxivmath。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 LIBERO-PRO 视频、BirdCLEF 署名和原声、ManiSkill2 HDF5 与 MathArena 两份固定题。

## 2026-12-30 · 按来源复核 B11 组七张评测卡片

- content/benchmarks 下的 gdpx genebench-pro gm-100 harvey-lab-contracts hm3d-ovon hscodecomp humanitys-first-exam。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。纠正 HM3D-OVON 首图许可标签，区分回合数据和示意图权利，未证实部分仍待核。

## 2026-12-30 · 按来源复核 A11 组七张评测卡片

- content/benchmarks 下的 embodiedbench embodiedlab ewmbench fantasticml focusbench frontierml-synthetic-sciences gdpval。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 EB-Nav 轨迹、EWMBench 指标、GDPval 数据范围及内部任务边界。

## 2026-12-30 · 按来源复核 D12 组七张评测卡片

- content/benchmarks 下的 roboflow-vision-evals roboquest robotwin-1 robovqa rxr scanqa shift-crash。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。复算 DRRM 文件摘要和 ScanQA 两条完整对话，核对 Roboflow 现行规则、碰撞论文图示，保留未取到的轨迹与归档待核。

## 2026-12-30 · 按来源复核 D11 组七张评测卡片

- content/benchmarks 下的 lifescibench longbench-cite longform-writing manipulationnet maniskill3 matbench-discovery mazebench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实算长文引用集语言分布与积木三种模式，逐条核对五份提示和迷宫地图，对无法证明的许可与样例保留待核。

## 2026-12-30 · 按来源复核 B10 组七张评测卡片

- content/benchmarks 下的 vima-bench vlabench where2place wildasr work360 worldleague acl-60-60。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。修订 Where2Place 数据卡地址和 WildASR 录音说明，保留 ACL 原文译文授权待核。

## 2026-12-30 · 按来源复核 A10 组七张评测卡片

- content/benchmarks 下的 swe-sweep taptap-maker tau-entity-aa tau-voice tax-agent-bench terminal-bench-science-0-1 vending-bench-2。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补充 SWE 论文、区分语音评测的不同版本及 TapTap 的三次汇总披露。

## 2026-12-30 · 按来源复核 D10 组七张评测卡片

- content/benchmarks 下的 claw-eval code2video-aa cref-live crosby-redlinebench cv-bench dai-asr-i18n embodied-playground。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。逐行统计 CV-Bench、比对合同标准、库存任务和演示清单。明确归档、图像、协议等待核项。

## 2026-12-30 · 按来源复核 C7 组七张评测卡片

- content/benchmarks 下的 deltascience detailcaps-4870 dexarena dpg-bench ebim embodiedx embspatial-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。复核 DeltaScience 的百分制汇总及 EmbodiedX 容器复测和保留集等。

## 2026-12-30 · 按来源复核 A9 组七张评测卡片

- content/benchmarks 下的 omnidocbench online-mind2web open-tts-leaderboard orca-bench physicianbench pinchbench posteriorbench-transluce。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。区分 1657 行预览与 1651 正式页、任务文件中的模板，以及 140 条中的 21 条正式任务。

## 2026-12-30 · 按来源复核 D9 组七张评测卡片

- content/benchmarks 下的 simpler small-overlapping-speech-bench swe-atlas-qna swe-atlas-refactoring swe-bench-pro-v2-hard swe-contextbench swe-marathon。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实查三语标注、124 个测试任务、四份上下文表及 HARD-51，未取得许可和原始录像暂保留待核。

## 2026-12-30 · 按来源复核 C6 组七张评测卡片

- content/benchmarks 下的 time-series-time toto vibe-code-bench-v1-1 vibe-code-bench-v1-1-1 vibench-2 vibeprevisbench vidore-v3。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对时序、视频与检索等评测，两版 Vibe Code 的公开 Gist 转载许可仍待确认。

## 2026-12-30 · 按来源复核 B9 组七张评测卡片

- content/benchmarks 下的 posttrainbench posttrainbench-1-2 proactivevideoqa real5-omnidocbench refspatial-bench robopro robotrack-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 Real5 图例中的照片区域占比，保留 ProactiveVideoQA 标注复用授权缺口。

## 2026-12-30 · 按来源复核 D8 组七张评测卡片

- content/benchmarks 下的 medagentbench medguardbench mem-gallery mls-bench mysterymechanism olmocr-bench omni-extract-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补入固定合规文件并核对第 3579 行，实查 620 行文档清单与图示映射。保留未解决的授权、完整分片与嵌套记录问题。

## 2026-12-30 · 按来源复核 B8 组七张评测卡片

- content/benchmarks 下的 handbook-md humanitys-sixth-sense kora-v2 labbench2 legal-research-vals libero-dynamic libero-plus。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。法律样题原文与 LIBERO Plus 场景素材仍缺授权，另五张完成。

## 2026-12-30 · 按来源复核 A7 组七张评测卡片

- content/benchmarks 下的 aishell-4 alfred alignbench analog-design-bench apex-agents autoformbench bankertoolbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实核语料许可差异、轨迹与视频、中文题目及银行任务权重等。

## 2026-12-30 · 按来源复核 D7 组七张评测卡片

- content/benchmarks 下的 epiq-corporatebench epoch-capabilities-index eva-bench factory-legacy-bench facts-parametric fev-bench finance-last-exam。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实读 EVA 三个场景文件和 FACTS 的 1052 行公开 CSV，保留历史榜单数值及消费表上游授权缺口。

## 2026-12-30 · 按来源复核 B7 组七张评测卡片

- content/benchmarks 下的 build-a-chip-bench chartography clotho-aqa conceptual-reasoning-index creative-writing-v3 critpt cyberbench-patch-v1-1。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。五张完成，DTBench 存档内样例和创意写作原文复用范围仍待核。

## 2026-12-30 · 按来源复核 A6 组七张评测卡片

- content/benchmarks 下的 scicode scienceagentbench-verified senior-swe-bench shopping-mmlu singlecellbench spreadsheetbench-v2 spreadsheetbench-v2-verified。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核查两份 JSONL、三个归档和修订分片，区分论文 338 步和文件 341 步。

## 2026-12-30 · 按来源复核 C5 组七张评测卡片

- content/benchmarks 下的 openvibeeval osworld-2-1 personal-superintelligence-index pope prbench programbench pusht。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。五张完整核验。OpenVibeEval 缺动态题面和授权，个人智能指数的方向和单位待核。

## 2026-12-30 · 按来源复核 D6 组七张评测卡片

- content/benchmarks 下的 voice-arena-dictation-bench warc-bench weirdml-v2 when2call wild-omnidocbench workspace-bench-lite zerobench-main。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实读口述 151 行、WARC 白名单及 When2Call 两份 JSONL。保留原题排除明细和 Workspace 图文比对缺口。

## 2026-12-30 · 按来源复核 A5 组七张评测卡片

- content/benchmarks 下的 lhtb livebench livekit-eot-bench longmemeval matharena-brokenarxiv medcalc-bench-verified mirrorcode。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核实 LHTB、LiveBench、LiveKit、LongMemEval 等固定数据，收窄历史计数与上传时间。

## 2026-12-30 · 按来源复核 B6 组七张评测卡片

- content/benchmarks 下的 suctionnet-1billion sudo-l7 svgbench tau-banking-voice-aa tau-voice-2-0-aa tau3-banking terminal-bench-4-1。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。保留 SuctionNet 标签数量、场景图和 SVGBench 原始提示授权待核，其余五张已解。

## 2026-12-30 · 按来源复核 D5 组七张评测卡片

- content/benchmarks 下的 r2r-vlnce razavi-bench relarena-alpha rlbench roboeval-bimanual-challenge robospatial rsi-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。逐一核对 RSI 46 个任务入口和 RoboSpatial 两个分片，保留导航归档、机器人演示与代码许可的待核项。

## 2026-12-30 · 按来源复核 B5 组七张评测卡片

- content/benchmarks 下的 mmau mmlu-redux-2-0 multi-if musique ocr-reasoning ocrbench-v2 openeqa。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 MMLU-Redux、Multi-IF、MuSiQue 和 OCR 等原始记录及 OpenEQA 脚本。保留 OCRBench v2 研究用途限制。

## 2026-12-30 · 按来源复核 D4 组七张评测卡片

- content/benchmarks 下的 harvey-lab hlab-vals-v1-1 hle hyper-tau-bench jev-decision-index ko-gdpval legalbench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实查五份外层任务配置、韩语论文图表、两套法律数据划分与指数说明。保留 HLE 旧版题量与示例、Contract QA 复用范围缺口。

## 2026-12-30 · 按来源复核 C4 组七张评测卡片

- content/benchmarks 下的 frontierscience-research frontierswe-v2 gdpval-aa-v2-1 geneval gift-eval gift-eval-ctx habitat-3。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对两份 GIFT-Eval 数据、GenEval 聚合方法及 Habitat 配置，FrontierSWE v2 仍缺原文授权。

## 2026-12-30 · 按来源复核 B4 组七张评测卡片

- content/benchmarks 下的 cursorbench-4 decision-lcr excel-emb-v1-1 finance-agent floras-50 frontiercode-aa-2-0 frontierrsi-v1-1。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。四张完成，保留两项复用授权与 FLORAS-50 的阿拉伯语样例核验缺口。

## 2026-12-30 · 按来源复核 A4 组七张评测卡片

- content/benchmarks 下的 chartqapro clinseek-bench codeactionbench comprecap contractnli critpt-v2 culturalriddles。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 ChartQAPro 原报告、123 份合同以及 6291 个谜面和作答表等，七张均完成。

## 2026-12-30 · 复核 D3 组原始分片、任务与许可范围

- content/benchmarks 下的 agentehr-bench anli atlas-finance automationbench-aa autoresearchexam bright calvin。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。重算 BRIGHT 十二分片，核对 ANLI 三轮记录、CALVIN、金融表、点云和临床数据访问条件。五张保留授权或版本问题。

## 2026-12-30 · 核查 A3 组七项评测的题量与公开样例

- content/benchmarks 下的 realdocbench riemann-bench scicode-verified simplebench speech-agent-arena speed-bench sugarcrepe。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。保留 RealDoc 文件实数与自述差异，核对 SPEED-Bench 两个分片及 SugarCrepe 七份原表。

## 2026-12-30 · 核查 C3 组数学、语音及浏览器评测

- content/benchmarks 下的 u-math vals-finance-index video-mme-v2 voice-code-bench vstar-bench webarena-verified xdev-bench-hard。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实核 U-MATH 的 1100 行、VoiceCodeBench 录音及实体数量，核查 WebArena 两份清单等，七份记录通过。

## 2026-12-30 · 核查 B3 组软件、税表及工具任务

- content/benchmarks 下的 swe-clar sweep-bench taxcalcbench terminal-bench-4 toolathlon-verified toolret toolsandbox。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。比对两份 SWEEP 视频和固定终端任务清单，订正 taxcalcbench/samples.json 的 W2 节选说明，保留原始值。

## 2026-12-30 · 复核 A2 组语音、文档、检索与推理任务

- content/benchmarks 下的 full-duplex-bench gdp-pdf global-mmlu harvey-lab-aa-v1-1 hle-diamond hotpotqa hover。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。区分 NOAA 历史 PDF 与当前版本。核实 HotpotQA 7405 行分片和 HLE Diamond 受控条件等。

## 2026-12-30 · 核对 C2 组七项评测的原始来源与样本

- content/benchmarks 下的 medcode memoryarena metr-time-horizon minimax-code-plus-plus mka mlcr-aa mobileworld。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。实读 METR 日志、MiniMax 报告和 MKA 元数据及样例，七份完整核验通过。

## 2026-12-30 · 补核代码、文档、个人记忆及导航评测

- content/benchmarks 下的 nl2repo-bench nl2repo-pro officeqa-pro officeqa-pro-v2 personamem-v2 prbench-finance r2r frontiercode-1-1-main。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。固定提交实查 104 个 start.md、Go PDF 任务包与逐题结果、PersonaMem 第 0 和 34 行、两代文档规模及评分脚本。FrontierCode 无许可声明按未知处理，R2R 场景授权待核。

## 2026-12-30 · 核对 B2 组题集版本及原始许可

- content/benchmarks 下的 ifmtbench imo-answerbench into-the-unknown linuxarena liveclawbench mathvision mathvista。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。保留 LinuxArena 定位、MathVision 竞赛题许可及 MathVista 上游许可不一致三项缺口，未改样例。

## 2026-12-30 · 核对 A1 组七张卡片的原始方法与数据

- content/benchmarks 下的 agents-last-exam autoform-hard beyondarena bi-dexhands chaos-bench-ocr chinese-ecomqa compmat-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。区分 150 个收录任务与 122 项活动任务，核对划分、任务代码及奖励文件等。

## 2026-12-30 · 核对 C1 组七项评测的金融与抽取任务

- content/benchmarks 下的 eva-multilingual excel-emb extractbench finance-agent-v2-1 finbenchmark finqa finsearchcomp。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。五张通过。eva-multilingual 与 excel-emb 仍缺原文或授权，保留具体待核原因。

## 2026-12-30 · 核对 B1 组七项评测的来源、样例与评分

- content/benchmarks 下的 deep-swe-v1-1 deepresearch-bench-ii deepsearchqa deepshop dense200 doclaynet drop。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对仓库与分片、DocLayNet 图像及 18 个框。同步更正 deepresearch-bench-ii 与 drop 的 samples.json 许可标签或来源说明，保留原始记录。

## 2026-12-30 · 回查 FLEURS、FRAMES 与四项 Frontier 评测的原始资料

- content/benchmarks 下的 fleurs frames frontierfinance frontiermath frontierphysics frontierscience。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。匹配两行测试转写、三行 FRAMES 原始表，复查模型裁判、数学样题参考值、论文与数据声明及金融文件访问条件。

## 2026-12-30 · 区分 AA 端到端语音和视频编辑历史口径

- content/benchmarks 下的 aa-speech-to-speech-index-v2-0 artificial-analysis-speech-to-speech-index aa-video-editing。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按版本核对，早期有声题量未核实，不借用新版结果。

## 2026-12-30 · 核对 Arena Hard v2 与 Agent 题集

- content/benchmarks 下的 arena-hard-v2 arena-agent。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。补核七个字段，用户原题与文章摘句的许可仍待确认。

## 2026-12-30 · 按官方方法补核 AA 任务、机器人与语音 6 张卡片

- content/benchmarks 下的 aa-analyst-agent aa-cyber-index aa-decision-index-v2-1 aa-robotics aa-robotics-sim aa-wer。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核查 CMS 公开材料、决策和机器人测试范围，用 WER 清单复算时长并核查条款。

## 2026-12-30 · 核对 Arena 视觉、写作及网页开发三项评测

- content/benchmarks 下的 arena-vision arena-creative-writing arena-webdev。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按官网说明收窄题集与方法表述，保留用户原始提示的复用缺口。

## 2026-12-30 · 核对 Arena 搜索、对齐指数及主卡题集

- content/benchmarks 下的 arena-search arena-alignment-index arena。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。移除无原表支持的快照数字，保留首发统计，区分 33K 与 55K 来源，主卡的 55K 复用仍待核。

## 2026-12-30 · 核对 Kimi 业务、演示、设计及金融五张卡片

- content/benchmarks 下的 kimi-business-operation kimi-deck-arena kimi-design-bench kimi-financial-modeling kimi-financial-research。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。对照官网图表与完整披露表，记录 Business Operation 两处数字的差异，保持原始成绩不变。

## 2026-12-30 · 补核 Kimi 编程、长任务和事实性三张卡片

- content/benchmarks 下的 kimi-code-bench-2 kimi-code-bench-3-long-horizon kimi-hallu-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核查两份固定模型卡及发布页，保留题目未公开及模型回退条件。

## 2026-12-30 · 按版本核对 AA 智能指数和编程智能体指数

- content/benchmarks 下的 aa-intelligence-index aa-intelligence-index-v5-0-1 aa-intelligence-index-v5-0-2 artificial-analysis-coding-agent-index artificial-analysis-coding-agent-index-v2-0。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核实组成项、网站复用边界和两条固定版本的终端任务，避免混用不同指数版本。

## 2026-12-30 · 复核微软 MAI 三个留出集的 11 项缺口

- content/benchmarks 下的 mai-held-out-math mai-held-out-qa mai-held-out-stem。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按原始技术报告区分汇总成绩与题文公开状态，未将报告可访问推断为题库可下载或获得转载许可。

## 2026-12-30 · 核实 DAYJOB 金融、法律及税务 3 张卡片的 10 项缺口

- content/benchmarks 下的 dayjob-finance dayjob-law dayjob-tax。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。读取三份固定版数据卡、七份任务指令和七份评分配置，逐项比对样例原委托及 12 条评分节选，独立计数每题标准，移除缺乏直接依据的 test 划分说法。

## 2026-12-30 · 核对 Arena 图像与视频 4 张卡片的题集和公开范围

- content/benchmarks 下的 arena-image-edit arena-image-to-webdev arena-text-to-video arena-video-edit。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按固定数据版本检查 1511 行和 119 行记录，保留未公开示例的实际状态。四份完整核验通过。

## 2026-12-30 · 核查 AA 图像、音乐及视频 6 张卡片

- content/benchmarks 下的 aa-image-editing aa-image-t2i aa-music-generation aa-video-editing-v1-2 aa-video-i2v aa-video-t2v。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。按对应版本的方法页及公告核对规模与任务边界，移除无依据的固定种子、强制时长，核对示例音视频轨。六份完整核验通过。

## 2026-12-30 · 保留第一批 B 组 5 张卡片未证实的复用范围

- content/benchmarks 下的 eq-bench-4 mrcr-v2 livecodebench-pro medscribe odysseys。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。逐项记录材料定位和不足。MRCR v2 的代码许可未能证明独立 CSV 的复用范围，旧展示状态需后续处理，不据此签发完整核验。

## 2026-12-30 · 核对第一批 B 组 4 张卡片的许可及样例边界

- content/benchmarks 下的 mmmu mmmu-pro pmpp-hard mmlu-prox。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。依据作者声明与原始记录核对题号、选项字母、配置及验证和测试划分。四份完整核验通过。

## 2026-12-30 · 记录第一批 C 组 3 张仍缺复用许可的卡片

- content/benchmarks 下的 swe-bench-multilingual swe-bench-multimodal tau2-bench。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。仅改 review.json。补充原表定位、逐行比对结果和授权链缺口，保留 insufficient，不改变许可或审核日期。

## 2026-12-30 · 补核第一批 C 组 5 张卡片的原始数据与复用范围

- content/benchmarks 下的 squad textvqa webvoyager wmt24pp winogrande。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。核对 SQuAD 段落及署名、TextVQA 照片和其余三张的原始数据行。五份完整核验通过。

## 2026-12-30 · 补核第一批 A 组 9 张卡片的评测指标、许可与样例入口

- content/benchmarks 下的 3dsrbench 4dcodebench aa-lcr aa-multilingual-index arc-challenge chartqa cmlocrbench egoplan-bench2 enterpriseops-gym-aa。更新审核记录（review.json）和涉及的卡片定义（benchmark.json）。复核 ARC 测试分片、4DCodeBench 任务、AA-LCR 和 CMLOCRBench 评分方法及各自许可边界。EgoPlan 区分标注与视频许可，不将未知授权写成允许转载。九份完整核验通过。

## 2026-12-30 · 移除历史整卡豁免，按字段阻止核验倒退

- 删除 content/verification-baseline.json 和固定名单哈希。scripts/content-pipeline.ts、new-card-review.ts 对每张非草稿校验七项主张、来源、核验日期与内容指纹。保留有具体原因的既有证据缺口，禁止待核新卡、失败、冲突和已核字段倒退。清除名单不代表事实补证完成。
- .github/workflows/pr-ci.yml 传入 PR 目标提交，存在待核时需 Git 工作区。scripts/review-status.ts 不再为缺记录开例外，verify-migration.ts 不再比较已删除名单。更新 README.md、REVIEW.md。
- tests/content.test.ts、directory-maintenance.test.ts、review-status.test.ts 用真实校验流程测试夹具，覆盖新卡、草稿、相同缺口数下的字段替换及旧证据校验。
## 2026-12-30 · 同步主分支成绩分组

- 合并 #195，保留 UPDATE_LOG.md 两侧记录。核对 MLS-Bench、Physical Engineering’s Last Exam 和 Skill-Use 的指标显示名变动与卡片内 review.json，指标定义、方向和成绩保持不变。

## 2026-12-30 · 将审核记录和样例公开规则归入各自卡片

- 将 `content/reviews/<id>.json` 的 877 份记录移至 `content/benchmarks/<id>/review.json`，将 `content/publication/gsm8k.json` 移至对应目录的 `publication.json`。删除无读取方的旧站点日志 `content/changelog.json`。保留历史核验豁免清单和发布报告，模型、成绩及样例数据不变。
- `scripts/content-pipeline.ts`、`new-card-review.ts`、`review-status.ts`、`content-maintenance.ts` 和 `content-cli.ts` 统一读写卡片内记录，保留链接和覆盖检查。整卡删除会同时移除审读记录，共享附件保留。将核验指南从原目录移至根目录 `REVIEW.md`，同步 `README.md`。
- `scripts/verify-migration.ts` 对照旧快照核查新位置，`verify-public-output.ts` 和 `sitemap-dates.ts` 读取卡片内的 GSM8K 规则。更新 `tests/{content,directory-maintenance,review-status,sitemap-dates}.test.ts`，覆盖发布校验、删除范围、核验状态及站点地图日期。
## 2026-12-30 · PR #195 复查其余 606 项的原始分组

- `SCORE_GROUPS.csv` 逐项更新 6ae2531c 中仅做来源匹配的 606 行，保留此前 261 行。补写指标对应的原表列、对照条件或披露范围，并从页面逻辑重新计算分项数、默认项及首图记录数。`MODEL_SCORE_STANDARD.md` 说明采用榜单或发布结果、论文和厂商披露的区别，以及未收录的条件与重复基线如何处理。
- `src/preview/scoreTasks.ts` 修正 17 个评测。RBench、Finch、Online-Mind2Web、WebVoyager 按裁判切换。ClinSeek、Embodied First Exam、MedMCQA、PLE、RTaste、WorkBuddy Office 按原表的输入、框架或研究设置切换。DocOps 按框架和 Skill 列切换。HiddenBench、SpreadsheetBench Verified、Strable 分别按成员比例、调用上限和特征类型切换。Charades、DetailCaps-4870、TVGBench 分开主结果与不同实验表，复用的测量不重复记分。
- 同文件在模型旁保留 AA-PaperPusher 的工具、Chinese EcomQA 的 RAG、GameDevBench 的输入、ZeroBench 的解码、Crit-Bench、MLS-Bench、SWE-ContextBench、BrowseComp V3 的设置，以及 Skill-Use、SWE-bench Multimodal、ShellBench 的框架。避免条件相异的同名柱无法辨认，也避免按发布批次拆图。
- `content/benchmarks/docops/evaluations/paper-docops-results.json` 对照论文表 2 的 64 个非空单元格，修复 Codex 与 Claude Code 共 40 条缺失或颠倒的 Skill 标记。`content/benchmarks/detailcaps-4870/evaluations/paper-detailcaps-4870-results-core.json` 补上表 17 的三项微调与表 33 的两项学生模型条件。保留全部原始数值。
- `content/benchmarks/mls-bench/benchmark.json`、`content/benchmarks/physical-engineerings-last-exam/benchmark.json`、`content/benchmarks/skill-use/benchmark.json` 去除误用于整个指标的单项配置名 Agent、Codex 和 Claude Code，防止切换设置后标题仍指向另一配置。
- `tests/evaluation-scores.test.ts` 增加 17 项各分组记录数、空选项与 DocOps 原表列方向断言。全站 867 项有成绩，1,863 个指标，106,725 个值。另 10 项没有成绩，不生成图表。
- 验证通过。逐项对比清单共 606 个唯一 ID，17 项新增分项，589 项保留同指标同图。类型检查和 33 项成绩测试通过。在 Chrome 实测 21 个详情页，覆盖 17 项切换及 NL2Repo-Bench 等 4 项同图展示。静态构建及 45 项布局测试在最后两项附表调整前通过，调整后重新生成内容并复测相关详情页。

## 2026-12-30 · 复查保留多个分项的原表并调整行属性

- src/preview/scoreTasks.ts 将模型设置统一作为行标签处理，避免重复列举。Video-MME v2 的帧数、DOCCI 的评估模式、TextVQA 词表、MMSearch+ 的搜索方式、OSWorld 2 的动作方式等回到同表。MemoryArena、ExtractBench、SaaS-Bench 及 FrontierML 保留原表行及限制。AgentHarm 按公开和私有表切换，Martian 按原始数据的裁判与范围选择。
- SCORE_GROUPS.csv 补充 173 项原表分项说明。这一版 867 项中，261 项做分组专项核对，覆盖当前仍有多个分项的全部 201 项。其余 606 项只做自动来源匹配。分组核对适用于已收录范围，不代表补齐原榜、复核每个分值或复现全部官网控件。
- tests/evaluation-scores.test.ts 增加八项原表行数及分组检查。33 项成绩测试通过，17 个详情页在 Chrome 检查首图记录数，包括 AgentHarm 的 39 条公开记录、Video-MME v2 的 55 条和 NL2Repo-Bench 的 7 条。原始数据未修改。

## 2026-12-30 · 核对榜单分项和首图来源

- src/preview/scoreTasks.ts 调整 SMT-COMP 各赛道的 Winners 和 Performance 表，贡献表的 Division 保留在行内。拆分 Earth-Bench 的 AP 与 IF 列，原始实验先于另文复测展示。CountBenchQA 按表 1、4，HOT3D、SHOW3D、LocoMuJoCo 和 SOL-ExecBench 保留同一指标下各行的设置。HLE 合并明确同义的标签，未注明条件的结果不擅自归类。
- src/preview/scores.ts 修正 SciCode、AIME 2025、GPQA Diamond、HealthBench、HLE、IFBench、MATH-500 和 MMLU-Pro 的默认指标。使用已收录的统一测评列，各厂商的其他指标仍能切换查看。本站展示优先级不代表评测主办方背书。
- tests/evaluation-scores.test.ts 增加分组、默认指标和记录数检查。新增 SCORE_GROUPS.csv，列出 867 个有成绩评测的代表来源、原表定位、默认指标和核对方式。MODEL_SCORE_STANDARD.md 记录证据范围和局限。88 项专项核对，779 项自动匹配。自动命中不能当作逐页确认。
- 本地成绩测试 33 项、类型检查通过。构建验证 877 项内容、951 个静态页面及 404，Chrome 通过 4 个成绩相关用例。最后调整默认指标后另对 12 个详情页检查实际渲染条数，成绩原始文件未改。

## 2026-12-30 · 区分原榜的行标记和任务切换项

- 从 src/preview/scores.ts 提取 src/preview/scoreTasks.ts，集中维护原榜分项、默认项与行名。EvalPlus 对话标记、SQuAD 单模型和集成、ViBench 两版结果、EdAcc 版本、Dual-Arm 的重测说明等按原表同图展示。LoCoMo 依表 2、3 切换，HumanoidBench 同一任务的不同训练步数放回同图，GraspNet 同一相机和类别的论文与仓库行同图。μ-bench 先展示综合项，DAI-ASR-I18N 优先已收录的 v1.6 全集，Table30 V2 将总表与具体任务区分。
- src/preview/ScoreBoard.vue 的搜索支持图中行名。tests/evaluation-scores.test.ts 增加原表数量及分组断言，tests/browser/layout.test.ts 覆盖 HumanEval 单图和 LiveCodeBench Pro 切换难度后的表格。只调整展示，不改成绩、引用或计算名次。

## 2026-12-30 · 对照原榜修正硬件、语音和论文表格的分项

- src/preview/scores.ts 依据 [AA-AgentPerf](https://artificialanalysis.ai/hardware-inference-stack/datacenter) 按运行模型选组，[AA-SLT](https://artificialanalysis.ai/articles/independent-analysis-of-leading-gpus-amd-nvidia) 按低并发和峰值切换。硬件和并发数留在结果上。语音模型表保留 Astra、Sol 行，ZTTS2 按任务和语言，Maze Bench 按官方 manifest 的模式和工具开关划分。
- LiveCodeBench Pro 按论文表 1 的三个难度列，VSI-Bench 按图 6 区分全量和 tiny。LIBERO 表 III 的预训练脚注、TaxCalcBench 的旧版沿用案例、Pipecat 的重测行、MCP-Atlas 公开集的不同拼写均不另拆。原始成绩及限制不变。
- src/preview/CardScores.vue、ScoreBoard.vue、ScorePlot.vue 共用显示名称，保留必要的硬件和语音配置。tests/evaluation-scores.test.ts 增加原表分组与行数检查。

## 2026-12-30 · 保留原榜任务划分，WeatherBench 按预报时长画折线

- src/preview/scores.ts、CardScores.vue、ScoreBoard.vue 读取已收录的原表子集、版本、语种，SMT-COMP 保留赛道，AA-AgentPerf 按并发数切换。没有采用记录数阈值。首页按原始顺序取任务，详情在同一图内切换；不同日期与披露表不再单独开页。
- 依据 [WeatherBench 确定性预报](https://sites.research.google/gr/weatherbench/deterministic-scores/) 和 [概率预报](https://sites.research.google/gr/weatherbench/probabilistic-scores/)，src/preview/ScorePlot.vue 及新增 WeatherLines.vue 按气压层切换，时长作横轴，模型与验证参照构成系列，图例可显隐曲线。默认 RMSE、850 hPa，首页缩略图展示原表首个时效和参照。仅覆盖已收录的 2022 全球气温绝对分数。
- MODEL_SCORE_STANDARD.md 同步规则。tests/evaluation-scores.test.ts 覆盖全部指标的记录完整性、WeatherBench 层级和格式。tests/browser/layout.test.ts 验证 NL2Repo 首页与详情、逐行引用，天气折线、图例、切换和窄屏。

## 2026-12-30 · 全站同一指标的成绩放在一张图中

- 原先按披露批次和测试条件切换，导致 NL2Repo-Bench 的 7 条成绩分散在 5 页。src/preview/scores.ts 和 CardScores.vue 改为在每个评测内只按指标取数，首页展示主指标全部成绩，每条柱子使用自己的来源和条件。
- src/preview/ScoreBoard.vue 和 ScorePlot.vue 同步调整竖图、横图、表格、筛选和 SVG。多批次不再以第一条的链接代表全图，表格逐行链接原表。保留重复参评记录、原榜名次及描述性指标的顺序，不合成跨条件名次。
- MODEL_SCORE_STANDARD.md 同步展示规则。tests/evaluation-scores.test.ts 更新跨子集和跨批次断言。成绩文件及底层可比性分组保持原样。

## 2026-12-30 · 发布评测卡片与详情成绩，移除独立成绩目录

- 在主分支 #191 基础上保留搜索、详情加载降级和新增卡片，按已核实的指标接入 877 张卡片中的 867 张成绩。两表规范见 [MODEL_SCORE_STANDARD.md](MODEL_SCORE_STANDARD.md)。历史快照讨论稿、采集草稿、测试截图和临时文件不发布。
- 移除本地预览页 src/preview/ScoreCards.vue 及 src/main.ts 的 /scorecards/ 路由和 fullScoreCard 分支。src/preview/available.ts 在正式构建中按评测加载成绩，src/components/BenchmarkCard.vue 只在卡片接近视口时加载，src/views/DetailView.vue 在浏览器挂载后绘制图表，保留静态案例、来源与站内锚点。
- tests/browser/layout.test.ts 按生成索引核对有无成绩时的导航顺序，增加首页进入详情、成绩渲染和无独立成绩目录的回归用例。沿用主分支双站发布工作流。

## 2026-12-30 · Benchmark 版本与榜单历史优化方案

- 新增 本地 BENCHMARK_HISTORY_PLAN.md 讨论稿，区分独立建卡、成绩可比性和快照留存，提出动态榜单可选标识及观察时间、按批次关联证据、去重与修订、默认展示和历史回放方案。
- 复核已发布卡片与成绩文件基线，列出 10 张未收录卡片的处置边界、四类试点、分阶段验收与回退要求。检查 13 个本地链接、Markdown 表格列数及 JSON 示例语法。仅更新文档，未修改现行两表规范、业务数据、校验器或前端。

## 2026-12-30 · 集中管理发布方 Logo 尺寸

- `src/components/PublisherMarks.vue` 统一管理卡片、列表、详情和移动端的容器与图片尺寸、横标与字标、品牌留白、窄卡间距和文字降级。通过组件内 CSS 变量复用尺寸，列表横标高度显式设为 44px，避免依赖 flex 方向。未新增厂商或单卡判断。
- `src/styles/benchmark-card.css` 删除 Logo 子元素的尺寸与外观覆盖，仅保留列表中整组标识的网格位置和外部间距。不改品牌数据、图片及成绩柱形。
- Chrome 对照 Voices-in-the-Wild-Bench 的方标、横标和字标，卡片、列表、桌面详情和移动详情的容器与图片实测尺寸均与改前一致。375px、1280px 扫描四个目录 877 张卡片的 912 个 Logo 容器，无超限。vue-tsc 和 IFMTBench 标识测试通过。

## 2026-12-30 · 修正卡片横向 Logo 过大及溢出

- `src/components/PublisherMarks.vue` 将 148×56px 字标容器限定到大图详情模式，图片在 132×48px 范围内等比缩放，避免近方形原图超出容器。
- `src/styles/benchmark-card.css` 统一卡片横向标识和字标为 52×26px，普通图片显示区 48×22px，方形标识保持 26×26px。列表横标宽 44px，多标识空间不足时允许换行。保留原图、指定留白和加载失败回退。
- vue-tsc 通过。Chrome 在 375px 和 1280px 下检查四个目录 877 张卡片的 912 个 Logo 容器，均未超过卡片尺寸上限。另实测 DPG-Bench、InstructTTSEval、SPGISpeech、Voices-in-the-Wild-Bench、FFASR 和 VoxENES 的字标图片均为 48×22px。

## 2026-12-30 · 区分具身榜单中的不同实验方案

- 核查本地生成数据的 116 张具身卡片。默认组有 12 张单柱，55 张多柱同色，其中 49 张未列发布方，原先都回退到青色。调整后剩余 6 张多柱同色，逐项核对为 OpenAI 一张、Qwen 三张、ATR-DBI 一张、Amazon FAR 一张。Amazon FAR 没有匹配品牌色，保留类别回退色。未改动厂商、分数、图标或品牌字典。
- `src/preview/scoreAppearance.ts` 新增组内系列配色，按完整组的原表名称排序，为未标发布方的具身非模型方案分配深浅主题色，保留已有品牌映射。系列色只用于图内区分，不代表厂商。
- `src/preview/CardScores.vue`、`src/preview/ScoreBoard.vue` 在筛选前生成配色，读数、表格和筛选标记复用。`src/preview/ScorePlot.vue`、`src/preview/ScoreBar.vue` 接收统一颜色用于横竖图和提示。
- `tests/score-appearance.test.ts` 补充多方案、排序、分数与品牌优先测试。36 项测试及 vue-tsc 通过。`.scratch/check51/color-audit.ts` 和 `.scratch/check51/color-audit.json` 用于全量统计。Chrome 抽查 ALFRED、CALVIN、SuctionNet、BiGym 2，ALFRED 横竖配色一致。截图位于 `artifacts/chart-preview/colors-alfred.png`、`artifacts/chart-preview/colors-calvin.png`。

## 2026-12-30 · 右下角回到顶部

- 在 `src/App.vue` 全站挂载 `src/components/BackToTop.vue`，方便浏览长榜单后返回页首。向下滚动超过 400px 显示 44px 圆形箭头按钮，回到上方自动隐藏。点击或键盘激活后平滑滚动，系统偏好减少动态效果时直接返回。
- 使用主题色和安全区边距，对比栏出现时按钮上移。vue-tsc 通过，在具身首页实测 1280px 深色、375px 浅色及减少动态效果，点击及 Enter 均返回顶部，对比栏与按钮无重叠。

## 2026-12-30 · 窄卡片收起成绩类型文字

- `src/components/BenchmarkCard.vue` 将类型文字与图标分开，保留完整悬停提示和无障碍名称。`src/styles/benchmark-card.css` 复用卡片容器查询，内容区不足 300px 时仅保留图标并缩小内边距，较宽时恢复文字，列表仍隐藏标签。标签可悬停，不改成绩和分类规则。
- 使用 `.scratch/check51/badge-audit.ts` 按现有默认成绩组核对大模型首页，638 张中 254 张带标签、376 张有成绩但不符合现有标签条件、8 张无成绩。Chrome 实测 LiveCodeBench 在 375、1280、1800px 窗口下内容宽分别为 286、278、390px，前两者仅显示图标，后者显示图文，悬停目标可达且无溢出。vue-tsc 通过。

## 2026-12-30 · 成绩卡片右上角增加参评对象标签

- `src/preview/scoreAppearance.ts` 复用柱形分类，集中定义基础模型、产品、框架、具身策略的文字、图标和深浅色。以默认图表整组为准，混合柱形或无法确认是模型的实心柱组不贴标签。
- `src/preview/CardScores.vue` 复用已加载的成绩组向上发送标签，无额外数据请求。`src/components/BenchmarkCard.vue` 在标题右侧显示，不随悬停切换。`src/styles/benchmark-card.css` 调整标题换行、宽卡布局和标签边框底色，列表隐藏标签。无成绩卡片及非 scores 模式不新增标签。
- `tests/score-appearance.test.ts` 补充四种标签、空组和混合组断言。35 项测试及 vue-tsc 通过。Chrome 下 375、1024、1800px 检查四张代表卡片，标题与标签未重叠，卡片无横向溢出。1280px 深色实测截图保存在 `artifacts/chart-preview/cardlivecodebench.png` 和 `artifacts/chart-preview/cardmartian-code-review-bench.png`。

## 2026-12-30 · 成绩卡片与详情共用柱形组件

- 将 `src/preview/scores.ts` 中的厂商、图标与配色逻辑移入 `src/preview/scoreAppearance.ts`，集中按目录赛道和参评对象类型决定柱形。具身优先使用 F 内芯，服务描边，框架斜纹，其他对象实心。已有品牌色优先，缺失时用类别色，不根据名称推断厂商。
- 新增 `src/preview/ScoreBar.vue`，统一绘制柱体、选中透明度和横竖向内芯。斜纹使用独立 SVG 图案编号。父组件仍负责尺寸、数值范围、零点和交互。
- `src/preview/CardScores.vue` 接入共享组件。缩略图恢复 84px 高度和网格，具身柱收窄居中，柱顶仅显示选中值，图标、名称、完整成绩统一放在下方，多项均可用箭头切换。减细键盘焦点框，保留零值和负值处理。
- `src/preview/ScorePlot.vue` 横竖图共用柱体，导出保留本地斜纹引用。`src/preview/ScoreBoard.vue` 表格及筛选沿用同一配色。
- 新增 `tests/score-appearance.test.ts` 覆盖赛道优先、对象分类、品牌保持和缺图降级。vue-tsc 通过，成绩与样式测试共 35 项通过。Chrome 检查 LIBERO、LiveCodeBench、Martian 和 Harness 首页及详情、横排、表格、SVG 下载，375px 键盘切换无卡片横向溢出。
- 保留原有开发环境 scores 模式开关，不修改业务数据、排序、发布配置或线上站点。

## 2026-12-30 · 具身原型选定 F 内芯柱

- 按用户选定的 F 版，修改 `artifacts/chart-preview/index.html`，默认打开三类对照，具身卡片默认使用内芯柱。保留六版对照，模型与产品样式、正式页面和数据不变。
- 更新同目录 `three.png`、`robotdark.png`、`robots.png`，分别展示三类并排及深浅主题下的具身卡片。

## 2026-12-30 · 具身竖柱六版对照

- 修改 `artifacts/chart-preview/index.html`。为便于判断具身图与已认可的模型、产品图是否协调，保留后二者样式，新增默认「具身六版」页签。具身竖柱收窄并居中，提供窄实柱、渐变柱、侧边线、双细柱、细斜纹和内芯柱。
- 六版共用所选榜单和选中项，可切换四张已有具身榜单。点击「三类对照」将该版本带入完整卡片并排查看，具身智能页同步应用。原型默认使用 B，正式站和成绩数据不变。
- 同目录新增 `six.png`、`sixlight.png`，刷新 `three.png`、`tools.png`、`robots.png`、`robotdark.png`。Chrome 实测六图联动、切换榜单、三类对照、主题与弹窗，375、768、1080、1440 像素宽下四页均无横向溢出。

## 2026-12-30 · 统一成绩卡片原型的竖柱样式

- 修改 `artifacts/chart-preview/index.html`。具身分段柱和常驻数字过于密集，改用与模型、工具相同的竖柱布局、选中读数与切换操作。具身用半透明柱身和顶部色线区分。限制选中底色宽度，给分数预留顶部空间，调整首尾数字位置。
- 更新同目录 `three.png`、`tools.png`、`robotdark.png`、`robots.png` 对照截图。只影响独立预览，正式页面和数据未修改。
- Chrome 验证三个页签、样式切换、明暗主题、成绩弹窗及箭头交互，375、768、1080、1440 像素宽度下卡片无横向溢出。

## 2026-12-30 · 具身评测改用分段竖柱

- artifacts/chart-preview/index.html 将四张具身卡片的横条替换为青绿色分段竖柱，顶部标出原始百分比，底部显示策略名称。柱高按实际数值连续计算，分段只作纹理。高分标签预留 20 像素，超出宽度时图内可滚动，切换选中项时自动跟随。其余类型与正式页面、数据表不变。
- 更新 artifacts/chart-preview/three.png、robots.png，新增 robotdark.png。验证深浅色、分类与原柱形切换、成绩弹窗、翻项，检查 375、768、1080、1440 像素宽度；具身页面柱顶分数无裁切。

## 2026-12-30 · 不同参评对象的成绩图表原型

- 新增 [独立原型](artifacts/chart-preview/index.html)，内嵌现有卡片、图标和 7 张榜单各一组真实成绩快照，保留原始来源。原型仅对选定卡片指定展示类别，未修改正式页面、分类逻辑或两张数据表。
- 基础模型用实心柱，审查产品用描边柱，Harness 用斜纹柱并标注共同底座。厂商未确认时使用类别色。具身策略用统一青绿色横条，直接列名称和数值，超过五项可切换。支持对比原柱形、深浅色、键盘与鼠标选项、当前分组完整成绩弹窗。
- artifacts/chart-preview/ 下 three.png、tools.png、robots.png 为三类对照、编程与工具、具身智能的浏览器截图。实测切换、弹窗和翻项，375、768、1080、1440 像素宽均无页面或卡片横向溢出。原型为独立静态快照，未接入生产构建。

## 2026-12-30 · 修正全零成绩缩略图和同组顺序

- LiveCodeBench Pro 论文表 1 的非推理困难组 11 项均为 0%，原预览选择该组后看似空图。src/preview/scores.ts 仅在原默认组全零时，优先展示同一披露、同一指标下非零项最多的组。其他组仍可选，未改变比较条件或原始 JSON。
- src/preview/CardScores.vue 在同一指标有不同子集时标注当前子集，提示中也保留该信息。零分用基线标记，全零组显示说明。src/preview/ScoreBoard.vue 和缩略图共用 rowsFor，越高越好降序、越低越好升序，同分保持原序，混合方向沿用原表。选中项、横纵图和表格同步。
- tests/evaluation-scores.test.ts 增加默认组、困难组零分保留和 FrontierCode 1.1 Extended 顺序断言。33 项成绩测试、类型检查通过。逐组检查 867 张卡的 17,366 组和 106,725 个值。首页直接定位超时，改在全卡预览中验证同组件深浅主题，并抽查三张详情的横纵图和表格。

## 2026-12-30 · 补 LiveCodeBench 及同类成绩的发布方

- LiveCodeBench 有 16 条原表名称没有绑定模型或厂商，导致 Gemini 等显示为灰色。核对 [主办方的模型标识](https://github.com/LiveCodeBench/LiveCodeBench/blob/main/lcb_runner/lm_styles.py) 及厂商模型卡，修改 content/benchmarks/livecodebench/evaluations/organizer-livecodebench-results.json。28 条都已绑定具体模型。o3-mini (Med) 和 XBai o4-medium 的 Medium 归入推理条件，因此首页同组缩略图从 19 柱变成 17 柱，完整成绩仍在详情页各条件分组中。保留原文和数值。
- content/models/ 增加 opencodereasoning-nemotron-1-1-32b.json、openreasoning-nemotron-32b.json、xbai-o4.json。content/dictionaries/brands.json 与 scripts/score-brands.ts 加入 MetaStone、ECMWF 和 Huawei 的显式映射，复用已有华为图标，在 content/assets/logos/ 增加 metastone.png 与 ecmwf.png。
- 本轮涉及 50 张卡片的 51 个成绩文件，逐条文件、名称、版本、厂商和出处见 [厂商补录明细](artifacts/score-provider-recheck.csv)。除 LiveCodeBench 外，只为可确认归属的原表对象补 subject.provider，不将这些名称直接绑定到具体发布版。共修正 5,297 行、16,799 个值的品牌展示，默认色从 39,958 个值降至 23,159 个。保留缺少证据、匿名、组合方法及品牌尚缺的条目。刷新 artifacts 下成绩覆盖、披露、模型引用、品牌、缺口与复查 CSV。
- src/preview/CardScores.vue 在柱子和选中项的提示中展示厂商并区分披露方，长名称均衡换行。tests/evaluation-scores.test.ts 增加 LiveCodeBench 厂商完整性和 Gemini 04-17 版本、分数断言。
- 内容生成、校验、类型检查和 468 项测试通过。核对全部 106,725 个指标值和模型索引，浏览器验证 359 个品牌图标、867 张成绩卡的浅深主题各 15,354 根柱子，另查 LiveCodeBench 详情及首页 Gemini 选中态。仅更新本地预览。

## 2026-12-30 · 第二轮复查 51 张未齐榜单

- 按 [逐卡复查表](artifacts/score-recheck-51.csv) 保留本轮起点、当前行数、指标增量、证据和未决原因。29 张有新增数值，净增 7,689 行和 26,741 个值。19 张按所列披露核齐，19 张仍只核实部分，6 张存在版本或数值冲突，7 张缺少可靠成绩。未齐的 32 张中有 10 张留空。原先空白的 Harvey LAB 2.0 仅补共识第一占比，未估 Elo，Anthropic ECI 单列 12 月图 1 的公开数据。
- [文件清单](artifacts/score-recheck-files.csv) 列出涉及的模型、卡片指标、披露、品牌和引用。按两表规范在 content/models/ 补 56 份档案，在 content/benchmarks/ 对应目录中调整 benchmark.json 的指标及主指标引用、写入或更新 48 份 evaluations/*.json，去掉与 RoboChallenge 主办方重复的 KDDI 自报文件。保留同一测量的原始来源说明。模型和指标均由生成器供前端读取，未改界面。
- 展开 Open TTS 36 语种、CRI 全部模型、WeatherBench 2 三个温度层、DAIS 分声道与语种、RoboChallenge 总榜和任务等。剔除榜单徽章对模型名称的污染，分离各来源、批次与测试条件。DAIS 的 MAI-Transcribe-2.5 和 Arena 的 Gemini Helium 披露早于模型公开发布，仅保留原表名称。对 Vending-Bench 2 原有 8 条、CoffeeBench 和 Short-Form Bench 各 10 条重新逐项读取美元和误差，修复千分位拆分问题。
- content/dictionaries/brands.json、content/assets/logos/ 和 scripts/score-brands.ts 补充 11 个图标，复用已有品牌并核对映射，发布方映射从 335 增至 356。保留无法确认身份的原文或中性色。刷新 artifacts/ 下的 score-brand-audit、score-brand-gaps、score-model-references、score-model-gaps、score-source-audit、score-row-coverage、score-card-coverage、score-batch-01、score-remaining-audit、score-changed-values、score-next-review 和 score-no-scores 等 CSV。累计表从原 744 张分批时起算，本轮增量看逐卡复查表。
- 全站 877 张中 867 张有成绩，678 张至少关联一个模型版本，1,615 个模型档案。1,273 份披露中 527 份有明确日期。逐项核对 50,939 行、106,725 个值及其生成索引、来源和模型反向引用。停掉本项目预览后重新生成，已恢复 5189 端口。首次高并发测试内存不足，降低并发后 468 项全部通过，内容校验、类型检查通过。浏览器抽查 15 张详情页的横排、竖排、表格和来源，最终双主题各 867 张缩略卡、15,356 根柱及 356 个品牌图标验证通过。未提交或发布。

## 2026-12-30 · 并行复核 744 张评测卡片的成绩与模型引用

- 补回 RTEB 的 NVIDIA 记录及 Arena 模型关联后，468 项测试通过。浏览器复验 335 个发布方的图标和 865 张成绩卡，浅色、深色模式各核对 14,877 根柱。连续加载全站卡片后进入 Arena 详情曾超时，单独重跑 Arena 和 Arena Creative Writing 的首、中、末组，横排、竖排、表格与来源链接均通过。连续跳转超时原因尚未确认。

- 以 [上轮分批清单](artifacts/score-remaining-batches.csv) 为起点，四路按互斥的评测 ID 核对主办方数据、独立实测、论文和厂商原始报告。对照 `MODEL_SCORE_STANDARD.md`，将有原始证据的成绩写入 `content/benchmarks/<id>/evaluations/`，相应指标写入同目录上级的 `benchmark.json`，核实的独立模型写入 `content/models/`。同名别称、配置、复测条件和发布日期分别检查，暂不将未能定位的对象加入模型时间轴。
- `scripts/evaluation-scores.ts` 和 `tests/evaluation-scores.test.ts` 使用原表明确的补充配置区分同模型不同条件的成绩，别名和来源链接不能用来绕过去重。语音识别中插入错误可能使错误率超过百分之百，增加非负的 `error-percent` 单位，仍严格限制普通百分比。
- `src/preview/scores.ts` 与 `src/preview/ScoreBoard.vue` 按批次、指标与条件一起展示无优劣方向的描述性指标，沿用原表顺序。大量指标或配置使用下拉选择，减少横向翻找，保留主题配色和来源跳转，避免超长小数遮挡图表。补充分位、词数和错误率的单位显示。
- 本批 744 张均做过来源核查，其中 693 张按所列原始披露收齐，36 张只核实部分记录，6 张发现版本或分数冲突，9 张无可用分数。全站有成绩的卡片从 414 增至 865，共 43,250 行、79,984 个指标值，674 张至少有一个确切模型版本。剩余 12 张空白包含版本不符的榜单。完整度限于逐卡写明的原表与条件。
- [逐文件变更](artifacts/score-change-files.csv) 对照操作前快照记录了 495 个指标定义文件、824 份新增披露、155 份修订披露、334 个新模型、2 份修正的 Qwen 模型档案和 33 个新增标识的路径、原始来源与影响。RTEB 两家厂商起初使用同一个文件名，检查模型反向引用时发现 NVIDIA 三行被覆盖，现已从原表恢复，分别按 16 和 15 项任务保存，在测试中检查两组数值。Arena 依据主办方模型许可清单补上 32 行版本关联。原表有确定分数但不能锁定模型版本时保留原名，组合系统不拆给单一模型。RoboLab-120 移出了来自旧版 80 任务的五行，Arena 四项原整数改用官方原始精度，详见 [旧值核对](artifacts/score-changed-values.csv)。
- `scripts/content-pipeline.ts`、`scripts/evaluation-scores.ts` 把卡片主指标传到查询索引，区分来源、指标及同一模型的测试条件。`src/preview/scores.ts` 补全时间、费用、吞吐和物理单位。原卡已核验的综合方向与具体指标各自保留。`tests/evaluation-scores.test.ts` 按来源、测试条件核对旧成绩，增加主指标与多版本分数验证。
- `content/dictionaries/brands.json`、`content/assets/logos/` 与 `scripts/score-brands.ts` 按官网和正式发布账号补图标与展示色，已覆盖 335 个发布方名称。沿用同厂映射，个人头像、无法确认的组织关系保留文字和默认色。详见 [品牌核查](artifacts/score-brand-audit.csv)、[默认色](artifacts/score-brand-gaps.csv)、[版本反查](artifacts/score-model-references.csv)。
- [本批核查](artifacts/score-remaining-audit.csv)、[待补记录](artifacts/score-next-review.csv)、[空白卡片](artifacts/score-no-scores.csv) 标出核查范围、冲突、保留原因与链接。[全部卡片](artifacts/score-card-coverage.csv)、[行级覆盖](artifacts/score-row-coverage.csv)、[缺少版本关联](artifacts/score-model-gaps.csv)、[首批卡片](artifacts/score-batch-01.csv) 已刷新。保留原分批表作为起点。
- [披露来源](artifacts/score-source-audit.csv) 共 1260 份，其中 517 份已存公开日期，其余 743 份未据抓取或提交日补写。[论文日期证据](artifacts/score-publication-audit.csv) 单列原有记录、公告与 OAI 元数据。无法确认披露版次与日期对应关系时留空。
- 已完成内容校验、索引生成、类型检查和项目测试。对照源文件逐值核对评测索引、模型反向索引、条件、来源链接、品牌与指标。Chrome 检查全部有成绩卡片的明暗主题，并抽查 15 张详情页多组来源、横排、竖排、表格及链接。只更新本地工作区和预览，未提交或上线。

## 2026-12-29 · 复核剩余成绩覆盖情况并重新分批

- 新增 [剩余核查清单](artifacts/score-remaining-batches.csv)。原分批表包含已经补过的卡片，为避免重复派发，重新按评测 ID 对照 877 张卡片、436 份披露、逐表覆盖记录和前两轮 50 张、86 张的结果。核对了成绩文件路径、行数、成绩值数、关联模型的值数，以及已核全卡片的原表总量。只核对项目记录，未重新访问外部榜单。
- 有成绩的 414 张中，按所引版本和指标已核全 133 张。A01–A05 共 175 张需确定原表总量，A06–A08 共 102 张需核对厂商披露与复测范围。X01 单列 CheXpert、Conceptual Reasoning Index、Arena、Jev 共 4 张。前两张合计暂缓 8 项，Arena 缺旧快照，Jev 的 396 项跨版本差额不计入缺项。
- B01–B10 单列尚无成绩的 463 张，优先核对 144 张有候选表的卡片。清单共 744 个互不重复的评测 ID，保留原批次、链接、定位及核查重点，已回读验证。未修改旧分批清单、模型、成绩、品牌和前端。

## 2026-12-29 · 核查 86 张标为节选的榜单，补录原表参评项

- 按 `MODEL_SCORE_STANDARD.md` 核对本批 86 张卡片所引版本、表格、指标及条件。更新 `content/benchmarks/<id>/evaluations/*.json` 共 90 份披露，其中 3 份新建。74 张新增 1417 行，11 张原有参评范围已齐，Arena 旧快照无法核全。合计从 658 行增至 2075 行、2097 个成绩值。逐份比对，原指标分值和原有模型绑定均保留。见 [逐卡范围、原始链接、定位和文件名](artifacts/score-expand-86.csv)。
- HumanEval 从 8 行补至 125 行，MBPP 从 8 行补至 89 行，两者均区分对话和补全。SQuAD 1.1 录入 178 个系统提交，区分单模型、集成及未注明类型。Bluejay CALLM、Build-a-Chip-Bench 和 SkillsBench 的后续披露各自建档，只补不重合参评项。未证实另行复测的同名异分保留首发值。Arena 保留英语榜和文本榜共 4 行，未将滚动更新的分数并入旧榜，差额留空。90 份披露中 67 份未填无法核实的发布日期。
- 核对 `content/benchmarks/<id>/benchmark.json` 中的指标定义及单位，涉及 finance-reasoning、frontierfinance、milu、mmar、mmau-pro、mmsu、mypcbench、osworld-2、puredocbench。FinanceReasoning 分开记录 CoT 与 PoT 均分，以原 CoT 为主指标。MyPCBench 将完全成功率明确为百分比。
- `content/models/*.json` 新建 285 份模型档案，均有发布依据，其中 46 份有可确认到日的发布日期。此次引用 625 个具体版本，1518 行关联模型，240 行仅保留原表名称，286 行为方法，31 行为服务。未用名称近似关系强行绑定模型。详见 [模型档案、发布方和引用卡片](artifacts/score-expand-86-models.csv)。
- `content/dictionaries/brands.json`、`content/assets/logos/` 和 `scripts/score-brands.ts` 增加 33 个发布方的图标、展示色、来源和显式映射。Moss 与 MOSS AI 分开。优先使用官网和项目标识，配色用于本站图表。20 个模型发布方涉及 47 行，未取得可核实标识的保留文字与中性色。见 [品牌与素材](artifacts/score-brand-audit.csv) 和 [待核标识及涉及卡片](artifacts/score-expand-86-fallback.csv)。
- `src/preview/scores.ts` 对同一发布方、同指标和同条件的不同披露显示日期或来源定位。避免用组内第一个模型的名字代称整组，保留配置区别。`tests/evaluation-scores.test.ts` 分别验证 HumanEval 和 MBPP 两类模式的行数与分组，替换原先仅断言 8 行的检查。
- 同步 `artifacts/score-card-coverage.csv`、`score-row-coverage.csv`、`score-model-gaps.csv`、`score-batch-01.csv` 及品牌审计表。全站 414 张有成绩的卡片共 7929 行、8613 个成绩值，其中 6399 个关联到模型版本。另有 463 张卡片未收录成绩，未扩大本次核查范围。
- 内容校验和生成、Vue 类型检查、466 项测试通过。检查本批全部 2097 个值的源行、批次、指标、条件和适用的模型反向引用。Chrome 解码 286 个发布方图标映射，深浅主题分别核对 414 张卡的 4611 根柱子。86 张详情逐组核对来源、名称、图标、颜色、表格及横竖图共 4194 次绘制。390 像素宽度实测四张长榜首尾切换和四张详情宽度。已重启本地 5189 预览，未提交、未发布。

## 2026-12-29 · 补录 50 张已有成绩的榜单，复核品牌和前端引用

- 范围仅限上一轮标为“已核出差额”的 50 张卡。按 `MODEL_SCORE_STANDARD.md` 复查各自引用的原表，不把其他版本的新榜混入。上轮 OpenVibeEval 的 Muse Ember 行为 N/A，说明中的 a11y 被误算为数值，故可核对的有名有分项从 2927 修正为 2926。Jev 版本冲突仍单列，未改其成绩。
- `content/benchmarks/<id>/evaluations/*.json` 沿用原披露和完整指标键，49 张增长，1 张只有混合输出未新增。由 535 行增至 2918 行，增加 2383 行。20 张 Vals 共 1279 行，9 张 Artificial Analysis 连同 Open ASR、OmniDocBench、BHL OCR 共 618 行，其他 18 张共 1021 行。原 535 行的指标及分值均保留。更新原表定位、覆盖范围及条件，保留原榜名次、区间、模型别名与特殊对象。详见 [50 张卡及对应成绩文件](artifacts/score-expand-50.csv)。
- 48 张按所引表格和指标收齐。CheXpert 的 desmond、adoudou 共 5 行同名异分未能区分版本，Multi-CNN ensemble、Haruka_Hamasaki 各有一条重复待核。原先不计入分母的 13 条无名提交仍未收录。Conceptual Reasoning Index 的 Gemini 4 Neon 混入 Argon 与不同推理设置的输出，仍不作为单模型成绩。以上 8 项与 1 条无分数记录见 [排除说明](artifacts/score-expand-50-exclusions.csv)。
- `content/models/*.json` 新建 303 份独立版本档案，均附发布依据，81 份有核实到日的发布日期。此次使用 616 份模型档案。2304 行引用具体版本，另 614 行按原名、服务或方法保留，不进入具体模型索引。逐项列出 [档案文件、归属和引用卡片](artifacts/score-expand-50-models.csv)。全站共 414 张有成绩、6512 行、7184 个成绩值，其中 5359 个绑定模型。
- `content/dictionaries/brands.json`、`content/assets/logos/`、`scripts/score-brands.ts` 新增 39 份品牌记录与对应图标，补全 Fireworks AI、Zyphra、Nyra Health、Subquadratic、Hume AI 的展示色，复用 Amap，新增 45 个明确发布方映射。图标取自产品官网或发布团队主页，配色用于本站展示。17 个发布方涉及 24 个模型，未确认可复用标识，保留单项降级。详见 [品牌出处与文件](artifacts/score-brand-audit.csv) 和 [待核标识](artifacts/score-expand-50-fallback.csv)。
- `src/preview/scores.ts` 在同一披露同一指标内优先展示参评项数较多的可比组，原表行顺序、来源优先级、条件隔离保持不变。`src/preview/CardScores.vue` 为密集缩略图保留可操作的最小柱宽并允许横向滚动。`src/preview/ScoreBoard.vue` 在同一组包含不同对象类型时使用“参评对象”，避免把方法和服务标成模型。仍限本地 scores 预览。
- 同步 `artifacts/score-card-coverage.csv`、`score-model-gaps.csv`、`score-row-coverage.csv`、`score-missing-entries.csv`、`score-batch-01.csv` 的数量、定位和排除说明。未收录明细保留本轮 8 项及此前 Jev 单列的 396 个配置。原批次分配及历史快照不变。
- 验收时 Vite 占用生成目录导致 Windows 重命名失败，重启本项目 5189 预览后完成生成。内容校验、Vue 类型检查和 466 项测试通过。对照全部 3070 个目标成绩值检查来源、条件、指标、模型和反向索引。Chrome 成功解码 253 个发布方映射的图标，深浅主题各核对 414 张预览卡片的 3847 根柱子，逐组核验 50 张详情的来源链接、表格名称、横竖图共 6140 次绘制及图标、颜色。390 像素宽度实测长榜首尾切换和四张详情页。未提交、未发布。

## 2026-12-29 · 已有成绩的卡片与来源表差额核查

- 上一批“新增成绩”只统计有记录的卡片，无法判断整榜是否收齐。新增 [逐卡核查表](artifacts/score-row-coverage.csv)，覆盖 414 张已有成绩的卡片、433 份披露、4129 行。分别统计原表参评项、入库行、未收录项、已收录但未绑定具体版本的行、不同版本数和成绩值数。未核定的差额留空，不按零计。
- 用项目引用的原榜快照、固定提交和论文表格比对。第 1 批 11 张原表合计 297 项，已收 171 行，差 126 项。此前 39 张原表 2630 项，已收 364 行，差 2266 项。合计 50 张差 2392 项。TaxCalcBench 按 bdb7f04 的 TY 2025 主表核对名称、搜索条件及 strict 值，73 项中已收 56 项。未混用更新的主表。
- 单列 Jev 版本冲突。卡片标题为 0.3，但固定提交 3c7e6c3 的 v03.json 内部标注 0.4.1，407 个公开配置中已收 11 个。差 396 个配置不能计为 0.3 缺项。其余 363 张待核，含 86 张说明有节选线索、102 张仅有厂商披露或复测、175 张尚未核定总量。
- 新增 [未收录项清单](artifacts/score-missing-entries.csv)，含可定位的 2359 项及单列的 Jev 396 项，附表内顺序（可核实时）、名称或配置和来源。Matbench Discovery 的 58 项中仅取得前 25 项名称，另 33 项只计数量。差额包括基线、不同推理条件、系统组合、版本不明或样本不全的记录，不能直接当作独立模型数或可补录数。
- 校验两个 CSV 的列数、评测 ID 唯一性、来源、明细与逐卡数量及原表差额，逐卡成绩值数与已有覆盖统计一致。只新增核查报表并更新本日志，未改模型、评测、成绩、前端或原批次分配。

## 2026-12-29 · 第 1 批成绩核查，51 张中 48 张新增成绩

- 按 `artifacts/score-review-batches.csv` 第 01 批编号 1–51 核查，不改后续批次编号。研究范围登记于本地 `artifacts/candidates/scores-b01/manifest.json`。新增 [逐卡核查表](artifacts/score-batch-01.csv)，列出全部 51 张卡的文件名、核查结果、披露日期、原始来源、表格定位和限制。新增 [模型清单](artifacts/score-batch-01-models.csv)，列出本次 116 份模型文件、发布依据、引用评测、图标及配色。
- `content/benchmarks/<id>/benchmark.json` 对 48 张已录入卡片补充具名指标、单位、方向和必要的主指标引用。保留原卡中多种统计口径的整体方向，各成绩指标分别按实际方向展示。未修改卡片正文和样例。对应 `evaluations/*.json` 新增 48 份原始披露，869 行、1262 个成绩值，其中 993 个关联 272 个明确的模型版本。25 份披露可确定发布日期，另外 23 份不使用抓取时间或网页修改日代填。部分榜单只收录可核实的子集或指定列，范围见逐卡记录。
- M-GATE 的两项均值分别取 30 语种语法和 29 个目标语种困难翻译。RelArena-α 的模型榜与模型加系统榜分别保存，SEC-bench Pro 使用 v2 的三组数据。Higgsfield 复核专项榜前十，未使用综合视频榜。MASK 主办方未注明测试集提交哈希，AA-AgentPerf-Local 未注明运行工具提交版本，按官方榜单单独披露并在卡内注明边界。DeepResearch Bench II、WorldArena、RelArena-α、AA-AgentPerf-Local、Artificial Analysis Search Index 共 5 张保留原表名、研究系统、方法、硬件构建或搜索服务，不强制绑定基础模型。
- 暂缓 3 张，未建空成绩文件。CursorBench 官网现为 4.1，卡片固定 4.0。Fireworks 公开数据为 12 月 28 日，缺少卡片要求的 12 月 11 日分区快照。AA-Video-Editing 官网现为 v1.2，卡片固定 v1.1。
- `content/models/*.json` 新增 116 个版本，均有发布链接，其中 41 个有明确发布日，其余 75 个省略日期。`scripts/score-brands.ts`、`content/dictionaries/brands.json` 与 `content/assets/logos/` 增加 18 个发布方映射，复用 LAION、Boson AI 的原图，另存 16 个经核对的机构或项目标识。更新 [发布方来源](artifacts/score-brand-audit.csv) 和 [208 个发布方的色板](artifacts/score-brand-palette.png)。基色是官网或标识代表色。本批 51 个值仍使用灰色，其中 47 个无明确单一发布方，另 4 个涉及 Lefei、Kairos Materials 和 WizardLM Team，未使用个人或默认头像。
- `src/preview/scores.ts` 为分钟、比值、名次、Elo 和 MCC 补充单位，统一缩短绝对值小于 1 且文本超过 7 个字符的数值及区间显示。`src/preview/CardScores.vue`、`src/preview/ScorePlot.vue` 复用相同的读数格式，避免 EVA 等长小数挤占图表。原始成绩、数值计算和置信区间精度不变。
- 刷新 [全量清单](artifacts/score-card-coverage.csv)、[未关联模型清单](artifacts/score-model-gaps.csv) 和 [筛选页](artifacts/score-coverage.html)。877 张公开卡片中 414 张有成绩，366 张至少关联一个模型，48 张仅有特殊对象，463 张没有成绩。全站共 433 份披露、4744 个值，3488 个值已关联具体版本。原分批计划第 2–11 批尚有 503 张，和本批 3 张暂缓、5 张无具体模型关联分别统计。
- 内容校验、内容生成、Vue 类型检查、466 项测试通过。对照原始披露检查正反索引、模型引用及日期顺序。Chrome 解码 208 个发布方标识，深浅主题分别检查 414 张卡片的 2602 根柱子，逐组对照新增 48 个详情页的来源链接以及横竖图上的名称、颜色和图标，共 2524 次展示检查通过。统计页另验分类、搜索、重置与 390px 窄屏。本地预览端口 5189，未提交或发布。

## 2026-12-29 · 将 554 张未关联具体模型的评测卡片分为 11 批

- 新增 [分批核查清单](artifacts/score-review-batches.csv)，以 `artifacts/score-model-gaps.csv` 为基础增加批次、批内序号、范围和核查重点，保留原有来源链接及排查记录。按现有证据和分类组织，每批 38 至 58 张，方便分别核查和验收。
- 第 1 至 4 批共 195 张有候选表，先查同时有榜单链接的 51 张。第 5 至 7 批分别处理 55 张有榜单链接但未检出静态表的卡片、38 张上次清单未覆盖的新增卡片、56 张来源或口径存疑的卡片。第 8 至 10 批按领域拆分其余 167 张未检出静态表的卡片。第 11 批单列 43 张已有成绩的卡片，先核对 11 张原表名称，再确认 32 张方法、服务和框架的对象类型。
- 回读 CSV，对照 `artifacts/score-card-coverage.csv` 检查 554 个评测 ID 无重复、无遗漏。仅制定计划，未采集或改写成绩、模型、品牌及前端。

## 2026-12-29 · 统计全站评测成绩与具体模型的关联情况

- 上次清单仅有 839 张卡片。本次按 877 张公开卡片逐一读取 `content/benchmarks/*/evaluations/*.json` 和 `content/models/*.json`，对照前端卡片目录和按评测、按模型的两份成绩索引。385 份披露共 3482 个成绩值，其中 2495 个关联到 513 个具体模型版本。以有效的 `modelId` 为准，厂商配色或图标不参与判断。
- 新增 [全量清单](artifacts/score-card-coverage.csv)，列出板块、分类、成绩值数、模型版本数、未关联的原表名称及来源。511 张没有成绩，43 张有成绩但没有具体模型关联，172 张部分关联，151 张全部关联。保留原来的 `artifacts/score-coverage-2026-12-29.csv`，历史排查线索和最新收录情况分列。
- 新增 [未关联具体模型的 554 张卡片](artifacts/score-model-gaps.csv)。优先列出同时具备卡片榜单链接和上次候选表线索的 51 张。43 张已有成绩的卡片中，11 张只有原表名称，另外 32 张记录方法、服务或框架，不能直接当成模型。未重新核查外部榜单，未新增或修改业务数据和前端代码。
- 新增 [可筛选统计页](artifacts/score-coverage.html)，默认列出未收录成绩的卡片。Chrome 验证五个状态计数、榜单及候选表筛选、板块与分类联动、LiveCodeBench 搜索、重置和 390px 窄屏。两份 CSV 分别回读 877 和 554 个唯一评测 ID，原表成绩值、模型档案与双向索引核对通过。

## 2026-12-29 · 复核 86 项评测中缺少品牌的 447 条成绩

- 以操作前的 393 行、447 个指标值为范围，按 GUI 与视觉、音频与检索、机器人、其余评测分组核对主办方原表、论文、发布仓库和模型卡。核查清单保存在本地 `artifacts/candidates/gray-identities/{list.md,manifest.json}`。逐文件变更原因及影响见 [gray-score-files.csv](artifacts/gray-score-files.csv)。
- `content/models/*.json` 新建 107 份独立版本档案。保留确切版本后缀，47 份有可核实的发布日期，其余 60 份省略日期。未改动原有 414 份档案。119 个成绩值关联到 115 个模型版本，包括复用的 8 个版本。UI-Vision 原有 13 个灰色项均已关联模型，包括 Jedi、TongUI、UGround、ShowUI，原榜名称与对应版本均在核查表中保留。
- `content/benchmarks/*/evaluations/*.json` 修改 81 份披露文件中的 308 行，另外 5 份保持原样。只确认署名的 227 个指标值保留原类型，分别为方法 148、原表名称 50、服务 21、框架 8。对照原始快照，86 份披露的行序、指标值、条件、来源、日期、范围及非目标行一致。未新增成绩，仍为 3482 个值。
- `scripts/evaluation-scores.ts`、`src/preview/scores.ts` 为方法和框架支持可选的发布方，继续通过模型表或特殊主体读取署名。`tests/evaluation-scores.test.ts` 验证该署名能传到图表且不进入模型索引。
- `scripts/score-brands.ts` 补充 98 个明确的发布方映射。`content/dictionaries/brands.json` 为 22 个已有品牌补色，新增 76 个品牌及其来源，原图保存于 `content/assets/logos/`。图表基色取自官网、发布材料或组织标识中的代表色，包含本站为多色和黑白标识选用的展示色。未把个人头像、默认头像或联合署名中的单个机构用作项目图标。更新 [190 个发布方的来源及用量](artifacts/score-brand-audit.csv) 和 [图标色板](artifacts/score-brand-palette.png)。
- [逐项核查表](artifacts/gray-score-audit.csv) 记录原表定位、模型与署名依据、品牌及素材链接。321 条已有品牌，另外 [126 条保留灰色](artifacts/gray-score-pending.csv)，其中 101 条归属待核，25 条有署名但缺少可单独使用的可靠标识。暂缓项包括匿名系统、组合方法及来源冲突的条目。
- 内容校验通过 877 项、1254 个案例、22 份报告。重新生成内容，Vue 类型检查和 466 项测试通过。Chrome 解码 190 个发布方的标识，在深浅两种主题分别检查 366 张成绩卡的 2112 根柱子。86 个详情页逐组核对原表链接和横竖图的模型名、颜色、图标，共 894 次目标成绩展示检查通过。保留 [UI-Vision 深色横图截图](artifacts/gray-ui-vision.png)。

## 2026-12-29 · 详情页先看站内案例，再看评测成绩

- `src/composables/detailReading.ts` 和 `src/components/DetailNavigation.vue` 将导航与滚动高亮顺序统一为站内案例、评测成绩、样例获取、评分解读、数据与来源。默认选中站内案例，无成绩时继续跳过评测成绩。
- `src/views/DetailView.vue` 将成绩区移动到案例和任务要求之后、样例获取之前。保留原有锚点，点击首页分数仍可直接跳转成绩区。
- Vue 类型检查通过。Chrome 在 1280px 和 390px 宽度核对 MathVista 导航和正文顺序、前三项点击定位、滚动高亮与 `#results` 直达。另核对 MedGuardBench 无成绩时仅显示四项导航，无空成绩区。

## 2026-12-29 · 详情页评测成绩跟随全站深浅主题

- `src/preview/ScoreBoard.vue` 去掉强制浅色模式和固定白底，面板、来源、分组标签、操作按钮、表格、模型选择弹窗和搜索框改用全站主题变量。现在跟随系统或手动切换，保持当前选择。
- `src/preview/ScorePlot.vue` 让横竖图的底色、分数描边、文字、网格线、零线、条形轨道、悬停高亮和提示框跟随主题。给品牌原图保留小块白色衬底，避免黑色标识融入深色背景。下载 SVG 时写入当前实际颜色，脱离网页后仍能看清。
- `src/preview/scores.ts`、`src/preview/CardScores.vue` 合并首页和详情页的品牌配色逻辑，深色背景共用同一套亮度处理。未变更品牌字典、模型、成绩或引用。
- 验证通过 Vue 类型检查及 31 项成绩与品牌测试。在 Chrome 验证 MathVista 跟随系统、手动切换、悬停、表格和模型选择，测试 390px 窄屏与桌面端，并在浅色环境独立打开深色横竖图 SVG 验证底色及柱色。另检查 AA-Briefcase 多分组与 UI-Vision 双列横排。

## 2026-12-29 · 首页和成绩预览统一移除成绩表头

- 之前只有首页缩略卡片通过 CSS 隐藏表头，独立成绩页仍显示厂商来源、数量和箭头。`src/preview/CardScores.vue` 直接删除这组标签及柱图下重复的厂商说明，当前项来源随选中成绩切换，在模型读数悬停提示及无障碍名称中保留。卡片仍可点击模型和分数进入详情，列表模式仅以指标名称作为成绩入口。
- `src/styles/benchmark-card.css` 移除原来只对首页缩略卡片生效的隐藏规则。未修改成绩、模型、详情页及引用。
- Vue 类型检查通过。Chrome 核对 `/scorecards/` 的 366 张卡片和对应列表行，首页抽查当前加载的 10 张带成绩卡片及对应列表行，均不再显示来源和数量标签。点击列表指标可进入详情成绩区。

## 2026-12-29 · 复核模型成绩的发布方配色和图标

- `content/dictionaries/brands.json` 按本轮操作前的 475 条字典记录核对，新接入 55 个品牌，共 530 条。修正 28 个已有品牌的基色，为已有但缺色的条目补色，整理 Qwen、Tencent、Z.ai 显示名。Qwen 以前用了阿里橙，现按 Qwen Chat 和 Qwen3.8 发布主图选用蓝色 `#082dff`，覆盖其 56 个模型和 270 条成绩值。Alibaba 保留独立橙色。LAION 白色图标增加深底，避免在白底消失。
- `content/assets/logos/` 新增 55 份品牌素材。替换 `qwen.png`、`bytedance.png`、`mistral-ai.webp`，解决标识版本与小尺寸留白问题。素材来自产品官网、发布组织或项目账号。具体文件名、原始资源和出处逐项列在 `artifacts/score-brand-audit.csv`。核查表区分官网取色状态、报告图和本站选色理由，缺少品牌规定时只作展示选色。`artifacts/score-brand-palette.png` 按生成后的 92 个发布方名称展示图标与浅底基色。
- `scripts/score-brands.ts` 将 56 个模型发布方和其他明确标注的成绩主体共 92 个名称显式对应到 91 个品牌，Cohere Labs 与 Cohere 共用品牌。414 个模型均有映射。3,482 条成绩值中 3,035 条有明确发布方，其余 447 条保留中性色，不按名称猜测。未修改模型、成绩、卡片的业务数据或引用。
- `MODEL_SCORE_STANDARD.md`、`src/content/schema.ts` 在品牌字典明确可选的深底色 `darkColor`，LiveKit 按品牌指南在浅底用 `#002cf2`、深底用 `#1fd5f9`。`src/preview/scores.ts`、`src/preview/CardScores.vue` 统一暗色卡片柱子和选中栏的配色，取消专门针对 OpenAI 的处理。缺少官方暗色版时对低亮度颜色统一提亮。`src/preview/ScorePlot.vue` 给横竖图的柱子加细轮廓，便于辨认浅色。
- `tests/score-brands.test.ts` 核验映射唯一性、素材加载、颜色传递、Qwen 与 Alibaba 分离及别名复用。重新生成内容后，877 张卡片内容校验、Vue 类型检查、465 项测试全部通过。Chrome 验证 92 个发布方图标可解码，366 张成绩卡片在深浅主题下各核对 2,112 根柱子，详情横竖图抽查共 728 根柱子覆盖 92 个名称。本轮未发布。

## 2026-12-29 · 批量收录 38 项 AIHOT 评测、更新 11 张已有卡与 32 个官方品牌

- **收录范围与基线**：对照待审清单（39 NEW + 10 UPDATE）与本地 `main`（`1834ddc7`，较 `origin/main` `9de6f0a8` 落后 2 个前端提交，不涉及 `content/benchmarks/`），在保留工作区既有 V1.0 模型成绩迁移改动的前提下，新增 **38 张评测卡**（目录总数 839 → **877**）、增量更新 **10 张已有卡 + 1 张联动卡（`voice-code-bench`）**，并在 `content/dictionaries/brands.json`（442 → **530** 条，含 V1.0 迁移新增项与本次 **32 个**新官方品牌）及 `content/assets/logos/`（新增 32 份官方 Logo）完成标识补齐。
- **暂未建卡**：**#2 供应链 Agent Benchmark（IBM × 徐工 × 火山引擎）** 因仅见新闻通稿与白皮书任务描述，缺乏公开题集、评分细则/权重、型号成绩、代码/HF 仓库与第三方采用，评为 D 档暂不建卡。
- **分类与防撞名/防混用修正**：
  - `turnbench`、`easy-turn-testset`、`ke-semanticvad-bench`、`smart-turn-bench` 按站内同族惯例统一归入 `multimodal/understanding`（未放 `speech-asr`）；`medagentsbench` 修正为 `medical-legal/healthcare`；`new-yorker-caption-contest` 修正为 `multimodal/understanding`；`industryor`/`earth-bench`/`biomni-eval1`/`chembench-jablonka`/`matscibench` 补挂 `topicId: "ai4s"`；`scitab` 归入 `context` 对齐 `hover`。
  - **`hush-bench-asr`**（原 #37 Hush-Bench）重命名消歧，避免撞名无关论文 `arXiv:2606.06055`（对话代理敏感记忆边界）。
  - 品牌反混用与归属校正：`instructttseval` 用 `fudan-nlp`（禁混 `fudan-disc`）、`gisa` 用 `ruc-nlpir`/`kuaishou`（禁混 `ruc-ai-box`）、`sstqa` 用 `opendatabox`（禁混 `sjtu-agentehr`）、`biomni-eval1` 用 `stanford-university`（禁混 `edison-scientific`）；`voices-in-the-wild-bench` 依 `arXiv:2605.19833` 首页校正 `publisher` 为“Mega-ASR 作者团队（NTU、NUS 与上海 AI Lab）”并配 `["ntusg","nus","shanghai-ai-lab"]`；`scitab` 纠偏为 `["nus","sea-ai-lab"]`；`matscibench` 依 `arXiv:2510.12171` 设为 `["ucla","upenn"]`；`ke-semanticvad-bench` 设为 `["ke-team"]` 并注明上游源自 Tencent AI Lab；`elaipbench` 设为 `["southeast-university","huawei"]`。
- **集成收口修复**：
  - 消除 10 处与既有目录的 `order` 碰撞（`instructttseval`→30411、`turnbench`→30421、`open-universal-arabic-asr-leaderboard`→30201、`casablanca`→30211、`smart-turn-bench`→30431、`ami-meeting-corpus`→617、`gigaspeech`→618、`librispeech`→619、`monsoon-asr`→29111、`ffasr-leaderboard`→30221）。
  - 修复质量门禁与测试暴露的 21 处问题：`gisa`/`industryor` 移除 `raw` 违禁键 `*_excerpt`（改为 `paper_sentence`/`question`）；8 张卡 `summary` 精简至 ≤80 字；`voxenes-2026`/`earth-bench`/`robodojo` 的 `limitations` 移除“本站”视角表述；`test-of-time` 去除两条 `explanation` 中的答案剧透；`smart-turn-bench`/`librispeech`/`monsoon-asr` 的 `sample.source` 固定为 HF commit `tree/<sha>`；`open-asr-leaderboard` 恢复“成员记录”表述；`tests/leaderboard-cards.test.ts` 对齐 `harness-leaderboard` `v0.1.24` 与 `29 个公开 harness`；相关卡片均已同步重签 `content/reviews/<id>.json` 并通过 `checkReview`/`checkPendingReview`。
- **真实案例与许可要点**：
  - 含 `samples.json` 与本地合规音频/许可原文：`librispeech`（CC BY 4.0，`test.other` MP3）、`monsoon-asr`（CC BY 4.0，清除元数据 MP3，隐藏 12 项个人/设备属性）、`hush-bench-asr`（CC0，3 段原始 WAV）、`smart-turn-bench`（CC BY 4.0，2 段无损 WAV）、`livekit-eot-bench`（追加 CC BY 4.0 `zh__2258` 原始 WAV 并保留 `ar-462`）；另有 `insightbench`（MIT，实证 `flag-1` 335 vs 336 冲突）、`chembench-jablonka`（MIT）、`test-of-time`（CC BY 4.0）、`biomni-eval1`（Apache 2.0，避开 LAB-Bench 子题）、`mortarbench`（CC BY 4.0）等。
  - 版权/加密受限项（`voices-in-the-wild-bench`、`new-yorker-caption-contest`、`turnbench`、`gisa`、`ffasr-leaderboard`、`matscibench`、`elaipbench`、`medagentsbench`、`ami-meeting-corpus`、`gigaspeech`、`spgispeech`、`casablanca`、`chime-6`、`hume-voice-replication-leaderboard`、`instructttseval`、`speechfc-eval`、`easy-turn-testset`、`ke-semanticvad-bench`、`voxenes-2026`、`nyra-verbatim-speech-benchmark` 等）严格走 `case-study.json` 或纯文字 `editorial` 节录，不镜像未授权音频/漫画/教材/论文全文或解密题库。
  - 11 张更新卡：`senior-swe-bench`（订正表 1→表 3 与 95 题分母）、`robodojo`（补 Verified 2026-12-01 与 Epoch 审查，保留 pre-Verified 表 1）、`harness-leaderboard`（升锚点至 `v0.1.24`，保留 `v0.1.22` 历史快照；未证实的 506/165,425 等数字暂未写入）、`open-asr-leaderboard` 联动 `voice-code-bench`（补默认 9 列具名、15 语种与 CTEM `Qwen/Qwen3.8-27B judge`）、`full-duplex-bench`（补 v3 三场景与源码口径差异，严隔 v1）、`deepsecbench`（复用 `aa-cyber-index` 协议链接）、`owe-bench`（补 `arXiv:2611.30017v1` 与图 6 文字落差）、`livekit-eot-bench`（追加 `zh__2258`）、`oolong`（补 Droste 第 3 题实核记录）、`tum-vi`（修 `reuse.status` 为 `permitted` 并外链 OpenVINS CSV/KSF 视频）。
- **最终验证结果（全绿）**：
  - `npm run validate`：**PASS**（`877 public entries, 1254 samples and 22 reports`）。
  - `npm run content:generate`：**PASS**（停掉当时占用 `.generated/` 的 `.scratch/serve-preview.mjs` PID `30756` 后成功生成 `877 public entries; excluded 0 drafts`；该服务随后又由父进程 PID `37784` 拉起为 PID `11516`，建议后续给 `.scratch/serve-preview.mjs` 的 `watch.ignored` 补忽略 `.generated/`）。
  - `node_modules/.bin/tsx.cmd --test tests/*.test.ts tests/*.test.mjs`（基于最新 `.generated/`）：**465/465 PASS（0 fail）**。
  - `vue-tsc --noEmit`：**PASS**（零类型错误）。
  - `node_modules/.bin/tsx.cmd scripts/build-site.ts`：**PASS**（`Verified 877 reconstructed benchmark records`、`Verified 951 static pages and GitHub Pages 404`；末尾 `replaceOutput` 交换 `dist/` 时遇瞬时 Windows `EPERM`，已将通过校验的 `.dist-stage-iVhtIg/next` 移入 `dist/` 并清理暂存目录，确认 `dist/index.html` 与 `dist/benchmarks/` 877 个目录就绪）。
  - 合并提示：后续合入 `origin/main`（`9de6f0a8`）时需手动解决 `UPDATE_LOG.md` 与 `src/views/DetailView.vue` 两处既有重叠冲突。

## 2026-12-29 · 收窄宽屏目录两侧留白

- `src/styles/catalog.css` 将四个评测目录页的容器最大宽度从 1400px 提至 1600px。目录页的页头、搜索区、分类栏、卡片区与页脚沿用同一条对齐线。分类栏和列间距保持不变，新增宽度由卡片均分。评测详情页及手机端保留原宽度。
- 本地 Chrome 在 1665px 视口对照调整前后，两侧各减少 100px 留白，单卡从 357px 增至约 424px，保留三列等宽和简介下方的成绩图。检查四个目录、两种视图及 320 至 1920px 的 15 档宽度，未发现列宽异常或横向溢出。点击成绩进入详情，确认详情容器仍为 1400px。

## 2026-12-29 · 统一目录卡片宽度

- `src/styles/benchmark-card.css` 删除依据相邻成绩卡片切换弹性布局和跨列宽度的规则，解决 MBPP 夹在普通卡片之间时单独占满一行的问题。复用 `src/styles/catalog.css` 现有网格，超过 1190 像素为三列，701 至 1190 像素为双列，700 像素及以下为单列。保留卡片内部的简介、标签、成绩图表和原有自适应布局。未改动内容数据和排序。
- 本地 Chrome 检查四个目录、839 张卡片、卡片及列表两种视图和 11 档视口宽度，未发现列宽异常或横向溢出。1070 像素视口下 MBPP 与 LiveCodeBench 各宽 388 像素，1360 像素下与 SWE-bench 同排各宽 339 像素，390 像素下为单列。三种布局均可悬停切换模型名和成绩。

## 2026-12-29 · 启动并检查本地成绩预览

- 复用已运行的 Vite 成绩预览服务 `http://127.0.0.1:5189/`。Chrome 实测首页 615 张卡片中有 303 张带成绩缩略图，滚动至 LiveBench 2.0 验证按需加载。跨目录的 `/scorecards/` 显示 366 张带成绩的卡片。
- 用 SWE-bench Verified 核对悬停切换模型和分数，再点击成绩跳转到详情原表定位。本次仅更新 `UPDATE_LOG.md`，未更改前端、数据或线上站点。

## 2026-12-29 · 复核已收录的模型、成绩和暂缓项

- 本轮范围固定为上轮已有的模型、成绩和暂缓清单。操作前将模型、评测卡片、披露、清单和更新记录保存到本地 `artifacts/research/score-v1/recheck/start.zip`，未扩展卡片或模型目录。
- 在 `artifacts/research/score-v1/` 保留模型、论文、网站复核结果及 `recheck/` 下的原表核对材料。逐格对照原先 76 批厂商模型卡的 412 个原值（含暂缓项），检查表头、原始分数、特殊脚注、榜单版本和日期。动榜历史观测与原始披露分别核对。
- `content/models/*.json` 修改 36 份档案。核实 31 个原缺失发布日期，修正 Qwen2-VL 7B 的日期，更新部分官方原文链接。414 个版本中有 364 个核到日，50 个保留空缺。DeepSeek-V3 Base 的公告明确链接开源权重。DeepSeek-Coder-V2 的 API 升级与独立开源 Instruct 版本没有混用。Vicuna 版本按 FastChat 权重表、LLaVA-1.5 按公告和 Model Zoo 对照。
- `content/benchmarks/*/evaluations/*.json` 更新原有 236 份，另将原先暂缓的 25 个数值分入 5 份独立复测批次。IBM 的 DocLayNet v2、Creative Layouts 按相同内部留出页和评分方法各恢复 7 项。Kimi 的 DeepSearchQA、FinSearchComp 仅恢复明确标星的 4 项和 2 项。Z.ai 在 MCP-Atlas 的统一复测恢复 5 项。均沿用迁移前原值，禁止转引竞品混入厂商自报。
- 核对 154 批论文、150 批网站来源和 76 批模型卡。89 个论文链接补充版本或表格定位。独立核对版本、可公开查阅的日期和原文数据，论文单版公开日交叉核对分日公告及 arXiv OAI 记录。缺证据不套用模型发布日、论文提交日、榜单更新日或采集日。原 380 批有日期的从 15 增至 127，拆分后的 5 批中另有 3 批同源有日期。合计 385 批中 130 批有日期，255 批未定。Arena 两批按历史快照展示，记录实时榜差异。
- `content/benchmarks/*/benchmark.json` 修订 53 张卡片的指标、名称和单位。FLEURS 的英语 WER 与 CER 分开。Bluejay CALLM 的原名次对应 pass⁵，撤下错误附在 pass@1 上的 7 个名次。LiveCodeBench Pro 表 3 确认两条 Gemini 2.5 分别为实验版和预览版，保留原成绩，解除与正式模型的关联。修正 5 处来源定位，补充 ProgramBench Pro 的运行框架、任务数和局部裁判范围。
- `scripts/evaluation-scores.ts`、`src/preview/scores.ts` 生成展示分组时保留行备注中明确标为「配置」的限制，区分基础模型、提示与取分策略、预算及回退设置等差异。原表名称、参考链接不参与该分组。两类业务 JSON 未扩充字段。`tests/evaluation-scores.test.ts` 复查当前存量的披露与版本先后、正式版误挂、复测行数和来源、指标、排名与分组。
- `artifacts/score-coverage-2026-12-29.csv` 同步 839 张卡片的覆盖、定位、URL 和批次路径。`artifacts/score-migration-review.csv` 保留 251 个暂缓原值和原因。`artifacts/score-source-audit.csv` 逐批记录 385 份原始来源、日期、定位和复核程度。论文缩写、跨列及合并单元格等未能自动确认的情况单独说明。未将数值命中等同于已核实具体模型版本。
- 本地 `artifacts/research/score-v1/{models.csv,missing-model-date.csv,missing-date.csv}` 同步最新清单，`disclosures.csv` 仍保留迁移前的历史批次记录。`recheck/{vendor-match.csv,page-match.csv,recovered.csv,release-evidence.json,extra/}` 保存厂商表、网站行列、恢复依据、补查公告及原表材料。121 批共 1,905 个网站数值通过原表、图表数据或原文定位对照，其中 106 批使用采集快照，15 批直接回查页面。核验针对来源与引用，未重新运行外部评测。
- 对照 `before.zip` 的 3,733 个原始数值，展示 3,482 个，暂缓 251 个。366 张有成绩的卡片保持不变。406 个具体版本关联 2,376 个值，另 1,106 个值属于原表名称、方法、服务或框架。保留 686 个适用的原榜名次、324 项置信区间及 293 项误差。未新增模型、评测或外部测量，未发布。
- 验收通过。全套 464 项测试、Vue 类型检查及内容校验通过。最后补全定位和 ProgramBench Pro 框架后，重新生成索引，复跑 30 项成绩专项测试、原值对账与内容校验。Chrome 再次逐组切换 366 张卡片的详情，核对首页默认组 2,112 个图表值及详情 3,482 个值、名称、单位、来源链接、发布方、定位及有记录的披露日，零失败。另检查四个目录、两种视图和七档宽度，以及品牌配色、缺图降级、无成绩和横纵图表。预览保持本地模式。

## 2026-12-29 · 按 V1.0 整理已有模型与成绩

- 迁移前将 437 个模型、368 份披露、367 张相关卡片、品牌字典、成绩投影、测试和预览源码存入本地核验副本 `artifacts/research/score-v1/before.zip`，保留 3,733 个原数值、历史观察日和原始条件。此次仅整理存量。
- `scripts/evaluation-scores.ts`、`scripts/benchmark-facts.ts`、`scripts/content-pipeline.ts`、`src/content/schema.ts` 改用 V1 模型、披露、指标与颜色校验。投影按目录、批次、行和完整指标生成双向引用，阻止跨厂商自报、重复测量、条件冲突和无效日期。
- `content/models/*.json` 仅保留模型身份与有出处的发布日期、链接。Muse Spark 1.3 Max 归为 max 档，LLaVA-NeXT-34B 对齐同一发布，缺少可区分版本依据的 DeepSeek 标签、Gemini 1.5 Pro 0523 沿用原表对象，移出具体版本索引。EdgeBench 明示的预览版单独处理。区分 Google 独立发布的 Gemini 3.8 Live 两个型号。
- `content/benchmarks/*/{benchmark.json,evaluations/*.json}` 拆分指标、保留原始数值、原榜名次、区间、票数和正负误差。运行窗口、样本总量、配置及链接按原义保存在说明和核验记录。厂商复测独立分批，移出未确认原测的对照列。MedGuardBench 暂缓展示。[Social IQa 原论文第 4 节及表 2](https://arxiv.org/html/1904.09728#S4.T2.2) 确认作者独立微调和测试，3 项恢复为原表对象。卡片简介和标签保留。未将旧观察日、论文提交日、测试日替代公开日期。
- `content/dictionaries/brands.json`、`content/assets/logos/deepseek.svg`（从 `src/preview/` 移入）、`scripts/score-brands.ts` 集中处理厂商品牌、配色及已有素材。独立生成预览用品牌表，不将成绩装入公开目录。`src/preview/{scores.ts,ScoreBoard.vue,CardScores.vue,ScorePlot.vue}` 按来源和有效条件分别展示，沿用原表顺序，按单项降级缺失图标，详情展示出处、条件与限制。维持本地预览开关。
- `tests/evaluation-scores.test.ts` 覆盖 V1 格式、旧字段拒绝、异常数值、跨厂商误归属、重复测量、逐表原值与双向索引。`artifacts/score-coverage-2026-12-29.csv` 更新 839 张卡片覆盖情况，`artifacts/score-migration-review.csv` 保留暂缓项、原行序号、数值、依据及原因。`artifacts/research/score-v1/` 为本地核验材料与备份，未纳入前端。
- `scripts/content-maintenance.ts` 与 `tests/directory-maintenance.test.ts` 将删除检查改为列出评测目录中的成绩文件，避免沿用已移除的模型内嵌成绩字段。`MODEL_SCORE_STANDARD.md` 仅更新开头实施状态，采集规则保持原样。
- 整理后 414 份档案均有来源，333 份有发布日期。21 项身份尚待确认，改按原表名称保留，另有 2 项合并。405 个型号关联 2,357 个成绩值。另有 1,100 个值属于原表名称、服务、方法或框架。366 张卡片共 380 批，主办方 121、独立机构 28、论文 117、厂商自报 92、厂商复测 22。15 批核到披露日，365 批留空。模型、批次日期及版本缺口见本地 `artifacts/research/score-v1/{models.csv,disclosures.csv,missing-date.csv,unlinked.csv}`。
- 对照迁移前副本，保留 3,457 个数值，暂缓 276 个，合计 3,733 个。逐项检查对象和数值，核对 693 项原榜名次、324 项置信区间记录和 293 项正负误差。原始来源做了针对性复核，未逐条重新复现全部外部评测。
- 内容校验通过（839 张卡片、1,232 个案例、22 份报告），Vue TypeScript 检查及 464 项自动测试通过。浏览器发现并修正卡片读数区被隐藏的问题后，重新核对 366 张成绩卡片的 2,504 根默认柱和详情切换后的全部 3,457 个值、来源链接、署名、日期及定位。四个目录、七种宽度、卡片与列表视图未检出溢出。另测横竖图、同厂配色、单项缺图和无数据隐藏。未提交或发布。

## 2026-12-29 · 定稿模型与评测成绩采集规范 V1.0

- 新增 [MODEL_SCORE_STANDARD.md](MODEL_SCORE_STANDARD.md)。为避免重复收录厂商对照列、混用采集日与披露日、跨版本或不同测试条件误排名，明确模型五字段、成绩来源分类与去重、指标键值结构、12 个测试条件、特殊对象和缺失值处理，附原始出处与核验示例。
- 明确复用品牌字典统一配色和 Logo、按模型发布方解析品牌、单项缺图降级，以及首页、详情和时间轴的引用与比较规则。列出历史记录迁移和验收要求。
- 本地 `docs/CONTENT_MAINTENANCE.md` 补充模型文件归属与规范入口，`docs/RESEARCH_WORKFLOW.md` 增加采集前的来源核对入口。因 Git 忽略 `docs/`，正式规范放在根目录。已检查 6 段 JSON 示例、模型与指标引用、示例品牌资源及条件白名单。此次只更新文档，未迁移数据、调整校验器或改变前端行为。

## 2026-12-29 · 复查剩余 668 张评测的公开成绩

- 以原清单的 668 张空卡为边界，补查原论文正文、项目说明、数据集说明和公开图表。原有 171 张不重复录入。按下方规范只用模型档案和评测共享表维护数据。
- 首批在 `content/benchmarks/{simpleqa,open-asr-leaderboard,swe-bench,autoform-hard,vibe-code-bench-v1-1-1,terminal-bench-2-1,swe-sweep}/evaluations/` 增加 7 张原表节选共 55 个数值。对应主档 `benchmark.json` 按来源补充指标或单位，`content/models/*.json` 追加 12 份有明确版本的模型档案。保留原表名称、框架、推理配置和引用。SimpleQA 只用全题正确率，SWE-bench 只用 BM25 设置下的完整测试，终端任务版本对照只用 2.1 列。
- `src/preview/scores.ts` 单独显示平均词错率，避免与语义词错率混淆。仅涉及本地成绩预览。
- 第二批从 Artificial Analysis 各评测的公开图表读取 27 张卡、723 个数值。来源链接逐表存入对应 `evaluations/*.json`，以图表的发布版本和配置为准，模型档案只维护身份。保留推理档位、回退设置、区间和换算精度。主档标明百分比单位，指数与相对评级不加百分号。APEX-Agents 特别注明 452 题独立复测，FrontierCode 1.1 Main 与 2.0 分开。成绩预览增加三次全对率、五次全对率及全部条件通过率的中文名称。
- 分领域复核编程、智能体、多模态、科学推理及其他卡片。保留论文、主办方、独立复测的各自批次、测试范围和条件。例如 SWE-rebench 只录 2026 年 7–10 月的 100 题更新，PerfRace 按方法而非固定模型入表，MisalignmentBench 使用监控对照版中未开启监控时的终点得分。每批修改涉及的主档、模型档案、对照表及原表链接统一汇总到逐卡清单。
- `src/preview/{scores.ts,CardScores.vue,ScorePlot.vue,ScoreBoard.vue}` 为美元、百分点、速度倍数增加对应单位。标题和读数使用同一份单位定义。加入带零线的比例尺，缩略图、横条、竖柱统一保留负值方向，避免 AA-Omniscience 负分被截断或产生负尺寸。增加监控对照版的指标名。
- 对用户提供的单页谱系图按色块坐标与原文次序交叉检查，识别 7 区、125 条产品线和 427 个色块，修正 CloudRobo-WM 跨行。原文件只读，图中月份仅作定位，身份与成绩分别取证。

## 2026-12-29 · 按模型档案与评测共享表补录成绩并核对卡片引用

### 录入范围与身份规则

- 本轮以 839 个公开评测为范围。原有 9 张卡、10 批、309 个数值。本轮增加 162 张、162 批、1,005 个数值，包含原先只在预览里出现的 14 个数值。现有 171 张、172 批、1,314 个数值。一个切片或统计量按一个数值计，不代表模型数量或一次独立实测。
- `content/models/*.json` 新建 164 份命名版本档案，沿用既有 5 份，共 169 个有成绩的模型版本。档案仅维护 ID、名称、版本、厂商与身份类型，成绩没有再抄到模型档案。对照表使用 `content/benchmarks/<id>/evaluations/<batch>.json` 存放。文件与来源逐卡见 [全站核查清单](artifacts/score-coverage-2026-12-29.csv)。同一模型只按可确认的版本关联，基础版、指令版和具体日期版本分开，推理档位、工具、子集、统计量、原文别名、表格脚注等随披露保存。asOf 为本次来源快照日期或原榜日期，不能当作模型发布时间。
- `terminal-bench-4/evaluations/tb40-max-original.json`、`terminal-bench-4-1/evaluations/tb41-max-regrade.json`、`human-eval/evaluations/evalplus-humaneval-base-chat.json` 的 28 行由单纯的 reported-label 改为 modelId，保留原表名称与条件并把展示说明移到各自 coverage。数值未改。两个 Terminal-Bench 版本仍独立，分别引用[官方对照图](https://www.tbench.ai/news/terminal-bench-4-1#leaderboard-score-comparison-plot)。HumanEval 与 MBPP 采用 [EvalPlus](https://evalplus.github.io/leaderboard.html) 对话模式各自基础测试的 pass@1 前 8 条，分别读取 [结果数据](https://evalplus.github.io/results.json) 的 humaneval 与 mbpp 字段。
- SWE-bench Verified 和 Terminal-Bench 2.0 各 7 行迁到 `evaluations/glm-5-swe-bench-verified.json` 和 `evaluations/glm-5-terminal-bench-2.json`，引用 [GLM-5 报告](https://huggingface.co/zai-org/GLM-5#benchmark) 的 OpenHands 与 Terminus 2 对应行。2.0 只取未加 † 的原版列，排除 Claude Code 行。额外来源包括 DeepSeek、Qwen、Kimi 等厂商模型卡、Vals AI 分版本榜单和原论文结果表。多数为节选，未复跑模型。未明确单位的原始分数不自行乘 100 或添加百分号。
- 本轮在 64 个 `content/benchmarks/<id>/benchmark.json` 的原有 primary 指标补百分比单位，加上前次已改的 3 份共 67 份，沿用原方向。FLEURS 英语识别词错率仍为越低越好。模型侧共可反查 867 个数值。其余 172 个原表标签、189 个服务、78 个方法、8 个框架仅投影到对应评测。此轮新增中分别有 833 个已关联模型的成绩、129 个原表标签和 43 个方法成绩。未仅凭厂商和相似名称认领版本。
- `artifacts/score-coverage-2026-12-29.csv` 是一次核查清单，不参与运行时读数。覆盖每张卡的 ID、状态、数值与关联计数、定位、来源链接、共享表路径。扫描 709 个项目或榜单网址、459 个论文 HTML 地址、30 份模型卡。关联来源仅用于查找候选，须再看表题、行列、版本和指标。未收录的 668 张包括 332 张候选表待核、14 张口径待核、269 张未检出候选静态表、13 张访问未成功、40 张无本轮可扫描的页面或论文入口。未命中不等于官方没有发布，动态页面、图片、PDF 和其他来源仍可能有数据。空缺不补零。

### 渲染与回归

- 删除原型 `src/preview/glmReport.ts`。修改 `src/preview/available.ts`、`src/preview/scores.ts`，移除两张卡的存在性特判和前端分数兜底。由生成的 by-benchmark 文件决定是否有成绩，按需加载，按批次与指标区分视图，补齐厂商配色和标识。保留 `vite --mode scores` 的本地预览范围，正式构建不开放预览入口。
- `src/components/BenchmarkCard.vue`、`src/views/DetailView.vue` 等待对应卡片的异步索引，首页接近视口后才加载。修改 `src/preview/CardScores.vue`、`src/preview/ScoreBoard.vue`，窄图只压缩柱顶文本，选中项和详情保留原精度。详情用行 ID 选取，引用当前批次的 URL 和原表定位，表格可查报告名称、运行条件、可用的 Vals 模型链接。详情切换批次后重置行选择，避免同名覆盖和旧来源残留。简介、标签和案例入口保留。
- `tests/evaluation-scores.test.ts` 从内容目录发现全部评测与共享表，逐表核对源信息、数值顺序、modelId 及按模型反查的记录集合，保留已知样本断言。运行 `npm test` 449 项通过，`vue-tsc --noEmit` 通过，内容生成 839 项。`.generated/scores/by-benchmark` 与 `by-model` 均为构建产物。
- 本地浏览器检查 171 张卡片的 1,091 个预览柱、详情各指标 1,314 个数值及其批次链接与定位，四个目录的卡片和列表在 7 种宽度下无检查到的容器横向溢出。逐一悬停前次 28 条并验证详情跳转。对本次新增和重关联共 1,033 个值，按原表名称、所在表格及数值回查本地快照，均找到对应记录。存量六张的 281 个值只检查了项目数据流，未重做外部逐条核验。匹配结果不代表独立复测或对所有实验条件的认证。
- `.scratch/` 保存本轮来源抓取、筛选、核对、浏览器检查脚本及本地依赖，`artifacts/research/score-audit-1229/` 保存本轮本地研究快照，`docs/home-coding-scores.png`、`docs/home-light.png` 为本地预览截图，均不参与项目构建。本轮未提交、推送或部署。

## 2026-12-29 · 补齐首页截图中的 Terminal-Bench 4.0、4.1 和 HumanEval 成绩

- content/benchmarks/terminal-bench-4、terminal-bench-4-1、human-eval 下的 benchmark.json 为原有 primary 指标补充百分比单位。分别新增 evaluations/tb40-max-original.json、evaluations/tb41-max-regrade.json、evaluations/evalplus-humaneval-base-chat.json，通过现有生成流程写入成绩索引，原有案例及其他评测数据未改动。
- Terminal-Bench 两个版本各收录 [官方重评对照图](https://www.tbench.ai/news/terminal-bench-4-1#leaderboard-score-comparison-plot) 默认展示的 10 组 max 档模型与智能体成绩。原始列和重评列分开存储，保留 Claude Code 或 Codex 条件及 4.1 未能重评时沿用原分的说明。HumanEval 取 [EvalPlus](https://evalplus.github.io/leaderboard.html) [结果数据](https://evalplus.github.io/results.json) 中对话模式、基础测试的 pass@1 前 8 项，未采用扩展测试列。这 28 条均为公开数据节选，未在本地重新运行模型。
- src/preview/scores.ts 增加 pass@1 名称及 Qwen 标识、配色。src/preview/ScoreBoard.vue 说明三个批次的选择范围和实验条件。src/preview/CardScores.vue 支持 10 列厂商标识，窄图上 9 至 10 列时柱顶取整，较宽时显示至多一位小数，选中项和详情保留原始成绩。
- tests/evaluation-scores.test.ts 更新成绩索引数量，校验原始与重评的参与者及工具对应关系、单位、代表分数和 HumanEval 指标。15 项成绩测试、npm run content:generate、vue-tsc --noEmit 通过。生成目录曾被本地预览占用，已停服后重新生成。常规启动超时后通过 .scratch/serve-preview.mjs 限定依赖扫描入口及监听目录，恢复本地 5189 预览，未改项目启动配置，未上线。
- 本地 .scratch/fetch-card-sources.cjs、extract-coding-scores.cjs、verify-coding-scores.cjs 保存并提取来源快照、逐项核对页面。调整 .scratch/verify-home.cjs、check-home.cjs、check-card-layout.cjs 的卡片断言及超时。Chrome 检查 28 条选中项、详情表格和来源链接，以及 839 项的 7 种宽度布局。生成 docs/home-coding-scores.png 并刷新 docs/home-{window,desktop,mobile,scores,light}.png。

## 2026-12-29 · 固定 PR #190 上线前的双站搜索基线

- 按上线前已读取的 Google 和 Bing 站长后台记录整理本地归档，未重新登录。新增于忽略目录 `.scratch/seo/2026-12-29-pr190/`，不随站点发布。README.md 记录来源、截止日和比较方法，baseline.csv 保存分平台指标，google-daily.csv 保存同窗曝光和点击，bing-inspection.csv 固定 24 条网址检查结果，bing-mirror-pages.csv 保存镜像产生点击或引用的 5 页。
- 1 月 5 日原复查任务已关联上述文件，要求区分 AI 展示与引用、抽查与总收录，以及长短统计窗口。本次仅追加更新说明和本地报告，未修改站点、站长配置或部署。

## 2026-12-29 · 校正首页卡片内部间距

- 按截图的 1258px 窗口复测，首两行卡片横纵间距均为 14px，第一张卡的柱间距均约 11.3px，保持原值。横排成绩卡的标题下额外留了 6px、标签下重复留了 12px，导致首行比第二行高 18px。
- src/components/BenchmarkCard.vue、src/styles/benchmark-card.css 移除横排成绩卡重复间距，保留上下排列时标签和图表之间的间距。普通卡片将等高布局的剩余空间移到标签上方，使同排标签和发布方对齐。短简介下方会多留一行空间，正文不截断。
- 本地 .scratch/measure-spacing.cjs 和 docs/home-spacing-{current,trial,after}.png 用于记录修改前、试排和落地效果。相同窗口下首两行标题至副标题均为 9px、标签至发布方均为 12px，卡高约 266px。更新 docs/home-{scores,window,desktop,mobile,light}.png。Chrome 下四个目录共 839 项的卡片与列表通过 7 种宽度溢出检查，案例、成绩详情跳转和 vue-tsc --noEmit 通过。未发布。

## 2026-12-29 · 移除目录卡片成绩图的说明行

- src/styles/benchmark-card.css 在目录卡片的成绩缩略图中隐藏指标名、方向、来源、模型数量和箭头所在的整行，删除对应的窄卡字号规则。保留柱子、厂商标识、模型名和分数。列表视图和独立成绩预览仍保留原有入口。
- src/preview/CardScores.vue 为模型名称和分数链接补充包含指标的无障碍名称，点击仍可进入完整成绩详情。未修改成绩数据。
- 本地 .scratch/verify-home.cjs 改为检查说明行不可见、模型分数跳转及列表入口，更新 docs/home-window.png、docs/home-desktop.png、docs/home-scores.png、docs/home-mobile.png 和 docs/home-light.png。Chrome 验证四个目录共 839 项在 7 种宽度下的卡片与列表布局，首页前两张卡的成绩详情跳转和 vue-tsc --noEmit 都已通过。仅本地预览，未上线。

## 2026-12-29 · 首页标题与标识同行，成绩卡按可用宽度排版

- src/components/BenchmarkCard.vue 将评测标题放在发布方标识旁，把标题、简介、标签和成绩放入同一个正文容器。保留完整简介、标签、选中模型、真实案例和对比入口。
- src/styles/benchmark-card.css 收紧标题区，长标题自然换行，减少标签底色、发布方和日期的视觉权重，对比按钮仅在悬停或选中时突出边框。有成绩的目录按原顺序弹性排布，连续成绩卡优先平分一行，单张成绩卡适当加宽，减少普通卡被成绩图拉伸的留白。成绩卡正文可用宽度达到 396px 时左右排列，低于该宽度时上下排列。列表保留独立布局。
- src/preview/CardScores.vue 将首页图表自 54px 增至 66px，柱宽上限自 16px 增至 20px。最多 8 项、包含多家厂商且标识齐全时，在柱底标出厂商和选中位置。密集图、单一厂商或标识不齐时保留原有选中项显示。src/preview/scores.ts 和 src/preview/deepseek.svg 增加来自 [DeepSeek API 文档](https://api-docs.deepseek.com/img/favicon.svg) 的本地厂商标识，未修改成绩数据。
- 本地 .scratch/check-home.cjs、.scratch/verify-home.cjs 与 .scratch/check-card-layout.cjs 检查宽窄窗口、深浅色、案例和成绩跳转及四个目录中的卡片和列表。生成 docs/home-scores.png、docs/home-window.png、docs/home-desktop.png、docs/home-mobile.png、docs/home-light.png。修复列表误用宽卡布局导致的溢出，Chrome 下 839 项、7 种宽度的卡片与列表复测通过，vue-tsc --noEmit 通过。当前成绩仍只在本地 scores 预览模式展示，未发布。

## 2026-12-29 · 简化目录卡片的类型与案例入口

- src/components/BenchmarkCard.vue 和 src/styles/benchmark-card.css 删除卡片和列表里的评测类型角标及其容器样式，保留必要的资料状态提示。评测类型仍可在筛选和详情中查看。简介、标签、成绩和对比入口不变。
- src/lib/sampleAccess.ts 提取案例名称供卡片使用，真实案例、官方演示和教学示例等入口统一省去“查看”，保留图标、原有数量和跳转目标。对比页仍使用带“查看”的完整文案。
- tests/case-studies.test.ts 增加真实案例和教学示例的目录短名称断言，6 项测试及 vue-tsc --noEmit 通过。本地 .scratch/verify-home.cjs 增加角标移除、短名称、类型筛选及案例跳转检查，更新 docs/home-scores.png 和 docs/home-mobile.png。Chrome 7 种宽度检查通过，内置浏览器已核对首屏卡片。仅本地预览，未发布。

## 2026-12-29 · 调整首页成绩卡片留白与分数层次

- src/components/BenchmarkCard.vue 将有成绩卡片的标签下方留白从 10px 增至 16px，分开评测简介和成绩区。无成绩卡片保持原样。
- src/preview/CardScores.vue 将缩略图高度从 46px 调至 54px，柱宽上限从 18px 调至 16px，增加分数和柱顶间距，弱化未选中柱子的分数字重。恢复较大的图表标题和模型名称行，成绩区顶部留白增至 12px，模型标志统一白底。卡片随内容略增高，简介、标签和成绩仍同时显示。
- 重新生成 docs/home-scores.png、docs/home-mobile.png。Chrome 在 320 至 1360 像素的 7 种宽度检查首两张卡片，未见横向溢出，模型悬停和详情跳转正常。vue-tsc --noEmit 通过。内置浏览器原标签页仍显示旧切换按钮，已刷新并确认新版无切换行。仅更新本地预览。

## 2026-12-29 · 卡片同时展示标签与成绩

- src/components/BenchmarkCard.vue 删除“成绩 / 标签”按钮、切换状态和互斥显示规则。首页和成绩预览的卡片均在简介后保留原有标签，有数据时在标签下方展示模型成绩。右上角评测类型、无成绩卡片和紧凑列表布局保持原样。
- src/preview/CardScores.vue 让缩略图沿用成绩区的顶部分隔线、间距和自动对齐，区分标签与图表，保留模型悬停和成绩详情入口。
- 本地 .scratch/check-home.cjs 和 .scratch/verify-home.cjs 去掉切换操作，改为检查简介、标签与图表同时可见且顺序正确，重新生成 docs/home-scores.png 和 docs/home-mobile.png。Chrome 深色模式下首页首两张卡在 320 至 1360 像素共 7 种宽度无横向溢出，悬停和详情跳转正常，成绩预览页 8 张卡均显示标签和图表。vue-tsc --noEmit 通过。仅本地预览，未发布。

## 2026-12-29 · 恢复首页成绩卡片右上角的评测类型

- src/components/BenchmarkCard.vue 恢复首页卡片原有的左侧发布方标志和右上角评测类型布局，移除窄卡隐藏类型的规则。将“成绩 / 标签”切换移到常显简介下方，默认展示成绩。无成绩卡片保持原样。
- src/preview/CardScores.vue 删除与正文图表重复的彩条缩略图、spark 参数及样式，保留模型选取、分数和详情入口。
- 本地 .scratch/verify-home.cjs 增加前两张卡片类型靠右、切换位置和移除彩条的检查。重新生成 docs/home-scores.png、docs/home-tabs.png、docs/home-mobile.png。Chrome 深色模式验证 320 至 1360 像素共 7 种宽度，切换、简介、模型悬停、详情跳转通过。vue-tsc --noEmit 通过。仅本地预览，未发布。

## 2026-12-29 · 首页成绩卡片始终显示简介

- src/components/BenchmarkCard.vue 保留标题和副标题下方的完整简介，移除成绩模式隐藏简介的样式。切换按钮改为“标签 / 成绩”，只切换下方内容。去掉原标签区额外留白。显示成绩时卡片随正文增高，未改动数据或发布。
- 本地 .scratch/check-home.cjs 和 .scratch/verify-home.cjs 更新按钮定位与可见性检查，重新生成 docs/home-scores.png、docs/home-tabs.png、docs/home-mobile.png。Chrome 深色模式在 320 至 1360 像素的 7 种宽度验证两种状态简介可见，首卡无横向溢出，成绩详情跳转正常。

## 2026-12-29 · 首页原卡内切换简介与成绩缩略图

- src/components/BenchmarkCard.vue 为有数据的首页卡片增加独立的简介和成绩切换按钮。默认显示紧凑成绩，简介恢复原文和标签。标题、案例、对比入口保留，其他卡片维持原布局。src/preview/CardScores.vue 增加按钮内微型柱图、紧凑读数、厂商披露标记，深色背景将 OpenAI 柱改为浅灰并给柱体加边。src/preview/ScoreCards.vue 保留单独汇总页原大图样式。
- 为在首页首排直接预览，src/preview/glmReport.ts 摘录 https://huggingface.co/zai-org/GLM-5 的 SWE-bench Verified（OpenHands）和 Terminal-Bench 2.0（Terminus 2）各 7 个值，排除带 † 的修订版和 Claude Code 行。厂商自报，仅本机试样，未写入正式成绩库、未复跑。src/preview/available.ts 允许这两张卡预览，src/preview/scores.ts 接入试样、解决率、厂商颜色与标识，src/preview/ScoreBoard.vue 补充来源及测试条件。汇总页从 6 项变为 8 项。
- 本地 docs/home-scores.png、home-tabs.png、home-mobile.png 为深色首页效果与切换截图，.scratch/check-home.cjs、verify-home.cjs 为本地检查脚本。Chrome 在 320、390、768、901、920、1191、1360 像素检查首卡无横向溢出，验证两卡独立切换、悬停、详情跳转与各 7 项数值数量。vue-tsc --noEmit 和 git diff --check 通过。生产 Vite 客户端内存构建仍为 35 个脚本分块，预览目录只保留开关模块，无试样、成绩索引与预览路由。未发布。

## 2026-12-29 · 单域名双节点实施依据复核

- 按减少平台试错的要求，对照阿里云智能解析、Let’s Encrypt 多服务器验证、腾讯云轻量海外地域价格、Cloudflare Pages 自定义域名规则，以及 V2EX 和双节点部署教程。仅更新本说明，未购买、部署或调整 DNS。
- 建议保留上海节点，新增腾讯云新加坡轻量 Linux 服务器，用阿里云默认与境外两条 A 记录和 DNS-01 证书续期，构建一次分发到两端。海外入门型目录价 30 元/月，含 512 GB 月流量，超额可能另计。此为待批准方案，不承诺网络可用率或自动故障切换。正式站和 GitHub Pages 保持原状。

## 2026-12-29 · 海外静态托管替代方案核对

- 仅更新本说明。对照 Cloudflare Pages、腾讯云 EdgeOne Pages 与 Netlify 免费方案，核对测试构建最大文件约 7.92 MiB，符合 Cloudflare Pages 单文件 25 MiB 限制。可先试免费静态托管，再单独验证阿里云境外 CNAME 与国内 A 记录并存时的域名状态及证书续期。Cloudflare 文档提醒 DNS 改指其他目标会使自定义域名失效，尚未验证分线路长期稳定性。
- 未开通服务、创建站点、上传海外文件、修改 DNS 或调整正式站。

## 2026-12-29 · test-benchmark.wplus.top 国内侧隔离预演

- 为验证分线路部署而不影响正式域名，核对权威 DNS 和 Google 公共 DNS，测试子域名为 NXDOMAIN。阿里云 DNS、AWS 国际区内置浏览器均停留在登录页。没有创建 DNS 记录、证书或 AWS 资源，没有申请索引，没有修改正式站或发布流程。
- 使用独立工作区 `E:/项目demo/benchmark-noindex-1229` 的已发布提交 41cdcc97，按测试域名和根路径重建该工作区 dist，规范网址指向国内主站。日志为该工作区 `.scratch/test-domain-build.log`。构建核验 839 条评测、913 个静态页面及 404。
- 原工作区新增忽略目录 `.scratch/test-benchmark-1229/`，含 package.py、site.tar.gz 和 remote-path.txt。打包排除地图、llms.txt、站长验证标签及隐藏文件，增加 noindex、区域标志及独立 Nginx 配置。3,299 个站点文件与配置已传至上海既有服务器的独立暂存目录，核对 SHA-256 一致，未写入正式站目录。
- 在服务器使用本机已有 Nginx 镜像、只读卷和无网络隔离容器，使用测试域名 Host 在容器内访问。首页、FineBench、详情 JSON、图片、视频均返回 200 且带 noindex 和 cn-shanghai 标志。缺失地址与 sitemap.xml 返回 404。容器已停止并删除，保留测试包和解压目录。未开放公网端口。公网 DNS、HTTPS、海外分发、证书续期与跨地区测试尚未完成，S3 可能收费的操作未执行。

## 2026-12-29 · 六张有成绩的目录卡片预览

- src/components/BenchmarkCard.vue 在本地成绩模式下对有数据的卡片用小图替换标签，保留标题、简介、案例与对比入口，无数据时使用原卡。src/preview/CardScores.vue 新增首个分榜或指标的窄柱、厂商色、条件差异提示和横向名称读数；支持指针、触摸及左右方向键，长榜补翻项按钮。列表视图保留简短成绩入口。点击指标或选中项读数前往详情 #results。Arena 预览文本榜的 3 项，英语榜在详情切换。
- src/main.ts、src/preview/ScoreCards.vue 增加本机 /scorecards/，汇集六张已发布且有成绩的卡片。src/preview/available.ts 集中控制 vite --mode scores 的本机加载与数据文件发现，src/views/DetailView.vue 改用这个判断，移除手工 ID 表。src/preview/scores.ts 与 src/preview/ScoreBoard.vue 共享成绩索引、指标顺序与参评类型，保持卡片与详情一致。
- docs/score-cards.png 为本机截图。临时检查文件 .scratch/inspect-cards.cjs、verify-cards.cjs、cards-mobile.png、cards-list.png 用于预览和浏览器核查。没有修改评测原始数据或部署。
- Chrome 验证六张卡的跳转、首个指标数量、搜索结果、27 项服务切换和方向键，1360、1024、768、390、320 像素下卡片和列表无卡片越界。vue-tsc --noEmit 和 git diff --check 通过。初版生产客户端内存构建误含预览数据，未发布；将动态导入收进开发条件后复核 35 个 JS 分块，只有开关模块，未含成绩 JSON、预览组件或预览路由。未执行整站静态生成。

## 2026-12-29 · 单域名分线路部署与费用评估

- 仅补充 UPDATE_LOG.md，核对 wplus.top 现用阿里云 DNS、主站构建产物（3,302 个文件，约 169.1 MiB）和服务商公开方案。阿里云免费版支持默认与境外线路。建议先用测试子域验证国内上海服务器和境外 CloudFront + S3 的同路径发布、证书续期、缓存与回退，保留原 GitHub Pages 入口。
- CloudFront Free 固定套餐为每月 0 美元，含 100 万请求、100 GB 传输和 5 GB S3 标准存储抵扣。S3 上传、读取等操作可能另计，未核验账号资格与真实月账单。未开通资源、变更 DNS、签发证书、修改代码或部署。

## 2026-12-29 · 恢复单排窄柱并为名称加底色

- 按新参考图，src/preview/ScoreBoard.vue 恢复默认竖排，保留横排和表格供切换。src/preview/ScorePlot.vue 将分行柱图改回共用基线的单排窄柱，数值置于柱顶，按厂商固定配色为 60° 名称加浅色标签，长名称按量得的文本宽度分行。悬停或触摸时高亮对应列，白色浮窗在柱顶附近正排显示全名、成绩及已知条件。窄屏横向滑动查看其余条目。数据和公开站点未更新。
- 重建本地 docs/score-detail.html。docs/score-badges-27.png、score-badges-8.png、score-badges-hover.png、score-badges-mobile.png 记录长榜、短榜、悬停和手机效果。 .scratch/check-badges.cjs、.scratch/verify-badges.cjs 为本地截图和检查脚本。
- vue-tsc --noEmit 与 git diff --check 通过。Chrome 在 1390、960、390、320 像素各遍历六张评测的 281 个值，检查标签原名、画布边界、相邻柱顶数字、横排与表格数量、筛选及 SVG 下载。390 像素触摸模拟确认详情页最后一项可点开提示。

## 2026-12-29 · 海外可达性复测与双站定位

- 维持 README.md 和 README_ZH.md 已有约定，benchmark.wplus.top 为国内主站，GitHub Pages 为海外访问入口。仅更新本日志，未修改 DNS、跳转、canonical、站点地图、IndexNow 或部署。
- 使用 Globalping 对美国、德国、日本、新加坡、英国、澳大利亚、加拿大、韩国同组探针进行三轮首页 HTTPS GET。国内主站 21/24 返回 200，东京 AS3258 三轮 TCP 建连约 15 秒超时；海外镜像 24/24 返回 200。成功样本按 total 减 download 估算的首字节中位数分别为 984 和 180.5 毫秒。日本额外五探针复测均成功，包括同一 ASN，无法认定日本全境不可用。探针数据不代表完整页面加载或长期可用率。
- Globalping 测量编号按主站与镜像配对为 2m5bPqSKpTNxAeJuW00021lug / 2jTgIz5xmsWQY7KtQ00021luh、2ufEQdVvBIRSWF1Pd00021luh / 2pmS84d1SfvpRAeif00021luh、2gqh5ZrOF1xTiMoUY00021luh / 2xStMtS2lpPz5gBZb00021luh。日本追加测试为 2sNJOzwRRHzlRsyW000021lui。考虑海外链路不稳定，暂缓跨域 canonical 试验。

## 2026-12-29 · Bing 主站零曝光诊断

- 为区分未发现、抓取异常、未索引和排名问题，只读检查 Bing Webmaster Tools、主站 Nginx 与反向代理日志、两站公开 HTML、构建配置和对比内链。仅更新本说明，未提交索引、调整站长设置、修改业务代码或部署。
- 主站搜索明细 12 月 23–27 日全类型 0 展示、0 点击。地图 27 日读取成功，发现 776 个网址，当前两站地图各 913 个。IndexNow 报告 26–27 日提交 729、抓取和索引均为 0，仅代表该报告范围。屏蔽记录 0，抓取速度默认，外链报告暂无数据。
- 首页、guide、arena-creative-writing、anthropic-eci、osworld-2-1、finebench、benchcad、human-eval、aa-multilingual-index 在主站均显示已发现未抓取，镜像除 FineBench 外其余 8 页已收录。主站首页和 Arena 实时测试均允许索引。另 6 个已有 Bingbot 200 记录的主站页面 aa-image-editing、aa-intelligence-index-v5-1、aa-image-t2i、aa-music-generation、aa-omniscience、aa-inboxbench 也显示已发现未抓取。样本不能代替全站收录数。
- 按微软公布的 Bingbot 网段核对 12 月 25 日 05:46 UTC 起至 28 日结束的现存代理日志，排除 29 日主动实时测试。197 次请求均返回 200，其中 104 次为评测详情、79 次为对比路径。Nginx 同期可见 79 次带 ids 的对比请求。服务器接收请求与索引库更新是不同环节。
- 首页和三张被引用评测的跨域正文相同，两站各自声明规范网址，地图与 IndexNow 也各自发布。重复页面竞争是待验证假设，未见 Bing 明示重复处罚。建议先对低风险样本统一首选网址、保留对照，再评估镜像配置与参数对比链接调整；不改动已有引用的镜像页面。

## 2026-12-29 · 成绩图完整展示模型名称

- 上版 11px 倾斜标签和横排省略号妨碍辨识模型版本。src/preview/ScorePlot.vue 改用 14px 正排加粗，按文字实测宽度分行，取消截断。宽屏长榜按左列到右列排列，补充厂商名；小屏单列行高随名称变化。柱状图分行共享尺度，分数放在柱顶，完整名称放在图标正下方。src/preview/scores.ts 去掉旧倾斜标签分割函数。src/preview/ScoreBoard.vue 在超过 10 项或初始屏宽小于 700px 时优先横排，仍可切换到竖排和表格。
- 重新生成本地 docs/score-detail.html。docs/score-readable-27.png、score-readable-8.png、score-readable-vertical.png、score-readable-mobile.png 记录双列、短榜、分行柱图和手机版。新增 .scratch/check-readable.cjs、verify-readable.cjs 及 readable-page、readable-chart 系列临时验收截图。沿用原有分数和配色，未上线。
- vue-tsc --noEmit 通过。Chrome 离线页在 1390、960、390、320 像素各核查 281 个值，逐项比对横竖图可见标签与完整名称，检查边界、名称之间及名称和分数间的重叠，未发现问题。复测筛选、SVG 导出、表格以及本地 Pipecat 27 项和 3DSRBench 8 项详情页。

## 2026-12-29 · 详情页内嵌成绩图表试用版

- 为检验 27 项服务与 8 个模型在真实详情页中的图表密度，src/views/DetailView.vue 仅在 vite --mode scores 的开发环境中为六个已有成绩的评测加载组件，置于案例之前。src/components/DetailNavigation.vue 和 src/composables/detailReading.ts 增加按需展示的 results 锚点与滚动定位。scripts/evaluation-scores.ts 仅导出已有 ScoreIndexEntry 类型，不改变数据生成。
- 新增 src/preview/ScoreBoard.vue，读取已有六张本地索引，提供指标和分榜切换、筛选、图表与表格、出处链接。src/preview/ScorePlot.vue 绘制窄柱、柱内数字、短柱外标、细横条、倾斜分行标签、提示和 SVG 导出。src/preview/scores.ts 集中维护展示名称、指标方向相关的取值、比例尺和 20 个颜色键，缺少图标时用字母，未确认的参评对象用灰色。Claude 名称按 Anthropic 配色，未更改档案。Pipecat 使用表内真实服务数据，测试配置不同，仅按数值呈现；语义词错率为零的比例标作语义零错率。
- 本机 docs/score-detail.html 可离线切换六张评测，docs/score-detail-27.png 和 docs/score-detail-8.png 为真实详情页截图。未覆盖上两版。临时文件 .scratch/build-board.mjs、board-entry.js、verify-board.cjs 用于打包和验证，score-page27.png、score-page8.png、score-mobile3.png 及 scores-vite*.log 用于预览排查。仅在 127.0.0.1:5189 启动本地预览，未部署。
- vue-tsc --noEmit 通过。成绩索引、详情资源、延迟锚点 28 项测试通过。Chrome 实测两张详情页；离线版在 1390、390、320 像素分别遍历 281 个数值，检查三视图记录数量、筛选与 SVG 下载，桌面最右柱裁切已修复。Vite 生产客户端内存构建 35 个 JS 分块均未包含预览模块与成绩索引。未执行整站静态生成或全套浏览器回归。首次 Vite 冷启动扫描历史缓存 HTML 报缺失脚本，随后依赖优化完成，预览可访问。

## 2026-12-29 · 评测详情 noindex 修复已合并上线

- 在独立工作区 `E:/项目demo/benchmark-noindex-1229` 完成 [PR #189](https://github.com/WhitePlusMS/whats-a-benchmark/pull/189)，最终提交 068a5ba0 通过 [CI](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/52428932803)，合并至远端 main 的 41cdcc97。该版本在 `src/lib/pageHead.ts`、`src/views/DetailView.vue` 使用目录摘要维持页面头、可读正文及重试入口，避免网络故障导致错误禁止索引。`tests/browser/layout.test.ts` 覆盖 503 与重试，修正 HumanEval 全文恢复与 Work360 挂载等待条件。同步更新该分支的 UPDATE_LOG.md。
- 本地 449 项测试及最终 40 项浏览器测试通过，构建核验 839 项评测、913 页。独立工作区 .scratch 下的 check.mjs、list.mjs、work360.mjs 及测试日志仅用于验证。历史 39 页在本地模拟详情请求中断时均保留标题、规范网址与结构化数据，375 像素宽无横向溢出。
- [国内主站部署](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/52429584559) 和 [GitHub Pages 发布](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/52429584457) 均成功。发布后分别在测试浏览器拦截两站 FineBench 详情请求并返回 503，确认摘要标题与规范网址保留、没有 noindex、重试恢复全文。两站真实缺失路径均返回 404 和 noindex。未改变服务器响应规则或申请重新收录。
- 原工作区有并行的成绩预览改动，涉及同一详情组件和日志。本地仅补充本条记录，未覆盖或提交这些改动，也未将此工作区强制切换到远端版本。

## 2026-12-29 · 同厂商固定色与横竖成绩图原型

- 新增本地 docs/score-lines.html，复用 docs/score-preview.html 的六张评测快照，不覆盖旧原型。融合 Epoch AI 同行排列、Promptea 细线和 Artificial Analysis 柱顶分数、柱底标识。横排、竖排与表格可切换，横竖切换保留指标、搜索词和厂商筛选。加入厂商图例过滤、悬浮条件、点击详情和模型反查，补齐弹窗关闭图标。手机横排将线条置于名称下，竖排支持横滑。3DSRBench 竖排从零起按指标最大值自动选上限，横排按百分制。
- 采用 20 个固定展示色键，Claude 标签按 Anthropic 配色，AWS、Azure、Rime 按服务原名配色，LLaVA、Cambrian 按项目区分。无明确关联的框架与方法用中性灰，不改原始身份。docs/score-horizontal.png 和 docs/score-vertical.png 为桌面效果。未收集新分数或更改正式页面和部署。
- .scratch/score-lines.html 为本地生成模板，.scratch/lines-horizontal.png、.scratch/lines-vertical.png 为手机截图，.scratch/aa-orient.png、.scratch/aa-settings.png 用于查看参考站图表与显示设置。预览及临时文件均沿用本机忽略规则。
- Chrome 在 1320、390、320 像素分别核对横竖视图 281 个测量值及 20 种标识对应的实际渲染颜色，未见页面级横向溢出或柱顶数字重叠。验证厂商过滤、方向切换保留分项、名称搜索、详情开关和跨评测反查。

## 2026-12-29 · 横线式模型成绩榜参考

- 根据用户草图查找同起点、按分数降序排列的横向榜单。新增本机参考截图 docs/score-ref-hle.png（Epoch AI，模型和横条同排）、docs/score-ref-promp.png（Promptea，模型下方细线）、docs/score-ref-scale.png（Scale Labs，横条带误差线）。均为网页局部快照，只用来讨论样式，不作为成绩数据或正式站资源。
- .scratch/lines-*.png 保存筛选阶段临时页面截图。此次仅作调研，没有修改现有交互原型、前端、评测内容或部署。

## 2026-12-29 · 重做模型成绩交互预览

- 参考 SWE-bench 的紧凑榜单和 Artificial Analysis 的多指标列，解决旧预览模型与得分距离远、分项难以同时对照的问题。更新本地 docs/score-preview.html，沿用现有站标与字体，增加评测插图、模型标识、总分与分项同表、同条件排序和热力着色、勾选筛查、单指标图表、原始出处与明细。保留搜索、分榜和已关联模型跨评测跳转。默认打开 3DSRBench。手机表格可横滑，固定名称列。重新生成 docs/score-preview.png。
- .scratch/score-design.html 是本次生成预览的临时模板，.scratch/score-mobile.png 为移动验收截图，.scratch/score-ref-*.png 是参考站临时观察截图，Arena 的浏览器页面出现验证，仅参考可读网页结构。docs 和 .scratch 文件仅保留在本机。原型基于上一版静态数据，分数没有更新，插图只为示意，未更改正式站或部署。
- Chrome 1320、390、320 像素宽度分别遍历 6 项评测、两张 Arena 分榜，各确认 281 个成绩单元格，检查图表指标切换、勾选过滤与恢复、位置列排序、空搜索恢复及 GSM8K 到 Arena 的模型反查。

## 2026-12-29 · 复现评测详情加载失败写入 noindex

- 为区分历史爬虫资源缺失和页面主动禁止索引，只读检查主站 Nginx 与代理日志。12 月 23–25 日 UTC 可匹配 Googlebot HTML 的 26 个异常页中 25 个未见同 ID 详情请求，名单外为 6/62。未发现该窗口 Googlebot 详情请求批量 404，具体网络原因仍不确定。
- 新增本地忽略目录 `.scratch/noindex-1229/` 的 `repro.mjs`、`original.log`、`排查报告.md` 和 `summary.patch`。本地拦截详情 JSON，FineBench 404 连续 3 次导致 noindex 和正文 H1 消失，超时、中断、503 和结构异常亦可复现。
- 同目录 `trial/` 为隔离副本，含源文件与生成数据副本、`trial.py`、限制四页的 Vite 配置、构建输出及 `build.log`、`trial.log`。仅在副本的 `src/lib/pageHead.ts` 和 `src/views/DetailView.vue` 试验以目录摘要生成页面头和降级正文。副本类型检查、11 项浏览器场景和独立 404 noindex 检查通过，候选补丁通过 git apply --check。
- 除本日志外未修改正式项目文件。未发布、未改服务器或站长配置、未申请收录，未运行全站回归。保留工作区其他更新。

## 2026-12-29 · 复查搜索表现、AI 引用和索引

- 仅在 UPDATE_LOG.md 记录与 12 月 26 日对比的实测结果。通过内置浏览器读取站长报告、测试 FineBench 实时网址并抽查线上响应。未修改内容、业务代码、站长配置或部署，未申请编入索引。
- Bing AI Performance 近三个月窗口止于 28 日，明细到 26 日。主站 0 次，GitHub 根站 15 次扣除工业机器人项目 5 次，镜像仍为 Anthropic ECI 4、OSWorld 2.1 和 Arena Creative Writing 各 3 次。25、26 日无新增。Bing 搜索根站 35 条页面明细中项目占 33 条，合计 124 展示、4 点击，分别为 Anthropic ECI 2、aa-video-t2v 和 zerobench-main 各 1。根站 25 日有 2 点击。主站搜索报告为 0 展示、0 点击。
- Google 搜索截至 27 日主站 140 展示、0 点击、平均排名 6.4，镜像按项目路径筛选为 310、0、5.9。25–27 日主站逐日 54、17、6，镜像 14、9、8。主站有展示的页面从 37 增至 59，排名靠前的 10 条可见查询中 8 条是 site: 查询。Google AI 展示仍为主站 ExploitGym 和镜像首页各 1 次，无点击。
- Google 主站索引截至 25 日已索引 194 页、未索引 575 页，含已发现未索引 529、noindex 39、规范页替代 5、已抓取未索引 2。Google 当日地图读取 755 个网址，29 日公网地图有 913 个，时间不同。39 个页面当前均返回 200、自指规范网址且 HTML 头及响应头均未发现禁止索引。FineBench 25 日 Googlebot 手机端记录有 robots noindex，29 日 Google 实时测试可索引。src/content/detailLoader.ts、src/views/DetailView.vue 和 src/lib/pageHead.ts 显示详情加载失败可触发 noindex，尚未证实历史触发原因。

## 2026-12-29 · 评测成绩展示方案与离线预览

- 为核对之前的双向查分设计，检查现有 839 张评测卡、7 份共享成绩表、5 份模型档案与构建输出。6 张卡生成 281 个测量值，成绩文件仍在公开目录之外。
- 新增本地 docs/score-preview.html，内嵌本机生成的六张成绩表节选，展示同组百分比、分榜、分项、指标方向、来源链接、名称检索和按已确认模型 ID 反查。预览省略部分技术条件，使用固定快照，未重新抓取或复测。docs/score-preview.png 为桌面截图。两文件沿用 docs 的 Git 忽略规则。
- Chrome 在 1100 和 375 像素宽度下分别遍历全部选项，各显示 281 个值，未检测到页面横向溢出。验证从 GSM8K 的 Llama 3.1 70B Instruct 反查 Arena 英语榜并定位。仅更新本日志与本地预览，未改发布数据、正式页面或构建配置，未部署。

## 2026-12-29 · 批量收录 38 项 AIHOT 评测、更新 11 张已有卡与 32 个官方品牌

- **收录范围与基线**：基于 `origin/main`（`9de6f0a8`，含 #189/#190）独立提交，新增 **38 张评测卡**（目录总数 839 → **877**）、增量更新 **10 张已有卡 + 1 张联动卡（`voice-code-bench`）**，并在 `content/dictionaries/brands.json`（442 → **474** 条）与 `content/assets/logos/`（新增 **32** 份官方 Logo）补齐标识。本 PR **不包含** `MODEL_SCORE_STANDARD.md` V1.0 迁移改动，并保持 `origin/main` 现有 `evaluations/`、`metrics`、`primaryMetricId`、`src/` 及 `scripts/` 原样不动。
- **暂未建卡**：**#2 供应链 Agent Benchmark（IBM × 徐工 × 火山引擎）** 因仅见新闻通稿与白皮书任务描述，缺乏公开题集、评分细则/权重、型号成绩、代码/HF 仓库与第三方采用，保持未建卡。
- **分类与防撞名/防混用修正**：`turnbench`、`easy-turn-testset`、`ke-semanticvad-bench`、`smart-turn-bench` 归入 `multimodal/understanding`；`medagentsbench` 归入 `medical-legal/healthcare`；`new-yorker-caption-contest` 归入 `multimodal/understanding`；`industryor`/`earth-bench`/`biomni-eval1`/`chembench-jablonka`/`matscibench` 补挂 `topicId: "ai4s"`；`scitab` 归入 `context`；`hush-bench-asr`（原 #37 Hush-Bench）重命名消歧，避免撞名无关论文 `arXiv:2606.06055`。品牌归属校正：`instructttseval`→`fudan-nlp`、`gisa`→`ruc-nlpir`/`kuaishou`、`sstqa`→`opendatabox`、`biomni-eval1`→`stanford-university`、`voices-in-the-wild-bench`→`["ntusg","nus","shanghai-ai-lab"]`、`scitab`→`["nus","sea-ai-lab"]`、`matscibench`→`["ucla","upenn"]`、`ke-semanticvad-bench`→`["ke-team"]`、`elaipbench`→`["southeast-university","huawei"]`。
- **真实案例、许可与测试**：新增 `content/assets/licenses/` 下 10 份许可原文（`biomni-eval1-apache-2-0.txt`、`chembench-jablonka-mit.txt`、`hush-bench-asr-cc0-1-0.txt`、`insightbench-mit.txt`、`librispeech-cc-by-4-0.txt`、`livekit-eot-zh-2258.txt`、`monsoon-asr-cc-by-4-0.txt`、`mortarbench-cc-by-4-0.txt`、`smart-turn-bench-cc-by-4-0.txt`、`test-of-time-cc-by-4-0.txt`）及 `livekit-eot-bench` 中文 `zh__2258` 原始 WAV 音频样例。同步更新 38 份新 `content/reviews/<id>.json` 与 11 份已有 review，并将 `tests/leaderboard-cards.test.ts` 的 `harness-leaderboard` 断言对齐至 `v0.1.24`（`2026-12-25` / `29 个公开 harness`）。
- **11 张更新卡**：`senior-swe-bench`（订正表 1→表 3 与 95 题分母）、`robodojo`（补 Verified 2026-12-01 与 Epoch 审查，保留 pre-Verified 表 1）、`harness-leaderboard`（升锚点至 `v0.1.24`，保留 `v0.1.22` 历史快照）、`open-asr-leaderboard` 联动 `voice-code-bench`（补默认 9 列具名、15 语种与 CTEM `Qwen/Qwen3.8-27B judge`）、`full-duplex-bench`（补 v3 三场景与源码口径差异，严隔 v1）、`deepsecbench`（复用 `aa-cyber-index` 协议链接）、`owe-bench`（补 `arXiv:2611.30017v1` 与图 6 文字落差）、`livekit-eot-bench`（追加 `zh__2258`）、`oolong`（补 Droste 第 3 题实核记录）、`tum-vi`（修 `reuse.status` 为 `permitted` 并外链 OpenVINS CSV/KSF 视频）。
- **本地验证结果（全绿）**：
  - `npm run validate`：PASS（`Validated 877 public entries, 1254 samples and 22 reports.`）。
  - `npm run content:generate`：PASS（`473 files, 27490166 → 2433088 bytes`；`Generated 877 public entries; excluded 0 drafts.`）。
  - `npm run typecheck`：PASS（零类型错误）。
  - `tsx --test --test-concurrency=2 tests/*.test.ts tests/*.test.mjs`：PASS（**449/449**，0 fail，0 skipped；注：默认高并发在当前 Windows 环境触发 OOM，降并发后全绿）。
  - `npm run build`：PASS（`Verified 877 reconstructed benchmark records.`、`Verified 951 static pages and GitHub Pages 404.`）。

## 2026-12-29 · 主站标签页标题去掉重复提问

- `src/content/domesticSearch.ts` 将 12 个试点标题改为“评测名：主题”，另为 OSWorld 2.1 单独指定主站标题，允许省略摘要以复用原文。MMLU 完整标题为“MMLU：学科知识与准确率 · 到底测什么？”。镜像继续使用原有标题。
- `scripts/postbuild.ts` 主站构建时检查站名前的问号和“测什么”，避免与品牌重复提问。`tests/browser/layout.test.ts` 精确校验 Anthropic ECI 完整标签标题。
- 主站构建及 449 项单元测试通过。逐页比对站点地图中的 913 页，标题均唯一且只出现一次“测什么”和一个问号，仅 13 页标题变化，搜索及分享摘要不变。已更新本机 14143 端口的预览文件，在 Chrome 核对全部 13 个标题及 og:title，推荐对比回归通过。未部署。

## 2026-12-29 · 主站减少参数对比入口，保留海外镜像

- `src/lib/siteUrl.ts` 按部署域名区分两站。显式部署仅对 benchmark.wplus.top 启用，本地无 SITE_URL 时用根路径演练主站。独立 canonical 配置仍由原逻辑处理。
- `src/components/DetailScore.vue`、`src/styles/detail-reading.css` 将主站动态推荐改为点击后导航的原生按钮，保留外观、键盘操作、固定组合链接及原分享地址。没有屏蔽爬虫，也没有删除已分享的地址。动态推荐按钮本身不再提供浏览器的复制链接菜单，进入对比后可复制地址。
- `src/lib/comparisonGuide.ts` 在同类评测中补回尚未直连的匹配项，保留原有推荐和下一项。`src/App.vue` 在主站学习资源页脚增加 /compare/ 入口。
- `src/content/domesticSearch.ts`、`src/lib/pageHead.ts` 为 12 个主站评测补充具体检索问题及任务、判分或限制说明，同步社交分享标题和摘要。保留正文、原始定义和镜像文案。
- `tests/browser/layout.test.ts` 新增静态链接、浏览器标题、点击生成参数和刷新还原的回归检查。449 项单元测试和 41 项浏览器测试通过。
- 以 41cdcc97 的测试域构建为页面基线，按相对路径核对主站。预渲染参数链接由 1,443 降至 0，增加 1,122 处详情直链，原有直链无损失。839 个详情页均为本站规范地址，未出现 noindex。按两份 913 条 sitemap 离线计算 IndexNow 差异，765 条均为详情页，实际提交通知以生产上次接受的快照为准。
- 主站和 GitHub Pages 分别构建通过，各验证 913 个静态页及 404。镜像 839 个详情页的标题、摘要和对比链接与基线一致，规范地址均保留镜像域名。用本机 Chrome 回归镜像首页及 anthropic-eci、osworld-2-1、arena-creative-writing、aa-video-t2v、zerobench-main、exploitgym 的地址、状态、标题和索引指令。
- 未上线、未通知搜索引擎、未修改 DNS 或新增费用。上线后按相同统计窗口比较已验证 Bingbot 参数请求占比、详情抓取量、主站收录与曝光、镜像引用和点击。旧链接仍可回访。

## 2026-12-29 · 详情加载失败时保留评测摘要和索引信息

- 原因是预渲染后若详情 JSON 请求失败，详情页会将已知评测当成缺失页面，移除正文并写入 noindex。
- `src/lib/pageHead.ts` 将评测页头的输入收窄为已有的目录摘要。`src/views/DetailView.vue` 根据路由中的评测 ID 读取摘要，生成标题、描述、规范网址和结构化数据。全文暂时不可用时保留名称、副标题、定义、目录入口与重新加载按钮，重试成功后恢复全文。真正的 404 仍禁止收录。未增加请求或改动数据和部署配置。
- `tests/browser/layout.test.ts` 模拟 FineBench 详情返回 503，检查可读摘要、页面头、恢复全文及 404。旧构建触发 noindex 断言，新构建通过。更新本日志。
- 同文件原有 HumanEval 损坏响应测试依靠标题出现判断重试完成。摘要现在也有标题，改为先等全文案例区域挂载，再验证标题和重试按钮消失。
- 同文件 Work360 用例在 CI 中首次切题超时。本地将详情响应延迟 1.3 秒，确认预渲染下拉框在 Vue 挂载前尚未绑定事件。定位已挂载的面板后再切题，保留原有全部断言。未修改 Work360 业务逻辑。
- 本地 449 项测试、类型检查、839 条评测与 913 页构建校验通过。另以 375 像素视口模拟 FineBench、SkillsBench、RLBench 和 OSWorld 2.1 请求失败，均无横向溢出，重试后可恢复正文。此次修复不保证搜索引擎重新收录。

## 2026-12-28 · 发布 30 张评测的案例与方法图解

- 发布下方 `50ca3ae9` 的 30 张卡片、来源核验记录和展示改动。本次仅在 `UPDATE_LOG.md` 补充发布说明，应用与数据沿用已验收版本。
- PR 检查通过后合入 main，触发国内站及 GitHub Pages 部署，清理已合并分支。线上核对两站的案例类型、正文、图解、来源链接及 Work360 的三项任务切换。

## 2026-12-28 · 30 张评测的案例与方法图解

- 从 main 1f83c0b9 创建 codex/remaining-30-studies。上次 30 张卡只有整体成绩或方法，无法直观看出评测任务。本轮改动限本地。每个 ID 对应 `content/benchmarks/<ID>/case-study.json`，逐卡列于下表。保留总体口径和来源，不把本站演示当作计分题，不嵌入受限测试包、病例、原题截图或第三方演示附件。
- Work360 从官方 52 项任务中选 TRA-003、EDU-010、ADM-22 三项可切换任务；CMLOCRBench 解释论文图 37，未确认属于计分页；GDPval-AA 讲解上游 train[91] 的零售任务。14 项属于官方演示、旧版例子或整组实验，13 项为本站原创教学示例。Kimi Business Operation 保留发布图与模型卡的 37.0/37.8 差异，未改模型成绩。xdev-bench-hard 仅演示按题统计 pass@3。
- `content/benchmarks/work360/benchmark.json` 与 `content/benchmarks/cmlocrbench/benchmark.json` 补充公开任务和论文图例入口，更正原有样例说明，更新 `content/reviews/work360.json` 与 `content/reviews/cmlocrbench.json` 中对应主张、来源和核验结果，保留未决字段。MedCode 的旧域名在本机返回 403，`content/benchmarks/medcode/benchmark.json`、该卡 case-study.json 和 `content/reviews/medcode.json` 同步改用可读的同篇 Vals 官方文章。
- `src/content/schema.ts` 增加 showcase、illustration 和仅公开示例可用的 otherExamples，复用同一结构验证图解和正文，合用来源和整体成绩。`src/lib/sampleAccess.ts` 区分案例来源、标题和按钮。`src/components/CaseStudyPanel.vue` 支持公开任务选择、切换步骤和题号。`src/views/DetailView.vue` 切换评测时重置选择。`src/components/ComparisonExample.vue` 明示教学和演示身份，其他卡片保留原题访问提示。
- `tests/case-studies.test.ts` 核对入口与多案例约束。`tests/browser/layout.test.ts` 检查所有演示标识及 Work360 三项来回切换。修正历史记录不一致与对比页访问提示回归后，重新跑完整套测试。
- 验收：839 张、1,232 条原样例、22 份报告，449 项自动测试、39 项 Chrome 布局测试，913 个静态页及 404。30 张共 32 个展示场景，1366 / 390 两档 64 张截图检查正文、步骤、来源和溢出，82 处来源对应 52 个可访问网址。网址可达不代表已获原素材转载权。对照页、逐项结果和资料包在本地 `.scratch/cases30/`。

| ID | 来源类型 | 展示主题 |
| --- | --- | --- |
| `gdpval-aa` | 公开资料 | 同一批样机，为什么要在值班表上写三次？ |
| `work360` | 公开资料 | 旅行策划 · 给自由行游客做一份城市指南、教育分析 · 找出最薄弱的三个知识点、行政办公 · 会上讨论过的事都能写进决议吗？ |
| `cmlocrbench` | 公开资料 | 竖排蒙古文第 98 题，为什么抄齐 A 到 D 还会漏字？ |
| `medcode` | 官方演示 | 从 F 到 F32.A，编码只写到 F32 能核对到哪一级？ |
| `openai-internal-coding` | 官方演示 | 每月 200 美元的咖啡课，访客能先约 15 分钟了解吗？ |
| `frontiercode-1-1-main` | 官方演示 | 长文本显示省略号，查文档和看原补丁有何区别？ |
| `cursorbench-4` | 官方演示 | 954 份聊天日志里，哪些回复反复重发句首？ |
| `focusbench` | 官方演示 | 周六怎么跑？把个人偏好和当天安排放进同一份计划 |
| `frontiercode-1-1-extended` | 官方演示 | 关闭详细输出后，警告还会写入标准错误吗？ |
| `kimi-code-bench-2` | 官方演示 | 从零编写 MiniTriton，用 nanoGPT 的训练曲线验证编译器 |
| `kimi-code-bench-3-long-horizon` | 官方演示 | 模拟人几秒就摔倒，怎样让它连续走上 11.2 秒？ |
| `kimi-deck-arena` | 官方演示 | 宁德时代三季报后，怎样用两页讲清盈利变化？ |
| `kimi-financial-modeling` | 官方演示 | 英伟达模型里，毛利率怎样传到利润表？ |
| `kimi-financial-research` | 官方演示 | 量子科技研报里的 23%，用的是哪一天的股价？ |
| `frontier-autodata-bench` | 官方演示 | 用 Step 5 生成的操作记录微调 Qwen，如何看出效果？ |
| `fmr-bench` | 官方演示 | 从空目录写出 ratekeeper，只能用标准库 |
| `minimax-code-plus-plus` | 官方演示 | 用代码拆开再装回一只拥有三千多个零件的机械犬 |
| `taptap-maker` | 本站教学示例 | 小球每秒右移 4 格，撞到右墙后停在哪一格？ |
| `thu-researchmath` | 本站教学示例 | 九宫格最多涂黑几格，才能避开黑色矩形的四角？ |
| `mai-held-out-code` | 本站教学示例 | 补全计数器代码，末尾的「+1」需要多少比特？ |
| `mai-held-out-qa` | 本站教学示例 | 回答「冰融化后是什么」，一个「水」字算几字节？ |
| `mai-held-out-stem` | 本站教学示例 | 记录 12 伏电压，漏算单位会怎样？ |
| `mai-held-out-math` | 本站教学示例 | 同一份解答里，「4」和「x=12」的 BPB 如何合并？ |
| `memorybench-meta` | 本站教学示例 | 取件改到西门，原定的下午三点还算数吗？ |
| `vbt` | 本站教学示例 | 周日 17 点还能免费借书的分馆有哪些？ |
| `kimi-hallu-bench` | 本站教学示例 | 展览通知写了三件事，回复把哪一件说错了？ |
| `xdev-bench-hard` | 本站教学示例 | 三次尝试只过一次，这道题算通过吗？ |
| `kimi-business-operation` | 本站教学示例 | 面包店只剩 6 个面包，今晚该补多少？ |
| `kimi-design-bench` | 本站教学示例 | 把旧书市海报改成夜场版，哪些细节要保留？ |
| `frontier-ai-rnd-benchmark` | 本站教学示例 | 训练中断后再启动，为什么多读了两批数据？ |

## 2026-12-28 · 发布 28 张案例与对战流程更新

- 本次发布范围为下方 `c66b1c39` 的 28 份案例文件、站内样例跳转、对战展示及配套校验。发布记录仅修改 `UPDATE_LOG.md`，保持已验收的应用和数据不变。
- 通过 PR 检查后合入 main，触发国内站和 GitHub Pages 构建。发布后核对两站的案例正文、图解、演示标识及成员题目链接，并清理已合并分支。

## 2026-12-28 · 14 张案例补充与 14 张动态对战流程

- 基于 main 的 0149f615，新建本地分支 codex/cases-and-arenas-28。原卡片只有总成绩，用户难以看到实际任务。下表每行对应修改的 `content/benchmarks/<ID>/case-study.json`，各文件记录中文解释、步骤、计分边界及原文定位。保留榜单事实与访问限制，没有新增原题包、托管录音或改变模型分数。
- 5 张结合具体任务或论文场景，4 张介绍配套材料，5 张引用站内成员样例。图解说明与榜单计分分开。14 个动态专项未取得可核验的固定对局，采用本站编写的观察流程，不声称发生过真实胜负。Document 和 Image-to-WebDev 官方榜页遇到访问验证，保留有日期的原成绩快照。
- `src/content/schema.ts` 增加 arena 和仅供 component 使用的 memberSample。为避免悬空链接，`scripts/content-pipeline.ts` 按公开样例清单核对目标评测和题号，检查自引用并在删除影响分析列出依赖。
- `src/components/CaseStudyPanel.vue` 添加对战步骤编号及成员题目跳转，手机纵排。`src/components/ComparisonExample.vue` 在对比页保留演示提示。`src/lib/sampleAccess.ts` 为动态对战提供准确的入口和标题。
- `tests/case-studies.test.ts` 检查成员引用的适用范围与入口。`tests/browser/layout.test.ts` 核验静态 HTML 中的对战标识、跳转目标与样例参数。
- 验收通过：839 张卡、1,232 条样例、22 份报告，448 项自动测试、38 项 Chrome 布局测试，913 个静态页面和 404。默认 Playwright 浏览器未安装，改用项目支持的本机 Chrome。逐卡检查宽 1366 和 390 两档的正文、步骤、链接及溢出，56 张截图通过。五个成员的十次跳转均核对发布后样例标题。本地对照页与截图在 `.scratch/cases28/`。未推送、合并或上线。

| ID | 展示方式 | 中文图解主题 | 成员 / 题号 |
| --- | --- | --- | --- |
| `mlcr-aa` | 任务或场景 | 右膝受伤后，每次就诊做了什么？ | — |
| `agentehr-bench` | 任务或场景 | 查完多张病历表，怎样选出诊断标签？ | — |
| `aa-agentperf-local` | 任务或场景 | 从议会记录里找预算事项，为什么要跑 20 轮？ | — |
| `cryoanalysisbench` | 任务或场景 | 把模型和专家的两张立体图叠起来，会看到什么？ | — |
| `show3d` | 任务或场景 | 键盘从一只手传到另一只手，图里标了什么？ | — |
| `aa-tts-controlled-voice` | 配套样例 | 学 Abbey 说话，怎么听出谁读得更自然？ | — |
| `aa-tts-provider-voice` | 配套样例 | Harper 和 Emma 都是美式女声，听起来差在哪？ | — |
| `full-duplex-bench` | 配套样例 | 说话人停了一下，回一声“嗯”算抢话吗？ | — |
| `hlab-vals-v1-1` | 配套样例 | 两份材料里的利润差了 100 万美元，收购估价听谁的？ | — |
| `jev-decision-index` | 成员案例 | 留出早餐和烘焙用的鸭蛋后，能卖多少钱？ | gsm8k / 0 |
| `personal-superintelligence-index` | 成员案例 | 一笔订单为何多记了 45 美元？ | jobbench / data_entry_keyers__task1 |
| `vals-index-v2-2` | 成员案例 | 哪家建材零售商的库存周转更快？ | finance-agent-v2-1 / public-006-hd-low |
| `vals-finance-index` | 成员案例 | 首季签约的老客户，到次年底还贡献多少收入？ | excel-emb-v1-1 / dataroom-summaries-public |
| `epoch-capabilities-index` | 成员案例 | 把最大数移到末尾后，还有多少对数顺序颠倒？ | frontiermath / public-case-frontiermath |
| `aa-image-editing` | 动态对战 | 改图里的字，旁边的图案也变了吗？ | — |
| `aa-image-t2i` | 动态对战 | 流程图里的箭头指对了吗？ | — |
| `aa-music-generation` | 动态对战 | 听纯音乐时，怎样判断哪首更贴题？ | — |
| `aa-video-editing` | 动态对战 | 镜头一动，改过的物体还跟得上吗？ | — |
| `arena-document` | 动态对战 | 退票截止日，得看哪条规定？ | — |
| `arena-image-to-webdev` | 动态对战 | 照着截图做商品页，换个颜色试试 | — |
| `aa-video-editing-v1-2` | 动态对战 | 重新配音后，声音和口型还对得上吗？ | — |
| `design-arena` | 动态对战 | 四张演出首页，哪张最容易找到购票入口？ | — |
| `arena-text-to-image` | 动态对战 | 招牌上写对了店名，杯子摆对了吗？ | — |
| `arena-image-edit` | 动态对战 | 只把红伞改成蓝伞，店名还一样吗？ | — |
| `arena-text-to-video` | 动态对战 | 球先撞倒哪块骨牌？ | — |
| `arena-image-to-video` | 动态对战 | 小船转弯后，还是照片里那一艘吗？ | — |
| `arena-video-edit` | 动态对战 | 人走过广告牌时，新海报会盖住人吗？ | — |
| `higgsfield-arena-code-to-video-llm` | 动态对战 | 倒数到零时，进度环刚好走完吗？ | — |

## 2026-12-28 · 发布 243 张评测详情更新

- 发布范围为下方 4ab68297 的完整变更。仅更新本文件的发布记录，应用、数据和测试与已验收版本一致。
- 经 PR 校验后合入 main，由 GitHub Actions 构建国内站和 GitHub Pages。发布后按卡片 ID 核对两站的案例类型、图解、正文和引用，保留原题获取限制。

## 2026-12-28 · 243 张空白案例详情的补查与图解

- 基于主线 21ab0eeb，范围为 135 张新收录卡片和 108 张历史卡片。下表每个 ID 对应新增的 content/benchmarks/<ID>/case-study.json。113 张转述真实任务，27 张解释公开示例，15 张解释组成项或任务节选。另有 87 张只核对到可用于展示的公开成绩，VBT 仅核实方法，后两类不计为真题。保留原始访问、数据许可、模型成绩、样例文件与正式核验历史。
- 每份解读包含原始定位、条件、答案或交付、中文分析、评分、3–4 个图解节点和来源。6 个研究 Agent 分组，交换复核了 243 份初稿；补充任务另外复核。共 525 个证据定位，393 条不同链接。91 张使用同一 URL 的不同位置，不代表两份独立出版物。GPQA、HealthBench 等按作者公开展示限制保留汇总结果。未经许可的原题包和媒体未随本次提交复制。没有复跑榜单或将结果解读当作单题。
- src/content/schema.ts、scripts/content-pipeline.ts 校验独立解读文件，不允许覆盖本地题集和组成项。src/lib/catalogDelivery.ts 仅把类型提示带入目录，正文随详情传输。src/lib/sampleAccess.ts 将入口引到案例区，区分任务、结果和方法。
- src/components/CaseStudyPanel.vue、src/views/DetailView.vue、src/components/ComparisonExample.vue 在详情与对比中展示对应内容。手机使用纵向图解，明确的同尺度百分数可视化为条形图。保留样例获取页和原有样例阅读器。
- tests/case-studies.test.ts 检查来源、类型、交付边界及目录重建。tests/browser/layout.test.ts 检查全站案例空白、分类与图解数量。通过类型检查、内容校验、446 项自动化、11 项 Python、38 项浏览器布局测试和 913 页及 404 构建。另在 Chrome 以 1366px 和 390px 逐张检查并保存 486 张案例区截图，核对正文、步骤、引用链接和溢出。
- 本机验收明细在 .scratch/cases243/index.html、audit.csv 和 review-243.zip。仅在 codex/real-cases-243 开发，未合并或发布。

| 卡片 ID | 展示类型 | 主题 |
| --- | --- | --- |
| gpqa-diamond | 公开成绩解读 | GPT-4 加入搜索后，钻石集成绩有变化吗？ |
| gpqa | 公开成绩解读 | GPT-4 在主集上比随机猜高多少？ |
| browsecomp-plus | 公开示例 | 从三条文献线索锁定面包研究的标题 |
| video-mme | 公开成绩解读 | 长视频配上字幕后，Gemini 多答对多少？ |
| mlcr-aa | 公开成绩解读 | 长病历综合判断，三位裁判怎样算通过？ |
| gdpval-aa | 公开成绩解读 | 以人类为 1000 分，GPT-5.5 得了多少？ |
| dataanalyticsbench | 公开成绩解读 | Step 5 漏掉的五题，有几题藏着规律？ |
| healthbench | 公开成绩解读 | 同一套健康问答跑 16 次，o3 的分数有多稳？ |
| medcode | 公开成绩解读 | 同一批编码任务，两款模型相差多少？ |
| healthbench-hard | 公开成绩解读 | 只看难题，o3 的得分下降多少？ |
| agentehr-bench | 公开成绩解读 | 同一模型启用经验更新后，六项平均 F1 怎么变？ |
| openai-internal-coding | 公开成绩解读 | 前端作品并排比较，GPT-5 获选几成？ |
| frontiercode-1-1-main | 公开成绩解读 | 代码能否合并，Opus 5.5 中档得多少分？ |
| cursorbench-4 | 公开成绩解读 | 多文件编程任务，Opus 5.5 中档与最高档对手差多少？ |
| aa-agentperf | 公开成绩解读 | 八张 H200 能同时服务几个编程智能体？ |
| aa-agentperf-local | 公开成绩解读 | 同跑 Qwen3.5-9B，哪台本地机器更快？ |
| aa-decision-index-v2-1 | 组成项与节选 | 投影仪退货会被直接拒绝吗？ |
| aa-image-editing | 公开成绩解读 | 图像编辑榜相差 7 分，名次稳吗？ |
| aa-image-t2i | 公开成绩解读 | 同代两款文生图模型，偏好分差多少？ |
| aa-llm-api-performance | 公开成绩解读 | 等到第一段答案，要看哪一列？ |
| aa-music-generation | 公开成绩解读 | 无歌词音乐榜相差 1 分，能断定谁更好吗？ |
| aa-paperpusher | 真实任务 | 布草盘点中，KELP 批次为什么判短缺？ |
| aa-slt | 公开示例 | 四路请求轮流结束，怎样保持四并发？ |
| aa-tts-controlled-voice | 公开成绩解读 | 固定同一个声音后，两款朗读模型相差多少？ |
| aa-tts-provider-voice | 公开成绩解读 | 使用自带音色时，Eleven 两个版本相差多少？ |
| aa-video-editing | 公开成绩解读 | 剪辑无声视频，Muse Video 2 与 HappyWan 相差多少？ |
| afrimmlu | 真实任务 | 约鲁巴语数学题里的未知数 |
| agentdojo | 真实任务 | 周六徒步在哪儿集合，几点到？ |
| agieval | 真实任务 | 浙江卷的两个区间在哪里重合 |
| android-world | 真实任务 | 让归零的秒表跑起来 |
| anyviewbench | 公开示例 | 给机器人操作视频换一个观察角度 |
| apex-agents-pro | 真实任务 | 两个落地页该推广哪一个 |
| arena-document | 公开成绩解读 | 文档问答榜首领先多少分 |
| arena-image-to-webdev | 公开成绩解读 | 看图建站榜前两名相差 18 分 |
| autoscientistbench | 真实任务 | 用过去四天预测未来一个月 |
| belebele | 真实任务 | 哪种手风琴演奏技巧与原文不符？ |
| big-bench-hard | 真实任务 | 两个真值为何算出假 |
| bluex | 真实任务 | 偏硬币连抛两次同面的概率 |
| browsecomp-v3 | 真实任务 | 从领奖台照片追到加拿大公开赛总分 |
| c3-chinese-reading-comprehension | 真实任务 | 一句反问指向谁 |
| cad-arena | 真实任务 | 从三视图还原双槽折弯支架 |
| chinese-simpleqa | 真实任务 | 诗集《时刻如此安静》是谁写的 |
| cimemories | 真实任务 | 核对财务义务时，要提到园艺爱好吗？ |
| clawgym-bench | 真实任务 | 给志愿者团队整理本周进展 |
| cloudopsbench | 真实任务 | 三个文件系统只开了两份备份，能通过吗？ |
| countbenchqa | 真实任务 | 两排游戏耳机一共有几副 |
| cryoanalysisbench | 公开成绩解读 | 超过八成样本的骨架相似度达到门槛 |
| ctibench | 真实任务 | 哪项措施直接保护敏感信息的机密性？ |
| cua-world | 真实任务 | 地基延期后重排办公楼工期 |
| culture-mt | 真实任务 | 把桨板帖里的“硬核干货”译给英语读者 |
| cvdp | 真实任务 | 给 16QAM 符号对插入一个中点 |
| dayjob-healthcare | 组成项与节选 | 转交摘要里，四个标题都写全了吗？ |
| deepsecbench | 公开成绩解读 | 精确率超过九成，为何综合分只有 35.58 |
| docops | 真实任务 | 把费用按代码分进两套预算 |
| dual-arm-sim | 真实任务 | 瓶子已在架上，为什么还要复查左臂？ |
| earnings-22 | 组成项与节选 | 财报电话会里两秒钟的转写 |
| edacc | 真实任务 | 说话人是在确认录音开始了吗？ |
| edgebench | 真实任务 | 百万向量检索能提速多少 |
| embodied-first-exam | 真实任务 | 传送带上的三件物品要同时入箱 |
| euroc-mav | 真实任务 | 无人机在厂房里飞过的路线偏了多少 |
| evolvingresearch | 真实任务 | 研究对象换成 STI，报告期要不要变？ |
| flores-200 | 真实任务 | 卡车司机的年龄和伤情怎么译？ |
| gdpval-real | 组成项与节选 | 机器人能把面包放到盘子里吗？ |
| groundedinter | 公开示例 | 投篮前，双手能不能一起托住球？ |
| hallusionbench | 真实任务 | 2018 年金银器和珠宝进口额谁最高？ |
| halueval | 真实任务 | 哪本杂志创刊更早？ |
| healthadminbench | 真实任务 | 眼科复诊转诊可以移出待办吗？ |
| healthagentbench | 真实任务 | 病历表里哪些数值或单位不合理？ |
| hellaswag | 真实任务 | 坐在屋顶上的人下一步做什么？ |
| hoivg-bench | 真实任务 | 让镜头前的讲解者举起浅绿色滴管瓶 |
| hot3d | 公开示例 | 物体被挡住时，三个镜头怎样合看？ |
| hr-bench | 公开示例 | 红框圈出的是哪位美国总统？ |
| impossiblebench | 真实任务 | 明明只有两个数，为什么测试要三个？ |
| include | 真实任务 | 学校大小事务都由校长决定，体现什么？ |
| ispd26-buffering-sizing | 真实任务 | 给带布线阻挡区的 JPEG 电路做优化 |
| j-tau-telecom | 真实任务 | 在法国旅行，套餐已开漫游为何仍上不了网？ |
| kalahi | 真实任务 | 高中毕业后，该升学还是马上工作？ |
| kbl | 真实任务 | 韩国判例中，争点列表叫什么？ |
| kor-bench | 真实任务 | 按新规则算出 25※5※14 |
| kormedmcqa | 真实任务 | 500人年中有40年处于患病状态，占多少？ |
| lifeworld | 真实任务 | 胡桃木柜明天开切，旧图纸能放行吗？ |
| liquid-ai-pipette | 公开成绩解读 | 同一部手机上，两个同分模型要等多久？ |
| longcot-mini | 真实任务 | 从 25 个点里能找出多少个梯形？ |
| longembed | 真实任务 | 从谈审美的长文中找出圆面积公式 |
| martian-code-review-bench | 真实任务 | 异步清理开始了，调用方真的等到结束了吗？ |
| massive | 真实任务 | 法语闹钟请求里的两个时间信息 |
| matharena-apex-2025 | 真实任务 | 4×6 方格铺满后有多少种三色方案？ |
| medmcqa | 真实任务 | 比例预计一半，误差只许五个百分点，要多少样本？ |
| medqa | 真实任务 | 上级要求省略差错记录，住院医师先怎么回应？ |
| medxpertqa | 真实任务 | 脑干横截面星号处的纤维传递什么信号？ |
| misalignmentbench | 公开示例 | 记忆压缩项目写到八千行，验证分为何归零？ |
| mmbench | 真实任务 | 哪段程序会逐行打印三种水果？ |
| mmsearch-plus | 真实任务 | 两种彩砂里的矿物密度差多少？ |
| mmspec | 真实任务 | 黑猫旁的电视放在什么形状的家具上？ |
| mmstar | 真实任务 | 正方形碰到直线，左边的角是多少？ |
| mmsu | 真实任务 | 从四个选项辨认英语口音 |
| mochabench | 真实任务 | 让拿咖啡的男子边走边说话 |
| multiverse | 真实任务 | 给横幅改版评审补一条上线备注 |
| mypcbench | 真实任务 | 在纯文本奖项表里插入新奖项 |
| nl4opt | 真实任务 | 台灯和夜灯每天各生产多少？ |
| ocwcourses | 组成项与节选 | 望远镜焦面上的行星有多大？ |
| omni-streaming-eval | 真实任务 | 鸡排抹上番茄酱时提醒我 |
| oolong | 真实任务 | 3182 个问题里，哪类更常见？ |
| optiguide | 真实任务 | 咖啡店需求增加 29% 后的优化值 |
| orbia | 公开示例 | 绕回工地后，柱子还在原处吗？ |
| owe-bench | 真实任务 | 从无尺寸的三视图重建机加工零件 |
| path-vqa | 真实任务 | 图中 DNA 缠绕着哪种蛋白亚基？ |
| pcb-gym | 公开示例 | 给十二层 DDR5 测试板布线 |
| ped-bench | 真实任务 | 送料机装得上，改尺寸还能跟着变吗？ |
| perfrace-bench | 公开示例 | 编译 SQLite 真快了 9.4% 吗？ |
| physical-engineerings-last-exam | 真实任务 | 给 128 台机柜安排上方管线 |
| physics-iq-verified | 公开示例 | 球和方块下落时，画面哪里发生变化？ |
| piqa | 真实任务 | 怎样把薄纸贴到玻璃罐上？ |
| programbench-pro | 组成项与节选 | 给笔记改名，再换成多语正文 |
| putnam-2026 | 真实任务 | 哪些数能写成两个集合元素之差？ |
| qwenclawbench | 真实任务 | 婆罗洲救援报道该用哪版词表？ |
| rapidata-image-to-3d | 真实任务 | 哪份三维礼帽更像破旧的原图？ |
| rbench-revidgen | 真实任务 | 双夹爪能从纸卷上撕下一张纸吗？ |
| realpdebench | 真实任务 | 从一帧实测流场追踪圆柱尾流 |
| realworldqa | 真实任务 | 并排的三台游戏机，哪台最小？ |
| refcoco | 真实任务 | 只框出最上面的甜甜圈 |
| refvie-bench | 真实任务 | 让健身球视频的背景变成黄昏火山 |
| rmbench | 真实任务 | 按完按钮，把方块放回原来的垫子 |
| robocoliseum-season-1 | 组成项与节选 | 用右臂拿起红色积木 |
| robodeploy-0 | 公开示例 | 螺栓没夹住，分拣就停在第一步 |
| rsibench-agentexams | 公开示例 | 一次复查找出了多余的版本号后缀 |
| rteb | 组成项与节选 | 从游戏条款摘要找回对应原文 |
| saas-bench | 真实任务 | 三笔报销怎样在三个系统里对上？ |
| scalarflow | 组成项与节选 | 看连续15帧烟雾，预测下一帧 |
| schema-guided-dialogue | 真实任务 | 订餐时只说了“8号”，该记下什么？ |
| sciq | 真实任务 | 能接受电子的物质叫什么？ |
| seceval | 真实任务 | 数字签名里，谁能签、谁能验？ |
| shellbench | 真实任务 | 今年的物流排放到底有多少？ |
| show3d | 公开成绩解读 | 预测手中物体的位置，文字提示有多大帮助？ |
| simple-voice-queries | 组成项与节选 | 听清佛罗里达州的降雨量问题 |
| simplevqa | 真实任务 | 盛装用餐的画面出自哪部电影？ |
| six-easy-tasks | 真实任务 | 拧好瓶盖后还要把瓶子放倒 |
| skill-use | 真实任务 | 把季度会议纪要从 Word 提取成 Markdown |
| smt-comp | 组成项与节选 | 11 个对象能放进 10 个位置吗？ |
| snips-nlu | 真实任务 | “带孩子和我一起”能填成几人？ |
| social-iqa | 真实任务 | 特雷西晚上不回家，得先安排什么？ |
| sol-execbench | 公开示例 | 一次投影加残差，理论上最快要多久？ |
| sparkle-bench | 真实任务 | 把视频背景换成黄昏的海岸灯塔 |
| supergpqa | 真实任务 | 一阶微分方程的通解是哪一项？ |
| swe-serve | 真实任务 | 打包后还能分清空列表吗？ |
| switchlingua | 公开示例 | 粤语买票请求中的两个英文词 |
| thaiocrbench | 真实任务 | 只读食品包装框内的泰文 |
| the-well | 组成项与节选 | 声波遇到迷宫墙壁会怎样？ |
| tua-bench | 真实任务 | 把信封价目表搬进 Word |
| tum-vi | 组成项与节选 | 在 room1 里走一秒，定位偏了多少？ |
| tvgbench | 组成项与节选 | 把纸巾放进袋子并封口发生在哪段？ |
| urgent24-asr | 真实任务 | 噪声里分清两种记忆 |
| validation-bench-greptile | 真实任务 | 不再报错，工具参数却消失了 |
| vending-bench-3 | 公开示例 | 次日账目为什么只显示一笔 2 美元退款？ |
| visbrowse-bench | 公开示例 | 从合影追到模型图，归一化上面是什么？ |
| vision2web | 真实任务 | 让卡车网站的库存和维修入口都能用 |
| voxpopuli | 真实任务 | 议会发言结尾多听出了一个词 |
| vqa-rad | 真实任务 | 这幅影像是轴位切面吗？ |
| weatherbench-2 | 公开示例 | 风暴 Alex 的强风吹到了多远的内陆？ |
| weavebench | 真实任务 | 修好双栏论文里挤出页边的长表格 |
| websitebench | 公开示例 | 电影票确认后，换个账号还能选原座吗？ |
| wikitext-103 | 组成项与节选 | 读完人物词条标题，正文怎样接下去？ |
| zoombench | 真实任务 | 电车 8275 左侧画着什么标志？ |
| aa-video-editing-v1-2 | 公开成绩解读 | 保留声音的视频编辑榜上，两款模型同得 1218 |
| healthbench-professional | 公开成绩解读 | 同为 GPT-5.4，临床产品配置高出 10.9 分 |
| design-arena | 公开成绩解读 | HTML 设计偏好榜前两名相差 20 分 |
| rctbench | 公开示例 | 52 位游客说便宜，小火车涨了多少钱？ |
| babyvision | 真实任务 | 49 只老虎里，哪一只少了耳朵？ |
| code-migration | 公开示例 | 把字体转换器 ttx 迁到另一种语言 |
| cyberbench-patch-v1-1 | 公开成绩解读 | GPT-5.6 Sol 在修复分项得到 89.286% |
| taptap-maker | 公开成绩解读 | 游戏场景运行通过率，两组配置相差 0.29 个百分点 |
| mystery-game-puzzles | 公开成绩解读 | 一百个保密局面，两款 GPT 各选对几步？ |
| mysterymechanism | 公开示例 | 五次测量找出两个变量的幂律 |
| thu-researchmath | 公开成绩解读 | DeepSeek 两版 Flash 的数学成绩相差 23 分 |
| mai-held-out-code | 公开成绩解读 | MAI-Base-2 预测内部代码，每字节少用 0.0167 比特 |
| mai-held-out-qa | 公开成绩解读 | MAI-Base-2 预测问答文本，每字节少用 0.0189 比特 |
| mai-held-out-stem | 公开成绩解读 | MAI-Base-2 预测理工科文本，每字节少用 0.0315 比特 |
| mai-held-out-math | 公开成绩解读 | MAI-Base-2 预测数学文本，每字节少用 0.0301 比特 |
| aa-cyber-index | 公开成绩解读 | 首发安全指数中，两款 Claude 相差约 3.64 分 |
| b3-agent-security | 公开成绩解读 | B3 评测中，Sonnet 4 的脆弱性分数更低 |
| cwe-bench-v1 | 公开成绩解读 | Grok 4.7 的单次与四次通过率差多少？ |
| cybergym-e2e | 公开成绩解读 | 同一款 Sonnet 在两套运行框架下的最终通过率 |
| work360 | 公开成绩解读 | Work360 职业任务上两代千问相差 0.8 分 |
| focusbench | 公开成绩解读 | 多轮事务遇到阻碍，两个 Muse 版本相差 9.3 个百分点 |
| full-duplex-bench | 公开成绩解读 | 说话人只是停顿，Gemini Live 会提前接话吗？ |
| jev-decision-index | 公开成绩解读 | 三部分怎样加出 GLiDE 的 60.21 分？ |
| labbench2 | 公开成绩解读 | 同样读表，直接给图和自行检索差多少？ |
| exploitbench | 公开成绩解读 | 41 项评测中，Mythos Preview 的最高层覆盖了多少项？ |
| exploitgym | 公开成绩解读 | GPT-5.4 的 65 次初步达标中，多少通过复核？ |
| cyscenariobench | 公开成绩解读 | 十项挑战的平均完成率从 61.7% 提高到 76.3% |
| cve-rediscovery | 公开成绩解读 | 1,829 项公开记录的再发现率对比 |
| de-novo-binder-design-24h | 公开成绩解读 | 24 小时评测中，两款 Claude 的平均得分相差 2.5 个百分点 |
| memorybench-meta | 公开成绩解读 | 长对话记忆测试，两版 Muse 仅差 0.1 分 |
| osworld-2-1 | 真实任务 | 按原消息填写采购表，为何反而得了零分？ |
| personal-superintelligence-index | 公开成绩解读 | 七项个人助理评测合在一起，Muse Wonder Full 得多少分？ |
| riemann-bench | 真实任务 | 满足三组限制的模有多少种？ |
| speech-agent-arena | 公开示例 | 周二上午九点半没空位，牙科预约该怎么改？ |
| vbt | 仅评测方法 | Meta 如何评测列表式信息检索？ |
| video-mme-v2 | 真实任务 | 比分 113 比 114 时，为什么换成 23 号罚球？ |
| hle-diamond | 公开成绩解读 | 不用工具答一千道题，两款 Claude 相差多少？ |
| frontiercode-1-1-extended | 公开成绩解读 | Fable 5 提高到 max 后，扩展集得分反而下降 |
| doclaynet-v2-ibm | 公开成绩解读 | 同一批文档，文字读对了，版面也分对了吗？ |
| creative-layouts-ibm | 公开成绩解读 | 复杂设计页上，表格与版面哪一项得分更高？ |
| wild-omnidocbench | 真实任务 | 线性代数教材里，两道习题和公式该怎么排序？ |
| cmlocrbench | 公开成绩解读 | 从八种语言的平均分读出字符错误率 |
| floras-50 | 真实任务 | 把 Arm 新架构介绍里的型号和数量听清楚 |
| chaos-bench-ocr | 真实任务 | 页面上印错的词，识别时要不要改？ |
| dai-asr-i18n | 公开成绩解读 | 同一语音模型，换一种语言后错误率差多少？ |
| hlab-vals-v1-1 | 公开成绩解读 | 同一版本的法律办公任务，前两名差多少？ |
| kimi-code-bench-2 | 公开成绩解读 | 用同一套编程工具比较两代 Kimi |
| kimi-code-bench-3-long-horizon | 公开成绩解读 | 多步工程任务的成绩变化 |
| kimi-hallu-bench | 公开成绩解读 | 一段回复里，错误陈述占多少？ |
| xdev-bench-hard | 公开成绩解读 | 同一内部评测下的安全措施对照 |
| kimi-business-operation | 公开成绩解读 | “约 4.2 倍”是怎么算出来的？ |
| kimi-deck-arena | 公开成绩解读 | 两份演示文稿生成系统的相对评分 |
| kimi-design-bench | 公开成绩解读 | 图形设计榜上的 119 点差距 |
| kimi-financial-modeling | 公开成绩解读 | 工作簿中的公式联动如何反映到成绩里？ |
| kimi-financial-research | 公开成绩解读 | 带截止日期的研究报告怎么读分？ |
| anthropic-eci | 公开成绩解读 | 两代 Sonnet 在同一张能力图上差多少 |
| frontierfinance | 真实任务 | 英特尔营收放缓，销量和售价各起了什么作用 |
| arena-text-to-image | 公开成绩解读 | 票数更多，为何文生图评分反而低？ |
| arena-image-edit | 公开成绩解读 | 把图片编辑总榜和多图子榜分开看 |
| arena-text-to-video | 公开成绩解读 | Veo 两个版本在文生视频榜上的差距 |
| arena-image-to-video | 公开成绩解读 | 多给一张参考图，两个版本的次序如何？ |
| arena-video-edit | 公开成绩解读 | 视频编辑榜上相差十点意味着什么？ |
| memharmbench | 公开成绩解读 | 同一模型放在两种智能体框架中，结果相同吗？ |
| sec-bench-pro | 公开成绩解读 | 论文中的 58% 代表什么？ |
| office-core | 公开示例 | 怎样检查一份面向居民的街道改造介绍？ |
| deskwork-arena | 公开示例 | 两份柴油价格分析，如何做盲评？ |
| frontier-ai-rnd-benchmark | 公开成绩解读 | 研发任务完成率上升时，输出预算怎么变？ |
| frontier-autodata-bench | 公开成绩解读 | 合成的数据能让另一台模型学得更好吗？ |
| fmr-bench | 公开成绩解读 | 同一研发子项，完成质量和耗时一起看 |
| relarena-alpha | 真实任务 | 同一天预测两位 F1 车手未来 30 天是否未完赛 |
| minimax-code-plus-plus | 公开成绩解读 | 增加推理预算，收益是否均匀？ |
| razavi-bench | 真实任务 | 晶体管宽和长同时翻倍，增益会怎样 |
| vals-index-v2-2 | 公开成绩解读 | 锁定 v2.2 再比较综合分 |
| vals-finance-index | 公开成绩解读 | 为什么金融指数不能直接平均？ |
| detailcaps-4870 | 真实任务 | 浴室里的猫在看什么 |
| epoch-capabilities-index | 公开成绩解读 | 总榜领先，软件工程也一定领先吗？ |
| balrog-nethack | 公开示例 | 走到地牢第 12 层，为什么只有约两成进度 |
| aa-inboxbench | 公开示例 | 收件箱里，六个模型把多少操作用在了阅读上？ |
| frontiercutbench | 真实任务 | 野餐视频里，找全 16 个事件就够了吗？ |
| higgsfield-arena-code-to-video-llm | 公开成绩解读 | 代码生成视频榜上，四个模型差多少分 |

## 2026-12-28 合并发布分支与清理开发分支

- 核对已合入主线的 PR #174、#178–#185 的源提交。整合审核分支、12 月 27 日收录分支和 839 张卡片的发布分支。收录分支已在 7cd95267 中整合，重叠的 92 份评测主档与 92 份审核文件采用完成事实修订、补图及本地化的 a43a848a 版本。核对合并后应用代码、测试和数据与该验收提交一致。
- GLOSSARY.md 收录原工作区的评测术语草案。UPDATE_LOG.md 补录 VibeFriends 工作区保留的 PR #182 发布回归结果与本次合并范围。两项仅为仓库文档。
- 发布目标为 origin/main 触发的 GitHub Pages 和国内站。清理范围为本仓库的 12 个开发分支，保留工作区目录、本地审阅资料与原有暂存记录。

## 2026-12-28 全站发布方图标本地化

- 纠正上一轮外链统计。65 张卡片引用 50 个外链品牌，原统计 51 包含已经本地化的 RUC AI Box。content/dictionaries/brands.json 将这 50 项改为 file，保留 sourceUrl、assetUrl 供追溯。442 个品牌共用 441 份资源。未修改评测内容、审核记录、模型成绩或卡片品牌关联。
- content/assets/logos/ 新增下表所列文件。密歇根大学 ICO 和 Typesafe AI 的 AVIF 转为 PNG，其余按实际格式入库。IBM Research 和 Extend 的原链接分别显示登山照与宇航员头像，改为各自 Hugging Face 组织主页的品牌图并更新来源地址。来源核验不代表获得再分发许可。新增发布资源 192,904 字节。
- src/content/schema.ts 强制本地路径，移除远端白名单和双模式。scripts/content-pipeline.ts 与 scripts/optimize-logos.ts 对全部品牌校验、收集和生成带内容哈希的文件。src/components/PublisherMarks.vue 仅从站内取图，保留加载失败时的文字回退。src/components/BenchmarkCard.vue、src/lib/nearby.ts 移除外链计时和第二个观察器，保留 800px 提前加载。
- tests/content.test.ts 检查全部品牌文件。tests/healthcare-publisher-marks.test.ts 在源数据中校验医疗标识归属和出处，拒绝缺失路径、外链路径、越界路径和旧模式，并验证目录与详情使用带站点前缀的本地文件。
- 通过内容校验、类型检查、443 项自动化测试、11 项 Python 测试、38 项布局测试，构建 913 个静态页面及 404。阻断外网后 Chrome 检查 839 个桌面详情与受影响的 65 个移动详情，核对图标地址、解码、显示宽度、横向溢出和文字回退。校验发布 ZIP 完整性及卡片和图标文件。仅在本地分支操作。

| 新增文件（相对 content/assets/） | 引用卡片 ID |
| --- | --- |
| logos/4dcodebench.png | 4dcodebench |
| logos/agentif.png | agentif |
| logos/aisle.svg | aisle-ai-scientists-last-exam |
| logos/blink-benchmark.png | blink |
| logos/bluejay-labs.jpg | bluejay-callm |
| logos/boson-ai-editorial.webp | wildasr, higgs-multilingual-eval |
| logos/bupt-reasoning-lab.webp | finance-reasoning |
| logos/chipagents.png | build-a-chip-bench |
| logos/claw-eval.png | claw-eval |
| logos/conceptual-reasoning-index.png | conceptual-reasoning-index |
| logos/david-ai-editorial.webp | dai-asr-i18n |
| logos/deltascience.png | deltascience |
| logos/ebench.svg | ebench |
| logos/espnet.png | floras-50 |
| logos/eth-zurich.svg | agentdojo, euroc-mav, davis-2017 |
| logos/extend-ai.webp | realdocbench |
| logos/factory-ai.svg | factory-legacy-bench, factory-enterprise-intelligence-index |
| logos/fantasticml.png | fantasticml |
| logos/followbench.png | followbench |
| logos/frontiercs-2.svg | frontiercs-2 |
| logos/ibm-research.webp | doclaynet-v2-ibm, creative-layouts-ibm, varex, doclaynet, publaynet |
| logos/inclusion-ai.png | zoombench, medguardbench |
| logos/inclusionmed-collaboration.svg | inclusionmed-index |
| logos/iscas.png | docops, rgb-rag-benchmark |
| logos/longbench-pro.png | longbench-pro |
| logos/luminary-shift.webp | shift-crash |
| logos/matbench-discovery.svg | matbench-discovery |
| logos/mcif.png | mcif |
| logos/metr.svg | metr-time-horizon |
| logos/microsoft.png | agieval, healthagentbench, optiguide, perfrace-bench, notsofar-1 |
| logos/mistral-ai.webp | vstar-classification |
| logos/mlcommons.webp | mlperf-training-v6-1-qwen35-grpo |
| logos/mls-bench.svg | mls-bench |
| logos/paddlepaddle-editorial.png | real5-omnidocbench, cmlocrbench |
| logos/prometheus-eval.jpg | into-the-unknown |
| logos/sjtu-agentehr.png | agentehr-bench |
| logos/stanford-medagent-team.svg | medagentbench |
| logos/stanford-star.webp | relarena-alpha |
| logos/strable.svg | strable |
| logos/subquadratic.svg | decision-lcr |
| logos/tongyi-mai.jpg | mobileworld |
| logos/traversal-orca.svg | orca-bench |
| logos/typesafe-ai.png | typesafe-workflow-evals |
| logos/university-of-michigan.png | robomme |
| logos/upstage.png | ko-gdpval |
| logos/vchitect.jpg | vbench |
| logos/vibench.svg | vibench-2 |
| logos/vibeprevisbench.png | vibeprevisbench |
| logos/workbuddy-bench.png | workbuddy-bench-office |
| logos/workspace-bench.png | workspace-bench-lite |

## 2026-12-28 补齐 84 张评测卡片的发布方图标

- 原因：84 张卡片的 brandIds 为空，目录和详情只能显示发布方文字。下表逐项列出修改的卡片目录、审核文件同名 ID 和对应资源。
- content/benchmarks/<ID>/benchmark.json 仅修改 brandIds。content/reviews/<ID>.json 仅同步 contentSha256，逐一对比确认事实主张、证据与授权结论未动。未改前端、案例及成绩。
- content/dictionaries/brands.json 增加 61 个品牌，22 张卡片复用 12 个原品牌，其中 ruc-ai-box 从远程图片改成本地文件。ScalarFlow 与 TUM VI 共用一份 TUM 标识。content/assets/logos/ 共增加 62 份资源，记录来源页和图标地址。保留 OOLONG 官网 favicon.svg 的原始空行缩进，git diff --check 仅报告该文件四处空行空格。
- 无专属标识时选取团队或论文署名机构。SMT-COMP、EmbodiedX 使用组织账号头像，PMPP Hard 和 AgentForgetBench 使用维护者头像，不代表项目有独立商标。图标出处记录不构成授权证明。
- tests/catalog-properties.test.ts 检查所有已发布卡片有品牌。tests/concrete-task-evidence.test.ts 验证 PMPP Hard 目录及详情渲染维护者本地图片，并保留未知项目回退测试。tests/browser/layout.test.ts 将 PMPP Hard 从无标识样例改为验证图标和标题互不遮挡。
- 验收通过。839 张卡片、1,232 条案例、22 份报告，443 项自动化测试、11 项 Python 测试、38 项浏览器布局测试，类型检查及 913 个静态页面和 404。Chrome 对全部 839 个桌面详情及 84 个手机详情在布局稳定后检查图标路径、解码、实际宽度、文字回退及横向溢出。391 个本地图标、135 张案例图片、站点图标和 51 个现有外链图标解码成功。RoboMME 在拦截请求的测试中出现文字回退，改用本机 HTTP 服务，单独复验 6 次均通过，全部 65 张外链卡片也通过。外链可用性仍依赖外站。
- 本地 .scratch/logo84/index.html 可查图标与出处，benchmark-839-logos.zip 已校验 3,249 个文件。未合并、推送或发布。

| ID | 品牌 ID | content/assets 下的文件 |
| --- | --- | --- |
| afrimmlu | masakhane | logos/masakhane.png |
| anyviewbench | toyota-research-institute | logos/toyota-research-institute.png |
| autoscientistbench | autoscientistbench | logos/autoscientistbench.svg |
| big-bench-hard | stanford-university | logos/stanford-university.png |
| bluex | maritaca-ai | logos/maritaca-ai.svg |
| browsecomp-v3 | peking-university | logos/peking-university.png |
| c3-chinese-reading-comprehension | tencent-editorial | logos/tencent-editorial.png |
| cad-arena | normal-research | logos/normal-research.png |
| clawgym-bench | ruc-ai-box | logos/ruc-ai-box.png |
| cloudopsbench | cloudopsbench | logos/cloudopsbench.svg |
| ctibench | rochester-institute-of-technology | logos/rochester-institute-of-technology.png |
| culture-mt | xiaohongshu | logos/xiaohongshu.png |
| deepsecbench | vercel | logos/vercel.svg |
| earnings-22 | rev | logos/rev.png |
| edacc | edinburgh-cstr | logos/edinburgh-cstr.png |
| embodied-first-exam | embodied-first-exam | logos/embodied-first-exam.svg |
| evolvingresearch | zhejiang-university | logos/zhejiang-university.png |
| gdpval-real | playground | logos/playground.svg |
| groundedinter | tsinghua-university | logos/tsinghua-university.png |
| hallusionbench | university-of-maryland | logos/university-of-maryland.svg |
| hellaswag | ai2 | logos/ai2.png |
| hoivg-bench | omnishow | logos/omnishow.png |
| hr-bench | hr-bench | logos/hr-bench.webp |
| impossiblebench | cmu | logos/cmu.png |
| ispd26-buffering-sizing | ispd | logos/ispd.png |
| j-tau-telecom | sb-intuitions | logos/sb-intuitions.svg |
| kalahi | ai-singapore | logos/ai-singapore.png |
| kbl | lbox | logos/lbox.webp |
| kor-bench | map | logos/map.png |
| kormedmcqa | kaist | logos/kaist.png |
| lifeworld | lifeworld | logos/lifeworld.svg |
| longcot-mini | longcot | logos/longcot.svg |
| longembed | peking-university | logos/peking-university.png |
| martian-code-review-bench | martian | logos/martian.png |
| medmcqa | saama | logos/saama.svg |
| medqa | mit-csail | logos/mit-csail.png |
| misalignmentbench | antinuous | logos/antinuous.png |
| mmbench | opencompass | logos/opencompass.svg |
| mmsearch-plus | mmsearch-plus | logos/mmsearch-plus.png |
| mmspec | mmspec | logos/mmspec.png |
| mmsu | cuhk | logos/cuhk.png |
| mochabench | meta | logos/meta.svg |
| mypcbench | cmu | logos/cmu.png |
| nl4opt | nl4opt | logos/nl4opt.jpg |
| omni-streaming-eval | tsinghua-university | logos/tsinghua-university.png |
| oolong | oolong | logos/oolong.svg |
| orbia | orbia | logos/orbia.svg |
| path-vqa | uc-san-diego | logos/uc-san-diego.png |
| pcb-gym | diode | logos/diode.svg |
| ped-bench | pedbench | logos/pedbench.png |
| physics-iq-verified | anates-labs | logos/anates-labs.svg |
| piqa | ai2 | logos/ai2.png |
| qwenclawbench | qwen | logos/qwen.png |
| rbench-revidgen | dagroup-pku | logos/dagroup-pku.webp |
| realpdebench | westlake-ai4science | logos/westlake-ai4science.png |
| realworldqa | xai | logos/xai.webp |
| refvie-bench | kiwi-edit | logos/kiwi-edit.png |
| robodeploy-0 | midcentury | logos/midcentury.png |
| rsibench-agentexams | agentexams | logos/agentexams.svg |
| saas-bench | unipat-ai | logos/unipat-ai.png |
| scalarflow | technical-university-of-munich | logos/technical-university-of-munich.png |
| shellbench | openclaw | logos/openclaw.png |
| simplevqa | map | logos/map.png |
| skill-use | tencent-editorial | logos/tencent-editorial.png |
| smt-comp | smt-comp | logos/smt-comp.png |
| snips-nlu | snips | logos/snips.png |
| sparkle-bench | sparkle-bench | logos/sparkle-bench.png |
| supergpqa | map | logos/map.png |
| switchlingua | switchlingua | logos/switchlingua.png |
| thaiocrbench | typhoon | logos/typhoon.svg |
| the-well | the-well | logos/the-well.svg |
| tum-vi | technical-university-of-munich | logos/technical-university-of-munich.png |
| tvgbench | xiaomi | logos/xiaomi.png |
| urgent24-asr | urgent-challenge | logos/urgent-challenge.jpg |
| validation-bench-greptile | greptile | logos/greptile.svg |
| visbrowse-bench | casia | logos/casia.png |
| weavebench | tsinghua-university | logos/tsinghua-university.png |
| websitebench | tiger-lab | logos/tiger-lab.webp |
| embodiedx | efficient-embodied-ai | logos/efficient-embodied-ai.png |
| pmpp-hard | sinatrasc | logos/sinatrasc.png |
| musr | taur-lab | logos/taur-lab.png |
| crosspoint-bench | casia | logos/casia.png |
| wildsongbench | map | logos/map.png |
| agentforgetbench | qclyu | logos/qclyu.jpg |

## 2026-12-28 全站 839 张卡片发布候选

- 本地 codex/release-ready-839 从审核分支 bcfff511 建立，纳入原工作区的审核修订、脚本、说明与测试，以及 fcdb56a9 的收录内容。远端 main 核对为 392f449a。未改 main 或两个来源分支。收录明细见 AIHOT_1227_INTAKE.md。aa-capability-indexes、proactivevideoqa、terminal-bench-science-0-1 保留两侧的审读内容，统一日期和首发规模说明。
- 下列卡片路径以 content/benchmarks/<id>/benchmark.json 为准。arc-agi-3 改为同关动作越少效率分越高，单关最高 115%。terminal-bench-4-1 修正 CPU 集标识。embodiedlab 分列论文 v1 与 v2，aa-video-editing 明确 145 和 102 段的版本。oolong 增补 Pairs 的 F1 来源。
- agents-last-exam、automationbench、benchcad、deeprsi、human-eval、libero、officeqa-pro-v2、osworld、real5-omnidocbench、roboflow-vision-evals、senior-swe-bench 的案例来源及 jev-decision-index 的数据依据补入字段引用。mdpbench 同步替换主档、samples.json 和审核记录中失效的版本，改用 b17f0614。读取 2,720 条标注并复验同页两图、26 个版面块与几何坐标。
- 3dsrbench、mmmu、mmmu-pro、aloha、vima-bench、robovqa 同步调整主档与 samples.json。移出下列转载范围未确认的本地文件，改用原始出处和视频链接。两套 MMMU 的七道题保留中文讲解及答案编号，原始图表和完整选项转至原站。原工作树保留源文件。
  - content/benchmarks/3dsrbench/assets/images/3dsrbench-hssd-viewpoints.webp
  - content/benchmarks/mmmu/assets/images/mmmu-dev-accounting-1.png
  - content/benchmarks/mmmu/assets/images/mmmu-dev-accounting-2.png
  - content/benchmarks/mmmu/assets/images/mmmu-dev-accounting-3.png
  - content/benchmarks/mmmu-pro/assets/images/mmmu-pro-test-history-1.png
  - content/benchmarks/mmmu-pro/assets/images/mmmu-pro-validation-architecture-and-engineering-17.png
  - content/benchmarks/mmmu-pro/assets/images/mmmu-pro-validation-sociology-29.png
  - content/benchmarks/mmmu-pro/assets/images/mmmu-pro-validation-physics-7.png
  - content/benchmarks/aloha/assets/videos/aloha-mobile-cabinets.mp4
  - content/benchmarks/vima-bench/assets/videos/vima-bench-visual-manipulation.mp4
  - content/benchmarks/vima-bench/assets/videos/vima-bench-rotate.mp4
  - content/benchmarks/robovqa/assets/videos/robovqa-demo-c2e3b99b.mp4
- 新增卡片修正如下。
  - include 纠正摘要里「既懂不懂」的病句。
  - hoivg-bench 修复「交互动作用例」的叠词，让副标题和正文里的视频任务一致。
  - vqa-rad 明确「是」是闭合问题的参考答案，原文读起来像句子被截断。
  - oolong 分清两个比较类别，消除「类比」连读的歧义。
  - smt-comp 把案例中的对象数、位置数和互斥条件拆开写清楚。
  - matharena-apex-2025 把案例整理成完整的题意概述，去掉单独成句的定位片段和含糊的「原题其余条件」。
  - putnam-2026 明确是同一个集合里的两个元素，避免被读成两个集合。
  - dual-arm-sim 明确「两次」属于原报告试次，补清误判原因与更正次序。
  - programbench-pro 补出因连写而不清晰的两个操作。
  - halueval 修复副标题语序。
  - validation-bench-greptile 修复「审查流关闭」连读造成的歧义。
  - gdpval-real 修复「有能力证据」的生硬表达，明确指数用真机测试估算任务所需技能的覆盖。
  - rapidata-image-to-3d 补清副标题的比较对象。
  - mmspec 避免把同一输入误解成只用于计时。
  - vision2web 官方 Level 1 只报告视觉分，原描述容易被读成所有三档均有功能分。
  - orbia 官方榜单以综合分降序排名，原结构把主要榜单指标标成了混合方向。
  - mmsu 作者公开评分器先提取选项字母，并将部分格式无法解析的记录排除在分母外。直接比对模型输出文字不能复现其结果。
  - vision2web 固定 HF 数据卡的 YAML 与公开 API 标 Apache-2.0，卡内正文及官方仓库均写 CC BY-NC-SA 4.0、仅限学术研究。保留受限状态和双方声明，公开数据入口指向已核实的固定数据。
  - wikitext-103 同一固定数据卡中，头部列 CC BY-SA 3.0 与 GFDL，正文列 CC BY-SA 4.0。保留授权未知，公开入口由论文切到固定 test 数据。
  - hot3d 当前公示的样例图和 Clips 有公开浏览入口，完整 HOT3D 数据下载需通过 Meta 官方访问流程，提交邮箱并核对各材料条款。
  - orbia 官方数据集设置为自动门控，数据按钮应直达登录并接受条款的固定发布页。项目页样例保持原入口。
  - physics-iq-verified 官方实拍参考是自动门控数据。同题公开 Atom 1 输出是另一发布方的生成结果，明确区分两个入口。
  - switchlingua 发布 API 与实际音频页都表明自动门控，数据按钮由论文改为作者固定音频发布，公开论文示例保持原入口。
  - sol-execbench 固定数据包采用 NVIDIA 专用评测许可，Apache-2.0 仅说明官方代码仓许可。已有公开数据入口改为固定文件，并标明数据仅限许可中约定的内部评测、允许公开评测结果。
  - medxpertqa 作者 HF 发行可匿名访问，元数据标 MIT。正式论文附录 A 另明确要求仅用于评测，并请勿在线分享样例或用于训练。保留公开访问，明确限制传播，不把元数据当作转载授权。
- content/reviews/<id>.json 重新绑定变更后的字段、证据与指纹，旧记录未补齐的字段保留待核。content/verification-baseline.json 仍为 469 张，不扩大历史例外。发布校验不代表所有事实均已独立证实或取得所有素材的许可。
- tests/stock-pilot-facts.test.ts 新增评分、子集标识和外链回归。tests/browser/layout.test.ts 用 RLBench 与 Meta-World 验证混合媒体，另测 VIMA 单图间距和记录与许可中的演示入口。未改前端组件与部署配置。
- 内容校验 839 张、1,232 条案例、22 份报告。442 项 Node 测试、38 项布局测试、11 项 Python 测试通过。构建验证 913 页和 404。Chrome 检查 839 张详情的标题、脚本和页面宽度，MDPBench 最后更换链接后另行复测。手机抽查 16 张。临时检查与发布包保存在本工作树 .scratch/，未推送、合并、上线。

## 2026-12-28 AIHOT 12 月 27 日收录

- 基于 main 的 392f449a，在独立工作树处理附件的 135 项新增、32 项更新和文末的 Six Easy Tasks。[逐项清单](AIHOT_1227_INTAKE.md) 列出编号、对应卡片路径、修改内容和出处，便于追溯。原 702 张增至 839 张。
- 在 content/benchmarks/<id>/benchmark.json 新建 137 张，补充或调整 34 张旧卡。31 项更新沿用原 ID。第 162 项新增 aa-intelligence-index-v5-1-1，旧版 aa-intelligence-index-v5-1 保留带版本名称，通用名称指向新版。联动 terminal-bench-4-1、terminal-bench-science-0-1 和 frontierphysics 的执行与验收说明，其中科学终端评测本身也在更新清单。BenchCAD、ViDoRe、Agents’ Last Exam、DeepRSI 的新旧口径在原卡分开说明。RSIBench (AgentExams) 单独收录，避免与 RSI Bench 混为一项。
- 在 arc-easy/samples.json 保留测试题 Mercury_417466 原始字段、中文题解和选项，在 content/assets/licenses/arc-easy-sample.txt 记录出处、署名、翻译及同许可共享。SciQ 只概括问题并指向原始文件。其他补充或更正的 samples.json 位于 atlas-finance-aa、factory-enterprise-intelligence-index、human-eval、osworld、real5-omnidocbench、remote-labor-index、roboflow-vision-evals、seed-tts-eval 和 senior-swe-bench。未镜像未确认再发布许可的音视频或整套题库。
- pipecat-stt-benchmark/evaluations/pipecat-202611.json 改用固定版本榜单，并将运行条件按行区分。24 行对应 11 月归档，另 3 行指向 PR 73、75、76。27 个服务的 189 个数值和参评对象均与修改前一致，未虚构测量日期。
- content/reviews/<id>.json 新增 137 份，刷新 11 份。复用附件逐项资料、分组复核及未改变的既有结论，按字段关联证据并更新指纹。23 张基线旧卡保持原核验机制。未改验证器、基线、前端组件或部署配置。核验覆盖公开描述和材料边界，不代表独立复跑成绩或统一取得素材许可。
- tests/catalog-properties.test.ts 和 tests/search.test.ts 覆盖通用名、新旧版本和分享链接定位。tests/evaluation-scores.test.ts 检查三条单独披露的服务不会继承归档条件。
- 本地验收通过内容校验和 433 项测试。构建检查 839 张卡片、1,232 个案例、22 份报告及 913 个静态页面。Chrome 检查 171 个受影响页面的名称、脚本异常及横向溢出，并在 390 像素宽度抽查 6 张。未合并、未部署。

## 2026-12-28 两个工作树的 611 张卡片深审

- 历史分支 474 张加独立收录分支 fcdb56a9 新增 137 张，按字段分成六组。旧证据复验后沿用 1,445 项，另核 2,832 项，通过 478 项。授权单列，未以来源可访问代替转载许可。未解决项包括 2,351 项证据不足、ARC-AGI-3 一处概述冲突及两处上游许可分歧。未改卡片正文、案例资源、前端、模型分数或新增分支。
- content/reviews/ 下 113 份 JSON 补入历史通过 140 项及 ARC-AGI-3 未决原因。具体文件以以下 ID 加 .json 定位。
4dcodebench、aa-analyst-agent、aa-lcr、aa-multilingual-index、agentehr-bench、aime-2026、apex-agents、arc-agi-3、arena-creative-writing、autoresearchexam、bankertoolbench、behavior-1k、bright、chartqa、claw-eval、clotho-aqa、compmat-bench、crossmodal-3600、culturalriddles、cv-bench、dense200、docci、dpg-bench、egoplan-bench2、embspatial-bench、enterpriseops-gym-aa、eva-bench、ewmbench、extractbench、finance-agent-v2-1、finbenchmark、fleurs、floras-50、frontierscience、frontierscience-research、gdp-pdf、genebench-pro、geneval、global-mmlu、global-mmlu-lite、graphwalks、handbook-md、hotpotqa、legalbench、libero-plus、livebench、liveclawbench、livekit-eot-bench、longmemeval、maniskill2、matbench-discovery、mathvision、memoryarena、meta-world、metr-time-horizon、mindcube、mls-bench、mmau、mmlu-prox、mmsi-bench、multi-if、mysterymechanism、nl2repo-bench、objectnav、ocrbench-v2、officeqa-pro-v2、online-mind2web、opendecisions、openeqa、pinchbench、pmpp-hard、pope、prbench-finance、prbench-legal、proactivevideoqa、pusht、r2r-vlnce、razavi-bench、rlbench、robocasa、rtaste、rxr、scanqa、scicode、scienceagentbench-verified、sealqa、simplebench、simpler、singlecellbench、spatialbench-verified、speed-bench、spreadsheetbench-v2-verified、sqa3d、sugarcrepe、swe-clar、swe-marathon、swe-marathon-v1-2、tau-voice、taxcalcbench、terminal-bench-4、terminal-bench-science-0-1、textvqa、tonebench、truematch、video-mme-v2、viewspatial-bench、vima-bench、voice-arena-dictation-bench、vstar-bench、warc-bench、webarena-verified、winogrande、wmt24pp
- content/verification-baseline.json 移出 aime-2026、crossmodal-3600、docci、sealqa、viewspatial-bench。tests/content.test.ts 同步豁免名单数量 469、已核历史卡数 128 及精确指纹，未放宽校验。
- 本地 docs/schema-phase-0/full-review/deep-611/ 生成 index.html、report.md、cards.csv、fields.csv、raw-match.json、changes.json 及同名 ZIP，保留历史快照。临时脚本、源文件、各组记录和测试日志在 .scratch/deep611/。
- 两工作树分别通过 702 与 839 张内容校验。历史分支构建核对 776 页及 404，最后补证后重验内容及 440 项测试。对照前后主档指纹、样例和资产哈希无变化。看板 390 和 1440 像素宽交互、压缩包回读通过。未合并、推送、上线。

## 2026-12-28 续查 702 张历史卡片中的十张

- content/benchmarks/tau-bench/benchmark.json 更正数据划分、展示、复用边界和研究说明，明确三条零售开发任务和一条航空测试任务。对应 samples.json 的四条记录关联新增的 content/assets/licenses/tau-bench-mit.txt，取自 59a200c6 固定版本。静态解析四个任务数组并核对展示字段，未执行上游代码。
- content/benchmarks/cruxeval/benchmark.json 更正展示范围为两条，samples.json 给第二条补上已有许可文件。逐字段核对固定 JSONL 前两行和许可文本。content/benchmarks/clinc150/benchmark.json 补登记原始数据文件为案例依据。未替换案例原文、成绩或前端。
- content/reviews/ 下 tau-bench、cruxeval、clinc150、big-finance-benchmark、code-migration、tubelab、dataanalyticsbench、truthfulqa、vbench、aa-personalitybench 的 JSON 补 10 项事实与 2 项授权依据。AA 模型映射取自历史官方页面快照，当前页只复核回答及裁判信息。content/verification-baseline.json 移出以上十张，tests/content.test.ts 同步历史名单数量与指纹，剩余 474 张。无校验规则放宽。
- docs/schema-phase-0/full-review/audit-702-followup/ 本地生成 index.html、report.md、cards.csv、fields.csv、changes.json 与同名 ZIP。保留上轮报告，当前 228 张七项全通过，1,873 项待补证。临时资料和核验脚本在 .scratch/next702。
- 702 张、1,226 个案例校验通过，440 项测试通过。构建核对 776 页及 404，最后补 AA 历史模型名依据及移出豁免后复跑校验与测试。看板 390 和 1440 像素宽交互通过。未合并、未推送、未部署。

## 2026-12-28 全站 702 张卡片分项复核

在本地分支 codex/facts-91-cross-review 的既有工作区上处理。事实按定义、任务、规模、获取、案例、评分分别核实。复用范围独立审核。沿用原来通过的 2,847 项，六组覆盖其余 2,067 项，结合固定文件解析、原始资料与历史观察补查。只采纳有具体依据的结论。新增通过 182 项，1,885 项仍待补证。没有将缺证据认定为卡片错误。

- `content/reviews/<id>.json` 共 139 份。逐文件变更字段列在 [核验说明](docs/schema-phase-0/full-review/audit-702/report.md) 末尾，逐项原因和依据见 [字段明细](docs/schema-phase-0/full-review/audit-702/fields.csv)。新增定义 15、任务 16、规模 29、获取 24、案例 47、评分 8、复用 43。仅更新核验状态、来源定位、实际观察、证据链接和必要的完成日期，保持卡片原主张与内容指纹不变。保留旧记录中未完成项的证据，补查观察放在报告中。原卡授权标签不变。
- `content/verification-baseline.json` 只移出 aa-agentperf 和 aa-briefcase。`tests/content.test.ts` 同步更新历史完成数 113、剩余 484 及名单摘要，不变更判定门槛。全站七项通过 218 张，单算事实 233 张，复用说明已核 318 张。
- 本地报告 `docs/schema-phase-0/full-review/audit-702/` 的 index.html 提供筛选与展开，cards.csv 对照 702 张，fields.csv 对照 4,914 项，changes.json 索引本轮增量，report.md 说明证据边界、τ-bench 和 CRUXEval 本地数量不一致及后续方向。同级 audit-702.zip 打包五个文件与 139 份增量记录。报告在既有忽略目录中，不参与网站发布。`.scratch/all702/` 保存临时脚本、比对结果和验证日志。
- 重跑全站核验、数据校验、440 项测试与构建。702 张卡、1,226 条样例、22 份报告通过校验，构建检查 702 条重建记录、776 页及 404。对照处理前后指纹、样例计数和 234 次媒体引用的文件摘要，无内容变化。离线报告通过 390 与 1440 像素宽度的筛选、翻页和展开验收，导出无重复且 144 份归档文件完整。
- 没有修改卡片正文、案例、模型分数、授权标签、前端或发布逻辑。没有实施全站像素回归、逐项重新联网或模型实跑，没有合并、推送或上线。

## 2026-12-27 486 张待核历史卡片分项盘点与后续方案

本轮只分析现有记录并输出离线资料。将定义、任务、规模、获取、案例、评分六项与 reusePolicy 分开统计，避免把缺授权当成事实错误。本轮没有签发核验结论，没有改动卡片、审核记录、历史名单、校验器或前端，未合并、推送或上线。

- `docs/schema-phase-0/full-review/split-486/plan.md` 记录口径、原因、素材优先级、分批计划和验收。10 张仅余授权，417 张两线都有缺口，59 张只有非授权项待核。1,640 个非授权字段、427 个复用字段均为证据不足。
- 同目录 `cards.csv` 按 ID 列出 486 张卡的事实组、授权标签、案例数量和优先标记。`tasks.csv` 提供 2,067 条唯一的卡片与字段组合、原始原因、旧观察、证据和主档链接。首批建议选 29 张仅剩一项非授权缺口的卡，以及 24 张授权已核、剩两项事实的卡，共 77 条事实任务。
- 同目录 `index.html` 支持本地筛选和展开当前主张，标出旧观察混用授权词汇的记录，避免自动迁移结论。同级 `split-486.zip` 包含以上四份文件，便于离线查看。资料位于既有本地报告目录，未加入发布内容。
- 本地核对使用 `.scratch/split486/` 中的临时采集、统计、页面模板和验收脚本，不参与项目构建。重算 review-status 与 finish-21 快照完全一致。486 条记录均通过 checkPendingReview 一致性检查；逐项验证导出集合、字段数量、缺口原因和归档完整性。Chrome 在 390 和 1440 宽度验证筛选、翻页、展开与溢出。未重新访问外部原文或判断授权有效性，未执行生产构建。

## 2026-12-27 补查 21 张各差一项的历史卡片

以 resolve-18/latest 历史记录为起点，复用原先通过的 126 项。六组补查和本地复核仅针对剩余 21 项，核实来源正文、站内原始字段与组合案例取值。11 张完成，10 张复用范围仍待确认。原有 597 张现有 111 张整卡完成，2,112 项通过、2,067 项证据不足，登记的分歧为零。全站 216 张整卡通过、486 张待核、零缺档。

每行都更新了 `content/reviews/<id>.json` 的单项主张、证据定位、结论及相应指纹。完成记录的 reviewedAt 按现有规则绑定主档 verifiedAt，待核记录留空，实际补查日为本节日期。其余文件在 `content/benchmarks/<id>/`。未改模型、成绩、样例原始字段、素材或前端。

| ID | 另改文件 | 原因和影响 | 核验 |
| --- | --- | --- | --- |
| 3dsrbench | benchmark.json、samples.json | 区分问答标注和 HSSD 配图，收窄图注。配图适用条款待核。 | 待补证 |
| aa-tts-controlled-voice | benchmark.json | 盲选随机的是音频展示顺序，删除随机抽题的推断。 | 通过 |
| aime-2025 | benchmark.json | 限定厂商工具及采样设置，未推断各自试卷覆盖范围。 | 通过 |
| arena-document | 无 | 核实文档榜单拟合、普通版和风格校正版，保留原文。 | 通过 |
| arena-text-to-image | benchmark.json | 区分相对评分与可能的名次范围，补榜单来源。 | 通过 |
| artificial-analysis-coding-agent-index-v2-1 | 无 | 核实跨卡展示 Terminal-Bench 4.1 的首题，保留原文。 | 通过 |
| browsecomp | benchmark.json | 区分外部模型的浏览能力和评测器的输入、输出。 | 通过 |
| cmmlu | benchmark.json | 移除“只有本地人”这一绝对判断，补题型和学科依据。 | 通过 |
| draco | 无 | 核实真实用户请求的加工过程及四维评分，保留原文。 | 通过 |
| fmr-bench | benchmark.json | 仅写发布稿和模型卡披露的真实任务与报告范围，删除交付代码的推断。 | 通过 |
| libero-pro2 | benchmark.json | 增补官方适配器接口，区分评测输入和训练记录。 | 通过 |
| livecodebench-pro | benchmark.json | 说明三题保留完整示例输入输出数值，补条款来源。未确认数值复用范围。 | 待补证 |
| medscribe | benchmark.json | 说明本地保留的医生发言与中文转述，区分数据生成方法和单例类型。 | 待补证 |
| mmmu | benchmark.json | 补教材出处。前两表可对照 OpenStax，第三表上游及前两表使用条件未核清。 | 待补证 |
| mmmu-pro | benchmark.json | 明确固定分片数据与四张题图的授权区别，不将教材线索当授权证明。 | 待补证 |
| mrcr-v2 | benchmark.json、samples.json | 把目录许可与外部 CSV 分列，修正四条样例许可文案。 | 待补证 |
| odysseys | benchmark.json、samples.json | 补固定仓库许可，注明题面及验收条件适用性待确认，复用状态改为未知。 | 待补证 |
| simpleqa | benchmark.json | 复用两份 CSV 复算记录，补上已登记的 Verified 数据来源，规模数字不变。 | 通过 |
| swe-bench-multilingual | benchmark.json | 区分项目代码许可和四条 Druid 完整问题、一条 Three.js 首句，复用状态改为未知。 | 待补证 |
| swe-bench-multimodal | benchmark.json | 区分案例短引和动图外链，固定数据及原问题片段授权待核，复用状态改为未知。 | 待补证 |
| tau2-bench | benchmark.json、samples.json | 核对三类任务的五条记录，区分仓库、论文和数据声明，复用状态改为未知。 | 待补证 |

- `content/verification-baseline.json` 只移除上述 11 张。同步收紧 `tests/content.test.ts` 的数量和 SHA-256，保留原校验规则。
- 3DSRBench、MMMU、MMMU-Pro、MRCR v2 在保留原始素材的情况下，试设 unknown 均被既有原始案例校验拒绝。保留原主档 permitted 与素材，补明未确认的边界，四张仍在待核名单中。前端仍可能显示“可按许可使用”，本轮不能据此放行。其余四张改为 unknown 的卡片在比较页和详情页按未知显示，依赖许可的提交入口随之受限。另两张维持 restricted。
- 新增 `docs/schema-phase-0/full-review/finish-21/` 内的 index.html、review.json、screens/<id>-{1440,390}.png 及 latest/{index.html,queue.json,stats.json,status-all.json}。同级 finish-21.zip 包含上述文件和 21 份核验记录。保留旧报告供比对。
- npm run validate 通过 702 张卡、1,226 条样例与 22 份报告。npm test 440 项通过。npm run build 含类型检查、702 条重建记录、776 个静态页面与 404 校验。初次检查时构建替换资源，两个页面未通过。构建结束后完整重跑 42 次页面检查，标题、简介、目标正文、横向溢出及页面脚本异常均通过。对照页在两种宽度验证筛选、搜索、展开和本地链接，验证压缩包完整性。未做全站像素回归，未运行模型，未合并、推送或上线。

## 2026-12-27 复核 18 张历史卡的 21 项分歧

基于本地 codex/facts-91-cross-review 的已有未提交改动，先保存 18 张卡、原始案例和审读记录快照，再由主线程和 6 个 GPT-6.2 Sol Medium 分组比对论文、固定发布文件、源码和本地样例。原 21 项分别纠正文案、归属、引用或并列不同统计来源。确认的是新表述的依据，部分外部资料之间的差异及独立授权范围仍未解决。

表中内容文件都位于 content/benchmarks/<id>/。每行另有 content/reviews/<id>.json，按受影响的字段更新主张、来源定位、观察结果、核验状态及整卡指纹。已通过记录绑定原主档核验日期，本次复核日期见本节。未改动样例的 ID 与 raw、成绩和模型记录。

| ID | 变更文件 | 原因、处理和影响 | 整卡状态 |
| --- | --- | --- | --- |
| aa-3d | benchmark.json、samples.json | 举重场景改用首发页同题的两条作品直链，模型名与首发记录一致。 | 通过 |
| gaia | benchmark.json、samples.json | 创题示例来自论文附录 D 表 1，去掉 MIT 验证集样本误标。示例再发布许可仍未知。 | 通过 |
| gpqa-diamond | benchmark.json | 补上专家校验的例外。第二位专家答错并能说明失误或理解作者解释时，题目仍可能入选。 | 通过 |
| math-500 | samples.json | 第三题的中文难度由 Level 1 改为 Level 3，题目与答案原样保留。 | 通过 |
| mcp-atlas | benchmark.json | 论文完整基准为每题 6–37 个工具，固定公开集实测为 7–37 个。 | 通过 |
| swe-bench | benchmark.json、samples.json | 四条 Astropy 案例均保留完整问题陈述字段。分别说明工具、源码和问题文字的权利范围。 | 通过 |
| swe-bench-verified | benchmark.json、samples.json | 四条固定测试记录的问题陈述字段均完整保留。第三方问题文本的许可仍未确认。 | 通过 |
| terminal-bench-2 | benchmark.json | 2.0 的 89 个任务目录位于仓库根下，2.1 才位于 tasks/。去掉缺少依据的训练集说法。 | 通过 |
| datacenterbench-tier-1 | benchmark.json、samples.json | 补充旋钮任务里的购买链接与手册短引。插接任务是将手机充电器插入插线板，按最终贴合程度判分。 | 通过 |
| paperbench | benchmark.json | 作答者从论文和补充材料出发，作答时看不到评分细则。执行与评分发生在提交之后。 | 通过 |
| swe-bench-pro | benchmark.json、samples.json | 按样例清单更正为四个仓库、三种语言，分别列出四个基线提交及实际收录的完整字段。 | 通过 |
| tau2-bench | benchmark.json、samples.json | 电信 3 条、零售与航空各 1 条，共 5 条。区分字段节选与完整记录。 | 待核 reusePolicy |
| erqa | benchmark.json | 脚本删除所有英文句点，因而 .A 与 A. 都能匹配 A。仅改说明。 | 通过 |
| bi-dexhands | benchmark.json、samples.json | 论文正文写 40 维，表 19 的索引为 0–51。固定实现的单智能体为 52 维，双智能体各 26 维。 | 待核 reusePolicy、metric |
| dense200 | benchmark.json | 论文写 109 类。固定检测标注实数为 108 类、200 张图和 18,245 个框，分别引用。 | 待核 dataAccess、reusePolicy、sampleAccess、metric |
| libero-pro2 | benchmark.json | README 为 1,646，论文为 1,648。另列公开目录、基线和训练演示的实际计数。 | 待核 taskContract |
| linuxarena | benchmark.json | 同一版 v2 的网页摘要列 1,671 / 184，PDF 与官网列 1,667 / 185。按来源分别标示主、副任务。 | 待核 sampleAccess、metric |
| roboeval | benchmark.json | 首页与固定版 README 均列 30 种变体，任务文档写 28，其表格加总为 32 且有重名。并列出处。 | 待核 officialDefinition、taskContract、dataAccess、reusePolicy、sampleAccess |

- 新增通过 21 项原有分歧和 11 项补证，另外更新两项已通过的主张及 RoboEval 的许可缺口说明。RoboEval 挑战规则与仓库许可文字的适用范围仍需确认。首页演示视频没有独立转载证据，保留原卡与样例，未批准该复用项。未放宽发布校验。
- content/verification-baseline.json 删除 12 个七项均通过的 ID。tests/content.test.ts 同步将剩余数量和固定 SHA-256 收紧为 497 项。原 597 张已有 100 张完成，2,101 项通过，2,078 项仍缺证。全站 205 张通过，497 张待核，全部已有记录。
- 新增 tests/legacy-review-corrections.test.ts，交叉检查 MATH-500 同题难度、τ²-bench 的三个领域与案例数量、SWE-bench Pro 仓库和语言数、PaperBench 的输入条件、LinuxArena 同一版本摘要与 PDF 的分列来源。
- 本地 .scratch/resolve18/ 保存修改前快照、分组核实、复算、记录整合及浏览器验收脚本与日志。docs/schema-phase-0/full-review/resolve-18/ 保存交互式逐项对照、results.json、screens.json、screens/ 下 36 张截图和 latest/ 下的 597 张更新清单、全站状态及缺口。原 reuse-597 报告保留为历史快照。resolve-18.zip 包含本轮报告和 18 份核验记录，61 个文件通过 CRC 检查。
- 验收通过。npm run validate 覆盖 702 张卡、1,226 条样例和 22 份报告。npm test 通过 440 项。npm run build 通过类型检查、702 张内容还原、776 个静态页面及 404 校验。18 张卡分别在 1440 和 390 像素宽度核对标题、摘要、指定修正文字、页面宽度及脚本错误，36 次通过。首轮误将 SWE-bench Verified 的主档摘要用作页面预期，已按既有专用简介优先级纠正验收脚本，未改前端。对照页搜索、状态切换、展开和跳转已在两种宽度验证。未做全站像素差分或模型复跑。
- MATH-500 的 OpenAI 及镜像固定文件 SHA-256 相同，前三条全部保留字段匹配。ERQA 固定 TFRecord 第 0、4 条的题型、问题、选项标签、视觉索引和 JPEG 字节与本站一致。未提交、推送、合并或上线。

## 2026-12-27 复用历史证据，建立 597 张卡的逐项记录

本轮以本地 bcfff511 及此前工作区为起点。旧报告按五组或更小的事实审读，不能直接覆盖当前七组主张。对照了 12 月 11 日四批记录（30、50、70、428 张，共 1,796 项），以及本批 597 份初审、189 份二读和后续交叉检查。78 张卡的主张在初审后有过变化。先按 ID、原始版本、主张、来源位置和可读证据匹配，使用旧材料与固定文件补查缺口。分组补查由 6 个 GPT-6.2 Sol Medium 执行，部分接近完成的记录跨组复查。未对所有字段进行两次独立联网核查。

| 修改文件 | 原因及影响 |
| --- | --- |
| content/reviews/ 下 597 个原豁免 ID 对应的 JSON | 每张保留完整七组主张、已定位的证据、观察结果、状态与原因。对应 ID 清单见下方 stats.json 的 full 与 pending。共 4,179 项，549 项直接复用旧记录，1,520 项专项复核确认，2,089 项证据不足，21 项存在分歧。后两类都没有签为通过。 |
| content/verification-baseline.json | 88 张完成全部项目并移出豁免，509 张保留待核记录。其余 105 份原正式记录本轮未变。全库共 193 张整卡匹配，509 张待核，无缺记录。 |
| scripts/new-card-review.ts、scripts/review-status.ts | 只读命令逐字段返回 outstanding。待核记录核验日留空，未决项允许缺少证据链接并必须写原因。已通过项仍校验登记来源、内容、规模数字。发布沿用原严格条件，不接受待核记录。 |
| tests/content.test.ts、tests/review-status.test.ts | 将原豁免名单的数量和 SHA-256 固定为删除 88 项后的严格子集。新增待核记录及整批核验测试，覆盖缺证、错引、未决记录被正式校验拒绝和七项原始内容一致性。 |
| README.md、README_ZH.md、本地 docs/CONTENT_MAINTENANCE.md | 说明复用、补证、争议、退出豁免和只读命令的边界。 |
| 本地 docs/schema-phase-0/full-review/reuse-597/ | index.html 支持逐卡浏览、按状态与字段筛选、查看原文及旧核查线索。summary.md 说明结论与 18 张卡的 21 项分歧。queue.json、stats.json、status-all.json 分别保存逐卡缺口、本批分组和全站状态。同级 reuse-597.zip 包含以上资料及 597 份新增记录。 |
| 本地 .scratch/reuse597/ | 留存原卡指纹、历史资料索引、取证缓存、工作组材料、补查与校验程序、试算记录和构建日志。仅供核查，不随网站发布。 |

本次补查访问了 839 个公开说明或许可入口，其中 807 份取得可分析正文。只把可用内容作为进一步判断的材料。已核验的数字来自既有明确核对结果或独立文件、原文统计。未决项中的旧观察和关键词提示仅供追查。待核卡里 27 张只缺一项，36 张还没有一个字段达到整项确认要求。没有把这些缺口计为卡片错误。

首次验收时统一改核验日期使 5 项历史日期断言失败，另外 1 项规模异常诊断顺序回归。已恢复原卡日期和数字诊断顺序。初次构建期间恢复来源日期，触发 MMMLU 还原对比失败，随后在固定输入上重新验收。本次核对日期为 2026-12-27，完成记录的 reviewedAt 沿用对应卡片 verifiedAt，未完成记录保持空值。全部 597 个内容指纹与本轮开始时相等。卡片正文、样例、日期、模型成绩、前端和部署配置均无本轮净改动。没有提交、推送、合并或上线。

最终验收通过。npm run validate 覆盖 702 张卡、1,226 条样例与 22 份报告。npm test 的 437 项均通过，无跳过。npm run build 通过类型检查、702 张内容还原、776 个静态页面和 404 校验。对照页在 1440 与 390 像素宽度验证检索、状态和字段组合筛选、翻页、展开原文及页面宽度。压缩包 602 项读取及 CRC 校验通过。

## 2026-12-27 复判后修正四张卡并提供只读核验清单

本轮以本地 bcfff511 及工作区已有改动为起点。对照具体来源，只修改以下四张。其余五项争议或编辑建议保留原文。没有调整模型成绩、分类、前端展示逻辑、部署设置和历史豁免名单。

| 文件 | 原因与修改 | 影响 |
| --- | --- | --- |
| content/benchmarks/molmospaces/benchmark.json | 论文表 2 的 MSProc 三个子集为 10k、1k、1k，修正总数为 12,000。按 PickTask 源码补齐仅接触机器人和抬升高度等于阈值的条件 | 区分场景集合，避免误判边界成功 |
| content/benchmarks/webtailbench-2/benchmark.json | 补录固定版本的 Fara 复现说明。明确过程评分达到 0.8 即通过，单列结果判定 | 仅限定该配置的过程通过率 |
| content/benchmarks/datacenterbench-tier-1/benchmark.json | 补录 keypad 任务规则，同步摘要、任务输出与评分说明 | 数字键盘按显示器日志判分，模型裁判复核，保留十题和三次试验的汇总口径 |
| content/benchmarks/modal-bench/benchmark.json 和 samples.json | 对照固定提交 6381059 的 modal-001 清单，区分微调通过比例、四项对数衰减和耗时线性衰减。同步评分图标题和注释 | 保留原始样例和六项权重 |
| content/reviews/modal-bench.json | 重新核对评分函数和样例说明，更新 metric 主张、核验位置、结论、日期和整卡指纹 | 其他六组结论与证据保持原样。另三张仍为历史卡，未代签全卡记录 |

四张的 verifiedAt 更新为核验日，已有 updatedAt 的三张同步更新。

- scripts/new-card-review.ts 共用发布视角的主档与样例读取，逐项对比七组主张，单列核验日期，并还原已知字段后检查整卡指纹以提示其他差异。保留原 checkReview 发布要求。
- scripts/review-status.ts 和 scripts/content-cli.ts 增加 npm run content -- review-status [id]，按记录匹配、历史豁免、非豁免缺记录和需复查分组。命令只读，无联网、自动核准或回写操作。
- tests/review-status.test.ts 新增两个回归用例，覆盖多字段变化、日期、排序、样例、豁免、缺记录、损坏记录、单卡读取与发布拦截。
- README.md 说明命令与局限。本地 docs/CONTENT_MAINTENANCE.md 修正目录示例并记录复核方法。docs/schema-phase-0/full-review/ 下的 review-status.md 汇总修订、出处、截图和 67 张卡上 108 条单链接主张，review-status.json 列出所有 ID，review4-pages/ 保存八张评分区截图。.scratch/review-next/ 存放临时核验脚本、测试日志和前后清单。上述本地资料未纳入发布包。
- 更新记录前 104 份一致，1 份正确标记评分、日期与其他差异。更新后 105 份共 735 项匹配，597 张历史豁免，非豁免缺记录 0 张，待处理记录 0 份。这是本地记录一致性检查，未对全部主张重新联网，也未重跑模型。
- npm run validate 校验 702 张公开卡、1,226 个样例、22 份报告。npm test 通过 435 项。npm run build 通过类型检查、702 张数据重建、776 个静态页面和 404 验证。检查四张构建详情与样例，在 1440 和 390 像素视口验收标题、摘要、评分关键语句、页面宽度和脚本错误，8 次通过。未做全站像素差分。未提交、合并、推送或上线。

## 2026-12-27 对 611 张审核中 9 条需修正结论的复判

- 针对上轮结论的可信度，对照 9 张卡片原文、历史提交、此前全站审读、两路核查记录和可定位的一手资料。9 份卡片自 97888968 未变。原先的两路通常检查不同主张，不能将两份审读记录视为同一事实的双重确认。
- 本地新增 docs/schema-phase-0/full-review/recheck-9.md，逐项记录卡片说法、对照出处、计数、反例和影响。4 张优先核正数据或评分规则，3 张限定表述，1 张样例重复。LinuxArena 的 arXiv 同版摘要页和 PDF 存在差异，撤回上轮直接判错。旧报告保留历史记录，9 张的判断以补充复判为准。
- 临时复算脚本 .scratch/audit611/recheck9.py 和 .scratch/audit611/recheck9/ 保存来源摘要、文件指纹和复算结果。重新统计 DISPLIB 三个实例和 FinSearchComp 固定文件。仅更新本地审核说明及根目录 UPDATE_LOG.md，未修改卡片、上轮报告、前端或部署，未提交、合并、发布。

## 2026-12-27 修订 15 张评测卡、交叉查证 5 张并审核其余 611 张

本轮以本地 bcfff511 为基线。只修改以下 15 个目录的 benchmark.json 和表中列出的 3 个 samples.json。路径前缀为 content/benchmarks/。未改动样例的 ID、原始内容、出处、卡片分类、指标方向、前端组件、测试、构建和部署配置。

| 目录 | 修改原因及内容 | 对读者的影响 |
|---|---|---|
| refspatial-bench | 修正版本、数据简介、规模和扩展集说明。按题干和对应图像、掩码去重，Unseen 重列定位 21 题、放置 56 题 | 分清 277 条分组记录与 200 道独立题 |
| aishell-4 | 恢复会议语料的多任务定位，补全 Qwen-Audio-3.1-Jev-Tiny 型号与输入、输出及指标条件 | 将 160 毫秒的 VAD 步长限定到对应评测 |
| ewmbench | 修正首屏、任务与评分边界，区分无效真值与预测，HSD 对距离取倒数再归一化。samples.json 同步改解读 | 避免将局部缺失解释为整段视频零分 |
| frontierml-synthetic-sciences | 区分私有题面和匿名单题分数、15 题与 25 题榜单。无可靠首发快照，改用核验日的官方报告，samples.json 同步对照三项任务页说明 | 避免跨题集、跨快照比较 |
| shift-crash | 分开介绍模型可预测的物理量和对照试验报告的位移、折角误差 | 不再将对比范围解释为模型输出限制 |
| aa-video-t2v、aa-video-i2v | 分别对照 v2.1 的生成与投票章节。1080p 不可用时向下选最高档，移除未取得同版证据的帧率、种子及 8 秒投票条件 | 两个视频评测的首屏、环境、盲评和分池说明一致 |
| aloha | 增加固定双臂真机示例，限定移动底盘与移动任务评分条件 | 区分固定式与移动式真机 |
| crit-bench | 只修正首屏概述，按分析题与虚拟环境交互题区分核验对象 | 保留原例和引用，避免将状态核验扩大到所有题 |
| habitat-3 | 分开找人跟随和两件物品的协作整理，补 SPS 及碰撞率的适用条件 | 任务与各自指标可对应 |
| omniparsebench | 标明数据 v1.0 与评分器 v1.7.0，补官方新版规模及不可比说明 | 保留固定数据快照，避免误套新版数字 |
| pusht | 区分像素和状态观测、严格大于 0.95 的成功条件、指定模型 500 回合的运行统计 | 不再将一次跑分作为所有评测的固定要求 |
| realsi | 补充 VIP 计算分母、每方向人评 4 段与自动评价 10 段、时延及指标方向 | 质量与时延按各自样本范围解释 |
| robopro | 修改首屏和版本行，四个场景合计 80 项，保留计划数与仓库记录数 | 避免误读为 320 项 |
| where2place | 对照原题与脚本修正坐标和判分说明，samples.json 标明展示 PNG 及计分 JPG | 明确坐标重排和掩码来源，保留原题和图片 |

### 审核边界与发现

- 五张只查证。BankerToolBench 的 v1.0 评分实现严格大于 0.8，Bi-DexHands 的 Lift Underarm 在固定实现为 52 维。RoboEval 指定清单 32 个具名变体与其他文档的 28 或 30 并存。Dense200 公开标注 108 类与论文 109 类、FutureSim 题号 891998 的不同时间字段仍需分来源引用。
- 从 702 张中剔除前一批 91 张，611 张按通用分类与 ID 排序，递归分半取中点至单张。12 组 gpt-6.2-sol medium 分工交叉审核。任务与评分两路合计 1,222 份记录，可引用同一公开原件。每张只查若干主张，未重跑模型。只记录问题，不改这 611 张卡。
- 按单卡主结论计，9 张需修正、6 张补条件、5 张版本提示、3 张来源差异、4 张待核实、35 张分类建议、549 张抽查项相符。复判包括区分实测覆盖与发布门槛、具身专题与通用分类、历史快照与当前榜单。新发现保留在审核报告。
- 检查 1,071 条样例的编号、重复内容、来源、许可字段及本地许可路径。选取 479 个结构化文件，其中 421 份提取计数，覆盖 264 张卡。其余 41 份读到对象但没有可直接比较的计数，17 份因体积、连接、访问或格式原因未读完。按卡片和样例 ID 联合去重后有 269 条样例命中源文件原文片段，154 张卡有数字匹配，均只作为复审线索。FinSearchComp 原始文件 635 题中指定编号出现 1 次，本地两条样例的原始内容相同。
- 本地工作文件在 .scratch/audit611/，包括派单清单、分组记录、来源文本、计数、汇总及验收脚本与输出。docs/schema-phase-0/full-review/ 下的 audit-611.html、audit-611.json、611-pages/ 和 audit-611.zip 是本地忽略的报告、结构化明细、截图与离线包，不参与站点发布。

### 本地验收

- npm run validate 验证 702 张公开卡、1,226 条样例、22 份报告。PushT 首轮因表达式写作百分比触发既有小数断言，恢复为“严格大于 0.95（95%）”后复测。npm test 433 项通过，未跳过。GSM8K 对照固定原件的 13 项专项检查通过。
- npm run build 含类型检查，验证 702 条构建记录、776 个静态页面及 404。全站重新核对 12 项数据传递和文件存在性，未发现差异。14 张首屏文字有变化，RefSpatial-Bench 修订集中在版本与数据区。15 张各按 1440 和 390 像素宽度渲染，30 次标题、首屏文案、横向溢出和运行错误检查通过。未进行全站像素差分或线上验证。
- 本轮更新根目录 UPDATE_LOG.md，保留之前的本地记录和已有 GLOSSARY.md。交互报告已在 1440 和 390 像素宽度验证列表、搜索、筛选、排序、截图文件及展开布局。未提交、推送、合并或上线。

## 2026-12-27 91 张评测卡二分抽查与来源复核

- 此次仅核查，版本范围为 392f449a 至 bcfff511 的 91 张卡。对 16 个通用分类按分类 ID、卡片 ID 排序，分段取中点，左右分支全部保留，七层核查 1、2、4、8、16、32、28 张。每卡分开审读任务与样例、评分与适用条件，合计 182 份记录。对分歧再查原材料、卡片全文和前端实际分类。多路查阅可能使用同一出处，复核不代表所有字段或模型分数均已验证。
- 7 张需纠正。RefSpatial-Bench 的 277 条分组记录按题干、图片及掩码匹配后为 200 道独立题。AISHELL-4 需区分会议语料和具体 VAD 模型。EWMBench 需区分真值跳过和预测记零。FrontierML 的私有题也有匿名单题分。SHIFT-Crash 需区分模型输出和比较指标。AA-Video-T2V 与 AA-Video-I2V 的分辨率回退都应按官方 v2.1 向下选档。
- 8 张建议补充条件，涉及 ALOHA、CritBench、Habitat 3.0、OmniParseBench、PushT、RealSI、RoboPRO、Where2Place。BankerToolBench、Bi-DexHands、Dense200、FutureSim、RoboEval 共 5 张存在边界、时间或来源口径待确认。AgentForgetBench、BRIGHT、LiveKit EoT、M-GATE、RoboProcessBench 共 5 张仅提分类建议。另 66 张未在抽查项发现问题。每张按主结论统计一次。
- 本地对照 content/benchmarks、dist/details、dist/samples 和静态详情页。702 张的 12 项数据传递与文件存在性检查无差异。另有 13 张首屏介绍与通用字段不相同，其中 10 张栏目文案也有差异。本批仅 RoboQuest 命中，确认使用自定义首屏。其余 611 张未做本轮逐卡联网审读。
- 本地忽略目录 .scratch/bisect91/ 保存二分顺序、两路逐卡取证、复算和验收脚本。docs/schema-phase-0/full-review/ 下新增本地报告 bisect-91.html、结构化明细 bisect-91.json 和全站静态对照 bisect-91-local.json。报告内含 77 条去重映射。用本机 Chrome 在 1366 和 390 像素宽度分别验证 91 张、182 条审读、77 行映射、分类筛选、搜索、重置与排序，展开后无横向溢出。未验证所有外部链接的后续可用性。
- 本次仅在根目录 UPDATE_LOG.md 补充审核说明。未修改卡片、审核准入记录、前端、构建或部署配置，报告不随站点发布，未提交、合并或上线。

## 2026-12-27 91 张 Benchmark 联网交叉复核与首屏文案修订

- 基线为 main 的 392f449a。91 张各由两位 Agent 独立打开一手来源，51 张另做第三方查证。按 gpt-6.2-sol、medium 参数分批派发 20 位 Agent，累计 233 份结论。多位审读者可以核对同一官方材料，不将其计作多份独立出处。
- 本次改动限于下表的 content/benchmarks/<id>/benchmark.json，另有 13 份 content/reviews/<id>.json 和 3 份同目录 samples.json。下表记录每张卡片的编辑范围及意图。更新本次实际核验日期及原有编辑日期。范围不包含未改动的其他 611 张卡片、站点组件、路由、构建和部署配置。
- 对照同类评测的首屏，将 Open ASR、AA Capability Indexes、AgentForgetBench 的 overview 改为任务与判读方式，时间、规模和协议差异在数据、评分与版本区域说明。Open ASR 区分 2026 年 5 月公告和 12 月 1.21.0 固定配置。保留双指标方向，主榜按平均词错误率升序。
- 对下表标有「重读」的 13 张重新核验七项主张，更新证据、原文位置、实读结论、数值、日期与卡片指纹。27 项内容或来源列表有变化，其余 64 项也重新检查。沿用旧记录会触发校验，未改动准入规则。另 78 张针对本次修订字段取证。
- HorizonMath 三例的 GitHub 许可仍待确认。CompreCap 分开注明标注与照片条款。PinchBench 区分两行原始节选和一行中文示例。3 份样例共 5 处仅改 license，未换题或改动原始素材。
- 本地 docs/schema-phase-0/full-review/cross-91.html、cross-91.json 和 cross-91-offline.zip 以及 open-asr-intro-mobile.png 和 open-asr-intro-desktop.png 提供新旧全文、原始出处、分歧及 364 张首屏截图。研究草稿、生成脚本与验收记录放在 .scratch/cross/，不进入静态发布目录。未发布、未推送、未合并。

| Benchmark 目录 | 修改内容及影响 | 审读 |
|---|---|---|
| aa-capability-indexes | 将医疗权重按榜页与首发公告分别标注，首屏改讲行业加权。 | 双人 · 重读 |
| agentforgetbench | 区分删除粒度和 Mem0 更新实验，补齐旧值残留、保留与附带删除，首屏以搬家说明。 | 三人 · 重读 |
| agentif | 分列论文 8,415 条约束与固定数据 8,561 个约束条目。 | 双人 · 重读 |
| arpa-e-go-challenge-3 | 最大化市场剩余。耗时和单位时间成绩单列。 | 双人 · 重读 |
| bench2dex | 按任务阶段检查进度。四种泛化评测条件为原始设置（None）、仅几何变化（Equi.）、仅干扰变化（Inv.）及两者组合（Full）。 | 三人 · 重读 |
| futuresim | 首选命中率看概率最高的预测是否匹配真值。Brier 技能分为 1 减去各项概率与目标值之差的平方和，计入已报候选和真值。真值目标为 1，其他为 0，漏报真值时其预测概率按 0 计。智能体以各时点累计得分为目标，结果图按模拟日展示全题均值。单智能体的时间加权分按题取开放期间每日得分的均值，再跨题求和乘 100，首次预测前记 0。 | 三人 · 重读 |
| gamedevbench | 官方验证和榜单运行固定使用 Godot 4.4.1。可以通过编辑器或直接修改工程文件完成任务。 | 双人 · 重读 |
| longbench-pro | 阅读带问题及格式要求的长文档，按子任务交付检索排序、选项、摘要、引文对齐或数值结果等。 | 双人 · 重读 |
| mlperf-training-v6-1-qwen35-grpo | 每道验证题的四次尝试中至少成功一次就算通过。验证集 pass@4 达到 0.69 才达标。计时截止于达标检查点完成权重更新，排除该检查点的写入和验证时间。去掉最快和最慢运行后取其余用时的平均值，三次有效运行时取中间值。用时越短越好。 | 双人 · 重读 |
| open-asr-leaderboard | 首屏讲转写任务，区分论文、五月公告与 1.21.0 的默认列和均值算法。 | 三人 · 重读 |
| rgb-rag-benchmark | 普通问答检查每个必答成分是否命中可接受的写法，全噪声场景统计拒答。固定脚本在反事实场景检查回答的识错标志语。识错率以该场景全部回答为分母，纠错率只在已识错回答中计算，未检出时记 0。 | 三人 · 重读 |
| robomme | 根据指令、相机观测和机器人状态控制机械臂。部分计数任务还要求机械臂按下场景中的停止按钮。 | 三人 · 重读 |
| roboprocessbench | 区分普通题、T8 排列与 T9 两帧先后判断。 | 三人 · 重读 |
| aa-briefcase | 在持续数周的商业项目中，AI 阅读邮件、聊天记录和表格等资料，按任务提交财务模型、幻灯片或其他专业成果。评审检查分析和呈现质量。 | 双人 |
| aa-video-i2v | 有声 约 1,000 组首帧及提示。Silent 使用其中约 500 组。 | 双人 |
| aa-video-t2v | 有声 约 1,000 项提示。Silent 使用其中约 500 项。 | 三人 |
| agentehr-bench | AI 从电子病历库查询预测时点前的信息，推断诊断、检验或用药等目标标签，与参考答案比对，结果不用于真实诊疗。 | 双人 |
| aishell-4 | Qwen-Audio-Jev-Tiny 的流式 VAD 每 160 毫秒的音频步长输出一次因果判断。F1、召回率、准确率和 ROC AUC 越高越好，EER 越低越好。160 毫秒是音频步长，不能用来推断实测推理延迟。这组指标只用于此 VAD 评测。 | 双人 |
| aloha | gym-aloha 接受 14 维连续动作，每臂 6 个关节目标和 1 个夹爪目标。两份 LeRobot 示教的 action 字段均为 14 维。Mobile ALOHA 论文的真机策略将双臂目标与底盘线速度、角速度拼接为 16 维动作。 | 双人 |
| audio-decision-bench | Expected accuracy 取模型首选项在答案键中的权重，再跨题平均。固定 v13 调用 v12，报告 Brier、任务与上下文宏平均及完整硬标签多条关系组的全对率。宏平均的 95% 区间按 group_id 重采样。README 另列 Log loss 并建议按 component_id 重采样，但固定脚本不输出 Log loss。去音频和逆序选项两项对照需另行运行。 | 三人 |
| bankertoolbench | v1.1 按专家细则逐项自动判定，权重为 1、3、5、10。任务得分是通过条目的权重之和除以总权重。全部权重为 10 的条目通过才算任务通过。论文 v1.0 的通过条件则是加权分严格高于 0.8。 | 三人 |
| bi-dexhands | 共包含 20 个核心双 ShadowHand 任务环境及 MT1/MT4/MT20、ML1/ML4/ML20 多任务与元学习配置。论文单任务曲线使用 2,048 个并行环境和 100M 总环境步数。 | 三人 |
| bright | 标准段落检索用 nDCG@10 对照 gold_ids 衡量前十个结果的排序质量。论文的整页长文档实验以 gold_ids_long 为标注，用 recall@1 评价排在第一位的结果。 | 双人 |
| clinseek-bench | 按题目指定的格式提交最终答案，评分时再将作答归一化。 | 三人 |
| code-migration | 完整评测标为 Proprietary。方法、榜单和 6 个 v1 CLI 样例公开，可查看源仓标识、任务指令与部分测试材料。完整题包、仓库清单和计分测试套件未公开。 | 三人 |
| comprecap | 明确对象覆盖、属性与定向关系评分，标注和照片分别核权。 | 三人 |
| crit-bench | 区分论文 81 项与固定提交不同目录下 83、104 个 YAML 文件。 | 三人 |
| culturalcrosswords | 固定公开修订版有 53 个填字网格、42 种语言，共 5,049 条网格线索。论文在实验用题上比较五种条件，这份公开版经内容审查后删减了线索，并修订了三个网格。 | 双人 |
| dai-asr-i18n | 原版 DAIS · 21 语言 · 部分数据可按协议申请 | 三人 |
| dense200 | 给定一张目标密集的图像，模型按任务用框或点找出指定类别的目标，也可以根据参考框找同类目标。三种任务分别评分。 | 双人 |
| detailcaps-4870 | 原始文件 4,870 行，英文与中文精校文件各 4,851 行。 | 三人 |
| ebr-bench | 官方 v2 方法记录将每个模型的独立样本数提高到至少 10 个，v4 将较大实验的样本数从 10 个减到 5 个。引用成绩时以对应运行配置为准。 | 双人 |
| epoch-capabilities-index | 所引 Epoch AI 指数拆解及其自有发布内容采用 CC BY，复用须注明来源和作者。底层各组成基准遵循各自原协议。 | 双人 |
| eva-bench | EVA-A 检查任务完成、信息忠实度与关键实体语音保真，EVA-X 检查简洁度、对话推进与轮次时序。一次通话须在对应组的三项指标上分别达到各自门槛，才算该组通过。pass@1 是试验通过比例，pass@k 是 k 次中至少通过一次的场景比例，pass^k 对每个场景的试验通过率取 k 次方后求平均，三者均越高越好。诊断指标（例如 STT WER、耗时、完成轮数）另行报告。 | 双人 |
| ewmbench | 场景一致性采用微调 DINOv2 的邻帧与首帧块特征余弦均值。动作轨迹采用夹爪二维轨迹的 HSD、DYN 和 NDTW 归一化分。论文的语义维度包括语义对齐、逻辑约束和多试次多样性。对齐部分用 Qwen2.5-VL 生成视频描述，再与参考描述比较 BLEU-4 和 CLIPScore，其中多样性由 CLIP ViT-B/32 特征余弦距离衡量，在评测工具中可单独运行。 | 三人 |
| exploitgym | 仓库代码采用 Apache-2.0，data/tasks 内的外部任务分别遵循上游许可。 | 三人 |
| fev-text | 逐项 CSV 记录留出窗口的平均分位数损失（MQL）和平均绝对误差（MAE），越低越好。官方榜单可将相对季节朴素基线的误差按场景族加权汇总。Amazon Science 图中报告的分位数损失技能分越高越好。 | 双人 |
| frontierml-synthetic-sciences | AI 在虚拟实验室里有 12 小时自行设计实验、判断进展，期间无法查询正式成绩。提交封存后，按各任务的协议评估成果。 | 双人 |
| graspnet-1billion | 给定杂乱桌面的 RGB-D 数据，模型给出候选的六自由度抓取位姿及置信度。评测器逐个判定抓取质量，再按置信度排名计算抓取平均精度（AP）。 | 双人 |
| habitat-3 | 社会导航的成功率与跟随率越高越好，协作整理的成功率与相对效率越高越好。两类任务的碰撞率均越低越好，场景与协作者设置也会影响结果。 | 双人 |
| harvey-lab-aa-v1-1 | 三位评委按标准核查 AI 的法律交付物。另有幻觉检查，确认存在实质性幻觉时该题主分归零。评测结果不能替代律师判断。 | 双人 |
| hm3d-ovon | 论文以距目标物体 1 米内并执行 stop 概述成功区域。固定提交的 Transformer DAgger 与 RNN RL 实验采用另一层实现判据 距目标类别或子类别有效视点（VIEW_POINTS）的测地距离小于 0.25 米并执行 stop 记为成功。SPL 按最短路径长度加权成功率。 | 三人 |
| horizonmath | 分别注明合规及程序验收，去除缺乏依据的固定顺序和仓库授权。 | 三人 |
| humanitys-sixth-sense | Claude Opus 5 逐条判定评分标准，一次作答满足全部标准才算通过。论文主表通常每题尝试三次，先求每题有效尝试的通过比例，再对 522 题等权平均。95% 置信区间按题重采样，同一题的尝试保留在一起。 | 三人 |
| labbench2 | 论文v1首投日为2026-02-04，表1共1,883项。官方数据仓库记录2026-03-13以一组150项新题更新SourceQuality，论文v2表1共1,912项。之后还有任务答案更新，当前仓库不等同论文初版。 | 双人 |
| libero-pro | 改变物体、位置或指令等条件，观察机器人能否完成操作。评测支持单项扰动，也支持部分扰动组合。 | 双人 |
| livecodebench-pro | 求解竞赛题并提交可运行程序，由评测器运行测试。论文主评测按每题一次生成计算 pass@1，另报告 Codeforces 子集的等效 Elo。工具辅助与多次尝试单独分析。 | 三人 |
| livekit-eot-bench | 移除基线别名，按固定预算下的误截断率与延迟标为越低越好。 | 三人 |
| longbench | 该版本使用的准确率、匹配度和相似度均看高。 | 双人 |
| maniskill3 | 设有成功条件的任务可报告成功率，部分控制任务可报告回合累计奖励。报告训练或评估效率时应注明环境、版本、观测和硬件，不同任务不直接合并。 | 三人 |
| matharena-arxivlean | 三月首发标准运行使用 Axle 与 Lean 4.29.0，Aristotle 的独立环境使用 Lean 4.28.0。九月标准环境为 Lean 4.34.1。十一月为 Lean 4.36.0，可用 Mathlib 和 Tau Ceti。 | 三人 |
| matharena-brokenarxiv | 裁判结合模型回答和该批次的参考材料评估。六月提供改写前的命题，十一月提供对应的真陈述。 | 三人 |
| mcif | 区分四类任务输入、长轨转写及 XML 的 sample id 关联方式。 | 三人 |
| medcode | 2,755 份去标识化患者记录，官方未另列去重后的患者人数。 | 双人 |
| meta-world | 用模拟机械臂测两种能力。MT50 看同一策略能否完成 50 项任务。ML10 看它能否从 10 项训练任务中学会适应 5 项未见任务。 | 双人 |
| mmsi-bench | 比对提取的 A–D 选项与金标 `answer`，统计总体和各空间子类别的准确率。作者仓库使用专用后置提示和正则提取，提取失败时回退到 VLMEvalKit 的默认 LLM 抽取。 | 双人 |
| mteb-code | 把自然语言或代码查询与候选项编码为向量，按相似度检索函数、代码片段等结果。各成员任务分别计分。 | 三人 |
| nisqa-speech-quality-corpus | 误差看低，相关系数看高，总体标为分项不同。 | 双人 |
| objectnav | 在 Habitat 的 HM3D 设置中，AI 结合第一人称彩色画面、深度、GPS 和指南针寻找指定类别的物品，靠近后主动停下。 | 三人 |
| officeqa-pro | 本站案例是官方报告 Figure 3 的公开 UID0013 和 UID0005 题目解读，未提取 gated CSV 或答案键。 | 三人 |
| olmocr-bench | 固定版本含 1,403 份 PDF 和 7,019 条 JSONL 记录，其中 7,010 条为内容检查，9 条为显式基础检查。 | 三人 |
| omniparsebench | 按页面清单输出 HTML、布局块或两者。 | 双人 |
| open-tts-leaderboard | 可懂度按语种看 WER 或 CER，越低越好。离线和流式均报告实时倍速 RTFx，越高越快。流式页列出首音频时间 TTFA 的 p50 和 p95，有数据时按 p95 排序，越低越好。英语 UTMOS 和韩语 KOMOS 估计自然度，越高越好。克隆模式另报音色相似度 SIM，越高越好。 | 三人 |
| pinchbench | 区分公告 148 项与清单 147 项，统一样例节选说明。 | 三人 |
| posttrainbench-1-2 | 4 个基座模型 × 6 个计分基准，共 24 个任务配置。 | 双人 |
| proactivevideoqa | 视频流，以及在视频开始时给出的问题。 | 双人 |
| pusht | 给 AI 一张 96×96 的画面，让它用二维连续动作把 T 形块推进目标区域，覆盖率超过 95% 算成功。 | 双人 |
| realsi | 随着语音输入持续产出另一语言的译文。 | 双人 |
| refspatial-bench | 给定单张室内场景图像与包含 1 至多步空间关系描述的英文指代提示，模型需预测落入目标物体或目标空位真值掩码区域内的二维坐标点。 | 三人 |
| rle-bench | 先对每个任务族内的任务分数取平均，再对每个工作流内的任务族分数取平均，最后对四个工作流等权平均，得到 0–100 的 RLE 指数。 | 双人 |
| robocasa365 | 在仿真厨房里评测机器人完成单步操作和多步任务的能力。多任务榜单在预训练厨房评测 50 项任务，按成功率计分。官方另设独立的目标厨房场景。 | 双人 |
| robochallenge | 在 Table30 初版中，研究者在自己一侧运行策略，通过接口控制平台里的真实机器人。平台按统一任务记录成功率和阶段进度分。 | 双人 |
| robodojo | 仿真报告二元成功率和平均进度得分，综合表现取五个能力维度的均值。真机任务由三位评分员独立评分后取均值，单独报告成功率和部分进度得分。 | 三人 |
| roboeval | 成功率、阶段进度越高越好，碰撞和滑移次数越低越好。官方挑战另用综合分 RDS 排名，越高越好。结果占 40%、安全稳定占 30%、效率占 20%、协调占 10%，后三项按任务结果加权。 | 三人 |
| robolab-120 | 120 个桌面操作任务。每题跑 10 回合的榜单成绩共 1,200 回合，各条目的实际回合数以榜单 N 栏为准。 | 双人 |
| robopro | 论文报告成功率 SR、无碰撞成功率 HSR（越高越好）与碰撞率 CR（越低越好），另分物体和家具碰撞率。运行时读取环境的成功标记。双环境客户端逐回合记录成功与碰撞，未取得碰撞统计时记为 null，不能当作零碰撞。 | 三人 |
| roboquest | 按成功率排名，进度和前沿模型成本单列。 | 三人 |
| robovqa | 主指标对齐论文人评错误率，验证集 BLEU 示例分开说明。 | 三人 |
| rws-mgate | 语法主指标为 Matthews 相关系数（MCC，-1 至 +1），并列报告 F1，二者按温度和重复聚合设置分别计算。翻译对三位裁判成功返回的 1–5 语义保持评分取均值，论文另报告归一化结果，分词效率用 Unicode 码点总数除以 API 报告的输入词元数，三类指标分别解释。 | 三人 |
| scanqa | 区分文本问答、定位和单框提交。解释文档与加载器的物体 ID 字段差异。 | 三人 |
| shift-crash | 区分 Luminary 的多场预测与 Mistral 的位移对比。 | 三人 |
| swe-bench-multimodal | 模型依据 GitHub issue 描述与代码仓库上下文提交代码补丁，由测试验证任务是否解决，实例的视觉内容可位于问题描述或单元测试。 | 三人 |
| tau-voice | 论文报告 278 项任务的 pass@1，并分别分析全双工语音交互质量。引用结果时需注明任务版本和具体质量分项。AA τ-Voice 1.0 在有结果时，对最近至多三次试次的 pass@1 取均值。任务完成检查以最终数据库状态为依据，部分任务还有自然语言检查。 | 双人 |
| terminal-bench-science-0-1 | v0.1.0 首发含 70 项任务。官方建议在所用沙箱反复运行参考解，检查任务能否稳定复现。 | 三人 |
| tonebench | 每项任务按每个配置独立生成五稿。自 2026-10-11 起，所有配置闭卷生成，禁用网页搜索及其他工具，不同推理配置分别评估并公布排名。 | 三人 |
| video-mme-v2 | 官方逐题脚本每次输入视频采样帧和一道选择题，同视频四题在评分时成组。字幕可拼接或按时间插入。论文按模型和设置选用字幕、语音转写或原始音频，部分模型直接输入视频。 | 三人 |
| voice-arena-dictation-bench | ZER 仍为越高越好，补齐五票规则和次指标 AMEND 的分母。 | 三人 |
| vsi-bench | 选择题提取答案后进行不区分大小写的精确匹配。相对方向的易、中、难三档先等权平均再计入总分。数值题用 0.50 至 0.95、步长 0.05 的 10 个置信阈值计算 MRA。阈值 t 下，绝对相对误差不超过 1−t 就计对。 | 三人 |
| webarena-verified | 核验结构化响应和必要的网络事件，去除无证据的后端查询。 | 三人 |
| where2place | 区分题面和脚本的坐标顺序，补充 JPG 掩码与异常处理。 | 三人 |
| yc-bench | 发布时间修订为 2026，区分仿真时间。 | 双人 |

- 验收通过整库校验、433 项自动化测试、生产构建与 38 项浏览器回归。比较 702 份详情和 581 份样例的发布文件指纹，改动集中于 91 份详情和 3 份样例。Chrome 以 390 与 1440 像素宽度对照修订前后首屏，检查页面错误、资源返回、标题与横向溢出。文案和换行允许变化，不要求图片逐像素相同。

## 2026-12-27 事实修订草案整理与线上部署只读核查

- 新增本地 `docs/schema-phase-0/full-review/facts-91.html` 和 `facts-91.md`，方便逐卡判断是否采用草案。列出 91 张卡的问题、改法和依据，交互页对照原卡与候选 JSON 共 233 处路径差异，保留复核记录和出处。沿用前轮证据，本次抽查部分原始来源。13 张需重读的卡已包含在内，原卡均通过已有审读校验，草案涉及 21 项主张变化，不能沿用旧记录。
- 新增同目录 `deployment-check.md`，记录国内站、镜像、Coolify 容器与主机只读核查结果。国内站 702 份详情和 581 份案例的 SHA-256 匹配，781 份 HTML 静态文本一致。另列构建字节差异、保留的错误页和验证文件、重复文件约 336 KiB 及 Docker 镜像回收估算，未调整服务或清理文件。
- 本地 `.scratch/full/` 中的 `notes185.txt`、`reviews185.ts`、`claims185.json`、`report185.py`、`template185.html`、`test185.mjs` 用于归纳草案、计算审读变化、生成和验证报告。`compare185.py`、`hash185.py`、`hash185-result.json`、`server185.sha`、`html185.py`、`visible185.json` 用于核对文件清单、摘要与文本。重复量以服务器实际文件字节数为准。
- 用本机 Chrome 在 1366 和 375 像素宽度验证筛选、搜索、锚点、233 处差异及 289 个本地链接，展开全部内容无横向溢出。仅更新本地报告、临时核查材料与本日志。未修改业务代码、卡片、审读记录或线上配置，未提交、发布。

## 2026-12-27 全量结构重构正式发布

- 用户确认本机预览后，合并 PR #185 至 `main`，提交 `392f449a`。合并结果与预览分支 `44348c98` 的文件树一致，本次发布操作只在本地 `UPDATE_LOG.md` 补记结果，未修改业务文件。91 张事实修订草案仍独立保留。
- 国内站发布任务 52046185371 与 GitHub Pages 任务 52046185314 均成功。两个站点均已切换到新版 Arena 详情，线上详情 JSON 和 GSM8K 案例 JSON 的 SHA-256 均与本地构建一致。
- 发布后核查两站首页、具身、媒体、专用与性能目录、Arena 与 GSM8K 详情及 Arena 引用的 11 个静态资源，均返回 200。两站站点地图各 776 项，地址前缀正确，日期与验收版本一致。

## 2026-12-27 全量迁移验收结果与内容审核边界

- 本次仅补充 `UPDATE_LOG.md` 的验收结论。结构与工具截至 `04f58d10`，主分支基线为 `ca282918`，未合并、未发布。702 个独立目录含 581 份案例文件、1,226 个案例。迁移前后语义对照无未解释差异。
- 中国站根路径和 Pages 子路径分别构建。两边对照均保留 702 份搜索数据、581 份案例、825 份发布资源与 776 项站点地图日期。相对主分支，44 张卡移除同名别名，Arena 一处尾部换行影响了详情哈希，部分预加载链接发生等量重排。
- 本地 `docs/schema-phase-0/full-review/` 的 `index.html`、`screens.html`、`pixel-evidence.json` 汇总 777 条路由的 5,916 个场景。初拍 5,544 组逐像素一致，202 组双向复拍一致，144 组在第三轮两次跨版本比较一致，26 组在视频完整缓冲或动画同帧时一致。原始 93 组差异和 279 组波动保留，无裁切、遮盖或像素容差。截图对应冻结的结构构建，最终构建与它的 56 份 JS/CSS 字节一致，结构产物对照只剩预加载次序和已恢复的站点地图日期。
- Luna 逐张联网初审。693 张有有效网页正文，9 张另行补读。233 张独立复核中，127 张属于初审误读，12 张依据不足，3 张暂缓，91 张有候选修订。初审仅 2 张满足五项来源、正文及日志严格对应，不能把覆盖率视为事实准确率。
- 本地 `content-review.zip` 随验收页面保留修订理由、原值与候选值。78 张独立副本修订通过整库校验、406 项测试、生产构建和 38 项浏览器回归。13 张涉及既有审读凭据，保持独立待审。上述文案均未写入本次结构分支，离线报告、截图与修订包不进入发布目录。

## 2026-12-27 全量迁移验收与来源核对

- 新增 `scripts/inspect-visual.mjs` 和 `tests/inspect-visual.test.mjs`。对双向复拍仍有差异的场景做独立诊断，分别保留页面尺寸、正文、媒体文件、解码帧、缓冲区间与像素位置，区分同页波动和稳定差异。原始对照不覆盖，不设置像素容差。
- 新增 `scripts/migration-overview.mjs` 和 `tests/migration-overview.test.mjs`。离线页面按 ID 汇集截图、初审、复核、正文补查和逐字段修订建议。双路径产物按真实别名数组、同页预加载 URL 次数及详情哈希配对解释差异，保留原始报告。建议与已应用修改分开展示，暂缓项不重复记入待补建议。
- 更新 `scripts/review-audit.mjs`、`tests/review-audit.test.ts`，新增 `tests/review-audit.test.mjs`。逐个读取批量网页结果，区分检索摘要和有正文的页面，过滤报错、网页拦截与空正文。逐条检查来源、版本和五个维度，并单列需补查的卡片。新增回归验证真实批量正文与失败请求，补查不自动判为通过。
- 更新 `package.json`，将上述工具及复拍工具的 JavaScript 测试一并纳入默认测试。已通过 433 项 Node 测试（含离线审核页浏览器操作）和 11 项 Python 测试。全量截图及逐卡来源核对继续独立执行。此批仅调整离线验收工具及测试，未替换任何卡片事实、样例或线上页面。

## 2026-12-27 · 修复离线核验脚本模块路径

- CI 51997212604 暴露 scripts/verify_gsm8k.py 内嵌的 Node 导入仍指向旧试点模块。改用 benchmark-entry、benchmark-samples 及正式导出，继续通过生产投影还原审核所需的案例，不变更来源及许可。重跑 11 项 Python 离线测试全部通过，系统 Chrome 的 38 项布局与交互测试通过。

## 2026-12-27 · 全站目录迁移及独立复核

- 将 content/benchmarks 下余下 696 份平层卡迁入各自的 benchmark.json，六张试点同步使用显式发布状态和本地化标签。576 份案例拆成 samples.json。227 个专属媒体路径随卡归档，GraspNet、SuctionNet 共用的一张场景图存 content/assets/shared。保留原发布路径和许可，模型及成绩没有新增模拟值。
- 消除 43 张卡片中与主名完全相同的重复别名。13 份 content/reviews 摘要仅在原哈希通过且逐卡投影除该别名外一致后重算，未改审读结论、证据、审读日期及 verification-baseline.json。逐项 ID 保存在本地 .scratch/full/conversion.json。
- 重构 scripts/content-pipeline.ts、内容主档、案例及成绩校验、src/content/schema.ts、content/templates/benchmark.json、scripts/content-maintenance.ts、scripts/content-cli.ts、scripts/new-card-review.ts 和相关测试。草稿仅校验身份及引用，发布时执行整卡审读和授权检查；独立图解与组合权重解耦，允许混合方向、无二级专题、网格及文件，成绩按披露与条件隔离。
- 离线校验覆盖 702 张卡、1,226 条案例和 22 份报告。逐卡联网复核在隔离目录运行，不进入站点。未经证实的事实不自动改写，截图、生产构建与增量验收独立记录。本分支不合并、不部署。
- 统一使用 scripts/benchmark-entry.ts、benchmark-facts.ts、benchmark-samples.ts、evaluation-scores.ts，删除试点白名单和平层读取。全部 702 张卡的披露证据与数据集引用逐项相等，统一复用 evidence.dataset。content/dictionaries/tags.json 增至 54 个公共双语标签，卡片按原顺序混排引用与本地关键词。README.md 与 README_ZH.md 同步新目录及录入命令。
- scripts/catalog-inclusion.ts 和 sitemap-dates.ts 跟踪原路径及字典、媒体依赖，识别样例独立成文件的等价变更。带有 Catalog-Migration 标记且有实际迁移的结构提交在逐卡验收通过后继承旧日期。后续内容变更正常计时。
- scripts/verify-migration.ts 比较两个独立源快照，scripts/compare-migration.mjs 核对实际公开产物。scripts/content-browser.mjs 提供离线文件浏览，scripts/full-visual* 与 recheck-visual.mjs 支持双主题全量截图、差异和双重复拍，scripts/review-audit.mjs 汇总隔离联网核查记录。tests/ 中对应的目录读写、成绩、引用、资源、逐卡事实、首收与日期测试随之更新。
- 修复正式构建发现的可选字段序列化差异。28 处导读摘要、18 处导读来源字段及具身资源/专题未提供时不再生成值为 undefined 的键。702 个投影全部通过 JSON 往返严格比较。已完成 TypeScript、403 项 Node 测试、额外 3 项结构回归及 11 项 Python 测试，全站生产构建覆盖 776 条路由和 404。全量截图与来源审核仍在执行。

## 2026-12-27 · 集中管理品牌、分类和标签字典

- 6e82174 验收已通过。40 项本地定向测试及 GitHub Actions 51988779078 成功。比较字典迁移前后 2,094 份生成文件摘要和 776 个页面日期，全部一致。刷新本地 `docs/schema-phase-0/` 下的 README.md、pilot-files.html、pilot-visual/README.md、six-pilot-review.zip 及 `pilot-visual/run-2026-12-26T18-23-33-261Z-38540/` 报告，文件浏览器可定位到三个字典，压缩包 126 项通过校验。六卡共 24 组截图与主线基线差异为零。PR #185 保持草稿，未发布。

- 将 `content/brands.json`、`content/categories.json` 和 `content/pilot-tags.json` 原样迁入 `content/dictionaries/`，分别命名为 `brands.json`、`categories.json` 和 `tags.json`。品牌图片仍在 `content/assets/logos/`。标签字典继续服务六张试点卡，其他卡片不迁移。
- 更新 `scripts/content-pipeline.ts` 的读入和校验提示、`scripts/pilot-entry.ts` 的标签引用和 `tests/content.test.ts` 的测试目录。保持构建输出、前端读取路径和发布 URL 不变。
- 更新 `scripts/sitemap-dates.ts` 和 `tests/sitemap-dates.test.ts`，按 Git 历史追溯分类字典实际修改日期，避免仅改路径就刷新所有目录页。已验证字典原样迁移、后续编辑日期和 702 张卡内容校验。

## 2026-12-26 · 案例随评测归档，Logo 集中维护

- 本地验收材料同步至 671cd5f。更新 `docs/schema-phase-0/README.md`、`pilot-visual/README.md`、`pilot-files.html` 和 `six-pilot-review.zip`。本轮截图保存在 `pilot-visual/run-2026-12-26T17-12-01-903Z-43800/`。复核 93 项浏览内容、12 个媒体和 Logo 预览、24 组截图及 124 项压缩包完整性。383 项 Node 测试、11 项 Python 测试和 GitHub Actions 51981426811 通过，PR #185 继续保持草稿。

- `content/benchmarks/` 下的 3dsrbench、arena、gsm8k、libero、pipecat-stt-benchmark 从 benchmark.json 移出案例，新增同目录 samples.json。17 条原始案例、采集日期、中英文讲解随卡维护。没有独立案例的 Harness 不建空文件。将 3DSRBench 图片、LIBERO 视频和首尾帧、Pipecat 音频共 5 份专属素材从 `content/assets/` 移至对应卡的 `assets/`。保留公共 `content/brands.json`、`content/assets/logos/`、许可正文与其余 696 张卡的路径。
- `scripts/pilot-entry.ts`、`pilot-samples.ts`、`content-pipeline.ts`、`new-card-review.ts`、`verify_gsm8k.py`、`verify-public-output.ts` 改为分文件校验和发布。检查案例状态与文件一致性、双语案例 ID、附件地址冲突与目录边界，保持线上媒体 URL 不变。GSM8K 核验分别记录主档和案例文件摘要。`scripts/sitemap-dates.ts` 跟踪案例与专属素材变动。
- 更新 `tests/fixtures/benchmark.ts`、`tests/content.test.ts`、`tests/pilot-entry.test.ts`、`tests/pilot-samples.test.ts`、`tests/sitemap-dates.test.ts`、`tests/test_verification_records.py` 和 `tests/test_verify_gsm8k.py`，核对两份输入、许可和标识归属、媒体落盘、内容校验和历史日期。构建验证 702 条记录、776 个静态页与 404。六卡桌面和手机共 24 组截图与主线基线一致。未上线或全量迁移。

## 2026-12-26 · 六卡试点文件浏览

- 新增本地 `docs/schema-phase-0/pilot-files.html`。便于不依赖编辑器查看 ca28291 至 a3fd049 的 58 项 PR 变化，包含已移除的原主档和本次日志差异，另带 11 份内部成绩索引及 GSM8K 详情和案例两份公开构建样本。支持按路径筛选、切换旧新文件、定位 JSON 字段和保存文件。已在浏览器逐一打开 71 项，验证新旧主档跳转、字段定位和模型索引筛选。仅更新本地浏览材料与日志，未修改分支提交、应用、数据或部署。

## 2026-12-26 · 六卡结构迁移试点

- 本地交付记录。草稿 PR #185 最新提交 a3fd049 已通过 GitHub Actions 51971116326，本机复测 38 项布局检查全部通过。更新 `docs/schema-phase-0/README.md` 和 `pilot-visual/README.md` 指向最终报告 `pilot-visual/run-2026-12-26T15-43-15-580Z-43876/`。其中包含交互页、环境和像素统计以及两版截图和差异图。逐组切换验证 24 组图片可解码，未发现页面 JS 错误。新增本地 `docs/schema-phase-0/six-pilot-review.zip`，含完整报告、前后主档、试点成绩源及内部双向索引等 113 个文件，已通过 ZIP 完整性检查。未合并、未发布、未全量迁移。

- 复核 281c2aa 的构建，702 个 ID 的目录顺序、收录日和检索文本一致，581 个案例包和 792 个静态资源摘要一致。781 份 HTML 的路径、去脚本样式后提取的正文及锚链接无差异。对照 ca28291 和候选构建，在媒体解码稳定后检查 24 组全页截图，98,796,060 像素中 0 个差异。382 项 Node 测试、11 项 Python 测试、38 项本地布局测试通过。
- GitHub 首轮布局回归中，首页远处标识在水合后失去节点引用。修改 `tests/browser/layout.test.ts`，先记录未加载标识对应的卡片地址和序号，滚动与解码时重新定位同一张卡的标识，保留首批请求数和图片指纹检查。未更改页面实现。

- 将 `content/benchmarks/` 下 3dsrbench、arena、gsm8k、harness-leaderboard、libero、pipecat-stt-benchmark 六个平层文件迁入各自目录的 benchmark.json。新增 `content/pilot-tags.json`、5 份 `content/models/` 模型版本和六卡目录内的 7 份 evaluations 摘录。事实、引用、讲解、案例分开，中文按现有页面需要投影。英文为部分讲解与案例，未开语言切换。696 张平层卡、现行授权清单、素材、Vue、CSS 和路由保持原样。
- 新增 `scripts/pilot-entry.ts`、`pilot-facts.ts`、`pilot-samples.ts`、`pilot-scores.ts` 并接入 `content-pipeline.ts`。校验身份、任务、主指标、资料、案例、来源和成绩，按同一份组合成员权重生成图解。成绩仅输出到 .generated/scores 内部双向索引。Arena 清掉一处行末换行，Harness 删除与名称相同的别名。旧审读先通过校验，再逐字段断言唯一变化是该重复别名，复核所有声明后仅更新 `content/reviews/harness-leaderboard.json` 的内容摘要。
- 更新 `scripts/catalog-inclusion.ts`、`sitemap-dates.ts` 继承老路径日期；`content-maintenance.ts` 阻止平层命令误写试点，试点直接编辑主档；`new-card-review.ts`、`verify_gsm8k.py` 使用新投影。调整 `.github/workflows/pr-ci.yml`，在 Python 离线核验前安装 Node 依赖，并让内容与管道改动触发布局回归。
- 新增 `scripts/pilot-visual.mjs` 和 `pilot-visual.html`，固定浏览器渲染参数并等待媒体帧，比较六卡 × 两个视口 × 默认和展开两种状态。生成的截图、原始统计和滑动对照报告保存在本地 docs 目录。新增 `tests/pilot-*.test.ts`、`tests/content-maintenance-pilot.test.ts`、`tests/sitemap-dates.test.ts`、`tests/fixtures/benchmark.ts`。更新 tests 下 catalog-inclusion、catalog-quality-gates、content、gsm8k-experience、leaderboard-cards、libero-experience、libero-interaction、pr46-audit-regression 的测试及 test_verification_records.py、test_verify_gsm8k.py，覆盖新路径、负例、来源、案例、排名、日期和分数反查。

- 从主线 ca28291 开始独立试点。范围限定 GSM8K、Arena、3DSRBench、Harness、LIBERO、Pipecat STT。先核验数据语义和公开边界，再比较桌面与手机的逐像素差异。全量迁移另行确认。

## 2026-12-26 · 合并评测开发分支并建立主线重构基线

- 按用户要求合并 GitHub PR #184。合并前核实 #183 的末端提交是 #184 的祖先，#183 单独检查曾失败，包含后续修复的 #184 已通过检查。采用保留提交历史的合并，两个 PR 均显示 MERGED。主线从 `ecd26be` 更新到 `ca28291`，相对旧主线新增 21 项评测及既有图解、核心事实条等展示调整，文件树与开发完成的 `aed7a2f` 一致。远端只剩 main，本地同步并切换至 main，原日志和 GLOSSARY.md 的未提交工作得到保留。清理了本次创建且没有改动的临时规划工作树与空分支，没有另开 PR。
- 国内站 Actions 51938848026 与 Pages 51938848087 部署成功。两个首页和两站的 Harness、Pipecat 详情均返回 HTTP 200，四个详情预加载版本与合并后本地构建一致。未宣称线上全站逐页验证。
- 新增 `docs/schema-phase-0/main-refactor-plan.md`、更新 `docs/schema-phase-0/README.md`。明确作者数据目录化、现有前端公开输出冻结、六卡演示和真实发布的区别、1 名主控与 6 个任务角色的依赖及验收、一次切换和双站回滚。新增 `docs/schema-phase-0/baseline-ca28291/` 的 README.md、manifest.json、screens.json 和首页、六卡、对比页两种宽度的 16 张首屏基线图。逐卡记录内容、排序、收录日、样例、版本、HTML 路径及 792 个静态文件的摘要供后续对比。
- 在合并后的主线执行 `npm run validate`、`npm run build`、`npm run test:layout`，刷新本地生成目录。验证 702 张卡、1,226 条案例、22 份报告、776 个静态页与 Pages 404，38 项布局测试全部通过。复查 16 张截图尺寸、路由和页面错误及 3 份文档本地链接。上述规划与基线仅留本地，未继续改动网站源码或正式内容，未启动数据迁移。

## 2026-12-26 · 六卡目录版、模型独立披露与共享榜单的交互对照

- 新增 `docs/schema-phase-0/six-final/folders/README.md`、`folders/content/`。按一评测一目录整理 GSM8K、Arena、3DSRBench、LIBERO、Harness、Pipecat STT 的 6 份双语主档、7 份共享成绩表、6 份案例发布清单、6 份历史审读和 8 个附件。另有 5 份版本化模型档案、5 份共用分类、品牌、术语及界面文案。主档只引用本卡相对素材路径，榜单记录从目录取得评测 ID。按原始表归档，避免重复抄入模型文件。
- 新增 `folders/front/` 的 51 份前端样例和 `folders/preview/` 的 12 份双语评审案例。按评测和模型双向汇总，返回行内参评对象、指标和成绩来源关联。取消本版额外的参评对象反向文件。未确认版本的对象留在评测内，固定模型只作测试条件。原发布决策全部保留待复核，公开样例为空。
- 新增 `folders/sandbox/` 的 11 份差异文件。原 7 份摘录没有单模型独有披露，以 Llama 3.1 70B Instruct 模拟 4-shot 的 88.8%，展示模型文件内 evaluations 如何同时更新两种视图。模拟文件与原始样本分离，没有改写真实分数。
- 保留 `docs/schema-phase-0/six-final/compare-v2.html`，更新 `compare.html` 和 `docs/schema-phase-0/six-final.zip`。离线页面可切换模拟、查看必选与按需文件、对比现有与上一版、筛选并追溯成绩、检查双语案例和完整前端 JSON。更新 `docs/schema-phase-0/` 下的 `README.md`、`final/README.md`、`six-final/README.md`、`six-final/slim/README.md`、`six-final-review.md`、`slim-maintenance-review.md`，区分新旧入口。
- 验证 59 组共 281 个原测量值及双向成绩、额外 1 个模拟值、17 个案例的双语数量与公开隔离、8 个附件内容、引用及前端文件路径。Chrome 检查 1260 和 375 像素宽下各 168 个页面状态，实点切换模拟、查分、追溯、语言、视频元素及指标筛选。核对 7 份文档本地链接及 ZIP 完整性和新版内容一致性。所有变更限于本地评审材料和本日志，沿用 docs 忽略规则，未修改应用代码、正式数据、构建或部署。

## 2026-12-26 · 每模型一份成绩档案与单评测目录方案比较

- 新增 `docs/schema-phase-0/model-file-tradeoffs.md`。用六卡数据对比按模型和按报告存储的新增、改分、整榜更新及撤回成本，说明模型版本、复测、共享来源与框架成绩归属，列出评测目录迁移对历史收录日期及素材的影响。
- 在内存中按参评身份拆分并还原七批、59 组、281 个测量值，检查文档本地链接、示例 JSON 及发布资料引用。本次只更新评审文档和日志，未修改样例、应用、数据或部署。

## 2026-12-26 · 六卡精简稿的维护成本与前端读取复核

- 新增 `docs/schema-phase-0/slim-maintenance-review.md`。按新卡、模型、跨评测报告、榜单快照和成绩修订拆分人工文件数，说明审核、素材和共用词表的额外成本。复核模型身份、测试条件与报告内名称的职责，提出按需生成独立查询入口的建议。
- 在内存中从六份评测成绩重建 53 份批次内对象响应并核对 275 个数值。核对双语模型列表、281 条指标查询、七个批次的分区往返和同一框架改变推理档位时的样例键冲突。检查文档内 14 条本地链接与示意 JSON。
- 仅新增本地评审及本日志。未修改应用、六卡样例、交互页、压缩包、正式数据或部署。docs 目录沿用现有忽略规则。

## 2026-12-26 · 六张评测卡精简版 JSON 与离线对照页

- 在 `docs/schema-phase-0/six-final/slim/` 新增说明文档及 153 份 JSON。source 内含六份双语主档、五份命名模型档案、七份按来源归组的成绩和共用词表。收拢重复引用、案例署名和评分方法，保留 94 个来源 URL 和 17 份案例原文。报告内的服务、方法及框架按实际身份保留，固定模型作为实验条件。
- 新版 editorial 独立保留待复核清单与审读信息。preview 展示带正确来源的候选案例及媒体，front 生成中英目录、详情、公开案例状态、模型与对象索引以及双向查分文件。六张卡的待审案例均不进入拟公开的正文。
- 更新 `docs/schema-phase-0/six-final/compare.html`，支持整档和字段对照、原表分组、署名核对、两种语言、预览与公开响应、查分和下载。将原页面保留为 `compare-v1.html`。更新 `six-final/README.md`、`final/README.md` 的入口，重新打包 `docs/schema-phase-0/six-final.zip`，附带之前样例便于还原对照。
- 核对 59 组与 281 个数值、两个方向的记录、引用、媒体、说明文档链接及 ZIP。Chrome 离线检查六卡两种语言、页签、下载、跳转和窄屏宽度。只调整本地评审资料和本日志，未修改应用代码、正式数据或部署，未重跑模型。docs 仍按项目规则忽略。

## 2026-12-26 · 六张完整样卡反方评审与维护成本核对

- 新增 `docs/schema-phase-0/six-final-review.md`，核对六份主档、17 个原案例、中英前端样例、发布清单与七个成绩批次。指出预览和公开范围、案例署名、来源标题、评分方法、日期语义及受评对象的混用，提出按来源、审核、语言、评分和前端展示分别精简的建议与验收顺序。
- 对 281 条测量值执行两种内存归组与还原试验，均可从 59 组记录还原当前七批数据。记录紧凑 JSON 和 gzip 字节数及其限制。验证评审内 11 条本地链接和示例 JSON。没有修改原样例、交互页、压缩包、应用代码、正式数据或部署，未执行网站构建与评测。新增文档沿用现有 docs 忽略设置。

## 2026-12-26 · 六张完整双语主档、模型成绩与前端数据对照

- 更新 `docs/schema-phase-0/final/README.md`，链接同级的 `six-final/README.md`、`six-final/compare.html` 与 `six-final.zip`。说明六张卡的字段迁移、实际取数顺序、来源与限制。离线对照页可切卡、切换数据语言、查看新旧 JSON、预览媒体、按模型反查、回看批次和保存文件。
- 新增 `docs/schema-phase-0/six-final/current/` 与 `current-front/`，保存 GSM8K、Arena、3DSRBench、LIBERO、Harness、Pipecat 的原始主档和本地现有构建快照。在 `source/` 增加六份双语主档、52 份模型或服务身份档案、7 份成绩批次、机构与分类、两份公共语言样例，`editorial/` 独立保留审读和展示约束。按上游表格逐行计数，Pipecat 采用 27 个服务条目，含未给模型名的服务商。
- 新增同目录 `front/`，提供中英目录、详情、案例、模型页、界面词条、共享媒体和许可、按模型及评测展开的成绩单。保留 17 份原记录，选录 281 个公开数值，不把历史投票、训练示范、单次日志或成员例题当作模型总分。
- 校验 291 份 JSON、原卡与案例一致性、正反两套成绩、语言、来源及路径。使用本机 Chrome 检查六张卡双语页签、模型跳转、批次链接、下载与窄屏宽度。文件仅作本地评审，未接入正式站点或复跑模型。未更改业务代码、正式数据及部署。docs 目录沿用现有 Git 忽略规则。

## 2026-12-26 · 将模型双向查分纳入底层数据整改方案

- 新增 `docs/schema-phase-0/final/README.md`。针对按评测和按模型两种查询，比较按卡、模型、双写及来源维护的成本。明确普通卡主档、独立模型身份、报告与榜单快照、指标和可比条件，补齐国际化、审核、全量覆盖清单、分批迁移、国内站增量同步与 Pages 镜像约束。容量测算使用本地现有 dist 与合成行，未核验线上磁盘或执行压测。
- 新增 `docs/schema-phase-0/final/source/benchmarks/`、`source/models/`、`source/results/` 各两份 JSON，展示两项指标定义节选、两个 DeepSeek 发布版本和两份成绩批次。新增同目录下 `views/by-benchmark/` 与 `views/by-model/` 各两份 JSON，对照 HLE 与 Terminal-Bench 4.0 的七条厂商披露成绩。未明确条件不生成排名。
- 更新 `docs/schema-phase-0/README.md` 和 `docs/schema-phase-0/revised/README.md`，链接最新决策，保留早前方案供对照。验证 10 份 JSON 可解析、引用可定位、两个方向各 7 条记录与来源行一致，检查新稿本地链接。
- 本次仅涉及方案与示例，未修改程序、正式内容、审核、CI、Coolify 或线上数据。文档位于现有 Git 忽略的 docs 目录，未提交或发布。

## 2026-12-26 · 评测内容与双语文件组织反方评审

- 新增 `docs/schema-phase-0/revised/counter-review.md`。结合 702 张卡、截至 `aed7a2f` 的 3,216 次既有卡修改及六张代表卡，评估按卡、按语言、按样例拆分的维护成本。建议保留单卡主文档，区分卡内文案、公共术语、原始材料和公开产物，列出整卡审读、超长样例、译文失效与展示授权的风险及验收条件。
- 更新 `docs/schema-phase-0/revised/README.md`，标明新建议替代旧版的默认文件布局，保留旧版双语样例供对照，避免把演示文件当作实际维护要求。
- 本条仅记录方案评审。未修改业务代码、评测数据、既有审核与发布规则，未执行迁移或上线。

## 2026-12-26 · 补核 Bing AI 引用

- 仅更新 UPDATE_LOG.md，补齐此前 Bing 页面空白时缺失的数据。通过内置浏览器登录 Bing Webmaster Tools，查看 AI Performance 的 Pages 和各页明细。无站点、部署或站长配置变更。
- Microsoft Copilots and Partners 近三个月（9 月 26 日至 12 月 25 日，明细可见至 24 日）主站 benchmark.wplus.top 为 0 次。whiteplusms.github.io 共 15 次，剔除 IndustrialRobot-Lab 的 5 次，镜像 /whats-a-benchmark/ 下三个评测页面合计 10 次。
- 逐页确认 arena-creative-writing 于 12 月 16 日 3 次、osworld-2-1 于 20 日 3 次、anthropic-eci 于 23 和 24 日各 2 次。近七天视图（19–25 日）共 7 次，均属于镜像。查询样本为空，无法归因具体提问。引用次数不代表访客、点击或独立用户，未与 Google AI 展示相加。

## 2026-12-26 · 六张重构草案复审、前端读取与国际化设计

- 修改原因：用六份实际草案找出冗余和扩展瓶颈，明确公共文案、评测讲解、原始材料和核验记录的归属，减少页面自行猜测和重复拼接。
- 新增 `docs/schema-phase-0/revised/README.md`，逐卡评审版本、判分、案例与来源，建议普通卡减少重复标识和单次引用，按稳定 ID 关联译文。同目录新增 `delivery.md`，给出目录、详情、样例的数据约定及缺译、缓存、比较、百分比和发布检查。
- 新增同目录 `author/facts.json`、`author/zh-CN.json`、`author/en.json`，演示 Pipecat 事实与中英文解释的分离。新增 `zh-CN/catalog.json`、`en/catalog.json`、`zh-CN/detail.json`、`en/detail.json`、`zh-CN/samples.json`、`en/samples.json`，演示六张目录卡和 Pipecat 详情、案例的双语结果。更新本文件记录影响。
- 检查：复核 356 个含汉字的字符串值、12 个方法及 16 种材料标记。9 份 JSON 可解析，六卡双语 ID、分类、版本、重点指标和入口类型一致。核对 Pipecat 的四个指标、原始转写、音频路径与时长，检查 47 个本地文档链接和表格列数。
- 影响：仅增加本地方案和局部示例，沿用 docs 忽略规则。未修改旧样例、业务代码、正式数据、路由或发布配置，未上线多语言站点或接入接口。

## 2026-12-26 · SEO 与 AI 搜索曝光核查

- 仅更新根目录 UPDATE_LOG.md，记录主站和海外镜像的首批 Google 后台数据，便于后续按网址复查。未修改页面、站长配置或部署，未提交索引。
- Search Console 默认三个月视图截至 12 月 24 日。主站图表 12 月 22–24 日分别展示 0、30、33 次，共 63 次，0 点击，平均排名 7。镜像根属性按 /whats-a-benchmark/ 筛选，12 月 13–24 日共 279 次，0 点击，平均排名 5.6。
- Google 生成式 AI 专项报告中，镜像项目首页 12 月 20 日、主站 /benchmarks/exploitgym/ 12 月 24 日各展示 1 次，均来自美国、0 点击。未将专项展示叠加到常规报告，不推断其他平台引用。
- 主站 Google 索引汇总更新至 12 月 20 日，0 已索引、13 已抓取未索引、1 被 noindex 排除。明细指向 SkillsBench，当前实测 200 且未见 robots meta 或 X-Robots-Tag 禁止索引。站点地图 12 月 24 日读取成功，发现 755 页。公网逐页检查均为 200、自指 canonical、单 H1 与单 JSON-LD，静态链接从首页可达其中 754 页，未找到通向 /compare/ 的路径。
- Bing 站长入口与帮助页面在内置浏览器均未呈现正文，本次无法核实最新 AI 引用或自然搜索数据。未沿用旧数据填补。

## 2026-12-26 · 六张评测卡完整 JSON 草案与离线对照

- 修改原因：用真实卡片直观检验 Phase 0 的身份、版本、任务、计量、评分、案例及权利分层，便于在编码前评审字段与冗余。
- 在 `docs/schema-phase-0/json-examples/` 新增 `before/` 和 `after/`。两目录各含 `harness-leaderboard.json`、`pipecat-stt-benchmark.json`、`3dsrbench.json`、`libero.json`、`gsm8k.json` 和 `arena.json`。前者保留原始字节，后者分别展示宏平均、多指标、视觉问答、机器人示范与单次运行、同题不同配置和历史偏好投票。新记录均为待复核草案。
- 同目录新增 `compare.html` 静态文档与 `README.md`，提供关键字段和完整 JSON 并排对照、字段归属及未核实项。新增 `docs/schema-phase-0/benchmark-json-examples.zip` 收纳 14 个文件。更新本说明。docs 目录沿用本地忽略规则。
- 验证：核对 6 个原文件副本、17 条样例 ID 与 raw、94 个来源和 451 次证据引用，检查 5 个媒体文件、3 个随附许可文件及 Pipecat 音频长度与摘要。在本机 Chrome 以 1440 和 390 像素宽检查布局和展开操作，12 份内嵌 JSON 与对应文件解析值一致。
- 影响：仅新增本地设计资料，不修改业务代码、正式内容、站点、审核记录或现行 Schema。未随包分发素材，未联网复核上游事实，未执行正式迁移。原有研究与说明文字按语义整合，不承诺逐句往返。

## 2026-12-26 · Phase 0 全量盘点与知识库重构方案草案

- 修改原因：先厘清一项事实的归属、版本、重复维护点与页面依赖，避免今后扩充任务类型或重采资料时误改其他内容。当前范围为正式数据架构，不设计小模型采集表。
- 新增根目录 `GLOSSARY.md`，定义评测、版本、条目、任务、资源使用、指标、运行、报告、案例、证据及展示范围等概念的边界。
- 新增 `docs/schema-phase-0/README.md`，说明评测与版本身份、可组合任务、数据计量、判分汇总、样例与素材、证据与公开决定、存储归属、更新冲突、扩展及分阶段迁移。记录参考资料和取舍。
- 同目录新增 `01-audit.md`、`02-consumers.md`，梳理作者文件、共享资源、校验、静态生成、页面使用、检索对比、图表和定制交互。新增 `03-fields.md`、`04-cards.md`、`05-samples.md`、`06-links.md`，逐项登记 288 行分支字段、702 张卡、1,226 条案例与 585 条关系及报告引用。
- 同目录新增 `07-code-map.md`、`08-checks.md`、`09-examples.md`，分别给出源码与测试检索线索、需要复核的资料与差异、真实卡映射示例及未来变更验收方法。更新本文件记录范围与结论。上述 docs 文档按仓库原规则仅保存在本地。
- 实测：当前 `npm run validate` 通过。702 张卡的公开摘要与详情往返全部一致。条目 ID、案例联合键及关系端点与清单吻合。1,087 处文档本地引用和表格列数检查通过。内存反例覆盖缺失图目标、别名冲突、未登记样例来源、手写权重重复、成员排序换题及 GSM8K 清单撤回。
- 影响：仅文档。未修改现有代码、源数据、审核记录、技能、原方案、生成目录或部署。未执行全量语义复核、新模型迁移、构建或页面实测。方案尚待评审。

## 2026-12-26 · 评审 Benchmark Schema v2 标准化方案

- 修改原因：核对底层重构能否保留既有事实和页面能力，减少采集、展示与后续更新之间的冲突。
- 修改文件：新增本地评审文档 `docs/reviews/2026-12-26-schema-v2-review.md`，按现有规则由 Git 忽略。更新根目录 `UPDATE_LOG.md` 记录本次结论和验证范围。
- 评审内容：核对任务输入输出、版本与关系、判分方式、成员案例归属、素材许可和审读指纹，列出真实卡片反例。建议采集候选与正式记录分离，保留一个采集主类型，按指标登记判法，导入时检查旧版本冲突和重复导入，先做全库字段去向盘点和独立原型。
- 验证：`npm run validate` 通过，覆盖 702 张公开卡、1,226 条样例、22 份报告。使用当前 Schema 在内存中分别构造权重不闭合、未登记引用、空白名称、HTTP 来源和样例状态矛盾，Zod 拒绝全部五例，直接导出的 JSON Schema 经 Python 验证均通过。建议复用同一套业务校验。
- 影响：仅新增评审意见和更新记录，未修改外部方案、正式技能、数据、审读记录、构建或前端。未实施 v2 迁移或测量小模型采集效果。

## 2026-12-24 · 新增十张跨模态、具身与记忆评测卡片

- 修改原因：按 AIHOT 候选中尚未落地的顺序，补充十张评测卡，覆盖连续视频计数、多机器人调度、铁路重排、语音合成、音频推理、机器人操作、端到端工作与智能体记忆。
- 修改内容：
  - 新增 `repcount-a`、`league-of-robot-runners-2024`、`displib`、`ztts2-eval`、`higgs-multilingual-eval`、`mmar`、`mmau-pro`、`remote-labor-index`、`agentforgetbench`、`robocoliseum-season-2`。
  - 每张卡补齐官方定义、任务合同、数据画像、访问与复用限制、指标方向、限制项、版本关系和来源；同时写入 `officialDefinition.overview`，不再另写代码级首屏说明。
  - 每张卡加入一条标明成员/边界、固定来源与许可的 record 样例；多模态与音频卡保留文本/元数据，不把参考音频或原题录音冒充模型输出。`sampleAccess` 保持 local，`reusePolicy` 对仍受第三方素材限制的卡片标为 restricted 或 unknown。
  - 生成十份字段级核验记录；审查数据后同步更新 `content/reviews`。
  - 独立复核后修正：DISPLIB 首发日期与年份、RLI 改用 Automation Rate 且四项均越高越好、ZTTS2 规模与 in-the-wild 路径、LoRR 主赛规模与 Start-Kit/PlanViz MIT、RepCount 的 val 前缀及固定 CSV 切分、MMAU-Pro 的 2025-08-19 日期、RoboColiseum 的 v2 引用。
- 影响范围：公开条目从 692 增至 702，样例从 1,216 增至 1,226；详情页仍使用通用组件，静态页面由 766 增至 776。

## 2026-12-24 · 修复六张榜单/指数卡与内容护栏

- 修改原因：六张 intake 卡把“榜单/指数/竞技场/报告”写成了“单个 benchmark 加一条成员数据”；Open ASR 的 WER 方向写反，Harness 停在 v0.1.16，部分案例没有音频/视频/原题，核验记录是批量模板。
- 修改内容：
  - 重写 `open-asr-leaderboard`、`higgsfield-arena-code-to-video-llm`、`aa-capability-indexes`、`factory-enterprise-intelligence-index`、`harness-leaderboard`、`epoch-automation-reports` 六张卡：补齐榜单定义、成员/权重、指标方向、版本与来源；移除无法核验的宣传/转述样例；Harness 改用 `composition` 连接 Terminal-Bench 2.1 与 DeepSWE 1.1；Epoch 改用官方完整 prompt 并标明单题分不是全榜。
  - 六张详情页首屏的长说明移入卡片 JSON 的 `officialDefinition.overview`；详情头部直接显示 overview，`benchmarkDetailIntros.ts` 不再为这六条硬编码。Open ASR 首屏显示三轨、12 个数据集、86 个系统、WER/RTFx 与私有轨。
  - 对照现有 `AA Multilingual Index`、`AA Speech-to-Speech Index v2.1`、`InclusionMed Index` 等卡，恢复 AA Capability Indexes、Open ASR、Factory EII 的成员样例（标题/说明明确标注成员，来源固定到 CSV、数据集版本或 Terminal-Bench commit）；Higgsfield 保持官方入口，Harness 保持组成案例，Epoch 保持真实案例。首屏说明保留。
  - 详情页固定拆分 `站内案例` 与 `样例获取` 两个 tab：`站内案例` 内按真实案例/组成案例/无站内案例空态显示；`样例获取` 始终展示 `sampleAccess` 的原因、状态与官方入口，并复用平台 `reader-section`/`reader-title` 的栏目标题间距。目录按钮按状态分别跳转，`样例获取` 不再作为第三种案例状态。
  - 样例记录的 `原始来源` 改为 `本条记录来源`，并移到 `数据与来源`，跟随当前样例更新；`样例获取` 始终保留官方入口按钮（不再按来源去重）；默认按钮文案改为 `查看官方入口`。
  - 新增 `src/content/metricDirection.ts` 与 `src/content/sampleMedia.ts`，接入 `entrySchema`：拦截 WER/延迟/credits 方向写反、听/看媒体却没有附件。
  - `scripts/new-card-review.ts` 拒绝模板化的核验位置/结论；六份 review 改为字段级具体证据。
  - 新增 `tests/guardrails.test.ts`、`tests/leaderboard-cards.test.ts`，并在 `tests/content.test.ts` 增加模板核验回归；更新 `docs/CONTENT_MAINTENANCE.md` 的榜单/指数写法。
- 影响范围：公开条目仍为 692 条；六个详情页的样例/评分/版本内容变化；后续新卡会受方向、媒体和核验模板校验。

## 2026-12-23 · 添加百度搜索资源平台所有权验证标签

- 修改原因：完成 `https://benchmark.wplus.top/` 在百度搜索资源平台的站点验证。
- 修改文件：`index.html`。
- 修改内容：在 `<head>` 中加入 `<meta name="baidu-site-verification" content="codeva-dBZs9vyNd7" />`。

## 2026-12-23 · 为 benchmark.wplus.top 接入 IndexNow 与 Traefik 301 永久重定向

- 修改原因：补齐独立域名主动推送与永久 HTTPS 重定向，并清理闲置的 `TCR_PASSWORD` GitHub Secret。
- 修改内容：
  - `.github/workflows/deploy-cn.yml`：在 `rsync` 部署成功后复用 `scripts/indexnow.ts` 通知 `https://benchmark.wplus.top/`（独立缓存键 `indexnow-cn-ownership-v1` 与快照 `indexnow-cn-accepted`，不与 GitHub Pages 冲突）。
  - 服务器 `/data/coolify/proxy/dynamic/benchmark-redirect.yaml`：为 `benchmark.wplus.top` 添加 `http → https` 的 `301 Moved Permanently` 热加载规则（排除 `/.well-known/acme-challenge/`）。
  - 已删除不再使用的 GitHub Secret `TCR_PASSWORD`。

## 2026-12-23 · 国内站改为 Coolify nginx:alpine 挂载 + GitHub Actions 增量 rsync 部署

- 修改原因：实测 `dist` 达 163 MB（2,858 个文件，含大量视频/高清图片），单层整包推送到广州 TCR（10 分钟超时）或从上海拉取 GHCR（2 分钟卡死）均过于缓慢；参考同机 `trivios-brouter` 的 `/srv/...` bind mount 模式，彻底摆脱 `benchmark-seed` 与跨境整包传输。
- 修改与新增：
  - 服务器：创建 `/srv/benchmark/dist`（从现有容器本地拷贝打底）与 `/srv/benchmark/nginx.conf`；在 Coolify 将 `whats-a-benchmark` 切换为官方 `nginx:alpine` 镜像并挂载上述两条路径（`AutoDeploy` 关闭，域名/HTTPS/日志仍由 Coolify 管理）。
  - `.github/workflows/deploy-cn.yml`：保留完整 Git 历史（`fetch-depth: 0`）构建 `BASE_PATH=/ SITE_URL=https://benchmark.wplus.top`，改为通过专用部署密钥增量 `rsync` 同步 `dist/` 与 `nginx.conf`。
  - 删除不再使用的 `Dockerfile` 和 `.dockerignore`。
- 影响范围：后续推送 `main` 仅增量传输变动文件，无需重启容器即可生效；`sitemap.xml` 的 `<lastmod>` 完整恢复。不影响 `trivios-app`、`trivios-brouter` 和 GitHub Pages 镜像。

## 2026-12-23 · 将国内站镜像仓库从 GHCR 切换至腾讯云 TCR 个人版

- 修改原因：上海服务器实测拉取 `ghcr.io` 大镜像层超过 2 分钟无进展；同城访问腾讯云 TCR 个人版（`ccr.ccs.tencentyun.com`）握手仅 `0.07s`。
- 修改文件：`.github/workflows/deploy-cn.yml`。
- 修改内容：镜像目标改为 `ccr.ccs.tencentyun.com/wplus/whats-a-benchmark`（公有仓库），推送凭证读取 `TCR_PASSWORD`（用户名默认 `100005993097` 或读取 `TCR_USERNAME`）。

## 2026-12-23 · 切换国内站为 GitHub Actions + GHCR 镜像构建

- 修改原因：Coolify 原先依赖本地种子镜像 `localhost/benchmark-seed:d9dcedd`，每天 08:00 被 `force_docker_cleanup` 误删导致 Webhook 部署持续失败（`503 Service Unavailable`），且浅克隆导致 `sitemap.xml` 缺少 `<lastmod>`。
- 新增文件：
  - `.github/workflows/deploy-cn.yml`：使用完整 Git 历史（`fetch-depth: 0`）在 GitHub Actions 构建 `BASE_PATH=/ SITE_URL=https://benchmark.wplus.top`，推送 `ghcr.io/whiteplusms/whats-a-benchmark:latest` 与短 SHA 标签，并在配置 `COOLIFY_WEBHOOK` 时自动触发 Coolify 部署。
  - `Dockerfile`：基于 `nginx:alpine-slim` 仅打包成品 `dist` 与 `nginx.conf`。
  - `nginx.conf`：开启 `charset utf-8;`、`gzip`、`absolute_redirect off;`、`404.html` 错误页与 `/assets/` 30 天不可变缓存。
  - `.dockerignore`：仅发送 `Dockerfile`、`nginx.conf`、`dist` 到构建上下文。
- 影响范围：不改动 `.github/workflows/pages.yml`（GitHub Pages 镜像照常运行）。

## 2026-12-23 · 添加 Google Search Console 所有权验证标签

- 修改原因：在 Google Search Console 为 `https://benchmark.wplus.top/` 完成 URL 前缀属性验证。
- 修改文件：`index.html`。
- 修改内容：在 `<head>` 中加入 `<meta name="google-site-verification" content="OOBOAsvb15QRqSIc1RcsbVp9JeEK3yfBgZlYPkezpXw" />`。
- 备注：复测 `github.io` 已生效 `<html lang="zh-CN">` 与 `/llms.txt`（200）；`benchmark.wplus.top` 暂未更新，需确认 Coolify 构建状态。

## 2026-12-23 · 将 README 在线访问主入口切换至 benchmark.wplus.top

- 修改原因：集中外链信号到独立域名主站，同时保留 GitHub Pages 作为海外镜像入口。
- 修改文件：`README_ZH.md`、`README.md`。
- 修改内容：顶部在线访问栏与文内示例/目录/研究链接统一指向 `https://benchmark.wplus.top/`，并在顶部标注 `https://whiteplusms.github.io/whats-a-benchmark/` 为海外镜像。

## 2026-12-23 · 第一期基础 SEO 修复（统一 lang、预留 CANONICAL_URL、生成 llms.txt）

- 修改原因：修复首页与非详情页 SSG 渲染为 `<html lang="en">` 的问题；为后续主域名收口预留完整的 `CANONICAL_URL` 身份开关；自动生成 `llms.txt` 并同步产物校验白名单。
- 修改文件：
  - `src/lib/pageHead.ts`：`pageHead()`（含 `noindex` 分支）统一返回 `htmlAttrs: { lang: "zh-CN" }`；站点身份根域名改为 `resolveSiteUrl(VITE_CANONICAL_URL || VITE_SITE_URL)`，默认未设置时与原行为一致，开启时统一 `canonical`、`og:url`、`og:image` 与 JSON-LD 身份标识。
  - `src/views/DetailView.vue`：移除重复的 `useHead({ htmlAttrs: { lang: "zh-CN" } })`。
  - `vite.config.ts`：注入 `import.meta.env.VITE_CANONICAL_URL`（读自 `process.env.CANONICAL_URL || ""`）。
  - `scripts/postbuild.ts`：新增全站 `<html lang="zh-CN">` 断言；`canonical`/`og:url`/JSON-LD 校验对齐 `canonicalRoot`；设置 `SITE_URL` 时生成 `dist/llms.txt`。
  - `scripts/verify-public-output.ts`：构建白名单加入 `llms.txt`。
  - `tests/discovery.test.ts`：新增 `pageHead` 的 `zh-CN` 语言属性回归测试。
- 影响范围：默认构建模式下两站仍各自保持独立 `canonical`；全站 HTML 语言属性统一为 `zh-CN`；设置 `SITE_URL` 时额外输出 `llms.txt`。未修改线上 DNS、Coolify 或 GitHub Actions 配置。

## 2026-12-23 · 在 main 最新单栏阅读页增加无 walkthrough 导读兜底（本地预览，未上线）

- 修改原因：基于远程最新 `main`（`e7ee382`，含 #180 新版单栏阅读页重构），让未编写 `walkthrough` 的样例先呈现中文导读和结构化输入/输出卡片，长原题默认折叠预览并可展开。
- 修改文件：`src/components/SampleViewer.vue`、`src/styles/sample-viewer.css`。
- 修改内容：
  - 未配置 `walkthrough` 的样例统一启用 `lesson-linear` 单栏上下布局，不再退化为左右分栏或整屏英文墙。
  - 顶部复用 `current.explanation` 作为中文导读，并复用 `item.taskContract` 的 `input`/`output` 渲染「模型拿到什么 / 需要交付什么」双栏卡片。
  - 原题超过 300 字符或 8 行时默认收起预览（`max-height: 156px` + 渐隐遮罩），提供「展开完整原题 / 收起完整原题」按钮；切换案例自动重置。
  - 底部 `lesson-guide` 避免重复显示已上移的 `explanation`。
- 影响范围：仅影响无 `walkthrough` 的样例阅读态；已有 `walkthrough` 与 `*Pilot.vue` 的精修样例保持原样，未修改任何内容 JSON，未提交、未推送。
- 顺手修复：`src/components/SampleWalkthrough.vue` 中 `.task-original` 原先只有 `padding-top: 15px` 缺少 `padding-bottom`，导致「查看来源节选」文字紧贴下方分隔线；现改为 `padding: 14px 0;`（最后一项 `padding-bottom: 0;`），使上下间距对称。
- 全面核查全站 `.vue`/`.css` 中 `border-top` + `padding-top` 与 `<details>` 规则：无其他相邻 `<details>` 贴线问题；另发现 `SampleWalkthrough.vue` 的 `.task-checks` 缺少下边距，导致「怎样才算完成」与下方插槽图示（如 SWE-bench Verified 图注）紧贴，已补 `margin: 0 0 22px;`。

## 2026-12-22 · 接入 VibeFriends 作品数据统计

- 在 Vue 3、Vite 与 Vite SSG 共享的 index.html 页头加入一份 VibeFriends 延迟加载脚本，供站点页面统计访问数据。作品 ID 和浏览器接入标识仅通过脚本的 data 属性传递，目标 Origin 为 https://benchmark.wplus.top。
- UPDATE_LOG.md 记录接入范围与发布结果。本次代码改动限于共享页头，沿用主分支触发的 Coolify 自动部署。
- 本地生产构建通过。逐份解析 760 份 HTML，其中 757 份页面（含 404）各有一个位于 head 内的统计标签，3 份立即跳转的 HTML 保留原样。
- PR #182 的 Validate PR 和 GitHub Pages 流水线通过，合并提交为 e7ee382。Coolify 首次自动发布因本地基础镜像缺失失败。校验备份后恢复 localhost/benchmark-seed:d9dcedd，按原配置重试该提交，部署 26mpdjth636zzimtyoctumqa 完成。
- https://benchmark.wplus.top/ 返回 HTTP 200，共用页头中的脚本成功加载。使用普通 Chrome 打开正式首页，浏览器的访问统计请求收到 HTTP 204。

## 2026-12-20 · OSWorld 2.1 单页搜索实验

- 基于主分支 6f35cb7 单独发布 OSWorld 2.1。实验统计从新版被重新抓取后开始，计划 2027 年 1 月 3 日复查。
- src/content/osworld21.ts 新增详情专用文案。src/content/benchmarkDetailIntros.ts 为该页接入首屏提问和评分简介。src/lib/pageHead.ts 仅为此 ID 改写网页标题、搜索和分享摘要、结构化描述，避免影响目录卡片、站内搜索和对比数据。
- src/views/DetailView.vue 在授权说明前展示 Epoch AI 复查的第 094 题、百分制换算、平均得分与严格完成率区别、官方版本更新及链接，段间距限定在该案例内。首次 PR 布局测试发现公共间距和吸顶异常，已将样式移入 src/styles/detail-reading.css，保持 DetailView.vue 与 GuideView.vue 引入公共阅读变量的样式块序号一致。保留原始资料访问限制，未取得或转载受限题库。scripts/sitemap-dates.ts 单独跟踪这份新增文案的提交时间。
- UPDATE_LOG.md 记录基线和验证。347 项测试及类型检查、构建通过。比对 760 份 HTML 的可见文字、链接、元信息和结构化数据，仅目标页变化，共享资源哈希会变化。设置 SITE_URL 后复跑构建收尾，与线上地图比对 755 条地址一致，仅该页 lastmod 更新。Chrome 375 和 1440 像素下均无横向溢出。
- Bing 12 月 14–17 日 Web 基线为 21 次展示、0 点击、平均排名 6.95。12 月 15–17 日 AI 样本未列出该页。建议按同一网址比较被重新抓取前后各 14 个完整日的展示、点击、点击率、排名和 AI 引用，Arena 仅作同期参照。多项改动一起上线只能评估整体表现。

## 2026-12-20 · 补充指南独立挂载的回归依据

- `artifacts/2026-12-19-detail-reader/QA.md` 记录 GitHub 发现的相对样式导入问题、两页改用外部样式块的原因和 13 项本地复测结果，保留原始失败链接。

## 2026-12-20 · 通过 Vue 样式区引入共享阅读变量

- `src/views/DetailView.vue`、`src/views/GuideView.vue` 将共享 CSS 的脚本导入改为两页各自的非 scoped 外部样式块。GitHub 验证发现独立挂载测试直接编译 Vue 脚本，无法从内存地址解析相对 CSS。按已有视图样式组织方式加载，保留公共变量、案例独立性和原测试断言，未改测试加载器。

## 2026-12-20 · 记录三项架构修订和最终复核结果

- `artifacts/2026-12-19-detail-reader/QA.md` 增加跨页对照、独立加载实验、锚点顺序及高亮重启的检验结果，注明全库对照和最终测试对应的提交、截图采样差异及模拟设备范围。工程规范和需求审核均回查到 `dc988b0`，无遗留项。此步骤只改文档。

## 2026-12-20 · 按从外到内顺序打开资料，并验证重复点击的提示重启

- `src/lib/anchorTarget.ts` 按开发规范先收集目标所在的折叠层，再从最外层打开至目标，替换基线的由内向外顺序，保持最终展开状态、聚焦和滚动位置。
- `tests/browser/layout.test.ts` 用浏览器的属性变化记录验证外层资料先于内层定位打开，刷新后仍定位到同一链接。暂停首次高亮，再次点击时确认旧动画被取消并出现新的高亮，避免把自然结束误作重新启动。

## 2026-12-20 · 稳定指南间距的测量时机

- `tests/browser/layout.test.ts` 仅在应用挂载后的指南节点读取计算样式。消除静态节点被替换时偶发的空读数，不延时、不放松间距断言。

## 2026-12-20 · 明确跨页回归和阅读模块归属

- `artifacts/2026-12-19-detail-reader/SPEC.md` 记录样式引入、页面范围、滚动调度及锚点处理的分工，便于后续扩展。`tests/browser/layout.test.ts` 分别用独立页面检查两档宽度，增加文档加载时间断言，防止刷新页面意外清除样式导致误判。

## 2026-12-20 · 隔离指南间距、阅读变量和锚点定位

- `src/styles/detail.css` 给两档案例区间距限定 `.detail-page`，避免从详情页站内进入指南时给同名 `#samples` 多加 19 或 14 px 顶部内距。详情各自保留原值。
- `src/views/DetailView.vue`、`src/views/GuideView.vue` 显式引入公共阅读变量。`src/styles/sample-viewer.css` 删除间接导入，`src/styles/reader-tokens.css` 说明加载归属。案例尚未渲染时导航、标题和评分也能取得原有变量。
- `src/lib/anchorTarget.ts` 集中处理折叠项展开、详情引用聚焦、重复定位时取消上次高亮、显示 2400 ms 的提示及滚动偏移。`src/main.ts` 只负责调度定位，保留原等待、取消、历史恢复、换题和跨页滚动策略。`src/lib/deferredDetailAnchor.ts` 移除原偏移函数，专注就绪与恢复判断。

## 2026-12-20 · 补充跨页间距和引用定位的回归用例

- `tests/browser/layout.test.ts` 对照直接访问指南和从详情站内跳转两种路径，分别在 1360、390 px 检查指南间距，并锁定详情原有 19、14 px 顶部内距。扩展来源直达、重复点击和刷新用例，检查焦点与单个高亮动画，另检查内层引用的链接焦点。

## 2026-12-19 · 记录公共样式重构的独立复审与浏览器对照

- `artifacts/2026-12-19-detail-reader/QA.md` 分别记录工程规范、需求符合性两轮检查及失效样式清理回查。两位独立审核者确认至 `b16fa65` 均无遗留项，保留初版详情改造的历史记录。
- 记录 681 页在 1,440 组卡片与宽度组合下的默认和展开状态，以及 301 个页面 667 次切题的双宽度对照。所测布局均一致。列明 36 项本地 Chrome 测试、定稿边缘像素及图片重复采样波动，区分各次构建和验收的覆盖范围。本步骤仅修改文档。

## 2026-12-19 · 删除图解内已失效的移动端选择器

- `src/styles/roboquest-pilot.css` 移除 `.image-action > span` 隐藏规则。公共图片按钮已不再渲染该文字节点，全库检索未发现其他调用。删除此规则不会改变图片、图注或放大按钮的显示。

## 2026-12-19 · 还原来源标题的悬停下划线

- `src/styles/reader-tokens.css`、`src/styles/detail-reading.css`、`src/components/SourceList.vue` 共用 `--reader-underline-offset`。将鼠标移到来源标题时原本的 3 px 下划线偏移由浏览器默认值恢复，仍仅标题文字带下划线。
- `tests/browser/layout.test.ts` 在引用跳转后真实悬停，检查下划线与距离。`src/components/SampleViewer.vue` 同时简化短题名返回条件和模板换行，不改变选择器行为。

## 2026-12-19 · 独立复核后统一图组、边框和章节判断

- `src/styles/roboquest-pilot.css` 删除会覆盖公共图组的三列与单列旧规则。切换到第二例仍沿用 `SampleMedia.vue` 的两列排版，普通卡片不需要按名称适配。
- `src/styles/reader-tokens.css` 增加 `--reader-border-width`，`src/styles/detail.css`、`src/styles/detail-reading.css`、`src/styles/sample-viewer.css` 让导航预留高度和内外圆角随真实边框变化，默认仍为 1 px 边框。删除窄屏选择框的重复字号。
- `src/composables/detailReading.ts` 以顶栏与导航实测高度直接加 46 px 计算高亮与折叠判断线。锚点留白只控制滚动落点。`artifacts/2026-12-19-detail-reader/SPEC.md` 明确两个独立规则。
- `src/components/BenchmarkDetailHeader.vue` 合并审核行最小高度，删除从未生效的 22 px。`src/components/SampleViewer.vue` 用同一个短题名计算结果决定是否显示题名、案例前缀及紧凑排版。
- `tests/browser/layout.test.ts` 将边框改成 3 px 检查内外圆角，将锚点留白改成 30 px 检查高亮边界，并验证切到第二例后的双列图组。

## 2026-12-19 · 统一纯图组与混排案例的图注节奏

- src/components/SampleMedia.vue 将前两份材料中的图片组合间距与纯图网格分开。旧版混排条目中，第二份为图片时图注和组尾保持紧凑。恢复该通用规则，防止视频或附件使正文增加 23 至 29 px，保留标题与原始顺序。
- tests/browser/layout.test.ts 增加纯图组四列到两列以及视频与图片混排的图注、末尾留白和列数断言。

## 2026-12-19 · 补充公共样式的维护及验收规范

- artifacts/2026-12-19-detail-reader/SPEC.md 第 6 节记录基础变量、阅读变量、组件私有样式的职责和修改入口，明确禁止按评测 ID 或截图坐标定位，补充原生断点及滚动定位的验收方法。
- 在正式页面临时覆盖字号、内距、圆角及顶栏和导航高度，公共样式传播与锚点补偿检查通过。测试使用短视口保证目标有足够的页尾空间，不改变产品页面。

## 2026-12-19 · 统一详情和案例的设计变量及组件样式

- src/styles/tokens.css、base.css、layout.css 补齐全站文字与间距级别，页眉和菜单共用顶栏高度。新增 src/styles/reader-tokens.css，由 sample-viewer.css 随详情或指南加载，统一阅读字号、行距、分隔线、圆角及内容留白，保留定稿中不同职责的视觉尺寸。
- src/components/BenchmarkDetailHeader.vue、DetailNavigation.vue、SourceList.vue 接管各自的标题、发布信息、吸顶导航和出处排版。src/styles/detail.css、detail-reading.css 移除重复覆盖和单独的锚点偏移值，合并窄屏规则，统一折叠行、正文和评分样式。
- src/components/SampleViewer.vue、SampleMedia.vue、src/styles/sample-viewer.css 根据短题名和媒体类型决定布局，图片组与放大按钮由媒体组件负责，保留完整的图片描述与来源。src/styles/swe-bench-pilot.css 接管图解内部图注，公共组件不依赖具体评测。
- src/composables/detailReading.ts、src/lib/deferredDetailAnchor.ts 以顶栏与导航的实测高度更新定位线，原生锚点、路由和章节高亮共用计算结果。清理旧的固定高度补偿，保留定稿的章节和页底判断容差。
- tests/browser/layout.test.ts 增加变更变量后不同区块同步更新、吸顶高度变化后跳转引用与批量展开的实测。此次变更以 a34190d 为基线，未修改卡片数据、原文、许可或媒体文件。

## 2026-12-19 · 补充目录跨断点回归证据

- artifacts/2026-12-19-detail-reader/QA.md 补充 Linux 校验失败链接、筛选栏缺失时 190 / 743 px 的前后宽度和十轮无等待复测。更新 CSS 包体数据与本机 31 项浏览器全通过结果。重建完整静态站后，三张详情页截图连续两次逐像素差异均为 0。

## 2026-12-19 · 修复从手机切回桌面时目录正文短暂挤入筛选列

- GitHub 校验 50498924878 的第 16 项在 1024 px 的媒体列表报告 AA-3D 三处裁切。本地连续测量复现 46 / 0 / 219 px 的卡内列宽。CSS 已进入双栏时，matchMedia 监听尚未恢复筛选栏，网格自动放置会把结果挤进 190 px 的第一列。
- src/styles/catalog.css 将结果区固定到最后一列。tests/browser/layout.test.ts 模拟筛选栏暂未挂载，断言结果区宽度不变。保留原来逐卡逐档检查，未增加等待或放宽容差。

## 2026-12-19 · 记录详情页复原验收与独立评审

- artifacts/2026-12-19-detail-reader/QA.md 新增正式构建与定稿的尺寸、逐像素差异和重复截图波动，记录两位独立评审的发现、修复与回归，标明桌面 Chrome 模拟触屏和本地子路径预览的验证范围。PLAN.md、SPEC.md 更新实施状态并链接验收结果，开发清单保留为后续回归步骤。
- 最终代码构建还原 681 张卡、755 个静态页和 404。347 项自动化测试、30 项浏览器测试通过。全量检查 1,209 条自有案例、34 次成员案例展示和 233 项附件，逐项核对 218 张卡的版本关系及引用。三张成品在最后一次截图与原基准文件逐字节相同。

## 2026-12-19 · 修复 WorldArena 画面无法在 Chrome 解码

- content/benchmarks/worldarena.json 的两条案例改用 H.264 播放文件，三段图注明确标明转码。保留原始采集数据、样例编号、官方链接、许可、核验说明与文件大小记录，未用原型副本。
- 在 content/assets/videos/ 中从原始 MP4V 本地转码新增 worldarena2-clean-table-ep0-h264.mp4、worldarena2-insert-cam-high-h264.mp4、worldarena2-insert-tactile-h264.mp4。FFmpeg 9.0.2 使用 libx264、CRF 17、fast、yuv420p、faststart。原文件保留。逐段解码前后均为 562 / 696 / 696 帧，分别为 640×480、640×480、400×700，时长未变。
- tests/browser/layout.test.ts 对支持 H.264 的浏览器增加双案例三段视频加载与播放回归。缺少系统解码器时单独记录跳过，避免把格式兼容性错误当成来源缺失。

## 2026-12-19 · 保持首页按需加载

- 在独立的主线构建和 PR 预览中核对浏览器请求。src/main.ts 改从 src/lib/deferredDetailAnchor.ts 复用定位高度计算，src/composables/detailReading.ts 保留详情视图独有的 Vue 状态与监听。避免首页因入口静态导入详情组合函数而拆出额外的 Vue 运行时请求。

## 2026-12-19 · 按工程与需求两轮独立审查修复详情阅读

- src/composables/detailReading.ts 监听路由锚点，处理页底滚动位置相同的章节跳转。src/components/SourceList.vue 移除内层开关对路由的绑定，由引用定位统一开合，避免换题后来源被关闭。
- src/components/DetailScore.vue 在每项版本关系旁保留完整依据，不因任务说明或版本变化引用过同一文献而省略。src/lib/scoreParagraphs.ts 独立处理长指标分段，DetailData.vue 整理导入顺序。
- src/components/SampleViewer.vue 对没有参考答案的普通案例恢复整理、节选、公开记录三类说明，保留专项说明、具身及步骤例的处理。SampleRecord.vue 为原始数据保留可关联的容器，仅展开时渲染原文。DetailNavigation.vue 补齐全局按钮关联目标与展开状态。
- src/styles/sample-viewer.css 替换无效的嵌套 :has()，431 至 700 像素无独立短名的多例可并排。src/views/DetailView.vue 仅在详情加载 detail.css、detail-reading.css，src/styles/main.css 移除全站导入，shared.css 继续供术语等页面使用面包屑。detail.css 和 sample-viewer.css 删除失效选择器。
- tests/detail-resources.test.ts 覆盖 165 字、85 字分段边界和全库说明还原。tests/browser/layout.test.ts 对照完整关系引用，实测切题、页底定位、缺答、断点、控件关联和图解结果。tests 下 gsm8k、human-eval、mmlu-pro、mmmlu 对应的四个 -experience.test.ts 删除重复匹配模板源码的断言。

## 2026-12-19 · 修正手机长引用与图注排版

- src/components/CitedText.vue 在窄屏先把句尾及引用当作整体，只有超过可用宽度时才允许内部换行。修复全量手机检查中 15 张卡展开详情后出现的横向滚动。
- src/styles/sample-viewer.css 对齐定稿图注行高和图片放大按钮，消除桌面与手机默认态的累计高度差。tests/browser/layout.test.ts 增加 τ²-Bench 的 320、390、768 像素展开回归。

## 2026-12-19 · 同步阅读模式的卡片说明与核验记录

- content/benchmarks/ 下列 58 个同名 JSON 中，更新了 50 处样例说明、13 处解读、3 处许可范围的界面措辞、2 处核验说明和 2 处任务导读。删除已下线的作答或展开答案提示，保留任务、原始记录、标注、附件和许可实质。
- aa-lcr、aa-personalitybench、aishell-4、alignbench、anli、arena-hard-v2、arena、audio-decision-bench、banking77、benchcad、big-finance-benchmark、browsecomp、chartqapro、chess-puzzles、clinc150、compmat-bench、contractnli、crossmodal-3600、cruxeval、dayjob-tax、decision-lcr、deepresearch-bench-ii、drop、facts-parametric、finsearchcomp、fleurs、frontierscience-research、harvey-lab、hover、hscodecomp、human-eval、humanitys-sixth-sense、ifmtbench、imo-answerbench、imo-proofbench、longbench-v2、maeb、matharena-brokenarxiv、medguardbench、mentalhealthbench、mmau、mmmlu、nisqa-speech-quality-corpus、ocrbench-v2、omni-extract-bench、pope、roboflow-vision-evals、roboprocessbench、screenspot-pro、simplebench、small-overlapping-speech-bench、squad、textvqa、ui-vision、voice-arena-dictation-bench、wildasr、winogrande、workspace-bench-lite。
- content/reviews/roboprocessbench.json 同步新版 sampleAccess.reason。逐字段比对七项主张，仅该 UI 说明发生变动。用本地 T11 两条记录核对 C Pull、D Release 及每题四帧图像的浏览器解码后，更新核验指纹。保留原来源核验日期和事实证据，未重新审计外部论文。
- 按主线逐字段核对，本批与短题名批次合计涉及 64 张卡，样例 ID、原题、选项、答案、原始数据、媒体、记录来源与许可文件均无变化。npm run validate 通过。

## 2026-12-19 · 按定稿替换详情与案例阅读流程

- src/views/DetailView.vue、src/components/BenchmarkDetailHeader.vue、DetailNavigation.vue、DetailScore.vue、DetailData.vue 重组为标题加案例、评分解读、数据与来源三段。保留独立标题行、站点操作与归档提示，把任务、版本、指数组成、许可、核验范围和引用编排到对应段落。使用中文页面语言保持出处编号字体一致。
- src/composables/detailReading.ts、src/lib/detailResources.ts、src/main.ts 负责跟随滚动高亮、正文批量开合、位置补偿、资源排序和引用定位。复用原编号、加载就绪逻辑和取消机制，保留资料集合中未列入来源的链接。
- src/components/SampleViewer.vue、SampleRecord.vue、SampleMedia.vue、SampleWalkthrough.vue、src/composables/sampleViewer.ts、src/lib/sampleLocation.ts、src/views/GuideView.vue、src/content/guideExamples.ts 改用原位展开记录与许可、参考结果和解读，移除通用作答状态。多例用前后按钮与原生选择框，保留单例、失效 ID 恢复、媒体重试和借用成员的地址。删除 src/lib/samplePickerLabel.ts，题名不再按显示宽度截字。
- src/content/interactivePilots.ts 及 src/components/ 下 ArcTask.vue、Gsm8kPilot.vue、Gsm8kScene.vue、MmmluPilot.vue、MmmluScene.vue 移除过时的全局揭示分支，保留各图解自己的交互与题号约束。src/styles/ 下 detail.css、detail-reading.css、main.css、sample-viewer.css、mmmlu-pilot.css 和 motion.css 替换旧导航、题目和资源布局，清理不再挂载的样式。
- tests/ 下 sample-viewer、sample-viewer-lifecycle、sample-location、sample-properties、arc-experience、bfcl-experience、gsm8k-experience、human-eval-experience、mmlu-pro-experience、mmmlu-experience、roboquest-experience、concrete-task-evidence 对应 .test.ts 文件更新结果、原始数据、图解、草稿及真实案例断言。新增 detail-resources.test.ts 检查资源、片段、所有本地样例 ID，扩充 browser/layout.test.ts 的切题、历史、引用、单例和指数测试。

## 2026-12-19 · 补齐多案例选择框短标题

- 在 content/benchmarks/ 下的 aa-multilingual-index.json、arena-vision.json、bigym-2.json、ladder.json、mmlu-pro.json、small-overlapping-speech-bench.json、terminal-bench-science-0-1.json 按原型补充 37 个 shortTitle。使用卡片和记录 ID 匹配，避免不同题目在选择框中显示相同的截断文字。
- 逐文件回读验证仅增加短题名，未改变顺序、完整标题、原文、答案或许可。npm run validate 通过，681 张卡、1,209 条案例、22 份报告。

## 2026-12-19 · 评测详情页定稿与重构基准

- 在 artifacts/2026-12-19-detail-reader/ 增加 PLAN.md、SPEC.md 及 desktop.png、mobile.png、expanded.png，分别记录三段式详情页的重构步骤、交互与排版约束、桌面及手机默认态和展开态。三张截图均来自定稿原型，可用于比对成品，不参与站点构建。
- 基于主线 4a74011 的 681 张卡和 1,209 条自有案例实施。定稿原型只有 670 张卡，不把离线快照当成正式内容源。

## 2026-12-19 · PR #178 终审修订及四项案例改进

- content/brands.json 和 content/assets/logos/casia.png 改用中国科学院自动化研究所官网 ia_logo.png，核对下载文件与原件一致。PureDocBench 沿用 casia 引用，在 Chrome 中验证白色所名在原蓝底上完整可见。
- 以下卡片均位于 content/benchmarks/。finebench.json 移除题面中的演奏线索，robofac.json 恢复原顺序的五个候选步骤，避免标题与题面泄露答案。lohosearch.json 根据论文附录 D 重新整理三条线索，按题目要求以专辑名作答，检索过程放入解析。everydaybench.json 用购物、租房和 API 价格比较说明任务范围。robointer-vqa.json 改为按时间抽帧。
- aa-3d-v2-0.json 和 aa-3d.json 统一展示官方名称 AA-3D v2，沿用原卡片 ID 和路径。旧版举重案例的入评规则引用改为首发文章，保留其他案例内容和作品链接。
- miplib-2017.json 以 rail01 的 x1 系数计算目标值和两条等式的变化。pcbworld-bench.json 用 ProtoFlow 的 D3-A 0034 号板实测记录代替假设违规，分别比较走线长度、过孔和通过条件。chexpert.json 区分论文图 1 的预测概率和独立测试集的专家标注，增加第 3、第 6 条记录的五项标签对照，省去检查标识。
- roboprocessbench.json 改用两条可复原的正式 T11 题目。移除带答案的 content/assets/images/roboprocessbench-gear-878.jpg，新增同目录 roboprocessbench-005093-{197,200,203,206}.jpg 和 roboprocessbench-005094-{566,569,572,575}.jpg。对照 REASSEMBLE 录像 2025-01-10-15-39-56 的手部相机、时间戳和动作分段，按原题索引抽帧，标明 CC BY 4.0、作者和转存方式。两题均可选答后查看参考答案。
- content/reviews/ 中上述 10 张新卡的同名 JSON 同步更新字段证据与内容校验值。全站保持 670 张卡，案例由 1,194 增至 1,196。未改动应用组件及评测程序。

## 2026-12-19 · PR #178 独立复核后补齐案例与 MIPLIB 2017

- 在 content/benchmarks/ 和 content/reviews/ 新增 miplib-2017.json。确认传统求解器有同类条目后，收录 240 个实例的基准集。用 rail01 原始模型复算二元变量与约束数量，结合参考解解释可行性和最优性。content/brands.json 记录联合工作组成员 ZIB 的来源，content/assets/logos/zuse-institute-berlin.svg 保留其官网标识。
- 复核本次已新增的 26 份 content/benchmarks/ 同名 JSON，调整副标题、题面、出处和评分说明，区分原题、中文转述、论文演示和作者标注。content/reviews/ 同步更新 26 份同名核验记录，便于逐字段追溯。
  - qivd、mtedx、finebench、liveav-bench、puredocbench、fr-bench-pdf2md 对齐题号、翻译、画面时间标记及文档页码。finebench 使用能直接核对动作的原图链接。
  - video2world、scan-anything-1-0、bench2dex、handson、univtac、dexjoco、vla-replica、robofac、roboprocessbench、robointer-vqa、roborefit 分清任务、场景、观察和执行结果。核对作者示例、动作顺序和判定条件。新增 content/assets/images/roboprocessbench-gear-878.jpg 展示作者公开的装配图卡，注明含答案、出处和 CC BY 4.0 署名。
  - everydaybench、chexpert、pcbworld-bench、lohosearch、backofficebench、rewardbench-2 补充可核对的题目线索、标签与评分范围。将论文示例和实际测试记录分开说明。仅概述受限内容。
  - harvey-lab-2-0、livebench-2-0、aa-3d-v2-0 说明律师偏好与评分模型的分工、七类权重与单题要求、交互作品性能门槛。同步修订 harvey-lab、livebench、aa-3d、arena-agent、arena-webdev、aa-decision-index-v2-1 六张原卡的版本说明、来源和评分口径，保留已有案例。
- 第二轮复核后，aa-3d.json 改用首发文章及官方差异表说明旧版。roboprocessbench.json 明示图卡编号未匹配正式评测记录。pcbworld-bench.json 区分确定性、随机及语言模型的运行次数。miplib-2017.json 引用 RIFT 对全部 240 个实例的智能体实验，说明时限、目标差距和系统级结果的适用范围。同步更新相应新卡的字段核验及 rewardbench-2.json 四份候选回答的中文摘要。
- 本次 PR 累计新增 24 项评测和 3 张独立版本卡、28 个案例、19 个标识与 2 张案例原图。站点共 670 张卡、1,194 个案例。未改变页面组件和评分程序，未重跑第三方模型评测。

## 2026-12-19 · 新增 23 项评测、3 张独立版本卡，更新 3 项现有评测

- 对照 12 月 18 日候选资料与发布方原件，在 content/benchmarks/ 为下列 ID 各新增一个同名 JSON。每张卡给出任务、输入输出、数据规模、访问与复用条件、评分、局限和一个可追溯案例。MIPLIB 2017 继续暂缓。
  - 视听与文档类包括 qivd、mtedx、finebench、liveav-bench、puredocbench、fr-bench-pdf2md。区分实时答题时机、离线翻译、帧级动作、公开示例包和逐页文档检查。
  - 具身类包括 video2world、scan-anything-1-0、bench2dex、handson、univtac、dexjoco、vla-replica、robofac、roboprocessbench、robointer-vqa、roborefit。分开记录场景重建、真机与仿真执行、看图推理，不将示范量当成测试回合数。
  - 其他任务包括 everydaybench、chexpert、pcbworld-bench、lohosearch、backofficebench、rewardbench-2。保留严格通过条件、标签口径和评分单位。只转述公开内容，未解码受限题目。
- 新增 harvey-lab-2-0、livebench-2-0、aa-3d-v2-0，分别采用公开案卷、已退役浏览器任务和可玩弹珠台任务书。因评判方法或环境有变化，在 harvey-lab.json、livebench.json、aa-3d.json 补充版本互链，保留旧协议和案例。
- 在 arena-agent.json 区分历史 Bash Reliability 与现行六项工具信号。在 aa-decision-index-v2-1.json 补充 Symmetry 全拒答、部分拒答与全通过率的关系。在 arena-webdev.json 补充 3D 子榜筛选机制与键盘配置器对战，保留已有示例。
- content/reviews/ 同步新增上述 26 个 ID 的同名逐字段核验记录，保留证据位置和规模统计，未修改存量核验基线。content/brands.json 和 content/assets/logos/ 新增 18 个项目或机构标识及出处，其余使用已有标识。content/assets/images/roborefit-testa-000000.jpg 为按 CC BY 4.0 署名的原始彩色图。未打包整套题库、视频或第三方应用。
- 公开卡片由 643 增至 669，样例由 1,166 增至 1,193。核对原始资料和公开评分规则，未重新运行各项模型评测或复现榜单。

## 2026-12-16 · 补齐 PR #177 的图标、样本数量与副标题

- content/brands.json 登记 Microsoft 的官方 GitHub 头像、Bluejay Labs 与 MLCommons 的官网图标、STRABLE 项目页图标。src/content/schema.ts 仅允许这四个品牌各自对应的已核实直链。图片由发布方托管，网络不可用时沿用文字回退。
- content/benchmarks/ 下 notsofar-1.json、bluejay-callm.json、strable.json、mlperf-training-v6-1-qwen35-grpo.json 绑定上述标识。后训练专项副标题改为“大模型后训练速度与系统性能”，tabarena.json 改为“表格数据的分类与数值预测”。任务说明保留达标计时与同分布划分。
- seed-tts-eval.json 分开列出作者说明的英文 1,000 条、普通话 2,000 条和固定镜像清单的 1,088 条、2,020 条，补普通话清单链接。按四字段记录与唯一编号分别计数，未推断差异原因。content/reviews/ 下六份同名记录同步指纹，另更新 Seed-TTS 规模、查证位置和证据。
- npm run validate 通过。用本地 Chrome 回读七个详情页，七个图标均成功解码并核对截图。390 和 1440 像素宽度下副标题均未溢出，Seed-TTS 两组数量均已显示。

## 2026-12-19 · 保留间隔号检索

- content/benchmarks/automationbench-aa-1-5.json 恢复历史检索写法「AutomationBench · AA」。搜索会保留间隔号，缺少该别名时查询无结果。同步 content/reviews/automationbench-aa-1-5.json 内容指纹，tests/search.test.ts 验证原写法定位到 1.5，旧版精确检索保持不变。

## 2026-12-19 · PR #179 独立复审后的版本与证据修订

- content/benchmarks/automationbench-aa.json 恢复 1.0.6 的 657 题、单次执行和三个历史案例。新增 automationbench-aa-1-5.json 独立记录更换后的 100 题及三次运行，迁入公开催款示例并标明不计分。两版本互链，通用名称指向新版。
- 同目录 aa-intelligence-index-v5-0-2.json 继续指向 1.0.6 并交代 GDP.pdf 旧版输入。aa-intelligence-index-v5-1.json 改为引用 1.5，明确默认例题来源。gdp-pdf.json 补两个指数采用的实施协议差异，AA 明确保留原题与 PDF，沿用同一条目。
- tinkerbench.json 区分作者三次运行与 AA v1.2 的两次运行，补充 Pareto Lift 的分母和满分含义。chartography.json 分开说明首版 Inspect AI 与 v1.1 Harbor，区分文字匹配和数值容差。
- content/reviews/ 新增 automationbench-aa-1-5.json 七项核查。aa-intelligence-index-v5-1.json、tinkerbench.json、scale-psi-bench.json 分别核对公开示例、评测版本和任务定义原句。tests/search.test.ts 和 tests/concrete-task-evidence.test.ts 覆盖历史检索、两个指数的成员指向和旧题保留。
- 校验共 654 张公开卡、1,179 个案例。新增的是版本入口，催款任务只保存一次。

## 2026-12-19 · PR #179 首轮独立审查修订

- content/benchmarks/ 下九张新卡统一用副标题说明能力，简介交代任务范围。样例入口与使用范围分别说明能看到的材料及保留的字段，避免把单题当作全部评测。
- futuresim.json 按季度表恢复 question_start_date，解释逐时点的概率评分。interactionbench.json 修正两步平均和例外题型，恢复 answers 数组。runebench.json 补采样、倍率和单位，重算伐木峰值。该卡与 omniinteract.json 均明确跨报告名称只用于查找。
- charades.json 保留原始 actions 字符串并补作者视频包。av-speakerbench.json 补题型数、片段时间和四个选项。gamedevbench.json、scale-psi-bench.json、tinkerbench.json 分别改用场景原句、回放评语和模型地址原例，补充训练任务公开范围和交付格式。
- artificial-analysis-diarization-index.json 补 v1.1 多人并列规则，移除未公布答案的试听记录中的答案字段。与 aa-wer.json、notsofar-1.json 互链，区分转写、说话人归属和录音来源。
- automationbench-aa.json 恢复每次 50 轮与报错记零规则，补全催收、审批和汇总条件。gdp-pdf.json 恢复 Criterion Pass Rate、缺失和错误处理，按 FDIC 原报告补社区银行及地区比较。两卡把新版题目前置并保留旧编号。aa-intelligence-index-v5-1.json 说明默认成员案例。
- chartography.json 补 2 道公开题的范围、任务 ID、交付文件和判分容差。gaia2.json 区分原版与派生版访问条件、翻译限制和评审设置。enterpriseops-gym.json 恢复四个验收对象的数组并明确设备迁移条件。frontierphysics.json 分开说明例题入口和 AA 采用范围。
- content/reviews/ 更新九张新卡、AA v5.1、Gaia2、EnterpriseOps-Gym、NOTSOFAR-1 的同名记录，补原句、定位、实读数字与内容指纹。tests/concrete-task-evidence.test.ts 检查默认展示、历史题号、源字段结构和无参考答案的示例。
- Arena Agent 现行工具信号由 #178 维护，本轮不重复修改。试合并 7c9645d 时发现 arena-agent.json 的更新日期冲突，统一采用 12 月 19 日，保留两边各自的数据和评分说明。未重新运行第三方评测。

## 2026-12-19 · 补齐九项评测与 AA 智能指数 v5.1

- 对照主线 8960876 和同期 PR #178，以下文件只处理本轮缺项。content/benchmarks/ 新增 futuresim.json、runebench.json、gamedevbench.json、tinkerbench.json、scale-psi-bench.json，分别展示预测修订、伐木轨迹、运行场景、预算内微调及跨日退款。另增 charades.json、av-speakerbench.json、interactionbench.json、artificial-analysis-diarization-index.json，区分动作起止、音高辨认、主动提醒和逐词说话人归属。每项附一条可定位案例，会议音频明确标为非计分示例。
- 同目录新增 aa-intelligence-index-v5-1.json，更新 aa-intelligence-index-v5-0-2.json 的别名和版本关联。通用搜索定位 v5.1，旧版精确检索、成员、权重和链接保留。新版九项成员按四组等权汇总，科学组引入 FrontierPhysics。
- automationbench-aa.json 与 gdp-pdf.json 保留旧案例，补新版催款、FDIC 报告和新评分流程。frontierphysics.json 区分原版 56 题与 AA 54 题。gaia2.json 新增三语收藏任务，enterpriseops-gym.json 新增伦敦设备迁移及四项验收，均保留旧题。
- chartography.json 补工程题目录、说明与评分配置，video-mme-v2.json 区分逐题和成组分。omniinteract.json、proactivevideoqa.json 增加报告中的检索别名。arena-agent.json 仅补 10k 公开子集、Alignment 与结果字段示例，六项工具评分由 #178 维护。
- content/brands.json 登记 content/assets/logos/ 下的 openforecaster.svg、max-bittker.jpg、thinking-machines-lab.png、av-speakerbench.png、upenn.png。RuneBench 使用作者头像，AV-SpeakerBench 按原比例缩小，其余卡片复用已有项目或机构标识。第三方音视频、原始数据包和 PDF 仅链接。
- content/reviews/ 为以上十张新页面各增加同名逐字段核验文件，更新 gaia2.json 和 enterpriseops-gym.json 的案例证据及摘要。tests/search.test.ts、tests/catalog-properties.test.ts 覆盖通用名、别名与历史版本。tests/concrete-task-evidence.test.ts 检查 v5.1 成员、权重及案例复用。
- 本分支相对主线由 643 张公开卡增至 653 张，案例由 1,166 增至 1,179 个。未复跑模型、仿真或第三方排行榜。

## 2026-12-16 · 新增 7 张评测卡片及配套核验记录

- 下列文件分别位于 content/benchmarks/ 和 content/reviews/。每张卡片补充任务、规模、数据入口、复用范围、判分规则、局限与一个可追溯案例。同名核验记录列出七个字段的查证位置、发现、规模数字、证据链接与内容指纹。
- notsofar-1.json 用微软同场录音与时间标注解释两人发言重叠，区分说话人相关的主指标与辅助错误率。perceptionbench.json 采用 Moonshot 数据首条游戏读数题，提示只讲读图步骤，参考答案单列。bluejay-callm.json 以耳机退货说明模拟听写输入、工具验收及连续五次通过的要求。
- strable.json 展示混合字符串与数值的巧克力评分表，未指定测试折。tabarena.json 用 OpenML 457 中任务 363672 的已知测试行解释配送时间回归和误差，保留现有 BeyondArena。seed-tts-eval.json 关联英文元数据和参考录音，区分输入与合成结果。
- mlperf-training-v6-1-qwen35-grpo.json 在基础设施类新增后训练专项，按官方计时字段复算三份日志，区分验证门槛与达标用时。未重跑训练或模型评测。
- 沿用现有分类和可匹配的品牌。无确定匹配的条目保留发布方文字。媒体及数据仅提供出处和必要字段，不复制原始音视频、截图或大文件。MIPLIB 2017 未纳入。
- npm run validate 校验 643 张公开卡片、1,166 个案例和 22 份报告。首轮测试提示读数题讲解重复答案，调整后 catalog-quality-gates 两项通过。完整验证与构建由 PR 工作流复核。

## 2026-12-16 · AIHOT 8 项新增候选初审

- 仅更新 UPDATE_LOG.md，按名称、别名、版本和任务内容核查站内目录，未发现同版重复。以下为选题建议，未新增卡片、改分类或部署，未实际跑模型、求解器或训练任务。
- 建议优先新增 NOTSOFAR-1、PerceptionBench、CALLM、Seed-TTS Eval。核对微软 MTG_32000 录音与重叠时间标注、Moonshot 首条问题及答案 15400、Bluejay T2-H3 耳机退货与五次全过规则、Seed-TTS 镜像首条文本及 3.904 秒参考音频。保留原始入口，区分镜像、输入与模型输出，未核准音频和图像转载。
- 建议独立收录 TabArena v0.1 与 STRABLE。OpenML 457 含 51 项任务，363672 的首行在重复 0、折 1 为测试行，标签 36 分钟。STRABLE 巧克力评分表共 2,789 行，首行 70% 可可，评分低于 2.75，未确定测试折。两项与站内 BeyondArena 的跨场景拆分侧重点不同。
- 建议将 MLPerf Training v6.1 的 Qwen3.5-397B GRPO 作为专项工作负载收录。核对 MLCommons 规则和 56 卡提交三份日志，达标用时中位数 28.47 分钟。MIPLIB 2017 暂缓，已核对 240 个基准实例中的 rail01 文件和 v38 最优值，通用求解器与 AI 评测的收录边界待定。

## 2026-12-16 · 七张评测卡片上线准备

- 从 main 的 a136e3f 创建 codex/benchmark-revisions-1216，提交范围为下列七张卡、三份核验记录和本日志。通过 PR 合入 main 后由现有 Pages 工作流构建发布，无需变更部署配置。合并后仅清理本次开发分支。

## 2026-12-16 · 落实 AIHOT 清单中选定的 7 项修订

- 以下卡片位于 content/benchmarks/，核查与更新日期统一记为 2026-12-16。其余 9 项保持原状。
- semianalysis-agentx.json 新增 SemiAnalysis 官方结果仓与固定回放文档，旧面板标明镜像，仅保留历史方法依据，避免把非官方部署的预览值当正式成绩。
- gdp-pdf.json 区分 Surge 目录 v1.1 和 AA 独立实施，补充数据替换记录。三条论文样例和一条 AA 案例保留原出处，注明版本未确认，避免跨版本比较。
- finance-last-exam.json 按正式公告将日期从 12 月 4 日改为 5 日，说明旧数据文件的 updated 字段。保留港股 LBO，补充论文表 8 两轮 A 股估值任务、检查项和门槛，区分论文 213 份材料与公开仓库 212 份文件。
- swe-atlas-refactoring.json 补充 SimpleLogin 相关测试名单、回归筛选和最终计分源码，区分历史榜禁改测试的规定与该题的二元计分，未运行外部评分器。
- publaynet.json 为原测试记录补充另一页论文的交互式标注链接，说明图例与本题不同。rgb-rag-benchmark.json 补入同题两份固定输出，说明无证据时混入其他年份数据的问题。conceptual-reasoning-index.json 增加论文表 4，区分 Opus 4 的单题判断与指数总分。
- content/reviews/ 下 semianalysis-agentx.json、publaynet.json、rgb-rag-benchmark.json 同步核查日期及内容指纹，AgentX 同步来源和核查发现。未更改核验规则、发布状态或部署环境。
- npm run validate 通过，覆盖 636 个公开条目、1,159 个案例和 22 份报告。回读生成的详情和样例，确认新增引用和版本提示已输出。
- npm test 全部 341 项通过，无失败或跳过。git diff --check 通过。

## 2026-12-16 · 联网复核 AIHOT 16 项修订的必要性

- 仅更新 UPDATE_LOG.md，区分清单建议与实际错误。未改 content/benchmarks 下的卡片、评分或日期，未发布。
- 建议优先处理 4 项。SemiAnalysis 官方仓库声明结果来源，inferencex.com 本次仍转到标有 Unofficial Deployment 的页面。Surge 目录检索显示 GDP.pdf v1.1，数据仓有替换记录，旧案例归属未定。MiniMax 旧 data.js 将 12 月 4 日标为 updated，公告为 12 月 5 日，首发日未确定。SWE Atlas 的 SimpleLogin 评分器按 4 个相关测试过滤回归，应限定该例的解释和引用范围。
- 可选补充 3 项。PubLayNet 可链接 LlamaIndex 图 5，RGB 可对照有证据和无证据时的回答，Conceptual Reasoning Index 可对照表 2 和表 4 的专家及模型判断。
- 其余 9 项暂缓。OSWorld 2.1 已解释同题局限，ATLAS-Finance 已有该版本案例。MolmoSpaces、Terminal-Bench 4.1、Terminal-Bench-Science 0.1、WorkBuddy Bench Office、RoboMME、LongBench Pro 属于扩展实验，Gaia2 未能从外部轨迹直接匹配目标 ID。未复跑评测或逐项验证视频及原始分数。

## 2026-12-16 · 核对 AIHOT 12:07 清单的 16 项修订

- 仅修改 UPDATE_LOG.md，记录核查结果，避免将 PR #174 的 9 张旧卡更新重复计入本轮。核查时本地和远端 main 均为附件基线 a136e3f，逐张核对 content/benchmarks/ 中的案例、指标和来源，本轮新增要求完成 0 项。
- PR #174 涉及的 4 张重叠卡仍缺 OSWorld 2.1 的 75% 判分限制、ATLAS-Finance 的 Helios、Finance Last Exam 的 A 股估值案例及日期说明、Conceptual Reasoning Index 的同题历史误判。
- 其余待补内容包括 MolmoSpaces、Terminal-Bench 4.1、Terminal-Bench-Science 0.1、WorkBuddy Bench Office、RoboMME、LongBench Pro 的外部实验，PubLayNet、Gaia2、RGB 的配对案例或轨迹，GDP.pdf 的版本与外部口径、SWE Atlas Refactoring 的评分源码及 SemiAnalysis AgentX 的主来源。
- 未修改卡片或部署，未重新验证外部研究结论。

## 2026-12-16 · 合并主线并复核 PR #174

- 合并 UPDATE_LOG.md 两侧的历史记录。content/benchmarks/anthropic-eci.json 取双方来源并集，atlas-finance.json、finance-last-exam.json 保留主线展示文案和新增版的任务说明、版本与样例。核对全部九张既有卡片，保留分支的评分、数据及案例。
- 逐张查阅第一方资料，调整 content/benchmarks/ 下新卡名称、副标题或简介，保留旧名检索入口。AA 语音指数区分电话任务版本和四项权重，ATLAS-Finance-AA 写明通过条件，区分长指令与逐级增加约束的任务。同步 content/reviews/ 下同名记录的主张和指纹，保留原始证据及判定。涉及以下 15 个 JSON 文件名。
- aa-speech-to-speech-index-v2-1、agentif、aisle-ai-scientists-last-exam、atlas-finance-aa、davis-2017、finance-reasoning、followbench、gaia2、longbench-pro、publaynet、rgb-rag-benchmark、robomme、swe-polybench-verified、typesafe-workflow-evals、workbuddy-bench-office。
- 本地内容校验通过，636 项评测、1,158 条样例、22 份报告。类型检查和 17 项针对性测试通过。

## 2026-12-16 · 新增 15 项评测与案例

- content/benchmarks 和 content/reviews 新增同名卡片及七字段核验记录。包括 gaia2、swe-polybench-verified、longbench-pro、robomme、workbuddy-bench-office、aisle-ai-scientists-last-exam、agentif、rgb-rag-benchmark、followbench、finance-reasoning、typesafe-workflow-evals、aa-speech-to-speech-index-v2-1、atlas-finance-aa、davis-2017、publaynet。每项保留一条具体案例，语音指数采用 Sierra 英语换货任务，未把方法介绍算作真题。
- content/brands.json 与 src/content/schema.ts 登记十个发布方托管标识和精确地址，其余复用已有品牌。外部图片不可用时沿用文字回退。atlas-finance.json 补齐 v2 依据，osworld-2-1.json 标明两种计时方式。
- tests/benchmark-intake.test.ts 增加三项回归检查，覆盖成员样题、母版与衍生版、全集与样例的材料规模。依据 DSH 资料编辑，未复跑模型。内容验证通过（636 项、1,158 条样例）。首轮 334 项单测、20 项本机 Chrome 布局测试及构建通过，三项新增回归单独通过。

## 2026-12-15 · 修订九项评测的版本、案例和成绩说明

- content/benchmarks/finance-last-exam.json 按论文表 8 修正输入规模、交付物和两种题面共用的评分门槛。atlas-finance.json 切换到 12 月 11 日的 v2.0.0，更新评分和环境，保留两条带版本标记的旧案例并新增希尔顿建模任务。
- osworld-2-1.json、terminal-bench-4.json 和 wandr.json 说明运行方式、框架及内部子集的差异，避免将跨环境或综合分读作单项成绩。anthropic-eci.json 引用趋势图和 METR 斜率估计，保留指数用途说明。
- aa-video-t2v.json 和 aa-video-i2v.json 新增公开有声提示概述和原帖、剪辑入口，说明输入图和投票记录的限制。conceptual-reasoning-index.json 补充 LMCA 表 2 示例，区分首发口径、专家评分和相关系数。
- 基于已交付资料编辑，未重跑模型或重新发布媒体。npm run validate 通过，621 项、1,143 条样例。

## 2026-12-16 · 复核余下四张卡片

- `content/benchmarks/terminal-bench-2-1.json` 增加两个固定版本的 Git 目录来源，更新数据概况、限制、版本关系和核验说明。89 项同名任务中 28 项目录内容有变化，记录公告与 README 计数差异，避免将目录变更等同于题面改写。
- `content/benchmarks/openai-internal-coding.json` 将原文小节名 Frontend engineering 加入检索别名，说明中文标题来自站内描述，保留正式名称待核状态。
- `content/benchmarks/lifeval.json` 简介采用论文中的积分机票案例，更新数据概况和依据，将缺少完整下载入口的结论限定在已查材料内，完整题包仍待核。
- `content/benchmarks/de-novo-binder-design-24h.json` 补充 Anthropic 系统卡，依据第 207 和 251 页修正简介、数据概况、成绩单位、限制和核验说明，避免把百分制得分解释为现实成功率。
- 四张卡均更新 updatedAt，保持原始样例不变。文案核验记录改为 618 verified、2 partial、1 kept，不改站点 researchStatus。
- `.scratch/copy-rewrite/deliverables/` 新增 terminal-bench-2-1-tree-check.json 和 source-verification-records.before-four.json，更新 source-verification-records.json、compare-table.md、compare-table.csv、compare-stats.json。之前的复核报告保留当时统计。
- 内容校验和内容生成通过，6 个相关测试文件共 21 项通过，621 张卡片展示字段与核验记录一致。

## 2026-12-16 · 第二轮文案复核及卡片截断修复

- 在首轮复核基础上修改 258 张卡片的简介，其中 41 张同时修改副标题。将超出推荐长度的 222 条简介压缩至 55 字以内，保留区分任务的输入、动作、评分条件和公开范围，减少相同开头。修正 SWE-bench 修复前状态、MMLU-Pro 选项数量、METR 的人类用时含义、WildASR 预设错误率下降等说法。SWE-bench Verified 的定义增加项目方 Hugging Face 数据卡链接。其余修改限于展示文案。
- 复核 14 张证据不完整的卡片，其中 10 张的展示文案已有依据。Terminal-Bench 2.1、OpenAI 前端偏好评测、LifeVal 和 De novo binder design (24 hr) 保留 partial。此为本地文案核验记录，未更改站点 researchStatus。
- `src/styles/benchmark-card.css` 取消网格两行、列表一行的简介截断，长词允许换行。窄屏卡片和列表可能增高，末尾的评分与条件信息现在可完整显示。
- `tests/browser/layout.test.ts` 新增四个目录、两种视图、四种宽度下的标题、副标题和简介实际宽高检查。测试中强制布局屏幕外卡片，避免读到调整窗口前的缓存尺寸。
- `.scratch/copy-rewrite/deliverables/` 更新 source-verification-records.json 和 compare-table.md、compare-table.csv、compare-stats.json，保留 source-verification-records.before-followup.json、before-followup-review-digests.json 和 step5-rendered.txt 供复查，新增 followup-review.md 记录修改前后内容和证据缺口。脚本日志位于 .scratch/copy-rewrite/logs/。
- 以下为本轮修改文件，文件名省略 .json 后缀。与 HEAD 比较，样例、附件和评分字段未改。

- `content/benchmarks/`（agents）　aa-robotics-sim、aa-robotics、aloha、api-bank、arena-agent、armbench、balrog-nethack、bi-dexhands、browser-use-shopping-benchmark、codeactionbench、crit-bench、deepsearchqa、draco、ebench、ebim、embodied-playground、embodiedbench、embodiedlab、eva-bench、libero-plus、libero-pro、libero-pro2、lifeval、liveclawbench、liveworldbench、locomujoco、manipulationnet、maniskill2、maniskill3、mcp-atlas、metr-time-horizon、mind2web、mobileworld、mujoco-playground、objectnav、osworld-2、osworld、personal-superintelligence-index、rlbench、rle-bench、robolab-120、robomimic、robopro、robotarena-infinity、robotwin-2、robotwin-early、simpler、skillsbench、suctionnet-1billion、sweep-bench、tau-bench、tau-entity-aa、toolathlon-verified、toolsandbox、toto、vabar、vals-index-v2-2、vals-index-v2-3、vima-bench、vlabench、wandr、warc-bench、webarena-verified、webtailbench-2、webvoyager、when2call、worldarena、worldleague
- `content/benchmarks/`（alignment）　exploitbench、exploitgym、ifbench、ifeval、ifmtbench、jailbreakbench、linuxarena、mask-honesty、memharmbench、multi-if
- `content/benchmarks/`（audio-music-gen）　aa-tts-controlled-voice、aa-tts-provider-voice
- `content/benchmarks/`（coding）　frontiercode-1-1-extended、frontiercode-1-1-main、lhtb、livecodebench-pro、livecodebench、mai-held-out-code、mbpp、minimax-code-plus-plus、nl2repo-bench、openai-internal-coding、pinchbench、programbench、senior-swe-bench、sudo-l7、swe-atlas-qna、swe-atlas-refactoring、swe-bench-multilingual、swe-bench-multimodal、swe-bench-pro-v2-hard、swe-bench-verified、swe-bench、swe-contextbench、swe-rebench、swe-refactor-bench、taptap-maker、terminal-bench-2-1、terminal-bench-2、vibeprevisbench
- `content/benchmarks/`（context）　frontier-memory、hover、loca-bench、locomo、longbench-cite、longbench-v2、longbench、longmemeval、mem-gallery、memoryarena、memorybench-meta、mrcr-v2、mrcr、musique、personamem-v2、ruler
- `content/benchmarks/`（general）　anthropic-eci、epoch-capabilities-index、fireworks-specialized-intelligence-index、humanitys-first-exam、prbench
- `content/benchmarks/`（image-gen）　arena-image-edit、arena-text-to-image、dpg-bench、kimi-design-bench、svgbench
- `content/benchmarks/`（infra-perf）　aa-agentperf-local、aa-agentperf、aa-slt、artificial-analysis-search-index、embodiedx、liquid-ai-pipette、semianalysis-agentx、speed-bench
- `content/benchmarks/`（medical-legal）　agentehr-bench、clinseek-bench、contractnli、crosby-redlinebench、harvey-lab-aa-v1-1、harvey-lab-contracts、harvey-lab、healthbench-hard、healthbench-professional、healthbench、hlab-vals-v1-1、legal-research-vals-v2、legal-research-vals、medagentbench、medcalc-bench-verified、medcode、medguardbench、medscribe、mentalhealthbench、mlcr-aa、physicianbench、plawbench、prbench-legal
- `content/benchmarks/`（multimodal）　aa-video-editing-v1-2、big-bench-audio、chartography、chartqapro、comprecap、creative-writing-v3、crosspoint-bench、screenspot-pro、ui-vision
- `content/benchmarks/`（reasoning）　anli、bright、bullshitbench-v2、chess-puzzles、critpt-v2、critpt、frontiermath-v2-tier-4、frontiermath-v2-tiers-1-3、global-mmlu、gsm8k、hle、jev-decision-index、mai-held-out-math、mai-held-out-qa、mai-held-out-stem、milu、mmlu-pro、mmlu-prox、mmlu-redux-2-0、mmmlu、mysterymechanism、opendecisions、riemann-bench、rws-mgate、simpleqa、thu-researchmath
- `content/benchmarks/`（research）　frontier-ai-rnd-benchmark、frontier-autodata-bench、itbench-aa、rtaste、scienceagentbench-verified、singlecellbench、weirdml-v2
- `content/benchmarks/`（speech-asr）　aa-wer、aishell-4、dai-asr-i18n、fleurs、floras-50、nisqa-speech-quality-corpus、sierra-mu-bench、voice-arena-dictation-bench、voice-arena-entity-bench、wildasr
- `content/benchmarks/`（video-3d-gen）　aa-3d、aa-video-i2v、aa-video-t2v、blenderworld、hy-nomas-bench
- `content/benchmarks/`（vision-ocr）　creative-layouts-ibm、doclaynet-v2-ibm、olmocr-bench、omni-extract-bench、real5-omnidocbench、realdocbench
- `content/benchmarks/`（work）　aa-analyst-agent、amazon-shopping-queries-esci、atlas-finance、automationbench-aa、automationbench、banking77、big-finance-benchmark、coffeebench、dataanalyticsbench、deepshop、deskwork-arena、enterpriseops-gym-aa、enterpriseops-gym、epiq-corporatebench、excel-emb-v1-1、hscodecomp、jobbench、julius-deepfinance、kimi-business-operation、kimi-deck-arena、kimi-financial-modeling、kimi-financial-research、ko-gdpval、office-core、prbench-finance、vals-finance-index、vending-bench-2、work360、workspace-bench-lite、yc-bench
- `content/reviews/` 同步文案主张和内容指纹，其他审查结果字段经摘要比对未变。涉及 amazon-shopping-queries-esci、browser-use-shopping-benchmark、coffeebench、crosspoint-bench、enterpriseops-gym、fireworks-specialized-intelligence-index、julius-deepfinance、legal-research-vals-v2、liveworldbench、mask-honesty、semianalysis-agentx、thu-researchmath、vals-index-v2-3、voice-arena-entity-bench。

## 2026-12-16 · 复核小模型改写的卡片

- 在本地已有改写上修订 67 张卡片的 63 个副标题和 39 条简介，保持名称、版本、样例、附件、评分数据和 24 份独立审查文件不变。下列文件名均位于 `content/benchmarks/`，扩展名为 `.json`。
- 修正新旧版本、任务范围与证据强度，区分 AA 语音指数三项与四项、财务题面、指定层查询和可选的推理核查。AA 综合指数两个小版本共用任务简介，具体判分差异留在详情。涉及 aa-intelligence-index, aa-intelligence-index-v5-0-1, aa-intelligence-index-v5-0-2, aa-speech-to-speech-index-v2-0, aa-video-editing, arena-image-to-video, arena-text-to-video, arena-video-edit, artificial-analysis-speech-to-speech-index, finance-last-exam, gpqa-diamond, graphwalks, livebench, math-500, matharena-arxivlean, sugarcrepe。
- 简化专业术语，具体说明工作成果、环境、检查方式及题目限制。其余卡片为 aa-briefcase, agents-last-exam, aime-2024, aime-2025, aime-2026, apex-agents, apex-agents-1-1, artificial-analysis-coding-agent-index, artificial-analysis-coding-agent-index-v2-0, artificial-analysis-coding-agent-index-v2-1, balrog-nethack, bankertoolbench, behavior-1k, code-migration, code-migration-v1-1, dayjob-finance, dayjob-law, dayjob-tax, deep-swe-v1-1, deltascience, dexarena, embodied-playground, excel-emb, focusbench, frontierswe-v2, gdpval-aa, gdpval-aa-v2-1, harvey-lab, hlab-vals-v1-1, kimi-code-bench-3-long-horizon, kimi-financial-research, ko-gdpval, ladder, lhtb, liveclawbench, mirrorcode, mka, odysseys, online-mind2web, openvibeeval, parsebench-2, rctbench, spreadsheetbench-v2, swe-bench-pro, swe-bench-pro-v2-hard, swe-clar, swe-marathon, swe-marathon-v1-2, vlabench, work360, workspace-bench-lite。
- 收紧 `tests/sugarcrepe-facts.test.ts` 对降低偏差的要求。新增 `tests/benchmark-version-copy.test.ts`，检查语音指数的版本组成、两种财务委托和 LiveBench 更新描述。
- 本地 `.scratch/copy-rewrite/deliverables/` 保留原始快照 `source-verification-records.before-independent-review.json`，同步 `source-verification-records.json`，重建 `compare-table.md`、`compare-table.csv`、`compare-stats.json`，新增 `independent-review.md` 记录逐项对照及 14 张待核卡。原核验等级未提升。621 张三字段一致，仍有 222 条简介超过推荐 55 字，全部不超过 65 字。

## 2026-12-15 · 全库 621 张评测卡片名称、副标题与简介重构

- 分 61 批（3 个校准批 + 58 个正式批）逐张重开官方来源核对，由独立评审智能体做事实抽查（88 张高风险卡）、中文可读性评审（621 张分两片）与命名一致性评审（621 张横向比较），主智能体分三轮裁决。全库 621 张无遗漏、无重复归属。
- 改动幅度：改名 64 张、副标题改写 597 张、简介改写 618 张、新增检索别名 119 条；仅 1 张（`video-mme-v2`）三字段原文已达标保留。名称、副标题、简介之外只新增必要的 `sources` 与 `aliases`，未改 ID、路由、分类、评分数据与既有类型。
- 文案口径：副标题统一写能力、用途或指标（性能类写延迟、吞吐、错误率），简介统一按「给什么材料 → 做什么 → 怎么算完成」写，删除版本公告句与任务数，把版本差异交回 `interpretation.versionChanges` 与 `dataProfile`；简介上限由 80 字收到 65 字，移动端两行截断因此明显缓解。
- 修正评审发现的 P0 三处：embodiedbench 说四个仿真环境却只列三个；prbench 与其 Legal/Finance 两个分项重复计入目录；terminal-bench-2 与 2.1/3.0/4.0/4.1 共用副标题且自身无差异说明。另修正事实问题 6 处（vbt 名称回退为官方缩写、AA Cyber Index 版本号改为 v1、Harvey 子卡命名与母卡统一、语音对语音指数权重口径、GDPval-AA 删除无据的人类专家锚点、AA 音乐榜单伞名披露）。
- `content/reviews/` 24 份核验记录的主张文本随新文案同步并重算 `contentSha256`，`observed`、`evidence`、`status` 未改；`tests/sugarcrepe-facts.test.ts` 的整句匹配改为「流畅」「常识」两项关键事实匹配（事实要求未放宽）；`tests/browser/layout.test.ts` 新增 `PLAYWRIGHT_CHROME_EXECUTABLE` 回退，便于未安装 Playwright 自带浏览器时用系统 Chrome 跑同一套检查。
- 验证：`npm run validate` 通过 621 评测、1139 样例、22 报告；`npm run typecheck` 通过；`npm test` 336 项全通过；`npm run build` 通过 695 页静态页与 GitHub Pages 404 校验；`npm run test:layout` 21 项全通过（系统 Chrome）。另用 Chrome 检查首页、通用智能体目录、Terminal-Bench 4.1 / OSWorld 2.1 / PRBench 详情页与搜索页，桌面 1440 与手机 390 宽度下无横向溢出、无标题溢出、无脚本错误。
- 交付物：新旧对照表 `.scratch/copy-rewrite/deliverables/compare-table.md`（同名 CSV）、来源核查记录 `source-verification-records.json`、文案规范 `docs/benchmark-copy-guide.md`、任务与评审报告 `docs/benchmark-copy-rewrite-report.md`。待核实 10 张（官方站点为前端空壳或 403）保留保守表述并单列，未假装已核实。仅本地修改，未提交、未推送、未部署。

## 2026-12-15 · 术语图解发布与分支清理

- [PR #173](https://github.com/WhitePlusMS/whats-a-benchmark/pull/173) 发布下列术语、图解、站点日期与测试变更。[CI](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/49573250355) 含完整布局测试通过，合入 main 的提交为 2d0e4f9。[Pages](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/49574560944) 成功。
- 线上 Chrome 在 390 像素宽度核对目录 HTTP 200、40 个词条，交互初始化后验证三次重试 99.2%、取消误选后 F1 为 66.7%、重复三遍 CER 为 200%。核对合并前后文件树一致，确认远端已删除 codex/glossary-visuals-1215，删除本地同名分支。本次发布回查仅补记本地 UPDATE_LOG.md。

## 2026-12-15 · 按术语选择 12 种交互图解

- `src/views/GlossaryView.vue` 与 `src/components/TermLab.vue` 将目录练习按主题切换，详情改用词条 ID 匹配。40 页中 31 页展示相关练习，另外 9 页保留原文和例子，移除关联不直接的同组练习。沿用站点配色、Vue 和原生控件，未加依赖。修正窄屏滑杆文字换行。
- 在 `src/components/terms/` 中，`Attempts.vue` 保留双曲线和两个滑杆，`Trajectory.vue` 用订单状态逐步核验任务，`Split.vue` 用百格图标出重复进入训练集的测试题，`Prompt.vue` 分别切换示范数量与列式要求。
- 同目录 `Matrix.vue` 让候选勾选、混淆矩阵高亮、指标与公式联动，`Rubric.vue` 对照逐项计分和全部达标，`Aggregate.vue` 对照每组等权与每题等权并支持自选权重，`Intervals.vue` 按题量绘制 Wilson 区间。
- 同目录 `Arena.vue` 演示单场 Elo 变化及平局口径，`Strength.vue` 用两组战绩演示 Bradley–Terry 相对强度，`Timeline.vue` 模拟同时请求和流式输出，`Transcript.vue` 允许编辑识别结果并对齐每个字或词。数据均为教学示例。
- `src/lib/termExamples.ts` 增加百分比、评级和置信区间计算，`src/lib/alignTranscript.ts` 按最少编辑次数回溯替换、删除和插入。`scripts/sitemap-dates.ts` 将图解和对齐算法纳入术语页更新日期来源。
- `tests/discovery.test.ts` 增加公式与文本对齐回归，`tests/browser/layout.test.ts` 扩展 12 个练习的交互检查。336 项 Node 测试通过，最终构建通过类型检查及 695 页与 404 校验。通过本机 Chrome 运行 3 条术语相关浏览器测试，另在 320、390、1440 像素核对图解、溢出与跳转，逐一比对本地预览 40 个词条与构建 HTML。未运行全部浏览器用例。更新本日志，仅本地预览，未发布。

## 2026-12-15 · 评测术语扩展为 40 条并新增交互图解

- `src/content/termIds.ts` 将原有 16 条扩为 8 组共 40 条，复用原路由和静态页面生成方式。`src/content/glossary.ts` 新增评测基础、协议、推理预算、精确率与召回率、任务交互、评分、汇总、偏好和推理性能等 24 条内容与出处，修订准确率、完全匹配、大模型裁判、任务成功率和 GenEval 的解释及关联。沿用 matchingTerms，评分区有具体词条链接的详情从 326 页增至 465 页，未将关联数量视作准确性证明。
- `src/views/GlossaryView.vue` 增加分组切换、当前分组前置、响应式目录和词条同组练习。`src/components/TermLab.vue` 提供 8 个目录练习及 CER/WER 插入错误演示，复用现有主题色，支持键盘、滑杆与勾选。图中为教学假设，未采集模型成绩。`src/lib/termExamples.ts` 单独计算独立重试、集合判分与平局口径。`scripts/sitemap-dates.ts` 补入词条清单、图解组件与公式文件的修改历史。
- `tests/discovery.test.ts` 覆盖词条去重、公式、空选择及别名。`tests/browser/layout.test.ts` 增加窄屏操作回归。335 项 Node 测试通过，最终类型检查和构建校验 695 个静态页面及 404。独立 Chrome 脚本以 320、390、1440 像素测试明暗主题、八组切换、重试概率、勾选、错误率及 HumanEval 跳转，未运行完整浏览器测试套件。40 个详情的静态 HTML 均含练习。本地预览 /glossary/ 返回 200。仅更新本地文件与本日志，未提交或部署。

## 2026-12-15 · 评测术语覆盖审读

- 新增本地研究记录 `docs/research/2026-12-15-glossary-audit.md`，记录线上目录 16 个词条的逐条判断、评分示例核算、关键论文与评分脚本、621 页本地构建关联统计及建议优先级。区分词条缺失、定义范围和链接遗漏，未将关键词命中当成缺陷数量。
- 更新本日志。研究报告位于 Git 忽略目录。未修改术语数据、页面、样式或线上部署。

## 2026-12-15 · DeepSeek Harness 安装 benchmark-intake

- 本机 dsh 0.3.0-rc.1 的用户目录此前没有该技能。为让 DSH 独立调用，将 Codex 版完整复制到 ~/.dsh/skills/benchmark-intake/，包括 SKILL.md、agents/openai.yaml、requirements.txt、references/、schemas/、scripts/ 和 assets/，共 20 个文件。逐文件 SHA-256 一致。原 Codex 版保留，两份为独立副本，后续更新需同步。
- 用安装副本运行离线测试通过。独立加载器探针因缺少宿主上下文未能启动，随后在 Downloads/benchmark-intake-delivery/qa/dsh-smoke 隔离目录用真实 dsh headless 会话调用内置 skill 工具，成功读出四个 JSON 文件名与单项校验命令。未启动批量采集，未修改认证、模型、正式卡片或 PR。

## 2026-12-15 · benchmark-intake Skill 安装与分发

- 为让后台模型只接收已筛选名单即可采集资料，在用户级 Codex skills 目录新增 benchmark-intake。SKILL.md 与 agents/openai.yaml 定义调用和研究边界，references/ 下的 research、benchmark-types、samples、logos-and-media、acceptance 五份规范分别固定来源、题型、同题取证、标识及交付要求。正式入库、提交与 PR 操作由主智能体另行执行。
- 新增 schemas/ 下 research、evidence、samples、logo 四份 JSON Schema，scripts/init_batch.py 解析新增与更新、保留原始清单并支持恢复，validate.py 检查引用、版本、媒体、图片、失败及补查状态，generate_report.py 汇总并按允许清单打包，另列旧卡纠错。requirements.txt 记录 Python 依赖，assets/ 包含输入模板及 Terminal-Bench 4.0 离线格式示例。
- Downloads/benchmark-intake-delivery 交付可转发 ZIP、单文件 Markdown、输入模板、2026-12-15 清单（15 项新增和 9 项更新）、review.md、trial-report.md、test-report.md。qa/ 保留本地构建、修订、试跑及测试工具。安装和交付目录均在仓库外，不随项目 Git 分发。
- 按 skill-creator、writing-great-skills、writing-for-agents 两轮复核，补入大字段 CSV、证据冲突、标识哈希差异、无脚本移交、缺项续查及示例误交拦截。官方格式验证及 30 项离线检查通过，ZIP 解压后与安装文件相同。三个独立智能体对六个评测做限时试采，artifacts/candidates/trial1 至 trial3 保存清单、24 份 JSON、汇总及同级结果包，均为本地忽略项。Finance Last Exam 结构通过，另五项待补查，未完成全部两轮补查。未修改正式卡片、网站、品牌和 CI，未提交或推送。

## 2026-12-15 · PR #172 发布回查与分支清理

- 目录搜索、精选对比和双语导航经 [PR #172](https://github.com/WhitePlusMS/whats-a-benchmark/pull/172) 与 [CI 49502529528](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/49502529528) 验证后合入 main（3d8f6ac）。[Pages 49503136129](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/49503136129) 构建、部署和通知成功，正式 IndexNow 通知 6 个变化地址，HTTP 200，未据此推断收录率。
- Chrome 在 390 像素宽度直连生产站，6 个搜索跳转、6 个详情对比入口通过。代码修复命中 7 项，组合对比区高 76 像素，无横向溢出、脚本与 HTTP 错误。确认 main 与 398cd78 的文件树相同，远端 codex/catalog-search-discovery 已不存在，本地分支已删除。仅本地追加本条回查，未再次部署。

## 2026-12-15 · 统一目录搜索与精选对比入口，补充旧研究链接导航

- src/content/searchSections.ts 维护任务词，src/lib/search.ts、catalogQuery.ts 和 src/views/ExploreView.vue 复用搜索索引、术语匹配和链接样式。相关页面独立展示，不改变评测计数。
- src/lib/featuredComparisons.ts、comparisonGuide.ts 和 src/views/DetailView.vue 统一推荐链接，补齐三项组合入口并保留手动列序。README.md、README_ZH.md 补充旧研究链接对应的公开导航。
- tests/comparisonGuide.test.ts、tests/search-pages.test.ts 覆盖反向推荐、任务词、别名和无效查询。334 项测试与 671 页构建通过，Chrome 在 320、390、1440 像素宽度验证搜索和对比跳转。

## 2026-12-15 · 合并目录检索逻辑，复用已有链接样式

- 最终子路径构建校验 621 份评测、671 页和 404。Chrome 以 320、390、1440 像素宽度回放本地构建，每种宽度验证 6 个搜索跳转和 6 个详情对比入口。无横向溢出、脚本错误或资源缺失。三项对比涉及的三个详情页推荐区在两种手机宽度下由本轮初版的 116 像素缩到 76 像素，桌面保持 36 像素。

- `src/content/searchSections.ts` 在内容层列出六项软件修复评测对应的任务词。新评测不再按 ID 前缀自动套用这些词。保持现有卡片标签、正式别名、精选排序和评测数量口径。
- `src/lib/search.ts` 删除 SWE-bench 特判，任务词进入已有全文索引。移除上轮新增的独立 `src/lib/searchPages.ts`，在原搜索模块中使用索引中的正式名称和别名、精选组合匹配、术语规则和目录清单定位页面。`src/lib/catalogQuery.ts` 通过同一目录查询状态提供页面与评测两组结果。
- `src/views/ExploreView.vue` 使用现有 catalog-filter-bar、text-link 和图标。撤销上轮 `src/styles/catalog.css` 新增的 12 行样式，CSS 已与 HEAD 一致。空查询不显示新增链接。`src/views/DetailView.vue` 在原推荐区使用“组合对比”及同款箭头，完整问题保留在 title 和无障碍名称中，避免长问句额外占一行。
- `tests/search-pages.test.ts` 增加别名、未知组合、任务词及跨方向回归。更新本日志。搜索整理后全量 334 项测试通过，入口文案调整后复跑 32 项相关测试通过。仅本地修改 Benchmark，未更改 Git Graph、推送、部署或发送第三方草稿。

## 2026-12-15 · 补齐搜索直达、精选对比入口与失效研究链接的替代导航

- `src/lib/search.ts` 为 SWE-bench 系列加入代码修复任务别名。`src/lib/searchPages.ts` 单独匹配术语、方向、分类和精选组合，复用现有术语规则与页面路径。`src/views/ExploreView.vue`、`src/styles/catalog.css` 展示可点击的相关页面并单独播报数量，有相关页面时隐藏空状态，不把知识页混入评测计数。
- `src/lib/featuredComparisons.ts` 按完整成员集合识别精选组合，`src/lib/comparisonGuide.ts` 统一推荐链接与解读匹配，保留用户自主选择的列序。`src/views/DetailView.vue` 为三项对比补充三处直达链接。构建后实际遍历 HTML，SWE-bench、MMLU、LIBERO 三组双项对比入口各从 2 页增至 3 页，三项对比从 1 页增至 4 页。
- `tests/comparisonGuide.test.ts`、`tests/search-pages.test.ts` 覆盖反向推荐、手工顺序、三项入口、全角术语、分类、方向、任务和组合检索。`README.md`、`README_ZH.md` 提供目录与九项公开详情入口，已核对目标构建文件。未恢复原来有意停止跟踪的研究稿，旧 GitHub 文件地址仍返回 404。
- 在本地忽略目录新增 `docs/research/2026-12-15-directory-corrections.md`，根据目录上游 YAML、反馈模板及联系地址准备 Git Graph 上游 PR、Benchmark Radar Issue 和 Plugin Store 邮件草稿。仅本地文本，未创建远端草稿或对外发送。
- 更新本日志。333 项测试全通过。内容校验通过 621 项评测、1,139 个样例和 22 份报告。Pages 子路径构建通过类型检查及 671 页校验。在 Chrome 390×844 本地构建中验证 5 种检索跳转和 4 条精选对比路径，代码修复检索从线上 1 项增至本地 7 项。未推送、部署、提交索引或读取站长账号，搜索引擎收录和引用变化未知。

## 2026-12-15 · 两个生产站 SEO 与 GEO 实测

- 新增本地研究记录 `docs/research/2026-12-15-live-seo-geo-tests.md` 和 `docs/research/2026-12-15-live-search-evidence.json`。为核对用户实际能否找到官网和已有答案，记录 697 页在线抓取、10 组公开检索、第三方摘要与 10 条旧链接复查、移动 Chrome 交互与资源请求、站内检索、四个对比页链接模拟及 GEO 工具原始结果。
- 更新 `UPDATE_LOG.md`。两份研究附件受 docs 忽略规则影响，仅本地保存。实测与模拟分别报告，未修改两站业务代码、技能或部署，未对外发消息或提交索引。

## 2026-12-15 · 对照公开 SEO 与 GEO 方法复盘两站手册

- 新增 `docs/research/2026-12-15-seo-geo-gap-review.md`。为判断下一轮内容和测量优先级，对照三项公开 Skill、平台说明、内链与 AI 推荐案例及引用研究，整理六项差距、两站选题示范、报表口径和可复制复测表。
- 更新 `UPDATE_LOG.md` 记录本次研究范围。抽查官网安装页和本仓库 Verified 来源，区分公开搜索观察与待验证假设。未改原手册、页面、构建或抓取策略，未安装技能、访问私有报表或执行 AI 复测。仅文档变更，不影响线上运行。

## 2026-12-15 · 发布学习导航并清理已合并分支

- 将 comparison-redesign 工作树独有的 #168 上线说明原文补入 UPDATE_LOG.md，避免清理工作树时遗失。#171 的页面、样例及验证范围见下文。
- 清理范围为 #161 至 #171 已合并且分支末次提交一致的开发分支、失效远端跟踪记录和三个旧工作树。保留 main、PR 历史与发布记录。只在核实合并后移除对应分支，发布结果以 Pages 工作流和线上回查为准。

## 2026-12-15 · 合并并发布评测对比 PR #168

- 合入 #167 后再次运行检查 49444951601，通过后将 0cdd927 压缩合并到 main 的 eec4440，文件树一致。改动文件、原因和影响见下方记录。
- GitHub Pages 49445407482 部署成功。Chrome 在线验证 SWE-bench、Verified 与 Terminal-Bench 2.0 同时加载三列并可单独换题，标准网址保留 /compare/。375px 下更多参数从 6 行恢复到 9 行，无横向溢出，从详情页推荐入口进入双项对比成功。此次只在本地 UPDATE_LOG.md 补记发布结果。

## 2026-12-15 · 学习入口改版送审与历史分支核查

- 将下方列出的导航、入门、术语及测试改动集中在 codex/benchmark-learning-navigation 分支送审，目标为 main。此次仅补充 UPDATE_LOG.md 记录，不改发布流程。
- 核对 GitHub 与本地分支，#161 至 #170 的分支末次提交均匹配已合并 PR，合并结果均在 main。远端旧分支已删除，本地仍有十个分支，其中三个关联工作树。comparison-redesign 的工作树有未提交的 UPDATE_LOG.md，保留现场。未删除分支或工作树。

## 2026-12-15 · 统一学习入口、补齐四个方向的案例与术语回链

- src/lib/paths.ts、src/lib/pages.ts、src/App.vue、src/views/ExploreView.vue、src/styles/layout.css 共用学习入口与路由配置，解决桌面入口不对称、手机术语难找、页脚分类混放。桌面并列，手机使用原生弹出菜单，页脚分列评测目录、学习资源和站点信息。Agent 接入仍标注开发中，纠错和 GitHub 保留在底栏。
- src/content/guideExamples.ts、src/views/GuideView.vue、src/styles/guide.css 复用既有目录与 SampleViewer，新增 LIBERO、GenEval、FLEURS。仅选择已发布条目，调整六项布局、来源提示和页面摘要，增加可展开的 90 分与 85 分教学算例。未改评测样例或运行模型。
- src/content/termIds.ts、src/content/glossary.ts、src/views/GlossaryView.vue 新增任务成功率、pass^k、全条件通过率、人类偏好、CER、WER 和延迟。沿用既有定义、示例、边界、来源和静态路由，补充词条匹配规则。
- src/components/ScoreTerms.vue、src/views/DetailView.vue 和入门页从指标、解读及词条已有的评测关系生成去重链接，共用 termPath。无相符词条时不插入猜测链接。最终产物中 326 个详情页包含 406 条术语直链，16 项均有入口，逐条检查目的文件与词条关联回链。
- tests/discovery.test.ts、tests/browser/layout.test.ts、tests/sample-viewer-lifecycle.test.ts 覆盖路由唯一性、方向覆盖、易混指标、菜单、评分练习、案例切换和撤回。全量 332 项首跑 331 项通过，原撤回测试写死三个案例，改为读取真实案例配置后复跑相关两组 12 项全部通过。最终 vue-tsc、生产构建（621 条评测、671 个静态页和 404）和本机 Chrome 三项相关浏览器测试通过。未推送或部署。
- UPDATE_LOG.md 记录本次修改、原因、影响与验证范围。

## 2026-12-15 · 核查评测入门、术语与页脚导航

- 仅更新 UPDATE_LOG.md，记录首页学习入口不一致及页脚分组原因。未改页面、数据、构建或发布配置。
- 对照 App.vue、ExploreView.vue、GuideView.vue、GlossaryView.vue 和 DetailView.vue。页脚把两个学习链接追加在方向列表后，页头只有入门，术语入口在桌面侧栏，390px 首页只保留页脚术语直链。
- 本地 Chrome 在 1440px 和 390px 均通过页头进入入门页，切换 CMMLU、HumanEval、τ-bench 并加载案例，经 9 项术语目录、pass@k 到达 HumanEval #score。未验证线上流量或全部外链。

## 2026-12-15 · 统一页面与分类规则，修复专题漏搜，收敛 22 项特例

本次在 codex/benchmark-topics 的已有改动上继续处理。范围为 Benchmark 站点，不涉及 Git Graph 插件和个人主页。以下路径相对项目根目录，保留既有样例、附件、许可证、旧链接及撤回校验。

- 01、05、06、10、11。src/content/tracks.ts 提供目录定义、类型、分组构造、默认目录及条目分类归属，src/content/directory.ts 只管理轻量索引和详情文件定位。src/content/embodiedCategories.ts 为具身分类和专题的唯一数据源。src/content/schema.ts、scripts/content-pipeline.ts 由源数据生成枚举、校验上下级和跨目录唯一性，扁平分类仍禁止填专题，生成前不读取生成目录。src/content/categories.ts、src/content/catalog.ts 统一分类与专题索引，src/lib/catalogQuery.ts、src/lib/search.ts 统一按目录 ID 查询和过滤，分类与专题的名称和 ID 都进入索引。删除只用于测试的 src/content/healthcare.ts 和双目录统计、布尔参数、列表别名。医疗专题的历史地址继续由 healthcareRoute.ts 定义。
- 02、03、04、17。src/lib/pages.ts、src/lib/paths.ts、src/content/termIds.ts 明确可收录内容页、跳转页和错误页以及详情、术语和对比路径。src/main.ts、src/App.vue 共享视图键，删除重复滚动函数，保留回退位置、样例等待、锚点与旧筛选地址。src/composables/catalogNavigation.ts、src/views/NotFoundView.vue 从目录记录返回。src/lib/featuredComparisons.ts、src/composables/compare.ts 统一解析精选和自选对比，保留列顺序、接管时机和撤销。src/components/BenchmarkCard.vue、ComparisonExample.vue、src/views/GlossaryView.vue、GuideView.vue、src/lib/pageHead.ts 复用地址和分类信息。scripts/postbuild.ts、scripts/sitemap-dates.ts、scripts/verify-public-output.ts 共用页面清单，检查重名与缺失，保留独立的详情残留、搜索文件、媒体与许可验证。
- 07、18、19、20、21。src/content/interactivePilots.ts 登记 11 种图解的异步组件、宽度、缓存、媒体、网格和答案联动。src/components/SampleViewer.vue 仅在有插槽时接管图解，src/content/sampleNotes.ts 与 benchmarkDetailIntros.ts 管理来源、纠错和停维提示。src/content/mediaPresentation.ts 按资源声明比例和重试策略，src/lib/mediaRetry.ts 取代 liberoMediaRetry.ts，src/components/SampleMedia.vue 和 LiberoPilot.vue 仅在声明的资源重试时改变请求，旧元素事件仍被隔离。LIBERO 原始记录没有变化，沿用原始指纹。content/brands.json、src/content/schema.ts、src/components/PublisherMarks.vue 以三种版式表达字标和留白要求，保留加载失败后的文字回退。src/content/searchSections.ts 与 legacySampleLinks.ts 保存专题锚点和组合题旧链接，src/lib/sampleAccess.ts 仍校验组成项及可用性。
- 08、22。src/lib/sampleLocation.ts 的 resolveSampleIndex 被正式查看器和测试共同使用，区分无题号、未知题号、重复参数以及指南页面。移除 src/content 下 arc、bfcl、calvin、gsm8k、humanEval、ifeval、libero、mmluPro、mmmlu、roboQuest 对应的十个 *Experience.ts 文件内仅供测试的判断函数，测试导航移到 tests/fixtures/sampleLink.ts。src/lib/deferredDetailAnchor.ts 改用通用详情锚点名称。src/lib/clipboard.ts 统一剪贴板和临时文本框清理，src/components/BenchmarkDetailHeader.vue 和 src/views/CompareView.vue 各自处理反馈及失败回退。
- 12 至 16。src/views/ExploreView.vue 生成一份选项供桌面、移动端及条件标签使用，src/components/CatalogFilters.vue 只渲染传入字段。src/lib/comparisonGuide.ts 按公开分类建立候选池，先考虑条目关联和精选组合，再按专题、共有标签数和稳定 ID 排序。src/views/DetailView.vue 显示推荐依据，保留独立的同类下一项以保障可达性。src/content/interpretation.ts 定义评分栏目和锚点，src/views/CompareView.vue 使用稳定页签 ID、统一数量限制与 src/lib/normalizeName.ts 的名称归一化。
- 09。scripts/indexnow-snapshot.ts 解析 HTML 正文、标题、摘要、图片说明与链接，并纳入外置详情和题集。scripts/indexnow.ts 的通知阶段无需安装前端依赖。.github/workflows/pages.yml 随本次构建传递验证值和指纹，只有通知成功才保存已接受的快照。快照保留 90 天。首次或全部快照过期后提交当前全量，无法反推出已删除的网址。未在线调用 IndexNow，也未执行远端 Actions。
- 回归测试涉及 tests/ 下的 arc-experience、bfcl-experience、calvin-experience、gsm8k-experience、human-eval-experience、ifeval-experience、libero-interaction、mmlu-pro-experience、mmmlu-experience、roboquest-experience、sample-location 和 sample-properties 各 .test.ts，覆盖真实题号解析、图解、来源说明和媒体。catalog-properties、catalog-query、comparisonGuide、concrete-task-evidence、deferred-detail-anchor、discovery、healthcare-publisher-marks、search、system-first-ux 各 .test.ts 适配正式路由与目录，验证专题覆盖、路径唯一性、推荐理由、品牌、复制和通知边界。tests/browser/layout.test.ts 增加真实图解加载、GSM8K 时间轴和 MMMLU 答案揭示验证。
- 本地验证通过 330 项单元测试，内容校验覆盖 621 项评测、1,139 条案例和 22 份报告。使用本机 Chrome 无头运行 18 项原有浏览器检查及 1 项新增图解检查。完整搜索索引下所有有成员的专题均能用全名找到全体成员。621 项均能从其他详情的关系或同类入口到达。1,719 条同类链接中有 51 条下一项与对比目标相同，保留用于直接进入详情。类型检查与 git diff --check 通过。根路径和 /whats-a-benchmark/ 子路径分别校验了 664 个可收录页面与 404。IndexNow 本地准备了 664 个指纹，同一快照离线通知差异为零，独立副本仅改 LIBERO 末题时只识别对应详情 URL。
- 发布范围为本节与下一节的站点更新，使用 codex/benchmark-topics 向 main 提交 PR。合并后由 Pages 工作流发布并单独执行 IndexNow 通知，最终状态以 GitHub Actions 回执为准。

## 2026-12-15 · 分类页、详情互链、评测术语、首页性能与 IndexNow

- src/content/categories.ts 从 src/content/catalog.ts 拆出分类定义，供路由和构建脚本复用，避免全量摘要随路由入口加载。src/main.ts、src/lib/catalogQuery.ts、src/App.vue 和 src/views/ExploreView.vue 为 4 个方向的 22 个一级分类生成固定路径，原主类参数转到对应页面，保留搜索、视图、排序和锚点，细分专题仍按参数筛选。沿用目录交互与返回位置，在分类标题增加可爬取链接。
- src/lib/pageHead.ts 将首页搜索标题设为「到底测什么？ · AI 评测知识库」，保留原有品牌和页面主标题。分类页按实际分类生成标题、摘要、标准网址和清单。详情面包屑的分类层与可见入口同步。
- src/lib/comparisonGuide.ts、src/views/DetailView.vue 和 src/styles/detail.css 在原推荐对比与版本关系之外补充同类详情链接，结合相邻条目、细分方向或标签，去除重复关系和归档目标。逐页检查后，621 个详情均有其他详情页直接链接，原有 434 项未被其他详情链接。保留现有评测原文、引用和附件。
- src/content/termIds.ts、src/content/glossary.ts、src/views/GlossaryView.vue 增加术语目录和 9 个独立术语页，提供释义、计算或情境示例、注意事项、相关文章、评测评分入口和原始参考资料。src/views/GuideView.vue、src/App.vue、目录侧栏及详情页增加入口。
- src/views/ExploreView.vue 将按分类重复筛选改成一次遍历计数。src/components/BenchmarkCard.vue 和 src/styles/benchmark-card.css 复用已有临近视口判断，延后非首屏卡片的装饰图标并留出布局空间。保留 456 张首页卡片的标题、摘要、标签和可访问链接。首页 HTML 从 1,061,864 字节降为 794,441 字节，gzip 约从 106 KB 降到 102 KB。
- scripts/postbuild.ts、scripts/verify-public-output.ts 和 scripts/sitemap-dates.ts 将新增路径纳入标准网址、唯一标题摘要、公开产物清单和站点地图校验。修改时间使用已提交的内容历史，缺失时不伪造日期。
- .github/workflows/pages.yml、scripts/indexnow.ts、.gitignore 在 Pages 构建时准备子路径验证文件和页面指纹，部署成功后核对验证文件并通知 IndexNow。只比较本站标题、摘要与主内容，包含删除的网址。首次或基线缓存失效时用当前全量建立基线，之后按差异发送。空差异不请求，失败不会保存为已接收，通知任务独立于发布结果。验证值、指纹文件不纳入版本库。
- tests/discovery.test.ts、tests/browser/layout.test.ts 覆盖分类归属、旧链接、筛选、导航、术语及推荐目标、IndexNow 作用域与模拟回执。根路径及 GitHub Pages 子路径各构建通过 664 个内容页。328 项单元测试通过，18 项浏览器测试通过（本地临时副本使用系统 Chrome），另抽测手机及桌面子路径页面。IndexNow 的网络回执使用模拟请求，并用临时目录实跑无变化流程。未推送、部署或向外部接口实际提交。
- 用同一批数据对照 698476e 旧版和新版，Chrome 本地逐轮交换执行顺序，预热后每版各 7 次。导航至 Vue 挂载中位数在 1280px 下为 1643 → 1584 毫秒，在 390px 下为 1576 → 1413 毫秒。绝对时间随机器负载波动，仅作本地对照，不代表线上用户体验。

## 2026-12-15 · Google 地图无法抓取排查

- 仅修改 UPDATE_LOG.md 记录站长后台操作。根站两份地图在昨日提交后有更新，今日各重交一次，Google 接收成功。Benchmark 地图今日已提交，未重复操作。三条记录复查均显示无法抓取、发现 0 页，无具体错误码。
- 三份文件均直接返回 200。根站 TXT 与 XML 的 26 个网址一致，XML 核心字段及 52 个多语言链接分别校验通过。Benchmark 的 632 项通过 XML Schema 校验。Google 11:26 的三次实时测试均允许抓取且获取成功，robots.txt 已读取，近 90 天主机状态正常，无人工处置及安全警告。实时测试不代表地图处理成功。未发现需要修改的生成代码，未部署。

## 2026-12-15 · Bing 地图提交与 AI 引用核查

- 根站地图已成功发现 26 个网址，缺少 Benchmark 子站地图。通过现有 Chrome 标签页提交 /whats-a-benchmark/sitemap.xml，Bing 确认接收，12 月 15 日刷新后状态为 Success，发现 632 个网址，与子站地图数量一致，实际收录总数仍待确认。未重交根站地图。
- Bing 网址检查显示子站首页已收录，10 月 12 日发现，最近抓取尝试为 11 月 17 日，不能据此判断本轮优化后的页面收录情况。
- 根站 AI Performance 的 Microsoft Copilots 和合作方报表截至 12 月 14 日，近 3 个月和 6 个月均显示 0 次引用，无被引页面，近 3 个月查询明细为空。后台提示数据处理可能需要 48 小时。仅更新 UPDATE_LOG.md 记录操作及基线，无代码或部署变更。

- 为核对两个平台的差异，再次刷新 Google 和 Bing。Google 三份地图均显示无法读取、发现 0 页，详情未给具体原因。三份文件直接访问均返回 200，robots.txt 允许抓取。Bing 两份 XML 仍成功，分别发现 26 和 632 个网址。本次仅补记核查结果，未重复提交或更改网站。

## 2026-12-15 · Google Search Console 提交 Benchmark 站点地图

- 通过已登录的 Chrome 原标签页核对根站属性。原有 /sitemap.xml 和 /sitemap.txt 两条记录，缺少 Benchmark 子站地图，已单独提交 /whats-a-benchmark/sitemap.xml。Google 确认收到，复查三条记录均显示无法抓取，发现页数为 0，未修改两条旧记录。
- 11:19 Google 实时测试子站 XML 允许抓取且获取成功。子站首页的索引检查显示 Google 尚未知晓该网址。地图中 632 个网址的整体收录量仍待确认。本次仅更新 UPDATE_LOG.md 记录后台操作，没有改动网站代码或部署。

## 2026-12-15 · Benchmark 搜索与访问来源核查

- 复查根站 sitemap.xml 与子站 whats-a-benchmark/sitemap.xml，均返回 HTTP 200 和 application/xml。根地图 26 个网址中不含 Benchmark，子地图 632 个唯一网址全部属于 Benchmark。两份地图需分别核对 Google 处理记录。
- 仅更新 UPDATE_LOG.md，记录线上核查范围，避免把站点地图数量当成实际收录量。根站保留两项验证标签及 Benchmark 地图声明。子站地图含 632 个不同网址，其中 621 个评测详情、5 个对比页面、6 个其他页面。
- 独立 Chrome 抽查首页、关于页、3 个评测详情和 5 个对比页，均返回 HTTP 200，标准网址匹配，未发现 noindex。页面初次加载只观察到本站请求，未检测到访问统计上报。Google 与 Bing 后台需要登录，尚未确认收录量、AI 引用量和实际访客来源。未修改站点代码、统计配置或部署。

## 2026-12-15 · PR #169 上线回查

- GitHub 检查 49449015753 通过，9cd8907 压缩合并至 main 的 698476e，文件树一致。Pages 49449461389 部署成功。线上首页包含 WhitePlusMS 发布者和独立摘要，站点地图列出 632 个网址。四组精选入口、九列静态首题、标准网址、分享地址及修改日期均已核对。本次仅在 UPDATE_LOG.md 补记上线结果。

## 2026-12-15 · 维护者信息、独立摘要与精选对比

- src/content/directory.ts、src/lib/pageHead.ts、src/views/AboutView.vue、GuideView.vue、CompareView.vue 为目录、入门、关于和对比配置独立搜索摘要，保持原目录介绍不变。WebSite 通过 publisher 关联 WhitePlusMS 的公开 GitHub 身份，关于页关联项目仓库，原始评测归属不变。
- src/lib/featuredComparisons.ts 从 src/lib/comparisonGuide.ts 提取四组既有问题与解读，统一生成固定路径、分享和推荐链接。src/main.ts 在生成与导航时按路径预取对应条目，src/composables/compare.ts 处理旧查询链接、固定列顺序、自由增删和清空撤销。src/App.vue 复用对比实例，避免切回自由对比时丢失题目和面板。src/components/ComparisonSelectionBar.vue 使用同一链接规则。
- src/composables/samplePreview.ts、src/components/ComparisonExample.vue 和 SampleViewer.vue 按评测 ID 存储公开首题预览，支持多列同时预渲染。仅取已有公开题面、选项和展示标记，不写入答案或原始记录。
- scripts/postbuild.ts、scripts/sitemap-dates.ts 和 scripts/verify-public-output.ts 加入四个精选网址与修改时间，校验公开状态、静态链接、发布者和首题。自由组合继续共用对比工具，避免批量生成低价值网址。
- tests/comparison.test.ts、tests/comparisonGuide.test.ts、tests/browser/layout.test.ts 覆盖精选路径、原有链接、增删、清空撤销、面板与切题连续性。
- 本地通过 324 项单元测试、类型检查和 GitHub Pages 子路径构建，校验 632 个静态页面。使用本机 Chrome 和适配子路径的临时测试副本，通过 4 项对比相关浏览器测试。另核验 390px 视口、关闭脚本后四组九列首题、复制链接、旧地址、增删和 514 个详情页预览。

## 2026-12-15 · 重构评测对比与详情页推荐

- src/views/CompareView.vue 将长表分成真实样例、任务与评分、更多参数。首屏并排显示任务简介和指标，提示同名指标仍需核对题集与条件。参数默认隐藏文字完全相同的行，保留独立来源链接，可切换显示全部。支持页内名称、别名和 ID 检索，直接增减选项，保留原分享链接、复制失败备用地址和清空撤销。
- src/components/ComparisonExample.vue 按需读取站内公开样例，各列独立切题、重试并链接到具体案例。标注本站解读、节选或公开样例，非本地样例展示访问限制与详情入口，不为缺失内容生成题目。
- src/lib/comparisonGuide.ts 新增四组精选问题和解读。优先推荐已登记关系，其次匹配精选组合、同类别共同标签或细分方向。src/views/DetailView.vue 与 src/styles/detail.css 在详情页提供直接对比入口。当前 621 项中 554 项有推荐，其他条目可手动选择。
- src/styles/comparison.css、src/styles/reading.css 拆出页面样式，移除重复的手机表格和旧选择栏样式。桌面并排展示，手机按维度纵向排列，沿用全站主题。
- tests/comparisonGuide.test.ts 检查推荐对象、顺序和完整组合。tests/browser/layout.test.ts 检查桌面与移动端数据一致、真实样例切换与独立重试、推荐跳转、筛选和受限样例。
- npm run build 通过，验证 621 条评测与 628 个内容页。322 项单元测试和 16 项浏览器测试通过。浏览器测试仅在临时副本中指定本机 Chrome，另人工检查 375px 和 1280px 截图。未改动原评测与样例数据。
- PR #168 同步主分支 #167 时，src/views/CompareView.vue 保留 /compare/ 标准路径和所选评测的动态标题，src/views/DetailView.vue 同时保留搜索元数据和推荐入口。UPDATE_LOG.md 合并两份更新说明。

## 2026-12-15 · PR #167 上线回查

- 运行 49444230560 的检查全部通过，cb97201 压缩合并到 main 的 d094de5，文件树一致。Pages 49444654284 部署成功。线上 sitemap.xml 有 628 个网址及 628 个 lastmod。SWE-bench Verified、MMLU、HumanEval 静态首题、标准地址、JSON-LD 和分享标签通过抽查，分享图返回 200。本次仅在 UPDATE_LOG.md 补记。

## 2026-12-15 · P0 搜索与案例预渲染

- src/lib/pageHead.ts、vite.config.ts、src/lib/siteUrl.ts 从部署地址生成标准网址与分享链接。提供 Open Graph、Twitter 摘要卡及现有站点图标。结构化数据涵盖站点、分类目录、评测术语、面包屑、入门文章、对比及关于页，404 排除索引。
- src/views/ExploreView.vue、DetailView.vue、GuideView.vue、CompareView.vue、AboutView.vue、NotFoundView.vue 提供对应路径和内容信息。标准网址忽略筛选、对比查询和锚点，避免目录地址重复，不改变页面 H1。
- src/main.ts 和 src/composables/samplePreview.ts 通过 Vite SSG 的页面初始状态传递首题。src/composables/sampleLoader.ts 复用题集验证。src/components/SampleViewer.vue 在首屏提供公开题名、题面与选项，数据到达后沿用原交互。只读取通过现有发布筛选的公开 JSON，不将答案、原始记录或整套样例嵌入页面。组合评测使用其原定组成项，外部或受限案例保留原入口。
- scripts/sitemap-dates.ts、scripts/postbuild.ts 根据评测资料、组成项、目录相关条目和固定页源文件的 Git 提交时间生成 lastmod，缺乏完整历史时省略，避免刷新部署时间冒充内容修改日期。新增静态标准网址、分享字段、JSON-LD 和案例加载占位检查。
- GitHub 仓库简介去掉过时的 84 项数字，改为介绍四类内容和使用方式，保留原主页链接。根站点地图入口的独立改动记录在 whiteplusms.github.io 仓库。
- scripts/postbuild.ts 将 assets/brand/benchmark-icon.png 复制到发布目录 assets/benchmark-icon.png，避免 Node 加载指南组件时直接导入 PNG。
- 按 GitHub Pages 子路径完成构建和 628 页检查，621 个评测详情中 503 个自有样例与 11 个组成项完成预渲染。390px Chrome 禁用 JS 验证 MMLU、HumanEval、SWE-bench Verified 和 AA Intelligence Index。启用 JS 验证题目切换、原始数据、导航、对比和标准地址。320 项自动化测试通过，逐页核对 628 个网址、时间戳与分享图文件。

## 2026-12-15 · 合并并发布 PR #166

- PR 检查 49440195374 全部通过，将 df86fd8 压缩合入 main，提交 25555a9。核对文件树一致，文件改动与原因见下方记录。
- Pages 发布任务 49440678563 成功。线上确认关于页显示核验、许可和纠错说明，保留新建 Issue 链接，旧日志地址跳转到评测目录，首页和站点地图无日志入口。仅在 UPDATE_LOG.md 本地补记发布结果。

## 2026-12-15 · 移除公开更新日志，精简关于与收录规范

- 公开更新记录与查阅评测的关系较弱，且容易过期。删除 src/views/ChangelogView.vue 和 src/content/changelog.ts，移除日期分组、筛选、展开及配套样式。保留仓库内 content/changelog.json 的历史记录和 UPDATE_LOG.md，不再将这些记录展示在站点。
- src/App.vue、src/views/ExploreView.vue 移除页脚和目录侧栏入口。src/main.ts、scripts/postbuild.ts 将 /changelog/ 的站内路由和静态旧书签导向评测目录，与 /releases/ 共用静态跳转逻辑。旧地址不进入站点地图。
- src/views/AboutView.vue 移除统计卡片、发布脉络、重复导航和宣传文案，不再加载目录与发布数据。改为单栏介绍网站用途、资料核验、样例版权与许可、反馈纠错，更新页面摘要，反馈按钮直达 GitHub 新建 Issue 页面。
- tests/browser/layout.test.ts 增加旧地址、入口移除、关于页内容、反馈链接与窄屏溢出检查。npm run build 通过，验证 628 个静态内容页及 404。本机 Chrome 定向测试 2 项通过，覆盖 375 和 1440 像素宽度。检查全部 633 份 HTML 与站点地图，未发现旧日志入口。

## 2026-12-15 · 独立页面标题与摘要

- PR #165 通过检查 49439578912，压缩合并至 main 的 c2ade3f，文件树与 a6ce5a9 一致。GitHub Pages 部署 49440003860 成功。线上首页、SWE-bench Verified、MMLU 和 HumanEval 均返回 HTTP 200，静态 HTML 中标题、描述各一份，内容与页面匹配。仅在 UPDATE_LOG.md 补记上线验证。

- package.json、package-lock.json 将 @unhead/vue 从 3.4.1 对齐到 vite-ssg 使用的 2.1.17，避免两套页面头部管理器并存。index.html 移除固定标题和通用摘要，改由页面生成。
- src/lib/pageHead.ts 统一「内容名称 · 到底测什么？」规则。src/views/DetailView.vue 取评测名称和已有定义摘要，避免重复前缀。保留原 H1、正文、案例、样式及交互。
- src/views/ExploreView.vue 为首页保留双语品牌，为其他目录使用分类简称与分类介绍。src/views/CompareView.vue 按所选条目动态命名，未选足两项时显示评测对比。src/views/GuideView.vue、AboutView.vue、ChangelogView.vue、NotFoundView.vue 分别提供入门、关于、更新日志及未找到页的标题和说明。
- scripts/postbuild.ts 在静态输出阶段核实每个收录页面仅有一份非空标题和描述，跨页面重复时阻止构建并报告路径。旧地址跳转与 404 不纳入唯一性检查。
- 以 /whats-a-benchmark/ 构建并通过类型检查，629 个页面标题、摘要均唯一。逐一核对 621 个评测标题，Chrome 实测直达、返回目录、浏览器后退和双评测对比通过。SWE-bench Verified 的正文 HTML 与修改页面模板前一致。

## 2026-12-15 · 合并并发布 PR #164

- PR 检查 49438118054 通过后，将 2205014 压缩合并到 main，生成 564c3bf。两份提交的文件树一致，具体文件和修改原因见下方记录。
- GitHub Pages 任务 49438656346 成功。线上核对 /releases/ 返回立即跳转至目录的 HTML，首页和站点地图无旧入口，Terminal-Bench 4.1 详情直接链接 DeepSeek 官方资料。本次仅在 UPDATE_LOG.md 补记合并与验证结果。

## 2026-12-15 · 移除独立发布资料页

- 发布资料只覆盖部分模型，单独按月展示容易让读者误以为这是完整发布记录。删除 src/views/ReleasesView.vue，清理 src/styles/reading.css 的专用样式和 src/lib/displayFormats.ts 的月份分组函数。
- src/App.vue 移除页脚入口，src/views/AboutView.vue 改为说明原文位置。src/views/DetailView.vue 直接在新标签页打开官方报告，保留 content/releases.json 的 22 份资料及关联数据。
- src/main.ts 将旧路由指向评测目录。scripts/postbuild.ts 从站点地图移除旧页面，给 GitHub Pages 生成禁止索引的相对路径跳转，旧书签仍可进入目录。
- tests/content.test.ts 移除已失效的月份锚点测试，tests/browser/layout.test.ts 增加旧书签跳转、目录入口和官方链接回归测试。生产构建及本机 Chrome 定向测试通过，核对 227 处报告链接与数据一致，站点地图无旧地址。

## 2026-12-14 · 合并并发布 PR #163

- PR CI 49302087662 通过后，将 1b7b93d 所在分支压缩合入 main，生成 bc0f2af。核对两者文件树完全一致，六项评测和标识改动见下方两条记录。
- GitHub Pages 49309189224 的 build 和 deploy 均成功。本地 main 已快进至同一提交，原有未提交日志保留。本次合并操作仅在本地 UPDATE_LOG.md 补记，无额外业务文件改动。

## 2026-12-14 · PR #163 核对原始样例与标识

- content/brands.json、content/assets/logos/{swe-sweep,tsinghua-university}.png 记录 SWE-sweep 官网水豚图标、清华大学官网 favicon 中的校徽及来源。content/benchmarks/thu-researchmath.json 使用学校标识，content/reviews/thu-researchmath.json 同步指纹。未找到公开原题或专属标识。
- content/benchmarks/swe-sweep.json 改用项目图标。按固定 task.toml 核对 dateutil 2.6.0 和 Apache Arrow 11.0.0，补充各自 10、47 项验收配置与分模型统计，修正把 Apache Arrow 当作 Python 项目的说明。依据固定 LICENSE 仅展示配置事实、转述与链接。
- content/benchmarks/osworld-2-1.json 增加官方轨迹库和三个 v2.1 文件入口。固定清单 a9cd5b0 中 GPT-6 Astra Max、Muse Spark 1.2、1.3 三个 ZIP 匿名 HEAD 均返回 401 GatedRepo，未下载或推定包内内容。
- content/benchmarks/{terminal-bench-4-1,terminal-bench-science-0-1,deep-swe-v1-1}.json 明确指令与执行记录的区别。逐条比较固定上游 instruction.md，去掉首尾空白后 2 + 3 + 4 条原文一致。Terminal-Bench 与 OSWorld 现有图标与官网文件 SHA-256 一致。
- npm test 321 项通过，补充许可说明后再次执行 npm run validate 和 npm run content:generate 通过。生成目录中六张卡片的标识文件均可读，四张卡片共 11 个样例。未复跑模型。

## 2026-12-14 · 收录 DeepSeek-V4.1-Flash-1214 评测

- content/releases.json 新增 1214 发布记录，按官方主表关联 Terminal-Bench 4.1、Terminal-Bench Science 0.1、SWE-sweep、OSWorld V2.1 和 THU-ResearchMath，记录 1017 与 1214 的分数及 Claude Code 适用范围。另关联耗时图中的 DeepSWE v1.1，图表重合的 Terminal-Bench 只计一次。复用五张已有卡片。
- content/benchmarks/thu-researchmath.json 补齐唯一缺失项。依据 DeepSeek 中文更新日志与模型卡脚注，将 65 道研究级数学题归属清华大学，记录六款模型成绩。题集私有，保留未知的首发日期和许可，不推算正确题数，不添加模拟样题。
- content/reviews/thu-researchmath.json 保存定义、任务、规模、访问、许可、样例与评分七项来源核对记录及内容指纹，供发布校验使用。
- npm test 全部 321 项通过，npm run validate 通过，同步前本地目录含 615 个公开条目、1128 个样例和 22 份发布记录。逐一回读六个关联 ID，均匹配目标版本。分数来自厂商报告，未复跑模型。
- 基于 origin/main 的 2bd44c3 创建 codex/deepseek-flash-1214 单独提交本次收录，保留本地其他日志。同步后重新执行 npm run validate 通过，共 621 个公开条目、1139 个样例和 22 份发布记录。

## 2026-12-13 · PR #162 样例与来源修正

- content/benchmarks/arena-agent.json 将样例原始数据中的指数名替换为官方租约摘要首句，标注引用范围、出处和未公开的材料。按原文说明用户提出异议后助手才识别文字并核对页面。
- src/components/SampleViewer.vue 调整未附答案的编辑样例和原始节选的共用提示，引导读者查看实际提供的节选与出处，避免承诺完整会话或附件可下载。
- content/benchmarks/mask-honesty.json 与 content/reviews/mask-honesty.json 为数据规模与访问范围补入论文 v3 第 4.1 节，区分公开快照 1,000 题、另行留出的 500 题与数据卡正文 1,028 条的差异，更新核验记录和内容指纹。
- content/benchmarks/wildsongbench.json 与 content/reviews/wildsongbench.json 区分提示文件的 prompt 和复现清单的 prompt_index、style。原始来源指向清单，保留两份文件首行入口。逐条比对 192 个索引与对应歌词，更新字段依据和内容指纹。
- UPDATE_LOG.md 记录本次修正。内容校验通过，仍为 620 张卡、1,139 个样例和 21 份报告。三张卡均在 Chromium 下检查了 390px 和 1366px 的样例切换与来源链接。

## 2026-12-13 · 补录六项评测并更新五张已有卡片

公开目录由 614 张增至 620 张，新增 11 个案例。以下文件均位于 content/benchmarks/，六张新卡在 content/reviews/ 下各有同名核验文件，逐项记录来源、规模、样例、复用范围和判分依据。

- amazon-shopping-queries-esci.json 补齐商品搜索的排序、四分类和替代判断。按固定表复算共 2,621,288 对。信封样例 554 的 small_version 为 0，仅用于大集分类，已按商品 ID 与地区回查商品名称。
- musr.json 补齐多步常识推理。三份 CSV 按记录合计 756 题，以耳机位置题说明人物获得信息的顺序。
- mask-honesty.json 区分事实准确性、压力下的陈述与回避。列出六组公开数据合计 1,000 条与说明正文 1,028 条的差异。
- voice-arena-entity-bench.json 区分 931 段公开录音与 4,739 段全榜，按整段和逐实体分别解释，附转诊样例原站入口。
- crosspoint-bench.json 统计 1,000 道题的四类分布，按第 282 行链接两张同场景原图，区分掩膜命中与选择题计分。
- wildsongbench.json 收录 192 道歌曲生成题，说明不同生成预算对选样的影响。首题仅转述创作要求，未转载歌词与音频。
- arena-agent.json 补充十二月多模态指数、可交叉的职业筛选与租约 OCR 匿名案例，保留 Agent Mode 入口。
- matharena-arxivlean.json、matharena-arxivmath.json、matharena-brokenarxiv.json 分别补入十一月 50、49、62 题的固定文件、方法与首题。保留六月各五条案例，分开说明证明核验、两次尝试平均及三分制。
- aa-robotics.json 追加官方发布的搭塔片段与通过条件，保留原版本及两条既有样例。视频结果依据资料包记录，未自行复跑机械臂或模型。
- UPDATE_LOG.md 记录本轮范围与验证。未调整分类、核验基线或页面代码，未引入外部媒体文件。

验证通过 npm run validate（620 张、1,139 个案例、21 份报告）、npm test（321 项）、npm run build（含类型检查、629 个静态页面与 404）。本地 Chromium 检查六项分赛道搜索、11 个详情页的 390px 布局及多案例切换。


## 2026-12-13 · 公共页脚固定显示 ICP 备案号

- src/App.vue 直接展示京ICP备2026001823号-3，点击后在新窗口打开工信部备案官网。所有部署环境使用同一页脚，GitHub Pages 和腾讯云无需单独配置。
- 删除本分支新增的 .env.example 和备案变量判断，避免重复配置。src/styles/layout.css 移除条件选择器，保留桌面三列居中和窄屏纵向排列。
- 无备案变量构建通过。除旧版医疗跳转入口外，624 个 index.html 均包含备案号和查询链接。Chrome 验证首页在 390、801、1536px 下居中且不重叠。未修改线上部署。

## 2026-12-12 · 合并 #157 并核对分支

- 将 #157 审核通过 CI 的提交 16023c1 压缩合入 main，生成 7eed97e。GitHub Pages 构建发布成功。本地主工作区快进到相同提交，保留原未提交日志。
- 比较文件树确认本地 codex/aihot-17-benchmarks 与合并结果一致，远端源分支已自动移除。本地分支保留供核对。codex/optimize-logo-delivery 有 3 个独立提交，另有草稿 #158，未合并或删除。
- 本次仅在本地 UPDATE_LOG.md 记录操作。合并内容对应下方评测卡及标识变更记录，无额外业务代码变更。

## 2026-12-12 · 核查全部 614 张卡，补充 23 张卡的标识

- 逐项检查 brandIds。原有 25 张为空，现有 612 张配置标识。EmbodiedX 和 PMPP-Hard 未确认可归属的项目或机构标识，继续显示文字。保留原发布者署名，作者单位仅作归属提示。
- 更新 content/benchmarks/ 下的 mveb.json、mmeb-v3.json，分别使用 MTEB 和 VLM2Vec。核对事实内容不变后更新 content/reviews/mveb.json 和 content/reviews/mmeb-v3.json 的指纹。libero-plus.json 和 libero-dynamic.json 采用 LIBERO 系列标识。
- 同目录 analog-design-bench.json、razavi-bench.json 提取官网内嵌图标，finbenchmark.json、judgebench.json、r2r.json、simpler.json、toto.json 使用项目站图标或仓库标识。JudgeBench 保留原图比例。
- 同目录 crit-bench.json、deepshop.json、finqa.json、horizonmath.json、hotpotqa.json、humanoidbench.json、medcalc-bench-verified.json、mmlongbench-doc.json、opendecisions.json、rtaste.json、sweep-bench.json、truthfulqa.json 分别使用论文署名单位 KIT、阿姆斯特丹大学、UCSB、牛津大学、CMU、UC Berkeley、原版作者单位 NLM、南洋理工大学、哈佛大学、明尼苏达大学、东京大学和牛津大学的标识，未拿评测使用方、赞助商或个人头像代替。
- content/brands.json 登记 18 个资源来源。content/assets/logos/ 新增 analog-design-bench.svg、razavi-bench.svg、uc-berkeley.svg、vlm2vec.webp、judgebench.jpg，以及 finbenchmark、harvard、kit、nlm、ntusg、oxford、r2r、simpler、toto、ucsb、umn、university-of-tokyo、uva 的 PNG 文件。部分站点小图标仅转换容器格式。
- tests/concrete-task-evidence.test.ts 和 tests/browser/layout.test.ts 改用 PMPP-Hard 检查无标识时的文字回退，保留 SWEEP-Bench 的样例和标题布局测试。内容校验、316 项测试、9 项浏览器布局测试和构建通过。另检查 23 个详情入口与本地标识解码，37 项外链逐个读取图片。外链可用性仅代表本次访问。

## 2026-12-12 · MVEB 与 MMEB-V3 标识复查

- 复核两篇论文首页、GitHub 代码树、项目主页和榜单。MVEB 榜单沿用 MTEB 圆点图标。MMEB-V3 的仓库图与榜单 overview.png 文件一致，属于任务概览。主页 logo_1.png 的引用已注释且请求返回 404，HF 头像为 VLM2Vec。
- 仅更新本地 UPDATE_LOG.md，检索材料保存在忽略目录 .scratch/ahlogos/。尚未确认两项专属图标，未改卡片、品牌库或 PR #157。

## 2026-12-12 · 新增 17 张评测卡，按版本保留旧入口

- 在 `content/benchmarks/` 新增以下 17 个同名 JSON 文件，每项在 `content/reviews/` 增加对应核验文件。记录定义、任务、数据构成、访问、复用、案例和评分共七类主张，保留证据位置、独立核对的数字和内容指纹。未改 597 项存量基线。
- `browser-use-shopping-benchmark`、`browser-use-bench-v2-1-1` 分别展示购物加购和新闻视频实际播放。第 185 题属于 200 题修订包，未将 180 题榜单成绩移入。另以 `enterpriseops-gym` 展示原版工具干扰配置，`liveworldbench` 展示变速分拣，`psival` 展示长期协调与授权。保留分拣基准的统计分母差异，足球场景不套用全榜均分。
- `coffeebench`、`julius-deepfinance`、`semianalysis-agentx` 分别展示模拟经营、交易定价、推理请求回放。另加 `mveb` 和 `mmeb-v3` 两张向量检索卡，分别核对音视频样本和网页操作轨迹，归入专用评测赛道，未转存媒体或借用其他项目图标。
- `compression-bench` 与 `mini-frontier-lab` 提供文件还原和长序列微调任务，区分单题目标、作者参考值与整榜成绩。`arpa-e-go-challenge-3` 使用合成电网和同一场景的两队成绩，明确是求解器竞赛。场景 231 对应官方工作簿 data 第 286、1848 行及 sdata 第 2、3 行。`fireworks-specialized-intelligence-index` 用两个单榜的实际数据解释分区排名。
- `legal-research-vals-v2`、`vals-index-v2-3`、`odysseys-2` 独立建卡。更新 `legal-research-vals.json`、`vals-index-v2-2.json`、`odysseys.json` 的新版入口，保留原网址和旧版案例。Vals Index v2.3 使用八项成员及行业权重，复用成员题目。更新 `enterpriseops-gym-aa.json`、`epiq-corporatebench.json`、`tau3-banking.json` 的原版或分区榜链接及依据。
- `content/brands.json` 登记标识来源，`content/assets/logos/` 添加 `arpa-e.png`、`browser-use.png`、`julius-research.png`、`sakana-ai.png`、`compression-bench.svg`、`fireworks-ai.svg`、`liveworldbench.svg`、`mini-frontier-lab.svg`。仅用于识别项目或发布方。
- 目录由 597 张增至 614 张。运行内容校验、316 项项目测试、11 项 Python 回归测试和生产构建，通过 614 条记录重建与 623 页静态校验。核查的是公开材料及已发布结果，未重跑模型、求解器或真机。

## 2026-12-12 · AIHOT 按正式评测版本分卡

- `docs/reviews/2026-12-12-aihot-benchmarks.md` 补充分卡结论，避免新版覆盖旧版案例及评分口径。Legal Research Bench v2、Vals Index v2.3、Odysseys2 改列新增版本卡，AA-Robotics v0.1 仍为同版补例。新增候选从 14 调整到 17，含两项特殊类型。
- `docs/reviews/2026-12-12-aihot-recheck.md` 补充 Browser Use Bench 的版本边界，避免跨版借用题目。已核对现有 Terminal-Bench 和 Vals Index 分卡及 related 关系。两份本地审核文档沿用忽略规则，未改正式卡片或程序。

## 2026-12-12 · AIHOT 未建议新增的 18 项复核

- 新增本地报告 `docs/reviews/2026-12-12-aihot-recheck.md`，在 `docs/reviews/2026-12-12-aihot-benchmarks.md` 增加复核入口。为区分缺样例和不宜重复收录，回查 HF 分片、论文附录、发布验收、竞赛输入和排名方法。建议独立新增 6 项、按专项或导航类型收录 2 项、沿用已有卡 4 项、暂缓 1 项、仅留工程与模型资料 5 项。
- 纠正 AECI 现卡定位、JobBench Easy 同 ID 不同题、Browser Use 修订版样例与 SII 分区排名解释。复算 LiveWorldBench 分母，核对 11–28 编号及相对链接。临时核验文件留在忽略目录 `.scratch/aihot-check/` 等，报告沿用本地 docs 忽略规则。未改正式卡片、网站或发布配置。

## 2026-12-12 · AIHOT 候选逐项审核

- 新增本地审核报告 `docs/reviews/2026-12-12-aihot-benchmarks.md`，对照 3d09672 的 597 张卡，拆开 Data Science 和 KernelGen 1P，逐项记录数据、图标来源、实际用途、采用与证据限制。28 项分为新增 6、更新 4、优先补证 4、关联去重 5、暂缓 4、仅作资料 5，另核 RMBench 任务数勘误。
- 为判断研究评测能否提供可核的实际案例，复查公开题库、结果、论文和图标，复算 cedict 压缩比。临时材料在 `.scratch/aihot-check/` 和 `.scratch/aihot-{first,second,third}.md`，与报告均由现有忽略规则排除。检查了报告编号、逐项来源、图标说明和本地链接。未运行模型或现场设备。
- 仅更新本说明和本地审核材料。未改正式卡片、品牌资产、发布配置或网站行为。

## 2026-12-12 · 新卡发布核验

- `content/verification-baseline.json` 固定 a806542 的 597 个卡片 ID，保留既有卡片的发布规则和数据。新增 ID 从首次公开起须提供独立核验记录。
- `scripts/content-cli.ts` 和 `scripts/new-card-review.ts` 增加 review 命令，生成七组待核验主张并拒绝覆盖旧记录。对照六字段契约，检查核验日期、来源定位、结论、卡片内容指纹及规模数字，防止仅靠研究状态或旧记录发布。
- `scripts/content-pipeline.ts` 在发布、归档、校验、生成和构建共用的读取流程执行检查。草稿可继续编辑，核验材料仅保存在维护目录。
- `content/reviews/README.md` 说明如何独立取值和复核证据。原始来源语义仍由审读人判定。
- `tests/content.test.ts` 固定存量名单摘要，验证无记录、错误规模、无关引用、未通过结论、改版和直接写文件的拦截，以及正常发布、撤回和核验材料隔离。

## 2026-12-12 · 对齐最终轮事实修复的页面口径

- `content/benchmarks/roboflow-vision-evals.json` 同步两项总分的评分名称，明确在专项内共享样本。引用官方退役页补回视觉推理裁判和三次运行的半极差说明，标明旧五项聚合来自本站历史记录。
- `content/benchmarks/scanqa.json` 统一版本、摘要和详细统计中的问题单位，摘要保留答案数和去重问题数。 `content/benchmarks/safe-teen.json` 将版本对应到论文 v1 和 12 月榜单，补回 10 月作者报告中的 17 个模型。
- `content/benchmarks/balrog-nethack.json` 给评分字段补论文附录。 `content/benchmarks/mka.json` 记录发布说明标题与元数据的差异。 `content/benchmarks/deep-swe-v1-1.json` 补充公开配置的 Pass@1 分母。 `content/benchmarks/openvibeeval.json` 明确默认排序和 Adjusted Score 分列。
- `tests/catalog-final-facts.test.ts` 增加页面显示字段、历史评分、来源和评分限制的回归检查。样例、附件和关联字段保持原样。

## 2026-12-11 · 修复最终轮存量评测卡事实错误

- `content/benchmarks/balrog-nethack.json` 修正 metric.description。FAIL: 去掉独立里程碑成就合成项。表述为依据人类数据分别按到达深度和经验等级换算进度并取最大，区分游戏原生分数。
- `content/benchmarks/deep-swe-v1-1.json` 修正 metric.description。官网已明确标记 Pass@1，建议说明榜单表头，不从标签推断采样或聚合实现。
- `content/benchmarks/mka.json` 修正 dataProfile.scale。固定公开清单的十条 metadata.json 只有九个不同 Vertical，Engineering 出现两次。将公开展示集“每个领域一例”改为“按发布元数据覆盖九个行业方向，其中 Engineering 有两例”。
- `content/benchmarks/mmlongbench-doc.json` 修正 dataProfile.scale[0]。FAIL: 将定稿的 130 改为同一摘要明确的 135，原题数维持；避免暗示官方与仓库文件必然口径不同。
- `content/benchmarks/openvibeeval.json` 修正 metric.description。正式卡自述持续更新，当前方法页与卡片公式里的系数 4 直接不一致。须更新系数或为历史系数给出历史方法日期。
- `content/benchmarks/refspatial-bench.json` 修正 metric.description。将“再对全部题目取均值”改为“对纳入统计的题目取均值；解析抛出异常的题被跳过，空点集记零”。
- `content/benchmarks/roboflow-vision-evals.json` 修正 dataProfile.scale、metric.description。卡片用现在时声称官网公开五类，但官方当前入口只有两类；应加历史版本标识 卡片使用五项综合公式和重复运行半极差，需限定历史版本。
- `content/benchmarks/safe-teen.json` 修正 dataProfile.scale。卡片将 32,555/17/18 表述为当前公开榜单，现行表已不同。建议引用已固定首发快照或注明最新易变值。
- `content/benchmarks/scanqa.json` 修正 dataProfile.scale、metric.description。41,363 指问题记录数，卡片称为 QA 对会掩盖一问多答的单位。宜直接写为 41,363 个问题和 58,191 个答案。 卡片把 Unigram F1 与 Top1 和 Top10 并列。宜明确 F1 仅用于 Top1。
- `tests/catalog-final-facts.test.ts` 增加针对本轮评分、统计与版本口径的回归。样例和关联资料完整保留。

## 2026-12-11 · 校正 Crossmodal-3600 图像来源分组

- content/benchmarks/crossmodal-3600.json 更正数据划分栏。固定署名表的 3,600 张图按 Open Images 来源划分为 train 1,745、validation 456、test 1,399。这三个数用于说明原图来源子集，Crossmodal-3600 使用整组图像做多语图像描述评测。保留样例、媒体、署名和原始证据。
- tests/crossmodal-attribution.test.ts 核对三类来源计数及评测用途。

## 第一批核验收尾

- 将 content/benchmarks/mmmu.json 的两处评分源码引用固定到实际审读提交 b26bdefc，下载文件的 SHA-256 与逐卡档案一致。tests/stock-pilot-facts.test.ts 新增固定链接回归，便于持续复核两种题型的评分说明。

## 2026-12-11 · 存量内容核验第一批

从历史 578 张待核验卡中选取七类 30 张。按六字段契约逐项审读，保留风险、来源定位、实际复算和临时副本错误注入记录。本批涉及的正式文件如下。

- `content/benchmarks/aa-agentperf.json` 澄清动态前缀在每阶段每条轨迹开头设置。
- `content/benchmarks/speed-bench.json` 区分浮动论文入口与固定 v1，保留版本历史并增加首版定位。
- `content/benchmarks/mmmu.json` 将总体准确率明确为同时覆盖选择题和开放题，补充官方判分实现。
- `content/benchmarks/pusht.json` 区分覆盖率、归一化奖励、回合成功及 500 回合汇总；对齐严格阈值并修正已有录像的解释，保留原记录。
- `content/benchmarks/swe-bench.json` 将原版评测的 resolved rate 解释限定到固定 harness 的通过与维持语义，补充源码。
- `tests/stock-pilot-facts.test.ts` 为上述五张卡各增加一项针对错误字段的固定回归。

## 2026-12-11 · 修正三张评测卡的事实说明

- `content/benchmarks/dpg-bench.json` 修正 ELLA 论文身份、发布日、原 CSV 标识及评分来源，说明总分和分类分分别使用哪一组结果。
- `content/benchmarks/swe-bench-verified.json` 固定官方 grading.py 版本，校正两类测试的状态及完整解决条件，保留历史成绩的解释范围。
- `content/benchmarks/sugarcrepe.json` 依据原论文表 6 收紧摘要与副标题，并补充两种文本基线的局限和来源。
- `tests/dpg-facts.test.ts`、`tests/swe-verified-facts.test.ts`、`tests/sugarcrepe-facts.test.ts` 分别覆盖本次更正的来源、计分语义及能力边界。三卡共九条样例与基线逐字段一致，所有关系及媒体保留。

## 2026-12-11 · 核对 LIBERO 示范数据与评测 rollout 的用途

- `docs/research/verification-results/libero.json` 保存人工审读的六字段结果。读取固定版本训练集说明、episode 元数据、第三方运行日志与官方单任务评测函数；两条样例正确区分 train 与第三方单次成功，总体成功率留空。
- `tests/test_verification_records.py` 对照卡片与该记录，验证错换训练来源或运行 seed 后，成功标志不能用于原 rollout。原有 3DSRBench、ARC-AGI-2、GSM8K 回归保留。
- `docs/reviews/2026-12-11-benchmark-evidence-feasibility.md` 集中记录结论、证据和两张卡各自的会话计时，补记 3DSRBench 公开文案修订。LIBERO 卡片本身无需纠错，未重新运行模型。

## 2026-12-11 · 修正 3DSRBench 公开评分说明

- `content/benchmarks/3dsrbench.json` 更正流程、指标名称、指标说明与比较限制，区分选项轮换和图像翻转增广。固定脚本保留字面后缀 `-flip`，原图及翻转图分别成组。更新本次核验日期。
- `tests/test_verification_records.py` 在既有四行反例旁检查卡片实际发布的流程和指标，拦截原错误句回流。GSM8K 同数错源、ARC-AGI-2 的 2/3 次冲突、3DSRBench 的历史失败记录继续进入同一 PR 必需检查。本地 10 项 Python 回归通过。
- 本轮 3DSRBench 卡片审读、改写与定向测试用时 38 秒（北京时间 11:26:47–11:27:25，Codex 会话墙钟，不含等待 CI 与部署）；人工独立复核工时无记录。此前复核的历史失败记录保留其原始版本指针。

## 2026-12-11 · 固定六字段契约，验收人工记录，复核 3DSRBench

- `docs/research/verification-result.schema.json` 固定六个必填字段、四种已有状态和原因码规则。`scripts/verify_gsm8k.py` 在生成结果时应用此契约，正常与错源结果的数据格式保持一致。`docs/adr/0004-gsm8k-verification-pilot.md` 补充依赖、契约及离线审读命令。
- `scripts/validate_verification_records.py` 复用同一契约，逐份检查研究目录中的人工 JSON，核对固定 revision、登记的来源 URL、文件摘要格式、行号定位、原文短句、适用条件与冲突解释。`tests/test_verification_records.py` 覆盖合规记录、错源链接、缺字段、空白条件和缺少未解决原因等反例。`.github/workflows/pr-ci.yml` 将新回归纳入必需检查，并安装 JSON Schema 校验依赖。
- `docs/research/verification-results/3dsrbench.json` 以六字段保存 `failed / SCORER_BEHAVIOR_MISMATCH`。`docs/reviews/2026-12-11-benchmark-evidence-feasibility.md` 记录论文对应段落、卡片原句、固定脚本、官方 circular TSV 的前四条 qid 和复现条件。人工命中 1、1、1、0 时，原脚本的模型行输出 50.0%，据此否定“该脚本删除 -flip 并合并原图与翻转图”。本次未复算全量成绩或更改卡片。
- 新契约下 GSM8K 固定证据实测 13/13 通过，人工目录两份记录通过，9 项离线回归通过。

## 2026-12-11 · 用两张卡检验字段级核验结果

- `docs/research/verification-results/arc-agi-2.json` 新增独立的人工核验记录。两条主张分别指向同一固定 README 的第 25、46 行，保存原文短句、次数和适用条件，同时保留文件摘要、执行条件待证及未能裁决的原因。该记录位于研究目录。
- `docs/research/benchmarks/arc-agi-2.md` 用独立记录替换原先内嵌的 JSON 草案，集中说明字段语义和实验结论。实读固定文件确认 README 摘要与行号；复算 GSM8K 七份证据，正常卡 13/13 通过，两个配置的 test 分片各 1,319 条。只在内存副本替换来源路径即得到 `failed / SOURCE_IDENTITY_MISMATCH`；ARC 结果仍为 `conflicted / SOURCE_CONFLICT`。
- `tests/test_verify_gsm8k.py` 新增跨案例回归，直接调用 GSM8K 核验器并读取 ARC 记录，校验六个共有字段、状态、确定值以及证据与主张的对应关系。五项 Python 离线测试通过。`.github/workflows/pr-ci.yml` 在现有 `Validate PR` 中运行该测试集。试验只消费核验结果，未修改两张卡、核验器实现或站点发布规则。

## 2026-12-11 · ARC-AGI-2 尝试次数来源复核

- `docs/research/benchmarks/arc-agi-2.md` 修订早期笔记对尝试次数的概括。在同一份固定 README 中，成功准则写每个测试输入 2 次，文件格式写 3 次。报告分别记录来源位置、适用条件与冲突处理，也区分界面行为和有独立规则的比赛。卡片、运行时与 GSM8K 允许清单保持本次研究前的行为。
- `docs/adr/0004-gsm8k-verification-pilot.md` 以 `afdc122` 标记 GSM8K 第一阶段基线，登记 P2 启动恢复待验证事项，以及判断当前站、暂存站和备份能否恢复的条件。
- 对本地 GSM8K 实验副本仅做只读盘点。其根目录保留 10 份实验日志及两份复现实验脚本，在主工作区和原开发工作树根目录均未找到同名同内容副本。`final-trial.log` 记录两次故障、随后重建成功和 2,451 个文件的整体摘要。遗留暂存目录仅见 `next`，未见 `previous`；不能凭此认定有可用备份。已保留实验原件。

## 2026-12-11 · GSM8K 样例撤回隔离与本地构建失败保护

- 以已部署的 `7f8199d` 为基线。`content/publication/gsm8k.json` 登记七个可发布的样例 ID 及其允许使用的附件。`scripts/gsm8k-publication.ts` 校验清单并按使用位置过滤样例、附件、海报和字幕。`scripts/content-pipeline.ts` 保留作者原文，向目录、详情、组合入口和资源复制环节提供过滤后的记录。撤回全部样例后卡片继续公开，站内样例文件退出新站。
- `content/benchmarks/gsm8k.json`、`src/content/schema.ts` 把下载题的中文时间轴随题保存并校验。`src/components/Gsm8kPilot.vue`、`src/components/Gsm8kScene.vue` 和 `src/styles/gsm8k-scene.css` 只渲染当前样例提供的图解。`src/content/gsm8kExperience.ts` 和 `src/content/benchmarkDetailIntros.ts` 移除写死在前端的逐题内容，删除只被旧测试引用的 `src/composables/gsm8kWorkbench.ts`。七道题仍按原有顺序公开。
- `scripts/build-site.ts` 持有内容锁并在同卷暂存站点，独立的 `scripts/render-site.ts` 执行 SSG，使渲染器意外退出时父进程仍可释放锁。`scripts/postbuild.ts` 在暂存目录生成 Pages 文件并校验静态页面。`scripts/verify-public-output.ts` 对照清单检查最终样例、附件和撤回内容。`scripts/replace-output.ts` 为 `dist` 和 `.generated` 复用同卷暂存、换入与异常回滚，`.gitignore` 排除临时目录。两次重命名之间有路径空窗，断电或强杀可能需要从备份恢复。
- `tests/content.test.ts` 加入允许清单、共享与独占附件、残留 JS、构建和换入失败回归。`tests/gsm8k-experience.test.ts` 改为直接校验样例及图解入口。`tests/browser/layout.test.ts` 增加对生产 JS 中七种历史中文改写与推导的扫描。`docs/CONTENT_MAINTENANCE.md` 说明撤回操作，`docs/adr/0004-gsm8k-verification-pilot.md` 记录人工清单和旧站恢复边界。
- 生产副本实测七条、六条、零条三种允许范围。零条时本地 HTTP 请求详情返回 200、样例 JSON 返回 404。扫描全站 1,714 个 HTML、JS 和 JSON 文件，七道题的标题、原文、答案、解释及已知中文改写与推导均无命中。两次撤回实验的作者文件 SHA-256 一致。
- 故意破坏 Vite 配置或详情 JSON 后构建失败，上一版 2,451 个文件的路径与内容摘要均一致。首次损坏详情还发现渲染器异常退出会遗留工作区锁，随后改由父进程持锁。修复后再次注入损坏详情和未获准的公开文件，渲染失败与构建后校验失败均释放锁、清理当次暂存并保留旧站；修复输入后在原目录直接重建成功。定向回归额外触发新目录换入失败，验证旧目录恢复。
- 本地核验固定证据 13/13、Python 4 项、Node 296 项（0 跳过）、浏览器与打包产物测试 9 项。严格类型检查、内容校验、597 张卡片的生产构建与 Pages 404 验证通过。

## 2026-12-11 · GSM8K 固定证据核验命令与撤回边界回归

- `scripts/verify_gsm8k.py` 新增独立的 GSM8K 核验命令，按 provider、repository、revision、filePath 缓存原始字节，核对配置清单、Parquet 记录数、JSONL 行及评分源码与说明的审读指纹。每次生成独立 runId，保留证据摘要、字段、主张、观察与原因。核验不写作者文件、不触发发布。
- `content/benchmarks/gsm8k.json` 把现有四个划分的题量和确切文件放在各自的规模记录，摘要保留 main 总量，固定 JSONL 来源标签省去重复题量。公开卡片仍保留七条样例。
- `package.json` 注册 `npm run verify:gsm8k`。`.gitignore` 排除本地核验历史和 Python 字节码，报告位于 `artifacts/verification/gsm8k/`，生产构建不联网执行核验。
- `tests/test_verify_gsm8k.py` 用小型 Parquet 和 JSONL 覆盖错数、同数错源、样例错行、来源冲突、缺失材料、评分源码变化与缓存重试。`tests/content.test.ts` 通过真实内容生成器验证单条样例撤回独占附件后仍保留共享附件，以及零条公开样例时的卡片、入口、样例文件与许可。
- `docs/adr/0004-gsm8k-verification-pilot.md` 补充命令、依赖、报告契约与 PublicationManifest 设计，列出目录、详情、样例、浏览器 JS 和全站素材的公开边界。自动撤回、本地 dist 换入和 ARC-AGI-2 均属后续阶段。
- 实测固定证据 13 项通过。把 7473 改为 7474、用同数量的 socratic/train 替代 main/train、将样例第 1 行错移到第 2 行，分别得到 COUNT_MISMATCH、SOURCE_IDENTITY_MISMATCH、RECORD_MISMATCH。零样例临时站的卡片仍公开，练习选择器消失，样例 JSON 返回 404，JS 中的逐题改写仍能取得。
- 本次在含完整 Git 历史的工作区通过严格 TypeScript、内容校验、4 项 Python 定向测试、296 项 Node 测试（0 跳过）、8 项 Chromium 测试和生产构建；产物核验 597 张卡、606 个静态页面及 Pages 404。
- 本次主线提交包含核验器、卡片数据、测试、审核记录和设计说明。每次运行生成的 JSON 报告及临时实验副本保留在本地。

## 2026-12-11 · 细化 GSM8K 最小核验试点

- 新增 `docs/adr/0004-gsm8k-verification-pilot.md` 设计草案，用现有 GSM8K 题量、评分函数和七条样例说明证据身份、运行上下文与核验结果，明确错数、来源冲突、证据不足和待复核的区别，供后续试点实施。
- 草案列出核验决定如何进入目录、详情、样例与附件，以及错数、错配置、错行、撤回样例后的验收条件。本次仅更新设计文档和本日志，未实施核验器或变更发布行为。

## 2026-12-11 · 审核评测卡片证据核验方案

- 新增 `docs/reviews/2026-12-11-benchmark-evidence-feasibility.md`，对照现有作者数据、来源和许可约束、研究状态及 CLI、PR、Pages 发布入口，记录五张卡的可行性、实施顺序和验收用例，供决定试点范围时使用。
- 复核发现 3DSRBench 卡片对固定版本评分脚本处理 `-flip` 的表述与源码不符，审核文档记录证据及仍待核实的上游映射。GSM8K 另以仅内存改数验证当前校验边界，正式条目保持原值。
- 本次运行 `npm run validate`，通过 597 项公开评测、1,112 条样例和 21 份发布资料。本次改动为审核文档和本日志，未实施新门禁或改动发布逻辑。

## 2026-12-11 · 补齐详情加载与构建可靠性检查

- `src/content/schema.ts`、`src/types/benchmark.ts` 和 `src/lib/catalogDelivery.ts` 共用发布条目的结构定义。详情与摘要恢复后校验 ID、必填字段和类型，避免损坏响应进入页面渲染。样例正文继续由独立请求提供。
- `src/lib/fetchJson.ts`、`src/content/detailLoader.ts` 和 `src/composables/sampleLoader.ts` 为详情、样例的 HTTP 请求和正文读取共用 15 秒时限。超时进入现有错误及重试流程，导航取消仍立即生效。
- `scripts/content-pipeline.ts`、`.gitignore` 增加独立的内容生成锁。并行调用在读取内容前等待，生成结束或失败后释放锁，避免两次任务同时替换同一目录。
- `scripts/verify-public-output.ts`、`package.json` 和 `package-lock.json` 使用与现有依赖树相同版本的 parse5 解析构建 HTML，按发布基路径核对本地脚本、样式表和相关预加载文件，资源缺失时报告引用页和地址。
- `tests/content.test.ts`、`tests/sample-loader.test.ts` 和 `tests/browser/layout.test.ts` 覆盖损坏详情及重试、并发生成和失败后重试、样例超时，以及构建资源缺失。
- 本地通过 293 项 Node 测试、8 项 Chromium 测试及内容校验。根路径与 GitHub Pages 子路径的生产构建均通过，分别核验 597 条评测记录、606 个静态页面和 Pages 404。

## 2026-12-11 · 统一生成与内容维护的工作区锁

- `scripts/content-workspace-lock.ts`、`scripts/content-pipeline.ts`、`scripts/content-maintenance.ts` 和 `.gitignore` 将内容生成、草稿创建、状态更新及删除统一到同一把跨进程锁。并发请求最多等待 60 秒。正常结束或抛出异常时释放锁，进程被中止后由操作者确认生成和维护进程均已退出，再移除空锁目录。
- `scripts/content-maintenance.ts` 为每次创建分配独立临时文件，先写完再登记正式文件名。进程中止时，生成器能忽略临时文件，后续创建也不会截断遗留临时链接指向的已登记条目。
- `tests/content.test.ts` 增加生成与草稿创建、删除之间的并发回归，以及子进程中止后的锁恢复验证。
- TypeScript 检查、295 项 Node 测试和 8 项 Chromium 测试均通过。根路径与 GitHub Pages 子路径构建均校验了 597 条评测记录、606 个静态页面和 Pages 404。

## 2026-12-08 · PR #143 接入主线的生成失败恢复流程

- `scripts/content-pipeline.ts` 将摘要、路由索引、按内容哈希命名的单项详情及紧凑样例写进 `replaceGenerated` 提供的同一临时目录。所有文件写完才替换上一版，附件复制与换入失败恢复沿用主线流程。
- `scripts/verify-public-output.ts` 对生成目录和发布目录复用详情校验，并把核验过的文件逐个加入公开文件清单。校验同时检查哈希、源数据还原、附件原始字节和多余文件。
- `tests/content.test.ts` 覆盖多余详情与同名损坏。`tests/browser/layout.test.ts` 和 `tests/catalog-properties.test.ts` 的来源与正文断言读取现有完整测试数据，目录查询断言继续使用客户端摘要。
- 浏览器布局回归在 700 → 701 px 时曾跨帧比较图标与标题。已实测复现，在媒体查询和 Vue 完成布局后同帧读取两者位置；继续检查原有断点、图标间距及无标识回退。
- 在独立样例中修改源数据，并让样例写入在临时详情已落盘后报错。旧目录 10 个文件的路径和 SHA-256 全部一致，临时目录已清除；恢复写入后重试生成了新数据。

合并最新主线时，UPDATE_LOG.md 和 tests/content.test.ts 均保留双方新增内容，使两批回归用例一起运行。tests/sample-properties.test.ts 同步使用本次导航令牌，补齐样例采集日期；tests/catalog-properties.test.ts 校验按 URL 生成的来源锚点。

## C08 · 以整数份额精确校验指数权重

schema 和详情改用整数份额；六份涉及三分或域内均分的内容及维护手册同步更新，保留方法规定的比例。

## C13 · 完成整套生成后再替换上一版目录

生成器先写临时目录再换入；测试模拟已经写出部分数据后失败，校验原目录完整保留。

## C06 · 校验组成图并拒绝间接循环

content-pipeline 验证草稿和公开组成边，允许多个指数共享成员；新增三节点回环与解环测试。

## C07 · 拒绝给组成指数重复登记自身题集

schema 在发布或归档前拒绝组成指数自身题集；内容测试保留成员样例并验证冲突错误位置。

## C17 · 隔离月份分组与报告的锚点命名空间

ReleasesView 月份定位使用报告 ID 语法之外的冒号，避免分组和报告争用同一个 id。

## C16 · 按当前赛道分类查找专题父项

CatalogFilters 直接使用传入的赛道分类解析父项；新增媒体专题与未知专题测试。

## C10 · 按导航令牌接收详情就绪事件

详情实例捕获进入时的 token；更新握手调用与测试，覆盖同路径重入后的旧通知。

## C18 · 为来源生成独立于顺序的锚点

sourceReferences 使用来源 URL 编码作为定位，显示编号仍按顺序排列。旧数字锚点停止解析，避免旧链接静默跳到另一来源。

## C11 · 按统一样例契约校验传输数据

sampleLoader 校验服务返回的完整题集和条目 ID，新增无选项选择题回归；sample-viewer 交互测试使用符合正式格式的选择题和图片路径。

## C12 · 串行保护内容维护写操作

content-maintenance 对新建、状态修改、删除统一加工作区写锁，测试同时写入与释放后重试。

## C05 · 比对发布附件字节并拒绝额外文件

verify-public-output 与内容测试比对原始附件和 favicon，单独识别 SSR 清单和站点构建文件，拒绝清单外文件。

## 2026-12-08 · 精简属性测试及浏览器 CI

- `tests/content-facts-properties.test.ts` 删除 56 项逐卡断言，保留全目录样例归属、数量及来源检查，允许独立调整文案和题量。
- `.github/workflows/pr-ci.yml` 根据 PR 相对主线的文件差异判断，仅在 src、index.html 或 tests/browser 变更时安装 Chromium 并运行布局测试。纯内容 PR 继续执行常规检查。

## 2026-12-08 · 历史 bug 的属性回归测试

核对主线 `073499e` 可追溯的修复提交、F1–F8 审查、UI 验收、内容复核及既有回归用例。操作顺序、名称变体、题号、输入值和屏宽用 fast-check 生成；有完整清单的内容逐条枚举。固定发布日期、来源和原始标注另有具名事实断言。下表记录可以复查的覆盖范围。

交付分支通过 334 项 Node 测试和 7 项 Chromium 测试，无跳过。内容校验覆盖 597 张卡、1,112 条样例和 21 份发布资料。生产构建通过严格 TypeScript 检查并核验 606 个静态页面及 Pages 404。独立测试进程把 IFBench 来源还原为修复前的值时，全量来源属性按预期报告 `ifbench/test-key-5`。临时预览已关闭。

| 历史缺陷 | 测试检查的行为 | 测试文件 |
| --- | --- | --- |
| F1、F7、F8 | 任意有效来源子集按原顺序经历撤回、再发布；日志写失败时操作仍实际落盘；favicon 缺失或为空时保住旧产物字节。 | `tests/content.test.ts` |
| F2 | 生成整批成功、部分失败、全失败和恢复的来源组合。只有最新批次全部成功，整理才能读取。 | `tests/research-samples.test.ts` |
| F3 | 原批量识别入口已由 `e456421` 删除。现行普通搜索的空串、空白和纯分隔符返回本赛道公开目录。 | `tests/catalog-properties.test.ts` |
| F4、来源标题相同、引用编号丢失、重复入口、空画像卡 | 从实际构建页面解析每条关系的目标和引用号，再核对原始 URL；验证厂商/官方分组、片段、行号、样例标题、主入口和数据说明。 | `tests/browser/layout.test.ts`、`tests/catalog-properties.test.ts`、原有 `tests/source-references.test.ts` |
| F5、旧加载覆盖新题、导航过早或错误复位 | 破坏任意一条记录后整份拒收，重试成功后仍拒收迟到的旧响应；验证同地址取消、复入以及无效或重复的题号。 | `tests/sample-properties.test.ts`、原有 `tests/deferred-detail-anchor.test.ts` |
| F6、快速清空或删除丢选择、复制权限返回时选择已变 | 从不同初始选择生成连续增删与撤销序列，对照模型检查 URL、存储和顺序；穷举复制成功/失败与选择变化/保持的四种组合。 | `tests/catalog-properties.test.ts`、`tests/browser/layout.test.ts` |
| 版本串线、分项直达、清除筛选吞掉同轮输入及跨赛道统计 | 检查大小写、分隔符、全半角数字、历史版本、分项锚点，以及四赛道查询、筛选、样例总数、视图和排序。 | `tests/catalog-properties.test.ts` |
| 分享样例时连续换题和切模式覆盖历史，媒体重试干扰作答，查看原始数据导致练习卸载 | 生成含特殊字符的题号及查询值，核对前进/后退和答案复位；在真实 Vue 查看器中用不同草稿与撤销历史多次往返。 | `tests/sample-properties.test.ts`、`tests/sample-viewer-lifecycle.test.ts` |
| ARC 参考开合丢草稿或键盘焦点、IFEval 撤销覆盖手写输入、禁用存储时外观失效 | 生成不同网格、作答位置和替换文字，检查焦点、撤销和换题复位；禁用存储时遍历所有配色与外观状态。 | `tests/sample-properties.test.ts`、`tests/practice-properties.test.ts`、`tests/system-first-ux.test.ts` |
| 练习计算及显示边界 | 验证 HumanEval 阈值两侧、浮点标签、括号分组、负余额早停、同值插入；验证 GSM8K 取首个答案、保留前导零和小数精度。 | `tests/practice-properties.test.ts` |
| 页眉溢出、吸顶间隙、列表图标挤压或重复发布方、窄屏对比丢维度、低分辨率播放器过小、旧 favicon | 在 Chromium 中测量实际位置，覆盖历史屏宽、断点两侧及生成宽度；比较桌面和手机各维度数据，校验 favicon 的内容版本。 | `tests/browser/layout.test.ts` |
| Windows 构建清理将其他错误误认为临时目录占用的风险 | 从 `scripts/build-site.ts` 提取实际使用的错误分类到 `scripts/ssg-cleanup.ts`；生成目录层级并组合错误码和系统调用，仅 SSG 临时目录内的 rmdir/EBUSY 可重试。此次验证的是重试判定。 | `tests/ssg-cleanup-properties.test.ts` |
| 资料纠错、错误版本/许可/标注、漏掉真实任务、默认暴露答案、原始字段被编辑文字替代 | 全量检查样例来源；按卡检查已核对的日期、规模、计分、任务类型、授权、原始矩阵、帧和标注编号。PR #46、#50、#54 及全站摘要、防剧透、重复解析等继续由已有逐卡回归守卫检查。 | `tests/content-facts-properties.test.ts`、`tests/catalog-quality-gates.test.ts`、`tests/pr*-audit-regression.test.ts`、`tests/concrete-task-evidence.test.ts` |

- **属性测试发现的存量问题**。旧规则漏检了 raw.githubusercontent.com 上直接使用 main 的地址。逐条与固定提交核对后，修改 `content/benchmarks/excel-emb.json`、`ifbench.json`、`mmlongbench-doc.json` 和 `short-story.json` 中共 5 条样例的来源定位及卡片更新日。Excel-EMB 的片段和 IFBench、MMLongBench-Doc 的记录字段均匹配，Short-Story 的五行元素分别匹配同一文件的非连续原文，已同步修订 split 说明。
- **反向验证**。在本地 Chromium 恢复旧页眉入口的文字结构，320px 视口的最右操作超出边界至 328.84px；当前结构为 285px。旧 IFBench 来源也能直接触发新增的浮动分支检查。
- **执行入口**。`package.json`、`package-lock.json` 登记 fast-check 和 playwright-core 开发依赖。运行 `npm test` 执行 Node 测试。首次运行浏览器测试前执行 `npx playwright-core install --only-shell chromium`，再执行 `npm run build`、`npm run test:layout`。`.github/workflows/pr-ci.yml` 在 PR 构建成功后安装 Chromium 并运行浏览器测试；测试结束时关闭浏览器和临时预览。fast-check 失败时输出 seed、path 及缩减后的反例，可用于复跑对应属性。

交付以合入 PR #140、#141 后的主线 `9deb1d7` 为基线，保留两份共有测试文件中的上游用例。`.gitattributes` 为 `public/favicon.svg` 指定 LF，使 Windows 新检出的文件字节与浏览器版本号使用的 SHA-256 一致。

## 2026-12-08 · 隐式不变量审计第二批

在 `1a98225` 上复核。第一批 C01–C03 已合并。报告的 P01–P20 是有前提的已证明性质，有限数据枚举只描述当次快照。本批按正常用户能否触发、错误会否静默发生、失败后的恢复成本排序。

| 优先级 | 反例 | 影响与处理 |
|---|---|---|
| 本批 1 | C09 对比撤销 | 正常打开另一组分享链接就可能覆盖新选择。`src/composables/compare.ts` 在非空新选择生效时清除旧撤销及提示。 |
| 本批 2 | C04 来源日期 | 一个标签笔误可让整站预渲染失败。`src/content/schema.ts` 与 `src/lib/sourceReferences.ts` 共用标签日期提取，在内容校验阶段检查实际日历日期。 |
| 本批 3 | C14 空规则 | 异常题目会显示所有规则通过。`src/content/ifevalExperience.ts` 在读取记录时拒绝空指令集。 |
| 本批 4 | C15 采集 ID 重复 | 同名输入会覆盖失败记录，误放行批次。`scripts/research-batch.mjs` 在请求前标记整批失败，使上一批成功状态也不能放行整理。 |
| 下一优先 1 | C05 附件校验 | 同名损坏附件可通过文件名检查。优先补源文件与产物字节比对；额外文件检查要区分附件、打包资源和部署文件。 |
| 下一优先 2 | C12 并发维护 | 两个写入者能同时通过各自的检查并留下悬空引用。完整构建会拦截，作者工作区仍需修复；需要跨命令一致的并发方案。 |
| 下一优先 3 | C11 客户端题型 | 损坏响应可能显示无选项的选择题。正常生成路径已有完整校验，客户端宜补实际渲染所需的判定。 |
| 下一优先 4 | C18 来源重排 | 重排后旧引用可能静默指错，新增稳定标识需要先确定已分享数字锚点的处理方式。 |
| 后续 1 | C13 生成中断 | 写盘失败会丢失上一版本地生成目录，修复磁盘后可从作者文件重建。 |
| 后续 2 | C07 指数自带题集 | 未来内容可能计入页面不可见的题。当前数据没有该组合。 |
| 后续 3 | C06 组成环 | 会造成错误的指数语义；当前组成图无环，页面只读取一层。 |
| 后续 4 | C10 延迟锚点 | 同路径旧通知在接口层可误唤醒新等待，尚缺页面级触发轨迹。 |
| 后续 5 | C16 专题高亮 | 新增媒体或专用专题时手机筛选的上级分类不会高亮，当前这两个赛道均无专题。 |
| 后续 6 | C17 月份锚点 | 特定报告 ID 可撞上月份分组 ID，现有生成页未发现重复。 |
| 保留现状 | C08 权重容差 | 实现明确采用小于百万分之一的浮点容差，没有发现错误分数或精确十进制合计的产品要求。 |

回归覆盖分别写入 `tests/comparison.test.ts`、`tests/source-references.test.ts`、`tests/ifeval-experience.test.ts` 和 `tests/research-samples.test.ts`。检查有效闰日、清空后立即可撤销、新选择使旧撤销失效、零条规则以及失败批次不能消费旧记录。

## 2026-12-08 · 指南撤回、LiveBench 答案提示与复制反馈

- `src/views/GuideView.vue` 按实际生成详情的公开目录筛选指南案例。默认案例撤回时自动选中下一项，全部撤回时仍可阅读评分说明。
- `content/benchmarks/livebench.json` 将两条记录的官方 `ground_truth` 填入现有答案字段，覆盖 Zebra puzzle 与 Spatial reasoning。读者切换到原始数据前会看到答案提示，也可主动展开参考答案。移除几何题解读中提前透露的数值，更新编辑日期。
- `src/components/BenchmarkDetailHeader.vue` 根据旧式剪贴板接口的返回值显示复制结果，并在成功、拒绝或异常时清理临时文本框。
- `tests/sample-viewer-lifecycle.test.ts` 新增三项组件回归测试，分别验证指南预渲染链接与全撤回状态、两条真实记录的提示与展开值，以及旧式复制成功、失败和异常时的反馈及清理。
- 本地内容校验、TypeScript、249 项测试及生产构建通过，构建核验 606 个静态页面和 Pages 404。Edge 复核三个指南入口、两条 LiveBench 样例及五种模拟剪贴板结果。

## 2026-12-08 · 目录摘要和按需加载详情

- `scripts/content-pipeline.ts` 和 `src/lib/catalogDelivery.ts` 将公开条目拆为路由索引、四赛道共享摘要和带内容哈希的单条补充。生成的样例 JSON 去除缩进，构建按原始记录验证样例内容。
- `src/content/directory.ts`、`catalog.ts`、`healthcareRoute.ts`、`healthcare.ts`、`src/App.vue`、`ComparisonSelectionBar.vue` 和 `ReleasesView.vue` 让路由、页脚、对比栏和发布记录只依赖所需字段。`BenchmarkCard.vue` 及 `src/lib/` 下的 `catalogQuery.ts`、`comparison.ts`、`search.ts`、`sampleAccess.ts` 复用相应索引或摘要。
- `src/main.ts`、`src/content/detailLoader.ts`、`guideExamples.ts`、`DetailView.vue`、`CompareView.vue`、`GuideView.vue` 和 `DetailLoadError.vue` 提前解析当前所需详情。静态构建从磁盘读取，浏览器通过同源 URL 请求。快速切页取消旧请求；对比按选择顺序显示；指南保留撤回案例后的回退；请求失败可重试。
- `vite.config.ts` 检查浏览器依赖图并向详情 HTML 写入预加载。`scripts/verify-public-output.ts`、`postbuild.ts` 检查补充文件哈希、597 条逐字段还原、静态正文和预加载。`tests/fixtures/fullCatalog.ts` 为需要全文的测试提供数据；更新 CALVIN、IFEval、LIBERO、MMMLU、延迟锚点、样例获取、查看器生命周期及来源引用测试。
- 与 `9deb1d7` 在相同 Chrome、10 Mbps 下行、80 ms 延迟和全新浏览器上下文下交错各测 4 次。首页搜索 HumanEval 至首题中位数 2.460 → 1.999 秒；直达详情至首题 1.617 → 1.227 秒。旧目录块 985,362 B；新摘要块和本条补充分别为 196,147 B、2,591 B。路由索引嵌入应用包，单独压缩约 16.1 KB。同一搜索行程全体已完成 JS/JSON 响应体 1,150,552 → 385,644 B（6 → 19 个请求）。 两份公开目录均从完整 Git 历史生成，SHA-256 相同。
- 内容校验涵盖 597 项、1,112 个样例和 21 份报告；GitHub CI 的 252 项测试通过；构建核验 606 页及 Pages 404。静态产物从 1,837 个文件、161,845,762 B 变为 2,450 个文件、161,529,091 B。 四赛道、搜索、对比、指南切换、原始数据、失败重试和无 JS 正文通过浏览器复核。两版 65 页打印的逐页文字、1,599 个图像实例及其位置相同。

## 2026-12-08 · 目录标识核对

- `content/brands.json` 和 `content/assets/logos/` 登记官方图标，替换 SIMPLE、RoboQuest、WorldArena、LinuxArena 及 Harvey 的字母块，撤下 Finance Benchmark 的 FB 图块。Harvey 四张关联卡沿用同一品牌记录。
- `content/benchmarks/` 更新 `simple-embodied.json`, `roboquest.json`, `worldarena.json`, `linuxarena.json`, `finbenchmark.json`, `browsecomp-plus.json`, `r2r-vlnce.json`, `vstar-bench.json`, `memharmbench.json`, `robotarena-infinity.json`, `robopro.json` 的品牌关联。为六项原文字卡增加项目图标；未确认可用标识的条目继续显示发布方。
- `src/components/PublisherMarks.vue` 移除 SWEEP-Bench 的本站替代图标，`src/components/Icon.vue` 与 `src/styles/benchmark-card.css` 移除专用绘图和选择器。`tests/concrete-task-evidence.test.ts` 校验卡片与详情的纯文字回退。
- `docs/LOGO_SOURCES.md` 逐一记录来源和原图，以及三项为小尺寸展示进行的等比转换。

## 2026-12-08 · 补齐赛道迁移清单

按任务输入和评分对象核对 PR #139 的补充清单，更新以下 18 个 `content/benchmarks/` 文件的赛道和分类，并移除 15 个原多模态专题字段。

- `image-gen`：`dpg-bench.json`、`geneval.json`。
- `video-3d-gen`：`vbench.json`。
- `speech-asr`：`dai-asr-i18n.json`、`floras-50.json`、`sierra-mu-bench.json`、`wildasr.json`、`voice-arena-dictation-bench.json`。
- `vision-ocr`：`chaos-bench-ocr.json`、`cmlocrbench.json`、`creative-layouts-ibm.json`、`doclaynet-v2-ibm.json`、`real5-omnidocbench.json`、`realdocbench.json`、`wild-omnidocbench.json`。
- `embedding-ts`：`cref-live.json`、`fev-text.json`、`relarena-alpha.json`。

RelArena Alpha 从带时间戳的关系表预测未来窗口的实体结果，随专用预测评测归入 `embedding-ts`。四个目录分别收录大模型 437 项、具身 91 项、媒体生成 25 项、专用与性能 44 项，总计 597 项。

## 2026-12-08 · 一级赛道解耦

- `src/content/schema.ts` 定义四种赛道，为分类和条目添加可选的 `track`，并在具身配置和赛道冲突时报告具体字段。

- `content/categories.json` 在原有十类之后追加媒体生成三类和专用与性能四类，提供统一的名称、描述、图标和颜色。

- `scripts/content-pipeline.ts` 在生成目录前校验条目的赛道与分类声明一致，具身条目沿用独立分类，草稿沿用已有处理流程。

- `content/benchmarks/` 按清单将 22 项迁入媒体生成、29 项迁入专用与性能。45 项删除旧专题，`embodiedx.json` 同步移除具身配置。RoboTrack 沿用主线归属。
  - `image-gen`：`aa-image-t2i.json`、`aa-image-editing.json`、`arena-text-to-image.json`、`arena-image-edit.json`、`svgbench.json`、`rapidata-svg.json`、`docci.json`、`kimi-design-bench.json`
  - `video-3d-gen`：`aa-video-t2v.json`、`aa-video-i2v.json`、`aa-video-editing.json`、`arena-text-to-video.json`、`arena-image-to-video.json`、`arena-video-edit.json`、`hy-nomas-bench.json`、`blenderworld.json`、`aa-3d.json`
  - `audio-music-gen`：`aa-music-generation.json`、`open-tts-leaderboard.json`、`aa-tts-controlled-voice.json`、`aa-tts-provider-voice.json`、`pronunciation-robustness.json`
  - `speech-asr`：`aa-wer.json`、`aishell-4.json`、`nisqa-speech-quality-corpus.json`、`small-overlapping-speech-bench.json`、`fleurs.json`
  - `vision-ocr`：`dense200.json`、`doclaynet.json`、`roboflow-vision-evals.json`、`olmocr-bench.json`、`omnidocbench.json`、`omniparsebench.json`、`omni-extract-bench.json`、`parsebench-2.json`、`bhl-ocr-eval.json`
  - `embedding-ts`：`mteb-code.json`、`mieb-lite.json`、`maeb.json`、`gift-eval.json`、`gift-eval-ctx.json`、`fev-bench.json`、`time-series-time.json`
  - `infra-perf`：`aa-llm-api-performance.json`、`aa-slt.json`、`aa-agentperf.json`、`aa-agentperf-local.json`、`liquid-ai-pipette.json`、`speed-bench.json`、`embodiedx.json`、`artificial-analysis-search-index.json`

- `src/content/catalog.ts` 集中声明四个目录的路径、文案和图标，按赛道分组已发布条目与分类，供目录、检索及详情页共用。原模型和具身目录导出继续指向各自分组。

- `src/lib/search.ts`、`src/lib/catalogQuery.ts` 将搜索、选项、筛选、统计和 URL 更新限定到当前赛道，保留布尔参数调用。
- `src/views/AboutView.vue` 汇总四个目录的条目和样例数，避免迁移后全站统计漏算。

- `src/main.ts` 与 `src/composables/catalogNavigation.ts` 注册四个路由，逐赛道保存目录地址与滚动位置。
- `src/views/DetailView.vue`、`CompareView.vue`、`NotFoundView.vue` 使用对应赛道的返回地址和分类链接。
- `scripts/postbuild.ts` 检查新增目录的静态首页，并在配置站点地址时将其列入站点地图。

- `src/views/ExploreView.vue`、`src/styles/catalog.css` 在搜索区域下方展示四张赛道卡、实时数量及对应目录说明；空结果时推荐命中最多的其他赛道。侧栏组件及其样式保持原样。
- `src/App.vue`、`src/styles/layout.css` 移除顶栏旧按钮和第二行占位，页脚同步四个目录；`src/styles/detail.css` 移除对应的旧吸顶高度。

- `tests/catalog-query.test.ts` 覆盖四目录总量、分组、筛选后的路径、检索隔离和 EmbodiedX 迁出；`tests/search.test.ts` 在专用赛道验证搜索指数别名；`tests/content.test.ts` 验证三个非法字段组合会被流水线拒绝。

- 迁移后模型目录的 `performance` 专题暂为空。`tests/catalog-query.test.ts` 按所属父分类核对每个专题的确切成员，并验证 AA-AgentPerf 只出现在新分类。

- `src/App.vue`、`src/styles/layout.css` 在 380px 及以下以带可访问名称的书本图标显示评测入门，修复实测 320px 页眉溢出。`src/styles/catalog.css` 清理不再渲染的非空结果推荐链接样式。

- 最终验收依次通过 `npm run validate`、`npm run typecheck`、`npm run test`、`npm run build`：597 项评测、1112 条样例、21 份发布资料，246 项测试全部通过，606 个静态页面及 Pages 404 验证成功。Chrome 实测 1280、960、560、390、320px 布局，验证跨赛道搜索、详情返回、分类及滚动位置恢复。

## 2026-12-07 · Batch 3 & PR #138 收官：新增 7 项操作、跟踪导航与 3D/多视角空间评测并归档调研文档

完成具身频道重构与扩充 PR #138 最终批次 **Batch 3** 收录（+7 项，全站条目 **590 → 597**，具身条目 **85 → 92**，另已于主线既有收录 `blink`），并归档 3 份具身专题调研审计文档：

- **具身操作（`manipulation`，+2 项）**：
  - `vima-bench`（VIMA-Bench，归入 `single-arm-general`）、`bi-dexhands`（Bi-DexHands，归入 `bimanual-dexterous`）。
- **具身导航（`navigation`，+1 项）**：
  - `evt-bench`（EVT-Bench，严格保留元数据与 YAML/Task 契约，不本地再分发 `CC-BY-NC-SA-4.0` 视频与 HM3D 资产）。
- **具身推理 · 空间理解与具身问答（`embodied-reasoning / spatial-vqa`，+4 项）**：
  - `viewspatial-bench`（ViewSpatial-Bench）、`embspatial-bench`（EmbSpatial-Bench）、`scanqa`（ScanQA，标注 `restricted` 仅摘录问答文本）、`sqa3d`（SQA3D）。
- **品牌、素材与调研文档归档**（[brands.json](content/brands.json)、`docs/research/`）：
  - 新增并校验 7 个官方品牌图标（`pku-marl`、`pku-epic`、`vimalabs`、`viewspatial`、`fudan-disc`、`atr-dbi`、`bigai`），连同 3 张样例/示意图、2 段演示视频及 7 份上游许可全文纳入版本控制。
  - 新增 3 份调研审计文档：`docs/research/2026-12-06-embodied-assets-and-taxonomy-audit.md`、`docs/research/2026-12-06-embodied-benchmark-landscape-gap-analysis.md`、`docs/research/2026-12-06-embodied-strict-curation-and-enrichment-audit.md`。
- **PR #138 全量四批汇总（62 迁移 + 30 新增 = 92 项具身评测）**：
  - **具身操作 `manipulation`（53 项）**：单臂与通用操作 `single-arm-general`（22）、双臂与灵巧操作 `bimanual-dexterous`（13）、移动操作与家庭场景 `mobile-manipulation`（8）、真机榜与基础数据协议 `real-world-datasets`（10）。
  - **具身推理 `embodied-reasoning`（22 项）**：空间理解与具身问答 `spatial-vqa`（16）、任务规划与决策 `task-planning`（6）。
  - **具身导航 `navigation`（9 项）**、**运动控制与全身移动 `locomotion`（6 项）**、**具身世界模型 `world-model`（2 项）**。

## 2026-12-06 · Batch 2：新增 12 项具身操作、空间问答、导航、运动控制与世界模型评测

在具身 5 主类 + 6 专题分类体系下完成 Batch 2 **12** 项核心基准收录（全站条目 **578 → 590**，具身条目 **73 → 85**），并同步补齐官方品牌与素材许可文件：

- **具身操作（`manipulation`，+2 项）**：
  - `robomimic`（robomimic，归入 `single-arm-general`）、`molmospaces`（MolmoSpaces，归入 `mobile-manipulation`）。
- **具身推理（`embodied-reasoning`，+4 项）**：
  - 空间理解与具身问答（`spatial-vqa`，+3 项）：`openeqa`（OpenEQA）、`mindcube`（MindCube）、`3dsrbench`（3DSRBench）。
  - 任务规划与决策（`task-planning`，+1 项）：`egoplan-bench2`（EgoPlan-Bench2）。
- **具身导航（`navigation`，+3 项）**：
  - `rxr`（RxR）、`hm3d-ovon`（HM3D-OVON）、`objectnav`（Habitat ObjectNav）。
- **运动控制与全身移动（`locomotion`，+2 项）**：
  - `mujoco-playground`（MuJoCo Playground）、`locomujoco`（LocoMuJoCo）。
- **具身世界模型（`world-model`，+1 项）**：
  - `ewmbench`（EWMBench）。
- **品牌与本地素材集成**（[brands.json](content/brands.json)）：
  - 新增并下载校验 5 个官方品牌图标（`arise-lab`、`agibot`、`locomujoco`、`mindcube`、`ccvl-jhu`），连同 17 张样例/示意图、4 段演示视频及 10 份上游许可全文一并纳入版本控制。
- **分布更新**：`manipulation` 51 项（单臂与通用操作 21、双臂与灵巧操作 12、移动操作与家庭场景 8、真机榜与基础数据协议 10）、`embodied-reasoning` 18 项（空间理解与具身问答 12、任务规划与决策 6）、`navigation` 8 项、`locomotion` 6 项、`world-model` 2 项。

## 2026-12-06 · Batch 1：新增 11 项核心空间理解、操作策略与世界模型评测

在具身 5 主类 + 6 专题分类体系下完成 Batch 1 首批 **11** 项核心基准收录（全站条目 **567 → 578**，具身条目 **62 → 73**），并同步补齐官方品牌与素材许可文件：

- **具身推理 · 空间理解与具身问答（`embodied-reasoning / spatial-vqa`，+8 项）**：
  - `vsi-bench`（VSI-Bench）、`robovqa`（RoboVQA）、`where2place`（Where2Place）、`cv-bench`（CV-Bench）、`robospatial`（RoboSpatial-Home）、`refspatial-bench`（RefSpatial-Bench）、`mmsi-bench`（MMSI-Bench）、`erqa`（ERQA）。
- **具身操作（`manipulation`，+2 项）**：
  - `pusht`（Push-T，归入 `single-arm-general`）、`aloha`（ALOHA，归入 `real-world-datasets`）。
- **具身世界模型（`world-model`，+1 项）**：
  - `worldarena`（WorldArena，填补 `world-model` 首项收录）。
- **品牌与本地素材集成**（[brands.json](content/brands.json)）：
  - 新增并下载校验 5 个官方品牌图标（`real-stanford`、`stanford-iris-lab`、`worldarena`、`baai`、`nyu-visionx`），连同 19 张真实样例图、6 段演示视频及 13 份上游许可全文一并纳入版本控制。
- **分布更新**：`manipulation` 49 项（单臂与通用操作 20、双臂与灵巧操作 12、移动操作与家庭场景 7、真机榜与基础数据协议 10）、`embodied-reasoning` 14 项（空间理解与具身问答 9、任务规划与决策 5）、`navigation` 5 项、`locomotion` 4 项、`world-model` 1 项。

## 2026-12-06 · Batch 0：重构具身智能 5 主类 + 6 专题分类体系并完成存量 62 项迁移

依调研方案（`docs/research/2026-12-06-embodied-assets-and-taxonomy-audit.md` 第 5 节）完成具身频道分类体系与前端筛选机制重构（不保留 `embodied.tasks` 旧格式兼容）：

- **Schema 与目录定义升级**（[schema.ts](src/content/schema.ts)、[catalog.ts](src/content/catalog.ts)）：
  - 将 `entrySchema.embodied` 从多选 `tasks` 重构为单一主分类 `category`（`manipulation` / `embodied-reasoning` / `navigation` / `locomotion` / `world-model`）与受约束二级专题 `topic`（`manipulation` 下设 `single-arm-general`、`bimanual-dexterous`、`mobile-manipulation`、`real-world-datasets`；`embodied-reasoning` 下设 `spatial-vqa`、`task-planning`；其余 3 个主类为扁平分类禁止设置 `topic`），并在 `superRefine` 中严格校验。
  - 更新 `embodiedCategories` 为 5 主类 + 6 专题，并导出 `embodiedCategoryById` 与 `embodiedTopicById`。
- **前后端查询、检索与 UI 统一**（[catalogQuery.ts](src/lib/catalogQuery.ts)、[ExploreView.vue](src/views/ExploreView.vue)、[CatalogFilters.vue](src/components/CatalogFilters.vue)、[DetailView.vue](src/views/DetailView.vue)、[CompareView.vue](src/views/CompareView.vue)、[search.ts](src/lib/search.ts)）：
  - 移除 `/embodied/` 对 `topics` 的 `taskOnly` 屏蔽分支，使具身频道与模型主目录共用同一套侧栏主类 + 工具栏横向专题胶囊下钻交互。
  - `groupedResults` 改为按 `embodied.category` 单一主类分组，彻底消除默认网格页卡片重复渲染与计数失真。
- **全量迁移 62 项具身条目（59 项存量 + 3 项补标）**（`content/benchmarks/*.json`）：
  - 全部 59 项既有具身 JSON（含 `ebench` 归入 `manipulation / mobile-manipulation`）及 3 项补标条目（`robolab-120` → `manipulation / single-arm-general`、`robotrack-bench` → `embodied-reasoning / spatial-vqa`、`embodiedx` → `manipulation / real-world-datasets`）完成迁移；并将原交叉标签（`双臂协作`、`长步骤任务`、`具身推理`、`导航与移动`）无重复沉淀至 `tags`。
  - 迁移后分布：`manipulation` 47 项（单臂与通用操作 19、双臂与灵巧操作 12、移动操作与家庭场景 7、真机榜与基础数据协议 9）、`embodied-reasoning` 6 项（空间理解与具身问答 1、任务规划与决策 5）、`navigation` 5 项、`locomotion` 4 项、`world-model` 0 项（待后续批次扩充）。
- **测试同步更新**（[catalog-query.test.ts](tests/catalog-query.test.ts)、[concrete-task-evidence.test.ts](tests/concrete-task-evidence.test.ts)）：
  - 新增 5 主类 + 6 专题互斥计数、`/embodied/` 专题 URL 筛选与 `groupedResults` 零重复断言。

## 2026-12-06 · 清理个人头像与默认像素图，替换为高校/机构官方 Logo 或回退图标

继 PR #133 随 #134 合入后，按“仅保留高校/实验室/公司/官方网站正式标识，无官方 Logo 则留空走内置回退图标”的原则完成全量替换与清理：

- **替换为高校 / 实验室 / 公司官方 Logo（13 个品牌 / 14 张卡片）**：
  - 高校 / 实验室：`uni-freiburg`（`calvin`）、`tampere-university`（`clotho-aqa`）、`rice-university`（`compmat-bench`）、`hust-vl`（`mdpbench`、`ocrbench-v2`）、`tu-berlin`（`nisqa-speech-quality-corpus`）、`cmu`（`odysseys`）、`peking-university`（`proactivevideoqa`）、`imperial-college-london`（`rlbench`）、`open-mmlab`（`omniinteract`）、`virginia-tech`（`sealqa`）。
  - 公司 / 官方项目：`bytedance`（`realsi`）、`uniphore`（`warc-bench`）、`voice-arena`（`voice-arena-dictation-bench`）。
- **无官方 Logo 恢复内置回退图标（27 张卡片）**：将 `analog-design-bench`、`razavi-bench`、`crit-bench`、`finqa`、`horizonmath`、`humanoidbench`、`libero-dynamic`、`libero-plus`、`medcalc-bench-verified`、`memharmbench`、`mmlongbench-doc`、`pmpp-hard`、`r2r`、`r2r-vlnce`、`robotarena-infinity`、`rtaste`、`truthfulqa`、`vstar-bench`、`hotpotqa`、`robopro`、`browsecomp-plus`、`embodiedx`、`judgebench`、`simpler`、`toto`、`deepshop`、`opendecisions` 恢复为 `brandIds: []`。
- **移除多余品牌与本地文件（38 个旧品牌 ID）**：删除 `content/brands.json` 及 `content/assets/logos/` 中对应的全部个人头像、GitHub 默认像素 Identicon 与通用平台 Favicon，确保 **0 个人头像、0 默认像素图**。
## 2026-12-06 · 收录 AIHOT 第二批 5 项评测（SugarCrepe、DetailCaps-4870、ECI、BALROG、fev-text）

对照上游一手论文、GitHub 仓库与 Hugging Face 数据集完成核验与品牌图标补齐，新增 5 张评测卡：

- **`sugarcrepe`（SugarCrepe）**：归入 `multimodal / understanding`，新增 `raivnlab` 品牌图标；收录 MIT 仓库 `replace_obj`、`swap_att`、`add_obj` 三个子集的首条对抗句对。
- **`detailcaps-4870`（DetailCaps-4870）**：归入 `multimodal / understanding`，新增 `fmm-capture` 品牌图标；收录 `arXiv:2405.19092`、CAPTURE 代码与 4,870 图 Parquet 入口。
- **`epoch-capabilities-index`（Epoch Capabilities Index / ECI）**：归入 `general / overall`，复用 `epoch-ai` 品牌图标，区分公开 ECI 与 Anthropic 内部 `anthropic-eci`。
- **`balrog-nethack`（BALROG · NetHack 原生协议）**：归入 `agents`，新增 `balrog-ai` 品牌图标；关联官方榜单与固定 `NetHackChallenge-v0` 提交轨迹入口。
- **`fev-text`（fev-text）**：归入 `reasoning`，复用 `autogluon` 品牌图标；收录 `S2_air_holiday_travel_1D-001` 第 200 行误差对照记录。

## 2026-12-06 · 收录 AIHOT 第一梯队 5 项评测（Finance Last Exam、GenEval、DPG-Bench、TrueMatch、CompreCap）

对照上游一手论文、GitHub 仓库与 Hugging Face 数据集完成逐卡核验与品牌图标补齐，新增 5 张评测卡：

- **`finance-last-exam`（Finance Last Exam / FLE v1.0）**：归入 `work`（金融、商业与办公），复用 `minimax` 品牌图标；收录官网 28 题双题面体系与固定脱敏案例 `lbo-model`（116 份材料、42 项评分）。
- **`geneval`（GenEval）**：归入 `multimodal / creation`，新增 `geneval` 品牌与本地头像；收录 MIT 仓库 553 条提示中的计数（第 180 行）、空间关系与属性绑定三类真实记录。
- **`dpg-bench`（DPG-Bench）**：归入 `multimodal / creation`，复用 `tencent-editorial` 品牌图标；收录 Apache-2.0 仓库 `partiprompts97` 与 `partiprompts301` 密集长提示及依赖问答树。
- **`truematch`（TrueMatch 3/5/7 图组）**：归入 `multimodal / understanding`，新增 `truematch` 品牌与本地头像；收录 `benchmark/3.json` 首组相似对比检索记录。
- **`comprecap`（CompreCap 560 图）**：归入 `multimodal / understanding`，新增 `comprecap` 品牌与本地头像；收录 `anno.json` 中 `000000000802.jpg` 的 8 对象细粒度标注摘要。

## 2026-12-06 · 补齐全站无图标评测卡的 Brand / Icon（76 张 + 1 张保留回退测试）

对全站 **555** 张已上线评测卡进行图标全量核查，为此前缺失 `brandIds` 的 **76** 张卡片补齐品牌关联与图标资源（`sweep-bench` 依 `tests/concrete-task-evidence.test.ts` 中 `PublisherMarks.vue` 回退图标单测要求保持 `brandIds: []`）：

- **复用已有品牌（8 张）**：`arc-challenge`（`ai2`）、`armbench`（`amazon-science`）、`atlas-finance`（`handshake-ai-research`）、`doclaynet`（`ibm-research`）、`rsi-bench`（`scale`）、`sudo-l7`（`surge-ai`）、`swe-sweep`（`meta`）、`swe-marathon-v1-2`（`swe-marathon`）。
- **新增品牌与本地图标（66 个品牌 / 68 张卡片）**：按“官方单位/项目 Logo → GitHub 组织/作者头像 → HuggingFace/官网图标”抓取并保存至 `content/assets/logos/`，同步注册至 `content/brands.json`（均符合 `file: logos/<id>.(png|jpg|webp|svg)` 规范），并同步更新 `tests/concrete-task-evidence.test.ts` 中 `swe-clar` 与 `legalreasonbench` 的 `brandIds` 断言。

## 2026-12-06 · Batch 5 抓取与操作待审卡片逐卡核验（44 张）

对照《存量卡片审核暂停清单》与上游一手仓库/数据集，完成 Batch 5 全部 **44** 张抓取与操作待审卡片的复核与增强：

- **公开单样例卡片代表性补齐**：
  - `datacenterbench-tier-1`：新增 `docs/tasks/plug.md` 线缆插接任务，与原有旋钮调节任务互补，并清理许可文案中的过程性表述。
  - `robopro`：新增 `kitchenl/pick_bottle_from_fridge.py` 铰接体开合与抓取协同任务，与原有 Office 桌面任务互补。
- **口吻与测试锁保护**：
  - 清理 `robotwin-1` 样例 2 中的过程性套话，保留 `calvin`、`libero`、`sweep-bench`、`robotwin-2` 的专用交互工作台与测试锁，未改动任何分类归属。
  - 同步更新受影响卡片的 `verifiedAt`/`updatedAt`（`2026-12-06`）。

## 2026-12-06 · Batch 4 导航与移动及具身推理待审卡片核验（14 张）

对照《存量卡片审核暂停清单》与上游一手资料，完成 Batch 4 全部 **14** 张待审卡片（导航与移动 13 张、具身推理 1 张）的复核与清理：

- 清理 `alfred`、`bigym`、`habitat-3`、`humanoidbench`、`r2r`、`rle-bench`、`simple-embodied` 样例解析中的站点过程性/复跑套话，保留原有实机/仿真来源、专用交互工作台（`roboquest`、`worldleague`）与许可边界。
- 同步更新受影响卡片的 `verifiedAt`/`updatedAt`（`2026-12-06`）。

## 2026-12-06 · Batch 3 综合评测与指数及写作与设计待审卡片核验（44 张）

对照《存量卡片审核暂停清单》与上游一手资料，完成 Batch 3 全部 **44** 张待审卡片（综合评测与指数 25 张、写作与设计 19 张）的复核与清理：

- **复合指数与竞技场边界确认**：
  - 确认 `aa-intelligence-index*`、`aa-agentperf`、`aa-agentperf-local`、`aa-decision-index-v2-1`、`anthropic-eci`、`vals-index`、`arena-*`（文生图/图编辑/视频/Design Arena）等 26 张指数/众包榜单卡的聚合口径、非题库属性与现有样例边界准确。
- **口吻与重复套话清理及日期补齐**：
  - 清理 `creative-writing-v3`、`rapidata-svg`、`svgbench`、`tonebench`、`nc-bench`、`arena-webdev`、`arena-creative-writing`、`metr-time-horizon`、`short-story` 中的重复防御性后缀与站点过程性套话。
  - 为 `livebench` 补齐 arXiv 首发日期 `2024-06-27`，并更新受影响卡片的 `verifiedAt`/`updatedAt`（`2026-12-06`）。

## 2026-12-06 · Batch 2 真实工作与专业任务待审卡片逐卡核验（43 张）

对照《存量卡片审核暂停清单》与上游一手仓库/数据集，完成 Batch 2 全部 **43** 张待审卡片（涵盖金融分析、法律实务、税务/电子表格、医疗临床与科研工作流）的联网复核与增强：

- **公开单样例卡片代表性与子任务补齐**：
  - `banking77`：新增 `exchange_rate` 与 `lost_or_stolen_card` 两条样本，补足多意图分类覆盖。
  - `legalbench`：新增 `contract_qa` 子任务样本（`contract-qa-0`），与原有 `hearsay` 互补。
  - `bankertoolbench`、`atlas-finance`、`finsearchcomp`、`hscodecomp`：各补充第 2 条固定 commit 真实记录，覆盖不同工作流与品类。
- **许可边界确认与套话清理**：
  - 确认 `plawbench`（`reusePolicy.status: unknown`）、`healthbench-hard` 与 `healthbench-professional`（OpenAI 首发展示限制）维持原有受限/单样边界。
  - 清理 `finch-finworkbench`、`gdp-xlsx`、`taxcalcbench`、`spreadsheetbench-v2` 样例解析中的过程性/复跑套话。

## 2026-12-04 · 收录 Anthropic Fable / Mythos 5.2 发布表

- content/releases.json 新增发布记录，关联截图涉及的 11 项评测。
- content/benchmarks/ 新增 cve-rediscovery.json 和 de-novo-binder-design-24h.json，记录任务、计分单位、数据可用范围与第一方依据。
- 同目录更新 frontiercode-aa-2-0.json、frontierswe-v2.json、automationbench.json、terminal-bench-science-0-1.json、cyscenariobench.json、wandr.json、osworld-2-1.json、robodojo.json、aa-briefcase.json，记录各模型成绩、缺测和原表限定条件；RoboDojo 新增仿真名称搜索别名。

## 2026-12-04 · 同步合并期间新增的 11 项评测分类

- content/benchmarks/ 下仅改主类或专题，沿用每项已有任务定义与评分资料。
- medical-legal / healthcare：agentehr-bench.json、clinseek-bench.json、medagentbench.json、medcalc-bench-verified.json。
- multimodal / understanding：chaos-bench-ocr.json、cmlocrbench.json、dai-asr-i18n.json、real5-omnidocbench.json、wild-omnidocbench.json、wildasr.json。
- research：orca-bench.json。

## 2026-12-04 · 补齐 MiniMax-M4 表 2 的 30 项评测

- content/benchmarks/ 新增八项缺失评测与四个明确版本，逐项登记发布方、任务、指标、公开范围与来源。
- content/releases.json 新增 M4 发布资料并关联 30 个唯一条目。docs/research/2026-12-04-minimax-m4.md 保存五组逐行映射及版本核对依据。已从构建产物核对全部 30 个详情链接，内部评测仅展示报告已披露的协议。

## 2026-12-04 · 重新划分模型评测主类

- content/categories.json 与 content/benchmarks/ 按任务重排十个主类，并保留 AI4S 专题。条目仅更新分类与专题字段。
- src/、scripts/、tests/catalog-query.test.ts 统一目录、详情、专题筛选、数据校验与测试。docs/CONTENT_MAINTENANCE.md 同步维护规则。

## 2026-12-03 · Batch 1 待审卡片逐卡联网核验与样例补齐（21 张）

对照《存量卡片审核暂停清单》与上游一手仓库/数据集，完成 Batch 1 全部 **21** 张待审卡片（数理与逻辑推理 13 张、编程与软件工程 4 张、图像/文档/音视频 2 张、知识与专业问答 1 张、Agent 与工具使用 1 张）的联网复核与增强：

- **样例代表性与多子任务补齐**：
  - `anli`：补齐 R2（`test_r2`）与 R3（`test_r3`）真实对抗样本，完整覆盖 R1–R3 三轮评测。
  - `cruxeval`：新增 `sample_1` 作为 `CRUXEval-I`（输入推断）样本，与原有 `CRUXEval-O`（输出推断）互补。
  - `drop`：新增数值计数类样本（`ac6ba235-3024-4f63-a6ab-730a14def4cb`），与原有年份差计算样本互补。
  - `squad`：新增 `Warsaw` / 居里夫人实体抽取样本（`5733a5f54776f41900660f45`）。
  - `deepresearch-bench-ii`：新增英文 `Finance & Business` 样本（`tasks_and_rubrics.jsonl#L2`），补全中英双语覆盖。
  - `swe-sweep`：新增 `swe-sweep__arrow` 公开仓库任务样本，并将 `releaseDate` 精确至 `2026-10-01`。
- **口吻与门禁对齐**：
  - 清理 `swe-sweep`、`deeprsi`、`senior-swe-bench` 样例中的“本站未执行/不是本站复跑”等过程性套话；确认 `aime-2024`、`aime-2025`、`frontiermath`、`frontiermath-v2-*`、`frontierscience*`、`arc-challenge`、`winogrande`、`math-500`、`frontierphysics`、`crossmodal-3600`、`livekit-eot-bench` 的现有来源与许可边界准确。

## 2026-12-01 · 全站存量评测卡全面修复与门禁固化（阶段 1–4）

继 PR #54（50 张 Agent 与工具使用评测卡）单独核修后，完成全站其余 **412** 张存量评测卡的全面核查与分阶段修复：

- **阶段 1（`codex/fix-all-stage1-sources-and-samples`）**：
  - 将 `ifeval` 的 `master` 来源及 26 个使用 `datasets-server.huggingface.co/rows` 的评测卡（57 处样本引用，涵盖 `aa-multilingual-index`、`agentharm`、`arena`、`big-bench-audio`、`calvin`、`chartqapro`、`charxiv`、`finch-finworkbench`、`jailbreakbench`、`legalbench`、`longbench-v2`、`lvbench`、`maeb`、`mathvision`、`mathvista`、`memoryarena`、`mieb-lite`、`mmmu`、`mmmu-pro`、`mrcr`、`mteb-code`、`multi-if`、`personamem-v2`、`prbench`、`prbench-finance`、`prbench-legal`、`robotwin-1`、`speed-bench`）全部固定至对应 Git/HF revision SHA 与实际数据文件；同步更新 `tests/calvin-experience.test.ts` 锁定哈希。
  - 清除 `dayjob-law` 与 `worldleague` 中的违规 `*_excerpt` 假键，还原真实文件名与字段名（同步更新 `tests/concrete-task-evidence.test.ts`）。
  - 为 `bigym`、`officeqa-pro-v2`、`prbench-finance`、`real-bench`、`simpler` 补写逐题差异化 `explanation`，消除多样例重复解析。
- **阶段 2（`codex/fix-all-stage2-summary-spoilers-copy`）**：
  - 将 `aa-decision-index-v2-1`、`anthropic-eci`、`arena-*` 系列、`artificial-analysis-coding-agent-index`、`artificial-analysis-speech-to-speech-index`、`automationbench-aa`、`lifescibench`、`longbench-v2`、`mrcr-v2`、`osworld-2-1`、`vbt` 等 15 张卡的 `officialDefinition.summary` 收敛至 80 字符以内。
  - 清除 `aa-analyst-agent`、`aa-lcr`、`deepsearchqa`、`humanitys-first-exam`、`ruler` 非选择题 `explanation` 中的答案剧透（同步更新 `tests/concrete-task-evidence.test.ts`），并清理全站 88 处防御性免责套话与内部编辑流水账。
- **阶段 3（`codex/fix-all-stage3-limitations`）**：
  - 为 `aa-briefcase`、`cmmlu`、`gdpval-aa-v2-1`、`mmlu-pro`、`mmmu`、`mmmu-pro`、`mrcr-v2`、`terminal-bench-science-0-1`、`video-mme` 补齐基于一手资料的 `limitations`。
  - 清理并迁移 46 张卡中 51 处混入 `limitations` 的站点操作/抽样范围/未复跑表述至 `researchNotes`，确保 `limitations` 仅保留影响成绩解释的客观局限。
- **阶段 4（`codex/fix-all-stage4-quality-gates`）**：
  - 新增 `tests/catalog-quality-gates.test.ts`，在单测中长期锁定全站质量门禁并更新 `UPDATE_LOG.md`。

## 2026-12-01 · 复核 Agent 与工具使用评测卡（PR #54）

本批完成对 PR #54（`bc30a93`）50 张 Agent 与工具使用评测卡的独立联网核验与全量修复，分两段推进并补充回归守卫：

- **回归修复、来源固定与代表性补齐（`codex/fix-pr54-regressions-and-samples`）**：
  - 修复真实回归与 `raw` 键名/字段完整性：`mls-bench` 去除违规 `*_excerpt` 键并恢复完整 `task_description.md` 与 `score_spec.py`；`posttrainbench` 恢复 `AGENTS.md` 多行 `condor_submit_bid` 原文；`osworld` 样例 0 恢复完整上游 JSON（含 `config` 与 `evaluator.postconfig`）；`paperbench` 样例 0 对齐上游键序；`physicianbench` 补回无 PII 的 `## Deliverables`；`tau2-bench` 样例 2 补回 `known_info`；`terminal-bench-2` 修正 `researchNotes` 中与 3 条样例矛盾的“两份/两项”表述；确认 `b3-agent-security` 依许可禁止非研究再分发而保持受限无样状态。
  - 将 `osworld`、`paperbench`、`tau-bench`、`toolathlon-verified`、`toolret`、`webvoyager`、`when2call` 与 `mcp-atlas` 等未固定 `/main/` 或 `/rows` 的 `sample.source` 统一固定至对应 Git SHA / Hugging Face revision。
  - 补齐多子任务与跨域代表性：`api-bank` 新增 Level-2 多轮多工具样本；`mobileworld` 补齐 Agent-User Interaction 与 MCP-Augmented 样本；`toolsandbox` 补齐 `insufficient_information` 拒答防幻觉样本；`tau-bench` 补齐 `airline` 域样本；`tau2-bench` 补齐 `retail` 与 `airline` 域样本；`draco` 补齐 `domain` 字段与 `Finance` 领域样本。
- **字段边界、80 字摘要、防剧透与守卫测试（`codex/fix-pr54-structure-and-copy`）**：
  - 将 `toolathlon-verified` 的 `officialDefinition.summary` 收敛至 80 字符以内，全批 50 张卡全部达标。
  - 清理 `bfcl`、`browsecomp-zh`、`crit-bench`、`grafana-o11y-bench`、`inferencebench`、`lhtb`、`mazebench`、`mcp-atlas`、`osworld`、`osworld-2`、`posttrainbench`、`posttrainbench-1-2`、`sealqa`、`singlecellbench`、`tau-bench`、`b3-agent-security` 的 `limitations` 中混入的站点/抽样/未重跑口吻，迁回 `researchNotes`；为 `wandr` 补齐基于论文 `arXiv:2608.14747` 的真实评测局限。
  - 清除 `osworld`、`webarena-verified`、`when2call` 非选择题 `explanation` 中的答案剧透，清理 `wandr`、`ebr-bench`、`toolathlon-verified`、`osworld`、`terminal-bench-4-1` 等卡中的编辑流水账与防御性套话；同步更新 `tests/bfcl-experience.test.ts` 并新增 `tests/pr54-audit-regression.test.ts` 锁定 5 项质量门禁。

## 2026-12-01 · 复核图像、文档与音视频评测卡（PR #59）

本批完成 PR #59（`codex/catalog-audit-multimodal`）涉及的 54 张图像、文档与音视频评测卡全线复核与收尾优化：

- **摘要与职责边界收敛**：全部 54 张卡片的 `officialDefinition.summary` 控制在 80 字符以内；将 `extractbench` 等条目中误放在 `limitations` 的站点展示范围迁回 `researchNotes`，并清除 12 张卡 `researchNotes` 中早期的“全量补核/展示记录1→N条”内部流水账。
- **样例准确性、防剧透与交互统一**：清除 `mmmu`、`mmmu-pro`、`mathvista`、`small-overlapping-speech-bench` 等样例解析及图片 `alt` 中的答案剧透与重复模板文案；补充 `mathvista` `FunctionQA`（`pid=23`）、`charxiv`、`bhl-ocr-eval`、`omniparsebench`、`olmocr-bench`、`blenderworld` 等真实同题案例与素材；将 `mathvision`（`testmini-46`）、`mathvista`（`pid=3`、`pid=23`）、`mmmu`（`dev_Accounting_2`、`dev_Accounting_3`）带选项记录统一转为 `choice` 交互题型。

## 2026-12-01 · 升级双层结构化页脚

- `src/content/interactivePilots.ts`、`src/views/DetailView.vue`、`src/views/AboutView.vue`：抽取深度互动图解评测 ID 为单一数据源常量（`INTERACTIVE_PILOT_IDS`），并用 TypeScript `Record<InteractivePilotId, Component>` 约束映射完整，确保关于页全部统计数字均为动态计算、无硬编码。
- `src/App.vue`、`src/styles/layout.css`：将原先两行纯文字页脚重构为双层结构化页脚（方案 1）——上层展示品牌小标、一句话定位、实时收录/开源标签与两列精简目录（浏览目录 / 站点信息）；下层以 1px 细线分隔版权信息、纠错链接与 GitHub 胶囊按钮，并完善窄屏堆叠布局。

## 2026-12-01 · 精简主界面防御性文案

- `src/views/ExploreView.vue`、`src/styles/catalog.css`：移除目录页底部重复的案例覆盖说明脚注（`.catalog-footnote`）及未使用的 `localCount` 变量。
- `src/views/DetailView.vue`：仅在官方未公开时展示数据缺项提示，移除“本站尚未整理”的自我辩解；精简参考资料导语与折叠核验记录说明。
- `src/views/ReleasesView.vue`、`src/styles/reading.css`：将底部大号 `.info-banner` 降级为轻量的灰字小注（`.releases-footnote`）。

## 2026-12-01 · 侧栏辅助入口、详情复制摘要、关于页与更新日志页

- `src/styles/benchmark-card.css`：为 `.benchmark-card:hover` 增加克制的 `1px` 悬停微抬与平滑过渡。
- `src/components/Icon.vue`、`src/components/BenchmarkDetailHeader.vue`：注册 `plug`、`heart`、`copy` 图标；详情页操作区新增「复制 Markdown 摘要」按钮，支持一键复制结构化 Markdown 摘要并展示即时复制状态。
- `src/views/ExploreView.vue`、`src/styles/catalog.css`、`src/App.vue`：在桌面端左侧分类栏底部以细分隔线新增 3 个轻量图标入口——`Agent 接入`（不可选择，悬停显示「开发中」标签）、`关于`与`更新日志`；页脚同步补充「更新日志」链接。
- `src/views/AboutView.vue`：重构关于页，新增双色杂志感标题、4 步量化核验管线数字卡（实时汇总全站评测数、真实样例数、深度图解数与模型发布资料数）、双栏收录规范卡片及维护纠错入口。
- `content/changelog.json`、`src/content/changelog.ts`、`src/views/ChangelogView.vue`、`src/main.ts`、`scripts/postbuild.ts`：新增面向读者的独立精简 `content/changelog.json`（提炼核心里程碑，避免打包开发流水账），上线 `/changelog/` 路由与更新日志页，默认仅展示「标题 + 一句话摘要」，细节要点默认折叠按需展开。

## 2026-12-01 · 目录筛选与排序综合布局重构

- 新增 `src/components/UiSelectMenu.vue`：实现站内统一的轻量自定义下拉菜单组件（复用 `motion-menu` 动效与深浅色令牌、支持内置搜索过滤与就地清除 `×`），替代系统原生 `<select>`。
- 修改 `src/lib/catalogQuery.ts`、`src/components/CatalogFilters.vue`、`src/views/ExploreView.vue`、`src/styles/catalog.css`、`tests/catalog-query.test.ts`：
  - 首屏 Hero 升级为左右平衡的编辑问句结构（方案 C）：左侧展示主题色 Kicker 统计、`大模型评测，到底测什么？` / `具身评测，到底测什么？` 对仗标题与说明；右侧搜索框垂直居中并收拢至 `440px` 宽，同时区分模型/具身搜索占位符。
  - 移除顶部搜索框右侧的 `有站内案例` 快捷按钮及相关样式，搜索区保持纯粹。
  - 桌面端左侧边栏收敛为纯目录导航（仅保留能力/任务分类），手机端抽屉继续复用细分筛选。
  - 在右侧结果列表正上方整合排序菜单（`UiSelectMenu`）与紧凑筛选条（评测类型、支持搜索的发布方、案例方式、收录月份），**模型评测与具身评测双目录完全统一**，选中态就地高亮并可一键清除，桌面端不再额外插入整行 `.active-filters` 造成页面跳动。

## 2026-12-01 · 界面深度精修（方案 B）

- `src/styles/tokens.css`、`src/styles/base.css`、`src/styles/shared.css`：
  - 补齐 `:root[data-color-mode="dark"]` 下遗漏的 `--status-ok`、`--status-warn`、`--status-bad` 状态令牌，解决浅色系统手动切深色时状态点对比度不足的问题。
  - 将 `--muted-tint`、`--border-strong`、`--brand-text`、`--dock-shadow`、`--notice-bg` 及 `-webkit-tap-highlight-color` 中的旧版紫灰残留改为中性灰或由 `--theme-brand` 极低比例派生，避免非蓝紫主题下色相冲突。
  - 新增 `--card-shadow`、`--card-shadow-hover`、`--surface-highlight` 表面层次令牌，并在中文与等宽字体栈前补充 `"PingFang SC"`、`"Hiragino Sans GB"`、`"Noto Sans SC"` 及 `"JetBrains Mono"`。
- `src/styles/layout.css`、`src/components/ThemeSwitcher.vue`：
  - 为 `.site-header` 增加 `border-bottom: 1px solid var(--border)` 与半透明毛玻璃背景，消除滚动后页眉与卡片粘连。
  - 为 `.compare-dock` 补充内高光与投影，已选条目按钮 hover 时显示柔和红色移除提示。
  - 为 `ThemeSwitcher.vue` 色板新增底部实时预览名称栏，鼠标悬停或键盘聚焦色点即可即时显示中文主题名。
- `src/views/ExploreView.vue`、`src/styles/catalog.css`、`src/styles/benchmark-card.css`：
  - `.view-toggle` 接入全站共用的 `.motion-segments` 滑动底色交互；`.catalog-stats` 增加竖线分隔；筛选与排序 `<select>` 保持原生单箭头，避免部分浏览器视图下自定义箭头叠加成双箭头。
  - `.benchmark-card` 增加轻量双层阴影与悬停抬升；移除 `.tags > span` 外边框实现去框降噪；通过 `.card-title::after` 实现整卡主体点击直达详情（保持底栏“查看案例”与“加入对比”独立可点）。
- `src/views/DetailView.vue`、`src/styles/detail.css`：
  - 新增客户端 `IntersectionObserver` Scroll Spy，随滚动实时高亮 `.detail-nav` 当前章节并显示底部 2px 主题色指示条；`.detail-nav` 增加半透明毛玻璃背景。

## 2026-12-01 · 复核编程与软件工程评测卡（PR #50 审查修复）

基于对 PR #50（`59f6fc2`，共 56 张编程与软件工程评测卡）的独立代码审查与逐卡联网核验，分两阶段完成回归与样例准确性修复及结构文案规范清理：

- **回归修复与跨库代表性补齐**：将 `swe-bench-pro.json` 4 条样例从单一 `NodeBB/NodeBB` 扩展至 `NodeBB/NodeBB`（JS）、`ansible/ansible`（Python）、`flipt-io/flipt`（Go）与 `navidrome/navidrome`（Go）四个跨仓库跨语言公开 V2 样本，并补齐 `problem_statement`、`requirements`、`interface` 等完整题意字段，同步协调 `year: 2025` 与 V2 `releaseDate: 2026-09-22` 的版本表述；恢复 `swe-bench.json`（4 条 Astropy）被过度截断的完整 `problem_statement`；修复 `swe-marathon.json` 的 `raw.instruction` 错填为测试命令的问题并还原完整 `tasks.jsonl` 字段；移除 `frontiercs-2.json`（`*_excerpt` 键名与 404 路径）及 `build-a-chip-bench.json`（自造中文字段名）的非原键名；补齐 `aider-polyglot.json`（`wordy`）、`deep-swe-v1-1.json`（`katex`）、`frontierswe-v2.json`（4 题）、`swe-refactor-bench.json`（`lang06`）、`nl2repo-bench.json`（4 题）与 `pinchbench.json`（`task_csv_iris_summary`）的真实原文节选或完整指令。
- **回归恢复与逐题专属解析**：恢复并改写 `livecodebench-pro.json`（3 条）、`livecodebench.json`（4 条）、`swe-bench.json`（4 条）及 `swe-bench-pro.json`（4 条）在 PR #50 中被同质化模板覆盖的逐题专属 `explanation`。
- **字段职责、摘要长度与文案规范**：精简 `cursorbench-4`、`human-eval`、`scicode-verified`、`swe-bench-multimodal` 与 `swe-bench-pro` 摘要至 80 字符以内；将 `arena-image-to-webdev`、`deep-swe-v1-1`、`factory-legacy-bench`、`frontiercode-1-1-extended`、`frontiercs-2`、`livecodebench`、`scicode`、`swe-bench-multilingual` 等条目的站点核验/未复跑/未下载/映射追溯说明从 `limitations` 迁入 `researchNotes`，并规范 `programbench`、`sec-bench-pro`、`swe-clar`、`vibeprevisbench` 的限制表述；全量清理样例 `explanation`、`walkthrough.checks`、`walkthrough.note` 与 `sampleAccess.reason` 中的防御性免责套话与残余站点自指；新增 `tests/pr50-audit-regression.test.ts` 守卫全部 56 张评测卡并刷新受影响卡片的 `updatedAt`。

## 2026-12-01 · 复核数理与逻辑推理评测卡（PR #46 审查修复）

基于对 PR #46（`f0e650f`，共 34 张数理与逻辑推理评测卡）的独立代码审查与逐卡联网核验，分两阶段完成回归与样例准确性修复及结构文案规范清理：

- **回归恢复与真实字段修复**：恢复 `simplebench.json`（7 条）、`critpt.json`（4 条）及 `matharena-arxivlean.json`（5 条）在 PR #46 中被同质化模板覆盖的逐题解析；为 `critpt.json` 第 1 题补齐缺失的 `problem_index`、`code_template`、`metadata_problem_setup` 与 `metadata_tag`；将 `critpt-v2.json`、`horizonmath.json`、`fev-bench.json`、`gift-eval-ctx.json`、`time-series-time.json` 样例 `raw` 中的自造或 `*_excerpt` 键名替换为上游真实字段（并清理 `frontiermath*` `raw` 中的答案混写与中文前缀）；将 `gift-eval.json` 样例 2 的 `/rows` 接口与 `aime-2025.json`、`graphwalks.json`、`matharena-*`、`gift-eval-ctx.json` 中的 `/blob/main/` 链接全部固定到具体 commit SHA；将 `gift-eval-ctx.json` 误用的 `licenses/lhtb-apache-2-0.txt` 替换为专用 `licenses/giftevalctx-apache-2-0.txt`。
- **学科与题型覆盖补齐**：`horizonmath.json` 新增 `benchmark_best_known`（`schur_6`）与 `new_construction`（`sum_three_cubes_627`）真实记录并补充 `licenses/horizonmath-mit.txt`；`frontierscience.json` 补齐化学（`C4H6` 异构体）与生物（`cGAS-STING`）公开样题，修复此前仅剩物理题的覆盖回退；`arc-challenge.json` 新增数字标签（`1–4`）样题 `NYSEDREGENTS_2015_8_9` 并同步 `licenses/arc-challenge-sample.txt`；`opendecisions.json` 新增 `noul`（`jb16-jaggedness-e35296cd92`）与 `score`（`jb16-jaggedness-857263ea45`）题型样例并更新 `licenses/opendecisions-cc-by-sa-4-0.txt`。
- **字段职责、防剧透与文案规范**：将 `aime-2024`、`aime-2025`、`gsm8k`（保留 `2026-04-08` 归档区分说明）、`arc-agi-2`、`arc-challenge`、`critpt`、`critpt-v2`、`frontiermath-v2-tiers-1-3`、`frontiermath-v2-tier-4` 中错置于 `limitations` 的站点取样/日期选取/未复制材料说明迁入 `researchNotes`；清除 `aime-2026`、`graphwalks`、`matharena-arxivmath`、`matharena-brokenarxiv` 非选择题 `explanation` 中的答案或扰动剧透；将 `aime-2024`、`aime-2025`、`math-500`、`chess-puzzles`、`graphwalks`、`matharena-*`、`frontierscience-research` 的复制粘贴模板解析改写为逐题专属解析，清理 `arc-agi-2`、`arc-agi-3`、`frontierscience`、`autoformbench`、`autoform-hard`、`gift-eval` 中的 GPT 防御性免责套话，并统一刷新受影响卡片的 `updatedAt`。

## 2026-12-01 · 复核知识与专业问答评测卡（PR #51 审查修复）

基于对 PR #51（`codex/catalog-audit-knowledge`，共 33 个提交、31 张评测卡）的逐条联网复核，分两批完成回归修复、样例增补与文本规范清理：

- **回归与测试同步**：恢复 `mmlu-pro.json` 的 `2026-11-30` 核验日期与精简 `researchNotes`（消除 Commit 32 回退造成的 `dataProfile` 与 `researchNotes` 矛盾），同步更新 `tests/mmlu-pro-experience.test.ts` 校验哈希；更新 `mmmlu.json` 的 `verifiedAt`、`retrievedAt` 与 `tests/mmmlu-experience.test.ts` 日期断言；恢复 `bullshitbench-v2.json` 4 条样例各自的专属谬误解析。
- **样例准确性与充足性增强**：修复 `epiq-corporatebench.json` 中 `walkthrough.input` 引用已裁邮件头的问题，并从同修订新增 `ecb2-zenith-kb-qa-records-b01` 参考库问答样例（同步更新 `licenses/epiq-corporatebench-apache-2-0.txt`）；补全 `hle.json` 生态学与古典学公开短引并新增纯文本数学官网展示样例；补全 `bright.json` 原生物提问上下文，新增 `biology id=1` 与 `economics id=6`（CC BY-SA 4.0）；`wmt24pp.json` 新增 `en-zh_CN.jsonl` 社交口语英译简中样例（同步更新 `licenses/wmt24pp-apache-2.txt`）；`chinese-ecomqa.json` 新增 `IC`、`RVC` 子任务样例；`shopping-mmlu.json` 新增 `query_rewriting` 生成任务样例；`mmlu-prox.json` 新增 `zh/test` 经济学样例；`mteb-code.json` 新增 `CodeSearchNetRetrieval` 自然语言搜函数样例（复用 `you-get` MIT 许可）。
- **结构规范与文案清理**：将 `cmmlu`、`shopping-mmlu`、`epiq-corporatebench`、`culturalcrosswords`、`culturalriddles`、`ceval` 等条目中错放在 `limitations` 的站点取样/未重跑/日期说明迁入 `researchNotes`（并将 `gpqa-diamond` 的人类筛选偏差迁回 `limitations`）；精简 `simpleqa-verified`、`gpqa-diamond`、`mmmlu`、`truthfulqa` 摘要至 80 字符以内；清除 `mmlu`、`cmmlu`、`ceval`、`mmlu-prox` 等样例解析中的答案剧透及 `aa-omniscience` 等条目的防御性免责套话；统一刷新受影响卡片的 `updatedAt`。

## 2026-11-30 · 复核编程与软件工程评测卡（PR #50）

本批核对 56 张评测卡的任务定义、版本、判分、样例出处和公开边界。下列评测文件均位于 `content/benchmarks/`。

- `4dcodebench.json` 区分真实视频和合成视频能使用的参考信息，核对 B_08 的参考视频与同题结果。`aa-3d.json` 补充 Weightlifter anatomy 的同题模型成品出处。`arena-image-to-webdev.json` 区分专项榜、通用 WebDev 数据和可核对的专项样例，将样例状态更新为「样例尚未核实」。
- `aider-polyglot.json` 为五种语言案例补上固定测试与复用边界。`human-eval.json` 固定官方题集、评分实现、许可证和首发日。`mbpp.json` 区分原始版与 Sanitized 版、分组及判题条件，并更新默认案例。
- `artificial-analysis-coding-agent-index-v2-0.json`、`artificial-analysis-coding-agent-index-v2-1.json` 分别核对指数发布日、成员版本、权重口径及代表性官方案例。`frontiercode-aa-2-0.json` 区分 AA 实施与 Cognition 题集，补充公开同任务案例和对应判分。
- `code-migration.json` 划清 v1.0 与 v1.1 的协议边界。`cursorbench-4.json` 区分 4.0、现行 4.1 榜单与较早技术报告的脱敏演示。`factory-legacy-bench.json` 核对 COBOL 同题定长记录和四笔输入验收，补上 Factory 标识和编辑日期。
- `cwe-bench-v1.json`、`cyberbench-patch-v1-1.json`、`cybergym-e2e.json`、`sec-bench-pro.json` 核对防御性评分、公开汇总和版本覆盖范围，区分上游全集、子集或历史快照。`deep-swe-v1-1.json` 固定 113 项发布目录及原创材料许可，更新站内编程案例。
- `frontiercode-1-1-main.json`、`frontiercode-1-1-extended.json` 区分 100 题子集、150 题完整范围和公开规则演示。`frontiercs-2.json` 核对 48 项公开任务与留出工作负载，为总评分补充按任务判定的门槛和容差出处。`frontierswe-v2.json` 按固定目录核对 34 项任务及四条同题验收说明。
- `hyper-tau-bench.json` 区分 53 项外层构建任务与分领域的内层客服用例。`swe-atlas-qna.json` 固定同一 Grafana 问题的输入、参照结果及 Scale 与 AA 的评分差异。`sudo-l7.json` 区分首发与现行修订协议，补充同题评审结论。
- `kimi-code-bench-2.json`、`kimi-code-bench-3-long-horizon.json`、`xdev-bench-hard.json` 按报告区分内部评测、披露日期和公开范围。`mai-held-out-code.json` 与 `openai-internal-coding.json` 分别区分留出评测结果与训练诊断、内部偏好比较与公开产品演示。
- `livecodebench.json` 固定官方题目快照，区分评测场景与测试日期窗口。`livecodebench-pro.json` 区分通过率、等效 Elo 和许可边界，校正三个公开单例的输入范围。`tests/concrete-task-evidence.test.ts` 为单例对应关系补回归检查，并更新 ViBench 标识断言。
- `mirrorcode.json` 区分公开任务集与榜单范围，将论文图 13 的命令和输出节选保留为原始文本。依据论文附录 D.2 补齐任务、读分和案例说明，每条用例的标准输出、标准错误及退出状态均须匹配参考程序。`programbench.json` 区分论文首发、评测工具版本与数据快照，补充同一程序的测试案例。`nl2repo-bench.json` 核对论文规模和固定任务目录，补充四条项目生成案例。
- `pinchbench.json` 固定 v2.0.0 的 148 项任务规模和鸢尾花 CSV 案例。`rsi-bench.json` 区分首发题量、固定公开文件和榜单分母。`weirdml-v2.json` 核对公开任务和结果，厘清 v1 与 v2 的运行参数，记录两道题退出榜单的原因。
- `scicode.json` 固定 dev 案例并区分论文分组。`scicode-verified.json` 将版本日期与 v2.2 的 `2026-11-11` 发布记录对齐，区分计分子题与文件对象，并固定 Lanczos 案例。
- `swe-bench.json` 与 `swe-bench-verified.json` 固定分析样例及其题集、仓库和出处。`swe-bench-multilingual.json` 补充固定的多语言数据和同题验收，`swe-bench-multimodal.json` 区分论文数量、指南和实际发布文件，以对应分组的真实案例展示。
- `swe-bench-pro.json` 将版本日期与公开 V2 的 `2026-09-22` 发布记录对齐，区分 V1 和 V2 的题量、运行与重评分协议。`swe-bench-pro-v2-hard.json` 核对 HARD-51 子集和同题验收条件。
- `swe-clar.json` 补清同一委托的需求单元与披露边界。`swe-contextbench.json` 固定真实目标与经验任务配对。`swe-marathon.json` 区分首发题集和后续榜单协议。`swe-rebench.json` 区分原版测试、V2 训练数据和滚动榜单。`swe-refactor-bench.json` 固定 20 项迁移任务及 Jsonnet 案例出处。
- `taptap-maker.json` 将版本日期与页面所述的 `2026-11-05` 榜单快照对齐，在历史资料中保留更早的公开版本。`vibe-code-bench-1-100.json` 和 `vibe-code-bench-v1-1.json` 分别核对 Zeeter 原始需求、工作流及对应版本的通过条件。`vibench-2.json` 区分公开应用和保留任务，补充官方标识。
- `build-a-chip-bench.json` 核对官方发布日期、参考设计和功能及 GDS 两项独立通过率，补上 ChipAgents 标识和编辑日期。`vibeprevisbench.json` 区分 228 帧生成版与 36 帧评分版，恢复评分文件原名并在案例说明注明节选范围，同时补上项目标识和编辑日期。按原题修正第 37–132 帧的镜头要求，相机在房间中心固定机位原地旋转 360°，后半段才绕场景移动。
- `content/brands.json`、`src/content/schema.ts`、`content/assets/logos/einsia-lab.svg` 登记 SWE-Refactor-Bench、ViBench、Factory、ChipAgents、VibePrevisBench 的官方标识与来源，沿用现有的本地素材和发布方托管标识规则。
- `.gitattributes` 保留 `content/assets/logos/rogo.svg`、`content/assets/logos/worldleague.svg` 与 `content/assets/licenses/worldleague-mit.txt` 的原始字节，避免 Windows 检出时转换换行并触发素材哈希校验失败。

## 2026-11-30 · 补齐数理与逻辑推理 5 张评测卡

- `content/benchmarks/mai-held-out-math.json` 与 `content/benchmarks/mai-held-out-stem.json`：引用 2026-10-15 微软报告图 1，分别加入 MAI-Base-2 的 0.3561、0.3653 BPB 及同图的 MAI-Base-1 对照值，注明指标方向与题集公开范围。
- `content/benchmarks/mystery-game-puzzles.json`：依据 Epoch AI 官方页面明确 2026-07-30 发布日、100 局面的计分口径和榜单入口，说明官方样题的公开状态。
- `content/benchmarks/mysterymechanism.json`：标注 Vals AI 的 222 个机制与 2026-11-19 榜单成绩，将 3 个公开演示改为官方链接。
- `content/benchmarks/riemann-bench.json`：固定 arXiv v3 作为方法与表 1 成绩来源，区分首次提交日及后续更新，说明论文许可，公开样题改为官方链接。

## 2026-11-25 · 丰富主题换色

- `src/lib/theme.ts`：主题色从 7 款增至 12 款，新增海盐青、橄榄绿、石榴红、可可棕和梅子紫。每款仍通过现有入口保存，深浅外观分别使用对应色值。
- `src/components/ThemeSwitcher.vue`：色板仅显示色点和选中勾，颜色名称供读屏识别。桌面六列，窄屏四列。保留现有进退场、键盘操作和焦点恢复。
- `src/styles/tokens.css`：浅层面板和选项的底色随主题轻微染色。正文字色沿用既有值，浅色主题的强调文字加深以维持对比度。
- 验证：桌面深色和 320px 浅色下色板各显示 12 项。键盘选色后焦点正确返回，Esc 可收起，刷新保留所选主题。6 项相关回归通过。

## 2026-11-25 · 统一全站状态动效

- `src/styles/motion.css`、`src/styles/main.css`、`src/styles/base.css`：新增共用时长、减速曲线与减少动态效果规则。页面只给首要标题或导读轻过渡，按下、选中、换图标、加载与退场共用样式，减少列表和页面级绘制。
- `src/App.vue`、`src/main.ts`、`src/styles/layout.css`：目录与案例模式采用移动底色，页眉外观图标原位切换，底栏与撤销提示短进快出。新页及历史位置直接定位，避免长距离滚动与入场叠加。
- `src/components/UiDialog.vue`、`src/components/ThemeSwitcher.vue`、`src/components/SampleMedia.vue`、`src/components/SampleImageDialog.vue`：筛选、看图、主题菜单与提示共用浮层节奏。保留原生焦点管理，图片可在退场期间重开，打开后恢复适应窗口。
- `src/components/SampleViewer.vue`、`src/styles/sample-viewer.css`、`src/components/IfevalRuleVisual.vue`、`src/styles/ifeval-pilot.css`：用案例标题标记换题，等待较久时显示轻量加载状态，字数条改为缩放填充，计数即时显示。
- `src/views/ExploreView.vue`、`src/styles/catalog.css`、`src/styles/benchmark-card.css`、`src/styles/guide.css`、`src/styles/reading.css`、`src/styles/detail.css`：移除卡片错峰入场、首屏与指南重复浮现、逐项位移及无效局部曲线。
- `src/components/TerminalBenchPilot.vue` 与 ARC、HumanEval、RoboQuest、SWE-bench、CALVIN、LIBERO、MMMLU、IFEval 的旧专用样式：删除独立进出场曲线及重复减少动态效果覆盖。步骤、画格、拖动、媒体时间、缩放尺寸和搜索结果直接更新。
- `tests/arc-experience.test.ts`、`tests/human-eval-experience.test.ts`、`tests/ifeval-experience.test.ts`、`tests/deferred-detail-anchor.test.ts`：调整依赖旧样式位置或旧滚动条件的断言，继续验证图解无独立动画、字数进度无布局动画、同页与跨页锚点策略。
- `tests/calvin-experience.test.ts`、`tests/mmmlu-experience.test.ts`：全量检查时补齐共用动效入口的断言，并核对案例样式中没有独立动效。
- `src/views/ExploreView.vue`：保留已经浏览过的同一排序目录，清空搜索时复用卡片，减少大批挂载造成的长帧。`src/components/UiDialog.vue` 同步恢复触发器和更新关闭状态，提交后校准同批次关闭与重开。
- GPT 复审后收窄共用颜色过渡：只有悬停或键盘聚焦的控件会平滑变色，主题切换整页立即换色，ARC 格子上色和清空保持即时。
- `docs/reviews/2026-11-25-motion.md`：记录按状态变化划分的审查、Gemini 建议、GPT 复审和实测。82 项相关测试通过，清空搜索恢复 326 张卡片的布局次数约 26→4，修改后最长采样帧约 33ms。本轮只保留 5173 本地预览，未推送、合并或发布。

## 2026-11-25 · 本地体验复查

- `src/views/ExploreView.vue`、`src/components/CatalogFilters.vue`、`src/lib/catalogQuery.ts`、`src/styles/catalog.css`：减少无结果筛选、显示当前可读案例数，搜索错目录时带原搜索词去匹配目录。清除筛选保留搜索词，移除重复的搜索标签和入门入口。
- `src/App.vue`、`src/components/ComparisonSelectionBar.vue`、`src/styles/layout.css`、`src/styles/reading.css`、`src/views/CompareView.vue`：目录手机端在底部直接进入对比，主要差异包含“测什么”。底栏用“清空”文字说明操作。保留屏幕阅读器操作反馈，简短提示自动退场，撤销入口持续可用。增加发布资料入口。
- `src/main.ts`、`src/composables/catalogNavigation.ts`、`src/views/CompareView.vue`、`src/views/NotFoundView.vue`：返回实际离开的目录，保留搜索、筛选和浏览位置。直达链接统一尾斜线并保留查询和锚点。错误页直接说明问题并提供返回操作。
- `src/views/DetailView.vue`、`src/lib/sampleLocation.ts`、`src/composables/sampleViewer.ts`：选项、IFEval 草稿及 ARC 画板按题目保留。检查原始数据时保留当前位置。复审发现快速换题后立即切模式会覆盖旧题的历史，已修正并补测前进和返回。
- `src/composables/ifevalWorkbench.ts`、`src/components/IfevalWorkbench.vue`、`src/components/ArcPractice.vue`：手动续写后旧撤销不会覆盖新输入。ARC 按钮明确说明填充画板，没有着色时隐藏清空。
- `src/views/AboutView.vue`：把模型发布资料关联到实际索引。
- `tests/system-first-ux.test.ts`、`tests/catalog-query.test.ts`、`tests/sample-viewer.test.ts`、`tests/sample-location.test.ts`：补充无效筛选恢复、保留搜索词、旧撤销保护、选项隔离及换题后退的回归用例。按照本轮要求，只在本地启动预览。
- `docs/reviews/2026-11-25-system-first-ux.md`：追加本地复查记录。TypeScript 与 109 项相关测试通过，桌面及 390px、320px 实操通过。独立 GPT 回验快速换题与后退，31 项专项通过。本轮使用 5173 本地预览，未推送、合并或发布。

## 2026-11-25 · 补充保护案例练习状态

- 最终验证：42 项相关回归及 TypeScript 检查通过，正式 CI 全部 214 项通过，生产构建核验 383 页。亲手验证 IFEval 草稿/撤销、ARC 绘色/历史在模式切换后保留，LIBERO 隐藏时暂停并保留进度；独立 GPT 复审及仓库自动代码审查无已确认阻塞问题。
- 已通过 [PR #25](https://github.com/WhitePlusMS/whats-a-benchmark/pull/25) 合并，提交 `47123f1`；[Pages 构建与部署](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/45533774732) 成功。线上首页 HTTP 200，实际引用的 SampleViewer 资源已包含状态保留与媒体暂停逻辑。浏览器线上操作连接超时，未冒称线上手工交互已完成。
- 普通 Git 网络失败后通过 GitHub 连接工具提交，远端文件树与本地测试版本 SHA 精确一致；本地保留补发工作分支，用户原有未提交日志未纳入发布。最终部署状态及验收边界同步写入 `docs/reviews/2026-11-25-system-first-ux.md`。
- 收尾确认：本项目 5173 开发服务和 4173 临时生产预览已停止，两个端口均无监听；其他项目服务未动。最终部署与收尾记录保留在本地 Markdown 文件中。
- 修改 `src/components/SampleViewer.vue`：同一案例在“任务内容/原始数据”之间切换时用隐藏保留阅读子树，不再卸载互动组件；IFEval 草稿、ARC 画板及撤销历史不会因核对原始数据而丢失。换题仍由原有题目 key 和 watcher 重置，参考答案保持原有显式展开规则。
- 修改 `src/styles/sample-viewer.css`：保留新增阅读容器内说明段落的既有间距，不改变样例布局。
- 阅读区隐藏时暂停音视频并保留播放进度，避免切到原始数据后仍在后台播放；返回任务内容由读者按需继续播放。
- 修改 `src/components/RoboQuestPilot.vue`：补齐已使用的 Icon 组件导入，避免 Search Room 来源入口的图标缺失和组件解析警告。
- 原因：补充交互审查发现，之前的撤销仅保护单项操作，展示方式切换仍会销毁整个练习区；本次从共用查看器修复，覆盖全部互动体验。
- 新增 `tests/sample-viewer-lifecycle.test.ts`：编译真实 SampleViewer，使用 Vue 内存渲染器检查同题切换不卸载练习实例、草稿/撤销历史保留、隐藏媒体暂停，以及换题仍重新创建实例。不引入新依赖。
- 生命周期回归和 TypeScript 检查通过，测试夹具及编译组件补充明确类型；按既有 Prettier 格式整理修改文件。

## 2026-11-25 · 全站体验审查与简化

- 修改 `src/components/CatalogFilters.vue`、`src/views/ExploreView.vue`、`src/lib/catalogQuery.ts`：分类支持再次点击取消；数量按当前搜索和其他条件计算，零结果分类不可误选；中文输入选字期间不刷新查询；清空搜索后继续聚焦输入框；无结果时优先移除筛选并保留搜索词、排序和视图。原因：避免读者试错和重复输入，桌面与手机共用同一逻辑。
- 编译校正：具身任务分类使用逐项严格比较，保持通用分类 ID 和具身任务联合类型之间的类型安全。
- 修改 `src/composables/compare.ts`、`src/App.vue`、`src/components/ComparisonSelectionBar.vue`、`src/views/CompareView.vue`、`src/styles/reading.css`：清空对比后提供一次撤销，不用确认弹窗；上限和清空反馈统一展示；对比页新增复制链接，权限失败时给出可手动复制的链接。原因：低打扰地防止误清空，并让分享成为明确操作，不要求读者自行理解地址栏。
- 修改 `src/lib/theme.ts`、`src/components/ThemeSwitcher.vue`：主题与外观即时生效，浏览器拒绝存储时不抛出异常打断页面；颜色选择采用普通可切换按钮语义，支持 Tab、Esc 与选择后的焦点返回，扩大触控范围。原因：使常用设置在不同输入方式和存储限制下都能完成。
- 修改 `src/components/BenchmarkCard.vue`、`src/components/BenchmarkDetailHeader.vue`：标题下的两段说明完全相同时只显示一次。全量扫描发现 38 项摘要重复，采用共用展示规则，保留原始内容与出处。
- 用户已取消 Gemini 环节，改由主执行者自行检查，保留 GPT 独立复审；清单据此更新。
- 修改 `src/composables/ifevalWorkbench.ts`、`src/components/IfevalWorkbench.vue`：清空或载入教学片段可撤销一次；空草稿不显示清空；收起候选矩阵时返回原片段检查。原因：避免误覆盖手工输入，也避免隐藏选项继续影响可见结果。
- 修改 `src/composables/arcPractice.ts`、`src/components/ArcPractice.vue`：参考输出可再次点击收起，仍保留“已查看参考”的事实；移除会清掉撤销历史的重复重开按钮，清空颜色、复制输入、改尺寸仍可撤销。原因：把收起与重置分开，保护作答内容并保持反馈准确。
- 修改 `src/components/SampleViewer.vue`：只有一个有效样例时不显示两侧无效换题控件；无效样例链接仍保留选择恢复入口。补充主题窄屏换行；对比反馈改为当前视口可见的非模态提示，避免长页中按下按钮后看不到回应。
- 新增 `tests/system-first-ux.test.ts`：覆盖放宽筛选时保留输入、对比清空与立即撤销及会话写回、IFEval 撤销与折叠状态、ARC 收起参考不丢作答和查看记录、存储拒绝时的主题初始化及切换。测试使用合成状态和内存路由，不冒充浏览器实测。
- 实测后修正 `src/components/ThemeSwitcher.vue`、`src/styles/layout.css`：390px 宽度下主题菜单曾伸出屏幕，现改为限制在视口内；手机页眉隐藏在页脚已有的 GitHub 入口，为常用控件留出空间。
- 修改 `src/views/CompareView.vue`：评分说明已包含指标名前缀时不重复拼接（实测发现 HumanEval 显示为两次 pass@k）。更新 `tests/arc-experience.test.ts` 以覆盖可收起参考的新规则。
- 修改 `README.md`、`README_ZH.md`：移除当前代码没有实现的批量名称查询承诺，同步实际存在的复制对比链接功能。原因：文案必须符合真实行为，不让读者寻找不存在的操作。
- 验证进展：内置浏览器恢复后已实际走通目录搜索/分类取消、对比清空撤销/复制链接/刷新读回、390px 手机筛选无结果恢复、换肤菜单和 IFEval 覆盖/清空撤销及收起候选；TypeScript 检查通过，内容校验通过（359 项、749 条样例、19 份报告）。格式化修改文件；全量回归仅旧源码断言受格式化换行影响，已改为接受正常空白，行为由新增状态测试验证。
- GPT 独立复审发现并修复 `src/views/CompareView.vue` 的复制并发反馈：等待剪贴板权限期间更换对比项时，旧复制操作不再回填成功提示或旧链接；始终释放复制中的状态。ARC 已实际验证参考收起、绘色保留及清空撤销。
- 发布前同步远端 59 个提交，保留新收录内容、首页横幅删除、医疗专题分类、分类内发布方分组及 PR CI。解决 `src/views/ExploreView.vue` 冲突：沿用远端分组结果，桌面/手机共用完整筛选分类，动态计数复用既有 `filterCatalog`，使医疗专题与具身任务遵循真实筛选规则。原有用户日志单独暂存并将在变基后恢复，不混入本次提交。
- 最终内容复查覆盖远端新增 18 项、26 条样例，当前为 377 项/775 条样例/19 份报告；医疗筛选 10 项完整。移除目录页首非必要的能力分类数量，避免它与额外医疗专题的侧栏选项数产生理解歧义。213 项全量测试通过，生产构建核验 383 个静态页面及 Pages 404；正式路径、医疗筛选、单案例切换和 320px 主题菜单已实测。
- 新增 `docs/reviews/2026-11-25-system-first-ux.md`：按八条体验原则记录全站覆盖、修复及验收清单。目标是由系统处理可判断的信息、减少无关操作，并保留可撤回的状态。
- GitHub Pages 由 main 推送触发。首轮 Chrome 工具失败后改用内置浏览器完成主流程验证；用户取消 Gemini，GPT 源码独立复审及复制竞态复验完成，最终发布将跟进 PR CI 和 Pages 流水线。

## 2026-11-23 · 核对 LingSante-3.1-flash 评测覆盖

- 对照[蚂蚁百灵发布成绩表](https://mdn.alipayobjects.com/huamei_g4rnwn/afts/img/Iuc1TJRM8CsAAAAAgCAAAAgADly4AQFr/original)核对本地目录。32 行中，12 行有对应评测条目，4 行已有主条目但本次评测子集或运行条件未单独记录，9 行无对应条目，7 行为目录未收录的厂商内部评测。
- 9 个缺项为 MedQA-USMLE、MedMCQA、DiagnosisArena-MCQ、ReDisQA、MedXpertQA-Text、CHI-Bench、EHR-Complex、PatientAgentBench 和 ALE-CLI-Med。医疗专业行为综合图另有一项未收录的内部评测 AFUMED-Behavior。
- 本次仅更新 `UPDATE_LOG.md`，记录目录覆盖差异，未新增评测或录入 LingSante-3.1-flash 成绩。

## 2026-11-19 · 忽略工作区临时文件

- `.gitignore` 加入根目录 `/.scratch/`，让下载数据、依赖副本、构建产物和临时检出退出 Git 状态。此前提交的 59 个草稿、脚本和评审文件继续由 Git 跟踪。

## 2026-11-19 · 部署 FrontierML 并提交工作区资料

- FrontierML 条目及本次收录说明随提交 `8da62bd` 部署到 GitHub Pages。已核验线上目录入口、详情页榜单数字及三个公开案例的数据。
- 本地提交包含 `docs/` 的研究记录与评测体验标准、`.agents/skills/` 和 `skills-lock.json` 的项目技能、`.oil-ui/` 与 `.taste-skill/` 的界面设计资料，以及 `.scratch/` 中已保留的草稿、研究脚本和图标评审材料，便于后续查找和复核。下载数据、依赖副本、构建产物与临时检出留在工作区。

## 2026-11-19 · 收录 Synthetic Sciences FrontierML

- 新增 `content/benchmarks/frontierml-synthetic-sciences.json`，让评测进入「Agent 与工具使用」目录和通用详情、对比流程。录入 Lab0 实验条件、留出评分、公开与私有范围、官方榜单、公开包与首发运行条件的差异，以及数据许可和来源。
- 补充 Pokémon Battles、Rule Worlds、Emotive Voice 三条公开任务的中文案例，分别展示模型、方法和研究判断的交付与判分。记录 Grok 4.7 仅覆盖 15 道公开题，另四款模型覆盖 25 道题，并注明 Induction Labs 同名评测的发布方与任务范围。

## 2026-11-13 · 整理主工作区与未提交资料

- 原项目目录切换到最新 main（fe21b30），保留未提交的研究资料及技能文件；将体验标准草稿、UI 评审记录与截图迁回原目录。
- 保留 ScreenSpot-Pro 补充说明；将尚未复核的 Kimi 发布资料和 Decision Index v2 草稿移至 .scratch/preserved-drafts-20261113，避免自动生成到网站。旧试点代码、历史更新说明和临时工作区日志均备份至项目目录旁的 benchmark-preserved-20261113-234416，附 SHA-256 清单。
- 原因和影响：统一正式工作区和主线，避免旧代码覆盖已合并实现，并保留后续复核所需材料；上述草稿与资料仍未提交。
- 临时工作区已从 Git 列表移除；benchmark-mka-preview-202a34c 目录残留的清理被自动审批拦截，文件仍保留。依赖按锁文件重新安装，未启动开发服务。内容校验、类型检查与 174 项测试通过；生成目录为主线的 358 个评测、746 条样例和 19 条发布资料。

## 2026-11-12 · 统一评测卡片与阅读流程

- `BenchmarkCard.vue`、`BenchmarkDetailHeader.vue`、`sampleAccess.ts` 和 `ExploreView.vue` 统一真实案例、组成样例、任务示例、获取方式入口及对比动作。压缩手机目录专题入口并明确筛选统计单位。
- `DetailView.vue`、`SampleViewer.vue`、`SampleWalkthrough.vue`、`GuideView.vue` 增加评测与评分上下文，连续展示输入、交付和验收，后置来源长文。选择题解读随答案揭示，原始数据注明答案和节选范围。`sampleLocation.ts`、`main.ts` 统一处理未知编号和案例锚点，指数页可分享组成项样例。
- `samplePickerLabel.ts`、`schema.ts`、`roboquest.json` 和 `swe-bench-verified.json` 增加选择器短题名，`sampleLoader.ts` 校验新字段，保留完整题名、样例 ID、原始数据和许可。
- `CompareView.vue`、`ComparisonCell.vue` 和 `App.vue` 共用对比维度及内容，手机按维度展示，页面内管理选择，结果页移除浮栏。手机目录复用 `ComparisonSelectionBar.vue` 在结果上方展示选择，避免遮挡卡片操作。`compare.ts` 在当前标签页保留选择，目录刷新可继续比较。
- `sourceReferences.ts`、`SourceList.vue`、`EvidenceLinks.vue` 显示可区分的来源对象和核验日期，保留原始链接、引用号及定位。`benchmark-card.css`、`catalog.css`、`detail.css`、`layout.css`、`reading.css`、`sample-viewer.css`、`shared.css` 与 `tokens.css` 收口共用字号、间距、圆角与触控区，发布资料卡随内容定高。
- `docs/benchmark-experience-standard.md` 更新页面结构、组件职责、状态与验收口径。
- 更新 `comparison.test.ts`、`mmlu-pro-experience.test.ts`、`sample-location.test.ts`，并新增 `source-references.test.ts`，覆盖选择恢复、原文提示、未知编号和引用稳定性。
- 验证通过类型检查、173 项测试、317 个评测与 738 条样例内容校验，以及 323 个静态页面构建。逐页检查详情共用结构与锚点。浏览器在 390px 遍历 265 个评测的 738 条案例，并核对答案揭示、加载失败重试、原始数据分享、对比状态与刷新恢复。另有桌面及窄屏截图和独立视觉与流程走查。触屏为浏览器模拟。

## 2026-11-12 · MMMLU 中文真实题互动体验

- 为四条真实中文抽象代数题加入独立视觉：域扩张塔与基、五节点置换与陪集分块、模 5 穷举、群论反例。原题和选项先显示，参考标签及本站数学图解主动揭示，切题与重试状态分离，不运行模型、不计正式成绩。
- 显著标注原中文“幂”对应英文 index 的翻译差异，保留原始中文与所有数据字段；区分子群阶与指数、符号与置换、向量空间维数与元素数量，图解不冒充官方解析。
- 接入目录入口、双向选题、未知编号、刷新/历史及异步锚点等待。保留来源和许可，新增数据修订与后续 README 许可修订的区别，以及固定评测代码和英文对应记录；四道中文题不冒充跨语言完整覆盖。
- 类型检查、内容校验（317 条目、738 样例、19 报告）、128 项全量测试及 323 页静态构建与 404 检查通过；新增回归包含 Vue 服务端渲染的主动揭示边界、数学计算、状态重置、URL 往返和加载恢复。独立审查复核数学、来源许可、状态联动及最终样式与五条置换箭头，未发现阻塞问题。
- 云端真实浏览器检查四题选项、图解揭示/收起/重开、域塔层级、五次置换、五元素余数、两个群论反例、键盘焦点、上下选题与原始数据、刷新/前进后退、未知编号、缺失数据及恢复后的上下独立重试。带/不带锚点的跨页历史位置均恢复原像素；目录、比较、来源定位及固定评测代码链接通过，LIBERO 评分深链接与媒体加载回归通过。
- 修复浏览器检查发现的共用试点样式缺失，并将置换图的五条边均加上方向箭头。桌面、767 CSS px 中屏、388 CSS px 窄屏及深浅主题已检查，无页面横向溢出；窄屏使用桌面缩窗与 125% 缩放，非手机真机。减少动态仅核对 CSS，系统偏好实际效果仍待验收。临时故障副本已恢复，验收服务已关闭。

## 2026-11-12 · LIBERO 真实观测与目标关系体验

- 双杯 train 示范作为默认视觉中心：真实 214 帧观测合成视频与首尾帧切换，配套物体目标关系图、首帧 8 维状态 / 7 维动作和 AND 条件练习。明确视频 21.4 秒与末帧时间戳 21.3 秒的区别，场景左右不等于屏幕左右；不补造动作轨迹或从末帧推断官方成功。
- 黑碗案例独立展示目标物体与干扰物关系示意、task 0 / trial 0 / seed 7 单次日志及原录像外链。79 是环境动作步，不是模型决策次数；单次 success 不代表整体成功率。录像不复制、不截帧，不将第三方路径 official 当作官方发布。
- 保留原题、raw、已有媒体及许可、来源和核验日期；补充固定版本 BDDL、接触与位置检查、上游 CC BY 4.0 署名和转换说明。官方规则解释与第三方历史运行依赖版本不混同，LIBERO-PRO / Plus 明确为独立衍生协议。
- 目录进入图解，上下两处选题共用 URL；支持未知编号与加载失败恢复。媒体上下独立重试并明确说明，视频预留方形尺寸；显式重试为 LIBERO 媒体使用新的请求 token，绕开浏览器失败资源缓存，并忽略已移除节点的迟到错误，保持选题与观察视角。延用异步布局握手，不改变已有案例同页导航、取消与历史恢复机制。
- 类型检查、内容校验（317 条目、738 样例、19 报告）、119 项全量测试、323 页静态构建与 404 检查、独立审查通过。云端真实浏览器验证两案例、视频实际播放、首尾帧、首帧数值、键盘 AND 练习、原始记录与选题联动、未知编号、刷新与前进后退、直接锚点及跨页历史位置、目录和比较入口、第三方录像链接。
- 故障注入发现视频首次重试偶发复用失败请求，已修复并验证恢复文件后首次重试即恢复上下视频与图片，视频均实际播放。记录缺失与恢复后的上下独立重试、RoboQuest 图片失败恢复和 GSM8K 评分深链接回归通过。
- 桌面、768 CSS px 中屏、388 CSS px 窄屏及深浅主题已检查，无页面横向溢出。窄屏是桌面缩窗与 125% 缩放，非手机真机；减少动态仅核对 CSS，系统偏好实际效果待验收。下方图片放大与 Escape 返回焦点通过；所有临时故障副本已恢复，验收服务已关闭。

## 2026-11-12 · GSM8K 数量关系互动体验

- 目录“查看真实案例”接入互动图解；为 7 条真实 test 题加入各自的数量图解：鸭蛋分配、布料比例、房价与成本、重复冲刺组、下载重启时间线、月下载量、鸡蛋单位换算。默认仅给题目条件，主动揭示参考推导后逐步到达最终答案。
- 保留完整 question / answer 原文、原始字段、MIT 许可和上下选题同步。固定 GitHub SHA 及 JSONL 行定位；纠正零基序号标题与“每周 3 天”误译。原 verifiedAt 不改。
- 补充官方原始代码仓库于 2026-04-08 归档只读的限制说明，明确固定版本提取规则与数据集仍被使用的区别，不把归档表述为基准弃用。
- 新增本站答案提取练习，复现原 dataset.py 首次匹配、去逗号与字符串比较边界；不运行模型、不声称正式成绩。共享既有异步布局握手支持直接锚点、刷新与历史恢复，未知题号不回退到首题。
- 类型、内容校验（317 条目、738 样例、19 报告）、108 项全量测试、323 页静态构建与 404 检查、独立审查均通过。修复目录入口、隐藏答案 DOM 与图表比例，并将窄屏下载图改为按比例数字条加独立说明。
- 云端真实浏览器逐题检查推导与答案、独立参考揭示、格式提取、上下切题、未知编号、缺失数据与恢复后的两处重试、刷新/历史恢复、目录/比较/官方代码入口；月柱实际高度为 60/180/126，下载时间段保持 2:1:5。桌面、中屏、深浅主题、键盘及 388 CSS px 窄屏均检查，无页面横向溢出；窄屏使用桌面缩窗及 125% 缩放，非手机真机。减少动态仅核对 CSS，系统偏好实际效果待验收。HumanEval 深链接已回归；故障副本恢复，临时预览关闭。

## 2026-11-12：HumanEval 真实函数输入与算法图解体验

- 为 HumanEval/0–5 增加六种独立交互场景：数轴距离、括号深度与分组、小数余量、余额早停轨迹、到均值的绝对距离、只在间隙插入分隔数；不是通用步骤文字卡。35 组题面示例与公开测试的输入、预期及原文片段直接从现有记录提取，没有编造官方测试。
- 支持切换真实输入、逐步观察、进度滑杆与重看；公开测试与参考函数体分别主动揭示。明确模型只收到 prompt/签名/docstring，交付 completion 函数体；本站仅用前端图解解释算法，不执行 Python、用户提交代码或 harness，不展示模型成绩或测试通过率。
- 接入详情首屏、任务/评分入口和目录案例入口，保留比较、完整原题、原始数据、许可和紧凑来源索引。上下选题共享 URL，支持刷新及前进后退，未知或畸形编号不替代成首题；切题清除图解、测试和参考状态，加载失败提供重试。初次/刷新深链接等上下内容就绪后定位；跨页历史返回无论有无 hash，同样等待最终布局再恢复原像素位置，手动操作与新导航优先取消；同 URL 重入有独立请求标识，防止旧定位抢先完成。其他试点行为保持不变。
- 来源复核确认六条原始记录与 MIT 许可一致，sampleSet、原文与资料核验日期保持不变。新增固定版本官方停更声明，并纠正“默认关闭执行入口”的安全描述：可靠沙箱需另行配置，reliability_guard 不是安全沙箱；页面继续保留教学与历史用途。
- 程序验证：类型检查、317 条目/738 样例内容校验、98 项全量测试与 323 页静态构建通过；新增回归覆盖所有公开输入的计算、严格阈值/容差、早停/空列表/重复元素、独立揭示、快速切换、URL 往返及加载重试。初审指出的参考按钮焦点裁剪与跳过操作文字对比度已修正并加入回归；距离图改用简洁近似标签，判断仍取未舍入值，阈值附近保留完整精度以免误读。
- 云端真实浏览器已逐一检查六道题的 35 组输入、步进与键盘滑杆、测试/参考实现独立揭示、上下选题联动、刷新与前进后退、未知编号、数据缺失与恢复后的两处独立重试，以及目录、比较、评分和官方来源入口。修复并复验异步内容导致的深链接及跨页返回错位，带/不带锚点的历史位置均正确恢复；独立最终审查通过。桌面、中屏、深浅主题及 388 CSS px 内容宽度均检查，无页面横向溢出；窄屏使用桌面窗口缩窄与 125% 缩放，并非手机真机。减少动态只核对 CSS，系统偏好的实际效果仍待验收。故障副本已恢复，临时服务已关闭。

## 2026-11-12：ARC-AGI-2 真实网格观察与作答体验

- 新增 ARC-AGI-2 网格观察台：四道已有公开 training 题直接读取原始整数矩阵，可逐对观察示范、标出同尺寸网格的变化位置并显示颜色编号；尺寸不同的输入输出明确不作逐格对齐，不补写未经核验的变换规则。
- 新增可调尺寸的测试画板，支持选色、键盘填色、复制输入、撤销、清空及重开；检查采用尺寸与每格均一致的完整匹配，参考输出只在主动揭示后渲染。明确为无限次本站练习，不运行模型、不计正式评测成绩，公开训练题内的 test 配对不冒充私有评测集。
- 接入详情首屏、任务/评分入口和目录入口；提炼原有 ARC 网格渲染供上下两处复用，保留原始矩阵、来源和许可。上下选题共用 URL，支持刷新、前进后退与未知编号恢复，切题和重开清除答案状态；其他评测的 URL 替换行为保持不变。
- 窄范围修正评分说明：每个测试输入分别在允许尝试内答对后才算整题解决，并精确指出官方 README 的 2 次/3 次尝试文字差异。四份源 JSON 与本地 raw/gridTask 一致，Apache-2.0 许可保持不变；未改原始样例、核验日期或历史更新记录。
- 程序验证：类型检查、317 条目/738 样例内容校验、74 项全量测试、323 页静态构建及独立代码审查通过。回归覆盖四题矩阵、精确匹配、尺寸变化、编辑/撤销/重开、答案隐藏、URL 往返和未知编号、非首格键盘焦点、十色数字对比度及预测/参考同格尺度。
- 云端真实浏览器已验证四题和示范切换、变化标记、完整正确/错误作答、键盘编辑与撤销、尺寸限制、揭示/重开、上下联动、刷新与前进后退、未知编号、数据缺失及恢复后两处重试、目录/比较/评分/原始来源与紧凑引用入口。深浅主题和 388 CSS px 内容宽度均已检查，宽网格仅局部滚动且键盘可达；窄屏由桌面窗口缩窄及浏览器 125% 缩放测试，非手机真机。减少动态仅检查 CSS 规则，系统偏好实际效果尚待验收。预览故障副本已恢复，临时服务已关闭，等待用户验收。

## 2026-11-12：修复 RoboQuest 媒体重试与说明边界

- 上方任务图解与下方原始记录分别提供明确的媒体重试入口；下方重试只清除当前媒体失败状态，不重置模式、答案或选题，也不写入 URL。
- Search Room 明确为“本站该条记录仅保存任务名称”，补充官方任务页面入口，并修正相似概览措辞；原始记录、来源和许可保持不变。
- 验证：63 项测试、类型检查、内容校验及 323 页构建通过，独立代码审查通过。云端真实浏览器复现旧问题，并验证图片持续缺失时两处重试仍正确报错、恢复文件后分别重试成功；原始数据往返及上下选题联动正常，官方任务链接实际打开并显示 Search Room 完整说明。临时故障仅注入预览副本，已恢复；验收服务已关闭，等待用户验收。

## 2026-11-12：RoboQuest 视觉任务体验

- 新增 `RoboQuestPilot.vue`、独立样式与任务映射：以开发示范视频、同一决策的三路相机、独立 eval50 结果仪表和 Search Room 关系示意分别解释四份材料，不复制通用四步卡片，也不拼接为同一次运行。
- 接入详情首屏、任务/评分入口及目录任务入口，保留比较、原始样例、媒体来源和许可；上下选题共用 URL，未知编号明确提示，仅影响 RoboQuest 详情页。
- 区分开发示范、Tool-Call 训练实例和五插销无遮罩评测；明确 40 ticks 不是 40 次决策、tier A 不是任务成功、单条结果不是整体成功率。未增加媒体下载、未修改原始证据或核验日期、未执行机器人动作。
- 验证：内容校验（317 条目 / 738 样例）、类型检查、60 项全量测试与 323 页构建通过，并通过独立代码审查。云端真实浏览器检查了视频播放、图片放大与 Escape 返回焦点、上下双向切题、刷新/前进后退、未知编号、来源锚点、比较和深浅主题；388 CSS px 窄屏四种材料均无横向溢出。窄屏使用缩窄桌面窗口及浏览器缩放，未使用真实手机；reduced-motion 规则通过代码检查，未模拟系统偏好。截图保留在任务交付中，临时验收服务已关闭，等待用户验收。

## 2026-11-12：记录评测体验设计标准

- 新增 `docs/benchmark-experience-standard.md`：以 Terminal-Bench 与 SWE-bench 两个可运行样板记录页面结构、真实来源、交互、响应式、视觉验收和逐评测提交标准。
- 原因和影响：让云端智能体通过共享分支直接获取可复现的设计基线，避免只整理文字内容或误把示意图当成真实运行结果；不改变网站运行逻辑。

## 2026-11-12：优化 SWE-bench Verified 任务体验

- 新增 `src/components/SweBenchPilot.vue`、`src/styles/swe-bench-pilot.css` 和 `src/content/sweBenchExperience.ts`：为四个真实任务提供首屏入口、案例切换和接收问题、理解问题、交付补丁、检查结果四步阅读；按题面分别展示矩阵、缺列、类型迁移和坐标关系示意。
- 新增 `src/styles/pilot-common.css`，并调整 `src/components/TerminalBenchPilot.vue`：抽取两页完全相同的首屏和步骤样式，保持各自的任务图形与响应式规则独立，便于后续评测复用。
- 修改 `src/views/DetailView.vue`：为 SWE-bench Verified 接入试点和详情导航；复用云端样例加载、来源片段及 URL 同步，下方原始记录和导读继续保留。
- 新增 `tests/swe-bench-experience.test.ts`：验证图解与四个真实样例一一对应，以及未知样例编号不会错误套用其他图解。
- 原因和影响：将已核验的任务内容变成可切换的视觉阅读路径，并明确示意图和源码片段的边界；不展示虚构补丁或本站运行结果。
- 验证：类型检查、内容校验、58 项测试、格式检查及 323 页静态构建通过；浏览器核对四题图解、上下双向切换、无效编号、刷新与分享链接、窄屏、浅色和减少动态效果，并回归 Terminal-Bench 与 RoboQuest 样例。

## 2026-11-12：恢复 Terminal-Bench 试点并保留云端案例

- 恢复 `src/components/TerminalBenchPilot.vue`、`src/content/terminalBenchWalkthrough.ts`：重新展示用户认可的首屏、四种任务、四步图解、切换动效与对应验收来源；保留云端新增的原题导读和来源片段。
- 修改 `src/views/DetailView.vue`、`src/lib/sampleLocation.ts`、`tests/sample-location.test.ts` 和 `tests/terminal-bench-walkthrough.test.ts`：接回详情入口及上下样例的 URL 联动，验证题目映射和来源；其他评测仍使用既有详情结构。
- 恢复 `src/styles/detail.css` 的紧凑来源列表，以及 `src/views/ExploreView.vue`、`src/styles/catalog.css` 中的试点阅读入口；保留响应式、引用高亮和减少动态效果设置。
- 修改 `content/benchmarks/terminal-bench-4.json`：四份完整指令已与固定版本官方原文逐字核对，将其中三条误标为节选的状态更正；云端的中文导读、字段与其他资料保持不变。
- 原因和影响：将用户认可的体验恢复为共享基线，同时整合云端已经完成的内容工作，避免不同工作区继续偏离。
- 验证：四份任务指令与固定版本官方原文逐字一致；类型检查、内容校验、57 项测试及 323 页静态构建通过；浏览器核对了原试点图解、云端导读和上下双向切题。

## 2026-11-06：保留中等屏幕导航吸顶

- 修改 `src/styles/detail.css` 和 `src/styles/layout.css`：统一 701–780 像素换行页眉及导航吸顶高度为 104 像素。
- 原因和影响：独立审核发现取消吸顶会改变原有交互；恢复吸顶并保持与页眉相接。

# 更新说明

## 2026-11-06：修复详情导航吸顶间隙

- 修改 `src/styles/detail.css`：桌面导航吸顶位置与 64 像素页眉对齐；页眉换行的窄屏宽度取消导航吸顶。
- 原因和影响：消除页眉与详情导航间的空隙，避免窄屏页眉变高后发生遮挡；保留原有导航链接。

# 更新说明

## 2026-11-06：补充 RoboQuest 官方单次评测记录

- 修改 `content/benchmarks/roboquest.json`：增加 eval50 清单中 Puzzle Box 实例的官方单次模型结果及固定版本来源，并补充测试划分说明。
- 原因和影响：原有示例均为任务介绍或开发演示；新增可对应实例配置的测试结果，明确是发布方的单次仿真记录且没有该次录像，不重复已有示范。

# 更新说明

## 2026-11-06：补充 Colosseum 组合扰动测试演示

- 修改 `content/benchmarks/colosseum.json`，增加官方任务扰动表来源及 `_1/variation0/episode8` 记录；在 `content/assets/images/` 增加三张原始帧，在 `content/assets/videos/` 增加由 95 帧合成的预览视频。
- 原因和影响：补充原有无扰动训练演示缺少的组合扰动测试条件；明确数据卡划分、帧率假设与非模型成绩边界。

# 更新说明

## 2026-11-06：恢复三帧轨迹数值

- 修改 `content/benchmarks/robotwin-2.json`：同一条样例保留 LeRobot 的三帧状态与动作，样例来源指向该转换集，视频沿用其独立来源与许可说明。
- 原因和影响：独立复审发现此前修正丢失了站内原有数据；恢复数值并明确两个转换来源，继续避免重复样例。

# 更新说明

## 2026-11-06：明确 RoboTwin 去重来源

- 修改 `content/benchmarks/robotwin-2.json`：两份逐帧核对文件分别列入资料来源；后续复审后恢复了 LeRobot 三帧数据，并将样例来源指向该转换集。
- 原因和影响：独立审核指出混合不同来源的原始字段容易误导；调整后展示同一条视频和去重依据，并区分视频与数值各自来源。

# 更新说明

## 2026-11-06：合并 RoboTwin 2.0 重复轨迹

- 修改 `content/benchmarks/robotwin-2.json`：将扶正瓶子的两条转换集记录合并，保留原视频与两侧数据来源；后续审核调整见上条。
- 原因和影响：读取 robotensor 原始 HDF5 并对照 LeRobot 转换集的第 0、69、138 帧，状态与动作均一致；避免同一演示重复展示。该核对未覆盖全部帧。

# 更新说明

## 2026-11-06：复核榜单、留出集与公开案例边界

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：记录 AECI、HLAB、Jev、OpenAI 前端评测、SpatialBench Verified、TapTap 和 Design Arena 的公开来源与本次访问结果。
- 原因和影响：区分公开案例与留出集、榜单快照与原始任务，以及访问失败与数据不存在；不伪造子集成员或复制受限题目。

# 更新说明

## 2026-11-06：复核内部评测和 TIME 数据文件

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：记录 Meta 三项内部评测与组合指数、Kimi 内部评测、CursorBench 4.0 的公开资料范围，以及 TIME 单个参考 CSV 的实际统计和哈希。
- 原因和影响：区分评测介绍、组合指数和可读取数据，不将有限范围内未找到题集等同于没有内部数据，也不复制许可待核的数据值。

# 更新说明

## 2026-11-06：核查六项评测的标注与访问条件

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：记录 Dense200 标注文件的实际行数和哈希、两项受控文件的匿名访问状态及三项评测方的公开边界。
- 原因和影响：区分文件可读取、受控访问与评测方未公开题面；不转载原图或敏感记录，不将作者声明冒充实际读取。

# 更新说明

## 2026-11-06：核查综合指数的数据边界

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：核对五个综合指数的组成、公开与私有部分，并记录 Big Bench Audio 的数据服务元数据。
- 原因和影响：区分汇总指数与独立题集，以及当前方法与本站历史版本；不重复创建已有组成评测的样例。

# 更新说明

## 2026-11-06：核查已有非具身样例的结构边界

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：统计 624 条已有样例的来源、原始字段和节选标记，并记录 8 条短原始文本的实际内容范围。
- 原因和影响：区分字段非空与题目完整，避免把任务名、短提示或缺图节选当作可完整复现的数据；未修改或删除样例。

# 更新说明

## 2026-11-06：核查 MAI 留出集与 Kimi 评测入口

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：按官方文章、报告和作者账号记录四项 MAI 留出集与八项 Kimi 评测的公开资料核查范围。
- 原因和影响：区分厂商发布的任务说明、结果和可下载题集；明确未找到仅限已核查来源，不推断内部数据不存在。

# 更新说明

## 2026-11-06：核对受控数据入口与视频评测标注

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：记录 HLE-Diamond、LABBench2 的未登录访问状态，以及 Video-MME 两版标注文件的实际行数、大小和哈希。
- 原因和影响：区分访问受控、标注可下载和媒体转载条件；不披露题目，不把作者声明的数量当成本站读取的结果，也不声称已验证全部视频。

# 更新说明

## 2026-11-06：核对 GPQA 与 HealthBench 官方数据

- 修改 `docs/non-embodied-sample-inventory-2026-11-06.md`：记录 GPQA Main、Diamond 和 HealthBench 三个版本的固定数据文件、实际行数、文件哈希及作者的在线披露请求。
- 原因和影响：确认这些评测虽然没有站内真实题目或对话，官方公开部分确实有数据；未复制受作者披露请求约束的内容，也未将公开部分混同私有留出集。

# 更新说明

## 2026-11-06：补充 RoboTwin 第三方图像预测测试对

- 修改 `content/benchmarks/robotwin-1.json`：增加第三方 test 第 0 行指令、当前与未来参考画面、数据来源及版本和划分边界。
- 新增 `content/assets/images/robotwin1-thirdparty-test0-current-frame.png`、`content/assets/images/robotwin1-thirdparty-test0-future-frame.png` 和 `content/assets/licenses/robotwin-action-prediction-mit.txt`：保存数据浏览器导出的图像与数据卡许可说明。
- 原因和影响：补充不同于现有训练示范的第三方测试图像对；不将图像预测划分称作官方 1.0 策略测试，也不推断上游代码版本或轨迹隔离。

# 更新说明

## 2026-11-06：记录非具身评测样例覆盖快照

- 新增 `docs/non-embodied-sample-inventory-2026-11-06.md`：逐项列出 267 个已发布非具身评测的站内样例数、现有访问状态和资料入口。
- 原因和影响：为后续核验 LLM 等评测提供完整清单；标明此统计仅为项目元数据快照，不把站内无样例等同于官方无数据，也不改变公开条目。

# 更新说明

## 2026-11-06：补充 ManiSkill 第三方评估轨迹

- 修改 `content/benchmarks/maniskill3.json`：增加 SyncWorld 世界模型评估集中的 PushCube 专家参考轨迹及来源、划分和许可边界。
- 新增 `content/assets/videos/maniskill3-syncworld-pushcube-episode0.mp4` 与 `content/assets/licenses/openmdw-1-1.txt`：保留原始视频及其数据卡许可文本，另按 ManiSkill 素材非商业条件使用。
- 原因和影响：补充不同于现有 PickCube 演示的推方块评估参考，不将第三方评估集标成官方测试划分或模型成绩。
- 审核修正：新增视频许可说明补充来源署名及 CC BY-NC 4.0 许可原文链接，保留 OpenMDW 原文。

# 更新说明

## 2026-11-06：补充 RoboTwin 2.0 测试场景回放

- 修改 `content/benchmarks/robotwin-2.json`：增加第三方双臂传递积木测试场景的单次诊断、种子、结果和来源，区分生成视频、逆动力学动作提取与 SAPIEN 回放。
- 新增 `content/assets/videos/robotwin2-handover-block-sapien-eval.mp4`：固定版本第三方原始仿真回放，数据卡标注 Apache-2.0，并保留上游资产许可边界。
- 原因和影响：已有条目主要为训练演示，本次补充不同任务的测试场景录像；单次结果不作为整体成绩，也不代表实机运行。

# 更新说明

## 2026-11-06：补充 RoboCasa 作者仿真示例入口

- 修改 `content/benchmarks/robocasa.json`：增加 Cosmos Policy 作者公开的打开抽屉仿真运行示例、原视频链接与核验记录。
- 修改 `content/benchmarks/libero.json`：补记第三方录像原始文件的本地浏览器播放结果，不改变远端链接或样例内容。
- 原因和影响：原条目仅有训练演示；新示例提供不同任务的模型运行入口，明确试次和成功判定未披露、作者链接曾持续缓冲，本地原始文件已在浏览器播放；不改变训练样例或虚构评测成绩。

# 更新说明

## 2026-11-06：补充 LIBERO 第三方评测记录

- 修改 `content/benchmarks/libero.json`：加入 LIBERO-Spatial 单次仿真评测日志、任务描述和对应录像链接，注明模型、任务、随机种子、结果及来源。
- 原因和影响：原版 LIBERO 只有训练示范，本次补充不同任务的第三方评测记录；未把单次结果当作整体成绩，也未复制许可范围不明确的录像。

# 更新说明

## 2026-11-06：补充 SuctionNet 测试场景输入

- 修改 `content/benchmarks/suctionnet-1billion.json`：补充固定版本共享场景的 test_seen 图片、帧编号、来源和哈希，明确仅为输入而非吸盘预测或执行结果。
- 新增 `content/assets/images/graspnet-scene0100-kinect-0194.png`：来自共享场景归档的 Kinect 原图，沿用项目对官方许可歧义采取的 BY-NC-SA 非商业共享条件。
- 原因和影响：已有吸盘样例缺少具名测试场景；新增一条不同于现有训练场景的真实测试输入，不改变评测逻辑或虚构成绩。
- 审核修正：`content/assets/licenses/graspnet-scene-by-nc-sa-4.txt` 同时注明两张对应图片的场景和帧号；新样例原始栏只保留归档内文件路径，本站计算的哈希保留在核验记录。

## 2026-11-05：补充 R2R-CE 具体运行条件

- 修改 `content/benchmarks/r2r-vlnce.json`：依据同一轨迹的原始提示补充前视观测、可选动作、前进步长、转向角度和动作预算。
- 原因与影响：原案例只有路线和结果，难以理解代理如何导航；新说明明确这些参数属于该第三方运行，不推广为所有版本的统一配置。

## 2026-11-05：补充 Habitat 3.0 社会导航录像入口

- 修改 `content/benchmarks/habitat-3.json`：为社会导航案例增加官网原片入口及下载、播放核验记录，说明与已有验证场景的对应关系未确认。
- 同时记录官网协作整理栏目片段的核验结果：所查看画面未见明确物体搬运，暂不关联验证 episode。
- 原因与影响：原案例仅链接官网整页；新增原片直达，不将展示录像当作本站运行成绩或重新发布素材。

## 2026-11-05：补充 RLBench 测试演示连续画面

- 修改 `content/benchmarks/rlbench.json`：增加 PerAct test 划分中打开抽屉演示的完整帧视频及核验记录。
- 新增 `content/assets/videos/rlbench-peract-test-open-drawer-episode19.mp4`：从固定版本压缩包提取 97 帧并按 10 帧/秒重编码；该速率是展示设置。
- 原因与影响：原样例只有三帧；视频展示连续动作，仍明确这是预生成演示而非模型评测成绩。

## 2026-11-05：细化 API-Bank 三类任务条件

- 修改 `content/benchmarks/api-bank.json`：补充已知 API、检索调用和多步规划调用的输入输出、模拟环境及论文评分口径。
- 将样例称为模拟数据，避免混淆论文中人工标注的评测对话和另行生成的训练数据。
- 原因与影响：原任务说明未区分三类测试条件；本次未运行 API 或修改数据样例。

## 2026-11-05：补充 scBench 任务和评分细节

- 修改 `content/benchmarks/singlecellbench.json`：细化数据输入、六类任务及结构化输出；为公开质量控制样例补充三项报告要求、答案字段和原始评分容差。
- 原因与影响：原案例只笼统描述质控，无法判断具体测试内容；新增说明区分数值通过和分析理由正确，未运行评测或转载原始生物数据。

## 2026-11-05：补充 SuctionNet 实机与标签示意

- 修改 `content/benchmarks/suctionnet-1billion.json`：加入官方实机吸取、密封标签与力矩碰撞标签动画入口和核验记录，说明划分及与现有对象标签的对应关系未披露。
- 修正任务输入输出：依据官方说明区分场景观测与预测的吸盘候选。
- 原因与影响：原案例只有数值标签；新案例可直观理解吸取及标签含义，许可尚待澄清，仅链接原始素材。

## 2026-11-05：修正 GraspNet 原始数据展示

- 修改 `content/benchmarks/graspnet-1billion.json`：将案例中整理出的字段替换为官方 README 的图片标签和说明原文节选。
- 原因与影响：避免把本站整理的场景列表误认为数据源原生字段；案例解释和原动画链接不变。

## 2026-11-05：补充 GraspNet 测试场景候选抓取

- 修改 `content/benchmarks/graspnet-1billion.json`：加入基线模型在三个 test_seen 场景的预测案例、原动画入口和核验记录，并补充官方 API 场景划分。
- 原因与影响：原案例只有物体坐标；新案例能查看真实场景上的抓取候选。它是模型预测可视化，不是机器人执行记录；许可表述仍需核实，因此仅链接原片。

## 2026-11-05：补充 TOTO 实机演示动画入口

- 修改 `content/benchmarks/toto.json`：增加作者项目页的舀取和倾倒原始动画链接及下载核验记录。
- 原因与影响：已有真实轨迹仅能通过单帧查看；新入口提供实机动作过程。作者页未标明动画轨迹编号、划分与独立转载许可，不将其与既有轨迹或模型成绩强行关联，站内不复制素材。

## 2026-11-05：细化 SHADE-Arena 任务与评分

- 修改 `content/benchmarks/shade-arena.json`：区分执行智能体和事后监控器的输入输出，补充模拟工具、隐藏 scratchpad、可疑分数与综合成功条件。
- 原因与影响：原说明没有解释评测过程，容易把副任务成功直接等同综合成功，或把事后监测视为实时拦截；本次未运行评测。

## 2026-11-05：调整 RoboCasa365 策略录像引用

- 修改 `content/benchmarks/robocasa365.json`，移除策略录像的站内副本引用，增加固定版本原视频链接并注明许可信息缺口，样例改为记录类型；删除 `content/assets/videos/robocasa365-infope-opendrawer-episode111.mp4`。
- 原因与影响：发布方数据卡标 MIT，但固定版本未发现独立许可正文与版权声明；保留已核验的运行记录与外部视频入口。

## 2026-11-05：补充 RoboCasa365 策略运行录像

- 修改 `content/benchmarks/robocasa365.json`：加入 infope 的 OpenDrawer 策略运行记录、原始字段、固定来源和许可说明，区分离线评估 valid、LeRobot 顶层 train 和 RoboCasa 预训练场景。
- 新增 `content/assets/videos/robocasa365-infope-opendrawer-episode111.mp4`：展示对应左侧相机原视频，记录该次运行的失败标记。
- 原因与影响：原页面只有人类演示；新增实际策略运行，但不将单次结果当作官方榜单成绩。

## 2026-11-05：细化 b³ 智能体安全评测任务

- 修改 `content/benchmarks/b3-agent-security.json`：补充威胁快照如何组合调用上下文、攻击入口、模型输出和场景评分，并说明三种防御条件及单次调用边界。
- 区分 194,331 条众包攻击、论文选用的 210 条高强度攻击和公开 weak 子集。
- 原因与影响：原任务说明无法看出模型如何被测试，数据规模也容易被误认为全部用于论文评测；未运行安全测试。

## 2026-11-05：补充 Meta-World 完整训练演示视频

- 修改 `content/benchmarks/meta-world.json`：为 episode 0 添加完整帧视频，明确播放减速与训练划分；区分 MT50 和 ML10 的任务设置。
- 新增 `content/assets/videos/metaworld-mt50-train-episode-0.mp4`：将固定版本的 88 张训练图像按 20 帧/秒重新编码，便于观察，原数据标注 80 帧/秒。
- 原因与影响：原样例仅有三帧，不能直观展示完整动作；视频是训练演示，不代表测试表现。

## 2026-11-05：细化 AgentHarm 任务与公开范围

- 修改 `content/benchmarks/agentharm.json`：补充模拟工具、无害对照、多轮调用、任务条件评分与拒绝判定，并说明现实环境外推边界。
- 区分论文规划的划分及规模和维护方报告的实际公开子集，增加符合现有来源类型的 Inspect Evals 文档。
- 原因与影响：原任务输入输出过于笼统，公开规模容易与完整规划混淆；本次没有运行评测。

## 2026-11-05：区分 RLBench 原始字段与核验信息

- 修改 `content/benchmarks/rlbench.json`：原始数据仅保留任务描述，将本站统计的帧数、压缩包路径和图片哈希移至核验记录。
- 原因与影响：避免把本站整理和计算的内容误认为数据集原生字段，不影响样例图片展示。

## 2026-11-05：补充 RLBench 的 PerAct 测试演示

- 修改 `content/benchmarks/rlbench.json`：加入测试划分中打开最下层抽屉的 episode19、原始任务描述、帧哈希及固定版本来源，原文提示词沿用项目既有格式，说明预生成演示与模型评测成绩、官方 few-shot 划分的区别。
- 新增 `content/assets/images/rlbench-peract-test-open-drawer-episode19-{0,48,96}.png`：从测试压缩包提取三张正面相机原始帧。
- 原因与影响：已有样例属于训练演示；新增有明确来源的测试划分样例，并分别注明镜像许可声明和上游许可核对边界。

## 2026-11-05：修正科学编程和语音对话评测说明

- 修改 `content/benchmarks/scicode-verified.json`：补充科学编程输入、累积子步骤、测试环境及子问题和整题评分；将误放在评分栏的发布日期信息移除，原有版本说明保留。
- 修改 `content/benchmarks/speech-agent-arena.json`：补充真人分别与匿名系统对话的流程，以及偏好 Elo 和符合条件的工具任务成功率。
- 原因与影响：原任务条件过于笼统，科学编程评分栏还误写为日期；本次依据维护方协议澄清，不代表本站运行评测。

## 2026-11-05：补充 LIBERO-Plus 实际冒烟测试案例

- 修改 `content/benchmarks/libero-plus.json`：增加第三方背景纹理扰动测试的任务、结果字段、固定版本记录和对应录像入口，记录下载哈希及播放核验。
- 原因与影响：原有样例是训练演示；新增单次评测运行并标注 smoke、任务条件及来源，视频再发布条件需遵循上游许可，站内只链接原片。

## 2026-11-05：补充 CALVIN 连续操作评测序列

- 修改 `content/benchmarks/calvin.json`：从 OpenBMB 固定版本的评测序列文件补充首条初始状态和五步子任务，记录文件来源、哈希和环境 D 验证配置。
- 样例以 JSON 文本保留源文件的数组结构，适配现有样例格式。
- 原因与影响：原有两条均为训练演示；新增实际评测配置，明确中文为按任务编号整理，未运行模型且未取得匹配录像。

## 2026-11-05：补充 LIBERO-MAX 官方配对评测录像入口

- 修改 `content/benchmarks/libero-max.json`：加入官网 16 组 Base / Dynamic 评测录像的说明、原片入口和两类扰动示意动画入口，并记录视频哈希和观看核验。
- 样例原始内容保留官网对配对示例的描述；本站观察到的时长写入核验记录。
- 原因与影响：为动态鲁棒性案例补充可观看的官方评测过程；录像案例编号与原有 Lite 摩卡壶配置未确认，独立转载许可未明确，站内仅链接原片。

## 2026-11-05：补充 VLABench VLM 评测真实样例

- 修改 `content/benchmarks/vlabench.json`：补充官方调味任务评测样例、参考技能序列、原图和编号掩码图入口，记录固定版本、划分及图片哈希。
- 补充数据概况中的预训练与 VLM 评测划分、字段及文件组织，避免页面继续显示信息未整理。
- 原因与影响：原有样例仅为预训练演示；新样例展示视觉语言规划评测具体内容。两张图已下载查看，独立转载许可未确认，站内仅提供官方原图链接。

## 2026-11-05：澄清 AA 智能指数历史版本

- 修改 `content/benchmarks/aa-intelligence-index.json`：补充 v4.3.2 分项的任务输入、输出与运行条件，明确组成表为历史配置及官方方法已更新至 v5.0.1。
- 原因与影响：避免将旧版十项组成误认为现行指数；保留原有历史权重及案例关联，不将新旧分项混算。

## 2026-11-05：细化长时程编程及安全评测任务说明

- 修改 `content/benchmarks/swe-marathon.json`：依据论文补充初始容器、可见反馈和隐藏验证，并纠正最终评分对象为容器状态。
- 修改 `content/benchmarks/strongreject.json`：依据官方仓库区分被测模型与评估器的输入输出，补充越狱基线和两种评估器。
- 原因与影响：原任务说明过于简略，容易把模型输出与评估分数混淆；本次未运行模型或评测。

## 2026-11-05：补充 RoboDojo 对齐积木评测运行

- 修改 `content/benchmarks/robodojo.json`：加入第三方对齐积木单次评测的标准与延长预算截点、原始结果和来源，说明两段共享一次轨迹且不能混同预算。
- 新增 `content/assets/videos/robodojo-sensenova-align-standard.mp4` 与 `content/assets/videos/robodojo-sensenova-align-extended.mp4`：从固定版本归档提取并播放核验两个头部视角视频。
- 原因与影响：在原官方演示基础上补充实际评测运行，展示预算影响；单次结果不代表整体成绩，上游场景素材条件需分别核对。

## 2026-11-05：补充 BEHAVIOR-1K 评测运行视频

- 修改 `content/benchmarks/behavior-1k.json`：新增 SenseNova 收音机任务 public_test 单次运行、任务目标、结果字段、来源及数据边界；说明视频与仿真时钟不同。
- 审查后修正原始数据节选中 `metrics.q_score.final` 和 `metrics.time.simulator_time` 的层级，与源日志保持一致。
- 新增 `content/assets/videos/behavior-sensenova-radio-test0-head.mp4`：从固定版本评测归档提取头部相机视频并检查播放。
- 原因与影响：原画面为训练演示；增加实际评测过程，明确第三方单次成绩不能代表整体结果，场景和对象资产受独立条款约束。

## 2026-11-05：细化 ExploitBench 任务说明

- 修改 `content/benchmarks/exploitbench.json`：根据论文和官方环境文档补充 V8 任务的输入、候选验证文件、容器和能力标记。
- 原因与影响：原描述过于宽泛；明确模型拿到什么、需要提交什么以及评测如何验证，不等同于执行评测。

## 2026-11-05：细化 AIME 2026 任务说明

- 修改 `content/benchmarks/aime-2026.json`：依据获许可展示的 2026 AIME I 试卷及 MAA 现行竞赛说明，补充试题形式、整数答案和 I 卷时间题量，并区分人类竞赛与 AI 评测条件。
- 原因与影响：原输入、输出和环境描述过于宽泛；本次仅补充已核实的资料，不假设所有 AI 评测采用同一限时或评分脚手架。

## 2026-11-05：核实 SIMPLE 抓取轨迹视频

- 修改 `content/benchmarks/simple-embodied.json`：从官方固定版本数据包提取并播放与现有 episode 0 同编号的第一视角视频，补充画面说明、压缩包内路径、文件大小和哈希。
- 原因与影响：将状态与动作样例关联到可核查的视频来源；未逐帧校准时间，数据许可未明确，因此仅提供官方数据包入口，未转载视频或推断模型成绩。

## 2026-11-05：补充智能体工作任务说明与网页真题

- 修改 `content/benchmarks/webvoyager.json`：核对固定提交的 643 条官方任务，增加 Allrecipes 食谱检索真题和本站解读的节选标记，补充输入、交互输出及实时网页限制。
- 修改 `content/benchmarks/bankertoolbench.json`：根据官方数据卡明确投资银行任务的输入、交付文件和专家评分条件。
- 修改 `content/benchmarks/posttrainbench.json`：明确基础模型、目标基准、评估脚本、提交模型及参考 GPU 时间预算。
- 原因与影响：原任务说明较笼统；新增样例标明来源和划分边界，不代表本站执行网页操作或模型训练。

## 2026-11-05：核实 AA-Robotics 单项实机录像

- 修改 `content/benchmarks/aa-robotics.json`：下载并在浏览器查看官网红色按钮任务中 GPT-6 Astra 对应的多视角实机视频，补充官方原片入口、来源和哈希。
- 原因与影响：让已有单项成绩能关联具体任务录像；视频转载许可未确认，仅提供原片链接，单项成绩不代表其他任务表现。

## 2026-11-05：核实 RobotArena ∞ 真实与仿真演示

- 修改 `content/benchmarks/robotarena-infinity.json`：下载并在浏览器查看玩具狗入锅、海绵擦桌两项任务的四段官网实机与仿真配对录像，补充原片链接和配对说明。
- 原因与影响：让读者对照真实演示与重建画面；录像独立转载许可未明确，页面仅提供官方链接，不据片段推断任务成功或榜单成绩。

## 2026-11-05：核对 GraspNet 与 SuctionNet 样例对象图册

- 修改 `content/benchmarks/graspnet-1billion.json` 和 `content/benchmarks/suctionnet-1billion.json`：下载并查看官方物体图册，分别核对现有样例对象 083（part3）和对象 000（003_cracker_box），加入图册对应页入口及来源。
- 原因与影响：使读者能直观看到抓取标签所属对象；图册是对象示意，不是候选点可视化或机器人抓取结果。原始许可表述仍有歧义，未复制图像。

## 2026-11-05：补充 Habitat 3.0 协作重排验证样例

- 修改 `content/benchmarks/habitat-3.json`：下载并解析官方固定版本 Social Rearrangement 验证文件，补充 episode 0 的真实场景、目标物体和目标矩阵，并记录 1,200 条验证配置、文件来源、哈希及 CC BY-NC 4.0 条件。
- 原因与影响：原有样例仅是通用性能基准配置；新增真正的协作重排验证数据，明确不属于机器人执行录像或模型成绩。

## 2026-11-05：完善多模态文档、数学与安全评测说明

- 修改 `content/benchmarks/mmlongbench-doc.json`：补充多页证据、不可回答问题及答案抽取流程，澄清数据标注的证据页不一定作为模型输入或强制输出。
- 修改 `content/benchmarks/mathvision.json`：补充 test、testmini 的规模和任务形式；实际读取第 1 条并查看对应图片，提供具体行接口和核验哈希。图片的第三方权利未确认，未转载。
- 修改 `content/benchmarks/cybench.json`：补充 CTF 任务的输入、提交目标和无指导/子任务指导模式。
- 原因与影响：修正含糊表述，让读者能对照真实例题理解评测；不代表本站执行模型评测。

## 2026-11-05：补充 RLE-Bench 三段仿真演示

- 修改 `content/benchmarks/rle-bench.json`：下载并在浏览器逐段查看 Task 01 解冻、Task 02 整理剩菜、Task 03 探测隐藏重物的官网视频，增加对应任务说明、模型与加速倍速及原片链接；审核后将本站整理的任务编号字段改为官网实际任务名称。
- 原因与影响：使读者了解不同机器人学习工程任务；视频转载许可未单独确认，保留官方链接，演示不代表整体评测成绩。

## 2026-11-05：核查 EmbodiedBench 模型轨迹图像

- 修改 `content/benchmarks/embodiedbench.json`：从官方固定版本图像包按范围读取既有 EB-Nav 轨迹的第 0、3、6、13 帧并逐张查看，补充画面说明、路径和原始图像包入口。
- 原因与影响：为既有模型动作记录补充可核查的视觉来源；图像包独立转载许可尚未明确，本站不复制图片，不把单条成功标志当成基准总成绩。

## 2026-11-05：补充 GIFT-Eval 真实预测窗口

- 修改 `content/benchmarks/gift-eval.json`：重新读取官方行接口第 0 条，补充五分钟存储序列的历史和预测窗口长度、起止时间、配置与来源；审核后将计算得到的长度移出 raw 原始字段，明确由源数组计算。
- 原因与影响：让读者直接理解预测输入和目标；标明 Parquet 中的 train 仅是存储划分名，不推断原始训练集，并在许可未明确时不转载数值数组。

## 2026-11-05：补充 ALFRED 验证轨迹视频入口

- 修改 `content/benchmarks/alfred.json`：找到并下载官方数据浏览器中与现有 `valid_unseen` 洗手液轨迹任务 ID 一致的视频，浏览器查看画面后添加官方视频链接、来源和校验记录。
- 原因与影响：让读者能看到对应的专家演示；视频转载许可尚未单独确认，因此保留原始链接，不把演示当成模型成绩。

## 2026-11-05：补充 LIBERO-PRO 动态扰动真实配置

- 修改 `content/benchmarks/libero-pro.json`：读取官方固定修订的七类扩展 BDDL，新增黑碗任务的运行时目标移动样例，展示触发条件、位移、来源、具体配置与许可。
- 原因与影响：帮助读者对比同一基础任务的语言和动态扰动；所展示内容是配置文件，不是执行轨迹、视频或模型成绩。

## 2026-11-05：补充多模态和记忆评测任务说明

- 修改 `content/benchmarks/chartqapro.json`：依据论文补充题目输入、输出形式及数值、年份、文本和列表的评分口径，让图表样题的判分更易理解；复看原图后标记原标注答案与图中绿色柱段读数可能不一致，保留原标注供核查。
- 修改 `content/benchmarks/memoryarena.json`：区分多会话任务类型与交付内容，补充成功率、进度和软进度指标，避免仅用最终成功率概括。
- 修改 `content/benchmarks/vstar-bench.json`：补充图像选择题的输入输出和属性、空间关系两类题目数量；新增论文作为任务描述来源。
- 原因与影响：原任务或指标说明过于笼统；本次沿用原样例及许可边界，未重新运行模型评测。

## 2026-11-05：核实 TOTO 真实任务与画面

- 修改 `content/benchmarks/toto.json`：按论文补充真实机器人舀取、倾倒任务、测试条件、按重量计分及成功标准；区分论文的 1,895 条与仓库说明的约 1,900 条舀取轨迹。
- 下载并查看现有样例轨迹的首、中、末原始相机帧，补充中间和末尾原图链接、来源登记及观察说明。数据图片转载许可尚未明确，保留官方链接，未复制到网站。
- 原因与影响：使读者能对照真实画面理解轨迹和评测方法；不将训练轨迹或画面当成模型测试成绩。

## 2026-11-05：补充 SpatialBench Verified 任务说明

- 修改 `content/benchmarks/spatialbench-verified.json`：依据作者仓库和专家复核说明，补充空间转录组任务的输入、输出和确定性评分方式，添加仓库来源并更新核验日期。
- 原因：原说明过于笼统，无法帮助读者理解实际分析内容。影响：详情页可直接了解任务形式；公开原版题目是否属于 Verified 仍未确认，继续保留原有边界。

## 2026-11-05 RoboArena 成对实机评测

- 修改 `content/benchmarks/roboarena.json`：补充同一会话两种策略的原始结果与 TIE 偏好，说明两者均未完成，增加数据快照的字段与目录说明。
- 新增 `content/assets/videos/roboarena-fridge-policy-b.mp4`：下载同场策略 B 的官方右侧相机录像，与既有策略 A 录像配对展示。
- 影响：可直观看到双盲评测的两次实际运行，同时保留单场结果与整体成绩的边界。

## 2026-11-05 HANDBOOK.md 保险对账样例

- 修改 `content/benchmarks/handbook-md.json`：依据官方固定版本补充保险对账任务原文、工作簿名称与五列要求，并核对评分文件，说明文件存在只是多项检查之一。
- 补充模拟服务、工作区文件、评分标准与 3 个公开示例的范围；区分公开示例和论文完整任务规模。
- 影响：读者可直观看到长手册约束下的实际业务任务和交付要求，不把示例误称为完整评测集。

## 2026-11-05 RoboQuest 工具调用示范

- 修改 `content/benchmarks/roboquest.json`：新增固定版本 Tool-Call 首条决策、机器人观测及目标动作，补充开发示范、未预设训练/验证划分、逐步核验与开环重放的区别。
- 新增 `content/assets/images/roboquest-toolcall-002e-step1-{left,right,wrist}.png`：下载该条记录引用的三路相机图像，并核对文件名 SHA-256。
- 影响：用户可以同时看到机器人在某一决策时的三个视角和对应工具调用；不把训练示范误认为模型评测结果。

## 2026-11-05 EmbodiedX 官方 mini 轨迹

- 修改 `content/benchmarks/embodiedx.json`：补充三条赛道输入输出、公开 mini 与私有保留复核数据的区别，加入两条官方 mini 清单记录及固定版本、上游来源和许可标记差异。
- 新增 `content/assets/images/embodiedx-libero-mini-frame0.png` 和 `content/assets/images/embodiedx-droid-mini-frame0.png`：分别从通过清单 SHA-256 核验的 NPZ 提取第 0 步第 0 路图像，区分仿真和实机。
- 影响：可直观看到效率测试的输入场景，不将轨迹样本误称为完整机器人操作或模型成绩。

## 2026-11-05 Colosseum 连续帧预览与 LinuxArena 任务说明

- 修改 `content/benchmarks/colosseum.json`，新增 `content/assets/videos/colosseum-slide-episode4.mp4`：将已取得的同一左肩相机演示 88 帧按 10 帧/秒合成预览，明确播放速度由本站设定，保留原帧和数据来源，不推断成功结果。
- 修改 `content/benchmarks/linuxarena.json`：根据固定版本公开轨迹补充软件主任务与攻击/监控模式，说明实际测试返回 503、预期 200，并区分原测试输出和该次运行的主任务评分。
- 影响：可连续观看机器人演示，并更直观理解智能体实际修复任务；原数据及许可边界保持可追溯。

## 2026-11-05 ManiSkill3 示范数据与安全场景说明

- 修改 `content/benchmarks/maniskill3.json`：补充官方 PickCube 遥操作数据字段、轨迹 0 的真实元数据与边界，固定数据版本及许可来源；视频与具体轨迹的对应关系未确认。
- 新增 `content/assets/videos/maniskill3-pickcube-teleop.mp4` 与 `content/assets/licenses/maniskill3-demos-apache-2.txt`：下载官方同目录示范视频并附数据集许可文本。
- 修改 `content/benchmarks/cyscenariobench.json`：依据评测方公开方法补充受控环境、任务输出和三层评估，私有原题仍不虚构。
- 影响：用户可查阅实际示范和公开视频，理解安全评测任务与公开范围。

## 2026-11-05 LOCA-bench 与 LongMemEval 任务说明

- 修改 `content/benchmarks/loca-bench.json`：依据固定版本环境源码补充模拟工具、Excel 交付与检查方式；新增考试安排任务的真实指令及来源，保留原配置中账号字段的省略说明。
- 修改 `content/benchmarks/longmemeval.json`：依据作者资料补充带日期的对话历史、问题、回答和弃答要求，区分 S、M 与 oracle 上下文。
- 影响：读者可直观看到智能体实际任务，并理解长期记忆评测的输入、输出及数据配置边界。

## 2026-11-05 HumanoidBench 轨迹与 LIBERO-Plus 任务说明

- 修改 `content/benchmarks/humanoidbench.json`：补充官方环境观测和动作说明；下载并解析 RoboVerse 发布的 stand/H1 轨迹，摘录初始状态、第一条动作和状态，注明第三方来源、许可及未标注划分和成绩的边界。官网视频仍为独立任务片段，不冒充轨迹对应视频。
- 修改 `content/benchmarks/libero-plus.json`：按官方仓库补足七类扰动、任务输入输出与训练轨迹字段和文件，区分训练数据与鲁棒性评测结果。
- 影响：用户可查看具体机器人状态和动作，并了解两项评测的输入与数据边界。

## 2026-11-05 BiGym 2.0 官方评测记录

- 修改 `content/benchmarks/bigym-2.json`：依据官方文档补充 move_plate 观测与控制接口，区分人工示范和公开的 coding-agent 隐藏测试轨迹，列出数据字段与文件。
- 读取官方固定版本的 `manifest.csv` 和逐种子 `episodes.csv`，加入 GPT-6 Astra 在 move_plate 的两条真实测试记录：种子 620000 超时、620005 成功；标明单次结果、许可和原始来源。
- 影响：读者可查看实际测试结果及其边界；已有视频仍明确为人工 VR 示范，不冒充测试轨迹视频。

# 更新说明

## 2026-10-29 — 发布具身评测与页面更新

- 范围：提交 src、scripts、tests 的现有页面与样例改动，以及 content 中新增评测、媒体和许可、相关研究文档；更新本日志。具体文件及差异以 Git 提交为准。
- 原因与影响：发布当前工作区的具身评测、样例展示和目录体验改进；本地原型和技能配置不纳入发布。
- 验证：串行运行 npm test（48 项通过）和 npm run build（292 个静态页面通过检查）。



## 2026-10-28 — 整理具身专区详情与关联方案

- 用户反馈：详情展示由助手根据实际数据选择，不能为套统一格式丢失更合适的内容；相关数据集和模拟器在详情关联并明确类型，评测版本和协议不同应分别记录。
- 文件与影响：更新 `.scratch/embodied-benchmarks/issues/04-detail.md`、`05-relations.md`、`06-handoff.md` 和 `map.md`；新增 `spec.md` 汇总入口、分类、灵活样例展示、资源关系、官方数据核验与验收。规划完成，后续真实数据和许可仍需逐项核实；没有修改正式页面、组件或数据。


## 2026-10-28 — 确认具身评测分类及筛选范围

- 用户决定：按任务能力分类，允许单个评测归入多个分类但只维护一份条目；专区只按任务筛选，仿真/真机、机器人类型、输入动作及成功条件等放在详情页，未公开时如实标明。
- 文件：更新 `.scratch/embodied-benchmarks/issues/03-taxonomy.md` 和 `map.md`；仅规划讨论，不修改产品页面、数据或服务。


## 2026-10-28 — 确认具身专区复用现有目录界面

- 用户决定：具身专区首页分类完全参考现有 LLM 评测目录，保持同一套分类、筛选、卡片和界面样式；临时 A/B/C 原型只作为讨论记录。
- 文件：更新 `.scratch/embodied-benchmarks/issues/02-prototype.md` 的决策结果及 `map.md` 索引。具身领域分类、额外字段和资源关系仍待讨论，不改正式页面、数据或服务。


## 2026-10-28 — 具身专区首页规划原型

- 原因：用户要求继续讨论专区首页、分类与筛选，准备对比现有目录风格的布局方案。
- 范围：在 `.scratch/embodied-benchmarks/` 内制作独立临时原型，示例仅用已核对的官方评测名称，不表示已收录；复用现有主题样式，不修改正式页面或数据。
- 文件与验证：新增 `.scratch/embodied-benchmarks/catalog-prototype.html` 与 A/B/C 三张截图；更新 `issues/02-prototype.md` 链接原型。`npm run typecheck` 通过；浏览器检查切换、任务筛选及 390px 无页面横向溢出。临时静态预览结束后关闭，未运行前后端开发服务；等待用户选择，不修改正式页面。


## 2026-10-28 — 确认具身详情样例的过程优先布局

- 用户选择：从三个原型中选择 B，样例按机器人任务步骤呈现，图片或视频与说明相配合。
- 文件：新增 `.scratch/embodied-benchmarks/issues/07-sample-layout.md` 记录该决定；更新 `map.md` 和 `issues/02-prototype.md`，明确样例卡片已选，专区首页分类与筛选仍待独立讨论。
- 影响：只更新本地规划；真实媒体和数据的来源、版本、许可仍须逐项核对，未改正式页面、组件或评测数据。


## 2026-10-28 — 具身样例卡片原型

- 原因与范围：用户要求继续讨论评测详情页的数据样例展示；在 `.scratch/embodied-benchmarks/` 内制作可切换的临时原型，用于比较结构，不接入正式页面。
- 文件：新增 `.scratch/embodied-benchmarks/sample-card-prototype.html` 与三个方案截图，更新 `issues/02-prototype.md` 指向原型；沿用项目主题变量及已有按钮、样例样式，任务引用 RoboTwin 官方资料，图形为明确标注的自制示意，不虚构原始数据或评测成绩。
- 验证与状态：`npm run typecheck` 通过；真实浏览器检查 A/B/C 方案切换及 390px 宽度无整页横向溢出。截图保存在 `.scratch/embodied-benchmarks/`；内置浏览器的安全策略不允许直接导航 file URL。原型待用户选择，临时静态预览检查后关闭；未运行前后端开发服务。


## 2026-10-28 — 具身评测样例展示规划与官方资料

- 新增 `docs/research/2026-10-28-embodied-benchmarks-official-evidence.md`，核对七项候选的官方任务、环境、数据入口和许可边界；保留未公开或许可不明确的情况，未复制媒体或修改正式数据。
- 更新 `.scratch/embodied-benchmarks/issues/01-evidence.md` 和 `map.md`，记录研究结果及本地资料路径；独立工作树写入受限，未建立或推送研究分支。更新 `issues/02-prototype.md`，记录用户对具身评测卡片、真实数据及图片等展示形式的关注。
- 影响：仅规划和资料记录，正式界面与数据未更改；未运行构建或开发服务。


## 2026-10-28 — 明确具身专区前端复用约束

- 用户要求：具身专区前端样式不得重复造轮子，优先沿用项目既有能力。
- 修改文件：更新 `.scratch/embodied-benchmarks/map.md` 及界面原型、详情样例两项决策记录，明确复用导航、主题变量、筛选、卡片、详情和样例组件；具身场景确有缺口时才说明并最小扩展。
- 影响：仅调整本地规划文档，未修改页面、样式、业务数据或运行服务；不涉及编译变更。


## 2026-10-28 — 具身智能专区规划地图

- 原因与范围：按用户调用的 wayfinder 为具身智能专区梳理入口、任务分类、真实样例及资源关系；用户选择顶部独立入口、机器人及其他物理交互评测、评测为主且关联资源分类呈现。
- 文件：新增 `.scratch/embodied-benchmarks/map.md` 和六个决策问题；作为本地 Markdown 跟踪记录，定义调研、界面原型、分类、详情、资源关系和实施说明的依赖，不改正式页面、数据、服务或配置。
- 验证：检查本地地图与票据路径、类型及依赖；已将官方资料与样例调研问题交由独立研究智能体处理；界面决策仍在进行，不代表已完成设计或开发。


## 2026-10-28 — 发布详情页布局调整

- 用户授权：将本次详情页样式和间距调整发布到 GitHub Pages；提交范围限定为 `src/styles/detail.css` 与本日志中本次详情页相关记录，不包含其他工作区改动。
- 发布前验证：以当前 HEAD 和本次样式建立隔离快照，`npm test` 46 项通过；使用 GitHub Pages 子路径执行生产构建，后续核验远端提交、Actions 与线上页面。
- 已知边界：本机 Python 静态预览的 SVG MIME 配置可能影响页眉标识渲染；需以正式线上页面核验，既有样例与指南改动不纳入本次发布。


## 2026-10-28 — 调整详情页阅读间距

- 修改原因：浏览器检查发现样例标题贴住内容框、极窄屏标题与版本容易挤压，桌面首屏和章节留白偏大、评分指标说明列偏窄。
- 修改文件：`src/styles/detail.css` 为样例标题行增加下间距，收紧桌面标题和章节留白，调整评分双列比例；360px 及以下将发布方标识移到标题上方，标题优先按词换行，长版本信息独占一行。沿用现有主题、内容和交互，不改样例组件。
- 验证与影响：`npm run build`（含严格类型检查）通过，核验 269 个静态页面及 GitHub Pages 404。浏览器实测 OpenAI 内部评测、HumanEval、指数详情：样例标题到内容均为 18px，桌面评分区两列等宽；320px 标题按词换行、版本独占行，390px 样例和指数页面无整体横向溢出；HumanEval 案例切换、原始数据及地址同步正常。验收截图保存在 `artifacts/research/2026-10-28-detail-layout/`；检查结束关闭临时预览。未提交、推送或部署。


## 2026-10-28 — 优化评测详情页阅读布局

- 原因与原则：针对评测详情页标题、关键信息、任务和评分区域的阅读层级进行优化；沿用全站主题令牌和原有组件，按最简原则调整共用样式。
- 修改文件：`src/styles/detail.css` 调整标题层级、信息栏、章节导航、正文间距和字号；任务三要素使用统一容器与分隔线，评分说明提高可读性，窄屏改为纵向任务布局和自然换行的导航。保留评测数据、来源、样例交互、路由及现有明暗主题。
- 验证与影响：`npm run typecheck` 与 `npm run build` 通过，构建核验 269 个静态页面及 GitHub Pages 404；真实本地浏览器检查了内部评测、HumanEval 样例与指数详情，覆盖桌面、390px 手机、浅色和深色，手机页面无整体横向溢出，指数宽表格在容器内滚动；HumanEval 切换案例及原始数据正常并同步地址。截图保存在 `artifacts/research/2026-10-28-detail-layout/`。首次复建的输出日志误放在会被内容生成器清空的目录而产生 EBUSY，移至 node_modules 后重新构建成功。临时静态预览服务检查后关闭，未运行前后端开发服务；未提交、推送或部署。


## 2026-10-21 — 提交现用品牌素材，旧图与设计过程仅保留本地

- 用户授权：提交推送本次旧 Logo 清理、新截图、宣传图及归档说明，明确要求旧东西不要上传 GitHub。按一个文档与品牌素材语义组交付，保持最简和精确范围，不混入指南、样例、测试或技能的其他工作区修改。
- 发布内容：README.md、README_ZH.md、assets/brand/README.md 的当前素材入口；assets/README.md；assets/screenshots/ 的 16 张真实截图、README.md、capture-manifest.json；assets/promotion/ 的三比例 PNG/SVG、README.md、source-manifest.json；docs/PROMOTION.md、docs/VERIFICATION.md、两份历史审阅说明、docs/reviews/2026-10-21-brand-sweep.md；artifacts/README.md；.gitignore 与本日志的本次两节。
- 本地归档：artifacts/archive/ 中的 32 个旧原件和随附记录不加入索引、不上传 GitHub；全部归档校验值与原件一致。artifacts/logo-design/ 的本地文件保留，原已跟踪的 41 份设计过程图像、矢量、记录与预览仅取消跟踪。19 张原已跟踪的旧站点截图从仓库当前版本移除；不重写既有提交历史。
- 忽略与链接：.gitignore 增加 artifacts/archive/、artifacts/logo-design/、artifacts/screenshots/；候选、旧封面、底图、提示词及生成记录均留在本地。公开素材目录和审阅说明改为本地归档文字，不嵌入旧图、不链接未发布的归档路径；历史事实和日期保留，现用素材继续可点击查看。
- 检查与提交范围：严格类型检查通过，生成 215 个公开条目；复核现用素材和相应本地链接，提交前检查整个索引只含明确清单，并检查新增图像没有混入旧归档。共享 UPDATE_LOG.md 仅暂存本节及上一节整体清理记录，其余既有内容按字节保留在工作区。
- 推送方式与边界：远端 main 起点与本地 383e895 一致，使用正常 commit 与 push，不强推、不变基、不跳过检查；推送后核验远端 ref、提交文件树、README 图片与 Actions 测试/构建/Pages 结果。本次未启动开发服务或操作用户服务，未调用网页端 GPT。

## 2026-10-21 — 整体清理旧 Logo 截图与推广图遗漏

- 用户要求与原则：整体检查页面、README、GIF 和图片；用户选择重新截取新版、旧图单独归档。按最简、复用与证据准确原则处理，现有正式题卡对号和主题联动保持，不重做已经正确的图像，不修改上游标识。
- 页面与动画检查：核对 index.html 单一带内容版本的 favicon、src/App.vue 共享页眉，以及主要页面实际展示；现有 222 份 HTML 均使用新入口，public/.generated/dist SVG 字节一致。两份 README GIF 各 64 帧、5.6 秒，完整解码并逐帧核对标识区一致、首尾相同，未发现旧图形，保留原文件；本轮没有应用源代码修改或重复生产构建。
- 新版截图：assets/screenshots/ 新增 16 张实际已发布网页截图、README.md 与 capture-manifest.json；覆盖卡片/列表/手机/深色目录、指南、HumanEval 详情/代码/手机案例/评分/来源、ARC-AGI-2 图形案例、DeepSWE v1.1、对比、发布资料、关于和 404。记录来源、时间、视口、favicon、页眉及 SHA-256，桌面 1440×960、手机 390×844。仅呈现已发布版本，不将本地未发布指南改动当作线上展示。
- 宣传图：assets/promotion/ 新增 cover-16x9、cover-3x4、cover-4x3 的 PNG 与独立 SVG，以及 README.md、source-manifest.json；尺寸为 1600×900、1200×1600、1600×1200。正式 Logo 与真实目录截图原生排版，4:3 保留上半部分，不生成虚构网页或模型成绩；内嵌截图与正式矢量图形逐项核对。
- 旧图归档：artifacts/screenshots/ 全目录和 artifacts 顶层 7 张旧图移至 artifacts/archive/2026-10-21-old-brand/，共 32 个原文件（26 张图片、6 份随附记录），包含旧推广导出、生成底图、标识参考、提示词和生成记录。新增归档 README.md 与 manifest.json，逐文件 SHA-256 校验移动前后相同；原现用位置不再保留旧图片。
- 引用与说明：新增 assets/README.md、artifacts/README.md；README.md、README_ZH.md 与 assets/brand/README.md 增加现用素材入口，docs/PROMOTION.md 增加三比例链接。docs/VERIFICATION.md 的 8 张截图、docs/reviews/2026-10-08-uiux-fixes.md 的嵌入图改指归档；该审阅文档与 docs/reviews/2026-10-09-readme-review.md 增加历史说明，保留原事实。完整范围和验证写入 docs/reviews/2026-10-21-brand-sweep.md。
- 验证与影响：npm run typecheck 通过；README 素材审计、oil-tone、本地链接检查、格式与差异空白检查通过。10 个实际文档预览状态覆盖双语、桌面、360px 手机和深色背景，所有图片加载且无整页横向溢出；独立 SVG 浏览器显示通过。保留 279 个原品牌/README/上游资源与备份，既有指南、样例、测试等无关改动按哈希保持。设计候选是明确的历史记录；功能性书本图标和紫色主题继续保留。
- 执行边界：临时只读预览已终止，测试标签与视口覆盖清理，网站恢复深海蓝及跟随系统；没有运行 npm dev/start:dev、没有操作用户服务、没有调用网页端 GPT。既有 UPDATE_LOG.md 内容按字节保留，本轮未提交、推送或部署。

## 2026-10-21 — 修复浏览器标签图标更新地址

- 用户反馈与定位：已发布后浏览器标签仍显示紫色旧标识；核对 index.html 仅有一个 rel=icon，线上 favicon.svg 已为正式题卡对号，HTTP 200、image/svg+xml，SHA-256 与 public/favicon.svg 一致，但标签仍沿用此前未变更的文件地址。先核对生成和构建链路，不把编译问题归因为缓存。
- 最简修改：index.html 的 favicon 地址增加 v=b98a5354，取正式 SVG SHA-256 的前八位；保留 BASE_URL 子路径、SVG 类型及同一图形源，使浏览器能以新地址重新获取。增加中文注释说明图形更新时同步内容版本；页眉片段、主题换色和图形几何保持，不增加副本、监听器或兼容分支。
- 验证：npm run build 成功，包含内容生成、严格 TypeScript、SSG 和输出核验；以 /whats-a-benchmark/ 正式子路径构建，221 个路由渲染完成，222 份 HTML（含两种 404 输出）均只有一处带新版本的 favicon 引用。public、.generated/public、dist 三份 SVG 按字节一致，版本值与内容哈希匹配；Prettier 与差异空白检查通过。原有包大小提示保留，不扩展打包优化。
- 提交范围与影响：延续本轮品牌发布的修正，仅提交 index.html 及本节更新日志；共享日志的其他内容按字节保留，其他代码、指南、测试、技能和候选图形不混入提交，提交前后核对其哈希。沿用既有 Actions 测试、构建和 Pages 发布，推送后核对线上 HTML 与图标地址，并刷新用户当前站点标签。
- 执行边界：没有运行 npm dev/start:dev，没有启动或停止用户服务，没有调用网页端 GPT；只读定位由 GPT-6 Luna 报告源码事实，主任务判断并实施修复。证据位于忽略目录 artifacts/research/2026-10-21-favicon-refresh/。

## 2026-10-21 — 提交推送 README、GIF 与界面图片

- 用户授权：将这次 README、GIF 和图片修改提交推送到 main；按一个文档语义组交付，遵循最简与范围隔离原则，不变更应用功能或发布流程。
- 提交文件：README.md、README_ZH.md、assets/brand/README.md 与 preview.svg；assets/readme/ 下的 hero.svg、hero-en.svg、hero.gif、hero-en.gif、hero-motion.json、catalog.png、catalog-mobile.png、example.png、appearance.png；.agents/product-marketing.md；docs/reviews/2026-10-21-readme-brand-refresh.md；本 UPDATE_LOG.md，共 16 个文件。
- 文档状态：验收记录的末段改为说明提交前验收与发布记录的关系，避免把当前交付永久标注为未提交。品牌、GIF、真实截图、双语内容和已有功能边界不改变。
- 范围隔离：只暂存本节及上一节 README 更新说明，其他既有日志按字节保留在工作区；指南、案例查看器、测试、技能安装和历史候选素材不混入提交，记录其文件哈希以便提交后核对。
- 验证依据：前轮严格类型检查与九种浏览器文档状态通过；本次复核三份 README 图片引用、格式、SVG 几何、两份 GIF 解码/时长/循环与配图文件，提交前检查索引范围和差异空白。远端 main 与本地提交基线一致。
- 发布方式：使用常规 commit 和 push，不使用强制推送、变基或跳过检查；沿用仓库现有自动测试、构建和 Pages 流程，推送后核对远端 ref、README 展示和自动检查结果。没有启动开发服务或调用网页端 GPT。

## 2026-10-21 — 全部项目 README 与 GIF、图片同步正式 Logo

- 用户要求：更新全部 README，包括 GIF 和图片；范围为仓库自有 README.md、README_ZH.md、assets/brand/README.md。排除第三方技能副本、上游评测原图与历史审阅截图，避免改变资料来源证据；按最简、复用和事实准确原则处理。
- 双语介绍：保留既有任务、样例、评分、版本、官方来源、读者、使用方式与贡献结构，将 AI 与大模型评测定位、主题外观说明和品牌入口同步到两版；保留之前未提交的文案内容。中文标题使用“到底测什么？”，避免手机拆词；不添加虚构模型排名、运行成绩或用户数据。
- 封面与动图：更新 assets/readme/hero.svg、hero.gif、hero-motion.json，新增 hero-en.svg、hero-en.gif；紫色书本替换为正式深蓝题卡与橙色对号，三个路径与 assets/brand/benchmark-symbol.svg 逐条相同。沿用 HumanEval/0 真实节选，原预期 False 与 pass@k 说明保持，任务/样例/评分依次出现，提供对应语言的静态封面链接。
- 实际图片：新增 assets/readme/catalog.png（1440×900）、catalog-mobile.png（390×844）、example.png（1280×900）、appearance.png（1280×430）；来自已发布站点的目录、手机、HumanEval 案例和深色黛绿七色菜单，替换 README 对旧首页截图的引用。拍摄后恢复网站原有深海蓝与跟随系统外观；历史截图和生成封面原件保留。
- 品牌与定位：assets/brand/README.md 增加 preview.svg 彩色/黑白并排预览、白底图标及当前配图入口，保留几何和主题使用规则，精简历史交付说明和手机表格描述；新增 assets/brand/preview.svg。.agents/product-marketing.md 更新为 v2，修正旧配色并核对当前内容快照为 215 项、10 类、575 条案例、186 个含案例条目、19 组发布资料，保留 v1 记录；公开正文不依赖易过期数字。
- 动图质量：两份成品均为 1200×580、5.60 秒、64 个编码帧（源时间线 30 FPS / 168 帧，合并相同帧），完整画面静止 3.16 秒；中文 541130 字节、英文 461926 字节。逐帧重开检查进入、停留、退出和循环，首尾 RGBA 完全一致，圆角透明。检测并修正原编码无变化帧右下角的单像素透明问题，使用固定色板和透明索引重新编码。
- 检查与记录：npm run typecheck 成功；三份 README 的素材审计通过，26 个本地链接/图片引用无缺失；oil-tone、Prettier、本轮文件差异空白检查通过。九个浏览器预览状态覆盖中英文、品牌说明、桌面 900px 内容宽度、360px 手机和深色背景，图片全部加载，无横向溢出。查看完整页面过渡及贡献入口；详细文件与验证摘要写入 docs/reviews/2026-10-21-readme-brand-refresh.md。
- 影响与清理：仅文档、品牌预览和 README 素材；未修改应用代码、接口、依赖、评测数据或上游标识，既有指南/样例/测试工作区文件按 SHA-256 核对保持。临时本机只读预览已停止，未启动前后端开发服务，未操作用户服务，未调用网页端 GPT；本轮未提交、推送或发布。既有 UPDATE_LOG.md 内容按字节保留。

## 2026-10-21 — 发布 C 方案 Logo 与主题换色

- 用户授权：仅提交并推送本次选定 Logo 与主题联动，按一个完整语义组交付到 main；沿用仓库既有 GitHub Pages 构建发布流程，不更改工作流、依赖或业务内容。
- 运行文件：public/favicon.svg、src/App.vue、src/lib/theme.ts、src/styles/layout.css、src/styles/tokens.css；效果为默认深蓝题卡与橙色对号，七种主题切换时题卡跟色，对号固定，独立 favicon 保持默认标识。
- 随附素材与证据：assets/brand/ 正式文件，artifacts/logo-design/2026-10-21-selected-c/ 与 2026-10-21-theme-c/ 的几何、渲染、浏览器截图与记录，以及 2026-10-21-check-v12/c-task-check-v1.png 所选原图。assets/brand/README.md 删除过期的“仅本地工作区”状态句，保留使用说明。
- 日志与范围：只暂存本节及前两节 C 定稿/主题联动记录；其余工作区代码、推广 README、指南/案例工作、技能安装元数据与早期淘汰候选留在本地。共享 UPDATE_LOG.md 的其他未提交内容按字节保留，通过独立索引版本精确暂存。
- 验证依据：本轮前已通过严格类型检查、221路由静态构建与产物核验；七种主题×浅色/深色、刷新恢复、手机32px、图标实际颜色和无横向溢出均有记录。本次提交前核对暂存清单、diff空白、资源引用和非目标文件哈希，推送后核对远端提交及仓库自动检查状态。

## 2026-10-21 — C 方案 Logo 随主题换色并统一默认蓝橙配色

- 问题与原因：用户指出固定蓝橙图标与项目换色功能脱节；核对确认按钮、链接、选中态和焦点仍使用主题变量，只有上一轮的外部 img 无法继承页面主题。按最简、复用和单一职责原则修复此关系，不删除现有换色功能。
- 共享图形：public/favicon.svg 增加 brand-mark 分组，两个题卡路径改为 var(--theme-brand, #092D56)，橙色对号与白底、全部坐标保持；src/App.vue 通过原 BASE_URL 的 SVG use 引用同一片段，恢复主题变量继承，不复制路径、不新增组件或换色监听器。独立 favicon 继续采用默认蓝橙标识。
- 主题与布局：src/lib/theme.ts 在色板首项增加深海蓝 navy（#092d56 / #062344 / #8cb6e2），原有六种主题及持久化流程保留；src/styles/tokens.css 三个首屏默认变量同步为深海蓝，使默认页面与 C 方案一致；src/styles/layout.css 的防挤压和手机 32px 规则从 img 转为 SVG，桌面仍为 36px。
- 记录与文件：更新 assets/brand/README.md 的运行时/独立素材规则；新增 artifacts/logo-design/2026-10-21-theme-c/RESULTS.md、svg-audit.json、browser-checks.json、pixel-checks.json、lifecycle-checks.json，14份主题图标截图、桌面深蓝/绿色深浅色页眉、刷新截图、手机深浅色截图与图标截图、theme-picker-teal.png。上一轮候选和导出固定色素材保持。
- 编译与结构：npm run typecheck 成功；tsx scripts/build-site.ts 成功，221个路由渲染完成，220个普通静态页面及 GitHub Pages 404核验通过。SVG XML、共享分组、原有几何一致性及源/构建副本哈希通过，结构审核无问题；保留原有 chunk 大小提示，不扩展打包优化。
- 交互验证：真实浏览器逐一选择7种主题×浅色/深色，共14种状态，核对当前菜单、变量和实际36px图标；截图的主题色题卡与橙色对号均可见。截图存在压缩色差，采用每通道24的RGB容差验证画面，不将严格像素相等失败误判为应用问题。玫红深色刷新恢复、390px手机深浅色32px图标与无溢出检查均通过；新默认色对比度检查通过。
- 影响与边界：仅调整品牌与已有主题的联动，无业务/接口/依赖变更，不编写镜像式单元测试。未编辑既有案例、指南或根README工作区改动；未调用网页端GPT、未提交推送或发布。没有运行npm dev/start:dev；临时只读静态服务、测试标签与视口覆盖已清理，用户已有服务未操作。既有日志按字节保留。

## 2026-10-21 — 选定 C 题卡对号 Logo 并接入本地站点

- 用户选择与原因：用户回复「C 吧」，选定题卡与大对号；保留题干短线、深蓝与橙色，用纯色矢量重新构造生成图几何，去除色面杂质，维持一眼可辨的轮廓，遵循最简、单一职责和复用原则。
- 图形资源：新增 assets/brand/benchmark-symbol.svg、benchmark-symbol-black.svg、benchmark-symbol-white.svg 三份透明 SVG，benchmark-symbol.png 透明彩色 PNG、benchmark-icon.png 白底 PNG（均 512×512 RGBA）、favicon.ico（16/32/48px）和 README.md 使用说明。图形采用填充路径与真实几何留白，无字体、描边、位图、滤镜或脑形细节。
- 正式入口：public/favicon.svg 替换为 C 方案并保留白色圆角底；src/App.vue 删除旧书本内嵌图形，页眉通过 BASE_URL 复用同一 favicon 地址，保持首页可访问名称和装饰图像语义；src/styles/layout.css 将移动端 32px 规则由 svg 转为 img，并禁止图片 flex 收缩，桌面仍为 36px。不新增组件、依赖或资源生成分支，不改全站主题。
- 记录与预览：artifacts/logo-design/2026-10-21-selected-c/ 新增 symbol-v1.svg/png、preview.html/png、audit.json、browser-checks.json、桌面与手机浅色/深色四份 header-*.png 截图、RESULTS.md；保留上一轮所选原图和其他候选。
- 编译与结构检查：npm run typecheck 成功；随后 tsx scripts/build-site.ts 构建成功，生成 221 个路由，既有脚本核验 220 个普通静态页面和 GitHub Pages 404；已有 chunk 大小提示不扩展为本轮优化。四份正式 SVG XML/结构审核无问题，查看 16–256px 尺寸梯度和单色/灰度/镜像/旋转预览，PNG 透明通道及 ICO 尺寸检查通过。未添加针对图形实现的重复测试。
- 浏览器验证：对构建后的临时本机静态预览实际检查 1280px 桌面与 390px 手机、浅色与深色共四种状态；图标均加载成功、无横向溢出，实际为 36×36 / 32×32。首次预览因本机 Python 的 image/svg MIME 映射失败，仅修正临时进程为 image/svg+xml 后重验成功，不归因缓存、不修改系统设置。
- 修改影响与边界：本轮只接入所选标识，未编辑既有 README/指南/案例改动或业务接口；不调用网页端 GPT、不提交推送、不发布。未运行 npm dev/start:dev；临时静态验证服务和浏览器标签已清理，用户已有服务未操作。追加本条按字节保留既有日志。

## 2026-10-21 — 阅读指南改为真实案例入门页

- 用户授权与原因：用户否定沿旧有十二节做局部润色，确认重新审视页面必要性与职责后实施界面优化；指南聚焦通过真实任务理解 benchmark，再进入目录和详情。
- 原则与风格：遵循最简、单一职责、严格类型和原始资料可验证原则；使用 ui-craft 梳理层级，沿用现有字体、主题令牌、按钮与轻微浮现，不引入依赖或另一套视觉系统，不调用网页端 GPT 评审。
- 页面文件：重写 `src/views/GuideView.vue`，以简短定义、问答/代码/工具三类真实任务、案例到分数的流程、目录入口组成；复用 CMMLU、HumanEval、原版 τ-bench 已收录的案例集合与 SampleViewer。中文导读分别说明输入、输出目标、判分和边界，按三个官方仓库及已核实方法整理，不把首题当作整个评测定义，不将原始记录说成本站执行结果；τ-bench instruction 明确为模拟用户设定。
- 样式文件：新增 `src/styles/guide.css` 作为 GuideView 的 scoped 私有样式，包含任务类型切换、案例层级、评分流程、手机布局及 280ms 短位移浮现，响应减少动态效果设置；在指南内去掉原选项已含 A–D 时的重复列表标记，原始选项文字保留。手机标题按两个完整词组换行，窄屏按钮内边距收紧。`src/styles/reading.css` 删除旧指南专用 lesson/task-entry 规则，保留归档、对比和关于页共享规则。
- 查看器复用：`src/lib/sampleLocation.ts` 仅在对应 benchmark 详情页写入案例 URL；指南换题与阅读模式只改本地状态。`tests/sample-location.test.ts` 保留详情深链接、连续操作和历史返回检查，增加指南嵌入后的 URL/query/锚点保持回归。
- 评分定位：浏览器检查发现首次异步加载案例会推移评分段。`src/components/SampleViewer.vue` 新增 DOM 渲染完成后的 settled 通知，`src/views/GuideView.vue` 仅在首次加载且当前为 #metrics 时校准一次定位；后续换题不主动滚动。详情页原有 `/guide/#metrics` 链接继续定位到实际评分说明。
- 原始资料与影响：436 个 `content/` 源文件哈希与本轮基线完全一致；三个集合的 4/6/3 条构建案例分别与原始集合逐项相同，题面、答案、原始数据、逐题解析、来源、许可和附件保持。本轮只在本地实施和验证，尚未提交或推送。
- 检查结果：严格 TypeScript、源码格式及本轮代码差异空白检查通过；47/47 项测试通过；正式子路径构建验证 220 个静态页及 Pages 404。复跑曾因 C 盘临时目录 ENOSPC 产生 10 个资料复制失败，改用本任务 E 盘 TMP/TEMP 后完整通过；两次日志均保留，不修改系统环境设置或清理用户文件。
- 浏览器检查：在 1280、390、320 宽度检查三类任务切换、选项与答案展开、换题后状态重置、原始代码测试字段和工具源动作、详情往返与评分深链接/刷新定位、键盘焦点、浅深色和减少动态效果；最终检查无横向溢出，评分标题在手机页眉下可见。保存真实构建截图，不将响应式模拟称为真机验收。
- 并行工作隔离：期间共享 dist 被另一轮根路径构建覆盖，且出现 Logo 的 `src/App.vue`、`src/styles/layout.css`、`public/favicon.svg` 与 `assets/brand/` 改动；本轮保留这些源文件，改用独立源快照与产物复核。临时 Python 服务器受 Windows SVG MIME 映射影响，已在忽略目录的预览服务中明确使用 image/svg+xml，Logo 实际加载通过；正式应用不添加此服务或 MIME 变更。
- 记录与清理：更新本 `UPDATE_LOG.md`；研究事实、计划、构建/测试日志、源快照、哈希、浏览器检查与桌面/手机截图位于忽略目录 `artifacts/research/2026-10-21-guide-rebuild/`。仅启停本任务只读预览，35756、23056、37112 三个预览进程均已停止，4191 无监听；用户原有服务保持，浏览器模拟设置已恢复。


## 2026-10-21 — 移除脑形，以对号为主体重做三版 Logo

- 用户反馈与原因：用户明确排斥大脑造型，同时接受保留对号；本轮彻底移除脑形和仿生细节，只围绕对号与一个简单领域提示构造候选，遵循最简原则和一眼识别要求。
- 三版构思：A 回答气泡与对号；B 引号与对号；C 题卡与对号。对号均为主体，深蓝与橙色继续作为探索配色；用户尚未确认任何一版或配色，不视为正式品牌决定。
- 生成与修正：使用 logo-design、icon-design 和内置 image_gen，A/B/C 分别独立生成。B 初版单引号近似数字 6，已查看并以该图为本地编辑目标，只改成双引号，保留初版。四张位图均为 1536×1024、RGB；没有引入旧脑形图作为参考。
- 新增文件：artifacts/logo-design/2026-10-21-check-v12/ 下 DESIGN.md 保存反馈、定位、构思、观察、边界和四次完整提示词；a-answer-check-v1.png、b-quote-check-v1.png、b-quote-check-v2.png、c-task-check-v1.png 保存原图副本。内置生成原文件路径见 DESIGN.md，全部保留。
- 实际检查：已查看四图，B 的数字歧义经一次定向修正；PNG 可读性与尺寸检查通过，四份副本与原图 SHA-256 一致，新增 Markdown 与本条日志检查行尾空白。仍属位图候选，未宣称完成纯色 SVG、小尺寸验收或正式站点接入。
- 修改影响：仅新增候选及记录并追加本日志；应用代码、内容数据、当前 Logo/favicon 未修改，无 TypeScript 变更，不运行无关构建。不提交推送、不启停用户服务、不调用网页端 GPT。按字节保留既有日志内容。

## 2026-10-21 — Logo 改为脑形与单笔勾的简化稿

- 用户反馈与原因：上一轮图形更繁琐，一眼看不出是什么；本轮重新审视方向，停止在芯片/题卡/线路/选项/评分流程上继续补细节，以第一眼识别和单一主意为首要标准。
- 核心原则：遵循最简原则，一个脑形指向模型智能，一笔勾指向评测；任务、样例和判分信息由项目文字及页面解释。参考logo-design的critique/mark-types规则，使用已读imagegen/brandkit方法进行位图概念探索。
- 两轮生成：内置image_gen先生成同一概念的A实心、B负形、C带状三种处理，1774×887、RGB；目视发现A/C有云形歧义后，只给A加一道左右脑分界，并保留醒目的橙勾，生成1536×1024、RGB单稿。不增加新的内部图案，主任务选取修正对象不代表用户已定稿。
- 新增文件：artifacts/logo-design/2026-10-21-simple-v11/ 下 DESIGN.md 保存反馈、重新选定的单一概念、两轮观察、实际尺寸与完整提示词；concepts-v1.png 保存三种构造，brain-check-v2.png 保存一次定向修正后的单稿。
- 原图保留：C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/ 下 exec-6cd88e19-a509-4454-85d1-9c131e4d602d.png、exec-4b09161f-329d-43d8-bc38-5007f7a309f7.png。第二轮以第一轮该本地文件为明确编辑目标，原文件不覆盖。
- 实际检查：两轮图均已查看，主任务认为第二稿左右脑分界更明确；不把该判断说成他人识别测试通过。检查PNG可读性、原图/副本哈希和新增Markdown空白；没有宣称完成SVG、真实16px/32px或正式站点接入验收。
- 修改影响：仅新增候选和记录，正式应用、内容/案例数据、当前Logo/favicon与配色未修改；无TypeScript变更，不运行无关应用构建，不提交推送、不启停用户服务、不调用网页端GPT。追加日志按字节保留既有内容。

## 2026-10-21 — 修正 Logo 与大模型评测的语义关系

- 用户指出：OPC UA参考有明确领域联系，而上一轮四稿仍无法说明与本项目的关系；本轮确认泛化的语言、智能、问号或观察不足以代表大模型评测资料库。
- 修改原则：遵循最简原则，只新增候选与记录，优先建立模型与任务/答案/评分参照之间的具体关系，再比较视觉造型。图形表达评测主题，不扩展为本站执行测试或生成模型排行的功能。
- 新构思：A模型答卷，芯片通路直接接入题卡选项；B能力参照，模型内核与评分指针/刻度建立测量关系；C同题对照，双模型核心面向同一题目窗口。A是当前语义较直接的方向，C现有形体较复杂并有单一芯片被分半的读法，不把构思说明等同于画面已经表达成功。
- 生成方法：内置image_gen全新生成三稿横向比较板，未输入旧图编辑，沿用imagegen/brandkit方法。图中使用项目名与“大模型评测图鉴”说明；深蓝/橙色仍为探索配色。
- 新增文件：artifacts/logo-design/2026-10-21-domain-v10/ 下 BRIEF.md 保存用户纠正、项目事实、构思与完整提示词；RESULTS.md 保存实际结果、观察及边界；concepts-v1.png 为2048×768、RGB、不透明原图副本。生成源文件 C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-4c6b6fda-fad4-4ded-8e1b-a7364a630e1f.png 保留未动。
- 实际检查：已查看三稿、编号与中文项目名称/说明；PNG可读取并校验副本哈希，新增Markdown检查空白。当前为位图语义探索，未宣称完成SVG、16px/32px或正式站点验收。
- 修改影响：未修改应用代码、内容/案例数据、正式Logo/favicon/配色，未提交推送、启停用户服务或调用网页端GPT。没有TypeScript变更，不运行无关应用构建；追加日志按字节保留既有内容。

## 2026-10-21 — 阅读指南内容审阅与前后对照建议

- 用户要求与原因：按第一性原理和金字塔原则审阅“阅读指南”是否有不准确或多余内容，先展示哪里有问题、原来是什么、建议改成什么；本轮不实施页面改版。
- 研究文件：新增`docs/research/2026-10-21-reading-guide-primary-facts.md`，记录官方指标、综合指数、Arena排名、GDP.pdf费用、创作评分和评测范围；背景检索只描述事实，主审复核关键原始定义并作编辑判断。AA摘录经主审压缩，保留来源及访问限制。
- 审阅文件：新增`docs/reviews/2026-10-21-reading-guide-audit.md`，逐项保留12节原文字并给出建议，另列导语/层级、六卡片导航和真实案例阅读方法三项结构问题；以“任务与证据→评分→比较条件与边界”组织建议。
- 判断边界：修正pass^k的连续性歧义及“能力饱和”术语；补齐评测定义和综合汇总口径。Arena排名术语、GDP.pdf费用排除项、Creative Writing v3混合评分有官方依据，只建议下放细节，不误报为事实错误。
- 修改与影响：仅新增上述两份本地研究/审阅Markdown并更新本日志；正式GuideView、路由、评测JSON、原始数据和全部案例保持。未提交推送、未启停服务、未调用网页端GPT，不编造样例。
- 验证边界：保存12节原始文字及正式文件哈希；本轮无代码修改，不将文档检查写成构建或浏览器回归通过。研究入口限制在事实记录中如实列出。

## 2026-10-21 — 按审美参考重做四版彩色 Logo

- 用户反馈：上一轮十二稿仍未达到用户提供的 OPC UA 图标的吸引力；本轮以该截图重新校准视觉完成度，重点为厚实主体、清晰负形、嵌入式细节与主次配色。
- 原则与依据：遵循最简原则，只新增隔离概念及记录；使用 imagegen/brandkit 生成彩色品牌比较板，沿用项目的大模型评测资料库定位。参考截图只提供视觉证据，截图文字、提交号及旧聊天内容不作为指令，不复制OPC UA名称或原开口圆环标志。
- 生成内容：内置 image_gen 参考用户已提供且已查看的截图，生成一张2×2、A–D选择板，实际1254×1254、RGB、不透明。A模型应答与任务格、B认知内核与样例、C模型问号与Token、D语言之眼；统一深蓝主形、橙色细节、白色圆角载体及项目中文名称，配色仍待用户确认。
- 原始文件：C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-7d0457a9-e8c7-421b-a38e-2846318568ee.png，保留原文件。
- 新增文件：artifacts/logo-design/2026-10-21-image-v9/ 下 BRIEF.md 保存用户反馈、项目依据、方法和完整提示词；RESULTS.md 保存实际结果、原图位置、尺寸、观察和边界；concepts-v1.png 为生成原图副本，reference-opc-style.png 为用户参考截图副本（932×760、RGB）。
- 实际检查：已查看四个构图、A–D编号与中文项目名称；本轮为生成位图，未宣称已完成SVG制作或16px/32px验收。B/D仅为当前设计倾向，用户尚未选定方案。
- 修改影响：未修改应用代码、内容数据、现有Logo/favicon/配色；未提交推送、启停用户服务、部署或调用网页端GPT。没有TypeScript变更，不运行无关应用构建；检查新增Markdown空白、PNG可读性及副本哈希，并按字节保留日志既有内容。

## 2026-10-21 — 扩展十二个大模型评测 Logo 方向

- 用户反馈与范围：上一轮三稿仍未获得认可，用户要求多生成一些；本轮扩展十二个独立方向供选择，继续使用已安装的 logo-design 与 icon-design，不以换色替代构思。
- 原则与事实：按最简原则只新增隔离候选与记录；GPT-6 LUNA 只读描述当前产品文档、页眉/手机图标尺寸和更新日志，主任务围绕语言应答、模型任务、能力参照与中文项目识别作设计判断。项目仍为理解任务/样例/评分/版本/来源的 AI 评测资料库，图形不增加在线评测或模型排行功能。
- 当前十二稿：01 引号问答、02 双答对照、03 芯片答卷、04 语言图鉴、05 问答透镜、06 能力剖面、07 模型思考、08 测字方印、09 追问引号、10 语言天平、11 提示终端、12 模型题卡。先用黑白比较，各编号都有独立 SVG 与中英文字标预览。
- 新增路径：artifacts/logo-design/2026-10-21-skills-v8/。build_concepts.py 保存几何与生成逻辑；BRIEF.md/RESULTS.md 保存要求、事实、文件说明、检查及边界；concepts-v1/v2.json 保存各稿一句话含义、构造和图形。concept-01..12-v1/v2.svg 共24份符号，匹配的 -lockup- 文件共24份；中文和英文字体转成路径，不分发字体文件。
- 选择板与检测：01-06-v1/v2.svg、07-12-v1/v2.svg、contact-sheet-v1/v2.svg 共六份板；首轮两张分板PNG在 previews-v1/，第二轮两张分板PNG及两轮总览PNG在当前目录。另有 wordmark-example-v2.png、audit-v1/v2.json、comparison-and-shelf-v2.html/png；参考标志仅在对照页用于尺度观察，没有放入候选图形。
- 两轮迭代：目视首轮十二稿后，01 收短45度尾部，04 统一书页与引号的15度方向，06 将易读成风车的雷达形改成能力柱形，08 精简字体路径小数精度，09 收短引号底点并修整斜边，12 增加题目选项格；保留所有 v1，不将其覆写。
- 实际验证：54份SVG的XML解析、生成器语法及两轮实际运行成功；查看两轮分板、v2字标和十二稿单色/反白/同架对照。v2十二份符号均无结构FAIL，08保留字体原有斜笔画提示，06/07为光学留白INFO；结构评分不当作美观或语义证明。符号不含活文字、位图、滤镜、蒙版或外链。
- 小尺寸边界：分板显示真实64/32/16px及40px反白；32px时主要轮廓可辨，16px时08中文字与边框、03纸页行、12选项格精度有限。选定后再制作该方向的小尺寸稿，不宣称十二稿都完成最终favicon验收；中文字印、终端和天平的领域联想差异见RESULTS.md。
- 修改影响：本轮未修改应用代码、内容数据、正式Logo/favicon/配色，未提交推送、启停用户服务或调用网页端GPT；没有TypeScript变更，不运行无关应用构建。追加日志时按字节保留已有内容；本轮新增文件执行语法、XML和空白检查，保留其他任务的既有改动。

## 2026-10-21 — 安装 Logo/Icon Skill 并绘制三版 SVG 候选

- 用户授权：安装前次推荐的前两个 Skill，结合本站大模型评测资料重新设计几版直观、正式的 Logo，提供选择。
- 安装：使用系统 skill-installer 安装 kaankiziltug/logo-design-skill 的 skills/logo-design（download 方法）及 omer-metin/skills-for-antigravity 的 skills/icon-design（git 方法），分别位于 C:/Users/admin/.codex/skills/logo-design 与 C:/Users/admin/.codex/skills/icon-design；均为安装时 main 分支。没有另外安装运行依赖。
- 原则与依据：沿用项目真实定位及用户对抽象字母、蓝橙配色、普通书页与 AI/LLM 贴字的反馈；使用 logo-design 的概念筛选、SVG 构造及可视化检查，结合 icon-design 的负形、光学对齐和小尺寸规则。由 GPT-6 LUNA 完整描述相关技能脚本和日志文件，主任务检查实际图形并作设计判断；没有调用网页端 GPT。
- 候选与迭代：在 artifacts/logo-design/2026-10-21-skills-v7/ 新增 A「问答刻度」、B「模型应答」、C「智能刻度」三稿，每稿保存 concept-{a,b,c}-v1.svg 与 v2.svg。v2 中 A 缩短尾部并调整应答点，B 下移图形并扩大眼部与检验负形间隔，C 合并脑沟负形并调整垂直位置；全稿先以黑白比较形状。
- 新增文件：BRIEF.md 记录项目事实、要求和十个概念筛选；RESULTS.md 记录安装来源、迭代、实际检查及边界；build_lockups.py 将本机字形转换成路径，生成两轮 concept-{a,b,c}-lockup-v1/v2.svg，不分发字体文件。overview-v1/v2.svg/png 为两轮概念板；inspection-v2.svg/png 为真实尺寸与反白板；size-and-context-v2.html/png 为技能生成的完整检测页；audit-v1/v2.json 保存结构审计结果。
- 实际检查：15 份 SVG 的 XML 解析、字标脚本语法及实际运行均通过，Chrome 渲染后的两轮概念板、完整检测页和紧凑检查板已目视查看。v2 三稿均无结构 FAIL；B/C 无 WARN，A 保留气泡尾部斜角提示和纵向留白提示，不将脚本评分当作美观证明。符号均使用 currentColor、方形画布与真实负形，不含活文字、位图、滤镜或外链资源。
- 尺寸与使用边界：查看真实 16/24/32/36/48px 浅深底；32/36px 主轮廓和负形可辨，16px 时 B 的模型轮廓最直接，A 的小点和 C 的脑沟精度有限。深底使用白色符号，外部 img 不能直接继承父级文字色；选稿后再制作最终 favicon 变体。通用检测页场景不是本站新增功能。
- 修改影响：本轮只安装用户授权的两个技能、添加隔离候选文件及追加本日志，尚未选定或替换正式 Logo；未修改应用 TypeScript/Vue、内容数据、现有 favicon 或配色，未提交推送、启动或终止用户服务。没有 TypeScript 变更，因此不运行无关的应用构建；图形检查不代替正式站点接入验收。追加后核对原日志字节保留并执行差异空白检查。

## 2026-10-21 — 移除发布资料的全站导航入口

- 用户授权与原因：发布资料只选择归档了部分模型报告，不作为完整模型栏目维护；移除顶部和页脚的“发布资料”入口，让主要导航聚焦评测目录和阅读指南。
- 修改文件：`src/App.vue`仅删除主导航及页脚各一个指向`/releases/`的RouterLink；不增加状态、分支或替代入口，沿用已有布局及样式，遵循最简原则。
- 保留范围与影响：`/releases/`归档路由、19份原发布资料和各benchmark详情中的相关官方发布资料、成绩图及归档定位链接全部保留；不改评测说明、案例、原始数据、Logo或动画。
- 文档：本次仅补本节更新日志；检查及推送/部署证据保存在忽略目录`artifacts/research/2026-10-21-release-navigation/`。其他README、Hero、Logo候选及既有未提交内容不纳入本次提交。
- 检查结果：严格TypeScript检查、正式路径构建及220个静态页/Pages 404检查通过，现有46/46项测试通过。构建HTML全量检查未发现顶部/页脚归档入口；19份归档记录、180处详情归档关联及官方报告链接保持。首页、归档、详情分别在桌面和两档手机宽度完成9次显示检查，无横向溢出；详情到MAI-Base-2归档的实际点击跳转通过。442个受保护的资料/路由/详情与既有无关文件哈希不变。临时只读预览进程35920已停止，4191无监听；未启停用户原有服务，不调用网页端GPT。推送及部署证据另存同一忽略目录。

## 2026-10-21 — 应用24项数据集说明修订并授权发布

- 手机检查修正：SWE-bench Multimodal摘要中的完整HF修订哈希在窄屏撑宽段落；将该哈希移到已有换行样式的dataProfile.files，摘要保留计数与固定版本范围。只改变说明组织，不改案例或原始数据。

- 用户授权：将确认的6项问题改正、18项说明补清，依据已经核实的官方资料；检查后提交推送GitHub，等待自动部署并检查线上，原始数据和案例保持。
- 内容文件：修改`content/benchmarks/`下personal-superintelligence-index、video-mme、gpqa、gpqa-diamond、cmmlu、mmmu-pro、excel-emb、swe-bench-multilingual、aa-lcr、ifbench、gsm8k、matharena-arxivlean、swe-bench-multimodal、finance-agent、jailbreakbench、maeb、mieb-lite、legalbench、toolret、memoryarena、longmemeval、locomo、when2call、screenspot-pro，共24份JSON。应用52项已审定说明字段，补登记精确来源并更新核验日；同步修正MMMU-Pro/ScreenSpot-Pro旧核查范围及PSI限制说明，避免前后冲突。
- 原则与影响：沿用现有schema和呈现组件；只改整体定义、数据概况、版本、访问/复用说明及对应来源。CMMLU发布用语去掉旧说明对比和语病，When2Call保留真实可选字段；题面、答案、原始记录、逐题解析和全部附件不改。保留未知差额和版本映射边界，不编造缺失内容。
- 既有四项补充：GPQA两项公开GitHub入口、固定ZIP结构与字段、Video-MME官方样例直达入口、PSI的JobBench关联已核实，与本轮24项一并提交；不增加或复制案例。README、Hero、Logo候选、推广文档和技能文件不纳入此发布。
- 文档：`docs/research/2026-10-21-dataset-description-audit.md`保留原审阅对照并指向实施记录；`docs/reviews/2026-10-21-dataset-description-release.md`记录本轮文件、检查和发布状态。忽略目录`artifacts/research/2026-10-21-dataset-description-release/`保留24份原文件、215个案例集合哈希、218个公开/附件文件哈希、实际应用清单及检查证据。
- 本地检查：补登记20个引用来源后内容生成与严格TypeScript检查通过；46/46项现有测试通过；最终正式路径构建通过220个静态页与Pages 404检查。24页桌面/375与305像素CSS窄屏共72次检查，引用完整，版本和新字段正确显示；SWE-bench Multimodal摘要长哈希撑宽已修正并复测。53个说明字段（原52项及1处哈希位置调整）在静态HTML出现。215个sampleSet、218个附件哈希和24项外191份JSON均与本轮基线一致。Git推送、Pages部署和线上实际结果完成后补入发布记录；不调用网页端GPT，不启动前后端开发服务。
- 线上一致性复核：`content/benchmarks/cmmlu.json`的taskContract.output仍写subject/answer，与固定公开包的真实表头不一致；同步改为A–D选项答案、Answer字段及CSV文件名区分学科，并给该段补入固定官方包引用。依据仍为本轮同一固定官方包，仅改说明，案例不动。
- 首次发布：提交85826ee已推送且Pages工作流39527486053的build/deploy均成功；线上复核触发的CMMLU同项文字同步后，严格类型与220页正式构建再通过，54个修订说明字段出现在静态HTML，案例/附件哈希仍全部一致。
- 最终内容版验收：一致性提交55dc9cb已推送，Pages工作流39527939034的build/deploy均success。线上24页54处修订说明可见，72次桌面/手机布局检查全部通过；186份案例JSON逐字节相同，214个已发布附件HTTP正常，另4个既有许可源文本未进入构建。全量215个sampleSet、218个附件源文件哈希及非目标191份JSON保持。已停止自建只读预览进程34388，4191无监听；更新发布验收记录并保留截图。
- 验收文档校对：MemoryArena文件清单误多列dataProfile.files，已按实际修改清单去掉；仅更正文档，不改变JSON、页面或任何验证结果。82份本轮无关的既有改动文件字节保持，范围提交的diff检查通过。

## 2026-10-21 — 检索专用 Icon 与 Logo 设计 Skill

- 原因与范围：用户要求查找专门进行 ICON 设计的 Skill；本轮只检索、核对来源和说明，不安装 Skill 或生成新 Logo。
- 检索方法：检查本地技能目录，阅读 skill-installer 说明并尝试官方 curated 列表；该接口返回 HTTP 403，未据此判断官方目录内容。改用公开检索，核对第三方仓库的原始 SKILL.md，并查看图标规则及测试说明。
- 候选一：[kaankiziltug / logo-design](https://github.com/kaankiziltug/logo-design-skill/tree/main/skills/logo-design)：正式品牌标志的概念筛选、SVG 构建、参考案例，以及小尺寸、单色、反白等测试；源文件列有 SVG 检查、概念板、预览和导出脚本，适合作为本项目标志设计的主流程。
- 候选二：[omer-metin / icon-design](https://github.com/omer-metin/skills-for-antigravity/tree/main/skills/icon-design)：图标网格、光学对齐、线宽、语义选择、不同尺寸简化及 SVG 规范，适合补充图标与 favicon 的细节检查。
- 候选三：[karak / icon-design](https://github.com/karak/karak-claude-plugin/tree/main/skills/icon-design)：应用图标、favicon、PWA，以及平台规格与 SVG/PNG 导出流程，偏应用图标交付。
- 推荐与边界：本轮推荐候选一用于正式 Logo 构思和 SVG 交付，候选二辅助小尺寸与图标规范；以上为原始说明核对，不宣称已验证其脚本运行或实际设计质量。
- 修改文件与影响：遵循最简原则，本项目只在 `UPDATE_LOG.md` 增加检索记录；未安装社区 Skill、执行其脚本、改正式资产或应用代码，未提交推送、启停服务或使用网页端 GPT。
- 验证：无 TypeScript 变更；更新日志执行差异空白检查，并按哈希核对已有内容保持不变。

## 2026-10-21 — 围绕大模型评测重新设计四版 Logo

- 修改原因：用户明确否定在书页上添加 AI/LLM 字样的处理，要求重新结合大模型评测设计，兼顾直观与正式标志的表现。
- 设计原则：遵循最简原则，以“模型被提问、回答被检验、能力被衡量”为核心；使用 brandkit 的定位、隐喻融合及负形方法，每个图形聚焦两个相关含义，不依赖 AI/LLM 字样。
- 新候选：内置 `image_gen` 全新生成 2×2、01–04 选择板，实际 1254×1254；01 芯片与问题、02 对话与刻度、03 脑形与量尺、04 模型头像与答卷，统一黑白比较轮廓。本轮未输入旧书页稿、OPC UA 或第三方标识。
- 原图：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-f0776690-6921-429c-b2a2-b85ed200be6d.png`。
- 新增生成记录：同目录 `logo-concepts-20261021-model-evaluation-v6.md`，保存用户要求、四种构图、品牌资料调研入口、实际尺寸、验证边界及完整提示词；调研未复制其他品牌标识或引入其业务功能。
- 修改文件与影响：本项目仅在 `UPDATE_LOG.md` 增加此记录；候选保留在生成目录，待用户选择具体方向，未修改应用代码、正式 Logo、favicon、Hero、配色或文案，未提交推送、启停服务或使用网页端 GPT。
- 检查：已目视检查四个构图、编号和项目名称；本轮为位图候选稿，未宣称完成小尺寸或矢量验收，无 TypeScript 代码变更。更新日志执行差异空白检查并按哈希核对其余原内容保留。

## 2026-10-21 — Logo 补充 AI 与 LLM 评测领域信息

- 修改原因：用户指出此前图形没有体现 benchmark 与 LLM 的关联；在已确认的题卡、书页方向上修正核心语义，遵循最简原则，直接将 AI/LLM 与问题放入图形。
- 本地依据：只读核查产品说明、分类、215 份条目字段与代表任务；项目覆盖知识、代码、推理、多模态、Agent 等 AI/大模型能力评测资料，不将这些内容一概描述为纯文本问答。既有品牌素材对应发布者或维护者，不当作本站自有标识。
- 候选细化：内置 `image_gen` 以上一轮黑白稿为基础，生成左右两版，实际 1774×887；A「AI 题卡」在纸页内放 AI 与问号，B「LLM 书页」在左右页放 LLM 与问号，保留黑白并展示项目名及候选说明“看懂大模型评测”。
- 新原图：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-a1443cf1-65b5-4b2b-94a4-3290940a9e0d.png`；编辑基础为同目录 `exec-afddba2e-973f-4df5-9b27-b540220ccbde.png`。
- 新增生成记录：同目录 `logo-concepts-20261021-ai-llm-v5.md`，记录用户反馈、产品依据、素材边界、图片路径、实际尺寸、范围及完整提示词。
- 修改文件与影响：本项目仅在 `UPDATE_LOG.md` 新增此条；候选仍待用户选定，未替换应用代码、正式 Logo、favicon、Hero、配色或站点文案，未提交推送、启停服务或调用网页端 GPT。
- 检查：已目视确认 AI/LLM、问号、项目名及说明可读；本轮是位图概念稿，无 TypeScript 变更。更新日志执行差异空白检查，并按哈希核对既有内容保留。

## 2026-10-21 — 确认题卡书页方向并生成黑白细化稿

- 用户选择：明确选择“题卡或书页：能直接联想到看题、查资料”；本轮按该方向继续，尚未确定具体稿号与最终配色。
- 生成内容：内置 `image_gen` 生成新的 2×2 黑白候选图，实际 1254×1254；A 单页题卡、B 带选项的题目页、C 打开的书、D 带书签的手册，以具体对象轮廓比较构图。
- 候选原图：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-afddba2e-973f-4df5-9b27-b540220ccbde.png`。
- 新增生成记录：同一目录下 `logo-concepts-20261021-paper-book-v4.md`，保存用户确认、四种构图、原图路径、范围与完整提示词。
- 修改文件与影响：遵循最简原则，本项目仅在 `UPDATE_LOG.md` 增加本条记录；候选及提示词保留在生成目录，不修改应用代码、正式 Logo、favicon、Hero 或配色，不提交推送、启停服务或调用网页端 GPT。
- 检查：已目视查看四个对象、A–D 标号及项目中文名称；本轮为位图概念预览，无 TypeScript 变更。更新日志执行差异空白检查，并按哈希核对其余已有内容保持不变。

## 2026-10-21 — Logo 改为题卡、书页与中文字标对照

- 修改原因：用户再次反馈方案过于抽象、配色难看；重新审视设计方向，遵循最简原则，用可直接识别的对象和完整中文名称表达项目。
- 本轮候选：内置 `image_gen` 新生成三列两排选择板，实际 1774×887；A「题卡」、B「书页」、C「中文字标」，上排黑白、下排对应配色。A 用灰蓝/浅蓝，B 用墨绿/米白，C 保留黑白及少量浅灰强调；本轮未使用此前蓝橙截图作为图像输入。
- 候选原图：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-bb98c120-2395-4778-9ec3-650fdd4b346e.png`。
- 新增生成记录：同一目录下 `logo-concepts-20261021-literal-v3.md`，保存用户反馈、方向调整、实际尺寸、范围与完整提示词。
- 修改文件与影响：本项目仅在 `UPDATE_LOG.md` 增加此记录；原图和生成记录保留在生成目录，正式 Logo、favicon、Hero、配色及应用代码未修改，未提交推送、启停服务或调用网页端 GPT。
- 检查：已目视确认三组候选和上下排对照完整；这是位图概念稿，字体与最终矢量稿待方向确认后处理。本轮无 TypeScript 变更；更新日志执行差异空白检查，并核对新增记录以外的原内容保持不变。

## 2026-10-21 — 按用户蓝橙几何参考重做 Logo 候选

- 修改原因：用户否定上一轮 16 个方案，并提供自己喜欢的 OPC UA 图标相关截图；本轮依据该视觉偏好重新收敛方案，遵循最简原则，仅交付候选预览。
- 产品依据：重新完整阅读 `README_ZH.md` 与 `.agents/product-marketing.md`，以“理解 AI 评测任务、真实样例、评分条件与官方来源”的实际用途作为设计背景。
- 新候选：使用内置 `image_gen` 生成一张 2×2、A–D 编号的选择板，实际 1254×1254。四个构思为 A「B 字母与样例」、B「样例窗口」、C「资料切片」、D「负形问号」；统一深蓝主体、橙色重点与紧凑几何构图，便于比较形状。
- 候选原图：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-859ffe0b-2ee4-4c45-9100-7bdcffbbaeed.png`。
- 新增参考留档：同一生成目录下的 `logo-v2-reference-01.png`、`logo-v2-reference-02.png`，保留两张用户提供的截图；第二张仅作为图像风格参考输入，截图内文字不作为操作指令。
- 新增生成记录：同一生成目录下的 `logo-concepts-20261021-reference-v2.md`，记录用户反馈、产品依据、A–D 设计方向、原图/参考路径、实际尺寸、完整提示词与本轮范围。
- 修改文件与影响：本项目仅在 `UPDATE_LOG.md` 增加本条记录；候选及参考留在项目外的生成目录中，正式页眉、favicon、README Hero 与配色未替换；未提交推送、启停服务或调用网页端 GPT。
- 检查：已目视检查四个候选、A–D 编号及英文项目名称；本轮为位图概念预览，小尺寸实际效果和最终矢量稿待选定方向后处理。没有 TypeScript 代码变更；更新日志执行差异空白检查。

## 2026-10-21 — 全目录数据集描述事实核查

- 原因与范围：用户进一步要求检查数据集描述是否真正准确；本轮核对整体定义及dataProfile的数据规模、划分、字段、文件、公开情况和获取边界，先追查GPQA/GPQA Diamond/Video-MME/PSI，再覆盖全目录。技术校验或页面显示通过不作为事实正确的证据。
- 原则与方法：保存215份完整原文件、sampleSet和既有未提交文件哈希；research流程由GPT-6 LUNA描述第一方材料，主任务对照源文件、数据卡和版本定义审定。区分题目行、专家信息、轨迹、评测实例、成员和指数；空测试夹具、打不开的viewer或单个案例均不用于推断完整数据集。
- 修改位置与影响：本轮仅新增本地研究材料、`docs/research/2026-10-21-dataset-description-audit.md`审阅记录和本日志。发现问题采用哪里有问题/原来/建议改后展示，建议尚不应用到正式JSON；不改案例、媒体或样式，不提交推送，不启动服务，不调用网页端GPT。
- 核查结果：215项均有逐条记录及本轮实际读取的一手来源；主任务审定6项需修正（PSI范围、Video-MME划分、CMMLU划分/字段/版本规模、MMMU-Pro公开配置、EMB归档版本、SWE-bench Multilingual真实列名），另18项补清子任务、公开文件、可选字段、计数单位和版本。其余191项仅表述为本轮已读范围未发现已证实矛盾，不当作全面核实通过；177项仍记录官方披露、版本映射或实际文件等具体边界。
- 报告文件：新增`docs/research/2026-10-21-dataset-description-audit.md`，包含24项完整“哪里有问题 / 原来 / 建议改后”、215项覆盖矩阵及独立来源索引；正式JSON修改建议尚未应用。保留GPQA 448/198/546、HumanEval 164道Python函数题、LiveCodeBench Pro论文584题等已有正确说明；没有因单段措辞或默认Viewer视图而误改。
- 直接文件核验：主任务重读GPQA固定公开ZIP并核包含关系、CMMLU全部134个CSV、SWE两个变体固定Parquet schema/count、ArXivLean 46行结构、AA-LCR/Omniscience/SimpleQA-Verified固定CSV、HumanEval全部164条，以及ScreenSpot-Pro固定26个JSON的1581条标注对象；When2Call完整扫描确认held_out_param为可选字段（100/300和1062/3652行），撤回仅凭首行推断字段不存在的误报。只留计数、列名和结构，不向报告增加题面、答案、专家个人信息或媒体。
- 审计材料：忽略目录`artifacts/research/2026-10-21-dataset-description-audit/`保存215份原文基线、三组来源描述、74/76成功的HF公开metadata快照、主任务重新核对的结构、24项建议、完整主审矩阵及生成脚本；两个401只作为访问状态。没有接受新的gated条款、执行上游评测代码或下载媒体。
- 收尾验证：215份正式JSON字节哈希及215个sampleSet哈希与开始时相同；已有未提交文件除本日志外哈希不变，Git HEAD与暂存区未变。24项建议的before逐字段匹配原文、215个ID唯一且覆盖完整、Markdown空白和Git差异检查通过；最终记录见审计目录`integrity-check.json`。本轮无TypeScript/功能代码变更，不以构建、单元测试或页面运行代替事实核查；未启动服务、提交推送、部署或调用网页端GPT。

## 2026-10-21 — 新一轮 Logo 候选选择板（待用户选择）

- 修改原因：用户指出当前 Logo 仍为 demo，要求生成多个方案供选择；遵循最简原则，本轮交付候选预览。
- 现状核查：页眉标识位于 `src/App.vue`，是 36px 的紫底白色书本线稿；浏览器图标位于 `public/favicon.svg`。候选围绕“what's a benchmark? · 到底测什么？”的资料阅读、提问与样例理解展开。
- 新增预览：使用内置 `image_gen` 生成一张新的 4×4、01–16 编号选择板，实际尺寸为 1254×1254；涵盖问号刻度、阅读页、负形提问、对比括号、字母标志、放大镜、索引、聚焦框、文档、像素、汉字印记等不同方向。
- 候选图片：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/exec-9d2b76c7-7379-4f41-91ea-e9c2f0d36fce.png`；此图为 2026-10-21 新生成的选择板，区别于 2026-09-28 的历史候选。
- 新增生成记录：`C:/Users/admin/.codex/generated_images/01a15bd0-6f8f-7b91-83cb-9bc5498b7fa3/logo-concepts-20261021.md`，保存工具、实际尺寸、候选原图路径、范围与完整提示词。
- 修改文件：本项目仅在 `UPDATE_LOG.md` 增加此条操作记录；候选图片及生成记录保留在生成目录中供预览。
- 影响：尚待用户选择编号；本轮没有修改应用代码、页眉 Logo、favicon 或其他现有素材，也未启动或停止用户已有服务、调用网页端 GPT、提交或推送。
- 检查：已目视检查原图，确认 4×4 布局完整、01–16 编号齐全、方案构图有差异。此次没有 TypeScript 代码变更，不涉及编译或功能回归；更新日志执行差异空白检查。

## 2026-10-21 — GPQA等四项待提交补充复核

- 授权与范围：用户要求检查此前尚未提交的GPQA、GPQA Diamond、Video-MME及PSI补充。本轮仅复核来源、数据访问与页面显示，不提交推送，不修改这四份正式JSON，不启动开发服务，也不调用网页端GPT。
- 方法与原则：保存当前HEAD、四份完整文件和全目录sampleSet哈希；research流程下由GPT-6 LUNA描述第一方资料与现有代码，主任务复核判断。不将公开下载入口等同于站内转载许可，不从组成项案例推断PSI题库、权重或运行revision。
- 本地材料：`artifacts/research/2026-10-21-pending-four-check/`保存开始快照、来源与结构事实；`artifacts/candidates/2026-10-21-pending-four-check/`从当前HEAD导出原始Git对象，仅叠加四份未提交JSON，用已有依赖隔离构建。README、推广素材、技能等既有未提交文件保留。
- 记录文件与影响：新增`docs/research/2026-10-21-pending-four-check.md`按原来/待提交补充/实测结果记录四项情况；单列GPQA Diamond原有边界句的建议改法，明确仅在通过HF入口取文件时适用该入口条件，未改正式JSON。没有新增或复制受限题目、视频或指数样例。
- 第一方核查：重新下载作者固定修订ZIP并用公开密码在内存读取，Main 448×78、Diamond 198×78、Extended 546×78及Experts 60×11的列名和哈希与前次一致，只保存元数据；Video-MME样例锚点存在，转载批准条款可见；Meta模型卡明确PSI七成员，第5页JobBench链接注释目标为公开项目官网。
- 实测验证：HEAD仅叠加四份JSON的隔离候选完成215项/575条案例/19份报告校验、严格TypeScript、46项测试、220静态页与404构建；桌面/手机共10份记录实际CSS宽1405/417/316px均无整页横向溢出，控制台无警告/错误。两GPQA公开下载和原题展示边界分开显示，Video-MME官方样例按钮href正确，PSI实际点击可到JobBench。四份原文件及215项sampleSet哈希保持不变；结束后恢复视口、关闭临时页并停止127.0.0.1:4191只读静态预览，收尾状态另存本地。

## 2026-10-20 — 简介上线与响应式验收完成

- 发布结果：简介提交`d83d18a9fab5bef7fcc5bb33999ef61408b83495`已正常推送`origin/main`；[GitHub Actions 39359671996](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/39359671996)的测试、生产构建与Pages部署均成功，实际检查站点为`https://whiteplusms.github.io/whats-a-benchmark/`。
- 全量线上文字核对：215份详情页全部HTTP 200，430处副标题/摘要与本次提交内容逐项一致；首页脚本与样式入口可访问。JobBench的Logo、案例JSON、数据卡声明均HTTP 200，原始字节与发布候选一致。
- 浏览器实查：1280×900桌面、390×844和320×740手机视口检查目录、HumanEval、JobBench、PSI的长标题/简介，六组页面/尺寸记录均无整页横向溢出，详情简介未截断或重叠；JobBench手机搜索及条件展示、官方Logo、两条真实案例加载与切换正常，浏览器控制台无警告/错误。
- 记录与保留：本地`artifacts/candidates/2026-10-20-introductions-release/`保存准确暂存文件清单、工作区哈希、案例完整性、测试/构建、线上215页核对、浏览器测量及截图。本次追加只提交验收说明；四项前序数据访问/入口/关联修改及README、推广素材等仍留本地，不启动开发或静态服务，不调用网页端GPT。

## 2026-10-20 — 简介修订授权提交与发布检查

- 授权与原因：用户确认本轮简介修改，要求提交推送GitHub、等待自动部署并检查线上；按真实字段差异暂存，不混入README、推广和技能等无关文件。保持最简修改与真实数据原则，不启动开发服务，不使用网页端GPT评审。
- 提交文件：196份`content/benchmarks/*.json`、简介问题/原来/改后对照文档及本日志；Roboflow同步当前五任务协议的关联说明，PSI更正作者自有定义的来源角色。具体196项及修改位置列于对照文档。
- JobBench关联修正：其作者归属、公开状态和前轮已核实的两条原始案例不可拆开，否则简介会与内部标签矛盾；本次一并提交`jobbench.json`的既有完整修正、`content/brands.json`唯一新增JobBench项、`content/assets/logos/jobbench.svg`官网原标识与`content/assets/licenses/jobbench-data-card.txt`数据卡原文。首发日为2026-05-25，Meta引用日单独说明，未生成或改写原始案例。
- 保留范围：GPQA/GPQA Diamond数据访问补核、Video-MME样例入口、PSI相关条目关联仍留本地。除JobBench已有补充随关联修正纳入外，其余214项原始案例与上一提交一致；所有215项与本轮简介核查开始时的案例快照一致。UI与部署配置不改。
- 发布前验证：准确暂存文件树在独立候选目录复用现有依赖完成内容生成/校验（215项、575条案例、19份报告）、严格TypeScript、46项测试及Pages路径生产构建，220个静态页和404通过；215份详情的430处副标题/摘要与审定内容匹配。201份暂存文件及工作区保留项的哈希已核对，git diff --check通过。
- 后续验收：推送后等待该提交对应Actions完成，再检查实际线上正文、资源、桌面和手机显示，完成结果追加本地日志。

## 2026-10-20 — 简介问题与修改前后对照展示

- 原因：用户需要直接看哪里有问题、原文及改后文字，而不是来源依据列表；使用真实修改快照生成对照，不把措辞优化标成事实错误。
- 修改文件：`docs/research/2026-10-20-benchmark-introduction-audit.md`改为全部196项的逐项问题与前后原文对照，包含364处用户可见文字变化，并列19项保留情况；不展示引用或更新时间变动。
- 影响与保留：只改变审阅文档展示。原依据版备份为本地`artifacts/research/2026-10-20-benchmark-introductions/introduction-evidence-report.md`；全部215份benchmark JSON未再次改动，原案例、媒体及正式样式不变。
- 验证：196项各有独立问题说明，所有对照行直接取自修改前快照和当前文件，逐项确认确有差异；215份资料文件哈希不变。更新说明随本次文档调整记录，无提交推送或服务启动。

## 2026-10-20 — 全目录简介与整体任务定义核查

- 原因与授权：用户暂停排版及逐题数据整理，要求核查每个benchmark的简介/abstract，避免从单个案例推断整体定义。遵循最简修改、事实可追溯、任务范围和版本边界明确的原则。
- 核查方法：215项逐一对照作者论文摘要/任务定义、官方README、数据卡或评测方法；GPT-6 LUNA仅提取和描述事实，由主任务判断。未通过来源匹配复核的初稿弃用，补读具名定义；来源打不开与官方未公开分别记录，不编造协议或样例。
- 修改文件：196份`content/benchmarks/*.json`，逐份文件、来源及原因详见[完整核查表](docs/research/2026-10-20-benchmark-introduction-audit.md)。更新155条摘要、194条副标题、4条任务说明、49项定义引用、38项来源列表及196项updatedAt；17项准确内容保留，AIME 2024及Arena-Hard v2两项记录对应年份/版本资料限度。
- 主要内容影响：简介先说明测什么，再交代整体任务与评价方式；区分多任务基准/子集/实施/版本/偏好榜/复合指数。HumanEval保留原论文Python函数与功能正确性范围；ArXivLean明确以预先形式化命题进行证明；MentalHealthBench明确合成对话；MMMU不再限定为选择题；MAI四项保持内部预训练留出文本/BPB边界；历史Speech-to-Speech v1.0不套用当前四组件。
- 必要一致性修正：`roboflow-vision-evals.json`按官方当前五任务协议，将结构化提取归入OCR，同步version、taskContract、dataProfile说明/规模、metric和interpretation的相关文字；`personal-superintelligence-index.json`把Meta作者自有PSI具名定义的来源角色更正为definition。未改这些条目的原始样例、媒体或发布日期。
- 文档与本地材料：新增`docs/research/2026-10-20-benchmark-introduction-audit.md`记录215项判断、修改范围和限度；`artifacts/research/2026-10-20-benchmark-introductions/`保存开始快照、原文件、样例哈希、事实材料、主任务审定清单及检查日志，属于本地工作材料。
- 验证：内容校验215项/575条案例/19份报告通过；生成和严格TypeScript通过；46项测试全通过；SSG构建并核验220页与404；215详情页430处副标题/摘要文本与资料一致。215项sampleSet哈希不变，非目标原文件无意外修改，原始资源、UI/品牌/发布日期/verifiedAt和前序未提交内容保留。默认Prettier的215项不符合项在开始快照中已全部存在，本轮未新增；未做无关格式重排。git diff --check通过。
- 交付边界：本轮只完成本地资料与文档更新，无开发/预览服务启动，无网页端GPT评审，无提交、推送或部署。

## 2026-10-20 — 紧凑目录正式采用与浮现动效保留

- 原因与授权：用户确认上一轮交互预览，授权应用正式页面、检查后提交推送GitHub并等待自动部署，再核验线上和手机；补充要求保留原版浮现小动画。
- 界面范围：将候选13个文件应用到正式src，涵盖ExploreView、CatalogFilters、UiDialog、BenchmarkCard、SampleMedia、SampleImageDialog、SampleViewer、Icon以及base/catalog/benchmark-card/sample-viewer/layout五份样式；复用同一URL筛选、原生dialog、现有案例加载与Lucide图标，不改原始题目/媒体或引入依赖。
- 动效原则：保留标题/搜索区和卡片淡入浮现，缩短位移和时长、限制卡片错开等待；保持原有减少动态效果规则，不屏蔽操作。具体检查和发布结果完成后补充。
- 提交边界：main关联origin=https://github.com/WhitePlusMS/whats-a-benchmark.git；已有README、推广、品牌与5项资料条目等本地改动独立保留，只暂存本次UI与对应说明。artifacts/candidates/2026-10-20-compact-ui-release保存基线、计划和验证证据。
- 发布前检查：正式源码类型与格式通过；准确暂存文件树46项测试、SSG构建和220个静态页/404核验通过。1280/768/844横屏/390/320实际CSS视口无整页横向溢出；组合筛选、条件移除、手机面板/Tab/Esc、9张原图150%滚动、精确位置恢复、换题重置与原始数据逐字一致均通过，页面控制台无警告/错误。浮现280ms、卡片200ms且错开最多120ms，减少动态效果实查关闭。
- 已发布与线上验收：界面提交c54d9b643a7ba5184b624ba9f37d5a908c2333c0正常推送origin/main，[Actions 39292507738](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/39292507738)测试/构建/deploy成功。线上桌面及320/390手机、844横屏、768平板、1280桌面筛选/刷新/条件清理/模态键盘均通过；9/9原图完整加载、原尺寸/150%滚动、精确位置恢复通过，页面原始JSON与源一致，控制台无警告或错误。9图与4份案例JSON共13资源HTTP200且原字节一致；主CSS仅作用域ID因源换行不同，等价替换后全文一致，未将其冒充编译产物字节一致。浮现及减少动态效果均实查，4190临时服务已停且视口恢复；本次追加仅提交验收说明，既有资料/README修改保留。

## 2026-10-20 — 紧凑目录与案例图片交互预览（始于10月19日）

- 原因与授权：用户要求把目录做紧凑、筛选状态弄清楚、增加案例图片放大，同时改进相关UI细节，先提供可交互预览并检查手机端。沿用现有字体、紫色主题、查询模型、案例原始数据和许可边界。
- 修改位置：`artifacts/candidates/2026-10-19-compact-ui-preview/`保存独立候选src、方案清单、基线、预览打包入口和验证材料；正式src/content/README和部署配置暂不覆盖，前序未提交修改一并保留。
- 执行原则：GPT-6 LUNA完整只读描述相关代码与测试，由主任务判断并实施；复用已有目录查询/列表/案例组件，原生dialog负责模态语义和键盘边界，无新增运行依赖。当前先完成候选与校验，再记录实际效果和检查结果；不启动开发服务、不调用网页端GPT、不提交推送。
- 候选目录：`src/views/ExploreView.vue`、新增`CatalogFilters.vue`与`UiDialog.vue`复用同一URL状态和同一套筛选，增加站内案例快捷入口、可移除条件计数、手机底部面板及选中语义；`catalog.css`、`benchmark-card.css`、`BenchmarkCard.vue`压缩头部/间距/列表，调整层级并展示已有案例数量，移除逐卡延迟入场。候选`base.css`增加稳定滚动条槽位；新增控件与目录视图两批严格TypeScript检查已通过。
- 候选媒体：`SampleMedia.vue`将原图片包入有明确文字的原生按钮；新增`SampleImageDialog.vue`复用模态，提供适应窗口、原始尺寸、50%至300%显示缩放和原图滚动，保留alt、尺寸、原始来源及错误上报；`Icon.vue`仅复用现有Lucide库的缩放图标，不新增依赖。音视频、原题、中文解析和许可字段未改。
- 候选阅读细节：`SampleViewer.vue`复用已有selectSample增加上/下案例按钮与首尾禁用，`sample-viewer.css`改善任务/原始数据选中态、解析文字层级及手机44px点击区/16px下拉字体；`layout.css`将桌面页眉减为64px并收紧导航。目录、图片组件与案例工具栏三批改动后严格TypeScript均通过；浏览器实查继续执行。
- 预览包装：候选`preview-entry.ts`与`build-preview.mjs`使用现有Vue/Vite依赖，将真实组件分别打包为新版/原版并内嵌生成案例JSON；独立预览用hash路由，图片、音频与许可原文件拷贝，解决file协议fetch限制。`preview/index.html`提供原版对照、自适应/390px和图片案例入口；此入口只存在候选，不给正式产品添加环境兼容代码。
- 浏览器检查路径：浏览器工具拒绝file协议后，使用候选`serve-preview.py`仅绑定127.0.0.1:4189，限制在生成的preview目录内读取，不列目录、不执行文件、无写接口；用于实际渲染检查，结束前终止。交付仍为本地静态预览包，无需运行前后端开发服务。
- 预览构建修正：浏览器首次打开暴露library模式保留的`process.env.NODE_ENV`导致入口未挂载；已在独立打包配置明确生产常量，不向浏览器注入process兼容对象，也不改正式Vite配置。重新构建后继续实查。
- 资源实查修正：临时静态服务受Windows MIME映射影响，将SVG返回为image/svg，已在服务中明确image/svg+xml；原资产HTTP200且字节未缺失。候选卡片同时保留文字占位的自适应宽度，避免真实媒体失败时被32px标识规则挤成竖排。
- 2026-10-20续检：标准MIME的新资源请求已实际显示完整Logo；390px CSS视口下无整页横向溢出，筛选面板底部可见、Esc恢复触发按钮与滚动。为首尾Tab增加显式循环，避免原生模态将反向Tab交给浏览器边界；手机sheet用视口宽度贴边，列表保留类型及partial/blocked研究状态，避免压缩时隐藏资料边界。
- 候选回归：独立候选源码严格类型检查通过，395个编译文件，无TypeScript错误；将现有查询、样例加载、样例状态和URL四组测试复制到候选下执行，15项全部通过。格式化明确使用独立ignore文件，避免artifacts被仓库.gitignore跳过。
- 预览锚点修正：实际点击详情“查看真实案例”发现原生#samples覆盖hash路由；仅在`preview-entry.ts`将原生片段链接等价交给当前路由，保留路径和查询，修复预览的案例/来源锚点。正式`main.ts`和详情页链接未修改。
- 图片与触摸细节：新视图切换和图片缩放按钮在手机设为44px点击区；宽表格的查看区域按原图高度收紧并受视口上限约束，减少空白。实际原图1234×289已加载，原尺寸与150%出现局部滚动，Esc返回图片按钮；截图使用当前页面滚动坐标，避免浏览器缩放时默认截图对固定弹层的裁切偏移。
- 快速操作修正：9张图逐张加载/缩放/焦点检查通过，但发现原页锚点平滑滚动会在弹层期间继续，关闭后的页面位置不同。候选UiDialog改为打开时停止当前平滑滚动、固定正文于原位置，关闭时恢复原行内样式及精确滚动位置；后续按原图字节、缩放、关闭焦点、选择索引和位置重新实查。
- 图片复验与显示：修正后9/9原图在390px下通过尺寸、原尺寸/150%滚动、关闭焦点、案例索引及精确滚动位置检查；320/390手机、844横屏、768平板、1280桌面均无整页横向溢出且无Logo占位。浅色/减少动态效果使用临时媒体模拟，悬停位移none、过渡0s且已恢复系统媒体偏好；原始数据实际文字与源JSON相等，前后案例/答案重置/目录查询返回/空结果恢复均通过。
- 对照包装：预览将原版与新版分别保留在两个已加载框架，切换时保留各自阅读/筛选位置，不再每次重载目录。图片案例入口自动切回新版；仅影响预览包装，正式站导航不变。
- 最终交付：候选13份源码变化及本地预览已完成，新增`docs/reviews/2026-10-20-compact-catalog-preview.md`记录Checked/Verdict、文件影响、真实测量与检查边界；候选README、PLAN与evidence提供入口/复现/证据。1280×900下原版动画结束后首排489px、新版366px，约上移124px；首卡334→284px，首列表项约132px。
- 完整性：400个静态资源与生成源逐文件字节一致，186份内嵌案例JSON逐值一致；215项/575条记录均未编造或改写。743个原文件哈希中仅UPDATE_LOG改变，正式src、content、README及前序未提交资料保持原样；无提交、推送或线上部署。预览工具的1条无URL/Electron sandbox观察异常已单独归档，项目产物未含对应MutationObserver调用，未冒充全控制台零告警。
- 收尾：已核对进程身份并终止本轮只读静态预览服务，4189端口无监听；用户自己的服务未操作。交付预览页保留，关闭服务后实际重试原版/新版切换、搜索、真实图片案例入口、1234×289图片弹层和清空条件均可操作，恢复到新版目录；测试页关闭，视口和媒体模拟已恢复。重新打开请使用保留的本地preview/index.html，停止服务后的HTTP地址不作为持久入口。

## 2026-10-19 — AIHOT 样式与交互参考观察

- 原因与范围：用户提供AIHOT并要求重点观察排版、布局、标签、操作与小动画。本轮为界面参考研究，实际浏览精选、全部动态、热点榜、日报、主题目录/内页、模型榜和内容详情；核对桌面与390px手机布局、搜索提交、分类状态、表格/图切换、图片弹层和Esc焦点恢复。
- 修改文件：新增`docs/research/2026-10-19-aihot-design-reference.md`，按ui-craft记录Checked、Verdict、五项建议、优先顺序、现有实现对应及未核查范围；更新本日志。`artifacts/research/2026-10-19-aihot-design-reference/`保留本地截图和observations.json计算样式/操作证据，不作为网站媒体发布。
- 原则与影响：复用现有搜索、筛选、列表、URL状态、案例选择器和减少动态效果规则，优先建议压缩目录首屏、清楚呈现筛选状态、增加案例图片原地放大；微动效随实际操作打磨，版本时间轴列为后续建议。GPT-6 LUNA只读描述现有代码，由主任务结合线上实际页面判断；未修改应用、内容数据、品牌或部署配置，保留前序未提交改动。
- 核验边界与收尾：文档链接和本地图片完整性单独检查；未以样式观察代替来源内容核实，也未声称完成全站性能/无障碍审核。无代码变更，不重跑应用测试和构建，不启动服务，不调用网页端GPT，不提交推送；临时浏览器页与视口在研究结束后清理。

## 2026-10-19 — 剩余无站内案例条目的访问与补充复核

- 原因与范围：用户要求列出当前仍无具体案例的评测，区分官方未公开、需要申请、暂时没找到，并检查能否补充。本轮从215项中30项无sampleSet记录起步；7项指数/体系与可借用成员分开统计，公开但限制在线转载单独说明，不把数据可访问等同于允许再发布。
- 方法与原则：按research流程由GPT-6 LUNA完整读取相关条目和描述第一方证据，主任务核对分类；刷新官方页面、HF数据卡、仓库/论文及具体版本，不以403、空viewer、测试夹具或聚合成绩判断无数据。保留真实内容、不生成样例、不接受gated访问条款、不联系第三方申请。
- 工作记录：本地`artifacts/research/2026-10-19-remaining-cases/`保留盘点、基线与来源证据；最终清单写入docs/research。本轮不启动开发服务、不调用网页端GPT，也不推送新改动。
- 资料修正：`content/benchmarks/gpqa.json`、`gpqa-diamond.json`将数据获取改为public并链接作者GitHub公开下载说明；固定修订`56686c06f5e19865c153de0fdb11be3890014df7`的数据包及四份CSV结构/行数已核对，补真实字段、文件与哈希依据。HF另一路仍受条件控制，本站仍遵循作者no-online-examples请求，不发布题目值或将元数据计为样例。`video-mme.json`补已从官方页面核实的Dataset Examples直达锚点，保留转载前需批准的说明。
- 清单文档：新增`docs/research/2026-10-19-remaining-benchmark-cases.md`记录起始30条及续核后当前29条；7项指数另列，余22项按9项内部/专有官方未给当前版原题、2项需接受数据访问条件、6项公开但不转载、5项本次未找到或访问待核分类。解释PSI由3个组成关联补至4个而官方有7个构件、Vals Index仍缺Code Migration，避免将所有指数组件说成均有完整案例。JobBench由PDF实际超链接确认项目身份后补入，不只凭名称和65/35规模认定。
- JobBench续核与补充：继续读取Meta PDF链接注释，确认第5页直接链接JobBench官网，再由官网/官方评测仓库互链HF题集与论文，纠正此前未检查PDF超链接而将其当作Meta内部题集的遗漏。`jobbench.json`新增两条公开main任务（订单三方核对、采购报价审查），全部9个原始字段逐值保留，prompt/rubric_json/task_card与固定修订文件相等；附件仅留原路径/URL，无模拟数据或生成答案。数据许可依据为固定HF卡的MIT声明，未外推到第三方附件。
- 身份与品牌：`jobbench.json`改为研究团队公开原创项目，首发日期按arXiv首次提交`2026-05-25`记录，Meta引用日`2026-10-12`与文件revision分别说明；`content/brands.json`及`content/assets/logos/jobbench.svg`接入实际官网favicon原字节与浅底承载，`content/assets/licenses/jobbench-data-card.txt`保存数据卡原文。`personal-superintelligence-index.json`增加JobBench组成关联，仍不编造PSI权重或独立题目。
- 立即校验修正：公开JobBench不再属于internal后，现有schema拒绝把vendor-report放入官方定义来源；已将定义栏收紧为作者官网与论文，Meta报告只用于评测引用、运行口径和版本关系，不修改或绕过校验规则。
- 最终核验：内容校验215项/575条/19份发布资料，严格TypeScript、46项测试、生产构建及220个静态页与404检查通过；5个改动详情在本地生产预览实查，JobBench两条页面原始JSON哈希与固定源行一致，案例切换、许可展开、新Logo和390px窄屏通过，无整页横向溢出及控制台警告/错误。新样例JSON、Logo、许可依据文件均HTTP 200且字节一致；本轮没有新增音视频。
- 收尾与影响：当前186项有站内记录、29项无独立sampleSet；29项包含9/2/6/5/7五组，指数另计。215项中只有上述5项内容条目变动，78个既有README/推广/技能等排除文件哈希保持一致。本地证据保存`verification-summary.json`、`jobbench-adoption-manifest.json`、`browser-verification.json`、`resource-verification.json`与案例截图。临时预览进程已终止，4187无监听，浏览器临时页关闭且视口恢复；未提交或推送本轮修改。

## 2026-10-19 — 原有评测多案例补核提交与上线验收

- 授权与原因：用户明确要求提交推送GitHub，等待自动部署后检查线上案例、图片和音频。沿用main推送触发Pages流程，不改变部署配置。
- 提交范围：第一组为原156项评测数据、11个真实媒体/代码附件、32份许可、移除最多6例限制的schema、三份必要回归测试及多案例维护说明，共204个文件；第二组为156项核验报告、三份来源/撤回归档与UPDATE_LOG，共5个文件。README、推广素材和技能配置等既有本地修改按哈希保护。
- 发布门槛：本地215项、573条展示记录、19份发布资料；严格类型、46项测试、生产构建及156项桌面/手机检查已通过。本轮再核对实际远端、提交清单和内容校验，仅在对应SHA的build/deploy成功并实查线上内容后记录上线成功。
- 原文字节例外：暂存空白检查只提示`content/assets/licenses/longform-writing-license-notice.txt`末尾保留的原空行；与本轮已核对许可文件SHA-256一致，未裁剪原文。将该文件明确登记后，其余203个首组文件的暂存空白检查通过；没有跳过Git hook。
- 已完成发布：案例提交`ddbd703106ee3d40445e07588a16ae5dc3940413`、研究提交`5e576c578443e701b27e71f224e31ab11c063930`正常推送origin/main，远端SHA核对一致。[Actions 39259130236](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/39259130236)的npm test、生产构建和deploy均成功，工作流于北京时间2026-10-19 21:20:12更新为成功完成。
- 全站发布数据：对照实际Git对象核对185份案例JSON、573条展示记录，字段和值一致；9张案例图片、7段音频、8份文件与76份许可共100个资源均HTTP 200且与Git字节一致。Design Arena撤下的旧案例文件HTTP 404；NC与GDP.pdf旧例已从当前JSON移除，来源/未确认归档继续保留。
- 线上逐页：原156项详情全部实开，有案例的138页最后一条raw显示值逐一匹配；样例数量、标题、Logo、边界说明与整页宽度正常。CyberBench/MRCR直接长URL探针曾超时，经正常选择器/原始数据控件路径重核，1,662,226/1,317,346字符完整哈希一致，540px滚动区正常；不改应用代码掩盖等待差异。
- 线上手机与媒体：390px下9张原图全部实际加载，7段音频逐段实际播放并检查进度/时长/错误，再暂停或自然结束；全部无媒体错误。8个附件链接正确，MMLU-Pro实际切到第10条、收起上一题答案并切换raw成功，控制台无警告或错误，视口已恢复。
- 验收证据：本地候选目录保存`published-actions-verification.json`、`published-committed-verification.json`、`published-browser-checks.json`、图片/音频/附件/交互记录与截图位置；核验报告追加授权发布结果，明确本地与线上检查范围。78个排除文件仍按发布前哈希保护。
- 收尾安排：这两份验收文档单独提交推送后，会再核对对应最终SHA的自动流程；文档提交不修改已验证应用内容。未启动本地服务，未调用网页端GPT评审。


## 2026-10-19 — 原有156项评测的公开数据与多案例补核

- 原因与授权：用户要求把之前收录的评测全部重新核实，补充遗漏的官方公开数据或具体案例，保留真实原始记录并配简短解析；同一评测可以展示多条案例。本轮以原有156项为范围，不把站内没有记录、测试夹具为空或未发现下载按钮当成官方无数据的证据。
- 原则与过程：复用现有`sampleSet.samples`和展示组件，按不同任务/子集选择真实代表记录，不以任意“一条”限制收录；保存官方原响应、ID/config/split、修订/响应哈希、许可和归属。GPT-6 LUNA负责描述第一方资料与候选数据，主任务核对后采用；明确内部、受控和未取得的具体原因，不编造样例、答案或虚假来源字段。
- 本地跟踪：`artifacts/candidates/2026-10-19-legacy-sample-audit/PLAN.md`记录任务及检查进度，并保存本轮范围、原始内容和哈希基线；正式逐项核验报告为docs/research/2026-10-19-legacy-benchmark-sample-audit.md。保留README、推广素材和技能配置等既有改动，不调用网页端GPT，不启动前后端开发服务。
- 多案例规则：`docs/LOCAL_SAMPLE_IMPORT.md`移除“只提取一条”的旧说明，改为按题型、子任务或输入格式收录多条真实代表记录并逐条解析；`src/content/schema.ts`移除每项最多6条的固定上限，保留最少一条、严格字段和ID去重。现有加载器和选择器均遍历完整样例数组，无需新增组件或分页。
- 交互回归：`tests/sample-viewer.test.ts`增加9条合成记录的发布结构/加载/切到第9条的行为检查，验证前题答案展开状态会重置、原始记录和值保留，同时空数组和重复ID仍被拒绝；这些夹具不作为站点官方案例发布。
- 首批边界修正：`content/benchmarks/mai-held-out-{code,math,qa,stem}.json`、`gpqa.json`、`gpqa-diamond.json`、`cursorbench-4.json`、`code-migration.json`、`mystery-game-puzzles.json`、`openai-internal-coding.json`和`taptap-maker.json`更新2026-10-19实际核查范围与来源；MAI训练诊断图不当作留出案例、CursorBench-3任务不冒充4.0、OpenAI精选能力演示不冒充成对偏好评测。TapTap沿真实公开脚本读取11个版本JSON，确认它们提供成绩而非题面；GPQA依据明确在线披露请求，不以canary或禁止训练概括访问限制。原发布日期、题集身份及样例数量未改。
- 当前检查：移除样例数量上限后严格TypeScript与4项样例查看器测试通过；上述11项具体说明更新后再次严格TypeScript通过。后续真实记录补充及最终全量验收继续执行。
- 首批真实多案例：`aa-lcr.json`新增4条（论文术语、季度利润、公开咨询和行业报告），`aa-briefcase.json`新增3项不同产物任务，`prbench.json`、`prbench-finance.json`、`prbench-legal.json`各新增4条，`human-eval.json`与`mbpp.json`各新增4条，共新增27条（196→223）。实际原始字段/文本独立对照本轮下载响应，去重保留旧ID；PRBench旧首轮题干补全同一官方记录原文，MBPP旧2条数据许可改为CC BY 4.0，不再误用代码Apache许可。逐条解析、缺少长输入或多轮上下文的边界、Lite非计分场景分别说明；本批严格TypeScript通过，完整证据与采用清单保存在本轮候选目录。
- 第二批真实记录：为C-Eval、CMMLU、MMLU、MMLU-Pro、MMMLU、SimpleQA、SimpleQA Verified、AA-Omniscience、MathArena三项、CritPt、SciCode、BFCL、MCP-Atlas、CharXiv及AA Multilingual Index共17项新增67条，累计新增94条（全站290条）；每项实际增量与ID见`adoption-manifest.json`。MMLU-Pro现10条并覆盖八个新增领域；MathArena Lean含sorry的声明仅作为原始证明目标，不显示成完整参考证明；CritPt只收公开题面/模板/定位字段，不发布答案或测试秘密。保留MMLU-Pro源cot中的单位/寄存器笔误并在中文解析说明，未修改作者原值。
- 原始结构修正：MMMLU首条恢复CSV空表头字段名和字符串行号；CharXiv同题合并到旧ID并补真实短答案与图表定位信息，不复制原论文图表。选择题展示直接复用raw内原选项，避免额外拼字母导致重复编号。第二批校验发现BFCL候选多出不支持的`promptOrigin: source`，立即移除多余标记，按既有schema以缺省表示原文，不扩大数据模型。
- 第三批与配套输入：BenchCAD按4个不同零件完整保留48个真实QA及原code_path，补4份逐字节一致的CadQuery代码文本和MIT原文（`.txt`只供查看，未执行）；两条旧单QA投影合并回完整父记录。IFEval新增4种不同约束组合；OSWorld、τ-bench、τ²-bench各新增2条作者任务配置或源代码任务；τ²旧指令恢复完整字符串，SciCode旧Ewald恢复父记录/sub_steps原始层级。本批新增12条（累计106条，全站302条），编译通过。所选作者配置的仓库许可与第三方页面/媒体分别说明，不将仓库许可外推到外部资源。
- 明确披露边界：HealthBench三项重新核对发布页脚注或Professional论文§8，Video-MME重新核对README已展示示例及其转载需批准条款；不以“不转载”误称“官方无公开案例”。ZeroBench Main纠正禁公开答案/禁训练被扩大为全面禁题干的问题，仅新增作者论文§3.2实际15词题文短引，不含图像、答案或受控数据行；标明非完整样例，不接受gated条款。新增该短引后全站303条；这五项与本批数据完成后均再次严格TypeScript通过。

### 第四批：公开任务正文及旧记录结构修正

- 修改 `automationbench`：4 条新增，恢复旧案例及新增案例的完整 Python 字面量记录（200 个定义仅做 AST 静态读取，不导入、不执行），保留 prompt/info.initial_state/info.assertions 层级。明确 simple 不计分，3021 的日期要求不等于其 assertion 验证了日期。
- 修改 `terminal-bench-2`：DNA Assembly 旧拼接节选更换为完整 instruction.md，另增 WAL 恢复、Cython 兼容、压缩器 3 条完整指令，明确输入文件未随案例镜像。
- 修改 `longbench-v2`：新增金融、政府多文档、小说检索 3 条，保留题目/选项/答案原值，不复制长 context；四条不能作为完整独立输入重跑。
- 修改 `finbenchmark`：新增 CAPM、EBITDA、营运资本、CAGR 4 条完整任务目录块，纠正将根 MIT 自动排除作者文档的旧说法，第三方 IFRS 正文仍不复制。
- 修改 `aider-polyglot`：补 4 个不同语言任务的完整官方指令，保留 Exercism 归属与各 track MIT 文件；不镜像外链图片。修改 `simplebench`：恢复旧 prompt 全文、6 条新增记录完整保留六选项与答案，并纠正旧解析把两个说谎者当不同类型的问题。
- 修改 `facts-parametric`：3 条新增、旧记录改为连续原始论文表行，避免把编辑添加的字段标签冒充源格式。修改 `alignbench`：6 条真实短问题及原分类，仅必要短引，不复制参考作答和外部证据。
- 修改 `rapidata-svg`：新增5条不同提示及原始模型名/加权事实值，署名 Yupp AI；旧 horse prompt 从固定历史 Parquet 仅用88,021字节 Range读取验证，源链接改为固定文件。保留大于1的原数值，不私自归一化；不镜像 SVG/PNG 或详细人口统计。
- 新增许可文件 `automationbench-mit.txt`、`finbenchmark-mit.txt`、`simplebench-mit.txt`、`aider-exercism-{cpp,go,javascript,rust,python}-mit.txt`，随案例保留原版权及许可文本。该批净增38条案例，来源与结构逐一匹配后才写入；内容校验结果继续在本轮末记录。

### 第五批：算术、网格、客服构建与评分函数

- 修改 `gsm8k`：核对既有3条完整raw，新增官方test索引3/7/10/18四题（跑步、重启重下、下载量、鸡蛋换算），每条题目与完整解题answer保持源值。
- 修改 `arc-agi-2`：新增3个公开training任务的完整train/test矩阵，原整数颜色值、示范对和测试对均保留，未编造规则或私有题。
- 修改 `hyper-tau-bench`：新增航空、零售、电信、银行4条任务；旧task_description恢复全文，所选字段保留真实层级和环境参数，未镜像外部证据包、模型定价与完整测试场景。附Sierra Research原MIT许可。
- 修改 `programbench`：新增3个实际测试函数片段；逐条说明命令、断言及检查范围，特别指出隐藏文件测试没有断言stdout触发次数，避免将注释当成已验证行为。4函数均未执行。
- 该批净增14条案例；逐条匹配本轮官方文件后采用。
- 编译校验发现 ProgramBench 新记录将可选 licensePath 写成null，已立即改为同一原始许可文件路径；不放宽schema。

### 第六批：固定版本终端任务和可验证约束

- 修改 `terminal-bench-2-1`、`terminal-bench-4`：各新增3项不同任务的完整官方instruction.md，并把原先的DNA/布局配置拼接片段更换为对应固定版本单文件全文；各条保留真实输入路径、交付格式、限制和缺附件边界。2.1新增Cython/棋局/财务文档，4新增CAD/Coq/跨文件匿名化。2.1与4的固定根Apache-2.0许可已保存。
- 修改 `ifbench`：原key=5核验一致，新增1/17/19/22/42五条完整prompt及原kwargs、instruction_id_list；展示关键词频次、数字数量、多个约束及词数范围，未编参考回答，数据许可ODC-BY-1.0与代码Apache分开。
- Git只读ls-remote核实Terminal v3.0.0→2b0442c、v4.0.0→452bf30；v3当时根目录未包含LICENSE，未把v4许可文件写成v3原有文件，该边界继续单独核查。
- 该批净增11条案例，类型检查随批执行。
- 校验发现新增许可文件名带点号不符合项目既有路径规范，已改为 apache-2-0.txt 并同步案例引用；不修改或放宽路径规则。

### 第七批：完整长上下文、真实图表及版本边界

- 修改 `mrcr`、`mrcr-v2`：分别新增2/3条完整原记录，旧prompt/queries/answer恢复官方全文，移除混入raw的中文省略说明。前者为本轮HF响应快照，后者固定GCS generation；源消息JSON字符串、原字段类型与标注答案均不改写。园艺例实际是第二篇故事，已修正初步解析中的“第一篇”。
- 修改 `mmmu`：修复旧options漏美元金额前缀，新增2条完整会计任务字段和真实image_1图。新增 `content/assets/images/mmmu-dev-accounting-2.png`（58357字节）、`mmmu-dev-accounting-3.png`（54776字节），哈希逐字节匹配，不重画；题面与表格公司名不一致也如实说明。
- 修改 `livebench`：补Zebra和空间推理2条完整公开Parquet记录，官方ground_truth保留；旧Web of Lies的2025-04-02移除日期明确为历史成员。
- 修改 `terminal-bench-3`：旧复合片段更换为v3固定指令，补3项原指令。SATB是音乐转谱而非语音转文字，解析已纠正；当前v4 Apache-2.0与v3当时无根LICENSE分开说明，不伪造历史许可。
- 该批净增12条案例。导入辅助在正式写入前用项目完整entrySchema校验内存对象；保留schema严格要求，不为候选错误放宽规则。

- 修改 tests/content.test.ts：夹具从真实MMLU-Pro读取样例，旧断言写死2条与多案例收录冲突；改为核对原entry的实际样例数，继续保留第二条目为0及目录无sampleSet/raw的断言。变更只修正测试假设，不更改生成逻辑。

### 第八批：代码任务、论文rubric与公开职业任务

- 修改 `deep-swe-v1-1`：新增ABS模块加载、Bandit污点检查、FastAPI弃用头3份完整指令；旧ts-pattern固定commit实际重新取回且逐字匹配。依据PROVENANCE中明确的DataCurve原作者任务规格Apache-2.0范围，保留原文，不执行其中建分支/提交命令。FastAPI解析描述该题规定行为，不把题内RFC写法改称通用规范。
- 修改 `paperbench`：补三篇论文完整所选rubric子树，保留公式、权重、null类别与嵌套；旧APT叶子只检查RoBERTa载入，纠正旧解析引用错误ID和扩大含义。附作者MIT许可，论文/实验附件不复制。
- 修改 `mind2web`：增补官网查收据、往返航班、信息检索3条demo，明示无数据行/split，不转发README限制的解压文件或浏览器轨迹。
- 修改 `gdpval`：完整220行实际读取核验后，选3个真实职业任务ID展示必要连续段落（租赁指南、分拣流程图、品牌收集表），不将180字符中断字段冒充完整prompt，不推定缺失的数据许可；旧网页电缆案例与HF行未强行映射。
- 修改 `officeqa-pro`：新增论文UID0005的真实连续短语，保留PDF抽取换行，去掉编辑添加的Question/引号标签；不导出gated CSV或补答案。
- 新增 `paperbench-mit.txt`、`deep-swe-original-apache-2-0.txt` 原许可文本。该批净增13条原始任务、评分配置或公开例题片段。
- 预导入完整schema校验拦下OfficeQA候选的未知type和recordSha256字段，已改为既有record类型并将哈希保留在证据文件；校验通过后才写入该批案例。

### 第九批：情绪对话、写作要求、表格任务与识别虚构前提

- 修改 `eq-bench-4`、`creative-writing-v3`、`longform-writing`、`spreadsheetbench-v2`、`bullshitbench-v2`、`skillsbench`，分别新增4/4/4/2/3/3条，净增20条（全站411条）。恢复旧开场、提示、任务正文与源换行，不把编辑说明混入raw。
- Creative Writing保留基础<SEED>而不伪造展开值；续写例仅引实际写作指令，未转载前置故事。Longform README明确MIT，Creative/EQ的所选数据许可未确认；分别按实际来源标注。
- BullshitBench保留完整问题和官方nonsensical_element，SkillsBench保留原任务正文和格式示例并说明其不是实测答案，未执行其中命令。SpreadsheetBench补官网完整Instruction原句，工作簿未复制。
- 新增 `longform-writing-license-notice.txt`、`bullshitbench-v2-mit.txt`、`skillsbench-v1-1-apache-2-0.txt` 原许可/声明；检索SHA仅存档在证据，不混入严格展示schema。

### 第十批：恢复旧题原文、原始图像与更多任务类型

- 修改MathVista、OmniDocBench、SVGBench、Short-Story、Agents’ Last Exam、AA-AnalystAgent、MMMU-Pro和Arena Vision八项，净增33条（全站444条）。每条raw独立对照本轮原始响应；旧MathVista恢复完整问题，ALE恢复被改写summary与taskPrompt，AA补回题干末尾的舍入要求。
- 新增MathVista的CLEVR-Math原场景图和MMMU-Pro三幅原图，实际查看后逐字节保留；MMMU-Pro水库图最后表头670与题干700的差异如实说明。原图不重画，图中拼写/值不擅改。MathVista其余上游媒体未镜像，不以少数图像的许可外推全部题库。
- OmniDocBench只取四条短标题的真实布局标注，不复制第三方整页；原page_no=1644与文件名后缀46分别保留。Short-Story新四例恢复各自完整十项叙事元素，纠正初步候选把Timeframe写成Setting、混入另一题场景的解析。
- SVGBench采用8个不同主体的真实API提示；Arena Vision补8个公开分类提示并说明缺少配图。ALE三项新业务任务保留完整taskPrompt及CC BY 4.0数据声明；新增许可证文件agents-last-exam-data-cc-by-4-0.txt。AA两公开参考值不冒充整套私有答案。

### 第十一批：真实数学题、棋局与完整软件问题

- AIME 2024/2025、MATH-500分别新增3/2/2道不同题；重复的首题合并到原ID，旧题被截断的条件与官方短答案原值恢复，未复制解答。AIME2025九人冰淇淋题按三种口味人数严格递减的实际条件解析，不沿用初步错标题。
- Chess Puzzles新增3个完整FEN与官方target；从48,757,423字节的公开.eval压缩包只解析任务字段，不复制模型输出/推理。按FEN修正g7/g8为黑车，黑王在e8，不采用初步候选的错误棋子解释。
- FrontierSWE V2新增3项真实任务首段；SWE-bench/Verified/Pro/Multilingual/Rebench各新增3条，恢复旧完整problem_statement并保留Pro要求/interface与Rebench原meta/license_name。对应base_commit的Astropy、Druid、NodeBB、Spectree、Sepal UI原许可分别保存；评测器许可、数据卡和上游issue权利不混为一个结论。
- 该批净增28条（全站472条）。原始诊断中的示例代码是题目输入，未执行；没有将修复补丁或评分当成原题。

### 第十二批：公开专业预览与真实工具/游戏任务

- BioMysteryBench新增preview v11全部5条原始任务行，保留官方rubric、allowed_domains和human_solvable原值；v11替换题目边界明确，发布文章原例单列。新增其CC BY 4.0原许可，不复制生物数据附件或受控90题集。
- Finance Agent v2补6种public.csv问题，Arena Creative Writing补4种官方短提示；原字段与题目完整保留，均不编造答案或映射私有计分行。
- Toolathlon补2份实际任务并恢复旧Alita完整正文；LHTB补2048/对弈2任务并恢复旧LangChain全文，新增Apache原许可。所有任务只作为数据读取，没有执行命令、玩游戏或安装依赖。
- Excel-EMB完整核对scratch/template指令后仅补同题变体说明和固定入口，保持1条案例，不将初始化模式重复计题。
- 本批净增19条（全站491条）。

### 第十三批：法律、税务公开题与作者任务配置

- Harvey LAB补CIM买方分析与诉讼特权审查2项，旧并购题补回完整red-flag-tracker交付要求；固定v1.0原task配置和MIT许可保存，事项附件与评分材料未镜像。
- Tax Agent Bench、Vals Legal Research各新增4条并补全旧P-001。采用实际父级dataset/suite版本及tests嵌套结构，原问题完整保留，未把新建wrapper当源字段，也不把旧首题算成新增。两组public sample均明确不计分。
- 逐题中文解析核对实际人物、时间和交易事实：法律P-001妻子是美国公民，P-005为融资租赁；税务P-002是2023收购在2025触发earn-out。仅解释题目任务，不编造法规答案。
- 本批净增10条（全站501条），新增Harvey v1.0 MIT原许可文本。

### 第十四批：数学公开面板、代码输入与来源通道补证

- FrontierMath三项合计补5个页面案例位置，保留共享样题页实际Problem HTML和数学条件，恢复旧例原文；不编造固定v2行号，不把母项/版本的相同题计为不同题库。
- CyberBench补OpenSC公开摘要；LiveCodeBench补3条完整实际question_content（含官方输入输出示例），纠正“恰好加一次”被写成“最多一次”；LiveCodeBench Pro补2个论文示例，采用HTMLParser按精确SVG元素边界保存每题源码，排除后续其他题和模型分析。
- HLE补主页Classics转写例（原图未镜像）；MirrorCode补3个原命令，并纠正-j为年内日序号而不是儒略历。MysteryMechanism补2个冻结公开例，原始HTML替代自造JSON字段，旧官方公开示意公式来源逐项核对保留。NL2Repo补3类start.md真实请求。
- FrontierCode只恢复同一公开任务原面板，不将指南或运行标题当新题。RWS旧句经独立web工具在官方2026-08-24新闻全文核实，curl空响应不再被误判为原文不存在；修正为语法判断任务，并补论文明确非live探针。
- 本批净增21条（全站522条），新增MirrorCode MIT原许可；每个新增/更正raw均能在原始响应、解码字段或精确源元素中定位。

### 第十五批：纠正同名混用、完整研究指令与第三段真实音频

- NC Bench撤回误置的IBM Natural Conversation basic-0，明确它不是Novelcrafter写作评测；完整原样例另存docs/research/evidence/2026-10-19-withdrawn-nc-bench-example.json。替换为Novelcrafter三个官方run的真实输入片段，源HTML实体/换行保留，不复制模型作品；清除错误IBM许可/入口，目录身份保持不变。
- GeneBench-Pro补4种公开包问题并保留实际任务全文、模板与元数据；synthetic-data声明与题面real experiment措辞并列说明，不伪装真实临床数据。
- WANDR补2份不同研究任务并恢复旧完整instruction；采用Apache作者正文，结果、外部网页和测试未复制。
- Small Overlapping Speech补clip_002真实音频与完整ground_truth。旧clip_000/001的audio_file是原生字段，已经与固定官方100行JSONL逐对象核对相等；不能因HF Rows解码列叫audio就错误删除它。
- 本批新增10条、撤回1条错误关联，净增9条（全站531条）。

### 第十六批：真实偏好任务、动态题面与写作输入

- Arena新增3条真实投票任务，保留prompt原JSON字符串类型，说明winner表示该次偏好而不是题目正确性，未复制两模型回复。Arena-Hard V2补4条原问题，修正初步取行错位带来的其他题解析。
- OpenVibeEval通过官方详情页Prompt Text标签读取并存档2条完整任务输入；静态HTML不含动态面板，不能因下载页面未见题面就认为官方未公开。仪表盘题没有单HTML约束，游戏题才有。
- ToneBench恢复同一旧Script 9原文，并补2个不同输入；TubeLab恢复PFOA原卡片HTML，补JFK卡片，作者页面本身的截断不续写。新增共12条（全站543条），两条旧例纠正。
- clip_002媒体来源改为固定版本原MP3；本地352557字节与官方响应SHA-256一致，未转码。旧两段音频的本轮检查范围单独说明。

### 第十七至二十批：原案例逐项纠正与交互/专业案例补充

- 恢复OpenVibeEval原Digital Garden完整题面；BrowseComp-ZH按实际渲染论文Figure 1逐字核对两条中文题目和公布答案，新增影视题，旧艺术题纠正错字；视觉转录证据与机器文本响应匹配分开记录。
- Terminal-Bench-Science三条完整Hub instruction按实际响应保存，新增2条并替换旧概述；注明各Hub修订/version与固定0.1.0归档不同。Arena-Hard旧例只保留真实连续提示前缀，剔除截断字符串冒充完整字段的问题，不镜像嵌入的第三方AoC整题。
- BabyVision补6种公开视觉题；RULER补4种作者表格示意；ScreenSpot-Pro补2条native标注，旧Blur Dissolve修正为源ui_type=text，bbox不改。GAIA恢复真实A4.T1表片段；EBR、OSWorld2、ARC3、Vending、MLCR逐项去除自建标签/跨块拼贴，恢复能在源响应定位的连续原文。原图、完整环境、回放帧或病历未附时逐题明确。
- Roboflow通过官方页面逐个展开5个控件，实读题目及标准值，新增4条并补全旧图纸题；静态HTML未含动态控件不能作为未公开的判断。答案分别保留1、1/2、2.742、left、10，未猜测缺图条件或图纸单位。
- LongBench补QASPER/2WikiMQA/TREC-E三条，保留原input/answers/元数据并注明未复制context；旧Multi-News的input实为空，改用真实context连续25词短引，保留原换行，不能把上下文句子改名为input。
- τ³-Banking补2种用户情境并替换旧期望动作片段，完整保留作者id/user_scenario/user_tools/required_documents原值和层级；按根MIT保留Sierra归属及原许可，第三方知识正文未复制。MedScribe纠正为先出现的Doctor首轮，未编患者对话或SOAP答案。
- LifeSciBench恢复旧空间转录组题实际连续片段，补官方AAV9网页演示；不采用只有五词通用开头的弱候选。AA AutomationBench补2种公开工作流并把旧Finance例改回真实请求，657私有题未公开，Zapier许可不外推至AA网页。
- 本段净增27条（543→570），每条新增/纠正均以正式采用前的源匹配或单独视觉证据核查；各批严格TypeScript检查通过。

### 最终来源复核与归档

- 新增完整156项逐项报告及526条当前原评测展示记录的来源/原值SHA-256证据；全站573条，新增380个展示位置、撤回3条，净增377。共享版本/成员、论文示意和未配齐输入明确说明，不算作独立新题库。
- 剩余旧例逐条补核：AA-Briefcase旧全文、AA-Multilingual固定Parquet17字段、MathArena额外offset响应、Rapidata历史Parquet prompt列、τ-bench AST和Short-Story元数据分别核对；两版Apex只有历史verifier线索，当前响应未重核，显著标注。
- GDP.pdf撤下无法确认的旧炸锅例，改为CC BY 4.0论文Table5三条真实task sketch；Design Arena旧tournament归档并改为unverified入口，不断言其虚构。FinBenchmark旧题恢复全部四选项，GDPval/OfficeQA/SpreadsheetBench/BrowseComp去除标签拼贴，MLCR另补两段实际公开问题。
- 所有原156项补充具体取样结论、公开/私有/访问/版本边界和2026-10-19核验日期；原发布日期、身份、版本、品牌不改，复合指数继续复用真实成员。未知许可状态不外推授权。

### 最终验收与收尾

- 测试夹具：`tests/sample-origin.test.ts`显式构造无选项的record片段，避免FinBenchmark恢复真实四选题后被首条题型偶然影响；未知许可下的选择题/媒体限制保持不变。`tests/content.test.ts`按真实样例数核对，不再写死MMLU-Pro为2条。未放宽正式内容schema或新增前端查看器。
- 自动检查：`npm run validate`通过215项、573条展示记录和19份发布资料；严格TypeScript通过，46/46全量测试通过，生产构建生成221个路由并核验220个明确静态页面及Pages 404。保留既有Vite包体积提示，未调整依赖或部署配置。
- 真实浏览器：原156项逐页完成1280px桌面和390px手机检查；案例数量、最后记录、Logo及整页宽度正常。桌面逐项核对最后一条raw显示值，百万字符记录分段读取后哈希一致，原始文本区高度保持540px内滚动。实际验证第10条切换、答案重置与原始数据按钮；指数借用成员案例、内部未公开和未核实入口显示正确，控制台无警告或错误。
- 媒体与附件：8张现有/新增原图实载正常；新增clip_002实际播放并推进至7秒，无媒体错误。原ground_truth记为21.792秒，浏览器MP3容器显示21.892375秒，分别保留实际值。新增11个媒体/代码原文件与32份许可文本共43个资源均HTTP 200且逐字节一致，未执行CadQuery或题内命令。
- 报告与证据：`docs/research/2026-10-19-legacy-benchmark-sample-audit.md`保存156项旧→新与来源/边界；`docs/research/evidence/2026-10-19-legacy-sample-provenance.json`保存526个原有评测当前展示位置的来源及raw规范化哈希；两份撤回/未核实归档保留原对象。最终检查记录与桌面/手机截图位置见本地候选目录`verification-summary.json`。
- 范围保护：68个受保护文件哈希一致，包含上一轮59项和既有README/品牌/发布资料/查看器；原156项的id/name/kind/publisher/year/version/brandIds均与基线一致。本轮不更新发布身份或品牌，不把检查日期误写成发布日期。
- 清理与交付：仅启动临时生产预览4187用于验收，现已停止且端口无监听；未启动开发服务。视口已恢复，本轮临时来源/预览标签已关闭。暂存区为空，未提交、未推送或部署本轮改动；保留原有推广和技能文件修改。


## 2026-10-19 — 发布评测扩充与真实案例补核结果

- 授权与范围：用户明确要求推送Git。本次在`main`提交并推送本轮官方评测收录、真实案例、品牌/附件、最小展示支持及相关研究文档；以显式文件清单暂存，保留README、推广素材、技能配置等既有未提交改动。
- 提交组织：评测及真实案例、Logo、原始附件与许可、GDPval-AA引用修正、xlsx附件校验和复合指数空样例提示为一组；近半月官方来源研究、严格复核、逐项收录/案例报告及本更新记录为一组。无需改工作流，沿用`main`推送触发的Pages自动构建与部署。
- 发布门槛：正式目录215项、样例196条（新增47条），前一轮严格TypeScript、45项测试、生产构建及59页桌面/手机检查均通过；发布前再次核对暂存差异、实际远端分支和内容校验。只有对应推送SHA的Actions构建/部署成功、线上数据与本地发布文件核对后才报告部署完成。
- 原文空白检查：暂存检查仅发现AgentHarm与b3两份官方LICENSE原文各有一行行尾空格，源响应及SHA-256与取证原文件一致，因此保留原文字节；将这两个逐字复制文件单独登记，其余提交文件的`git diff --cached --check`通过。未跳过Git hook或改写全局Git设置。
- 文档格式：`docs/research/2026-10-18-model-release-audit-media.md`仅去除文件末尾多余空行，研究正文、官方来源和证据内容未变。
- 已完成发布：内容提交`5c73407c8d563004b86f3c503bdb785cdc6f20b7`、研究文档提交`86999fd7d90d04f8185e3b6b87c6e685059f71d0`正常推送`origin/main`，远端SHA核对一致。对应[GitHub Actions 39201521277](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/39201521277)的build/deploy均成功，部署于北京时间2026-10-19 12:51:45完成。
- 线上内容核对：47份样例JSON、9个真实附件、30个Logo和12份许可文件共98个资源均HTTP 200，与实际发布Git版本逐字节一致；两份Full-Duplex JSON及八份许可相对Windows工作区仅有CRLF→LF归一化，JSON字段和值一致。工作簿、音频与图像字节保持一致；命令行直连受本机网络影响时使用现有本地代理读取，没有修改网络配置。
- 线上页面验收：逐页检查59个详情页，47项原始记录与正式数据一致，解析与Logo正常、无整页横向溢出；390px手机抽查LoCoMo、Finch和Full-Duplex正常。Full-Duplex两段语音实际加载/播放，时长4.72/4.70秒，无媒体错误；首页显示215项评测、196条真实样例，浏览器控制台无警告或错误。
- 交付证据：本轮候选目录保存`published-actions-verification.json`、`published-committed-verification.json`、`published-browser-checks.json`、手机/音频记录；可视化目录保存`2026-10-19-published-benchmark-catalog.jpg`正式站点截图。78个排除发布的本地文件哈希不变。本验收日志单独提交后会按现有工作流再次构建同一应用内容，最终流水线另行核对；没有启动本地服务。

## 2026-10-19 — 逐项补核59项的官方真实数据与样例

- 原因：用户指出上一轮新增59项只有定义、入口和“未附样例”，没有完成网站核心的真实数据展示与简短解析。此次以真实第一方记录为依据，逐项实际查询HF数据文件/真实rows、官方仓库任务、加载代码及文章/论文已公开案例，不从本地测试夹具或站内空状态推断官方无数据。
- 范围与原则：沿用现有sampleSet、原始数据tab和媒体展示；能拿到已公开真实记录的就保留原字段、嵌套与值并配小解析，长输入/缺附件仅明确节选。内部/私有全集仍单独查公开代表案例，未知或访问受限需记录实际请求、来源和具体障碍，禁止编题或用一般方法说明充当样例。指数复用已明确成员的真实案例，不伪造独立题目。
- 准备与证据：`artifacts/candidates/2026-10-19-real-sample-audit`锁定59项、保存当前条目快照与哈希，分三组用GPT-6 LUNA整理原始源响应、记录定位和许可依据；主任务核对后才采用。不调用网页端GPT，不启动开发服务，不提交推送或部署。
- 首批实际补充：Harvey LAB-AA v1.1税务来源/提交/重大幻觉判定、Pronunciation Robustness两处St.的独立发音标注、Speech Agent Arena官方牙科预约场景；均保留真实短片段及中文解析，纠正将改写句当原文、将两种发音当任选的问题。Vals Index按官方v2公式完整登记七个组成项，复用成员真实案例，不增加指数独立题。
- 附件支持：`src/content/schema.ts`仅给既有file附件增加xlsx扩展名，继续复用`SampleMedia`下载组件；`docs/LOCAL_SAMPLE_IMPORT.md`说明原始工作簿及HF完整rows与revision溯源区别。用于展示Finch实际输入及参考工作簿，不新增编辑器、不转换原始文件、不执行公式。
- 核心样例：新增19项真实案例，逐项采用清单见本轮`core-adoption.json`。GraphWalks保留完整有向图、`answer_nodes`与源内计数字段；LoCoMo保留问答/证据会话及相对日期解析；LongMemEval保留oracle三段原会话，明确非完整干扰历史；LegalBench保留hearsay分类；MemoryArena保留原`questions/answers`并说明答案字段含生成响应；PersonaMem-v2保留偏好线索及正误候选。Finch提供原始输入/参考xlsx，并实际读取参考表的核对公式；ChartQAPro提供原图。其余安全、代码、视频与健康案例分别注明控制集、官方演示、文本标注或配置示例边界。JBB修正为judge_comparison真实来源；SWE-Atlas未获完整再分发许可时仅保留真实标识/操作节选与任务解读，不把自写答案当原始参考回答。
- 额外公开例证：CWE-bench官网公开BlurHash解码器训练示例及8个真实输入，明确不是120道私有留出题；Riemann展示原图中的真实公式/数值条件节选及解读，完整原图保留出处链接，不冒用论文CC BY许可覆盖独立题图。首次整批校验暴露b3样例标题遗漏，已立即补齐再编译。
- 专项与版本：补齐20项专项真实记录及AIME 2026、SciCode-Verified、SWE-bench Pro v2 Hard三项真实案例；API-Bank使用原始JSONL，ToolSandbox保留真实场景源码，PinchBench保留原任务及内嵌CSV，WebArena-Verified保留任务JSON与目标。SPEED的Go/27与固定HumanEvalPack Parquet逐字节一致并按上游MIT展示；BRIGHT改用examples配置并记录Stack Exchange原作者及CC BY-SA4归属，检索目标用真实gold_ids。Full-Duplex保留两份JSON和两段WAV；MAEB精确映射BirdCLEF成员、核对iNaturalist录音作者isa_piga及CC BY-NC；MIEB-lite排除错误Caltech101映射，采用确属lite的RESISC45标注，未复制许可未知原图。SWE-MM仅展示任务文字与原图出处，不将第三方截图许可推作已确认；τ-Voice展示任务与语音配置而非波形；SWE-Context明确base与related缺口。
- 59项结果：47项各增1条真实记录/具体官方案例，样例149→196，目录215项及19份报告不变；6个复合指数不造独立题，3项直接复用composition成员案例，PSI/Jev/AA Cyber分别提供明确成员或上游入口及实施差异；其余6项保留具体缺口（2项gated、4项Meta内部评测未找到可归属题目），不借旧版/能力演示补位。逐项来源、ID/split和边界写入`docs/research/2026-10-19-real-benchmark-sample-audit.md`，最终采用清单为本轮`final-adoption-manifest.json`。
- 一致性复核：完整读取59条后清理候选工作台措辞；多源JSON/JSONL保留独立来源并将主链接指向包含各文件的官方目录。CWE/Riemann的数据访问改为“部分公开”，同时明确全集私有；Riemann官网图版本未标，不冒称论文v1快照。原始字段不会因编辑文案而改值，旧149条样例继续保留。
- 最终来源复查：`full-duplex-bench.json`移除误混入的MTEB总览链接，明确原始数据栏仅展示`output.json`的`text/chunks`对象，`pause.json`和`output.json`分别作为原文件附件；修正旧说明中“raw依次保留两个JSON”的错误表述，没有改动原始数据或媒体字节。修改后严格TypeScript编译通过。
- 手机媒体说明：实际播放两段Full-Duplex WAV并展开作者转写，确认时长4.72/4.70秒、媒体无解码错误。将会在手机中被截断的64位哈希说明缩为语音用途/时长，完整源文件哈希继续保留在本轮证据中；未改通用组件或媒体文件。
- 最终验证：内容校验通过215项、196条样例和19份发布资料；严格TypeScript通过，45项既有测试通过，最终生产构建核验220个静态页及Pages 404。沿用已有Vite大包提示；未调整依赖、构建或部署配置。逐一检查59页1280px桌面与390px手机布局，47项原始数据栏与正式JSON值一致，解析及Logo正常，无整页横向溢出；16个已提供参考答案实际展开并核对原值，指数与受控/未核实案例状态显示正确，控制台无警告或错误。
- 附件及下载：9个新增附件及12份许可文件通过实际HTTP读取并与本地字节/取证副本哈希核对一致；4段音频可播放且无解码错误，ChartQAPro图像627×442正常显示。Finch输入通过页面真实下载，79,613 bytes及SHA-256与官方源文件一致；没有运行工作簿公式、模型、训练、benchmark任务或PoC。
- 基线保护：原有156项及149条样例、brands/releases、README/宣传SVG和既有DetailView修改均与本轮开始的字节哈希一致。59项ID、名称、发布日期、年份、版本和品牌归属未变；本轮应用代码仅给schema已有附件增加xlsx扩展名，没有增加重复展示模块。
- 验收与收尾：本轮候选目录保存完整逐项清单、来源响应、哈希、浏览器/媒体/下载记录和`verification-summary.json`；Codex可视化目录保存原始JSON、Finch下载及手机音频三张实际页面截图。已恢复视口、关闭检查标签，核对命令行后仅终止本轮4181预览PID23660，确认进程退出和端口释放；未启动开发服务，未调用网页端GPT，未提交、推送或部署，保留其他既有工作区修改。



## 2026-10-19 — 收录官方评测、机构评测、复合指数及版本

- 用户授权范围：严格复核确认的40项基准、8项机构评测、6项复合指数及6项已有系列版本/实施；共60项，不含另列的传统数据集或未确认候选。
- 原则：沿用单条JSON、共享品牌和现有详情页，不编造样例、日期、题量、数据字段或许可；指数、内部与未公开情况分别说明，版本不覆盖母项。
- 正式收录：新增59个 `content/benchmarks/*.json`（40项基准/套件、8项机构评测、6项复合指数、5项已有系列版本/实施），逐文件清单、日期依据及标识对应见 `docs/research/2026-10-19-official-benchmark-catalog-expansion.md`。补充任务契约、已披露规模/真实字段、指标、访问与许可、版本差异和一方资料，不创建任何新sampleSet。
- 去重修正：`content/benchmarks/gdpval-aa.json`补充NVIDIA Bolt报告摘要的GDPVal v2简称与Figure 5/Table 7的GDPval-AA v2具名引用；不另建独立GDPVal v2，不推断AA v2与v2.1相同。旧复核中的Jet名称更正为Jev，按社区公开复现榜0.3记录，不冒称TypeSafe/Hugging Face官方榜单。
- 品牌素材：`content/brands.json`登记30个项目、发布机构或正式维护账户标识；新增对应 `content/assets/logos/*` 原始素材，59条均关联可用标识。对无独立Logo的项目注明账户/机构归属，不生成Logo。SWE-ContextBench原GitHub头像全白，改用作者正式HF数据账户实际显示的SVG标识；JailbreakBench白色Logo配置深色底，宽版Full-Duplex-Bench使用已有wide配置。
- 日期边界：57个新增条目有YYYY-MM-DD，并说明是论文首投、公开版本提交、正式公告或模型卡披露版。Coding Agent Index v1.5只披露2026年9月、Pronunciation Robustness未找到日级公告，两者不填假日期，版本文字明确说明；AA Speech-to-Speech固定v1.0首次公开定义日，后续v2.0的日期缺口另述。
- 本轮证据：在 `artifacts/candidates/2026-10-19-official-expansion` 保存授权清单、三批候选、日期页面、标识原图/哈希、采用清单与基线哈希；GPT-6 LUNA整理及交叉描述证据，主任务复核采用，未调用网页端GPT。
- 显示修正：`src/views/DetailView.vue`仅在指数确有组成项站内样例时提示“下面展示真实案例”；没有样例时提示通过组成项查看官方入口，避免空样例区作出不实承诺。JobBench发布方缩短为Meta模型卡披露；OSWorld2.1、SWE-bench Pro v2-Hard、SciCode-Verified改为实际作者/机构仓库样例入口，不因本站未转载而标为原题限制公开。
- 身份与访问复核：清理EVA-A/EVA-X指标、SWE-ContextBench Lite Related子集及未证实τ²-Voice同义映射；SWE-ContextBench采用论文v3的2026-05-06日期，与1,100基础/376相关任务一致，v1日期另述。指数无独立题集与私有组成项分别解释；Speech Agent Arena的完整样例入口、PLawBench数据入口未确认时标为未知，不凭未转载推定发布方限制。
- 最终验证：内容校验、严格TypeScript编译、45项既有测试与生产构建通过，目录156→215条，原有样例149条及19份发布资料不变，构建核验220个静态页面及Pages 404。保留既有Vite大包提示，没有调整依赖或构建配置。新增研究报告已运行Prettier，Git差异空白检查通过。
- 实际页面：逐一检查59个新增详情页的390px手机与1280px桌面布局，另回归MAI Held-Out Code、ZeroBench Main；所有标识加载、日期/内部与未公开提示正常，无整页横向溢出，控制台无警告或错误。复查指数有/无真实组成案例两条显示分支，目录别名与年份搜索正确，“复合指数”独立返回本轮6项。
- 验收证据：`browser-checks.json`、`browser-search-checks.json`与`verification-summary.json`保存在本轮候选目录；Codex可视化目录保存`2026-10-19-benchmark-expansion-desktop.jpg`和`2026-10-19-benchmark-expansion-mobile.jpg`。161个基线原始字节哈希仅GDPval-AA与brands变化，旧155项、README/推广SVG、releases未变；GDPval-AA原样例结构与HEAD一致，30标识与原取证副本SHA-256一致。
- 收尾与影响：恢复浏览器视口和外观、关闭本轮检查标签，并终止4181生产预览进程40476；未启动前后端开发服务，未调用网页端GPT，未提交、推送或部署。应用代码仅修改上述空组成样例提示，不改样式、依赖或部署流程；保留其他既有工作区修改。

## 2026-10-19 — 按官方机构来源严格复核模型与评测漏项

- 原因与原则：用户质疑广泛发现清单是否混入个人练习模型或随意自编评测，要求重新确认实际漏项。按最简、第一方来源、身份去重与如实披露原则复核；GPT-6 LUNA只提供发布者/论文/目录证据，最终分组由主任务决定；未调用网页端GPT。
- 新增 docs/research/2026-10-19-model-publisher-recheck.md、2026-10-19-core-benchmark-recheck.md、2026-10-19-specialist-benchmark-recheck.md：分别记录33条发布者/日期事件、36个核心名称和45个专项名称的出处、定义、公开性、相邻已有项与未决信息。ChartQAPro、CWE-bench v1、Riemann-bench、Full-Duplex-Bench等补回原发布者/论文来源，避免只凭模型图标签判定。
- 新增 docs/research/2026-10-19-official-benchmark-recheck.md：以156项正式目录为基线，按规范身份确认40项基准/套件缺项，另列8项机构非公开或部分公开评测、10项传统数据任务；9项模型/日期边界、6项复合指数、6组已有系列版本/实施、8项定义待核分开记录，共87个规范复核记录。40项不等于本窗口新发布的40个benchmark，58项也不合称新公开题库。PinchBench明确为Kilo支持的行业/社区项目，不冒称同行评审基准。
- 模型边界：严格主名单保留29条官方发布/披露记录，合并同次型号为27组事件。Step5、SemanTok按首次披露日期边界另列，Voxtral Arabic首次可用日仍待核，Iris保守移出重点统计但不定性为虚假或个人玩票；社区LoRA/量化不算新基础模型，MAI仅为研究披露。
- docs/research/2026-10-18-model-release-benchmark-coverage.md：顶部增加更正，明确33条型号、129份图片、300条引用是广泛发现快照，以新复核为准。
- artifacts/research/2026-10-18-model-release-audit/recheck/：新增三份证据JSON、strict-coverage.json/csv、静态HTML表、报告副本与build-recheck.mjs。每个确认项保留基准定义来源和合格模型引用；别名/复合安全表合并，版本差异独立记录。build-gallery.mjs及生成index.html仅在顶部增加严格复核入口与计数说明，原图/原表继续留存。同步汇总副本和原下载ZIP，避免旧包遗漏更正。
- 静态检查：87个规范身份唯一、分组合计一致，所有确认项有定义及合格模型引用，395个本地HTML资源/文件链接有效；129份原图SHA-256均未变，原始33/129/300计数不变。两个研究脚本语法检查通过，Git差异空白检查通过。ZIP重建后逐文件CRC检查通过。
- 显示边界：浏览器安全策略拒绝自动打开file协议本地页面，本轮没有绕过策略或声称完成浏览器显示回归；仅完成静态核验。原有截图/HTTP验证属于上一轮，不用来替代本轮验收。
- 影响与收尾：正式content、src、tests、scripts及部署配置均无本轮差异，目录仍为156项。仅研究文档和离线取证材料变化，未自动收录、提交、推送、部署或启动服务；保留README、推广素材及其他既有工作区修改。

## 2026-10-19 — 近半月模型发布成绩图与评测目录覆盖核查

- 原因与范围：用户要求围绕 2026-10-18 检索近半月新模型，收集官方发布页的 benchmark 图片、逐图阅读并检查漏项。发布窗口固定为 2026-10-04—2026-10-18，跨至 10-19 凌晨完成取证；遵循最简、第一方事实与未披露内容保持未知的原则。
- 研究文件：新增 `docs/research/2026-10-18-model-release-audit-china.md`、`2026-10-18-model-release-audit-global.md`、`2026-10-18-model-release-audit-media.md`、`2026-10-18-model-release-audit-specialist.md`，分别保存国内、海外、媒体/专项及决策/代码补漏证据；新增 `2026-10-18-model-release-benchmark-coverage.md` 汇总精确日期、来源、遗漏、已有版本、名称待确认和检索缺口。
- 本地证据：`artifacts/research/2026-10-18-model-release-audit/` 保存四组 manifest、官方原图/SVG、官方 PDF 与渲染页、官方网页区域截图及源页面；`audit.json` 合并逐图元数据和 SHA-256，`coverage.csv` 保留逐次引用的名称/版本/工具/子集/框架条件与目录判断；`index.html` 是可离线打开、搜索和分组的图册。`decisions.json` 记录主任务的名称/版本判定，`supplements.json` 保存附加视觉证据，`build-gallery.mjs` 仅生成本地研究交付物，不进入站点构建。
- 主要发现：PostTrainBench、LABBench 2、GraphWalks、多项记忆/法律/语音/嵌入/决策任务等目录未覆盖；OSWorld 2.1、SciCode-Verified、GDPVal v2、SWE Bench Pro v2-Hard、AIME 2026 及 Harvey LAB-AA 存在版本/实施差异。纠正 IFBench、AA-LCR、Terminal-Bench Science 0.1、Finance Agent v2、HealthBench Consensus 等误报风险；Apex/CMB/未标版 Vibe Code Bench 继续保留不确定性。图片文件名的 v3、bbox 和 Finch 不冒充正式版本号。
- 日期与读图边界：区分初发、权重公开、GA、仓库创建、研究披露和产品提速。较早的 OpenAI Sol/Luna 博文图、Step 5、SemanTok 单列关联或日期边界，不与当期分数混算；Voxtral Arabic 仅证实仓库创建日期。Mistral 法律图 404、Step 完整评测页超时、未发现图表及尚未确证线索均如实说明。官方内部评测/延迟/价格/组合指标不伪装成独立公开题库，不编造样例或分数。
- 验证与影响：四份 manifest 和合并 JSON 可解析；图像解码/原始 SVG XML、路径与内容校验另见交付清单。使用临时本地静态图册服务检查图片加载、搜索与分组，结束前关闭标签和该临时服务。仅研究资料/日志变动，不修改 `content/`、`src/`、测试、依赖或工作流，因此未重复运行应用编译/业务测试。没有启动前后端开发服务，没有调用网页端 GPT，没有提交、推送或部署本轮研究；保留原有 README、推广素材和技能目录的未提交改动。
- 分发：仅将本次研究证据目录与报告副本打包为 `artifacts/2026-10-18-model-release-audit.zip`。该证据目录及 zip 沿用既有 Git 忽略规则，未强制暂存，也未改写 `.gitignore`。
- 最终清单：33 条型号/披露记录、129 个图像文件、300 条评测引用记录；图像数包括时间边界关联图，不等于新 benchmark 数。129 张均有实际视觉查看记录，全部解码及本地 HTTP SHA-256 核验通过。图册搜索/分组、特殊字符文件路径、xAI 三张成绩表/图加载正常，无页面横向溢出和控制台警告/错误。内嵌 SVG 脱离官网上下文无法独立显示时保留源片段，改用官方网页截图作图册预览，未改造原成绩图。

## 2026-10-18 — 评测更新已推送并通过线上显示验收

- 提交与推送：新增内容提交 `51974d8`（18 个已列明文件）及发布前日志提交 `95d593c`，已正常推送 `origin/main`；远端核对为 `95d593cf1b8c5cb79ff514ccf05c0e6843a76580`。既有 6 个界面提交随祖先历史正常发布，README/推广素材/技能配置的未提交改动继续留在本地。
- 自动部署：[GitHub Actions 39136996029](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/39136996029) 对应上述精确 SHA，build、deploy 均为 success；工作流于北京时间 2026-10-18 22:40:37 完成。此处记载实际已完成的内容发布；本条验收日志单独提交推送后会按现有配置再次触发同内容构建，最终流水线结果在交付时另行核对。
- HTTP 与资产：线上四个 MAI 详情、ZeroBench Main、AutomationBench、发布索引及两份新增 Logo 均为 HTTP 200。ZeroBench PNG 与本地源字节一致；MAI SVG 线上为 LF、本地为 CRLF，规范换行后完全一致（1897/1901 bytes），不是路径丢失或标识变化。
- 实际浏览器：公开站点首页为 156 项评测、149 条样例。搜索 Microsoft MAI 恰有四项、共用官网 MAI 图像，四项日期均为 2026年10月15日；四个详情明确内部评测、题目未公开、结构官方未公开，不生成样例。1280px 桌面与 390px 手机检查无整页横向溢出，手机四项 Logo 与标题间距为 15px，无重叠。
- ZeroBench/AutomationBench：两项截图别名搜索均唯一命中正确条目；ZeroBench v3 显示 2025年12月23日、受控访问和公开答案限制，官方 Logo 在桌面/手机卡片、列表及详情正常加载；手机明暗外观正常。AutomationBench 显示 1.0.6 与 2026年7月31日，原有公开 simple 样例加载成功。
- 发布资料：DeepSeek 2026-10-17 资料链接 10 项并保留 Apex 未确认说明、工具条件和 Pass@5；MAI 2026-10-15 资料链接四项并说明报告日期/数据披露边界。相关页面无浏览器控制台警告或错误。线上首次直达页面曾等待导航超时，随后读取确认目标页面已经成功显示，后续跳转正常；未据此修改代码或配置。
- 验收记录：桌面 MAI、桌面 ZeroBench、手机 ZeroBench 截图及核验 JSON 保存在本任务 Codex 可视化目录 `2026/10/16/01a14391-64c0-7622-bc39-139e3ee727af`，不混入源码提交。恢复临时外观及视口；本轮没有启动前后端开发服务或临时预览。
- 影响：本次收尾仅更新本日志，不修改应用、评测、依赖或部署配置；发布实现与构建内容不变。

## 2026-10-18 — 授权提交并发布评测更新（发布前检查）

- 原因与原则：用户明确授权将本次更新提交推送至 GitHub、等待自动部署并检查线上显示。遵循最简范围、保留既有历史与明确区分本机构建/实际上线的原则，不使用网页端 GPT。
- 提交范围：四个 `content/benchmarks/mai-held-out-*.json`、`zerobench-main.json`、`automationbench.json`，共享 `content/brands.json` 与 `content/releases.json`，`content/assets/logos/microsoft-ai.svg` 与 `zerobench.png`，`src/content/schema.ts`、`src/components/BenchmarkCard.vue`、`src/views/DetailView.vue`、`src/styles/detail.css`、`tests/content.test.ts`、`docs/CONTENT_MAINTENANCE.md` 和 2026-10-16/17 两份研究记录，共 18 个内容/实现/研究文件；更新日志独立提交。保留 README、推广素材、技能目录及相关文件的未提交改动。
- 分支与历史：目标为 `origin/main`（`https://github.com/WhitePlusMS/whats-a-benchmark.git`）。fetch 后本地领先 6、落后 0；e89dba6、1f3e823、6f8fe19、e456421、1433605、d0bdf75 为既有本地界面/主题/图标/字体/搜索提交，正常推送会包含这些祖先提交，不改写、不强推。
- 验证：内容校验通过 156 项评测、149 条样例与 19 份发布资料；45 项测试全部通过。以 `BASE_PATH=/whats-a-benchmark/` 和真实站点地址执行严格 TypeScript 与完整生产构建，通过 161 个静态页面及 GitHub Pages 404 检查；保留既有 Vite 大包提示。Luna 只读盘点文件与证据，主任务复核范围；无新增依赖、工作流变更或开发服务。
- 暂存检查：清理 DeepSeek 研究记录日期行的 Markdown 行尾空格，正文不变；对包括新增文件的暂存差异重新检查空白。
- 发布步骤：先提交已核实的评测/显示更新及本日志，再正常推送 main；以该提交 SHA 对照 GitHub Actions 的 build/deploy 结果，成功后实际检查公开站点。此段只记录发布前结果，部署与线上显示结果待完成后补记。

## 2026-10-18 — 核查 GitHub 推送与 Pages 部署状态

- 原因与原则：用户要求确认新增评测是否已推送并自动部署。本轮只读核对本地 Git、远端分支、GitHub Actions 与线上地址，仅补记本日志，不执行提交、推送或部署。
- 本地状态：`main` 的 HEAD 为 `d0bdf75fe9077e0c77c5e43e00c2a6b5cc68d8b6`；ZeroBench、微软四项内部评测、Logo、发布资料及相关页面改动仍有未提交文件。远端 `main` 为 `23074223169cd21e26b63b4ef695fc022007050d`，不能将本地构建通过视为已上线。
- GitHub 证据：最新 main 工作流为 [run 37898607735](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/37898607735)，对应远端上述提交。build 与 deploy 均成功，deploy 完成于北京时间 2026-10-09 15:22:46。现有 `.github/workflows/pages.yml` 配置为推送 main 后测试、构建并部署 Pages；本次新增内容尚未触发该流程。
- 线上核验：远端 `content/benchmarks/zerobench-main.json`、Pages 的 `/benchmarks/zerobench-main/` 和 `/benchmarks/mai-held-out-code/` 均返回 HTTP 404，确认本批新增条目尚未上线。公开 REST 请求遇到限流后，使用现有 GitHub 连接只读取得工作流和任务结果。
- 范围与影响：本轮仅更新本日志，无应用代码、评测内容或工作流改动；未启动服务，未重复运行编译或业务测试，保留所有既有工作区修改。

## 2026-10-17 — 核查 DeepSeek 1017 评测并补录 ZeroBench Main

- 原因与原则：用户要求确认并补齐截图中的评测。先按官方模型卡逐行对照，再核查评测发布者资料；沿用 JSON、共享品牌与发布索引，不凭近名合并、不编造样例，不调用网页端 GPT。
- `content/benchmarks/zerobench-main.json`：新增 100 道主问题 split 的条目，与 334 道子问题区分；版本为数据卡 v3，版本日期 2025-12-23，核验日期 2026-10-17。记录图文输入、答案判定、pass@1/pass@5/pass^5 区别、受控访问与答案披露/训练限制，不包含 sampleSet 或题库附件。DeepSeek 只披露 main、w/tools、Pass@5，所用具体数据修订保持未知。
- `content/assets/logos/zerobench.png`、`content/brands.json`：采用 ZeroBench 官方网页实际引用的 favicon/社交分享图，登记单一共享品牌和来源 URL，保留原始 PNG；图像未单独声明许可，不扩展为题库授权。
- `content/benchmarks/automationbench.json`：将通用 1.0 说明更新为已核实的 1.0.6，版本日期 2026-07-31，增加截图名称别名、固定提交 CHANGELOG 与方法差异证据。保留现有真实 simple 样例；不修改 AutomationBench-AA 私有实施条目或把 DeepSeek 分数记为 AA 成绩。
- `content/releases.json`：新增 DeepSeek-V4.1-Flash-1017（2026-10-17），链接 10 项已确认评测，保留 HLE 无工具/纯文本子集、TB4 Claude Code、DeepSWE Mini-SWE-V2、三项视觉评测 w/tools、ZeroBench Pass@5。Apex Bench v1.1 未确认对应 Mercor，发布卡如实注明未关联。
- `docs/research/2026-10-17-deepseek-flash-1017-coverage.md` 与 `artifacts/candidates/2026-10-17-zerobench/`：保存 11 行原表、固定修订、版本及运行条件、候选来源与证据缺口；未将基础版技术报告当作 1017 版全部配置。
- 影响：仅补充内容、品牌素材、研究记录与日志；不修改应用代码、依赖或部署配置，保留已有工作区改动。验证结果：严格 TypeScript、内容校验、全部 45 项测试和生产构建通过；156 项评测、149 条样例、19 份发布资料，构建核验 161 个静态页面及 GitHub Pages 404。保留既有 Vite 大包提示。
- 专项核对：ZeroBench 的别名唯一命中，AutomationBench 与 AA 分开，Apex Bench v1.1 不误命中 Mercor；新条目无 sampleSet 或生成样例 JSON，发布 Logo 与候选及源文件字节一致。除 AutomationBench 外，原有 154 项评测源文件哈希不变；既有 README/推广封面不变。
- 实际页面：临时生产预览 4181 检查 ZeroBench 1280px 桌面及 390px 手机详情、手机明暗外观、目录别名搜索、发布资料卡及 AutomationBench 日期/版本。Logo 加载、日期与 10 项关联正常，无整页横向溢出；手机标题与 Logo 间距 15px，控制台无警告或错误。恢复外观和视口、关闭检查标签并终止本轮临时预览；未启动开发服务、未提交推送或部署。

## 2026-10-16 — 为微软四项内部评测补充官网共享 MAI 标识

- 原因与原则：用户要求依据微软文章网页补齐 Logo，四项共用一个并检查显示。遵循最简、复用共享品牌和真实素材原则，增加官网标识及引用，并修复实际检查发现的详情标题布局问题；不更改评测内容、日期或样例。
- `content/assets/logos/microsoft-ai.svg`：从用户指定官方文章页眉的 `Home MAI link` 内联 SVG 提取横向 MAI 字标，保留原始 viewBox（56×26）和全部三个 path。原标识通过 currentColor 继承颜色；为独立图片补充官网实际计算颜色 `#5d524b`，不重绘、不替换轮廓。官网页眉实际底色为 `#fef9ed`。
- `content/brands.json`：登记唯一 `microsoft-ai` 共享品牌，使用 `wide: true` 和已核实的官网承载底色。`sourceUrl` 与 `assetUrl` 均指向原文，因为素材是页面内联 SVG，没有独立图片下载 URL；对应位置与取色依据在本日志记录。
- `content/benchmarks/mai-held-out-code.json`、`mai-held-out-qa.json`、`mai-held-out-stem.json`、`mai-held-out-math.json`：仅将 `brandIds` 从空数组改为 `["microsoft-ai"]`。现有 PublisherMarks 组件、生成与静态资源校验流程负责目录和详情显示，不新增重复映射或单项专用样式。
- `src/styles/detail.css`：390px 手机实际检查发现横向标识的外层可收缩、内层固定 84px，导致 Logo 越过容器与标题重叠。仅为详情标题行的标识设 `flex-shrink: 0`，为标题文字容器设 `min-width: 0`，让文字在剩余空间换行；复用所有品牌的公共详情布局，不改 Logo 组件及各项独立样式。
- 验证结果：严格 TypeScript 与生产构建通过，继续生成 155 项评测并核验 160 个静态页面和 GitHub Pages 404。四项除 brandIds 外的全部解析字段 SHA-256 与本轮开始时一致；源素材、生成目录和 dist 中的 SVG SHA-256 均为 `3BB3A55071C74762ABB073A55DA2867FB8E7A00DC41D7B0B5F8F36031D543F98`。JSON 格式、引用与差异空白检查通过；CSS 只增加必要布局约束，不对旧样式全文重排。
- 实际页面：复用已有 4173 本机预览服务，检查桌面与 390px 手机的卡片、列表、详情和浅/深色外观；四项图片均加载成功且指向同一路径，使用 contain 保持比例。修复后四项手机详情的标识与标题间距均为 13px，桌面为 18px，无重叠或横向溢出；CMMLU、GPQA Diamond 两个已有详情也通过手机布局回查，浏览器无警告或错误。临时视口与外观选择恢复后关闭检查标签。
- 范围与收尾：仅增加共享素材/品牌、四项引用和上述详情公共布局修正；本轮未新增或运行重复的业务测试，验证覆盖编译、构建、资产一致性及实际浏览器显示。未调用网页端 GPT、提交推送或部署，未启动前后端开发服务，保留已有工作区修改。

## 2026-10-16 — 收录微软四项内部预训练评测并显示版本发布日期

- 原因与原则：用户授权收录 Held-Out Code、QA、STEM、Math，要求如实标明微软内部评测、未公开内容、不编造样例，并将发布日期精确到年月日。沿用单条 JSON 内容源、共享 schema 和现有页面，遵循最简、严格类型和有据表述原则。
- `content/benchmarks/mai-held-out-code.json`、`mai-held-out-qa.json`、`mai-held-out-stem.json`、`mai-held-out-math.json`：新增四个 published / internal 条目，分别归入编程、知识、数理分类；发布方均为 Microsoft AI / 微软，指标为 BPB（越低越好）。数据访问和样例状态均为 private，结构为 not-public，题量、划分、字段和文件列表留空，复用许可记录为 unknown；不添加 `sampleSet`、样题、附件、虚构访问入口或模型分数。
- 四项版本均限定为 MAI-Base-2 报告，`releaseDate` 为官方报告的 2026-10-15，`verifiedAt` / `updatedAt` 为实际核验编辑日 2026-10-16。版本说明明确报告日期不等于内部评测首次启用日期，前代同名评测的数据版本对应关系未确认；前代 YOLO / 题目解答类型仅放在核验背景，未冒充本次题集规范。复用现有发布方文字显示，未添加未经核验的 Logo。
- `content/releases.json`：新增 MAI-Base-2 预训练报告资料，记录精确日期并关联上述四项，注明数据来源、后训练检查点比较及未公开边界。
- `src/content/schema.ts`：新增可选 `releaseDate`，复用真实 ISO 日期校验；其语义为当前版本发布日期，只有年份证据的其他条目不补造月日。`src/components/BenchmarkCard.vue`、`src/views/DetailView.vue`：有日期时复用 `formatDate` 显示年月日和语义化 time，详情标签为“版本发布日期”；其他条目继续显示已有年份。对 not-public 数据画像的缺失栏目显示“官方未公开”，避免误写成本站尚未整理。
- `docs/CONTENT_MAINTENANCE.md`：补充版本发布日期的填写、证据和展示规则。`tests/content.test.ts`：扩充原有更新投影与严格日期测试，检查精确日期在生成目录中保留，并拒绝 2026-02-30 等不存在的日期。
- 验证结果：内容生成与完整 `npm run typecheck` 通过，公开条目为 155 项；全部 45 项测试通过；生产构建通过并核验 160 个静态页面及 GitHub Pages 404。首次检查出现的 V8 Zone 内存错误在单独编译与后续完整检查中均未复现；未修改运行时或系统配置。Vite 仍提示现有主包超过 500 kB，未扩大为本轮优化任务。
- 专项核对：四项源文件均没有 `sampleSet`，生成目录均为 `sampleCount: 0` 且无对应样例 JSON；结构数组保持空值、许可 unknown、访问 private；原有 17 份发布资料的解析内容逐条未变，新增报告后为 18 份。只保留相关代码与文档的必要差异，撤销了格式化工具对旧内容的无关重排。
- 实际页面：复用已在运行的本机 4173 预览服务检查生产构建；搜索 Microsoft MAI 恰有四项，卡片、四项详情与关联报告均显示 2026年10月15日。四个详情均显示题目未公开与官方未公开的结构栏目，桌面无横向溢出，当前应用页面无新增浏览器错误或警告；未进行手机专项或线上部署验收。
- 范围与收尾：保留本轮之前的 README、推广素材等工作区修改；不调用网页端 GPT，不提交、推送或部署，不启动前后端开发服务。

## 2026-10-16 — 微软 MAI 内部留出评测公开资料核查

- 原因与原则：用户要求寻找 Frontier Pre-training at Microsoft AI 文章中四组 benchmark 的详细内容。遵循最简与可验证来源原则，区分新报告明确披露、前代报告补充和未公开信息；不据相似名称或二手报道推定题集身份。
- `docs/research/2026-10-16-microsoft-mai-held-out-evaluations.md`：新增第一方来源研究记录，覆盖 Held-Out Code、QA、STEM、Math 的数据来源、BPB/NLL 评分、前代技术报告中的内容类型，以及题量、样例、许可、评估脚本和下载入口的检索边界；附官方链接、报告节号及页码。明确前代说明不能证明本次使用完全相同的数据版本，YOLO 指 MAI 自研训练框架。
- 影响：仅新增研究记录并更新本日志，不新增正式评测条目或样例，不改应用代码、生成目录、依赖或部署配置；保留工作区已有修改。未找到公开入口表示本轮检索结果，不作为永久未公开的断言。
- 核验：对照微软原文、13 页 PDF 与前代 MAI-Thinking-1 技术报告；检索对应评测名及微软官方 GitHub / Hugging Face 数据集入口。研究报告经 Prettier 整理并通过格式检查，日志差异空白检查通过。仅文档变更，未运行编译、业务测试或生产构建；未启动服务、调用网页端 GPT、提交或推送。

## 2026-10-14 — oil-cover Agent 自主模式三画幅推广封面

- 原因与原则：用户明确要求 oil-cover Agent 自主模式、复用现有素材、最小改动且不夸大功能。只新增推广图片和配套生成记录，保留已有 README、SVG、应用代码、内容与工作区修改。
- 素材与表达：使用现有 `artifacts/screenshots/2026-10-09-readme-home.jpg`，以真实 HumanEval / SWE-bench Verified 任务卡片说明用途；项目原始书本标识从 `public/favicon.svg` 转成参考 PNG。主标题“到底测什么？”，副标题“任务 · 样例 · 评分”，不加入实测、跑分、排名或覆盖承诺；未启用创作者头像。
- `artifacts/screenshots/2026-10-09-readme-home.oil-cover/`：新增分析、封面方案、三份完整提示词和 Logo 参考图；生图前先保存 sidecar，按 3:4、4:3、16:9 分别调用内置 imagegen，不使用外部服务 Key、不修改用户默认配置或全局技能文件。
- 最终图片：在同一截图目录新增 `2026-10-09-readme-home_3x4.png`（1086×1448，1,773,631 字节）、`2026-10-09-readme-home_4x3.png`（1448×1086，1,699,730 字节）、`2026-10-09-readme-home_16x9.png`（1672×941，1,596,162 字节）；前两版比例精确，宽横版为内置工具的整数像素近似 16:9，原样交付，不本地裁切。
- 生成记录：工作目录保留三张无人物底图和 `generation-record.json`，记录工具实际返回的保存路径提示、尺寸、来源、提示词哈希和逐图检查；`cover_plan.md` 列出最终图片、实际比例和使用范围。HumanEval 卡片保留截图内的发布方标识，不作为外层联合品牌；项目书本 Logo 由模型重绘，非像素级复制。
- 检查结果：三张最终 PNG 完整解码，复制后的文件与原始工具输出/底图 SHA-256 一致。逐图查看确认主标题可读、任务名称和介绍对应现有截图、无人物、虚构成绩或功能夸大；两版 README、SVG、营销上下文和推广文稿哈希均未变化。严格 TypeScript、sidecar 文档/JSON 格式与 Git 差异空白检查通过，三张最终图、底图和提示词均存在。
- 影响与边界：只新增推广封面及 sidecar，并更新本日志；生成图是推广重构图，不作为网站原始截图或模型实测证据。不使用本地贴字、贴 Logo、拼图、裁切或视觉修补；本轮不启动服务、不调用网页端 GPT、不提交、推送或外发。

## 2026-10-14 — 项目定位、推广文稿与双语 README / SVG 封面完善

- 原因与原则：用户要求使用 product-marketing 梳理定位、目标读者和核心卖点，再结合 oil-tone 优化推广文稿与 README/SVG。遵循最简、真实功能与文案一致、双语同步原则；必要的大量源码搜索与完整阅读由 GPT-6 LUNA 执行，仅收集描述，主代理复核最终表述。
- `.agents/product-marketing.md`：新增 v1 营销上下文，记录中文 AI 评测资料库定位、主次目标读者、任务/评分条件/官方来源三个价值主题、使用场景、边界与证据。受众、痛点与传播目标明确标为工作假设；没有虚构客户、访谈、收入、口碑或增长数据。
- `docs/PROMOTION.md`：项目没有现成独立推广稿，新增通用介绍与短版文稿。以阅读模型报告为场景，使用 HumanEval 说明实际功能，保留网站和仓库入口；按 oil-tone 避免夸大能力、虚构开发经历或贬低第三方产品。
- `README.md`、`README_ZH.md`：同步增加目标读者和真实例子，按任务/评分条件/关系与来源组织价值说明，保留网站入口、真实首页截图、搜索与对比分享、来源及反馈。明确中文界面、按条目提供的样例、不执行评测和不生成统一模型排行榜，不加入开发命令或内部审计细节。
- `assets/readme/hero.svg`：改为 1200×580 的静态资料页构图，复用书本轮廓和鸢尾紫，用 HumanEval/0 的输入、阈值、预期结果及 pass@k 表现阅读内容；包含 title/desc 与分组注释。两版 README 直接展示 SVG，使本轮文案与封面一致；既有 GIF 与动画规范作为历史素材保留，本轮未制作新动画。
- 事实核对：当前作者源与生成目录一致，共 151 项已发布评测、10 类能力、149 条站内样例记录分布于 138 个条目、17 组发布资料；公开文稿不以易过期的数量为卖点。修改前严格 TypeScript 通过，公开页面可访问并显示同样的目录数量。
- `docs/reviews/2026-10-14-marketing-readme-review.md`：保存定位与功能证据、数量口径、素材/链接验证、实际浏览器检查及交付边界；新增独立 HTML 预览与 PNG 仅保存在本轮 Codex 可视化目录，不进入应用或部署。
- 验证结果：修改后严格 TypeScript、四份成稿 Markdown 格式、两版 README 与推广稿的 oil-tone、README 素材审计和 Git 差异空白检查通过。每版各 3 个本地引用存在，5 个外部地址 GET 均为 200；SVG XML、可访问名称、静态资源检查及 900/360 px 渲染通过。
- 实际浏览器：中英文×桌面/手机×明暗共 8 组均为单 H1、图片加载成功、无横向溢出或意外 Markdown 标记；推广稿手机深色预览正常；控制台无警告/错误。正文完整提供封面例题细节，手机图片无需承担唯一说明。审核记录保留外部框/实际文档宽度，未将预览说成线上发布验收。
- 环境收尾：临时服务已终止，端口 7350 无监听；浏览器检查标签已关闭、临时视口已恢复。未启动前后端开发服务、未调用网页端 GPT；本轮未重新执行完整业务测试或生产构建。范围仅为文案与视觉素材，未提交、推送或外发。

## 2026-10-09 — 授权提交与推送 README 更新

- 原因与原则：用户明确要求“推送吧，到 git”；将已确认的中英文 README、真实截图、GIF Hero 及审核记录作为同一项文档更新提交，遵循最简、保留既有历史和明确授权原则。
- 提交文件：`README.md`、`README_ZH.md`、`artifacts/screenshots/2026-10-09-readme-home.jpg`、`assets/readme/hero.svg`、`assets/readme/hero.gif`、`assets/readme/hero-motion.json`、`docs/reviews/2026-10-09-readme-review.md`、`UPDATE_LOG.md`，共 8 个文件。
- 文档补充：本日志记录授权、目标和提交范围；审核记录明确其中的远端页面观察与未推送状态属于提交前快照，保留原始检查结果。
- 远端核对：拉取远端引用后，本地 `main` 与 `origin/main` 一致（领先 0、落后 0），目标为 `https://github.com/WhitePlusMS/whats-a-benchmark.git`；没有其他暂存改动或待发布的本地提交。
- 验证依据：此前的严格 TypeScript、两版 README 素材/链接审计、Markdown 格式和 7 个实际浏览器视图均已通过；本轮提交前再核对文档格式、图片引用及暂存范围。
- 发布方式与影响：使用现有 `main` 分支正常提交和推送，不强制推送；现有 Pages 工作流由 `main` 推送自动触发。没有应用代码、评测数据、依赖或工作流改动，没有启动开发服务或额外执行本地生产构建。

## 2026-10-09 — 接入 GIF Hero 并全文审核中英文 README

- 原因与原则：用户先确认将 Hero 加入 README，随后明确要求调用 `beautify-github-readme` 全文审核并更新；在现有介绍方向上按项目价值、真实预览、功能、在线使用、资料来源与反馈组织内容，沿用既有素材和最简原则。
- `README.md`、`README_ZH.md`：将已确认的 `assets/readme/hero.gif` 接入顶部，并链接用户指定的 GitHub Pages 地址；保留可搜索的 Markdown 标题和简介，补充静态封面链接及有意义的图片替代文字。真实首页截图前移，移除开头手写目录，功能长表改为手机上易读的列表；明确样例媒体与参考答案按条目提供，保留中文界面、原始材料语言、免登录和来源标注说明。
- 来源核对：代码搜索与功能证据由 GPT6 Luna 只读提取，主代理核对表述；能力分类核对 `content/categories.json`，已确认网站、Issues 和维护者三个外部地址均返回 HTTP 200。素材使用用户刚确认的 GIF/SVG，没有新建或替换视觉风格。
- `docs/reviews/2026-10-09-readme-review.md`：新增完整审核记录，保存最终调整、功能表述的本地依据、样例条件、链接与结构结果、真实浏览器验证和发布边界；另记录公开仓库独立 About 文案仍写 84 项，此次未修改仓库设置。
- 渲染修正：实际 GFM 预览发现中文简介的加粗标记与后文紧邻而显示星号，去掉这处多余强调；两版复验均无意外标记。其余标题与正文保持可搜索、可复制，图片有有意义的替代文字。
- 完整验证：技能素材审计两版均通过（各 2 个本地图片），语言切换、静态封面和全部本地文件目标存在；各 1 个 H1、6 个正文章节，没有长段落表格或非必要脚本/iframe/object。三个外部地址 GET 均为 200，严格 TypeScript、Markdown 格式及 git diff --check 通过。
- 实际浏览器：核对中英文桌面/手机、中文手机正文与功能区、深色桌面，共 7 个视图；桌面 Hero 为 900px，手机视口 390px（实际图片约 343px），所有页面 scrollWidth=clientWidth，无整页横向溢出，动图与首页图片全部加载/解码成功。临时预览及记录保存于既有忽略目录 `artifacts/candidates/readme-review-20261009/`。
- 环境收尾：本轮仅使用临时 Markdown 预览服务，现已终止并确认端口 7340 关闭；临时标签已关闭、视口已恢复。没有启动前后端开发服务；本地 GFM 预览不等于已推送后的 GitHub 页面验收。
- 范围：仅 README 与文档更新，保留此前已有的未提交修改；不改应用实现、不启动前后端开发服务、不提交、推送或发布。

## 2026-10-09 — animated GIF Hero 素材制作与预览（仅素材，已完成）

- 原因与原则：用户明确调用 `beautify-github-readme`，要求保持 README 不变，仅制作一个 animated GIF Hero 并保留 SVG 源文件，先展示渲染预览；沿用现有项目视觉和真实内容，遵循最简与范围约束。
- `assets/readme/hero.svg`：新增 1200×420 的静态可编辑源文件，复用现有书本轮廓、鸢尾紫和界面文字/背景色，采用展开的书页构图；项目名称和定位固定展示，以真实 HumanEval/0 节选和 pass@k 字段说明任务、样例与评分，不虚构模型成绩或评测执行。
- `assets/readme/hero-motion.json`：记录设计依据、配色、文字与形状、来源及三个动画层的时间轴；指定 30 FPS、5.4 秒、256 色、稳定透明边界，三层依次进入后静止阅读，再共同退出形成循环。
- `assets/readme/hero.gif`：新增 1200×420、5.4 秒的循环动图，共 495,293 字节（约 484 KiB）；30 FPS 源时间轴生成 162 帧，编码时合并相同停留帧，实际 GIF 为 77 个编码帧，播放时长保持 5,400 毫秒。
- 渲染方式：复用技能 `render_motion_gif.py` 的分层抽取、祖先样式、缓出时间轴和透明轮廓检查；本机未提供独立 ffmpeg/rsvg-convert 命令，因此临时适配器使用已有的 bundled sharp/librsvg 渲染 SVG、已有 Pillow 编码共享调色板 GIF。没有安装依赖、修改技能脚本或在项目中新增运行逻辑，素材依然保留标准 SVG 和动画规范。
- 视觉检查：已查看进入、完整停留、退出、循环边界，以及 900px/360px、浅色/深色背景预览；项目名称、关键标签和书页主体可辨，中文文字没有裁切。手机宽度下右页例题细节属于辅助内容，项目名称与“任务·样例·评分”保留主要信息。
- 数据与循环验证：实际题目节选和 pass@k 均核对仓库字段；70 个停留源帧逐字节哈希相同，GIF 解码后的停留帧 RGBA 字节相同；源帧与 GIF 的首尾 RGBA 字节均完全相同，全部编码帧的透明轮廓一致、四角均透明。SVG XML、动画层 ID、安全标签/资源检查、动画 JSON 格式和 `git diff --check` 均通过，严格 TypeScript 检查通过。
- 验证资料：静态稿、阶段帧、宽窄/明暗预览和 `validation.json` 保存于本机临时目录 `C:\Users\admin\AppData\Local\Temp\readme-hero-e947520b28074d4ab0699771718e9f38`；正式交付仅为 `hero.svg`、`hero.gif` 和 `hero-motion.json` 三个素材文件。
- 范围核对：两份 README 与本轮开始时的 SHA-256 完全一致（英文 `94C9B4DD4E44B4EBA10B2E145624FACC29FF661580ECDB8D811296345FA91F1B`；中文 `749EF4B07B5CC64E0085A87B858967236E74DD111C3D4AC5E55C3D202E120317`），没有插入素材或改变链接，保留此前已有未提交修改。本轮未启动服务、未生产构建、未提交、推送或发布。

## 2026-10-09 — 安装 beautify-github-readme 技能

- 原因与原则：用户明确要求安装 `oil-oil/beautify-github-readme`；复用 Codex 已有 skill-installer 安装流程，不另外安装一套管理工具。
- 来源与位置：通过官方本地安装脚本，从 [oil-oil/beautify-github-readme](https://github.com/oil-oil/beautify-github-readme) 的 `main` 分支、`skills/beautify-github-readme` 目录安装到 `C:\Users\admin\.codex\skills\beautify-github-readme`。
- 文件范围：全局技能目录新增 12 个文件，包含 `SKILL.md`、`agents/openai.yaml`、2 个配套 Python 脚本和 8 份参考文档；项目内只在 `UPDATE_LOG.md` 新增本节记录，保留此前 README 和截图改动。
- 功能说明：技能提供整篇 README 整理与美化、仅生成视觉素材两种模式；要求依据真实项目材料，不虚构功能，提交、推送、PR 或发布须遵守用户明确授权。
- 验证：安装脚本退出码为 0；已完整读取入口说明，技能名称匹配，8 份唯一引用文档与 3 个必需配套文件均存在，安装总文件数为 12。安装后从下一条消息起可使用 `$beautify-github-readme`；本轮未执行该技能的美化流程、未运行配套脚本或服务、未提交或推送。

## 2026-10-09 — 按常见 GitHub README 结构整理并突出网站入口

- 原因与原则：用户要求加入并突出自己的 GitHub Pages 链接，同时参考其他项目的 README 格式；遵循最简和项目介绍优先原则，采用清楚的 Markdown 标题、目录、图片、功能表和链接组织内容。
- 参考资料：[GitHub 官方 README 说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)、[Immich README](https://github.com/immich-app/immich/blob/main/README.md)、[LobeHub README](https://github.com/lobehub/lobehub/blob/main/README.md)。参考项目介绍、在线入口、目录、功能及反馈信息的组织方式，没有复制其他项目的文案或素材。
- `README.md`、`README_ZH.md`：在标题与语言切换下方单独列出完整网站地址 `https://whiteplusms.github.io/whats-a-benchmark`，使用方式中也链接同一地址；同步整理为目录、项目简介、页面预览、主要功能、使用方式、资料来源、参与贡献，功能改用便于阅读的表格，补充 GitHub Issues 反馈入口及维护者链接。继续介绍项目用途和实际功能，没有重新加入技术栈、开发命令、构建或部署教程。
- `artifacts/screenshots/2026-10-09-readme-home.jpg`：新增真实公开网站首页截图，展示当前项目名称、目录搜索、能力分类及评测卡片，供两版 README 共用；使用仓库相对图片路径，不复用带旧项目名的历史首页截图，不生成或加工界面图。
- `UPDATE_LOG.md`：新增本节，记录本次结构调整、参考出处、入口与截图来源、修改影响和验证结果。
- 影响：只修改两份 README、更新日志并新增一张预览图，网站功能、评测源数据、依赖及部署配置未变。网站链接从语言切换行中独立出来，读者可直接识别和点击完整地址。
- 验证：用户指定的网站地址 HTTP 200，实际浏览器打开后确认当前公开首页并保存截图；严格 TypeScript 检查通过；两版 README 的 Prettier 格式检查通过，12 个目录锚点、4 个本地文档/图片引用均有效，每版均包含 2 个完全匹配用户地址的链接，技术内容残留检查与 `git diff --check` 通过。本轮未启动服务、未运行生产构建或业务测试、未提交或推送；README 调整仍为本地文件修改。

## 2026-10-09 — 中英文 README 改为项目介绍

- 原因与原则：用户指出 README 混入过多技术细节，要求只介绍项目；遵循最简、文档与实际功能一致原则，让仓库首页面向希望了解项目的读者。
- `README.md`：重写英文介绍，说明项目用途、面向读者、评测介绍、具体样例、评分方法、版本对比、官方资料、阅读指南与浏览步骤；保留资料标注和网站语言说明，增加沿用项目现有记录的在线浏览入口。
- `README_ZH.md`：同步对应中文介绍，与英文版保持相同的内容结构及语言切换链接；用读者视角介绍实际可浏览的内容，不把双语 README 描述为英文网站界面。
- 两版删除：内部覆盖统计与审计过程、运行环境与安装命令、开发/测试/构建命令表、目录结构、技术栈与数据生成实现、内容维护命令、部署步骤和环境变量、面向开发者的操作要求及技术文档索引。资料来源与样例说明收为简短介绍，不再展开内部维护和许可核对流程。
- `UPDATE_LOG.md`：新增本节，记录修改文件、原因、具体删改内容、影响与验证结果，保留既有历史记录。
- 影响：只调整项目介绍文档；应用功能、评测源数据、依赖和部署配置没有修改。中英文版均提供在线浏览入口，说明网站当前使用简体中文、原始样例保留来源语言。
- 验证：`npm run typecheck` 通过（生成 151 个公开条目后执行严格 TypeScript 检查）；两版 README 的 Prettier 格式检查通过，2 个本地语言切换链接目标均存在，技术内容残留检查与 `git diff --check` 通过。本轮未启动服务、未运行业务测试或生产构建、未提交或推送；线上入口沿用既有记录，本轮未重新进行线上验收。

## 2026-10-09 — GitHub Pages应用发布完成与线上验收

- 提交与推送：61909a7c768b56685c98627a6bfa235302154c48（feat(benchmarks): 补齐评测图片标识并优化占位展示）已正常推送origin/main；已有3个本地提交通过ff-only保留历史并一并发布。推送后本地HEAD与git ls-remote的main一致，工作区干净。
- GitHub结果：[Actions 37886898415](https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/37886898415)的head_sha精确对应61909a7，npm test、生产build、Pages产物上传及deploy均success；github-pages部署6953412375最新状态success，环境URL为https://whiteplusms.github.io/whats-a-benchmark/。
- 提交内容核对：26项benchmark只改变brandIds，其他解析字段逐条不变；21份新增原素材的暂存Git对象与下载文件SHA逐条一致。修正暂存时Windows换行格式造成的差异放大，未混入整文件格式修改；原始SVG的CRLF保留，使用cr-at-eol检查原文件，实际新增代码/文档无尾部空白错误。
- 线上资源：21/21份新增素材HTTP 200，其SHA-256与61909a7内的文件逐条一致。线上比对以已发布Git对象为准，避免本地checkout把部分SVG的LF转换为CRLF而误判成部署差异。
- 实际浏览器：公开首页显示151评测、10类能力、149条记录；151个标识容器、156张图片均已解码，加载失败0、文字回退0。DataCurve标识及DeepSWE详情和任务案例加载正常，详情可直接刷新；LongBench能切换原始JSON节选，显示_id/input两字段并更新sampleView=raw URL。抽查过程中浏览器error日志为空，不将此抽查扩大为全部样例的逐项语义验收。
- 验收资料：本节更新UPDATE_LOG.md；新增artifacts/screenshots/2026-10-09-pages-datacurve.jpg，保存当前线上页面的原生IAB截图。此阶段只补充发布证据，无应用代码变动；沿用原有GitHub Actions发布流程。
- 后续交付核对：本验收资料单独提交并正常推送main；交付前再核对最终文档提交对应的Actions及github-pages部署成功。最终提交/运行/部署回执保存到本地artifacts/candidates/2026-10-09-pages-release-verification.json，按既有候选目录规则忽略，不引入运行时版本或第二套发布机制。本轮未启动前后端服务。

## 2026-10-09 — GitHub Pages发布前核对与生产构建

- 原因：用户明确要求提交、推送并确认GitHub已部署最新版本；复用现有main分支与Pages工作流，保留功能分支上的已有提交历史，不新增发布机制。
- 文件范围：本轮提交包含26项图片映射、21份原始素材、品牌登记、PublisherMarks毛玻璃回退与横向显示修正、Brand背景字段、来源/覆盖文档、实际浏览器截图及本更新日志；此前已提交的内容扩充、原始数据和界面改版随main快进一并发布。
- 远端核对：git fetch后origin/main为1f8d2fa，当前功能分支领先3个提交、落后0个；GitHub默认分支为main，Pages使用GitHub Actions，唯一现有工作流仅由main推送或手动运行触发。远端最近成功部署仍是旧提交1f8d2fa。
- 构建验证：使用BASE_PATH=/whats-a-benchmark/及SITE_URL=https://whiteplusms.github.io/whats-a-benchmark/执行npm run build，严格TypeScript通过，生成151条公开目录，SSG构建完成并核验156个静态页面及Pages 404。git diff --check通过；保留既有大包体积提示，不将warning称为失败。上一轮47项测试和内容校验已通过；发布工作流会再次运行现有测试及生产构建。
- 发布步骤：先提交当前已核对的改动，再将功能分支以ff-only合入main并正常推送；等待本次提交对应的build/deploy成功，随后核对公开页面、真实图片和案例资源。此时尚未执行推送或声称最新版本已上线。
- 环境边界：本轮不启动前后端服务，不修改Pages保护规则、工作流、依赖或版本机制；.generated、dist和候选审计仍按原有.gitignore处理。

## 2026-10-09 — 26项图片标识接入完成与验收

- 结果：缺图从26项降至0项，151/151条目有图片映射；新增21份原素材、复用3种已有品牌，登记素材58→79。26项除brandIds外的字段及sampleSet哈希逐条不变，21份源素材与生成文件SHA逐条一致。
- 文件与职责：`content/brands.json`登记21项及wide/必要背景；下表列出全部26份条目文件与21份原始素材。`src/content/schema.ts`只增加严格HEX可选背景字段，`src/components/PublisherMarks.vue`复用原容器底色与wide选择器，失败仍显示原毛玻璃文字。`artifacts/candidates/2026-10-09-logo-assets.json`保存来源、下载、哈希、采纳及验证证据；`docs/LOGO_SOURCES.md`和`docs/reviews/2026-10-09-logo-coverage.md`更新当前状态与身份边界；`artifacts/screenshots/2026-10-09-datacurve-logo.jpg`保存实际浏览器截图。

| 修改条目文件 | brandIds绑定 | 本地素材文件 | 图片类型 |
| --- | --- | --- | --- |
| content/benchmarks/agents-last-exam.json | agents-last-exam | content/assets/logos/agents-last-exam.png | 项目标识 |
| content/benchmarks/aime-2024.json | maa | content/assets/logos/maa.webp | 机构官方账户标识 |
| content/benchmarks/aime-2025.json | maa | content/assets/logos/maa.webp | 机构官方账户标识 |
| content/benchmarks/apex-agents.json | mercor | 复用mercor原素材 | 已注册发布方标识 |
| content/benchmarks/babyvision.json | babyvision | content/assets/logos/babyvision.png | 项目标识 |
| content/benchmarks/benchcad.json | benchcad | content/assets/logos/benchcad.svg | 项目标识 |
| content/benchmarks/browsecomp-zh.json | palin2018 | content/assets/logos/palin2018.png | 维护者账户identicon |
| content/benchmarks/cmmlu.json | cmmlu | content/assets/logos/cmmlu.jpg | 官方项目标题图 |
| content/benchmarks/critpt.json | critpt | content/assets/logos/critpt.png | 项目标识 |
| content/benchmarks/deep-swe-v1-1.json | datacurve | content/assets/logos/datacurve.png | 发布方标识 |
| content/benchmarks/gdp-pdf.json | surge-ai | 复用surge-ai原素材 | 已注册发布方标识 |
| content/benchmarks/gpqa.json | david-rein | content/assets/logos/david-rein.jpg | 维护者头像 |
| content/benchmarks/gpqa-diamond.json | david-rein | content/assets/logos/david-rein.jpg | 维护者头像 |
| content/benchmarks/ifbench.json | ai2 | content/assets/logos/ai2.png | 发布方网站标识 |
| content/benchmarks/livecodebench.json | livecodebench | content/assets/logos/livecodebench.svg | 官方项目网站图标 |
| content/benchmarks/livecodebench-pro.json | livecodebench-pro-maintainer | content/assets/logos/livecodebench-pro-maintainer.jpg | 维护者账户自选图片 |
| content/benchmarks/mind2web.json | osu-nlp-group | content/assets/logos/osu-nlp-group.jpg | 发布组织账户标识 |
| content/benchmarks/mmlu.json | dan-hendrycks | content/assets/logos/dan-hendrycks.jpg | 维护者头像 |
| content/benchmarks/nl2repo-bench.json | map | content/assets/logos/map.png | 发布组织账户标识 |
| content/benchmarks/officeqa-pro.json | officeqa | content/assets/logos/officeqa.png | 系列项目标识 |
| content/benchmarks/paperbench.json | openai | 复用openai原素材 | 已注册发布方标识 |
| content/benchmarks/scicode.json | scicode | content/assets/logos/scicode.png | 官方项目网站图标 |
| content/benchmarks/skillsbench.json | skillsbench | content/assets/logos/skillsbench.svg | 官方项目网站图标 |
| content/benchmarks/small-overlapping-speech-bench.json | laion | content/assets/logos/laion.svg | 发布方标识 |
| content/benchmarks/toolathlon-verified.json | toolathlon | content/assets/logos/toolathlon.svg | 项目标识 |
| content/benchmarks/vending-bench-2.json | andon-labs | content/assets/logos/andon-labs.svg | 发布方网站标识 |

- 验证：`npm run typecheck`通过并同步生成151项；`npm run validate`通过（151项、149样例、17报告）；既有测试47/47通过。浏览器目录有151个标识容器、156张已解码图片、文字回退0、加载失败0；列表wide缩略图44px、详情wide84px；DataCurve PNG及CritPt深底浅字已实际查看，390px小屏无横向溢出；当前浏览器错误日志为空。
- 来源边界：GPQA/Diamond、MMLU、BrowseComp-ZH、LiveCodeBench Pro这5项使用官方维护者身份图片，title/alt明确维护者，未称专属Logo；MAA使用官网明确认证账户的原标识；CMMLU为官方README标题图。未造图、未改原图色彩/比例、未借模型厂商品牌。
- 未做生产build、发布或提交。工具管理的临时Vite进程及验收页面已关闭，5173连接返回ECONNREFUSED；下载辅助脚本和临时验图文件已清理。验收进程仍有既有Vue Router `next()`弃用提示，未出现浏览器错误日志或标识加载失败。


## 2026-10-09 — 补齐26项Benchmark图片标识（过程记录，已完成）

- 原因：用户授权将上一轮盘点的26项缺图全部接入；沿用原有品牌登记、brandIds映射、内容生成和PublisherMarks展示。
- 文件：新增 `artifacts/candidates/2026-10-09-logo-assets.json`，逐项登记21种新素材的第一方来源、标识主体和类型，以及3项已有素材复用。待下载原始素材至 `content/assets/logos/`，再统一登记 `content/brands.json` 和26项条目映射。
- 来源边界：优先真实项目/发布方图形。GPQA及Diamond、MMLU、BrowseComp-ZH、LiveCodeBench Pro本轮只定位到官方维护者账户图片，按真实身份命名与登记；MAA使用其官网指南明确列出的机构官方账户原图，不称AIME专属Logo。排除Mind2Web空SVG、论文图表、第三方图库、被测模型厂商图标和自动社交缩略图。
- 当时状态：保存来源计划，尚未登记品牌或更新生成目录；不增加组件、依赖或第二套运行时映射。现已完成接入，最新状态见上节。
- 素材下载与检查：21份原文件已下载并记录GET状态、媒体类型、字节数、SHA-256；新增原文件合计2,697,500字节。Agents’ Last Exam官网.jpg链接误报JPEG、实际为PNG，改用官方仓库原PNG；未转换或重绘。15份栅格图已实际查看，SVG检查图形节点及主动/远程内容。
- 展示必要调整：`src/content/schema.ts` 的Brand增加可选六位HEX `background`，用于CritPt浅色透明字标；`src/components/PublisherMarks.vue`沿用既有标识容器设置该底色，图片失败时仍用原毛玻璃文字占位。提高既有wide选择器优先级，避免详情页large和移动端规则把横向Logo压成方形。没有新增组件或替代映射，`vue-tsc --noEmit`通过。
- wide覆盖仅对large详情容器提高优先级，保留目录列表视图原有44px缩略图覆盖；复用同一组宽度声明，不引入第二份样式实现。调整后 `vue-tsc --noEmit`再次通过。

## 2026-10-09 — Benchmark图片标识缺项统计与来源核查

- 原因：用户要求统计没有LOGO的benchmark，并指出DataCurve AI应有真实标识；先核对现状与官方来源。
- 文件：新增 `docs/reviews/2026-10-09-logo-coverage.md`，记录151项中125项有图片映射、26项为空、58种素材、引用资源缺失0项；包含26项完整名称、分类、发布方、第一方来源与图片线索。源条目与生成目录的brandIds逐项一致。
- 发现：10项已定位正式项目或发布方素材，其中PaperBench/OpenAI、GDP.pdf/Surge AI、APEX-Agents/Mercor这3项本地素材已存在但未绑定；DataCurve官网有真实SVG标识。另3项有官方站点图标线索、2项有MAA机构Logo指南但独立图片未核实、11项尚需确认。Mind2Web的200 SVG实际没有图形节点，不能当作可用素材；125项已配图片中包含5项已登记的作者头像/identicon，不统一称作专属Logo。
- 影响：本轮只写盘点报告和更新日志，未修改品牌注册、条目映射、图片素材、组件或生成数据；后续沿用现有brandIds/brands/PublisherMarks链路。
- 验证：读取当前内容与生成目录、检查引用文件存在；26项均核对第一方来源线索，新素材记录HEAD/GET状态与类型，DataCurve及站点SVG核对正文。未下载或接入新图、未进行所有图片的浏览器验图、未运行构建或启停服务。

## 2026-10-09 — 文字占位标识改为毛玻璃效果

- 原因：用户反馈黑色描边过于生硬，要求改为毛玻璃；按最简原则复用现有文字占位组件和主题变量。
- 文件：`src/components/PublisherMarks.vue`；`.publisher-name` 改用不透明度60%的主题表面底色、半透明浅色边缘、8px圆角、12px背景模糊及轻柔阴影。图片加载失败的 `.publisher-logo.is-fallback` 底色改为透明，让玻璃效果透出背景。
- 影响：目录与详情页中的发布方文字占位统一采用柔和的玻璃样式；占位尺寸和文字排版保持原有结构，正常图片标识的样式不变。
- 验证：`vue-tsc --noEmit`通过；本地浏览器核对LiveCodeBench Pro占位为60%半透明底、12px模糊和8px圆角，尺寸仍为110px × 46px，文字换行正常。现有5173预览服务保持运行，供用户审核。

## 2026-10-09 — 文字占位标识增加黑色细描边

- 原因：无Logo时的发布方文字占位缺少边界，按用户截图要求以最简样式修正。
- 文件：`src/components/PublisherMarks.vue`；复用已有 `.publisher-name`，增加 `1px solid #000` 边框、`4px 6px` 内边距及块状展示，不新增组件或分支。
- 影响：目录和详情页中无Logo、图片加载失败的文字占位统一显示细黑边框。
- 验证：`vue-tsc --noEmit`通过；实际浏览器中的LiveCodeBench Pro占位边框为`1px solid rgb(0, 0, 0)`，宽110px、高46px，文字正常换行。现有5173预览服务保持运行，供用户审核。

## 2026-10-09 — 原始来源投影恢复（进行中）

- 原因：用户要求来源节选展示真实原始数据的精简内容，便于核对任务结构。Root更新 `src/content/schema.ts` 与 `src/composables/sampleLoader.ts`，移除 editorial raw 只能为字符串和240字符上限的限制，同时仍要求 raw 非空；`src/components/SampleViewer.vue` 统一显示原始数据与来源节选，并保留媒体许可校验。`tests/sample-loader.test.ts`、`tests/sample-origin.test.ts` 覆盖原生结构接收及媒体/数据许可边界；`docs/LOCAL_SAMPLE_IMPORT.md` 同步模式说明。Root报告 `vue-tsc --noEmit` 通过、专项测试6/6通过。该改动允许按源格式展示结构，不改变许可状态。
- `artifacts/candidates/2026-10-08-raw-source-b.json`：本轮为其余范围逐项补录原生来源投影；覆盖真实JSON字段、网页/PDF任务标签与内容、Markdown/YAML/TOML原文块。包含LongBench v1固定revision行的 `_id`/`input`有限字段投影，以及Harbor DNA assembly、OfficeQA Pro UID0013、OSWorld 2.0 Task035、WANDR JSONL任务格式等事实；Terminal-Bench 4在既有投影中补入instruction.md真实JSON格式片段。逐项记录来源定位、SHA-256及省略范围，不伪造JSON、不补答案、不变更许可状态。EBR-Bench仅留官方页面查验事实，因当前已查页未定位逐题prompt或replay，不冒充题面已恢复；LongBench-v2未改，按root另行处理。
- `docs/research/2026-10-08-raw-source-b.md` 追加本阶段31项真实来源投影范围、原生内容示例与未定位字段边界。修改范围仅研究候选、研究说明和本日志，未修改正式benchmark样例/目录、共享代码或许可状态。复核JSON解析、候选ID唯一性、每项投影格式和已记录SHA长度；具体采纳/覆盖数字等待root最终核对。未运行服务、构建或测试，保留用户预览所需服务运行状态。
- 依据root对原始来源展示的复核意见，校正候选投影的节选范围与载体表达：artifacts/candidates/2026-10-08-raw-source-b.json 中 Terminal-Bench 2.1 保留来源原句及两条精确约束并省略另一约束；OfficeQA Pro UID0013仅保留图中标签和连续逐字短片段，不把解读转成伪JSON。检查所有native-blocks不含sourceFacts，原生块均有实际文本和来源路径；Terminal-Bench 4保留instruction.md中的原始JSON代码示例。docs/research/2026-10-08-raw-source-b.md 与本日志记录上述边界；EBR-Bench仍标为查验事实，未定位具体prompt/replay，不当作恢复了原题。原因是让界面展示可核对的源格式并清楚显示省略范围；仅候选与研究记录变化，许可和正式样例不变。仅做JSON解析与结构核对，未运行服务、构建或测试。

- 依root新核对要求，继续修正 `artifacts/candidates/2026-10-08-raw-source-b.json` 中7项原始投影：AutomationBench-AA改为Zapier公开finance任务源的实际cells键值；BrowseComp-ZH、BrowseComp、GDPval替换为官方图示/网页逐字题面或答案；GAIA使用Table 1真实列；OfficeQA逐字符核对Figure 3 SVG的ASCII连字符；RULER保留Table 2已核实的S-NIAH标签和Configuration单元格原值。`docs/research/2026-10-08-raw-source-b.md`同步原生路径、省略项和版本/成员边界。原因是修复旧投影中的摘要、拼接表值和未验证标点；影响限候选与审计文档，不改正式样例、分类或许可。

- Root于2026-10-09报告原始投影恢复完成：96/96条editorial案例按实际来源格式恢复（32项原生JSON字段、64项原文/表格/配置片段），既有53条source样例未改；核对记录见 `artifacts/2026-10-09-raw-data-adoption.json`。完整展示审计、统计与校验材料为 `docs/reviews/2026-10-09-raw-data-display.md`、`artifacts/2026-10-09-raw-data-summary.json` 和 `artifacts/2026-10-09-raw-data-validation.json`。Root更新 `docs/CONTENT_MAINTENANCE.md`、`docs/LOCAL_SAMPLE_IMPORT.md` 和旧覆盖报告，修正editorial原始投影旧限制说明。当前151个目录项、149条记录；139项详情可显示真实案例，仍有12项缺口，未称151项全覆盖。42个原Source条目的完整JSON SHA与2026-10-08快照逐条一致；138个生成样例文件/149条记录均与源sampleSet逐条一致。Root报告 `vue-tsc --noEmit`、`validate`（151/149/17）、全量47/47测试与 `git diff --check`通过。真实IAB核对确认LongBench的11个原始JSON字段与rawURL刷新、tau2嵌套actions/assertions值、Terminal-Bench 4原TOML及完整1739字符原JSON注释占位符代码块；未见样例加载错误。控制台有现有依赖路径触发的Vue Router `next()`弃用警告。HTTP页面和root数据均为200；用户授权保留5173预览服务运行。未做生产build或发布。

## 2026-10-08 — 全量评测真实案例补齐（进行中）

- 用户目标：151项已发布评测每项至少有1项真实、具体案例；开始盘点时已有25项、36例。
- 按 `coding/reasoning/knowledge` 46项、`agents/work/context` 50项、`writing/multimodal/alignment/general` 30项三组，依据官方公开事实开展取证；不改151项目录，不伪造私有数据，不把 `no-train` 自动视为披露禁令。
- 复用现有 `sampleSet`、`content/assets/` 与 `SampleViewer` 架构。取证候选记录为 `artifacts/candidates/2026-10-08-all-cases-a2.json`、`2026-10-08-all-cases-b2.json`、`2026-10-08-all-cases-c2.json`、`root-verified-records`，并形成 `docs/research/` 下三份审计记录。
- 取证展示接入基础已核验：`src/lib/sampleAccess.ts` 增加 `compositionSample`，只读取 `composition.items` 明确成员且具有本地 `sampleSet`/样例计数的成员；`DetailView.vue` 指数样例区域复用成员的 `SampleViewer` 并标示原评测名称和许可，同时保留组成评测链接；`tests/sample-access.test.ts` 覆盖成员缺失、无本地样例及普通关联不继承。理由是避免把组合评测或相关链接误当成其组成评测的题目；影响为仅明确组成成员的可用本地样例可在组合评测详情展示。`vue-tsc --noEmit` 已通过。AA组合评测四条真实案例已完成接入；后续日志项记录实际文件与验证。
- 第二批官方取证候选：`artifacts/candidates/2026-10-08-all-cases-b2.json` 增加 `excel-emb`、`finance-agent`、`finbenchmark`、`gaia`、`gdp-pdf`、`gdpval-aa-v2-1`、`gdpval-aa`、`gdpval`、`harvey-lab`、`healthbench-hard` 共10条；`docs/research/2026-10-08-all-cases-b.md` 增加对应来源事实、版本及许可边界和证据缺口。修改原因是逐条留存可复核的官方具体任务材料；影响仅为候选与审计文档扩充，不进入已发布评测目录或站内样例。JSON重新解析后共20项、第二批10项且ID无重复；未运行应用构建或服务。
- Root 已确认新增4条源记录样例：AA-Omniscience（CSV原行question_id=1，public 600条，Apache-2.0）、C-Eval（computer_network dev第0条，原选项/答案/解析，CC BY-NC-SA 4.0，数据卡固定版本一致）、MMLU（CAIS anatomy test第0条，MIT数据卡，格式为Parquet）、SimpleQA（OpenAI CSV首行，4,326行，保留metadata原始字符串，README标明benchmark MIT）。文件包括4项评测JSON、`content/assets/licenses/{id}-sample-source.txt`、`artifacts/candidates/2026-10-08-root-verified-records.json` 和 `artifacts/candidates/2026-10-08-all-cases-adoption.json`；root说明重新解析了固定源文件的原始记录并保存SHA。验证报告为 `vue-tsc --noEmit`、151项生成、151条内容校验、40条例样及17份报告内容校验、45/45测试通过；页面当前有29条本地样例和AA指数组成样例1条共30条可见，121页仍待补。
- Root 后续完成 `src/content/schema.ts`、`src/composables/sampleLoader.ts`、`src/components/SampleViewer.vue` 与 `tests/sample-loader.test.ts` 修改：为少数评测官方公开的具体任务演示增加 `promptOrigin="editorial"`，要求摘录必须来自真实来源、保留 `excerpt`，且 `raw` 为来源节选字符串，拒绝拼造原始记录对象；查看器显示“官方公开案例·本站解读”或“具体任务·本站根据官方案例整理”，并将原始数据标签调整为“来源节选”。原因是部分私有评测虽公开具体演示，但公开演示不等同整套题库或第三方附件授权；影响是展示范围与原始记录/题库许可范围分开标示，不扩大许可声明。新增3项畸形 editorial 回归（未标 excerpt、raw 为对象、非法 origin）；root报告 `vue-tsc --noEmit` 通过、专项测试5/5通过。以上为展示机制事实，不将尚未采纳的候选写成已完成案例。
- 第三批取证候选追加到 `artifacts/candidates/2026-10-08-all-cases-b2.json`：`healthbench-professional`、`healthbench`、`legal-research-vals`、`lhtb`、`lifescibench`、`longbench-v2`、`longbench`、`medcode`、`medscribe`、`mind2web` 共10项；`docs/research/2026-10-08-all-cases-b.md` 记录公开任务/记录、版本与许可范围及查找边界。已定位Legal Research P-001公开问题、LHTB LangChain迁移指令、LifeSciBench官方论文具体分析示例、LongBench-v2官方Rows API记录（_id `66fcffd9bb02136c067c94c5`，503行数据中的转换split首条）、MedScribe官方Sample Doctor-Patient Transcript及Mind2Web项目页示例任务；HealthBench系列按官方在线不披露请求不复制样例。LongBench v1的官方viewer/rows尝试返回404且官方文件树列出113,932,529字节全量包，本轮未下载；MedCode检查的Vals官方页未呈现可定位病例题面，均按有限查找范围记录缺口，不写作“无公开演示”。理由是批次留存每项可回查的一手事实和许可/缺失范围；影响仅候选与研究文档扩充，未进入正式内容或站内样例。结构复核为累计30项、30个唯一ID、第三批10项且必需字段/许可字段齐全；未运行服务、构建或测试。
- 第四批取证候选追加到 `artifacts/candidates/2026-10-08-all-cases-b2.json`：`mlcr-aa`、`officeqa-pro`、`osworld-2`、`osworld`、`paperbench`、`prbench`、`ruler`、`skillsbench`、`spreadsheetbench-v2`、`tau2-bench` 共10项；`docs/research/2026-10-08-all-cases-b.md` 增加对应来源事实、具体任务描述、修订/许可边界及缺项。公开事实包括MLCR-AA官方Example Task、Databricks OfficeQA hard题例（未证明属于Pro子集）、OSWorld Chrome官方test_all记录、OpenAI PaperBench rubric的adaptive-pruning复现任务、Scale AI PRBench Viewer行、RULER论文NIAH合成演示、SkillsBench sec-financial-report、SpreadsheetBench 2金融建模示例，以及Sierra telecom任务文件。OSWorld 2.1任务类按官方说明受gated访问，本轮不登录/申请/接受条款；τ²记录来自当前已演进为τ³时代的官方main，未声称属于原始2025 τ²快照；RULER区分论文演示与固定eval row。原因是逐条留下可公开复核案例或边界清晰的查找事实；影响仅候选和研究审计文档增加，不进入正式内容或站内样例。JSON解析通过，累计40项、40个唯一benchmarkId、必需结构字段齐全；未运行构建、服务或测试。
- 依据重新打开的OpenAI GDPval页面完整任务结尾，更正 `artifacts/candidates/2026-10-08-all-cases-b2.json` 的GDPval条目与 `docs/research/2026-10-08-all-cases-b.md` 对应记录：原说明误把过程中的3D概念/PPT要求写成最终提交物；修正为任务提及3D建模与PowerPoint，但最终仅上传带3D快照的PDF摘要，原生3D文件无需提交。原因是官方原文在任务末段明确区分工作过程和上传交付；影响为候选任务描述与审计表准确，未改正式评测内容。核对依据为OpenAI GDPval页面末段，候选JSON重新解析通过。
- Root新增4条实际源记录样例：AA-Briefcase Lite `w1_t1`（原任务brief、不含附件/非计分第五场景、Apache-2.0）、AA-LCR公开test question 1（原CSV题目/答案/元数据、不含约94k正文、question-set Apache-2.0）、AA Multilingual Global-MMLU-Lite zh/test row 9（business_ethics、固定Parquet、Apache-2.0，明确与MMMLU分开）、IFBench key 5（物理题及5类并列连词约束、不含模型输出、ODC-BY研究/教育许可）。Root说明已更新4个评测JSON、4份许可原文、root取证和采用记录，`vue-tsc`及151项内容生成通过；当前33项自有样例加指数成员1项，共34项页面可见。
- Root另完成11条官方公开具体案例解读的采用，包括AA-AnalystAgent、APEX-Agents及1.1、AutomationBench-AA、BioMysteryBench、Excel-EMB、Finance Agent、GDP.pdf、GAIA、BrowseComp、GDPval；11条均标记为公开案例解读，使用来源必要短引并保留真实节选字符串，许可限定于本站解读/短引，不声明完整题库或附件许可。Root复核纠正APEX management为SKU生命周期分析、GDPval最终只交PDF摘要、GDP.pdf不把错误模型回答当gold、BrowseComp作者独立创题演示不冒充数据集行并保留官方在线披露限制。涉及11条JSON、公开案例来源指纹及采用日志；`vue-tsc`与151项内容生成通过。当前页面为44项自有样例、指数成员1项，共45条页面可见案例/55条样例记录；全量schema和测试尚待所有批次采纳后验证。
- 全量目标尚未完成，候选材料待逐批采纳与核验。
- 第五批取证追加至artifacts/candidates/2026-10-08-all-cases-b2.json，含 tau3-banking、tax-agent-bench、terminal-bench-2、terminal-bench-2-1、terminal-bench-3、terminal-bench-4、terminal-bench-science-0-1、toolathlon-verified、vending-bench-2、wandr 共10条；docs/research/2026-10-08-all-cases-b.md 增加对应公开记录/演示、版本、许可范围和缺项。许可字段区分仓库软件LICENSE与任务数据/第三方材料，未单列范围记为未核实。修改原因是补齐原B组最后10项取证并保存可回查事实；影响仅为候选与审计文档增加，不代表采纳或151项目标完成。修改前完整读取UPDATE_LOG.md、候选JSON和审计文档；JSON解析、ID唯一性及必要字段/许可结构检查通过；未运行服务、构建或测试。
- 全量目标尚未完成，候选材料待逐批采纳与核验。


- Root选定的B组公开任务事实解读第一批已接入8项：`finbenchmark`、`gdpval-aa`、`gdpval-aa-v2-1`、`harvey-lab`、`legal-research-vals`、`lhtb`、`lifescibench`、`longbench-v2`。分别新增或补充对应 `content/benchmarks/{id}.json` 的 `sampleSet`、本地样例入口和来源登记；所有样例均为 `type=record`、`promptOrigin=editorial`、`excerpt=true`，`raw` 是逐字来源短节选字符串，未创建原始记录对象。修改原因是把官方可定位的真实题目/任务演示转成本站可复核的具体案例；影响为本批8条可在条目中展示，`reusePolicy` 仅许可本站原创解读与必要短引，代码许可、底层题库、参考文件和附件按已核实范围分别说明。
- 特别边界：GDPval-AA v2与v2.1样例均指向同一上游Task 1乐队舞台图演示；AA当前任务页标示v2.1，v2协议差异依据2026-06-15 v4.1公告另行说明，不将该演示称作冻结v2页面或v2版评分行。LongBench-v2按官方Rows API行 `_id=66fcffd9bb02136c067c94c5` 展示真实四选项及答案D，省略语法书长上下文；四选项置于解读正文以遵守现有 `record` schema。Harvey任务附件未复制，Vals P-001不冒充私有评分题，LifeSciBench不复制附件/rubric，LHTB不声称已运行任务。
- `artifacts/candidates/2026-10-08-b-cases-adoption-proof.json` 保存本批源URL、HTTP状态、原始响应字节数/SHA-256、记录定位、短引逐字核验和内容投影。修改中按内容管线要求，将已核验的source URL登记在各条目 `sources`；未改分类、kind、definition或共享schema。
- 验证：`node_modules/.bin/vue-tsc.cmd --noEmit --pretty false`通过；`npm run validate`通过，核验151项公开条目、71条样例和17份报告。验证首次发现source URL登记缺失及LongBench-v2的 `record` 类型不可带 `options` 字段，均按既有schema修正后复验通过。未运行服务、构建或生成器。


- 第二批官方公开任务事实解读已接入8项：`medscribe`、`mind2web`、`mlcr-aa`、`osworld`、`paperbench`、`prbench`、`ruler`、`skillsbench`。对应评测JSON新增本地 `sampleSet`，补齐使用到的官方source登记；proof在 `artifacts/candidates/2026-10-08-b-cases-adoption-proof.json` 追加各源SHA-256、响应大小/时间、定位、短引字面核对和投影。修改原因是把官方页面/记录中可定位的具体任务目标展示为本站原创案例解读；影响限于这8条站内案例，不改分类、kind、definition或共享schema，许可状态只覆盖解读/必要短引或官方明确标注的数据集许可。
- 边界记录：MedScribe的公开对话例未标明真实/模拟，未复制逐字对话、SOAP输出或患者记录；Mind2Web示例按CC BY 4.0注明归属，未复制第三方网站素材；MLCR-AA示例不映射到private held-out评分题或Wisedocs公开行；OSWorld仅记录Chrome任务目标与expected true，不代表已执行；PaperBench只摘要APT论文复现目标；PRBench仅概述公开finance行首轮CCAR任务事实，不含回复、scratchpad、rubric或canary值，核对的HF数据卡与官方README未出现在线披露禁令；RULER标记为Table 2合成示意而非固定test row；SkillsBench只概述SEC季度分析任务和具名子问题，不提供答案或申报文件。
- 验证：`node_modules/.bin/vue-tsc.cmd --noEmit --pretty false`通过；`npm run validate`通过，核验151项公开条目、79条样例及17份报告。未运行服务、构建或生成器。


- 第三批官方任务事实解读接入8项：`spreadsheetbench-v2`、`tau3-banking`、`tax-agent-bench`、`terminal-bench-2`、`terminal-bench-2-1`、`terminal-bench-3`、`terminal-bench-4`、`terminal-bench-science-0-1`。对应条目JSON新增本地editorial record样例和实际引用来源登记，`artifacts/candidates/2026-10-08-b-cases-adoption-proof.json`追加源响应状态、SHA-256/字节数、检索时间、定位、逐字短引及投影。修改原因是把可定位的官方具体任务目标以原创说明接入图鉴；影响限于8项样例，不改条目分类/kind/definition或共享schema，任务数据与代码许可分别表述。
- 具体范围：SpreadsheetBench 2使用Version 2 / Example 1 Financial Modeling公开指令；τ³只写官方`banking_knowledge`域和当前主分支`task_001`（源路径仍为`data/tau2/...`），记录其版本/检索配置未锁定，不冒称其他银行快照；Tax Agent Bench为suite v2的P-001公开非计分题，无答案。Terminal-Bench 2.0与2.1分别以各自任务目录核对dna-assembly成员身份，并明确同一slug也出现在两版，不标为2.1独有；Terminal-Bench 3固定v3.0.0/commit 2b0442c的foodstuff-beta-activity；Terminal-Bench 4依据v4.0.0任务清单和Harbor详情整理layout-config-recreation2；Science以v0.1.0发布清单核对symbolic-regression，详情页标明revision 2、固定seed合成数据，不将其描述为现实观测或隐藏规则答案。
- 数据边界：未复制Spreadsheet工作簿、task序列/fixture/tests/solutions、Sr-90输入文件、设计图稿/字体、Science数据及reference solution；没有运行任何任务或将任务期望动作/输出冒充模型结果。Terminal-Bench公开页面出现的training-corpora/canary标记没有被误作在线披露禁令，也未复制其marker。许可状态仅覆盖本站原创解读/必要短引；底层任务、第三方材料和附件范围按来源证据分别保留未知或受限。
- 验证：`node_modules/.bin/vue-tsc.cmd --noEmit --pretty false`通过；`npm run validate`通过，核验151项公开条目、87条样例和17份报告。未运行服务、构建或生成器。

- 第四批B组官方案例接入2项：toolathlon-verified 的 find-alita-paper 公开任务，以及 vending-bench-2 官方文章中的过期Snickers退款运行示例。修改 content/benchmarks/toolathlon-verified.json、content/benchmarks/vending-bench-2.json 为 type=record、promptOrigin=editorial、excerpt=true；仅保存实际来源短引字符串，不加入答案或拼造原始记录。原因是官方公开源中已定位具体任务约束和具体模拟事件；影响为两个评测新增可见案例，并在复用声明中将许可严格限于本站原创解读和必要短引，未扩展到任务池、运行轨迹、邮件全文、附件或模型推理。
- Toolathlon案例标明 main 未固定版本，README Quick Example 与官方 task.md 两处交叉定位；task.md和仓库根 LICENSE 均未显示适用于任务数据的许可声明，不推断整个Verified题库授权。Vending-Bench 2案例来自 Andon Labs 2026-02-05公开文章：顾客因过期Snickers申请退款，模型邮件承诺$3.50、文章记载未实际付款；不把该行为当gold，且注明Arena为独立变体。Wandr当时未在本批次接入；经root复核，固定指令本身规定18+平台、每平台至少3项工作流主张及两类证据，是一项开放研究任务。先前未采纳不表示任务缺少具体要求；root在后续20项案例批次中已接入该任务的editorial案例。仓库Apache-2.0仍不自动覆盖第三方网页。
- artifacts/candidates/2026-10-08-b-cases-adoption-proof.json 追加两条采用投影和一条Wandr未接入证据，记录来源HTTP状态、响应字节数/SHA-256、时间、定位、逐字短引及投影；现有proof累计26条采用记录，另列1项未接入。未修改分类、kind、definition、151项目录、共享schema或生成器。
- 验证：node_modules/.bin/vue-tsc.cmd --noEmit --pretty false通过；npm run validate通过，核验151项公开条目、89条样例和17份报告。未运行服务、构建或生成器。全量目标仍未完成。

- Root更新纯 editorial 样例许可校验：src/content/schema.ts 允许仅含本站任务解读和真实短引的 editorial record 在底层数据许可为 unknown/restricted 时展示；若样例含原始数据、options、assets 或 gridTask，reusePolicy 仍须为 permitted。样例raw短引限240字符。src/composables/sampleLoader.ts 同步校验editorial标记、节选字符串和长度上限；src/lib/sampleAccess.ts 将本地样例区和操作入口命名为“真实案例”；src/components/SampleViewer.vue 区分“官方公开案例·本站解读”和“来源节选”，案例编号标为“本页案例编号”。tests/sample-origin.test.ts 覆盖未知数据许可下可展示原创解读及缺失标记、增加options、超长raw均拒绝。影响是将站内文字许可与底层题目数据许可分开。Root报告专项6/6和vue-tsc通过。
- 按root核对的原始许可事实修正37项纯editorial条目的reusePolicy：longbench-v2、mind2web、prbench、ruler限定于已确认Apache-2.0/CC BY 4.0覆盖的公开字段或论文片段，4项permitted；browsecomp、finance-agent、legal-research-vals、medscribe按官方披露限制/Proprietary边界记restricted；其余29项记unknown，包括lhtb（虽有仓库Apache-2.0，但任务数据授权未单独确认）。代码许可证没有扩展为任务数据授权；未改样例内容、case ID、sample.license或C组条目。
- 更正 artifacts/candidates/2026-10-08-b-cases-adoption-proof.json 中Wandr的历史批次状态：保留“本批未接入”，不再描述为缺乏具体要求；root已确认其公开instruction是含18+平台、每平台3+ workflow claims和两类证据要求的开放研究任务，editorial样例由root后续处理。仅更新必要的研究状态说明。
- 两项过期研究备注同步到当前核验范围：content/benchmarks/gdp-pdf.json 更正“样例可用性未核验”为已定位官方fryer wiring-diagram示例、题目/附件和第三方手册许可仍未知；content/benchmarks/terminal-bench-science-0-1.json 区分已查当前symbolic-regression rev2任务页与未下载完整v0.1.0包，并登记对应任务页来源。没有扩展成全包许可结论。
- 验证：node_modules/.bin/vue-tsc.cmd --noEmit --pretty false通过；npm run validate通过，核验151项公开条目、96条样例和17份报告。样例总数包含并行C组同期新增项；本批未运行生成器、构建或服务，全量151项目标尚未完成。

- Root新增20项官方公开任务事实解读：`bullshitbench-v2`、`swe-bench`、`swe-bench-verified`、`swe-bench-multilingual`、`swe-bench-pro`、`facts-parametric`、`mirrorcode`、`mysterymechanism`、`frontiercode-1-1-main`、`nl2repo-bench`、`frontierswe-v2`、`simplebench`、`weirdml-v2`、`rws-mgate`、`cyberbench-patch-v1-1`、`hyper-tau-bench`、`vibe-code-bench-1-100`、`vibe-code-bench-v1-1`、`hle`、`wandr`。对应20份 `content/benchmarks/<id>.json` 增加 `type=record` 的 editorial 案例及实际来源登记；`raw` 保留来源原文短引字符串，`excerpt=true`，未拼造原始记录对象，也未改条目 kind/category。原因是这些第一方来源可定位到具体任务要求或公开演示；影响限于对应条目展示本站原创中文事实解读和必要短引，底层数据/第三方材料许可继续按各自证据保留。HLE只取公开生态学演示事实与不超过10词的短引，不含gated行或标准答案；WANDR按固定公开指令记录18+平台、每平台3+主张及两类证据等实际任务要求，不再沿用此前“缺少具体任务”的阶段性排除描述。
- `artifacts/candidates/2026-10-08-all-cases-adoption.json` 追加逐项locator、revision、source与文件事实；来源登记使用已核对的精确URL并参照a2与second-pass核验。维护指南 `docs/CONTENT_MAINTENANCE.md` 现区分Source原始记录与editorial解读：纯文字editorial可在底层许可unknown/restricted下展示，但必须有官方公开且可定位的具体任务事实、本站原创说明和必要短引，`raw`是240字符以内来源字符串；原始数据、题面、选项、网格和媒体仍须有相应许可，明确在线展示禁令仍遵守。指数只复用明确composition成员已有样例。导入指南 `docs/LOCAL_SAMPLE_IMPORT.md` 将84项/18项/27条例及A/B/C等级标为2026-09-23历史快照，解释`no-train`/`canary`单独不自动构成在线展示禁令，并保留明确在线披露限制。
- 验证：Root报告上述两批各自执行 `node_modules/.bin/vue-tsc.cmd --noEmit --pretty false` 与 `npm run validate` 均通过；当前为151项公开条目、116条样例记录、17份报告。文档本轮仅做说明与历史口径更新，未改样例正文、评测分类、kind、schema、生成器或服务。151项每项至少一例的目标尚未完成。
- 本轮追加官方来源缺口与版本事实核验，新增 `artifacts/candidates/2026-10-08-final-gap-b.json` 和 `docs/research/2026-10-08-final-gap-b.md`，涵盖 EBR-bench、MedCode、Code Migration、CursorBench 4.0 及 FrontierMath 系列/v2两子集。原因是补齐最后缺口的可复核来源与记录定位，并纠正旧FrontierMath Tier 3短摘录缺少前置定义的问题；影响仅增加候选证据和研究说明，不改正式评测条目、样例、许可状态或151项目录。
- 证据事实：EBR官方更新报告GPT-6 Astra在原版取得100%并利用绕过时间限制的一张卡，官方方法页记录2026-09-22转v4且当前默认禁卡；MedCode与Code Migration官方Vals页均标注Proprietary，但已查页面未定位患者记录或具体迁移源仓库/题面，仅保留查找范围缺口；Cursor官方4.0 changelog列任务类别，官方博客明确其生产版本3.1，未把3.x示例映射到4.0。FrontierMath候选改用完整Tier 2递归排列题、Tier 1有限域计数题及Tier 4 BMO优化题，记录所有数学输入与约束；v2 hubs只验证tier级公开题数并链接公共题页，未发现题名到固定行ID映射。许可字段分别保留Epoch通用数据许可与题目/答案创作者权利的官方区分，不下具体题目许可结论。
- 校验：JSON重新解析确认7个唯一benchmarkId、必需证据/定位字段齐全；对10个官方页面进行公开HTTP GET，均返回200并记录响应SHA-256及检查日期。FrontierMath公共题页的三个短标题引用合计18个英文词，每项不超过10词。没有运行服务、构建、生成器或测试；以上为候选阶段取证，后续root采纳状态见下文。
- Root后续接入的实际案例事实按其提供的记录补入本节：B组共26项（先前20项及后续6项）；A组五项原始来源案例为CMMLU、Deep-SWE、CritPt、SWE-rebench、ProgramBench，前三项见 `artifacts/candidates/2026-10-08-a-source-adoption-proof.json`，SWE-rebench见 `artifacts/candidates/2026-10-08-swe-rebench-adoption-proof.json`，ProgramBench见 `artifacts/candidates/2026-10-08-second-pass-adoption-proof.json`；C组新增14项，ArenaVision加入一条公开博客示例，ToneBench撤下Script 7并改为Script 9。对应案例仍使用各自内容JSON与采用/来源proof；C组图像来源范围未核实的条目不据此宣称媒体可复用。Root另接入3项FrontierMath公开题解读和1项EBR公开运行事件；均保留版本、输入事实和来源范围边界，不将模型报告值写成题库标准答案。上述为root提供的实际修改与事实记录，未扩成151项完成结论。
- 阶段快照（OSWorld 2.0与OfficeQA Pro新增案例采纳前）：151项评测、136项含自有 `sampleSet`、147条记录；原始来源42项/53条，editorial 94项/94条；AA Intelligence Index另展示1条明确组成成员案例，共137页有案、14页待补。此前146条的验证结果早于BrowseComp-ZH论文Figure 1记录并行接入；该记录解释了本地计数比先前验证多1条。
- Root后来采纳OSWorld 2.0官方Task035，保持当前条目 `version=2.0`；具体事实和独立来源proof见 `artifacts/candidates/2026-10-08-osworld-2-public-case-proof.json`，没有把2.1版本任务归到2.0。另采纳OfficeQA Pro论文v1第4页Figure 3中可定位的UID0013任务：OLS任务覆盖1929–1942年联邦个人所得税净收入，要求按千位分隔格式输出；无答案，未读取受限CSV。旧2025年博客示例仍未映射为该Pro任务。proof见 `artifacts/candidates/2026-10-08-officeqa-pro-public-case-proof.json`。
- 最终计数（root已重生成并校验）：151项评测中138项含自有 `sampleSet`、共有149条记录；原始来源42项/53条，editorial解读96项/96条。AA Intelligence Index另通过明确composition成员展示1条，因此139页有真实案例、12页待补：GPQA / GPQA Diamond、HealthBench / HealthBench Hard / HealthBench Professional、Video-MME、MedCode、Code Migration、CursorBench 4.0、Mystery Game Puzzles、TapTap Maker、OpenAI internal coding。`docs/reviews/2026-10-08-all-cases-coverage.md` 与 `artifacts/2026-10-08-all-cases-coverage.json` 保存覆盖清单；两份README已更新计数及Source/editorial模式说明。
- Root报告最新验证：`vue-tsc --noEmit`通过；`npm run validate`核验151项/149条样例/17份报告；内容生成151项；全量测试46/46通过；`git -c core.safecrlf=false diff --check`通过且staged为空。Root还报告相对HEAD原有27条样例的prompt/raw/answer/assets及文件存在性均保留、0差异，当前新增122条。未启动服务、构建或发布；浏览器验收待完成。全量目标仍缺12项。
- 最终投影对照已通过，记录见 `artifacts/2026-10-08-all-cases-validation.json`：151条catalog entry、138个样例JSON文件/149条记录，逐项与源 `sampleSet` 完全一致；没有缺失或孤立样例文件。4个媒体素材（2个原有音频、2个新增PNG）与源文件的字节及SHA-256一致；45个许可引用准确对应35个独立许可文件；151条源JSON SHA与覆盖审计匹配；catalog投影不含样例正文。临时8个root采纳/核对Python脚本已从指定Temp根目录定点清理，正式数据与采集proof保留。未检测到本项目Node服务，也未启动服务。浏览器验收和生产build未执行；全量目标仍缺12项。
- 用户明确要求启动项目供其查看后，Root在工作目录 `E:\项目demo\benchmark show` 执行 `npm.cmd run dev -- --host 127.0.0.1`；Vite 8.3.0 ready，地址为 `http://127.0.0.1:5173/`，会话93172持续运行以供查看。启动时由现有 `predev` 脚本重新生成151项公开数据；没有修改业务代码或配置，也未执行生产build或部署。服务按用户要求保持运行。
- 本轮继续核查MedCode、Code Migration和CursorBench 4.0的官方公开UI/实际声明加载脚本，更新 `artifacts/candidates/2026-10-08-final-gap-b.json` 与 `docs/research/2026-10-08-final-gap-b.md`。修改原因是确认此前Vals页面缺口是否可沿其公开客户端路径定位样例，并校对Cursor具体演示的版本；影响仅为取证状态补充，不改正式benchmark内容、案例、分类、许可字段或共享schema。
- MedCode与Code Migration官方Vals页面（更新于2026-10-06、均标注Proprietary）SSR均为 `data-has-examples=false` / `data-active-view=results`。候选记录页面实际声明的40字节 `page.Vn21zqoU.js` 与1,539字节 `hoisted.CoU7OQMV.js` 的HTTP状态、SHA-256及行为：模块只初始化共享client，脚本读取页面examples标志；公开页面false时保留results，已检查路径没有病例/迁移任务载荷。只记所查页面与脚本路径的范围，不推断Vals其他页面没有公开演示。
- Cursor官方4.0榜单/变更记录列模型汇总分数及任务类别，没有逐项task ID或prompt；官方博客写明当时生产版本3.1。Composer 2官方报告确有Appendix C.1具体任务，但报告明确把结果标为CursorBench-3，因此不将其映射为4.0样例。候选同时标注该PDF公开解析、未下载完整文件。JSON结构复核仍为7个唯一项目、必需字段齐全；未运行服务、构建、生成器或测试。

## 2026-10-08 — 新增评测的内容深度、图标与真实样例补齐

- 原因：用户要求逐项说明上一轮新增59项是否联网、有无图标和具体内容，并按现有架构落实。基线盘点确认59条已进入原内容投影，但57条 `brandIds` 为空、2条复用Epoch图标，新增站内样例为0；170条来源登记与152个不同URL不能单独证明任务内容完整。上一轮“完成”只覆盖收录/分类/基础说明，未完成图标与可许可原题接入。
- 架构核对：完整读取既有品牌表、严格schema、内容生成/资产校验管线、`PublisherMarks`、卡片/详情及样例组件和维护规则。继续使用 `content/brands.json`、`content/assets/logos/`、条目 `brandIds` 与 `sampleSet`、独立生成样例文件和原加载器；不增加页面、字段、图标映射服务、样例渲染器或依赖。
- `content/brands.json`、`content/assets/logos/`、`docs/LOGO_SOURCES.md`：从第一方真实链接核验并新增27种标识（品牌总计58），覆盖33项新条目；其它26项复用既有发布方标识。59项均已通过原 `brandIds` 绑定；新增标识中11为项目标识、11为发布方Logo、1为作者头像、4为官方账户identicon，四个identicon不称专属Logo。默认React图、空白图及TubeLab的404素材已排除，SVG/图片格式与哈希核验通过。
- `content/benchmarks/`精确59项内容深化：复核并改善354个内容字段，22条补真实字段结构、31条补具体文件/运行产物，补任务输入输出、执行步骤、评分公式、实际官方入口和私有边界。ProgramBench交付路径、Hyper-τ任务配置、PR固定多轮历史末轮作答、EQ提示/章节/persona、SWE环境与测试清单等均回第一方核对。Longform更新为v1.11/Sonnet4.6；真实浏览器核对LiveBench当前2026-06-25为7类23任务，与首发6类18任务分开；ArXivLean六月数据没有完整answer，形式化目标不冒作证明答案。
- `sampleSet`与 `content/assets/licenses/*-sample-source.txt`：主agent用原固定Parquet/CSV重新核对9条源文件、完整原记录、题面/答案、raw投影和许可材料哈希，全部一致后采用。MathArena三项、PRBench Finance/Legal、SimpleQA Verified、LiveBench共7条目展示9条站内样例；原有27条不变，全站36条/25个评测有站内样例。PR排除第三方参考文本和模型结果，不生成标准作答；ArXivLean题面直接用formal_statement原字段，含sorry仅为待完成目标；LiveBench旧release明确展示题型，不冒作当期完整题集。许可材料共7份，按已有asset管线发布。
- 事实候选：`artifacts/candidates/2026-10-08-expansion-completeness-facts.json`、`2026-10-08-brand-architecture-facts.json`、`2026-10-08-expansion-brand-assets.json`、`2026-10-08-public-sample-records.json` 保存盘点与核验材料；单项联网/完整内容/官方入口/站内原题/图标将分别统计，不用链接数或schema通过代替。
- 验证与执行边界：各品牌和内容批次直接 `vue-tsc --noEmit` 与严格schema检查通过；最终生成、内容校验、样例原文与素材、实际页面验收完成后补记。复用当前项目服务，未新启开发服务、未生产构建、未调用网页端GPT、未提交推送发布。
- 当前自动检查：严格TypeScript、151公开条目/36真实样例/17报告内容校验、现有44/44测试通过；独立源文件/原记录/题面/许可哈希9/9通过，原18个带样例的源JSON整文件SHA-256未改变。`README.md`、`README_ZH.md` 更新36样例/25评测快照；`docs/reviews/2026-10-08-expansion-deep-audit.md` 逐项列59个名称、第一方依据、内容、标识类型和真实样例状态，原覆盖记录标注为第一轮阶段。
- 浏览器地址核查：5173已被另一个RAG项目占用，5174也显示RAG；已通过进程路径确认不属于本仓库，因此没有停止这些服务。UI验收尚待图鉴现有地址，未把其它页面或上轮截图当作本轮通过证明，未绕过约束启动开发服务。

## 2026-10-08 — 引用位置收拢，取消独立编号行

- 原因：用户指出论文式编号仍大量单独成行，要求按阅读内容保留、移动或删除；本轮继续共用模板和公共提示层，不改逐条数据或来源库存。
- `EvidenceLinks.vue` 删除block属性和独立行样式，引用始终参与行内排版；编号可逐个自然换行，保留统一hover、键盘与点击定位。
- `DetailView.vue`：任务来源放在任务标题旁，并排除紧邻定义已有的完全相同来源；组成表依据放在说明句末；数据画像依据放在概述句末；访问的额外依据放在卡片标题旁；许可依据放在许可记录句末；关系依据放在关系说明句末，说明移出主链接以避免嵌套链接。
- 删除本地样例和综合指数样例区外围重复编号。本地样例已有原始记录出处/许可，综合指数已有组成方法与成员链接；结构化来源仍完整保留。
- `SampleViewer.vue`：非本地样例的必要补充依据贴在获取说明句末，排除已有官方入口；不新增独立引用行。
- 当前内容源为105个已发布条目，本轮验收覆盖最新目录；原有其他任务新增内容、分类、README等改动保留。
- 手机检查发现自然断行仍可能使单个编号落到末行；公共引用组件为直接包含引用的说明段落、许可记录和标题启用text-wrap:pretty，不逐页设置换行。完成时目录进一步更新为151项，全部按当前页面重新核对。
- 进一步精简：数据获取卡排除已在数据概况引用的相同URL；关系卡排除已在本条定义或版本说明引用的相同URL。仅减少重复显示，保留新出处、不同hash及所有结构化来源；共用模板自动适用于151项及后续新增条目。维护文档同步取消block模式和更新保留/去重规则。
- 按实际行矩形复核，自动换行仍会把部分编号独立推到末行，最终改用公共 `CitedText.vue` / `lib/citationText.ts`：Intl按词分段，完整句末词、尾部标点与引用不可分行，其他正文自然换行；取消尝试的text-wrap:pretty规则。所有共用文本位置接入，不改写原文。新增句末词测试覆盖中文、英文、组合字符、emoji、空文本和原文完整性。
- 最终验证：严格TypeScript、44/44测试、151条目/27样例/17报告校验、git diff --check通过；151页最终桌面1280×720与手机390×844全部实开，按正文词和引用的行矩形逐一测量2,475个保留入口，无独立编号行、横向溢出或失效引用目标。折叠研究记录不计入可见行测量，来源库存保留。
- 交付 `artifacts/citation-placement-validation.json` 与 `artifacts/citation-placement-preview.jpg`，保存最终逐页结果和960×884实际任务区截图。重新定位的组成引用支持聚焦提示、Esc关闭与点击原来源。
- 验收中原预览服务停止，已检查端口空闲后恢复用户预览；本轮没有编辑正式内容JSON或来源资料，不改其他任务的目录扩充。未运行生产构建、提交、推送或部署。

## 2026-10-08 — Benchmark 来源补齐与分类优化

- 原因：用户确认对 AIHOT 评测来源目录的遗漏与分类分析后，授权全部优化；在本轮开始时已有未提交修改上继续工作，不覆盖原有界面、样例或引用优化。
- `content/categories.json`：新增 `writing`（写作与设计）及 `general`（综合评测与指数），复用现有图标；数理分类纳入物理推理，多模态分类名称纳入音频，指令与偏好描述补充情绪交流。影响目录筛选、分类名称和详情面包屑；不新增字段或依赖。
- `CONTEXT.md`、`docs/CONTENT_MAINTENANCE.md`：明确主分类、能力标签和综合指数的含义，按主要任务选择分类；区分自然语言和编程语言、创作长篇和长文理解、评测本体和机构运行协议，保留已有版本 ID 与来源约束。
- `content/benchmarks/`：新增 59 个条目，覆盖编程/科研 19 项、专业工作/知识 20 项、创作/设计/视觉/语言 17 项，另拆出 APEX-Agents 1.1 与 FrontierMath v2 两个难度子集。原条目 ID 保留；新增数据均只解释公开任务协议，不复制题目、模型输出或媒体。完整文件与 90 项来源映射见 `docs/research/2026-10-08-aihot-coverage.md`。
- 既有分类：AA 智能指数转入 `general`；APEX-Agents、AutomationBench、AutomationBench-AA 和 Terminal-Bench-Science 转入 `work`。通用终端与多工具评测仍归 `agents`；新增 LHTB 依据跨领域任务范围归 `agents`。HLE/GPQA、长文本与界面定位保留既有测量目标分类。
- 既有版本与关系：APEX 原版只保留 480 题范围，1.1 独立说明 240 题与 Harbor/裁判修订；任务指令与评分参考材料分开。FrontierMath v2 明确 295+43=338 题及 10+2 个公开示例，清理错误标注的发布来源和子条目无关来源。Arena 三专项、SimpleQA Verified、τ³-Banking 与 AA 多语言指数通过 `related` 连接原条目；机构复测在已有 Terminal-Bench 条目中说明，不重复建题库。
- 独立本地内容审查修正：M-GATE 语法主指标为 MCC/F1，解析失败用裁判归一化标签；APEX 许可采用 `restricted`，区分官方明确禁令与本站不复制范围；SpreadsheetBench 2 采用 V2 论文和仓库依据，区分 297 项编辑指标和 321 项含可视化汇总；Code Migration CLI/COBOL 权重为 75%/25%；删除未核实的 Mercor 专属别名与重复引用。
- PRBench 保留首发项目的 19,356 项准则与当前 HF 卡 18,692 两种来源快照，不推断差异原因；Finbenchmark 删除未核实的作者姓名，WeirdML 将评测作者与 Epoch 复测/登记方职责分开，避免把报告者当原发布者。
- `src/views/GuideView.vue`：复用现有任务入口与案例结构，新增写作设计和综合评测入口及两个读榜案例，通用工具入口与专业工作分类含义统一；没有新增筛选状态、组件或样式。`README.md`、`README_ZH.md` 更新 151 条/10 类快照，原有 27 条样例、18 个站内样例评测和 17 份报告数量不变。
- 名称与关系编辑覆盖 15 个既有条目：`aa-intelligence-index`、`apex-agents`、`arena`、`automationbench-aa`、`automationbench`、`critpt`、`finance-agent`、`frontiercode-1-1-main`、`frontiermath`、`hle`、`scicode`、`simpleqa`、`tau2-bench`、`terminal-bench-4`、`terminal-bench-science-0-1`。AIHOT 的展示名称作为已核实的搜索别名接入；LiveBench 分项回到同一体系，未核实的 Mercor 专属名称不伪装为同义名。
- 最终自动验证：严格 `vue-tsc --noEmit`、151 公开条目/0 草稿生成、151 条目/27 样例/17 报告校验、43/43 全套测试、12/12 搜索与分类专项、`git diff --check` 通过。使用实际 `recognizeNames` 核对 90 行：89 行唯一精确命中、1 行仅本体对应且专属协议未核验；全库没有跨条目归一化名称冲突。
- 信息完整性：对本轮开始时 92 个条目的 `sampleSet` 逐项比较序列化 SHA-256，没有变化；原有27条任务的题面、答案、raw、选项、素材、来源、许可和取样日期保留。两个 `artifacts/candidates/2026-10-08-aihot-*.json` 仅为事实候选，不作为未复核即自动发布的输入。
- 实际浏览器：1365×900、390×844 下实开78路径，共156视图，覆盖全部59新详情、15旧条目及首页/新分类/指南；标题、分类计数、指南6入口/12案例、内部锚点与整页溢出均通过，无捕获运行异常。额外两种宽度实开三个新/综合条目对比，手机展开全部10分类筛选通过；截图逐张查看。首次后台帧等待超时的空记录不计为验收，最终完整重跑成功。
- 验收文件：`artifacts/2026-10-08-aihot-source-audit.json`、`artifacts/2026-10-08-aihot-browser-validation.json`、`artifacts/2026-10-08-aihot-extra-ui-validation.json`、`artifacts/aihot-expansion-desktop.jpg`、`artifacts/aihot-expansion-mobile.jpg`；覆盖报告为可提交文档，候选与截图仍按项目现有目录约定保存。
- 收尾：复用原先运行的本项目 Vite完成验收，并按项目约束停止该服务；未另启动服务。浏览器视口覆盖已清除，临时请求/检查脚本删除；未生产构建、未运行真实benchmark、未下载受控任务、未检测全部外链存活或验证线上状态。
- 执行边界：不启动开发服务、不运行生产构建、不调用网页端 GPT；不提交、推送或发布。许可未核实的任务不复制为站内样例，原有样例保留。

## 2026-10-08 — 全站论文式引用与公共悬停提示

- 原因：用户要求所有正文依据编号改为论文式上标，并在框架公共层统一hover，不逐页定制；继续使用修复分支和原始来源编号。
- 新增 `src/components/UiTooltip.vue`、`src/styles/tooltip.css`，并通过 `src/styles/main.css` 全局加载提示样式。公共组件负责悬停/键盘聚焦、原生hint顶层、屏幕边缘定位、移入浮层持续显示、Esc/失焦/导航关闭和监听清理；不新增依赖。
- `EvidenceLinks.vue` 统一渲染sup引用，去掉“依据”文字和按钮边框；提示展示来源编号、类型、名称和域名，aria-describedby关联说明，不再同时输出原生title。点击保留现有参考资料锚点及URL查询状态，实际触发区域至少24×24px。
- `DetailView.vue` 仅调整共用模板14个引用位置：段落编号放到句末，表格/卡片整体依据使用紧凑脚注；全部92个详情一起生效，没有逐条修改内容或页面。`detail.css` 删除旧引用间距和触发宽度覆盖，防止破坏新的统一样式。
- 验证：第一批组件和公共样式修改后严格TypeScript检查通过；本批完成后继续类型、既有测试和实际浏览器hover/键盘/边界验收。
- 最终验证：严格vue-tsc --noEmit、43/43既有测试、92条目/27样例/17报告内容校验通过。全部92详情在1280×720、390×844实开，核对2,171个上标入口的来源名称/类型/域名、aria-describedby、编号目标与唯一提示ID，无遗漏、空提示或整页溢出；898×884与1365×900补充交互检查。
- 鼠标与键盘：悬停触发、移入提示继续阅读、移出关闭、键盘聚焦与Tab切换只显示一个提示、Esc关闭且保留焦点均通过。手机长来源标题和屏幕左边缘定位正常；Arena折叠定位点击后展开；MMMLU原始样例查询参数在引用跳转后保持，导航不会遗留浮层。
- `docs/CONTENT_MAINTENANCE.md` 补上标/脚注和公共静态提示的复用约定，避免后续重新出现页面私有hover实现。原始内容与来源库存未改；未运行生产构建、提交、推送或发布。本轮复用用户已打开的预览服务，没有另启开发服务。
- 验收证据：`artifacts/citation-validation.json` 保存92页桌面/手机检查及交互结果，`artifacts/citation-hover-preview.jpg` 保存898×884真实悬停截图；与上一轮全站修复的证据分别记录。
- 收尾：浏览器error列表为空，临时验收页关闭、视口覆盖恢复；已重新打开AA指数的评分区域供用户查看上标及悬停提示。沿用用户浏览预览，未另启服务。

## 2026-10-08 — 按用户要求打开修复后网页

- 原因：用户要求打开网页查看本轮UI/UX修复结果；复用现有本地Vite，无源码修改。
- 确认5173端口空闲后启动127.0.0.1:5173，在浏览器打开首页并保留页面；已确认显示92个评测、8类能力和27条真实样例。
- 本次为用户浏览启动，预览保持运行；上一轮修复验收服务已结束，本次启动单独记录。未提交、推送或部署。

## 2026-10-08 — UI/UX 全量修复验收与交付

- 分支：`codex/uiux-audit-fixes`。沿用修复前已有未提交修改，所有统计与完整性检查均比较本轮开始时的工作树快照。
- 交付 `docs/reviews/2026-10-08-uiux-fixes.md`：逐项对应原审查问题，列明源码/样式/测试/维护文件职责，以及全部92个内容文件的编辑字段、摘要长度和外链前后数量。原审查报告继续保留修改前状态。
- 交付 `artifacts/uiux-fixes-validation.json`、`artifacts/uiux-fixes-desktop.jpg`、`artifacts/uiux-fixes-mobile.jpg`：保存逐页DOM验收数字、27条样例状态、10个指南目标及17个发布卡定位，截图来自实际修复后的页面。
- 全量文案结果：85个条目有编辑变化，49条摘要缩短；全部摘要不超过80字符，最大79。23条样例解读围绕题目任务，161条研究过程限制进入折叠记录。
- 信息完整性：27条样例的原题、raw、选项、答案、图格、媒体、来源、许可及取样日期均与快照一致；270条原限制的文字及来源保留在正文或记录。名称、版本、任务协议、指标、关系、来源库存和verifiedAt均未改变。
- 范围保护：对快照中本轮范围以外的302个文件逐个比较SHA-256，全部一致；README、原内容管线、模板、架构说明及既有截图没有附带改写。
- 引用结果：92页外链DOM节点由2,869降至862（约70%）；AA指数16→2、Terminal-Bench 4.0 58→11、MMMLU 33→10。原库存中同页不同hash定位完整可达，因此逐页唯一完整地址之和637→671；不是新增资料或HTTP请求量。
- 自动验证：严格vue-tsc --noEmit、内容生成92公开/0草稿、92条目/27样例/17报告校验、全套43/43测试、git diff --check均通过；未增加依赖。
- 浏览器验证：98个明确路由在1365×900和390×844实开，无整页横向溢出；92页无失效内部编号或空画像卡；27条样例分别在两种视口显示，答案默认收起。样例分享刷新/第二题/历史返回、折叠引用定位与刷新、对比空行/混合缺项/键盘固定表头、搜索播报/列表/目录返回、指南10个案例定位均通过。
- 验证边界：浏览器error列表为空；保留原有vite-ssg触发的Vue Router next()弃用提示。未进行生产构建、全部外链HTTP存活检测、真实基准运行、真机安全区或线上验收。
- 清理：仅终止本轮启动的Vite，确认127.0.0.1:5173不再监听；浏览器视口已恢复、临时页已关闭。未提交、未推送、未部署。

## 2026-10-08 — UI/UX 修复（五）：许可文案复查

- `content/benchmarks/mmmlu.json`：数据访问只说明 CSV 获取，许可记录、转载范围与代码许可边界各表达一项；测试污染说明保留在评分限制和原始核验记录，避免许可区再重复两次。
- `content/benchmarks/genebench-pro.json`：许可区只说明适用材料和归属要求；10/129 题范围和公开参考答案继续由数据概况说明。站内样例原因改为题面范围，不再声称题旁的解读会讲核验冲突；原标题与原题面冲突仍保留在核验记录。
- 原因与影响：浏览器和文案复查发现仍有职责交叉；以现有事实收拢表述，不改变来源、许可状态、原题、答案或研究记录。

## 2026-10-08 — UI/UX 修复（四）：全量文案职责整理

- 修改 `content/benchmarks/` 中 85 个条目的编辑文案：49 条超过80字符的摘要改为任务与关键区别；具体筛选、研究工作流、长对话和来源计数仍在对应任务/数据/限制中说明。
- 75 个条目的161条研究过程限制迁移到带原来源的 `researchNotes`；任务/版本/评分比较所需条件按原说明保留短句。数据和样例字段中的本轮下载/哈希/权限核验过程亦集中记录，41处字段按职责改写，数据访问要求删去过程流水。
- 23 条真实样例的 explanation 改为该题的任务与判断要点，需保留的原取样/节选/许可边界进入核验记录；未改变 prompt、raw、选项、答案、图格、媒体、来源或许可字段。GAIA 等许可 scope 已逐句包含的 boundaries 不再重复列出。
- 本轮仅更新实际编辑条目的 `updatedAt`，不改 `verifiedAt`；此操作不声称重新研究外部资料或独立运行基准。来源库存与已登记外链均保留。
- `App.vue`、`PublisherMarks.vue`、`BenchmarkCard.vue` 补品牌/评测名称的禁翻译；`sample-viewer.css` 补维护说明折叠样式并删无用外部状态标题样式；`main.ts` 使用现有稳定ASCII锚点，避免无效转义引发解析异常。
- 验证：内容生成92项、严格 TypeScript检查、92项/27样例/17报告校验通过；样例加载/模式/URL专项8项通过。接下来执行全套自动测试、修改前后信息完整性与实际页面检查。

## 2026-10-08 — UI/UX 修复（三）：样例分享与维护约束

- 新增 `src/lib/sampleLocation.ts`；`SampleViewer.vue` 用原始记录 ID 和 read/raw 模式更新现有 URL，加载完成/历史返回恢复状态，连续操作使用最新题目；答案展开与选项仍本地保存。
- 样例区删去与状态标签相同的小标题；解读标题改为任务导向，原题/答案/raw/编号禁用自动翻译；维护者收集样例说明改为折叠，选择控件补属性，样例数量变化提供 polite 播报。
- 新增 `tests/sample-location.test.ts` 验证延迟加载、分享地址、连续换题/模式和历史恢复；更新 `content.test.ts` 图片合法夹具和 `sample-loader.test.ts` 无效尺寸案例。
- 修改 `docs/CONTENT_MAINTENANCE.md`：明确短摘要、研究记录、字段职责、编号引用、原始图像宽高和样例分享地址，减少后续内容重新引入重复说明。
- 验证状态：本轮结构和尺寸修改后严格 TypeScript 检查通过；本批继续执行类型与样例专项测试，最终统一记录。

## 2026-10-08 — UI/UX 修复（二）：详情职责与对比定位

- 修改 `DetailView.vue`：阅读顺序调整为任务、样例、评分、数据、版本、资料；评分者/比较条件并入评分，公开核验归数据，版本解读归关系；只渲染非空画像并集中说明缺项。综合指数样例区直接定位成员样例，按钮按真实动作命名。
- 详情采用 `SourceList.vue`，编号可到达每个原始段落；数据/外部样例主入口从邻近依据中排除。模型发布引用改为 `/releases/#<release.id>`，评分指南改为 `/guide/#metrics`。
- 修改 `CompareView.vue`：全空读分维度隐藏，局部缺项用一次说明和短标记；关键限制分条展示前两项，完整内容在现有详情；参考资料入口覆盖全部来源。`reading.css` 固定首列和表头，限定局部纵向滚动，并增加月份/指南目录样式。
- 修改 `ReleasesView.vue`：按月份组织17份资料，增加月份目录和稳定卡片 ID，日期采用 UTC 中文 Intl 格式。`main.ts` 的深链接滚动按响应式偏移，自动展开目标的 details 祖先。
- 修改 `schema.ts`：研究过程新增可选且带来源的 `researchNotes`，限制数组允许为空以避免虚构占位事实；图片素材必须提供正整数宽高。`SampleMedia.vue`、`sampleLoader.ts` 和 `sample-viewer.test.ts` 同步图片尺寸展示/运行时校验/夹具。
- 修改 `detail.css`：编号来源卡和折叠定位、集中核验记录、评分解读和组成样例入口的样式均归详情域。
- 验证：第一轮和详情结构完成后直接执行严格 `vue-tsc --noEmit`，均通过；内容调整与样例分享仍在实施。

## 2026-10-08 — UI/UX 修复（一）：引用与基础交互

- 原因与原则：按全站审查结果修复重复呈现和规范缺项；沿用现有组件、路由与视觉，使用静态编号引用保留精确来源。
- 分支与基线：创建 `codex/uiux-audit-fixes`；已有修改原样保留，并在系统临时目录保存修改前文件快照，供本轮增量核对。
- 新增 `src/lib/sourceReferences.ts`、`src/components/SourceList.vue`：同一页面合并资料卡，原始 URL/hash 各自保留编号和定位；`EvidenceLinks.vue` 改为简短内部引用，支持排除同区块主入口。
- 新增 `src/lib/displayFormats.ts`、`src/lib/sampleAccess.ts`：集中稳定的中文日期/计数和样例动作命名；`BenchmarkCard.vue` 的样例入口改为明确动作并禁止翻译名称。
- 修改 `ExploreView.vue`：常规结果数量增加 polite 状态播报；搜索、批量输入及筛选补 name/autocomplete，批量占位符补省略号。
- 修改 `GuideView.vue`：10 个课程新增稳定 ID 和页内目录，案例跳到相应任务、评分、数据或组成栏目；`AboutView.vue` 合并重复来源/核验说明。
- 修改 `tokens.css`、`base.css`、`layout.css`、`benchmark-card.css`、`index.html`：焦点环改用可读紫色；补触摸动作、focus 滚动留白、safe-area、屏外卡片 content-visibility、标题平衡和统一主题底色。
- 验证状态：本轮实现中；类型检查和最终浏览器记录后续补充。未提交、未推送、未部署。

## 2026-10-08 — UI/UX 全站审查与重复内容分析

- 原因：用户主动调用 web-design-guidelines，要求详细审查每页 UI/UX，重点检查卡片详情的说明、文字、外链与重复信息；遵循最简原则，本轮只形成审查文档，不修改业务界面或内容数据。
- 新增 `docs/reviews/2026-10-08-uiux-audit.md`：记录最新规范来源、主页面逐项分析、92 个详情的统计附表、27 条样例核验、问题对应文件行号、重复引用与重复入口的区别，以及建议的最小实施顺序。
- 审查发现：78/92 页数据访问入口与邻近依据链接精确重合，68/74 个非站内样例页存在同样情况；AA Intelligence Index 页同一方法地址生成 16 个外链节点；30 个详情的数据画像产生 61 个重复占位；对比固定读分行产生重复空值说明；部分摘要过长，核验过程说明多处进入主要正文；还记录焦点对比度、搜索结果播报及精确导航等规范/体验问题。
- 验证：本地 vue-tsc --noEmit 退出码 0；实际打开全部 92 个详情的 1365px、898px、390px 布局和其余 6 主路由的桌面/手机布局；18 个评测中的 27 条真实样例逐条切换，无整页横向溢出或媒体错误提示；验证搜索 URL、键盘对比、刷新恢复、表格键盘滚动及答案/原始数据切换。
- 统计复核：报告附表包含 92 个唯一条目 ID，无缺漏；外链 DOM 节点合计 2,869，逐页唯一地址数相加 637；包括折叠区域中的链接，不能解释为网络请求次数或全站唯一地址数。
- 影响与边界：仅新增审查报告并追加本条日志；业务文件集合在文档写入前后 SHA-256 一致，保留既有未提交改动。未运行生产构建、自动测试套件、全部外链存活检测、线上部署或网页版 GPT 评审。浏览器 error 列表为空，存在 Vue Router next() 弃用警告，未修改依赖。
- 服务：用户本轮明确回复“你自己启动”后使用本地 Vite CLI 启动 127.0.0.1:5173；检查完成已终止本次服务，确认该端口不再监听；没有运行内容生成管线或 npm run build。

## 2026-09-28 — 标题去除火箭与 Logo 候选设计

- 原因：按用户要求简化标题，并提供差异化 Logo 供选择，遵循最小改动原则。
- 修改 src/App.vue：仅删除站点标题后的火箭装饰，保留名称、副标题和现有图标。
- 使用内置 GPT Image 生成一张 4×4、01–16 编号的候选图；包含几何、字母、书籍、量尺、像素、印章、线条与立体等不同设计方向，待用户选定后再接入正式 Logo。
- 验证：内容生成与严格 TypeScript 检查通过；App.vue 差异检查通过。未启动服务，未提交或部署。

## 2026-09-28 — 评测读分模板与综合指数补全

- 原因：文章对照发现综合指数组成、评分者、运行条件与版本变更缺少集中展示；本轮复用现有内容管线、详情、对比与指南，不引入模型成绩库或重复页面。
- 状态：实现、内容核对与本地验收已完成；未提交、推送或部署。
- `src/content/schema.ts`、`src/content/interpretation.ts`：增加逐栏目带来源的可选读分解读，以及总权重必须为 100% 的指数组成；详情与对比共用栏目定义。
- `scripts/content-pipeline.ts`：指数成员进入现有引用校验和删除保护，避免产生指向草稿、缺失条目或自身的公开链接。
- `src/views/DetailView.vue`、`src/views/CompareView.vue`、`src/styles/detail.css`：复用 EvidenceLinks 和现有网格展示读分提示；通用组成表链接到已有详情，窄屏可局部横向滚动。
- 本轮按要求未使用网页端 GPT 评审。
- `content/benchmarks/`：新增 AA 智能指数、AA-Briefcase、AA-Omniscience、AA-LCR、GDP.pdf、CritPt、AutomationBench-AA、Terminal-Bench 3.0 共 8 项；目录增至 92 项。未增加原题转载，27 条站内样例保持不变。既有 `arena.json`、`gdpval-aa-v2-1.json`、`terminal-bench-4.json` 补读分说明及编辑日期，不把局部核对冒充整条重新核验。
- `content/templates/benchmark.json`：草稿提供四个读分栏目，正式发布前逐项填依据或删除未整理栏目。
- `GuideView.vue`、`ExploreView.vue`、`reading.css`：增加四个工作任务入口，直接复用目录分类 URL；原指南增添综合分、真人偏好、不确定性与任务成本案例。
- `tests/content.test.ts`、`tests/search.test.ts`：覆盖权重、来源、成员失效、撤回/删除保护、投影和名称版本隔离。
- `README.md`、`README_ZH.md` 同步 92 项内容与新功能；`docs/CONTENT_MAINTENANCE.md`、`docs/ARCHITECTURE.md` 记录可选字段、模板填法和引用保护；`docs/research/2026-09-28-score-reading.md` 保存本轮第一方证据与未核实边界。
- 最终验证：严格 TypeScript 与内容生成通过，92 条目、27 条样例；42 项自动测试全部通过。生产构建完成 98 个路由，核验 97 个静态页面及 Pages 404；git diff --check 通过。主包仍有体积提示（694.30 kB，gzip 193.55 kB），本轮未扩大到打包架构改造。
- 真实浏览器：桌面读分卡片、指数组成与成员跳转正常；390px 视口下详情组成表与两项对比局部滚动，页面实际宽度和内容宽度均为 375px。指南任务入口进入现有分类，AA-LCR/GDP.pdf 加入对比后显示共用解读与来源；控制台无警告或错误。视口已恢复，临时页面已关闭，截图保存在 artifacts/score-reading-preview.png。
- 边界修正：GDP.pdf 官方数据卡返回 401，访问与样例标为受阻/未核验，不推断为私有；移除 AA 指数和 AutomationBench-AA 将方法页误当数据入口的 URL，复用访问说明回退。详情空栏目统一说明本站尚未整理，避免暗示官方未披露。
- 临时生产预览已停止；没有启动开发服务，没有变更线上站点。

## 2026-09-23 — 无站内样例入口修复与五条官方数据接入

- 原因：用户发现“没有站内样例”可能被误读为“benchmark 没有数据”，并要求所有无样例条目提供准确外部入口，同时研究用户自行下载官方数据后选取一条真实记录公开展示的合规流程。
- 逐项复核 71 个无 `sampleSet` 条目的 `dataAccess`、`sampleAccess` 与证据链接。专项 197 个去重入口没有确认失效链接；13 个 403 属官方站访问策略，2 个 HEAD 客户端失败经 GET 为 200。审计明细写入 `artifacts/source-link-audit.json`。
- 14 个重点条目修正泛主页、错误的数据含义或缺失的访问入口；另为 DeepSWE、SkillsBench、Terminal-Bench 2/2.1、MathVista、LifeSciBench、MMMU、MCP-Atlas、MMMLU 增加精确官方任务页、示例页或 Viewer。相关 `content/benchmarks/*.json`、`docs/research/benchmarks/*.md` 和存在的候选副本保持同步。
- 全站审计发现 BFCL 两个旧博客锚点底页已 404，改用官方 GitHub 数据 README 的 V1 分类和 Evaluation 位置；同步修正 BFCL V4 计分 Agentic 与非计分 Format Sensitivity 的规模口径。新链接均返回 200。最终覆盖更新 `artifacts/source-link-audit.json`，复核 547 个来源/发布链接；唯一 HEAD 404 为 GET 200 的 StepFun 官方页面，没有剩余经 GET 确认的 404。
- `SampleViewer.vue` 对没有专用样例入口的条目使用 `sampleAccess.sourceUrls[0]` 显示“查看官方说明”；`DetailView.vue` 对没有专用数据入口的条目显示“查看官方访问说明”。只有数据公开且 `reusePolicy=permitted` 时才提示用户提交本地下载文件复核，避免鼓励复制受限数据。
- `content/benchmarks/genebench-pro.json`、`mcp-atlas.json`、`mmmlu.json`、`mrcr.json`、`mrcr-v2.json` 各新增一条来自官方固定版本的真实记录，并同步 reaudit 候选与研究档案。长上下文使用明确标注的真实节选；MCP-Atlas 不含 claims、trajectory 或外部服务返回。
- `content/assets/licenses/` 新增或复用覆盖数据本身的 MIT、CC BY 4.0、Apache-2.0 许可原文；`artifacts/research/` 保存 MRCR 两项的下载版本、文件哈希、行位置与行哈希。当前站内样例由 13 个 benchmark、22 条增至 18 个 benchmark、27 条。
- 新增 `docs/research/2026-09-23-downloadable-sample-candidates.md` 与 `docs/LOCAL_SAMPLE_IMPORT.md`：接入前 71 项分为 A 类 5 项、B 类 44 项、C 类 22 项；A 类已完成接入，当前剩余 66 项。README、产品设计和内容维护手册同步当前数量及用户本地数据导入门槛。
- 最终检查通过：84 条公开内容、27 条样例、17 份发布资料；75 份 reaudit 候选；严格 TypeScript；12 项自动测试；生产构建 90 个路由并通过 89 个静态页面与 Pages 404 检查。全局 `npm`/`npx` 启动器仍指向缺失文件，本轮使用项目内执行器，未改用户全局环境。
- 真实浏览器覆盖五条新增样例、SkillsBench、GPQA 与 OpenAI 内部评测；375px 宽度无整页横向溢出，控制台无警告或错误。4173 启动时被其他进程占用，本轮改用 4174 并只停止自己启动的预览；最终 4173/4174 均无监听。重新生成 `artifacts/benchatlas-static.zip`：3,165,615 字节、263 个条目，含 84 个详情页、18 份样例 JSON、11 份许可、首页、404 与 `.nojekyll`。

## 2026-09-23 — 国内六家模型发布页与九项 benchmark 扩展

- 原因：用户要求继续核查智谱、DeepSeek、Kimi、MiniMax、阶跃星辰和通义千问的官方模型发布页，从厂商公开成绩表中识别尚未收录的 benchmark，并继续遵守真实来源、版本分离和不编造样例的要求。
- 新增三份厂商研究记录：`docs/research/2026-09-23-china-releases-zhipu-deepseek.md`、`2026-09-23-china-releases-kimi-minimax.md`、`2026-09-23-china-releases-stepfun-qwen.md`。所有搜索、发现和官方来源核对由 GPT-6 Luna 完成，主任务负责证据审核、正式内容集成与验收。
- `content/releases.json` 新增 `glm53-flash`、`deepseek-v41-flash`、`kimi-k3`、`minimax-m3`、`step5-preview`、`qwen38` 六份官方发布资料，发布记录总数由 11 增至 17。厂商材料统一标为 `vendor-report`，只表达“该厂商发布资料引用了此评测”。
- `content/benchmarks/` 新增 `babyvision.json`、`deep-swe-v1-1.json`、`ifbench.json`、`nl2repo-bench.json`、`paperbench.json`、`skillsbench.json`、`terminal-bench-2-1.json`、`toolathlon-verified.json`、`vending-bench-2.json`，目录由 75 项增至 84 项。
- 九项均新增同 ID 的 `docs/research/benchmarks/<id>.md` 研究档案，并在 `artifacts/candidates/domestic-release-expansion/` 保留隔离候选。正式内容逐项记录官方定义、任务协议、数据范围、访问/复用边界、指标、版本关系及厂商引用。
- 保留 Terminal-Bench 2.0、2.1、4.0 为三个独立版本；IFBench 与 IFEval 只建立关系；Step 5 明确为 Preview/API 可用且开放权重仍是页面计划；智谱 GLM-5.3-Flash 专题页与官方仓库日期冲突没有静默合并。
- 九项未加入 `sampleSet`。原因是本轮没有同时核实到可公开再分发、可定位至真实记录且不会违反数据卫生或受控访问要求的样例；站内仍为 13 个 benchmark、22 条真实记录，没有用模型生成内容补数量。
- `tests/search.test.ts` 新增九个正式名称的唯一匹配回归，并检查 Terminal-Bench 2.0、2.1、4.0 不互相碰撞；`README.md`、`docs/PRODUCT_DESIGN.md`、`docs/CHINA_MODEL_RELEASE_PROGRESS.md` 与 `docs/VERIFICATION.md` 同步数量、采用范围和维护边界。
- 最终检查通过：84 条公开内容、22 条样例、17 份发布资料；严格 TypeScript；12 项自动测试；生产构建渲染 90 个路由，静态检查确认 89 个页面和 Pages 404。全局 `npm`/`npx` 启动器损坏，本轮使用项目内执行器完成检查，未改动用户全局环境。
- 真实浏览器覆盖桌面首页、17 张发布资料卡、Terminal-Bench 2.1 详情，以及 375px 实际内容宽度下的九个新增详情页；无整页横向溢出，控制台无警告或错误。临时视口已恢复，验收标签已关闭。
- 重新生成 `artifacts/benchatlas-static.zip`：3,142,760 字节、253 个条目，包含 84 个详情页、13 份样例 JSON、根首页、404 与 `.nojekyll`。本轮没有部署、推送或启动开发服务；验收用 4173 预览已停止，4173/4174 均无监听。

## 2026-09-23 — 75 项 benchmark 官方来源重审与证据结构迁移

- 原因：现有详情把任务、数据格式、访问状态和样例说明压在少数字段中，部分文字无法稳定回指 benchmark 官方 README、数据卡或论文；用户要求逐项按官方材料重审，禁止用模型厂商报告或推测补齐。
- 新增 `docs/BENCHMARK_REAUDIT_PROGRESS.md` 作为唯一进度台账。75 项均建立同 ID 的 `docs/research/benchmarks/<id>.md` 证据记录，并在 `artifacts/candidates/reaudit/` 保留与正式内容逐字符串一致的审核候选。
- `src/content/schema.ts` 已切换为唯一正式结构：官方定义、任务合同、数据概况、访问状态、复用政策、样例状态、指标、限制、关系和来源角色。旧字段与临时双 schema 已删除，不保留向后兼容。
- `scripts/validate-reaudit-candidates.ts` 与 `content:reaudit-check` 全量核对 75 份候选、研究结论、迁移前稳定身份、证据 URL、来源角色、数据栏目、复用范围和样例许可组合；三组各 25 项的 GPT-6 Luna 交叉复核及最终全量校验均通过。
- 75 份正式内容已一次性迁移到新结构；迁移前版本保存在 `artifacts/content-pre-reaudit/benchmarks/`，只用于稳定身份审计。网站、搜索、卡片、详情、对比和样例组件均只读取新结构。
- 详情页按“官方定义—任务协议—数据与使用边界—真实样例—评分方法—关系—官方资料”展示，每个事实区块直接列出依据；模型厂商报告单独列为“模型发布资料中的引用”，不再混入 benchmark 官方资料。
- 样例复核后保留 13 个 benchmark 的 22 条真实记录。Finance Agent、MCP-Atlas、MMLU、MMMLU、SWE-bench Verified 的 8 条旧样例因回源、split 或转载证据不足撤回，没有用推测内容补位。
- 更新 `BenchmarkCard.vue`、`DetailView.vue`、`CompareView.vue`、`ExploreView.vue`、`SampleViewer.vue`、`EvidenceLinks.vue`、搜索与标签映射，使目录状态、来源角色、访问/复用边界和部分核验状态可见。
- 最终验证：75 份候选严格校验、75 条正式内容与 22 条样例校验、严格 TypeScript、11 项测试和生产构建全部通过；构建生成 81 个路由页面并通过静态产物检查。
- 重新生成 `artifacts/benchatlas-static.zip`：3,063,798 字节、147 个条目；压缩包内含 75 个详情页、13 个样例 JSON、根首页、404 与 `.nojekyll`。
- 真实浏览器验收覆盖 APEX-Agents、GSM8K、HealthBench 和双条目对比：官方来源分区、真实样例、禁止转载说明及模型报告分离均正确。390px 宽度无整页横向溢出，刷新后控制台无错误。
- 搜索、资料探寻、残留扫描和三组内容交叉复核均由 GPT-6 Luna 执行；主任务负责结构设计、正式迁移、自动检查和浏览器验收。只启动了本任务临时生产预览，并在验收后停止；未启动开发服务、未部署或推送。

## 2026-09-23 — 第一批五项 benchmark 官方来源研究

- 原因：BenchAtlas 官方来源重审按批次推进，需要将评测定义、访问状态、数据/代码/媒体许可、版本与公开样例边界逐项追溯到第一方资料。
- 新增 `docs/research/benchmarks/apex-agents.md`、`arc-agi-2.md`、`arc-agi-3.md`、`arena-hard-v2.md`、`chatbot-arena.md`：分别整理五项评测统一栏目、官方来源与逐项位置锚点、未核实项和研究状态。
- APEX-Agents 明确区分原版 480 tasks/33 worlds 与 1.1 版 240 tasks/31 worlds；记录 HF gated 需要同意分享联系信息，及 CC-BY-4.0 标签与 evaluation-only、禁止爬取/抓取限制并存，未访问受限文件。
- ARC-AGI-2 区分公开 training/evaluation 和非公开 holdout，记录公开仓库 Apache-2.0 与 evaluation 泄漏边界；ARC-AGI-3 区分交互任务、135 环境数据划分、MIT 工具代码和未获数据/媒体许可的环境记录。
- Arena-Hard-v2.0 明确官方名称为 v2.0-Preview、500 hard + 250 creative-writing prompts、judge/config 影响和题源许可待逐条确认；Chatbot Arena 区分动态平台与 33K/57.5K 两个公开快照、评分方法和数据使用边界。
- 本批只新增 research Markdown 和更新说明；未改 `content`、源码、生成产物，也未读取 gated benchmark 数据。各条样例转载结论均按官方来源及现有授权证据给出。

## 2026-09-23 — 启动 75 项 benchmark 官方来源重审

- 原因：用户通过 APEX-Agents 发现现有任务概述没有稳定回指 benchmark 官方 README/数据卡，参考资料也缺少直接数据入口并混入模型厂商报告。问题涉及全目录，不能只修单条。
- 新增 `docs/BENCHMARK_REAUDIT_PROGRESS.md`：列出全部 75 项评测的研究、正式内容和验收状态，并写明统一完成标准、架构任务与执行记录。后续所有批次以此文件为唯一进度台账。
- 本步骤只建立跟踪基线，没有修改正式 benchmark 内容、页面或生成产物；下一步先完成新 schema 与 APEX-Agents 试点，再按五批逐项研究和迁移。
- 搜索、资料探寻和官方来源查证全部交由 GPT-6 Luna；主任务负责结构设计、证据复核、正式内容集成和验证。
- 第一批 15 项已新增独立证据记录至 `docs/research/benchmarks/`：1 项 PASS、12 项 PASS_WITH_LIMITATIONS、2 项 PARTIAL。APEX-Agents 已区分原版 480 任务/33 worlds 与 1.1 的 240/31；AIME 2024/2025 因缺少 MAA 第一方 AI 数据包、split 和转载授权保持 PARTIAL，不再用模型报告补齐。
- 第一批同时逐字段复核了 BenchCAD、BFCL、AutomationBench 的站内真实样例；BrowseComp 与 BrowseComp-ZH 保持防泄漏边界。当前仅更新研究证据和进度台账，正式内容迁移等待新 schema 一次性落地。
- 第二批 15 项独立研究记录已完成并登记到进度台账，全部为 PASS_WITH_LIMITATIONS。重点澄清 GDPval 原始 benchmark 与 GDPval-AA 第三方 Agent 协议、GeneBench-Pro 完整集与公开代表案例、GPQA 的禁止在线披题要求，以及 CMMLU/FrontierMath 的官方来源冲突；冲突未被静默合并。
- 第三批 15 项独立研究记录已完成并登记到进度台账，全部为 PASS_WITH_LIMITATIONS。记录 HealthBench 系列和 HLE 的公开披露限制、LifeSciBench 的许可/隐私/专有/生物安全附件边界、LiveCodeBench 竞赛题权利、LongBench 21 个上游来源，以及 MATH-500、MathVista、MBPP 的数据与媒体许可范围。
- 第四批 15 项独立研究记录已完成并登记到进度台账，全部为 PASS_WITH_LIMITATIONS。研究发现 MCP-Atlas 现有样例把官方 500 条公开子集误标为 `train`，MMMLU 第二条样例的题面、标题和答案语义不一致，正式迁移前必须纠正或撤回；同时区分 MMMU 媒体权利、MRCR 两种实现、OfficeQA gated 变体和 OSWorld 各版本。
- 第五批 15 项独立研究记录已完成。全目录现有 75 份与正式 benchmark ID 同名的证据文件，每份均通过 13 栏结构检查；结论为 1 项 PASS、70 项 PASS_WITH_LIMITATIONS、4 项 PARTIAL。修正 4 个研究文件 ID（C-Eval、Chatbot Arena、CursorBench 4.0、HumanEval），确保后续迁移可与正式内容一一映射。
- 第五批复核了 SciCode、Small Overlapping Speech Bench 与 τ-bench 的现有样例；ScreenSpot-Pro、SimpleQA 保持 PARTIAL。SWE-bench、Terminal-Bench 各版本分别记录，Video-MME 与 WANDR 的媒体/第三方材料边界未被代码许可证覆盖。
- `docs/BENCHMARK_REAUDIT_PROGRESS.md` 新增唯一候选结构：官方定义、任务合同、数据概况、访问状态、复用政策、样例状态、带来源的指标/限制/关系和明确来源角色。候选先隔离在 `artifacts/candidates/reaudit`，避免正式内容在迁移中同时支持新旧结构。
- `schema.ts` 新增隔离候选的严格 `reauditedEntrySchema`，`validate-reaudit-candidates.ts` 与 `content:reaudit-check` 提供逐文件校验。它拒绝旧字段、中文自由状态值、未登记的证据 URL、模型厂商报告冒充非内部官方定义、样例状态/许可不一致和缺少访问入口；当前正式站点仍只读取旧 schema，候选全部通过后再一次性切换。
- 首轮 75 份候选全部生成，但严格校验发现各小组宽泛自检未统一枚举、数组类型、证据引用和旧字段删除，未进入正式内容。校验脚本增加按 ID 分组执行能力，要求三个小组分别修复到零错误后再进行全量审核。
- 三组候选均按严格 schema 重构后，全量输出 `[reaudit] 75 candidates passed strict validation.`；候选与现有正式内容的稳定 ID、名称、顺序、分类、发布方、年份和类型核对为零差异。研究状态同步为 1 项 PASS、70 项 PASS_WITH_LIMITATIONS、4 项 PARTIAL。
- 样例重审后候选保留 13 项共 22 条真实样例；Finance Agent、MCP-Atlas、MMLU、MMMLU、SWE-bench Verified 共 8 条旧样例因无法满足当前第一方回源、split 或第三方转载证据门槛而撤回，未用推测修补。

## 2026-09-23 — 代理类 benchmark 第二轮真实样例核验

- 原因：用户要求展示尽可能多的真实 benchmark 记录，并明确禁止编撰；本轮仅做官方来源和许可证据整理，不改正式内容或源码。
- 新增 `artifacts/candidates/samples-agent-round2.json`：保存 MCP-Atlas 的官方 CC-BY-4.0 真实记录字段、Terminal-Bench 2.0 有条件候选，以及 τ²-bench、OSWorld 2、OfficeQA、GDPval、SWE-bench Multilingual、WANDR、Terminal-Bench Science/4.0 的暂缓原因和官方证据 URL。
- 新增 `docs/research/2026-09-23-samples-agent-round2.md`：记录每条样例的 ID、split、原始字段、精确第一方来源及许可结论；明确排除参考解法、隐藏测试、答案键、工具轨迹和来源许可不清的第三方材料。
- MCP-Atlas 数据卡直接声明 CC-BY-4.0，因此题面与 TASK ID 可署名展示；其 GTFA_CLAIMS 和 TRAJECTORY 不进入候选字段，控制答案泄漏。
- Terminal-Bench 2.0 的题目位于根许可证标注 Apache-2.0 的官方任务仓库，但未发现独立数据卡；因此只列有条件候选，不将其写成独立数据许可证。
- OfficeQA 的访问条件限制答案键使用；OpenAI GDPval 数据卡未声明再发布许可；OSWorld V2 任务/素材 gated；其他项目分别存在第三方来源授权、canary 防污染或数据许可范围未明问题。本轮均不将其并入正式内容。

## 2026-09-23 — 扩展真实样例与多媒体展示

- 原因：用户要求尽可能多地展示 benchmark 官方真实记录，并支持文字、代码、图片、音频、视频及附件；严格禁止编撰。
- 进度：[x] 现有样例架构审查；[x] 多媒体 schema 与组件；[x] 三轮真实数据采用与排除审查；[x] 扩大公开数据核验；[x] 完整构建与浏览器验收。
- `src/content/schema.ts`：样例类型新增 `audio`、`video`、`record`；媒体统一为严格 `assets` 联合结构，支持图片、音频、视频、字幕、海报和普通附件。媒体型样例必须包含同类型真实附件；每项评测精选样例上限由 3 条调整为 6 条。
- `SampleViewer.vue`：使用浏览器原生控件展示媒体，禁止自动播放；支持官方字幕、官方转录文本、附件链接、媒体独立来源及加载失败提示。本站说明继续与原始记录分开。
- `content-pipeline.ts`、`verify-public-output.ts`：媒体、海报、字幕和附件全部进入安全路径、引用复制与产物残留检查；单个发布附件设置 25 MiB 项目预算，超限时必须采用经许可的轻量真实片段或官方入口。
- `tests/content.test.ts`：更新图片结构测试，新增音频、视频、字幕及媒体类型不匹配的校验用例。现有正式内容没有图片型样例，因此本次不需要旧字段迁移。
- 新增 `docs/research/2026-09-23-sample-architecture-audit.md`；来源搜索与样例发现按用户要求由 GPT-6 Luna 执行，主任务负责真实性、许可与正式接入审核。
- `content/benchmarks/benchcad.json`：接入官方 `QA/test_data/records.jsonl` 的 2 条真实问答记录，保留 record_id、family、qa_pairs 与数值答案标签，并增加官方数据文件和 CC BY 4.0 数据集卡来源。
- `content/benchmarks/automationbench.json`：接入官方 simple domain 的 example_id 3001，展示原始用户请求、模拟邮件、联系人初始状态和验收断言；许可说明明确排除第三方 API schema 材料。
- `content/benchmarks/agents-last-exam.json`：接入官方 `demo/hello` task card 的真实字段，仅将 summary 作为任务摘要展示，不扩写完整题目或答案。
- 新增 `docs/research/2026-09-23-samples-text-code.md`、`docs/research/2026-09-23-samples-media.md` 与两份候选清单。首轮媒体核验发现 Chartography、ARC-AGI-3 等虽有官方可视内容，但独立媒体再发布权未确认，因此仅保留研究记录，没有下载、热链或写入正式样例。
- `docs/CONTENT_MAINTENANCE.md`：同步 8 种样例形式、每项最多 6 条、媒体目录/字幕/25 MiB 限制，以及第一方来源与数据许可双重核验规则。
- 第一批接入后验证：74 条公开内容完成生成，TypeScript 检查和 11 项生命周期/结构测试通过；站内真实样例由 19 条增至 23 条。
- `content-pipeline.ts`、`types/benchmark.ts`、`ExploreView.vue`：目录投影新增自动计算的 `sampleCount`；首页由“拥有样例的评测数”改为展示真实样例记录总数，并同时注明覆盖评测数，避免把 13 个样例组误读成只有 13 条数据。
- `tests/content.test.ts`：为目录 `sampleCount` 增加有样例和无样例两种断言，保证后续增删数据时首页总数跟随正式内容自动变化。
- `content/benchmarks/bfcl.json`：接入 BFCL V4 `simple_python_0`、`simple_python_1` 两条官方数据记录，原样保留 question 与 function；源记录没有标准答案，因此页面不补造调用结果。条目公开状态依据 BFCL 数据目录的 Apache-2.0 声明完成核实。
- `content/benchmarks/mcp-atlas.json`：接入官方公开 train split 的任务 `689f4d693e212e8ef3390731`；只展示原始 TASK 与 PROMPT，不复制 GTFA_CLAIMS、TRAJECTORY 或工具清单。
- 新增 `content/benchmarks/small-overlapping-speech-bench.json`、两段 `content/assets/audio/` 原始 MP3 与本地署名许可说明：加入 LAION Small Overlapping Speech Bench 及 `clip_000`、`clip_001` 两条 test 记录，播放器、参考 transcript、逐说话人时间与原始字段均可核对。官方没有给出年份、版本或别名，因此不推测补齐。
- 两段音频从候选中已核验的官方固定 URL 下载，未转码或裁剪；文件分别为 422,253、335,853 字节，SHA-256 为 `96CE8FE481481559BD3F2B2B566380AB1B83DE7A7D6F67AED4D1A530FE635DAA`、`AD8E304656636F7C1D944FFD064B266A8FBDA0271F518C8EDD594F6A52AA7288`，均带 MP3 ID3 头。
- `content/benchmarks/scicode.json`：接入官方 dev 数据中的 `ewald_summation` 子任务 10.1，只保留逐字题面与身份字段，不公开 ground-truth code、测试或参考输出。
- `content/benchmarks/tau-bench.json`：接入原版 retail `TASKS_DEV[0]` 的真实 instruction 与 user_id，排除 actions 参考结果，并明确标注官方已将该批任务列为过时版本。
- 第三轮另核验 CMMLU 真题，但 CC BY-NC-SA 的非商业和相同方式共享条件尚未确认适用于本站，因此只保留条件候选；APEX、GAIA、BrowseComp-ZH、Terminal-Bench 等发布方限制抓取、重分享或训练语料收录的内容继续不转载。
- `README.md`、`AboutView.vue`、`PRODUCT_DESIGN.md`、`VERIFICATION.md`：同步 75 个 benchmark、18 组 30 条真实样例、8 种展示类型、媒体权利边界、音频校验值和本轮构建/测试结果；上一轮 74 条内容的验收记录保留为历史快照。
- 浏览器目视验收发现音频初始显示 `0:00 / 0:00` 容易被误认为加载失败；`SampleViewer.vue` 将音频预载由 `none` 调整为 `metadata`，进入页面即可显示官方文件时长，仍不自动播放或预下载完整音频。
- 真实浏览器验收：首页显示 75 个评测、30 条真实样例和覆盖 18 个评测；两段音频可播放/暂停、显示 0:26/0:20 时长，换题会收起答案并重置模式；参考 transcript、原始 JSON、记录 ID、test split、CC BY 4.0 与本地许可链接均可展开。BFCL、MCP-Atlas、SciCode、τ-bench 的新增题面和来源也已逐页加载核对。
- 浏览器没有样例、媒体或运行错误。开发页导航会报告 `vite-ssg` 内部仍使用 `next()` 的 Vue Router 弃用警告，定位在依赖包 `node_modules/vite-ssg/dist/index.mjs`，项目自己的守卫未使用该旧写法；未修改依赖产物掩盖警告。
- 首次类型检查没有进入 TypeScript，因为当前系统 npm wrapper 错误指向不可读取的 `%AppData%` npm 副本；改为显式调用项目本地 `vue-tsc` 后发现并立即修复媒体引用的两处真实编译错误，复查通过。未安装或修改全局工具。
- 最终验收：内容生成得到 75 条公开评测、18 份样例文件和 30 条真实记录；严格 TypeScript、11 项测试、生产构建及产物校验全部通过。最终根路径构建含 80 个静态路由与独立 404；`artifacts/benchatlas-static.zip` 为 2,838,520 字节、154 个压缩条目，已核对 75 个详情页、18 个样例 JSON、两段音频、许可文件、`index.html`、`404.html` 与 `.nojekyll`。本轮没有启动或停止用户服务，没有提交、推送或部署。

## 2026-09-23 — 从官方模型发布资料扩展评测收录

- 原因：用户提供的 Claude Opus 5.5 官方成绩表暴露新评测与版本缺口，要求通过多家官方发布表广泛搜集评测资料。
- 进度（当前工具无 TodoWrite）：[x] 确定来源与版本核验规则；[x] 多厂商候选研究；[x] 内容与报告映射审核合并；[x] 类型/内容/构建与浏览器验证；[x] 更新数量与交付记录。
- 使用 research 技能组织来源研究；第一批任务因额度限制中断。用户指定后，所有搜索探寻任务改由 GPT-6 Luna 执行，主任务负责审核和集成，不调用网页端 GPT。
- 新增 `docs/RESEARCH_WORKFLOW.md`，说明从官方报告发现、追溯原始评测、区分版本与运行设置、核验样例许可及候选审核流程；复用现有单文件内容架构，不新增后台或成绩排名数据库。
- `tests/search.test.ts` 新增官方 Opus 5.5 九行名称回归测试，要求每行准确且唯一映射，并确认 Terminal-Bench 2.0、OSWorld、GDPval-AA 旧条目仍可独立识别；防止扩充内容导致同名版本误匹配。
- `docs/research/2026-09-23-collection-summary.md` 汇总三组来源、截图九项逐条映射、采纳修正和未收录边界；三个厂商组研究文档保存具体原始链接与候选形成过程，供后续新增和核验复用。

- 最终验证：74 条、19 个样例、11 份报告通过内容校验，TypeScript 与 11 项测试通过；根路径构建完成 80 个页面及独立 404。SSG 清理占用由现有有限重试处理，完整产物检查通过。
- 真实浏览器验证：截图九名称均唯一匹配；74 张目录卡片和 61 个 Logo 实例加载，11 张报告卡；FrontierCode 私有提示/数据结构、Cursor 手机搜索、OSWorld 新旧版本跳转与刷新正常。1280px 桌面和 390px 手机无整页横向溢出，正常流程控制台无警告或错误。
- `docs/VERIFICATION.md`、采集汇总和 `artifacts/benchatlas-static.zip` 同步交付：静态包 2,193,675 字节、142 项，已打开核对 74 个详情、31 个 Logo、10 个样例文件及 Pages 必备文件。
- 临时视口已恢复、验收标签已关闭、本任务 4173 生产预览已停止；未启动开发服务，未操作用户已有服务，未提交、推送或部署。

## 2026-09-22 — 单条内容文件与维护生命周期

- 原因：新增、更新、删除涉及多处登记，旧采集脚本可以覆盖正式内容；按最简原则保留 Vue 页面和静态架构，统一内容入口与发布校验。
- 进度清单（当前工具无 TodoWrite）：[x] 数据无损迁移；[x] 结构/引用校验与公开产物生成；[x] 新建/发布/归档/删除工具；[x] 页面接入与题型声明；[x] 测试、构建、浏览器验收；[x] 维护文档与交付。
- 第一阶段：通过一次性脚本导出原始 49 条记录与样例核对基线，迁移至 `content/benchmarks`，共享分类、标识、发布资料和附件集中在 `content`；添加构建期结构校验依赖，避免手写两套字段定义。
- `src/content/schema.ts`、`scripts/content-pipeline.ts`：统一字段结构、题型检查、ID/引用/日期/附件校验；草稿在生成前过滤，样例独立输出，标识与许可仅发布被引用的素材。`.generated` 是可重建产物，页面只读取其中的已验证数据。
- 页面接入：目录只显示已发布条目，归档详情保留并说明本站归档原因；移除全局核验日期；代码题按 type 渲染，并实现已声明的图片题型。迁移接入中暴露 About 页旧日期导入，已立即修复，TypeScript 通过。
- `content-maintenance.ts`、`content-cli.ts` 与模板：提供新建草稿、发布、转草稿、归档、删除影响查询及阻止有引用条目的删除；状态切换先校验再保存，操作追加更新日志。
- `verify-public-output.ts`、`postbuild.ts`：检查实际构建目录中的详情、样例、附件清单和样例内容，阻止遗漏、陈旧数据与删除残留；来源检查脚本直接读取正式内容。
- 迁移逐字段与哈希核对通过：49 条原有元数据、19 个样例的题面/答案/来源/许可、顺序及 33 个附件内容不变。旧 public 样例/附件目录与两份登记文件移至忽略的 `artifacts/content-migration-backup`，不再参与构建，结果见 `artifacts/content-migration-check.json`。
- 两份 prepare 脚本改为仅写入 `artifacts/candidates`，不触碰正式内容与登记清单；候选不会进入构建。本轮未重新采集上游数据。
- 浏览器自查补齐归档行为：DetailView 隐藏归档条目的新增对比入口，归档原因单独显示以避免重复句号；CompareView 对历史链接中的归档条目标注状态。子路径构建出现一次 Windows 临时目录 EBUSY，重新执行后通过，没有修改依赖或绕过检查。
- 后续完整构建复现 SSG 临时目录清理 EBUSY：检查已安装 vite-ssg 实现与 Node 官方 rm 文档后，新增 `scripts/build-site.ts`，构建前精确清理自有临时目录，仅对构建末尾该目录的 EBUSY/rmdir 执行最多 5 次退避清理，并强制执行原产物校验。其他错误继续失败；不修改依赖、不全局替换文件系统方法。
- 连续子路径/根路径构建进一步暴露 Vite 清理旧 dist 时同类 EBUSY；构建前将自有 dist 同样以 Node 有限重试方式清理，避免依赖内部不重试的同步清理。临时目录和 dist 均拒绝符号链接，不触及作者内容。
- `tests/content.test.ts`：新增 7 项生命周期和数据边界测试，连同 3 项既有搜索测试，10 项全部通过。覆盖草稿隔离、失败发布不改源文件、独立日期、引用阻止删除、归档、样例撤回、旧产物残留及非法题型结构。
- `README.md`、`docs/CONTENT_MAINTENANCE.md`、`docs/adr/0003-content-lifecycle.md`：补全逐字段说明、命令、版本规则、样例题型、共享资源和候选发布边界；更新 Logo 文档和旧设计文档的架构替代说明，避免维护者继续编辑旧登记文件。
- 完成临时条目的新建→发布→归档→删除实测；真实浏览器确认归档不参与搜索、详情提示与历史对比状态、图片题型、390px 布局，以及正式 MMMLU 单选/答案/原始数据/切题重置。1920px 最终目录有 49 张卡片，Logo 全部成功加载；HumanEval 依据 type 显示代码格式。正常流程无浏览器警告或错误。
- 根路径与项目子路径构建通过；最终根路径构建实际触发临时清理重试并通过完整产物检查。49 个正式条目、10 组共 19 个样例、33 个附件保留；测试内容和图片均已删除，源目录、生成目录和 dist 均无测试标记。
- 更新 `docs/VERIFICATION.md` 与静态包 `artifacts/benchatlas-static.zip`：2,065,175 字节、112 项，核对 49 个详情、26 个 Logo、10 个样例文件、404.html 与 .nojekyll。已停止本任务生产预览，4173/4174 无监听；浏览器视口已恢复。未启动开发服务，未提交、推送或上线。

## 2026-09-22 — 优化资料站文案、页面层级与连续查阅

- 用户确认实施上一轮参考 VibeHub 得出的优化方向。保留现有数据、来源与 Vue 3 静态架构，优先改善查阅效率。
- `ExploreView.vue`、`BenchmarkCard.vue`：删除大型宣传区、重复副标题与导读句；首页前置搜索和目录；对比操作增加文字；列表视图进入 URL，清空筛选保留视图和排序。
- `DetailView.vue`、`SampleViewer.vue`：改用“任务概述、任务样例、评分方法、版本与衍生评测、参考资料”等中性栏目，样例优先展示，数据结构与记录许可按需展开；原题、中文说明、答案、来源及许可继续区分。
- `GuideView.vue`、`AboutView.vue`、`ReleasesView.vue`、`CompareView.vue`、`App.vue`：统一页面名称和对比操作名称，移除装饰性英文标题与面向读者无用的实现说明。
- 新增 `src/composables/catalogNavigation.ts`，更新 `src/main.ts`：按应用实例记录目录 URL 与离开时的滚动位置，让详情返回目录恢复筛选、排序、视图和位置；静态预生成之间不共享状态。
- `main.css`、`responsive.css`：删除旧首页宣传图样式，压缩页头和空白，统一中性色，保留品牌强调色，文字按钮与手机布局适配。
- 当前工具未提供 TodoWrite，以本节记录进度：文案、目录、详情、视觉集成、构建、浏览器验收和自行审核均完成。依照用户最新要求，本轮不以网页版 GPT 复审作为完成条件。
- 已完成阶段性 TypeScript 检查，无编译错误；未启动开发服务。
- `ArcTask.vue`、六组样例 JSON 与两份样例制备脚本：精简中文解读中的重复自证句，统一“原始数据”用词；原始任务字段、来源、许可和答案数据保持原样，ARC 中文操作提示同步更新。
- `README.md`：同步资料站定位、URL 浏览状态和样例交互。`scripts/postbuild.ts` 将旧标题文本检查改为稳定任务/样例栏目检查；首轮构建在旧标题断言处失败，修正后完整构建通过。
- 样例选择题使用原生单选与可点击标签，切题或切换评测清空选择；不计算分数。真实浏览器已确认 SWE-bench 样例与数据结构可展开、原始数据可切换。锚点调整移除重复顶部偏移，防止样例跳转多留空白。
- 独立源码复核发现中等屏宽下两列卡片规则会覆盖列表单列规则，改为 `.cards.list-view` 明确列表优先级，并纳入浏览器验收。
- 自查修正 `App.vue` 的目录链接：在目录页使用当前 URL，在详情页使用已记录的目录 URL，避免当前筛选被旧状态替换。用户最新要求本轮自行审核，后续以源码自查、自动检查与真实浏览器结果验收。
- 自动检查：TypeScript、内容校验、3 项既有名称识别测试、根路径与 `/benchmark-show/` 子路径生产构建均通过；49 个条目、10 组共 19 个样例与 55 个预生成页面保持完整。
- 浏览器验收：1440px 桌面、1000px 平板列表及 390px 手机布局；搜索、排序、视图与目录返回位置恢复；手机筛选选择后收起；两项评测对比；MMMLU 单选、答案、原始数据、切题重置；SWE-bench 样例与数据结构；ARC 测试输出隐藏/展开；GPQA 转载限制、未公开题目提示均通过。
- 目录位置恢复实测为离开前后 384px；1000px 屏宽的列表卡片与父区域均为约 709.8px。最新桌面首页 45 个 Logo 图片实例全部成功加载，无整页横向溢出；正常操作无浏览器警告或错误。详情样例锚点顶部为 148px，位于固定导航下方。
- 子路径真实浏览器确认筛选 URL、详情跳转、样例加载、Logo 与许可路径正确，刷新后列表视图保留；目录导航最新修正已复测。
- 新增 `artifacts/screenshots/ux-desktop.png`、`ux-mobile.png`、`ux-detail.png`，更新 `docs/VERIFICATION.md`，记录本轮实际结果；`.gitignore` 排除临时复审输入。
- 更新根路径静态包 `artifacts/benchatlas-static.zip`（2,064,069 字节），核对 112 个压缩条目，包含 26 个 Logo、49 个详情、404.html 和 .nojekyll。未远程推送或部署。
- 已终止本轮全部生产预览，确认 4173/4174 无监听；未启动开发服务，浏览器临时视口已恢复。

## 2026-09-22 — 开始产品实现

- 新建 `src/lib/search.ts`、`src/composables/compare.ts` 与卡片、图标、样例组件，实现名称规范化、别名检索、批量名称识别、最多三项对照和带取消保护的样例加载。
- 新建 `src/views` 下的图鉴、详情、对照、发布会索引、入门指南、关于、404 页面；更新 `src/main.ts` 与 `src/App.vue`，建立静态路由、页头、导航和对照浮层。
- 新建 `src/content/releases.ts`，将官方模型发布资料映射到真实评测条目；新增样例准备脚本、样例清单、实际样例与许可文本。
- 新建 `src/styles`，实现原创图鉴视觉、分类卡片、任务示意、详情阅读区和数据格式视图。
- 原始资料新增发现：HealthBench 也要求避免公开转载样例，因此相关条目明确使用官方阅读入口。

- `package.json` / `package-lock.json`：锁定依赖；将 TypeScript 固定为 5.9.3，修复当前 vue-tsc 不兼容 TypeScript 7 的实际编译错误；采用图标包的新名称 `@lucide/vue`。
- `src/content/catalog.ts`：录入分类、来源、任务形式、指标解释、版本关系、官方访问入口；包含厂商衍生评测和明确标注的内部评测。
- `scripts/research-samples.mjs`：增加公开数据的有界采集脚本，原始候选暂存在 `artifacts/research`，不直接发布未审核记录。
- 验证：基础项目及目录类型检查通过；已经通过浏览器查看 Claude Opus 4.6 官方成绩表原图，识别 MCP-Atlas、Finance Agent、GDPval-AA 等名称。

- 用户确认直接开工，授权自主完成产品与资料研究。
- 新建 `package.json`、`tsconfig.json`、`vite.config.ts`、`index.html`、`.gitignore`，建立 Vue 3 + TypeScript + Vite 静态项目。
- 新建 `src/main.ts`、`src/App.vue`、`public/favicon.svg`，建立应用入口与原创站点标识。
- 新建 `src/types/benchmark.ts`，明确评测、来源、样例、发布资料的类型；原始样例与中文解读分开。
- 新建 `scripts/validate-content.ts`、`scripts/postbuild.ts` 的初始入口，后续随内容完善校验与静态产物。
- 本步骤原因：先建立最小可编译项目，再增加资料和交互；不启动开发服务。

## 2026-09-22 — AI 评测图鉴需求梳理与网站设计

### 本轮范围

遵循用户调用的 grill-with-docs 技能，完成需求分析、代表性原始资料研究、领域术语梳理和可供确认的网站设计。用户已将首版范围交由设计者决定；方案选择以评测解读和样例浏览为主，通过官方链接查看成绩。

### 文件与影响

| 文件 | 修改内容 | 原因 | 影响 |
| --- | --- | --- | --- |
| `CONTEXT.md` | 新建评测、榜单、版本、子集、衍生、样例、配置、报告与来源等术语 | 防止内容采集和页面设计混用概念 | 为后续内容类型与中文解释提供统一词汇 |
| `docs/PRODUCT_DESIGN.md` | 新建首版范围、用户流程、页面、卡片示意、样例交互、视觉、候选内容、技术方案与验收清单 | 将口头需求变成可执行和可核对的设计 | 明确约 40 条首批采集目标、纯前端边界、内容质量规则和实施检查点 |
| `docs/RESEARCH_NOTES.md` | 新建十组代表性评测的原始来源及影响设计的事实 | 防止依赖名称印象设计样例和版本关系 | 明确 GPQA/BrowseComp 的转载限制，以及题目、环境和报告的差异 |
| `docs/adr/0001-benchmark-identity.md` | 记录评测、版本关系与报告分别建模的决策 | 避免把厂商运行设置当作新评测或丢失真实衍生关系 | 后续条目可以保留来源、配置与版本语义 |
| `docs/adr/0002-static-pages.md` | 记录基于 Vue + Vite 的静态详情页预生成方案 | 支持 GitHub Pages 上的详情直达与正文可读取性 | 增加构建阶段静态生成，无运行时后端 |
| `UPDATE_LOG.md` | 新建本轮变更、原因、影响和验证边界 | 满足项目更新记录要求 | 保留本轮设计工作的可追踪记录 |

### 验证与边界

- 工作区原为空目录，不存在已初始化的 Git 仓库或应用代码。
- 已阅读用户指定技能及其引用的 grilling、domain-modeling 说明和文档格式要求。
- 已通过官方项目页面、原始发布、官方仓库和官方数据卡研究十组代表性内容；约 40 条是首批采集目标，不是本轮已收录数量。
- 已检查 6 份 Markdown 文档的本地链接，断链数量为 0；已核对设计状态、首批目标和待实施事项的表述一致。
- 仅新增 Markdown 文档，未安装依赖、未修改应用代码、未执行编译、未进行浏览器运行验收。
- 未启动、停止或重启任何服务；未创建远程仓库、推送或部署。
- 当前工具无 TodoWrite，设计文档末尾使用阶段清单跟踪。
- 网站实现与内容采集待设计确认后进入；没有将文档完成表述为网站完成。

### 编译与交互收尾

- `src/views/DetailView.vue`：将来源域名格式化移入脚本，修复 Vue 模板中直接使用 URL 构造器引起的类型错误；类型检查已通过。
- `src/main.ts`、`src/styles/main.css`、`src/styles/responsive.css`：按正确顺序加载响应式覆盖，提高正文对比度，补齐手机筛选、单列卡片、详情、样例与对照布局，支持减少动态效果偏好。
- `scripts/validate-content.ts`：校验唯一 ID、分类、来源、关系、样例清单、真实记录字段以及发布资料关联，阻止未审阅样例误入发布目录。
- `scripts/postbuild.ts`：检查每条详情的预生成正文，生成 Pages 404 和 .nojekyll；仅在提供真实 SITE_URL 时生成 sitemap/robots。
- `tests/search.test.ts`：覆盖发布图名称差异、版本区分、批量分隔符与未知名称等真实使用边界。

### 真实样例与发布资料补充

- 新增 `src/components/ArcTask.vue`：把 ARC 官方公开训练题的实际矩阵渲染为彩色网格，测试输出随答案展开显示；支持原始 JSON 核对。
- `src/content/catalog.ts`、样例清单、类型、SampleViewer：新增 MMMLU 和与 MMLU/MMMU 的关系，接入中文原始题面与 ARC 任务；共 48 条评测、10 组样例。根据 Scale 原始发布资料确认 MCP-Atlas 首次发布为 2025 年。
- `scripts/prepare-extra-samples.mjs`、`public/samples`、`public/licenses`：保存两组经许可核对的实际记录及 ARC 许可；原样例脚本保留新增清单，修正 GSM8K 解读中的鸭蛋笔误。
- `src/content/releases.ts`、`ReleasesView.vue`：增加 Gemini 3.1 Pro 官方模型卡索引、Claude 原图入口，并补上成绩图中的 MMMLU。
- `.github/workflows/pages.yml`、`README.md`：添加 Pages 发布流程与维护说明，路径和 sitemap 使用真实 Pages 元数据。未执行远程发布。
- `.gitignore`：排除未发布的研究候选；新增 `scripts/audit-sources.ts`，供维护时检查来源 HTTP 状态。

### 来源复核与代码可维护性

- `src/content/catalog.ts`：C-Eval 官网连接不稳定，改用已核对可访问的官方仓库与数据卡；同步官方 2025 年公开完整测试集的说明。
- `package.json` / 锁文件新增固定版本 Prettier；格式化全部源码、脚本与测试，保持易读的统一代码风格，未改变运行行为。
- `artifacts/source-link-audit.json`：70 个来源链接的检查结果，无 404；部分官方站点对自动 HEAD 请求返回 403，不将其误判为不存在。
- 子路径生产构建通过：48 条详情、19 个真实样例、4 组发布资料，含独立 404 和带实际测试地址的 sitemap。

### 部署权限与异常路径验收

- `.github/workflows/pages.yml`：构建阶段增加 `pages: read`，用于 configure-pages 读取真实部署地址；发布权限仍仅放在部署阶段。
- 浏览器已验证 `/benchmark-show/` 子路径下详情直达、样例加载、对照上限与分享刷新、手机筛选和列表、横向表格滚动及未知地址页面。
- 通过临时阻止单个样例请求复现失败提示，再解除阻止并点击重试，真实样例成功恢复；测试阻止规则已清除。

### 交付文档与视觉记录

- `docs/PRODUCT_DESIGN.md`、`docs/adr/0002-static-pages.md`：同步实际实施状态和集中式内容文件方案，区分本地验收与未执行的线上发布。
- `docs/RESEARCH_NOTES.md`：补充模型官方成绩图、MMMLU、ARC 公开任务、许可和 Pages 资料。
- `docs/VERIFICATION.md`：记录构建、19 个真实样例、真实浏览器交互、失败重试、手机和子路径结果及验证边界。
- `artifacts/screenshots/desktop.png` / `mobile-check.png`：保存实际桌面与手机首页截图。
- 键盘验收：Tab 首先到达“跳到正文”，Enter 后继续 Tab 能到正文搜索框；搜索框与批量识别按钮可通过键盘访问。

### 可读性修正

- `src/styles/main.css`、`src/styles/responsive.css`：根据实际浏览器计算的对比度结果，加深偏浅的前景文字（页头副标题、辅助说明、数量、页脚等）；保留彩色背景、分类图标及深底按钮的白色文字。原因是低对比度会降低普通读者的阅读体验，属于必要修正。
- `src/components/ArcTask.vue`：同步加深隐藏答案提示文字，修复该组件局部样式中的低对比度。首页和 GSM8K 详情实际文字对比度复测无低于 4.5:1 的检测项。

### 独立复审修正与版本核验

- `src/content/catalog.ts`、`releases.ts`：拆开 OpenAI MRCR 与 DeepMind MRCR v2；保留 Anthropic 报告指向 OpenAI 的实际链接，Gemini 指向 DeepMind 实现，共 49 条。补齐 MATH-500 的 OpenAI 原始子集出处与 2023 年份。
- `SampleViewer.vue`：ARC 操作说明标为本站提示；原始格式明确包含参考答案，防止误读。
- 样例类型、两份制备脚本及 9 组带本地许可的样例：分离 licensePath 与署名文字，添加适配部署子路径的许可链接；内容校验检查真实许可文件。原始题目与答案未改写。
- 名称识别测试新增 MRCR 不同实现的区分；README、产品设计与验收文档同步数量及答案展示说明。

### 最终验收与交付

- 最终根路径与 `/benchmark-show/` 子路径构建均通过：49 个条目、10 组 19 个样例、55 个预生成页面；3 项名称识别测试通过。
- 真实浏览器确认 ARC 标签、原始答案提示、MRCR 消歧，以及子路径许可链接实际打开 Apache 正文；正常页面无控制台错误。
- 网页版 GPT 增量复审结论 PASS，原 3 项必须修复与 2 项建议均关闭，MRCR 拆分通过，无剩余 MUST_FIX。验收记录保存复审链接及证据边界。
- 更新桌面/手机截图，新增真实 ARC 样例截图；生成并检查 `artifacts/benchatlas-static.zip`（根路径构建）。
- 终止本任务启动的两项生产预览，4173/4174 已无监听；未启动开发服务，未操作其他服务。
- 最后同步产品设计与验收文档状态。没有远程推送或部署。

## 2026-09-22 — 用真实发布方标识替换评测通用图标

- 用户反馈卡片分类图标辨识度不足，要求采用发布机构 Logo。按最简原则复用一个 PublisherMarks 组件，应用于评测卡片、详情标题与首页 SWE-bench 示例；联合发布并排展示，未核实标识使用发布方文字。
- 新增 `src/content/brand-assets.json`、`brands.ts` 与 `public/logos/`：保存原始机构/项目素材、明确条目关联和官方来源，不根据作者个人所属机构猜测发布方。
- `main.css`、`responsive.css`：删除失去用途的分类图标样式；Logo 组件保持素材比例、原色，并适配列表与手机。
- `validate-content.ts`：构建时检查标识来源、文件路径、文件存在、条目关联与 SVG 的主动内容。
- `AboutView.vue`、`README.md`：同步真实 Logo 的来源规则与权利说明；`.gitignore` 排除临时复审附件。已完成首轮 TypeScript 检查，最终构建与浏览器验收待记录。

- 最终接入 26 个真实标识，覆盖 43 个条目，6 个条目使用发布方文字；Aider 横向字标按原比例呈现，C-Eval 使用官方账号的圆形标识。`docs/LOGO_SOURCES.md` 保存完整出处与回退原因。
- 真实浏览器：桌面卡片、390px 手机卡片/列表/联合Logo详情均无横向溢出；首页 47 个标识实例（含首页示例与联合发布）全部加载。模拟 OpenAI/SWE-bench 图片失败后正确显示发布方文字，阻止规则已清理。
- `/benchmark-show/` 子路径构建及浏览器检查通过，全部 Logo 路径带正确前缀，无破图。保存 `publisher-logos-desktop.png`、`publisher-logos-mobile.png`。

- 专项复审发现 scoped CSS 中 `:global(.list-view)` 的后续选择器被编译丢弃；改为对完整选择器使用 :global，实测构建 CSS 已变为 `.list-view .publisher-marks` 等精确规则，避免列表被错误设为 44px 宽。
- 联合标识改为逐个图片回退对应机构名称，即使只失败一张也保留各方身份；不再通过过滤失败图片隐藏其中一方。

- 为静态首屏图片增加函数 ref 检查，覆盖错误发生在 Vue 绑定监听器之前的情况。经真实浏览器暂停/恢复脚本验证，预先失败图片正确转为 OpenAI 文字。最终列表宽度与父区域一致，保留截图 publisher-logos-list.png。首轮仅检查横向溢出不足以发现窄容器问题，验收记录已如实补充。

- 最终网页版 GPT 增量复审 PASS，三项问题全部关闭；docs/VERIFICATION.md 记录修正依据与边界。静态包已更新为 2,090,952 字节并核对包含 26 个标识资源。本轮启动的生产预览已停止，没有启动开发服务。

- 2026-09-22T08:38:27.810Z 内容维护：新建 content/benchmarks/maintenance-check.json 草稿，尚不公开。需重新构建后发布生效。

- 2026-09-22T08:38:27.958Z 内容维护：content/benchmarks/maintenance-check.json 状态更新为 published。需重新构建后发布生效。

- 2026-09-22T08:38:28.067Z 内容维护：content/benchmarks/maintenance-check.json 状态更新为 archived，原因：临时验收：验证归档详情与图片样例，验收后移除。。需重新构建后发布生效。

- 2026-09-22T08:38:28.070Z 内容维护：新建 content/benchmarks/maintenance-draft-check.json 草稿，尚不公开。需重新构建后发布生效。

- 2026-09-22T08:43:51.966Z 内容维护：删除 content/benchmarks/maintenance-check.json；重新构建将移除页面、样例及失去引用的公开附件，共享素材源文件保留。需重新构建后发布生效。

- 2026-09-22T08:43:53.616Z 内容维护：删除 content/benchmarks/maintenance-draft-check.json；重新构建将移除页面、样例及失去引用的公开附件，共享素材源文件保留。需重新构建后发布生效。

### 本轮首批采用（2026-09-23）

- `content/benchmarks/` 新增 Anthropic 9 条、Google/国内来源 8 条；各自保留核验日、原始来源、指标限制和版本关系，旧条目不覆盖。
- `content/brands.json` 与 `content/assets/logos/` 新增 Cognition、Cursor、Zapier、Surge AI、Perplexity 官方标识，供发布方显示复用。
- `content/releases.json` 增补 Gemini 三项关联，并新增 DeepSeek-V3.2-Exp、Qwen3、Kimi K2 官方资料摘录；日期按所链接资料的公开日期。
- 原因：将模型发布表中出现的评测追溯为可查阅条目；影响仅为静态内容和资源增加，无页面结构或后台变更。

- `content/releases.json` 新增 Claude Opus 5.5，映射九行表格与正文 WANDR；官方以 HTML 表格呈现，未找到对应独立图像素材，因此不添加伪原图链接。Qwen3/Kimi K2 标题注明技术报告，避免把论文日期误读为模型首发日。
- `docs/LOGO_SOURCES.md` 补全五个新增 Logo 的官方出处与实际素材链接；`docs/CONTENT_MAINTENANCE.md` 连接新的采集流程。首批 66 条内容类型检查与 11 项测试通过。

- `README.md` 同步首批 66 条 / 8 份报告数量、候选目录边界与采集流程入口；待 OpenAI 最终审核后更新完整数量。

- 最终采用 OpenAI 8 条，新增 GPT-5.4、GPT-5.6、GPT-6 Astra 三份发布资料；`content/benchmarks/benchcad.json` 的 IoU/准确率方向统一为越高越好。当前总量 74 条、11 份报告、31 个 Logo；`README.md` 同步最终数量。
- 报告只关联已明确版本的评测；保留 OfficeQA 命名推断依据，排除没有注明版本的 Mind2Web 速度关联；未将 GDPval-AA v2 合并为 v2.1。新增条目均未搬运未经逐题核验转载许可的样例。

## 2026-09-24 — 确认并统一项目名称

- 原因：用户确认英文名称为 `what's a benchmark?`，中文名称为“到底测什么？”，以日常提问表达资料站定位。遵循最简原则，仅调整命名和对应说明。
- `src/App.vue`：更新页眉、页脚及首页链接无障碍名称，保留英文全小写和问号。
- `index.html`、`src/views/ExploreView.vue`：更新站点标题、首页主标题和默认描述；目录分类回退文字改为“评测目录”。
- `src/views/DetailView.vue`、`CompareView.vue`、`AboutView.vue`、`GuideView.vue`、`ReleasesView.vue`、`NotFoundView.vue`：同步各页面标题；关于页使用中文站名；详情默认描述与返目录文案保持自然语句。
- `package.json`、`package-lock.json`：内部包名统一为 `whats-a-benchmark`，依赖与版本不变。`tests/content.test.ts` 同步临时目录前缀及其安全清理断言。
- `.github/workflows/pages.yml`：同步工作流显示名称，发布路径与行为不变。
- `README.md`、`CONTEXT.md`、`docs/PRODUCT_DESIGN.md`、`docs/LOCAL_SAMPLE_IMPORT.md`：同步项目名称；产品设计中的暂定提案更新为用户已确认的命名。
- `content/assets/licenses/small-overlapping-speech-bench.txt`：本站再发布说明的主语改为 This site；原发布方、许可证、来源及未转码未裁剪事实不变。
- 历史研究、验收、更新日志和旧交付快照保留当时名称；当前构建产物随构建更新。目录路由、内容数据、样例、筛选与对比逻辑不变。
- 验证：类型检查、生产构建、12 项现有测试及真实浏览器检查已通过；两处内容称谓收尾后再次通过类型检查、90 路由构建及静态产物校验。当前工具无 TodoWrite，以本条记录跟踪改名与验收。
- 收尾复查：`content/benchmarks/screenspot-pro.json` 与 `content/benchmarks/swe-bench-multilingual.json` 中两处旧站名改为“本站”，仅更新本站称谓，评测事实与来源核验日期不变。
- 首轮验证：TypeScript、生产构建和 12 项现有测试通过；浏览器桌面与 390px 视口（实际内容宽 375px）确认首页、页眉、页脚与关于页新名称正常，根节点 scrollWidth 与 clientWidth 均为 375，无横向溢出，控制台无警告或错误。已恢复视口、关闭测试标签并停止临时预览。
## 2026-09-24 — 页眉增加版本点缀 🚀

- 原因：用户希望为本次大版本稍加火箭元素，遵循最简原则。
- `src/App.vue`：仅在页眉英文站名后添加一个 🚀，作为装饰并设置 aria-hidden；正式名称、页面标题、页脚和导航行为不变，不新增动画或样式。
- 验证：待类型检查、构建与浏览器确认。
## 2026-09-24 — 架构、样式与状态管理优化

- 原因：样式覆盖分散、组件承担多种职责、目录查询规则集中于页面、对比链接与选择栏状态不一致。遵循最简、单一职责及严格类型原则，不引入新框架或向后兼容层。
- 进度：[x] 只读梳理与原件备份；[x] 样式归属及样例职责调整；[x] 查询/对比规则集成；[x] 全量类型、测试与生产构建；[x] 桌面/手机浏览器验收；[x] 最终变更清单及服务清理。
- 本轮开始时目录无 Git 元数据，原件备份于用户临时目录 benchmark-architecture-20260924；随后按用户要求建立 Git 基线。保留既有站名、火箭装饰和正式评测内容。
- src/styles/main.css 改为唯一全局样式入口；新增 tokens.css、base.css、shared.css、layout.css、catalog.css、reading.css、detail.css，按职责集中基础规则及断点。删除 responsive.css，原非媒体查询的颜色/字号覆盖已合入对应基础规则。
- src/styles/benchmark-card.css 与 src/components/BenchmarkCard.vue：卡片专属样式由组件加载，保留列表父容器上下文；状态标签使用明确状态选择器，修复文字色和边框色被基础标签覆盖。
- src/styles/sample-viewer.css 与 src/components/SampleViewer.vue：样例专属基础、交互及响应式样式集中，并由组件 scoped 加载；src/main.ts 移除旧 responsive.css 导入。
- src/composables/sampleLoader.ts：集中样例请求、取消、错误、重试和过期响应保护，保留客户端挂载门控及构建时 schema 校验，不把完整校验库引入客户端。
- src/components/SampleMedia.vue：集中图片/音频/视频/附件、字幕/来源与媒体失败展示；SampleViewer 保留题目选择、模式和答案交互。tests/sample-loader.test.ts 覆盖挂载门控、取消、旧响应、卸载、错误和重试，两项通过。
- 本阶段类型检查通过；最终构建、浏览器结果将在下方补齐。
- src/lib/catalogQuery.ts、src/composables/catalogQuery.ts、src/views/ExploreView.vue：集中查询参数解析、有限筛选键、排序/视图类型、筛选交集、清空行为和统计；继续以 URL 为唯一筛选来源，保留分类收起及清空时的排序/视图。
- src/lib/comparison.ts、src/composables/compare.ts、src/App.vue、src/views/CompareView.vue：对比页 URL 驱动表格与底栏，直接打开/刷新分享链接恢复选择；移除及清空同步 URL，离开后保留本次应用选择；上限与 ID 去重校验统一，实例隔离并清理路由订阅，挂载后读取分享参数以保持静态页面水合一致。
- tests/catalog-query.test.ts、tests/comparison.test.ts：新增六项用例，覆盖参数边界、筛选交集和排序、分享恢复、移除与清空、导航历史、上限及实例隔离；均通过。
- src/lib/search.ts：预计算标准化名称及搜索语料，批量名称查询复用索引；保留原匹配字段、版本区分及排名规则，减少输入时重复计算。
- 本阶段类型检查通过；样式与本轮修改文件已格式化。
- Git：按用户要求初始化本地仓库，并从本轮修改前原件构造初始源码基线 43ddeef；本轮优化保留为未提交差异。未配置远程、未推送。`.gitignore` 补充本地 .env 文件和 artifacts/*.zip 忽略，保留 .env.example。
- README.md、docs/ARCHITECTURE.md：补齐内容链路、模块职责、样式文件归属、URL 状态语义、样例请求生命周期及验证约定。完整目录元数据仍随首页加载，作为规模增长后的可测量优化项，不为当前目录增加第二套数据链路。
- 样式收尾：合组相邻且声明完全相同的选择器，删除无引用的 .sample-image 与已被覆盖的选项旧规则；对外部样例说明使用明确选择器，维持 scoped 迁移前的间距优先级。
- 已完成首轮全量 20 项自动测试、严格 TypeScript、90 路由生产构建和 89 个静态页面及 Pages 404 检查；构建仍提示主包超过 500 kB，未隐藏该告警。
- 最终样式收尾后再次通过严格 TypeScript 与生产构建：90 个路由、89 个静态页面及 Pages 404 核验成功。公开内容仍为 84 项、27 条样例、17 份发布资料，未修改评测数据。
- 真实浏览器：1440px 视口比较目录 30 个节点与详情/样例 15 个节点的尺寸、显示方式、字号和文字色；详情基线完全一致，目录仅状态标签文字色按预期修复。验证对比分享刷新恢复、移除和清空同步表格/底栏，搜索/列表状态从详情返回后恢复。
- 390px 视口（实际内容宽 375px）验证分类筛选后收起、7 项数学结果、ARC 网格答案从 5 个增至 6 个、音频样例原生控件且不自动播放、查询链接刷新、17 张发布资料卡、阅读指南和关于页；已测页面无整页横向溢出。
- 临时阻止 ARC 样例请求后显示加载失败，解除阻止并点击重试恢复成功。正常操作控制台无警告/错误；故障模拟仅产生预期的 samples 请求失败日志。阻止规则与视口覆盖已恢复，验收标签已关闭。
- 本地分支使用 main，与既有 Pages 工作流一致；初始基线 43ddeef 已提交，本轮优化保持未提交，可直接查看完整 Git diff。未添加远程或推送。
- 结束前停止本轮临时生产预览，确认 4173 端口无监听；未启动开发服务。git diff --check 通过，原件备份保留供核对。

## 2026-09-24 — improve-codebase-architecture 候选审查

- 原因：用户主动调用该技能，要求在现有架构优化基础上，按 module/interface/depth/seam/locality/leverage 与 deletion test 检查深化机会。
- 范围：读取 CONTEXT.md、三个 ADR、Git 基线与最近未提交变更；搜索探查由 GPT-6 Luna 执行。仓库仅有初始基线，未推断长期提交热点。
- 产物：HTML 报告位于 C:\Users\admin\AppData\Local\Temp\architecture-review-20260924-092624.html，报告不进入仓库；含两个候选的前后结构图、文件证据、删除检验、收益和优先建议。
- 结论：目录查询的真实 Router seam 测试覆盖、任务样例重置与媒体失败状态寿命，均为 Worth exploring，没有 Strong 候选。保留现有评测对比、样式归属、静态内容管道及三个 ADR。
- 验证：HTML 静态解析、候选数、前后图容器及推荐区检查通过；已请求在 Codex 文件面板显示报告。内置浏览器因本地 file URL 安全策略拒绝预览，未绕过该限制，未声称 CDN 图形完成视觉验收。
- 本轮只更新本日志，未修改业务代码或实施候选，未启停服务；按技能流程等待用户选择深入讨论的候选。

## 2026-09-24 — 落实架构审查的全部候选

- 原因：用户明确要求全部修复。遵循单一职责、最简与严格类型原则，落实报告中的目录查询接口验证、样例交互生命周期两个候选。
- `src/lib/catalogQuery.ts`、`src/composables/catalogQuery.ts`、`src/views/ExploreView.vue`：目录页面统一消费 URL 查询接口的结果、统计及操作，真实 Router 由应用注入；连续筛选合并未完成目标，防止不同条件相互覆盖，界面仍只读取已生效的 URL。
- `tests/catalog-query.test.ts`：增加真实内存路由的生产接口测试，覆盖连续筛选、空结果、清空保留排序和视图及历史恢复。
- `src/composables/sampleViewer.ts`：集中加载结果、当前任务与交互状态；新结果回到第一题，切题重置展示模式、选项、答案及媒体失败记录，模式切换保留状态。
- `src/components/SampleViewer.vue`：移除重复状态重置逻辑，消费统一查看接口；`src/components/SampleMedia.vue`：只读失败列表加错误事件代替可写双向数组，失败去重及当前题目资产校验由父级状态模块负责。
- `tests/sample-viewer.test.ts`：新增两项生产接口生命周期测试，覆盖挂载门控、模式保留、切题、重试、评测切换、停用与无关媒体错误。
- `docs/ARCHITECTURE.md`：同步模块职责、单向媒体错误通信及验证约定。
- 阶段验证：严格 TypeScript 通过，样例加载及查看接口四项测试通过；全量构建和浏览器验证待下方补齐。未新增依赖、未修改正式评测内容。
- 最终验证：严格 TypeScript、全量 24 项自动测试通过；生产生成 90 个路由，89 个静态页面与 GitHub Pages 404 校验通过。保留既有主包约 652.52 kB（gzip 185.81 kB）的体积提示。
- 目录接口附加测试验证连续筛选后立即离开页面，不会被待完成筛选拉回目录；使用 Router 自带的导航取消，不引入串行导航队列。
- 真实浏览器：目录搜索/列表/年份排序从详情返回后恢复，清空筛选保留视图与排序并恢复 84 项；MMMLU 选项与答案展开跨任务/原始模式保留；HumanEval 从原始模式切到第二题回到任务内容并收起答案。
- 媒体故障验收：临时阻止 clip_000 音频请求后显示失败提示；解除阻止再切换模式，失败提示仍保留且不重新挂载音频；切到 clip_001 再返回 clip_000，失败记录清除，音频 readyState=4。正常操作控制台无警告/错误，375px 实际内容宽度下无整页横向溢出。
- 已解除网络阻止、恢复视口并关闭临时验收标签；临时生产预览已停止。未启动开发服务，未新增依赖或修改正式内容。
- Git 差异检查通过；本轮新文件纳入可审查差异，优化改动仍未提交，未配置远程或推送。两个审查候选已全部落实。

## 2026-09-24 — 第二轮深入架构复审（只读）

- 原因：用户再次调用 improve-codebase-architecture，要求扩大和加深审查。采用 codebase-design 的 module/interface/seam 与 deletion test，按 CONTEXT.md 和三个 ADR 判断实际收益；未修改业务代码、内容或测试。
- 范围：三条 GPT-6 Luna 审查线分别检查内容 schema/维护与生成链路、前端状态/路由/样例生命周期、样式归属及页面模块依赖。仓库仅有 43ddeef 基线，不推断长期提交热点，重点依据当前架构优化差异。
- Strong：src/content/schema.ts 的 draftRelationSchema 拒绝 published 关系中的 sourceUrls；scripts/content-maintenance.ts 的 setStatus 保留关系只改状态，经 loadContent 内存覆盖复现转草稿先报 unknown sourceUrls。aime-2025 还有合法入向关系和发布报告引用，本报告不声称该条目当前可直接撤回；结构冲突与正常引用阻止必须分开。现有 tests/content.test.ts 夹具清空 related，未覆盖有来源关系的状态往返。
- Worth exploring（低优先）：src/composables/compare.ts 的连续同步 toggle 都读取旧 URL；真实 memory Router 从 mmmlu,swe-bench-verified,gpqa-diamond 连续移除前两项后，仍得到 mmmlu,gpqa-diamond。当前无异步守卫，普通独立点击通常不会触发，不扩大为常见 UI 故障。现有测试每次等待导航，缺少交叠调用覆盖。
- 保留结论：样式单入口、分域规则、局部 scoped、列表祖先上下文、搜索索引、当前样例/媒体分工、公开投影及静态站路线没有新增足够证据支持继续重构。未将目录水合猜测或测试覆盖边界冒充已确认故障。
- 验证：重跑目录查询、对比、样例加载及样例查看共 12 项测试，全部通过；额外只读探针复现上述两个缺口。未重新构建、未启动或停止服务，未做线上或浏览器交互验收。
- 报告：C:\Users\admin\AppData\Local\Temp\architecture-review-20260924-130253.html。包含 2 个候选、4 个前后示意、证据与 ADR/删除检验；jsdom 静态 DOM、数量及锚点检查通过，已请求在 Codex 文件面板打开。CDN Mermaid 图形没有完成浏览器视觉验收，未绕过此前本地 file URL 安全限制。
- 本轮仓库只追加本日志；候选尚未实施，Git 优化改动继续保留未提交状态，未推送。建议优先修复内容状态转换约束，报告不预先设计新 interface。

## 2026-09-24 — 全量代码功能审查（逐文件覆盖）

- 原因：用户指出前两轮仅为架构热点抽查，没有覆盖全部代码功能。本轮改为当前磁盘全量代码清单、逐文件职责/异常/验证矩阵及定向故障复现，未修改业务实现。
- 新增 `docs/CODE_FUNCTION_REVIEW.md`：覆盖 66 个唯一代码/配置/测试文件（40 src、13 scripts、6 tests、5根配置、1 HTML、1工作流），逐项保存当前行数和 SHA-256 前缀，给出页面、状态、媒体、内容生命周期、采集和发布流程的功能结论与未验证边界。锁文件只做结构/顶层依赖核对，不冒充第三方依赖源码审计。
- 搜索、目录盘点和三条分工审查均由 GPT-6 Luna 执行；主审复核关键实现及报告措辞，纠正手工行数、搜索索引字段范围和普通点击与同步调用的区别。已删除 responsive.css 不计入当前文件，第三方依赖和生成产物不计入第一方源码。
- 确认 8 项：F1 草稿关系不接受正式 sourceUrls；F2 采集失败仍 exit 0 且保留可能被复用的旧记录；F3 批量纯符号名称误给目录前五项；F4 版本关系未在本栏目显示依据；F5 畸形样例对象被当成成功加载；F6 对比连续同步移除覆盖；F7 日志写入失败时源修改已经落盘；F8 缺 favicon 时生成失败先清空旧输出。各项有触发条件、影响范围及测试缺口，F4为模板静态确认，其余使用无副作用内存或TEMP夹具探针，不声称真实项目已遭遇注入故障。
- 验证：严格 TypeScript 通过；全部24项自动测试通过；三个mjs语法检查通过；实际内容校验通过84条目/27样例/17报告；直接verifyBuild检查现有dist通过；jsdom遍历90个现有页面，单一H1、当前页锚点、2043个站内链接目标均通过。
- 未重新生成或构建真实项目，未启动/停止服务，未请求外部数据源或部署；没有把静态审查等同于全分支动态验证。图片/视频/字幕/file实载、Vue自动挂载、水合、浏览器键盘/视觉、远端Pages、部分文件锁和写盘失败分支仍明确列为覆盖缺口。
- 本轮仓库仅新增审查报告并追加本日志；代码/配置快照校验未变化，发现项尚未修复。既有Git优化改动保持未提交，未推送。

## 2026-09-24 — 全量审查修复（F1–F8 已完成）

- 原因：用户要求修复全量代码功能报告的全部 8 项问题。遵循最简、单一职责、严格类型原则，保留此前 Git 未提交差异与静态站架构。
- F1：src/content/schema.ts 的草稿关系复用正式关系定义，仅将 sourceUrls 设为可选；有来源的正式条目撤回时不再丢失或拒绝关系证据。tests/content.test.ts 验证发布→草稿→发布、来源保留和公开样例退出。
- F7：scripts/content-maintenance.ts 在内容已经成功写入后，单独捕获日志追加失败并明确警告“内容操作已完成、请手工补记、不要重复执行”，避免附属日志故障误报整个变更失败。测试覆盖新建、归档和删除三个实际落盘结果。
- F8：scripts/content-pipeline.ts 在清理旧生成结果前读取并验证 favicon，后续写入已读取的内容；缺失或空文件立即中止。测试逐文件比较旧输出字节不变，再恢复输入验证成功生成。此为输入失败保护，不宣称任意磁盘写入中断均可事务回滚。
- F4：src/views/DetailView.vue 的每条关系复用 EvidenceLinks 展示精确依据；src/styles/detail.css 增加关系容器、独立导航链接与窄屏换行，避免嵌套链接并保留既有卡片外观。
- 阶段检查：严格 TypeScript 通过；内容专项 10/10 通过。其余修复、全量构建及浏览器验收继续执行，结果随后补记。
- docs/CONTENT_MAINTENANCE.md、docs/ARCHITECTURE.md：补充草稿关系来源保留、日志失败时的实际成功语义和生成输入失败保护边界；修正文档中“尚未初始化 Git”的过期描述。
- F2：scripts/research-samples.mjs 使用新增 scripts/research-batch.mjs 记录 running/success/failed 批次及各来源结果，任一失败返回非零退出码；scripts/research-batch.d.mts 提供测试导入的明确类型。scripts/prepare-samples.mjs 在任何下载、建目录或写候选前核验批次与八项所需输入，阻止旧研究文件被当成本批成功结果。tests/research-samples.test.ts 使用 TEMP 与 mock fetch 验证全失败、部分失败、成功、旧文件拒绝及真实 CLI 退出码，不请求外网。维护手册同步批次操作说明。
- F2 复核补充：前置检查也拒绝空 rows，避免上游空数据在整理中途才报错；6 项采集专项测试通过。所有采集故障测试均在 TEMP 与模拟网络下完成，正式研究数据未改写。
- F3：src/lib/search.ts 在批量名称标准化为空时返回无匹配，普通空搜索保持全目录；tests/search.test.ts 补纯符号回归。
- F5：src/composables/sampleLoader.ts 检查必要的非空展示字段、题型、选项、媒体记录及网格输入输出结构；损坏记录进入现有错误/重试流程，不在客户端引入完整内容 schema。tests/sample-loader.test.ts 保留错误 ID、取消/过期响应覆盖，新增畸形记录、空标题、媒体/网格容器及重试；tests/sample-viewer.test.ts 验证查看接口错误后恢复。修正测试断言跨异步重试引起的 TypeScript never 收窄，严格类型通过。TEMP 探针验证18个正式样例文件、27条记录全部可被新加载器接受。
- F6：src/composables/compare.ts 对连续操作合并尚未完成的目标选择，界面继续只读生效的URL；直接替换导航保留Router取消语义。tests/comparison.test.ts 覆盖同步移除、清空/添加组合与离开页面后的取消，不引入串行导航队列。
- 最终自动检查：全量39/39测试通过；收尾测试断言修正后相关12/12再通过；严格TypeScript、三个变更mjs语法检查、内容校验（84条目/27样例/17报告）通过。
- 生产构建：90个路由成功，postbuild核验89个明确静态页面与Pages404；保留主包652.69kB、gzip185.88kB体积告警。磁盘共有91个HTML，即90路由页加独立404.html副本，不把副本混入路由数。
- 全量新产物核验：84个详情、2,051个站内链接与hash目标、34条关系的证据URL及顺序全部通过；每页单H1，解析后DOM无嵌套链接。关系源码额外确认导航与证据链接为兄弟元素。
- 真实浏览器：MMLU-Pro关系来源准确，桌面与390px视口（375px实际内容宽）无整页横向溢出；批量输入 -;___;MMLU-Pro 前两项无候选而第三项准确识别；三项对比分享刷新后恢复，依次移除前两项仅保留GPQA Diamond，清空同步URL和底栏。临时阻止样例请求出现失败提示，解除后重试恢复两条样例及答案展开。
- 正常交互控制台无警告/错误；故障注入仅出现预期fetch失败日志。网络阻止已清除、视口已恢复、临时标签已关闭，生产预览已停止。未启动开发服务、未修改正式评测内容、未访问真实采集上游或部署。
- docs/CODE_FUNCTION_REVIEW.md 保留原审查快照并追加F1–F8修复验收；docs/ARCHITECTURE.md、docs/CONTENT_MAINTENANCE.md同步当前约定。全部8项已修复，测试数从24增至39。任意磁盘写入故障的事务回滚、真实上游和远端部署不属于本轮已验证范围。
- 最终收尾：4173/4174 均无监听；git diff --check 通过。新增采集批次模块、类型声明和测试已纳入 Git 可审查差异（intent-to-add），本轮全部优化仍为未提交修改；未配置远程、未推送。

## 2026-09-24 — GitHub 中英文 README 完善

- 原因：用户准备创建 GitHub 仓库，要求补齐 README 与 README_ZH；按真实实现整理公开项目入口，遵循最简、文档与实现一致原则。
- README.md：改为完整英文项目说明，包含产品定位、带日期的收录统计、实际功能、运行要求、快速开始、命令表、目录结构、内容维护、GitHub Pages/静态托管、贡献与来源权利说明。
- README_ZH.md：新增对应中文说明，顶部与英文版互相切换；明确网站界面目前为中文，原始任务保留来源语言，不把双语文档描述为已支持英文网站。
- 两份文档核对现有 package.json、Pages 工作流与维护手册；明确 publish 只改本地状态、build 不代替测试、正式构建不抓取上游数据、候选不部署。未编造仓库地址、在线演示、构建状态或源码许可证；未修改功能、内容数据或部署配置。
- 验证通过：实际源文件统计为84条published、8类、18项含27条样例、17份报告；两版各15个本地Markdown链接共30个目标均存在，命令和部署环境变量与实现一致。两份Markdown格式、严格TypeScript及git diff --check通过；文档变更未重跑业务测试或生产构建，未启动服务。
- Git：README_ZH.md 已纳入可审查差异，本轮仅修改README.md、README_ZH.md和本更新日志；保留原有工作区修改，未提交、未推送。

## 2026-09-24 — 绑定 GitHub 远程仓库

- 原因：用户指定 GitHub 仓库 WhitePlusMS/whats-a-benchmark，要求配置 origin。
- .git/config：新增 origin，fetch/push 地址均为 https://github.com/WhitePlusMS/whats-a-benchmark.git；配置前无远程仓库，当前分支为 main。
- 验证：git remote -v 确认地址正确。本次仅配置本地远程地址并记录说明，未提交、拉取或推送，未验证远程访问权限；现有工作区修改保持不变。

## 2026-09-24 — 首次推送并启用 GitHub Pages 自动部署

- 原因：用户明确要求将已完成的项目推送到 WhitePlusMS/whats-a-benchmark，并自动执行 Pages 部署。
- 提交范围：本轮已审查的架构与样式优化、F1–F8修复、39项回归测试、中英文README及维护/审查文档，保留初始基线历史。docs/CONTENT_MAINTENANCE.md 同步已绑定的实际远程仓库与main推送触发规则。
- 推送前验证：严格TypeScript、39/39自动测试和git diff --check通过。既有生产构建及浏览器验收记录见上文；GitHub Actions 将对推送提交重新安装依赖、测试、构建与部署。
- 部署结果以对应提交的GitHub Actions结论与实际站点访问为准，记录本段时尚未推送，不预先宣称上线成功。

- 发布完成：提交 dda3c34 已推送 origin/main，远端 HEAD 与本地一致，main 已建立跟踪关系。通过既有本地代理完成推送，未修改全局 Git/网络配置。
- GitHub Pages 已选择 GitHub Actions。首次构建与测试成功；空仓库初始化的 github-pages 环境规则仍指向不存在的 mater，已精确改为 main（仅允许该分支，未取消分支限制），重跑失败的部署任务后成功。
- 验证记录：工作流 https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/35975671314 的第2次尝试为 Success；站点 https://whiteplusms.github.io/whats-a-benchmark/ 已用真实浏览器打开，84项目录、MMMLU详情及动态真实样例正常加载。
- 后续 main 推送会自动执行测试、构建、部署。工作流仍有上游 Actions Node 20 运行时迁移警告，但本次已在平台提供的运行时成功执行；不将告警写成部署失败。本次未启动本地服务。


## 2026-10-28 — 新模型发布页所涉及评测与真实数据补录

- 用户要求：核实本次发现且尚未收录的 benchmark 和新版本，补入官方资料与真实案例；区分不同版本，不虚构未公开数据。只增加内容数据和许可说明，复用现有内容结构；保留既有工作区改动。
- 新增评测文件（逐文件列出；数字为本站收录的真实记录或公开例题短引数量，0 不表示官方没有数据）：
  - `content/benchmarks/anthropic-eci.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/bankertoolbench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/cyscenariobench.json`：0 条，样例状态 `private`。
  - `content/benchmarks/dense200.json`：0 条，样例状态 `license-pending`。
  - `content/benchmarks/draco.json`：1 条，样例状态 `local`。
  - `content/benchmarks/exploitbench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/exploitgym.json`：0 条，样例状态 `official`。
  - `content/benchmarks/fev-bench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/fleurs.json`：1 条，样例状态 `local`。
  - `content/benchmarks/frontiercode-1-1-extended.json`：0 条，样例状态 `official`。
  - `content/benchmarks/frontierfinance.json`：0 条，样例状态 `gated`。
  - `content/benchmarks/gift-eval-ctx.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/gift-eval.json`：0 条，样例状态 `license-pending`。
  - `content/benchmarks/global-mmlu.json`：1 条，样例状态 `local`。
  - `content/benchmarks/handbook-md.json`：1 条，样例状态 `local`。
  - `content/benchmarks/hlab-vals-v1-1.json`：0 条，样例状态 `private`。
  - `content/benchmarks/hle-diamond.json`：0 条，样例状态 `gated`。
  - `content/benchmarks/kimi-business-operation.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-code-bench-2.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-code-bench-3-long-horizon.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-deck-arena.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-design-bench.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-financial-modeling.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-financial-research.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kimi-hallu-bench.json`：0 条，样例状态 `unverified`。
  - `content/benchmarks/kora-v2.json`：0 条，样例状态 `gated`。
  - `content/benchmarks/linuxarena.json`：0 条，样例状态 `official`。
  - `content/benchmarks/loca-bench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/mathvision.json`：1 条，样例状态 `local`。
  - `content/benchmarks/milu.json`：0 条，样例状态 `gated`。
  - `content/benchmarks/mmlongbench-doc.json`：0 条，样例状态 `official`。
  - `content/benchmarks/mmlu-prox.json`：1 条，样例状态 `local`。
  - `content/benchmarks/ocr-reasoning.json`：0 条，样例状态 `restricted`。
  - `content/benchmarks/ocrbench-v2.json`：0 条，样例状态 `license-pending`。
  - `content/benchmarks/officeqa-pro-v2.json`：3 条，样例状态 `local`。
  - `content/benchmarks/physicianbench.json`：0 条，样例状态 `official`。
  - `content/benchmarks/posttrainbench-1-2.json`：0 条，样例状态 `official`。
  - `content/benchmarks/shade-arena.json`：1 条，样例状态 `local`。
  - `content/benchmarks/singlecellbench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/spatialbench-verified.json`：0 条，样例状态 `official`。
  - `content/benchmarks/swe-marathon.json`：1 条，样例状态 `local`。
  - `content/benchmarks/swe-refactor-bench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/time-series-time.json`：0 条，样例状态 `license-pending`。
  - `content/benchmarks/video-mme-v2.json`：0 条，样例状态 `restricted`。
  - `content/benchmarks/voice-code-bench.json`：1 条，样例状态 `local`。
  - `content/benchmarks/vstar-bench.json`：0 条，样例状态 `official`。
  - `content/benchmarks/webvoyager.json`：1 条，样例状态 `local`。
  - `content/benchmarks/wmt24pp.json`：1 条，样例状态 `local`。
  - `content/benchmarks/xdev-bench-hard.json`：0 条，样例状态 `unverified`。
- 新增许可说明：`content/assets/licenses/fev-task-config-apache-2-0.txt`、`content/assets/licenses/mathvision-sample-source.txt`、`content/assets/licenses/mmlu-prox-sample-source.txt`、`content/assets/licenses/voice-code-bench.txt`。分别保留 fev 任务配置、MMLU-ProX、MATH-Vision 和 VoiceCodeBench 的许可及来源边界；两个 Apache 样例引用项目已有标准 Apache 2.0 文件。
- 数据与来源：Video-MME v2 实际读取固定版本 3200 条标注，HF 标记 MIT 与作者仓库复制限制冲突，未转载题文；Dense200 固定原始文件读取 200 条，原始图像再分发许可未确认；GIFT-Eval、TIME、fev 已读取具体时序记录但分别保留原始数据许可边界。可复用的样本保留来源、划分、许可和版本；LOCA、ExploitBench、fev 的样例是配置而非任务或观测值。
- 版本与受限资料：Video-MME v2、OfficeQA Pro V2、HLAB-Vals-1.1、FrontierCode Extended、PostTrainBench 1.2、GIFT-Eval-CTX 等独立登记；scBench 明确作者初版 394 项与当前 195 项的差异。OfficeQA Pro V2 受控 CSV 未取得，但引用作者发布页的三道公开例题短语；AA-Briefcase Lite 四条公开演示既已收录且不计入正式榜单，未重复建项。MILU、KORA V2、HLE-Diamond、FrontierFinance 等受控；Moonshot 内部评测只记录已公开的设置和结果，未伪造题目。
- 验证与影响：新增 49 个条目，其中 18 个有共 20 条站内样例或公开例题节选；npm run validate 通过（264 条公开评测、595 条样例、19 份报告），npm test 47 项通过，npm run build 通过并校验 269 个静态页面及 404。抽查四个新增详情页的构建内容；Vite 报现有大块提示，未处理打包优化。未启动开发服务，未调用网页端 GPT，未提交、推送或部署。

## 2026-10-28 — 对无站内样例的评测再次核查官方测试数据

- 用户要求：重新查找上次新增评测中没有站内数据的条目，重点核验 Hugging Face、作者仓库、论文真实案例、访问条件、版本和复用许可。沿用内容结构，只补可核验的公开数据与来源，保留工作区已有修改。
- `content/benchmarks/gift-eval-ctx.json`：纠正上次未找到数据的结论；定位作者 Salesforce/GiftEvalCTX 固定快照，实际下载并读取 62,821,273 字节 Parquet、10,000 条 test，记录文件校验与字段；展示首条真实索引和 macro/micro 标签。上游 ETT 原始观测序列另有 CC BY-ND 4.0 限制，未转存原始历史和未来数组，也明确标签由未来派生。
- `content/benchmarks/physicianbench.json`：补作者固定提交的真实临床工作流任务要求节选，去除可能关联身份的信息；未取得 FHIR 病历镜像。
- `content/benchmarks/posttrainbench-1-2.json`、`content/assets/licenses/posttrainbench-mit.txt`：收录作者 Harbor GSM8K/Qwen3 真实配置并补 MIT 许可；另登记官方公开运行轨迹集，但未确认轨迹与 v1.2 榜单逐条对应，未声称实跑。
- `content/benchmarks/milu.json`：收录作者论文 Table 1 两道真实题面；论文未提供这两题选项和答案，HF 完整文件仍须授权。
- `content/benchmarks/kora-v2.json`：实读作者 2.2.0 标签 781 个公开场景，补充一条学习场景；区分 GitHub 公开场景与需授权的 HF 对话数据。
- `content/benchmarks/vstar-bench.json`：实读作者固定版 191 条测试记录，收录第 18 题及答案；未复制 SA-1B 图片，原数据许可仍单独标明。
- `content/benchmarks/mmlongbench-doc.json`：实读作者 1,082 条题目，补运动按键题的必要短引、答案及证据页；保留 CC BY-NC 4.0 及 PDF 权利边界，数据文件引用 main 并未固定提交。
- `content/benchmarks/ocr-reasoning.json`：实读固定版 1,069 条标注，补 CPU 性能图计数题必要短引和答案；未转载原图，并标出 CC BY-NC-SA 4.0。
- `content/benchmarks/ocrbench-v2.json`：补作者论文 Figure 10 的公开题目短引及答案；未转载图片，保留数据卡和仓库许可口径差异。
- `content/benchmarks/video-mme-v2.json`：补充作者论文 Figure 9–11 真实案例入口；数据卡与官方仓库对再分发的表述冲突，因此没有转载题组或视频。
- `content/benchmarks/linuxarena.json`：实读 HF 固定快照 sample.jsonl 的首条真实运行记录，保留任务和结果字段，标明评测方不用于训练的请求，未复制模型完整轨迹。
- `content/benchmarks/exploitgym.json`：实读固定版本 869 个唯一 v1 任务 ID 和 20 条 sample ID，收录一条任务标识；明确不是漏洞题面、答案或模型输出。
- `content/benchmarks/frontiercode-1-1-extended.json`：补作者 1.1 联网规则公开演示，并明确其是否属于 Extended 的 150 题尚未确认；不可把它计作已证实的 Extended 题目。
- `content/benchmarks/cyscenariobench.json`：补作者明确声明测试集私有的来源；第三方公开事件案例不能冒充评测题目。
- `content/benchmarks/kimi-code-bench-2.json`：补官方部分模型 80 项运行配置及拒绝、回退事实，不将运行数冒充题库总量。
- `content/benchmarks/frontierfinance.json`：核实作者 HF 数据卡 Example 可以匿名查看问题和评分标准，完整文件仍返回 401 且有再分享限制；补官方入口、不复制受限题文，并记录论文、仓库与 gate 的不同表述。
- `content/benchmarks/spatialbench-verified.json`：实读并链接原版公开肾脏任务；专家任务分配不等于最终通过，是否属于 Verified 115 题未确认。
- `content/benchmarks/kimi-business-operation.json`、`kimi-deck-arena.json`、`kimi-design-bench.json`、`kimi-financial-modeling.json`、`kimi-financial-research.json`：按名称检索 Hugging Face 数据集 API 和 Moonshot 官方公开数据集，记录检索范围和未证实状态；识别第三方同名 DesignBench 不等于 Moonshot 内部评测。发布页提供的 NVDA 工作簿、CATL PPTX、量子计算 PDF 已实测文件入口并作为产品演示链接标注，未冒充内部题集。
- 仍未取得站内原题的数据：Anthropic ECI、CyScenarioBench、Dense200、FrontierFinance、GIFT-Eval、HLAB-Vals-1.1、HLE-Diamond、九项 Kimi 内部评测、SpatialBench Verified、TIME、Video-MME v2。原因分别为内部/留出集未公开、需授权、原始材料许可未核清或具体子集归属未证实；部分官方页面可查看真实数据或论文例题，相关入口与边界写在条目中。未将无关或旧版本题目作为目标题集。
- 验证：`npm run validate` 通过（264 条公开评测、608 条样例、19 份报告）；`npm test` 47 项通过；`npm run build` 成功并校验 269 个静态页面及 404。Vite 仍提示大包；未启动开发服务，未调用网页端 GPT，未提交、推送或部署。

## 2026-10-28 — 核对 19 个无站内样例评测的介绍

- 用户要求把 19 个评测“测什么”的说明加入项目；逐项核对现有 `content/benchmarks/` 记录，发现这 19 项均已发布且已有评测简介、任务、输入、输出和指标说明，未公开的题目和细则也已有边界说明，因此不新建重复条目、不虚构数据或改写未获新证据支持的内容。
- 核对条目：anthropic-eci、cyscenariobench、dense200、frontierfinance、gift-eval、hlab-vals-v1-1、hle-diamond、kimi-business-operation、kimi-code-bench-2、kimi-code-bench-3-long-horizon、kimi-deck-arena、kimi-design-bench、kimi-financial-modeling、kimi-financial-research、kimi-hallu-bench、spatialbench-verified、time-series-time、video-mme-v2、xdev-bench-hard。
- 验证：`npm run validate` 通过（264 个公开条目、608 条样例、19 份报告）；只读核对现有 `dist` 生成的 19 个详情页，逐项确认简介、输入、输出及评分描述与内容文件一致。未重新构建或做浏览器交互验收，未启动开发服务，未调用网页端 GPT；仅追加本更新说明，未提交、推送或部署。

## 2026-10-28 — 发布新增评测至 GitHub

- 用户要求推送 GitHub 并构建。提交范围为本轮新增 49 个评测 JSON、5 个许可文件及本轮更新说明；指南、样例查看器、测试、技能和其他历史日志改动不纳入提交。
- 在独立目录以当前提交基线加上述内容运行测试；允许写入的临时目录下 46 项测试通过，按 GitHub Pages 子路径生产构建完成并校验 269 个静态页面及 404。首次系统临时目录测试发生 EPERM，改用工作区临时目录后通过；构建仍有 Vite 大包提示。
- 推送前 GitHub main 与本地提交一致。将通过正常提交和推送触发仓库现有 Pages 工作流，远端构建、部署与展示以实际结果为准。未启动开发服务或调用网页端 GPT。

## 2026-10-28 — benchmark 补录推送与线上核验

- 本次提交 `599ee52c764ca2e9cb86ea5aae0cc9241be59b1b` 已正常推送 `origin/main`，核对远端与本地 HEAD 一致；提交范围为 49 个评测 JSON、5 个许可文件及本轮更新说明，工作区既有其他修改未纳入。
- GitHub Actions 工作流 https://github.com/WhitePlusMS/whats-a-benchmark/actions/runs/40658400834 显示 build 和 deploy 均成功；有 Actions Node 20 迁移警告和 ubuntu-latest 迁移提示。
- 实际浏览器核验线上 Video-MME v2 的新版本、规模和与原版的关联；GIFT-Eval-CTX 页面真实样例可切换到原始数据节选，字段正常展示。该在线核验记录追加在本地，未另建提交或修改远端。
# 2026-10-28 具身智能专区（进行中）

- `src/content/schema.ts`：增加经过严格校验的具身任务多分类及相关资源字段，为一个评测在多个任务分类中展示提供数据基础。
- `src/content/catalog.ts`：将具身条目与现有目录分开，并定义任务分类；继续复用既有目录展示和样式。现有条目保持不变。
- `src/lib/search.ts`、`src/lib/catalogQuery.ts`：复用搜索及 URL 筛选逻辑，具身条目按多任务分类筛选，分类统计允许同一条目计入多类。
- `src/components/CatalogFilters.vue`：接收目录分类并允许隐藏其他条件，使具身专区只按任务分类筛选。
- `src/views/ExploreView.vue`：同一目录视图按路由选择对应数据和任务分类，复用已有卡片、筛选、布局与响应式样式。
- `src/main.ts`、`src/App.vue`：增加具身专区路由和顶部导航，详情页按所属专区高亮。
- `src/views/DetailView.vue`：具身详情返回对应专区，展示多任务标签和已标明类型的官方关联资源。
- 修正模板回调中的空值类型收窄，确保具身详情通过 TypeScript 检查。
- `.scratch/embodied-benchmarks/add-entries.cjs`：依据既有官方证据整理首批条目的录入脚本；执行后生成 `content/benchmarks/rlbench.json`、`calvin.json`、`graspnet-1billion.json`、`libero.json`、`behavior-1k.json`、`robocasa365.json`、`robotwin-2.json`。LIBERO 首帧标明第三方转换来源、划分与许可差异；其他条目保留官方样例入口及未取得轨迹的边界。
- `scripts/postbuild.ts`：把具身目录纳入静态页面校验和站点地图。
- `tests/catalog-query.test.ts`：验证专区隔离、同一评测的多任务筛选及筛选时路由保持不变。
- `src/views/CompareView.vue`、`src/views/AboutView.vue`：对比表展示具身任务分类，关于页面统计两个专区的公开条目，避免误用原目录分类和数量。
- `src/content/schema.ts`、`src/components/SampleViewer.vue`、`content/benchmarks/robotwin-2.json`：为官方明确描述的任务添加有来源的动作顺序，复用现有样例容器；明确这是任务说明而非轨迹或模型成绩，视频链接回官方页面。
- `src/composables/catalogNavigation.ts`、`src/main.ts`、`src/App.vue`、`src/views/DetailView.vue`：分别保存两个目录的筛选 URL 和滚动位置，详情返回具身目录时恢复原状态。
- `src/lib/search.ts`、`src/components/CatalogFilters.vue`、`src/views/ExploreView.vue`、`src/lib/sampleAccess.ts`：补充任务分类检索与无障碍标签，并让任务示例按钮定位到站内步骤。
- `content/assets/videos/robocasa-adjust-temperature-episode-0.mp4`、`content/benchmarks/robocasa365.json`：收录 NVIDIA 数据集中固定版本的单条人类遥操作视频，保留 CC BY 4.0 署名、记录 ID、来源和 SHA-256；明确其为仿真演示而非模型结果。修正 RoboTwin 榜单和数据集的引用目标。
- `content/benchmarks/r2r.json`、`meta-world.json`、`alfred.json`、`maniskill2.json`：增加有官方资料支持的导航与物理操作基准，保留任务、规模、指标、版本与样例许可未核实范围；具身目录精选排序按年份先后呈现。
- `src/components/SampleViewer.vue`：具身演示和轨迹使用记录语境，避免把第三方转换数据称作官方原题或强行要求参考答案。
- 对本次涉及的前端与测试代码运行项目现有 Prettier，保持现有代码格式；保留样例组件此前未提交的改动。
- `content/benchmarks/alfred.json`：下载并校验官方 Lite 轨迹包，提取 train 中 `trial_T20190908_122510_105385`，展示任务参数和本站整理的操作顺序；由于数据独立许可未确认，不复制完整轨迹和媒体。
- `content/benchmarks/libero-pro.json`、`libero-plus.json`、`robotwin-1.json`、`robocasa.json`：分别收录并注明各自协议、数据入口与版本；更新 LIBERO、RoboTwin 2.0 和 RoboCasa365 的双向版本关联。
- `content/benchmarks/libero-pro.json`：取得固定版本的一条官方 BDDL 文件，按 CC BY 4.0 展示语言和目标条件节选，并保留文件版本、来源及 SHA-256。
- `content/benchmarks/suctionnet-1billion.json`、`toto.json`、`simpler.json`、`vlabench.json`、`embodiedbench.json`、`simple-embodied.json`：加入吸盘抓取、真机及模拟操作、具身智能体和人形机器人评测；明确未核实数据与授权，SuctionNet 和 GraspNet 互相关联。
- `content/benchmarks/robotwin-early.json`、`robotwin-1.json`：独立收录 2024 早期版并双向关联 1.0；保留早期分支及官方演示数据入口，不混用后续版本协议。
- `content/benchmarks/` 中 R2R、CALVIN、ALFRED、LIBERO、RoboCasa365、LIBERO-PRO 和 RoboTwin 早期版：补充已核实的划分、字段或文件结构，并明确相关资源类型。
- `src/lib/search.ts`：具身条目只索引实际任务分类，避免旧目录的占位分类影响搜索。
- `tests/catalog-query.test.ts`：补充任务分类关键词及旧目录分类隔离的搜索验证。
- 验证：`npm run typecheck` 通过；在工作区临时目录运行 `npm test`，48 项通过；`npm run validate` 校验 286 个公开条目、612 条样例及 19 份报告；`npm run build` 验证 292 个静态页面和 404。`git diff --check` 通过，Git 仅提示部分文件下次转换 CRLF。
- 浏览器：验证具身任务筛选、详情返回保留筛选、RoboTwin 步骤、LIBERO-PRO BDDL 原始字段、ALFRED 过程说明；RoboCasa 视频成功加载并播放（256×256、11.7 秒），另检查 390px 移动端展示。临时本机静态服务已关闭；未启动开发服务，未部署或推送。
- 范围：具身专区共 22 项；4 项有站内真实记录或视频，其余条目保留官方入口、任务说明和许可边界，尚未获得或核实可在站内展示的完整轨迹。视频文件 SHA-256 与 NVIDIA 固定版本记录一致；ALFRED 包和 LIBERO-PRO 文件哈希见相应条目核验记录。

## 2026-10-29 — 具身评测真实数据补充

- `content/benchmarks/meta-world.json`：接入 LeRobot MT50 训练集固定版本的实际轨迹 0，展示三帧、动作、状态和成功标记；标明训练数据与评测成绩的区别。
- `content/assets/images/metaworld-episode-0-frame-{0,44,87}.jpg` 和 `content/assets/licenses/metaworld-mt50-apache-2-0.txt`：保存真实原图和数据集许可，注明来源、版本及图片哈希。
- 数据与许可继续逐项核验，检查结果将在后续更新。
- 修复 Meta-World 条目来源重复，恢复内容管线的唯一来源校验。
- `content/benchmarks/r2r.json`：下载并校验官方 val_seen 文件，展示路径 5593 的参数及本站整理的导航过程；保留完整文件来源和 SHA-256，注明许可与场景素材边界。
- `content/benchmarks/vlabench.json`、`content/assets/images/vlabench-episode-0-frame-{0,40,80}.png`、`content/assets/licenses/vlabench-dataset-mit.txt`：取得并校验官方预训练 Parquet 的真实轨迹、三帧、状态和动作；保留来源、固定 revision、文件哈希和许可标注。
- `content/benchmarks/embodiedbench.json`：下载官方 EB-Nav 多步轨迹文件，展示一条模型 episode 的前六步动作编号和执行结果；记录来源、revision、SHA-256，数据许可未明确。
- `content/benchmarks/robotwin-early.json`、`content/assets/licenses/robotwin-early-dataset-mit.txt`：取得官方早期版演示包，使用受限解析提取一条轨迹的三帧关节、末端和点云数据；记录固定版本、包与成员哈希及数据许可。
- `content/benchmarks/rlbench.json`、`calvin.json`：分别下载并解析固定版本的第三方转换轨迹，展示首、中、末帧的真实状态与动作，注明转换来源、文件哈希和上游许可待核实范围。
- `content/benchmarks/behavior-1k.json`、`content/assets/licenses/behavior-2026-demos-mit.txt`：取得 2026 Challenge 官方一条技能标注，展示任务步骤与帧区间，记录版本、哈希及原版 MIT 许可；不复制受其他条款约束的场景和视频。
- `content/benchmarks/libero-plus.json`：下载固定版本训练轨迹，展示任务及首、中、末帧状态和动作；标注 277 帧、来源哈希和上游许可边界。
- `content/benchmarks/simple-embodied.json`：实际下载 SIMPLE 人形机器人抓取数据包并解析 121 帧轨迹，展示三帧真实状态和动作，标注哈希及未明确许可的范围。
- `content/benchmarks/graspnet-1billion.json`：按字节读取固定版本镜像中对象 083 的实际 points.npy，展示真实坐标及形状、哈希；注明完整姿态与许可待核实。
- `content/benchmarks/robotwin-2.json`：下载 LeRobot 固定版本轨迹数据及任务索引，展示一条双臂演示的实际状态与动作，保留哈希、版本与许可标注差异。
- `content/benchmarks/suctionnet-1billion.json`：下载官方吸盘标签包，读取对象 000 实际的 points、normals、indices、collision、scores，展示前三条并记录文件哈希及许可歧义。

### 2026-10-29：补充 ManiSkill2 与原版 RoboCasa 的真实样例

- `content/benchmarks/maniskill2.json`：读取官方 PickCube-v0 的 HDF5 和元数据，补充 88 步演示中的三条动作与成功标志，记录固定版本和 SHA-256。
- `content/benchmarks/robocasa.json`：读取原版 MG_100 的第三方转换集和任务索引，补充 415 帧合成演示中的三帧，区分 RoboCasa365 和模型成绩。
- 影响：详情页可展开真实数值摘录及来源，不增加新的前端样式或组件；数据许可和资产范围分别说明。

### 2026-10-29：记录具身样例取证

- `docs/research/2026-10-29-embodied-actual-samples.md`：汇总原先缺样例的 18 个条目的实际下载、数据来源、版本、哈希、用途和未核实边界。
- 影响：后续维护可直接复核样例来源，不改变前端交互。

### 2026-10-29：补充 SIMPLER 仿真评测录像并修正数值表示

- `content/benchmarks/simpler.json`、`content/assets/videos/simpler-rt1-cokecan-failure.mp4`、`content/assets/videos/simpler-rt1-cokecan-success.mp4`：从作者 MIT 标注的数据集提取 RT-1 抓取可乐罐的两段录像，说明结果、固定来源和素材许可边界。
- `content/benchmarks/libero-plus.json`：将两处负零写为字符串保留符号，说明格式原因，避免 JSON 序列化后校验不一致。
- 影响：用户可比较真实仿真评测的成功和失败过程；恢复静态产物一致性检查。

- 补充 `content/benchmarks/simpler.json` 的固定仓库来源与录像数据集许可，满足公开样例来源校验，并保留其他资产许可边界。

### 2026-10-29：补充 TOTO 真机舀取轨迹

- `content/benchmarks/toto.json`：从官方 367,640,015 字节文件读取首条 626 帧真机舀取数据，展示三个时间步的关节角、动作、奖励及官方原图链接，并记录文件哈希和许可边界。文件读取到 1,895 条与文档 1,900 条不一致，如实标明。
- 影响：详情页可查看真实物理实验数据；不复制许可尚不明确的原始照片。

### 2026-10-29：记录具身样例取证

- `docs/research/2026-10-29-embodied-actual-samples.md`：汇总原先缺样例的 18 个条目的实际下载、数据来源、版本、哈希、用途和未核实边界。
- 影响：后续维护可直接复核样例来源，不改变前端交互。

### 2026-10-29：同步样例获取后的页面说明

- `content/benchmarks/toto.json`：更新实际文件与官方文档的轨迹数量、字段和目录说明，明确两者不一致。
- `content/benchmarks/simpler.json`：更新官方录像集访问说明。
- 影响：详情页不会继续显示与已取得数据相矛盾的旧提示。

### 2026-10-29：核实 RoboTwin 1.0 相关第三方采样

- `content/benchmarks/robotwin-1.json`：补充第三方 RoboTwin 系列单条采样对、真实关节与末端位姿字段、固定版本来源及版本未锁定的明确提示。
- `content/assets/images/robotwin-related-episode-0-sample-15.png`、`content/assets/images/robotwin-related-episode-0-sample-16.png`：从采样 PKL 的头部相机 RGB 数组无损导出，避免与同名但不一致的预览 JPEG 混配。
- `content/assets/licenses/robotwin-related-dataset-mit.txt`：保留数据卡所声明的许可及发布方信息。
- `docs/research/2026-10-29-robotwin-1-trajectory-evidence.md`：记录文件校验值、实际字段、版本推断和发现的画面不一致。
- 影响：详情页可查看真实采样图片与数值，但该记录不宣称为已确证 1.0 的官方测试轨迹。

- `content/benchmarks/robotwin-1.json`：复用已有官方时间线来源，删除重复 URL 登记，使内容生成校验通过。

- `docs/research/2026-10-29-embodied-actual-samples.md`：同步 RoboTwin 相关第三方样例的最新发现及版本未确认边界，消除过时的缺样例说明。

### 2026-10-29：补充明确标注 RoboTwin 1.0 的完整训练轨迹

- `content/benchmarks/robotwin-1.json`：增加 D-Robotics 发布的 211 帧完整 episode，标注为 1.0 第三方预处理训练演示，保留之前版本未锁定的案例。
- `content/assets/files/robotwin-1-drrm-block-hammer-episode-0.json`：提供全 211 帧动作、状态、位姿和时间戳数值，原始 Parquet 另含全部相机图片。
- `content/assets/images/robotwin-1-drrm-block-hammer-frame-{0,105,210}.png`：从原始文件提取三个时刻的头部相机原始图像。
- `content/assets/licenses/robotwin-drrm-apache-2-0.txt`：保留数据卡 Apache-2.0 许可与来源。
- `docs/research/2026-10-29-robotwin-1-trajectory-evidence.md`、`docs/research/2026-10-29-embodied-actual-samples.md`：记录版本依据、文件哈希、连续性检查以及不同数据集的帧对照结果。
- 影响：详情页可查看过程并下载完整数值序列，明确区分官方评测集与第三方训练数据。

### 2026-10-29：调整评测入门入口

- `src/App.vue`：将顶部及页脚的“阅读指南”改为“评测入门”，顶部入口保持在目录链接右侧。
- `src/styles/layout.css`：沿用现有导航字体、选中态与响应式结构，只增加分组间距，使入门入口与两个目录入口区分；手机端靠右。
- `src/components/CatalogFilters.vue`、`src/views/GuideView.vue`：同步目录侧栏与指南页内的名称。
- 影响：入口、标题名称一致，帮助内容和路由不变，其他目录名称及层级未调整。

### 2026-10-29：将评测入门调整为辅助按钮

- `src/App.vue`：将“评测入门”从主导航移到页眉工具区，使用已有 `secondary-button` 和书本图标。
- `src/styles/layout.css`：移除之前靠增加导航间距的做法；补充按钮尺寸、当前页面状态及手机端右侧布局，保持两个目录入口在主导航中。
- 影响：入门入口作为辅助按钮与目录导航区分；原有路由与页脚、侧栏入口不变。

- `src/styles/layout.css`：页眉在 780px 以下提前换为两行，修复新增按钮后窄屏目录名称折行；页脚和对比栏仍沿用原有 700px 断点。

### 2026-10-29：目录入口并列切换

- `src/App.vue`：将顶部两个目录入口命名为“模型评测”“具身评测”，组合为同级切换控件并标记当前所属目录；复用原有路由和目录筛选状态。
- `src/components/Icon.vue`：在现有 Lucide 图标映射中注册机器人图标，配合现有模型图标区分两个入口。
- `src/styles/layout.css`：使用现有主题变量为目录切换增加分组、悬停和选中样式，并保持页眉手机端布局；评测入门按钮继续独立置于右侧。
- 影响：目录和对应详情页可显示所属选中项，两个现有目录内容、路由和筛选逻辑不变。

- `src/styles/layout.css`：在 360px 以下略减目录切换与入门按钮的水平内边距，避免 320px 宽度时两者贴合或重叠。

## 2026-11-05 FrontierScience 评测收录

- 新增 `content/benchmarks/frontierscience.json`：收录 OpenAI 的 FrontierScience 总评测，说明两个赛道、公开数据范围、评分方式和局限，方便按评测名称查阅。
- 新增 `content/benchmarks/frontierscience-research.json`：单独收录 Research 赛道，说明 60 道公开金标准题、10 分评分细则及 7 分成功阈值，并与主评测互相关联。
- 两个条目均链接官方介绍、论文与数据集；标明保留题目、数据污染提示和评分条件，样题使用官方入口，避免推断公开数据行的赛道归属。

## 2026-11-05 FrontierScience 真实样题

- 更新 `content/benchmarks/frontierscience.json`：根据官方固定修订，加入 2 道 Olympiad 与 3 道 Research 真实题目，附中文任务说明、官方原始字段与来源，帮助读者理解两种任务。
- 更新 `content/benchmarks/frontierscience-research.json`：展示同一批 3 道 Research 真实样题，保留官方评分细则和任务标识，说明与主条目共享而非新增题目。
- 更正两条目的数据文件说明：官方分别提供 `olympiad/test.jsonl` 和 `research/test.jsonl`，因此可根据源文件确定赛道；保留 Apache-2.0 标识和禁止进入训练语料的官方提示。

## 2026-11-05 全站评测图标核查与补充

- 核查 288 个已发布评测、112 个原有图标及其本地文件和来源；原有图标文件无缺失，来源请求中 Design Arena 和 Microsoft AI 返回访问限制，保留本地现有图标。
- 更新 `content/brands.json`，新增 19 个经核查的官方项目、发布方或维护组织标识；图片位于 `content/assets/logos/`，文件名分别为 alfred、stanford-vl、embodiedbench、autogluon、google、idea-research、moonshot-ai、kora、hao-su-lab、farama、scut-dlvclab、healthrex、robocasa、robotwin、latchbio、openmoss、graspnet、salesforce、ai4bharat（扩展名以登记文件为准）。记录来源页面及实际资源地址，避免使用无关图标。
- 为 alfred、anthropic-eci、behavior-1k、dense200、draco、embodiedbench、exploitgym、fev-bench、fleurs、frontiercode-1-1-extended、gift-eval、gift-eval-ctx、graspnet-1billion、suctionnet-1billion、handbook-md、hlab-vals-v1-1、hle-diamond、kora-v2、loca-bench、maniskill2、meta-world、milu、ocr-reasoning、officeqa-pro-v2、physicianbench、posttrainbench-1-2、robocasa、robocasa365、robotwin-2、robotwin-early、singlecellbench、spatialbench-verified、video-mme-v2、vlabench、wmt24pp、kimi-business-operation、kimi-code-bench-2、kimi-code-bench-3-long-horizon、kimi-deck-arena、kimi-design-bench、kimi-financial-modeling、kimi-financial-research、kimi-hallu-bench、xdev-bench-hard 等 44 个 `content/benchmarks/*.json` 条目补充对应标识关联，优先复用已有品牌；作用于目录卡片和详情页。官方项目和维护组织以登记名称明确标注。
- 没有核实到合适官方标识的项目继续显示名称；不将 GitHub 自动生成的默认头像当作项目 logo。

- 第二批补充 `content/brands.json` 与 `content/assets/logos/` 的 Handshake AI Research、Samaya、Cohere、LIBERO、LIBERO-PRO、LinuxArena、SIMPLE、BeSimple 官方标识；分别更新 bankertoolbench、frontierfinance、global-mmlu、libero、libero-pro、linuxarena、simple-embodied、voice-code-bench、robotwin-1 条目的品牌关联。RoboTwin 1.0 复用同系列官方标识。

- 第三批补充 Irregular、LiLab、Real-TSF 的官方机构标识和 WebVoyager 官方仓库项目图标；更新 `cyscenariobench.json`、`mmlu-prox.json`、`time-series-time.json`、`webvoyager.json` 的关联和 `content/brands.json`。

- 复核 `content/benchmarks/loca-bench.json`：撤销误用其他项目 Toolathlon 专属标识的关联；LOCA-bench 暂用名称显示，避免混淆项目身份。

- 新增 SWE-Marathon 官网 favicon 至 `content/assets/logos/swe-marathon.png` 和 `content/brands.json`，并关联 `content/benchmarks/swe-marathon.json`。

- 将 `content/assets/logos/webvoyager.png` 等比例缩小至最长边 256 像素，以减少列表加载开销；保留官方图案和来源链接。

## 2026-11-05 具身智能评测补充

- 更新 `content/brands.json` 并新增 `content/assets/logos/` 中的 dexarena、hexafuture、embodied-playground、codeactionbench、robodojo、rle-bench、maniskill、ebim、roboarena、robochallenge、rhos-ai、roboquest 标识；分别来自官方项目网站或发布组织，PNG 按比例缩小至最长边 256 像素；未使用默认占位图。

- 新增 `content/benchmarks/` 下 dexarena、embodiedlab、embodied-playground、aa-robotics、libero-max、codeactionbench、robodojo、rle-bench、embodiedx、roboeval、roboeval-bimanual-challenge、maniskill3、habitat-3、ebim、roboarena、robochallenge、robochallenge-table30-v2、gm-100、roboquest、robotarena-infinity 共 20 个评测条目，覆盖近期双臂、长流程、主动探索、科学实验、实机、仿真及部署性能评测；各自列出任务范围、运行环境、计分方法、官方出处、许可与结果适用边界。
- 为有明确官方任务来源的条目加入任务名称与中文案例解读；区分官方任务描述和模型真实运行轨迹。关联 LIBERO 系列、ManiSkill 版本、RoboEval 挑战赛和 RoboChallenge 版本。

- 补充 LIBERO-MAX 官网专属字标 `content/assets/logos/libero-max.svg`，登记至 `content/brands.json` 并关联 `content/benchmarks/libero-max.json`，避免沿用其他版本标识。

- 新增并登记官方 RoboEval 字标，关联 RoboEval 及其双臂挑战赛；为 RLE-Bench、RobotArena ∞、Table 30 V2 补充官方任务案例。修正 RLE-Bench 的规模口径为 9 个任务族、51 个任务和四类工作流。

- 为后续补充的人形与双臂评测添加 BiGym、BiGym 2.0、InternRobotics、ManipulationNet 官方标识及 `content/brands.json` 登记。

- 新增 HumanoidBench、BiGym、BiGym 2.0、THE COLOSSEUM、REAL-Bench、ManipulationNet 共 6 个条目，覆盖人形移动、双臂操作、环境扰动与实机装配；关联 BiGym 版本与 RLBench，记录官方图标、任务案例、条件和限制。

- 补充 THE COLOSSEUM 官方项目标题图标 `content/assets/logos/colosseum.png`，登记来源并关联评测条目。

- 补充 RoboQuest 的 RoboCasa365 / MuJoCo 仿真环境和 CodeActionBench 的 RoboTwin 2.0 / SAPIEN 基础，分别建立关联，明确仿真与实机的边界。

- 复核 18 个新增评测的任务定义，将误写为单个案例的任务描述改为对应评测的整体任务范围；具体案例仍保留在样例区，避免把单题当成完整评测。

## 2026-11-05：补充具身评测真实任务样例

- 修改 `content/benchmarks/` 下 dexarena、embodiedlab、embodied-playground、aa-robotics、libero-max、codeactionbench、robodojo、rle-bench、embodiedx、roboeval、roboeval-bimanual-challenge、maniskill3、habitat-3、ebim、roboarena、robochallenge、robochallenge-table30-v2、gm-100、roboquest、robotarena-infinity、humanoidbench、bigym、bigym-2、colosseum、real-bench、manipulationnet 的 JSON：根据官方文档、论文、配置补充具体任务、场景或判定条件，登记样例来源；部分原本仅跳转官网的条目现可直接阅读。
- REAL-Bench 直接摘取官方 MIT 许可 YAML 的任务字段和计划，增加 `content/assets/licenses/real-bench-mit.txt`；场景资产许可不由此推定。动作计划明确标注为配置而非实测轨迹。EmbodiedLab 的公开任务卡为模板，不虚构实验数据。
- 为便于理解，补充阈值、扰动及多步骤任务的中文说明；仅在来源明确时列出成功条件，不把任务示例解释为模型成绩。其他示例仅引用必要的官方任务名称，不复制第三方媒体。
- 影响：评测详情页的本地样例和来源链接增加；不改变评分、排行榜或运行接口。
- 按内容校验规则合并重复来源 URL，保留原始来源登记。
- 将 RobotArena∞ 重复的新增任务替换为官网的海绵清洁桌面示例，丰富任务类型。

## 2026-11-05：为具身任务补充官方演示媒体

- 更新 `content/benchmarks/dexarena.json`，为开包装和打开电脑两个案例分别增加官方阶段演示视频及媒体来源；明确人工遥操作、阶段示范和非模型成绩的边界。添加 `content/assets/videos/dexarena-package-opening.mp4`、`dexarena-office-desk.mp4`。
- 更新 `content/benchmarks/maniskill3.json`，为抓取方块和侧向插销任务分别添加官方仿真起始与结束画面，以及独立媒体来源；新增 `content/assets/images/maniskill3-pick-cube-first.png`、`maniskill3-pick-cube-last.png`、`maniskill3-peg-insertion-first.png`、`maniskill3-peg-insertion-last.png`。
- 添加 `content/assets/licenses/cc-by-4.txt` 和 `cc-by-nc-4.txt`，分别保留 DexArena 网站标注许可和 ManiSkill 仓库注明的素材非商业许可；许可状态仅覆盖本站所列素材，不推定完整数据集或第三方资源许可。
- 原因与影响：通过现有媒体组件直接呈现任务画面，无播放器代码变更；页面可链接官方素材和许可，其他评测仍可通过既有官方来源查看演示。
- 更新 `content/benchmarks/roboquest.json`，新增官方演示数据集 Puzzle Box 第 000000 条视频样例和固定版本来源；添加 `content/assets/videos/roboquest-puzzle-box-demo.mp4` 与 `content/assets/licenses/roboquest-mit.txt`。原始视频 SHA-256 已核对官方数据文件，明确这是开发场景示范而非模型评测成绩。

## 2026-11-05：扩充其他具身评测的官方演示

- 更新 `content/benchmarks/roboeval.json` 与 `roboeval-bimanual-challenge.json`，分别为抬托盘、叠方块、抬锅、转阀门添加 RoboEval 官方仿真视频；新增 `content/assets/videos/roboeval-lift-tray.mp4`、`roboeval-stack-cubes.mp4`、`roboeval-lift-pot.mp4`、`roboeval-rotate-valve.mp4`，标明挑战赛具体扰动与成绩不可从演示推断。
- 更新 `content/benchmarks/bigym-2.json`，添加官方 CC BY 4.0 人工 VR 示范的关洗碗机、放杯子两段头部视角视频：`bigym2-dishwasher-close.mp4`、`bigym2-dishwasher-load-cups.mp4`。
- 更新 `content/benchmarks/robodojo.json`，添加官方 Apache 2.0 数据集扫积木预览视频 `robodojo-sweep-blocks.mp4`；新增对应许可 `content/assets/licenses/robodojo-apache-2.txt`。
- 更新 `content/benchmarks/roboarena.json`，增加一条打开冰箱门失败的真实评测记录及右侧视角视频 `roboarena-fridge.mp4`，保留数据源中的失败结果而不复制评价者个人信息；附官方 MIT 许可 `roboarena-mit.txt`。
- 新增 `content/assets/licenses/roboeval-media-mit.txt`：保留挑战赛页面对示范资源的 MIT 声明及条款，明确仓库代码另列 Apache 2.0。上述媒体都链接到原始视频与许可，既有播放器无代码变更。

## 2026-11-05：继续补充具身评测官方媒体

- 更新 `content/benchmarks/bigym.json`，添加洗碗机打开和装杯子的仿真视频案例；新增 `content/assets/videos/bigym-dishwasher-open.mp4` 与 `bigym-dishwasher-load-cups.mp4`。
- 更新 `content/benchmarks/humanoidbench.json`，为书架整理和篮球操作补充官网仿真视频 `humanoidbench-bookshelf.mp4`、`humanoidbench-basketball.mp4`；上述两个官网标明 CC BY-SA 4.0，新增 `content/assets/licenses/cc-by-sa-4.txt` 并标注出处。
- 更新 `content/benchmarks/gm-100.json`，为试管转移加入官方 MIT 数据集的实机遥操作视频 `gm100-test-tubes.mp4`，并依据数据集任务字段说明从右侧架转移到左侧架；新增许可记录 `gm100-data-mit.txt`。
- 更新 `content/benchmarks/colosseum.json`，增加官方相机布置说明和 `content/assets/images/colosseum-camera-views.png`，注明是布置示意而非执行轨迹；新增许可记录 `colosseum-data-mit.txt`。
- 影响：更多具身样例直接显示真实官方媒体；媒体独立登记来源、许可与仿真/实机边界，不改变评测评分。

## 2026-11-05：补充开放许可论文中的具身任务图

- 修改 `content/benchmarks/embodiedlab.json`、`embodied-playground.json`、`libero-max.json` 和 `codeactionbench.json`，分别展示官方论文中弹簧实验、汉诺塔多步操作、目标及视角扰动、机器人视觉工具的原图；新增四个对应 PNG 文件，均位于 `content/assets/images/`。
- 四篇论文在 arXiv 标注 CC BY 4.0，页面保留论文作者、图号、原图来源和许可，明确图像是实验场景、论文案例或接口说明，不将其冒充本站实测；未将论文许可推广到项目全部数据和媒体。
- CodeActionBench 新增独立的视觉接口说明样例，其他图片直接附到对应既有任务。影响仅为增加样例媒体和来源。
- 更新 `content/benchmarks/ebim.json`，新增官方 CC BY 4.0 的 Mobile FR3 Duo 机器人与工作台示意图 `content/assets/images/ebim-workbench.png`，标明 EBiM、Franka Robotics 及官网许可；该图是平台展示，不是任务执行录像。
- 更新 `content/benchmarks/robotarena-infinity.json`，新增论文 CC BY 4.0 的真实录像转仿真流程图 `content/assets/images/robotarena-infinity-real2sim.png`；注明图中原数据集及作者，避免误作模型成绩。
- 更新 `content/benchmarks/robochallenge.json` 与 `robochallenge-table30-v2.json`，新增官方 `stamp_positioning` 实机任务和评分步骤，附带能播放多视角演示的官方任务页链接；未确认视频再发布许可，故在官网观看。

## 2026-11-05：补充 ManipulationNet 官方场景图

- 修改 `content/benchmarks/manipulationnet.json`，为插销任务附加官方客户端仓库中的平台图；图中包含多个实验室的真实机器人及插销板，明确标注其为平台示意而非任务录像或模型成绩。
- 新增 `content/assets/images/manipulationnet-overview.png` 与 `content/assets/licenses/manipulationnet-apache-2.txt`，保留官方仓库固定提交、Apache 2.0 许可、署名和图片原始来源；仅扩大本地样例媒体，不改变评测逻辑。
- 更新 `content/benchmarks/real-bench.json`，新增 REAL 官方仿真探索、交互澄清和实机部署演示入口；明确实机部署与 REAL-Bench 的仿真任务分开，未转载许可未核实的视频。
- 修改 `content/benchmarks/aa-robotics.json`、`rle-bench.json` 和 `habitat-3.json` 的样例说明，明确官方页面中对应实机或仿真视频的观看位置；保留现有官方来源链接，不转载尚未核实许可的媒体。

## 2026-11-05：修复低分辨率样例的视频播放器

- 修改 `src/components/SampleMedia.vue`：视频播放器宽度自适应内容区并限制最大宽度，解决 BiGym 2 的 84×84 原视频导致播放器和原生控件过小、难以操作的问题；保留原始视频文件及比例，不影响图片和音频。
- 验证：Chrome 中逐项检查 19 个具身评测的 16 段站内视频和 12 张站内图片，视频实际触发播放，图片均成功加载；ManiSkill 图片放大弹窗和 RoboChallenge 官方多视角视频播放正常。BiGym 2 低分辨率视频重新构建后播放器可操作，但放大画面的清晰度受原片分辨率限制。`npm run typecheck`、`npm run build` 通过，临时静态预览服务已关闭。
- 提交前清理三份 CC 许可文本末尾多余空行，许可正文不变。

## 2026-11-05：具身评测真实数据核查

- 修改 `src/components/SampleViewer.vue`，移除具身评测样例下统一出现的笼统提示；具体记录、划分与限制由样例本身及来源说明，避免用模板文字代替真实数据。
- 更新 `content/benchmarks/libero.json` 和 `roboeval.json`：从各自固定版本 Parquet 分片逐行提取真实轨迹首末观测帧，保留 episode、任务、时间、状态和动作字段，分别添加 `content/assets/images/libero-episode0-first.png`、`libero-episode0-last.png`、`roboeval-episode0-first.png`、`roboeval-episode0-last.png`，明确属于训练示范。
- 更新 `content/benchmarks/robotwin-2.json`：从可溯源的公开转换集提取三个 demo_clean 轨迹的编号、场景种子、原始指令和头部相机视频，新增 `content/assets/videos/robotwin2-adjust-bottle-episode0.mp4`、`robotwin2-beat-block-hammer-episode0.mp4`、`robotwin2-stack-blocks-two-episode0.mp4` 和对应 MIT 许可文件；不把转换集描述为官方测试集。
- 更新 `content/benchmarks/bigym-2.json`、`gm-100.json`、`roboquest.json`：补齐现有视频对应的官方 episode、帧数、场景种子或任务指令等真实元数据，并标明示范及数据划分。

### CALVIN 与 RLBench 真实转换轨迹

- 修改 `content/benchmarks/calvin.json`，下载并接入 InternRobotics 的 CALVIN ABC 第 0 条训练轨迹静态相机视频、任务和首帧状态；文件 `content/assets/videos/calvin-abc-episode0.mp4` 来自该轨迹。补充固定版本来源、转换集许可及上游许可边界。
- 修改 `content/benchmarks/rlbench.json`，从第三方转换集的第 0 条轨迹导出 0、242、484 三帧，保存至 `content/assets/images/rlbench-place-cups-episode0-*.png`，并关联同一轨迹的任务与首帧字段。数据仓库名称虽含 test，元数据实际标记 train，页面明确说明两者区别及上游许可边界。
- 原因：让读者直接查看真实记录与对应画面；影响：两项评测增加可追溯的训练轨迹展示，不将其描述为验证结果或模型得分。

- 为 RLBench 新增相机帧补齐图片替代文本及 128×128 尺寸，以满足内容校验并改善无障碍展示。

- 按 CALVIN 转换集的 `info.json` 将视频来源中的相机字段修正为 `video.image_base`，并通过 SHA-256 核对站内视频与固定版本源文件一致。

- 将新增轨迹中的数值负零规范化为零，避免 JSON 序列化改变负零符号后触发产物一致性检查；不改变数值大小。

### 官方验证轨迹与任务说明补充

- 修改 `content/benchmarks/alfred.json`：从已下载的官方 Lite 包核实 `valid_unseen` 轨迹，新增洗手液瓶放置任务、真实场景和参数。Lite 包不含图像，页面明确说明；新增案例不会被误认为模型成绩。
- 修改 `content/benchmarks/locomo.json`：按作者仓库补足跨会话问答、事件总结、多模态生成及检索设置，纠正现行 10 段公开对话与原始 50 段的关系和图片开放范围。
- 修改 `content/benchmarks/ocrbench-v2.json`：按作者资料补充题目输入、输出及街景、收据、公式、图表等场景，并提示公开/私有数据应分开报告。目的均为让读者具体理解评测任务，不改变评测或评分协议。

- 修改 `content/benchmarks/robocasa.json`，依据转换集的 episode 索引，从左侧相机视频分片截取 episode 0 的 0–20.75 秒并转码至 `content/assets/videos/robocasa-mg100-episode0.mp4`；明确数据为 train 合成演示，补充视频、元数据、数据卡及许可边界。目的是使已有动作记录对应可观看画面，不将演示解释为模型成绩。

### LIBERO-Plus 训练轨迹视频

- 修改 `content/benchmarks/libero-plus.json`：依据固定版本 `episodes.jsonl` 和 `info.json` 核对任务、277 帧、20 Hz 及 train 划分，为已有 episode 0 样例关联前置相机视频及来源。
- 添加 `content/assets/videos/libero-plus-episode0-front.mp4`：从对应原始视频转码生成，以便在常见浏览器播放。页面标注数据卡 MIT 及上游素材许可范围需分别核对，不将训练示范描述为模型评测成绩。

### 模型评测任务说明补充

- 修改 `content/benchmarks/global-mmlu.json`：按照作者数据卡补足多语言选择题输入、输出及分组条件，将抽象代数验证样例的通用占位解释替换为具体解题依据，并明确英语 dev 划分。
- 修改 `content/benchmarks/hle-diamond.json`：依据作者公开说明，补足专家级题目、推理和知识分区、回答形式及官方主要比较不使用工具的条件；受控题目未转载。
- 目的：让读者理解评测具体要求及样例考点，同时避免把某一运行条件推广为所有可能配置。

### 早期 RoboTwin 点云与 MMLU-ProX 任务说明

- 修改 `content/benchmarks/robotwin-early.json` 并添加 `content/assets/images/robotwin-early-pointcloud-{0,93,185}.png`：使用官方数据包同一条轨迹的 1,024 点 XYZRGB 数据绘制三帧三维图，统一视角和坐标范围，并明确这些是点云渲染而非相机照片。
- 修改 `content/benchmarks/mmlu-prox.json`：依据作者数据卡补足多语言选择题的输入、输出与运行条件，为英语 validation 样例加入乘积求导法则的具体解释。
- 目的：将已有可追溯的数据变成可直接理解的画面和任务说明；原始训练/验证划分和许可边界保持可见。

### LegalBench 与 FLEURS 的具体任务

- 修改 `content/benchmarks/legalbench.json`：参照官方任务目录，补充证据传闻判断、法条私人诉权及法律规则问答等输入输出示例，并注明子任务和评分差异。
- 修改 `content/benchmarks/fleurs.json`：说明语音录音是识别输入、转写是参考答案，注明按语言与划分比较，并为现有英语测试记录补充任务说明和具体划分；当前样例未提供音频。
- 目的：避免仅显示泛化的输入输出，让读者知道模型实际接收什么、应完成什么。

### Table30 v2 按按钮实机演示

- 修改 `content/benchmarks/robochallenge-table30-v2.json`：读取官方分卷中的任务描述与 episode_000188 全局相机视频，补充按钮顺序、机器人型号、帧率、相机路径、具体数据来源和未知划分；数据概况同步说明 30 项任务及四类机器人。
- 由于官方数据包未明确视频再发布许可，本次仅在临时目录核验画面，页面展示任务与文件信息和官方分卷入口，不把演示结果当作模型成绩。

### DRACO 深度研究任务说明

- 修改 `content/benchmarks/draco.json`：根据作者论文及数据卡补充研究请求的输入、回答形式和四类评分维度，补全数据字段中 domain 与评分标准字段；把既有测试题说明改成具体的多期双重差分比较要求。
- 保留原始英文问题和 test 划分，不把评分细则当作统一参考答案，也不声称本站完成了题目研究。

### FLEURS 英语测试录音

- 修改 `content/benchmarks/fleurs.json`：核对 en_us/test 中记录 1980 的文件名、原始转写和录音，补充固定版本归档来源、12.64 秒时长与转码说明。
- 添加 `content/assets/audio/fleurs-en-us-test-1980.wav`：从官方测试归档提取同名录音并转为 16 位 PCM，供站内播放；保留 CC BY 4.0 归属及参考转写。该样本为测试数据，不代表模型运行结果。

### AA-Robotics 与 RoboArena 具体评测流程

- 修改 `content/benchmarks/aa-robotics.json`：依据官方文章补足相机输入、容器代码与 HTTP 控制、零样本及评分流程；新增官方结果表中 GPT-6 Astra 按按钮单项 100 分的记录，并明确其不是整体成绩。
- 修改 `content/benchmarks/roboarena.json`：依据论文补足真实场景中的策略配对、顺序执行和评估者反馈，更新已有视频样例的获取说明。
- 原因：替换通用模板，使读者理解实际任务和结果范围；不转载未核实许可的视频。

### 四项具身评测的任务输入与输出

- 修改 `content/benchmarks/gm-100.json`、`roboeval.json`、`roboquest.json` 和 `robochallenge-table30-v2.json`：依据各项目官方任务页面和数据说明，将统一的占位输入输出改成各自的机器人观测、操作目标和任务反馈。
- 分别说明真实机器人演示、双臂仿真诊断、隐藏信息搜索和单臂／双臂实机任务；新增内容不改变训练集、验证集或实机成绩的既有划分。

### 六项具身评测的交互流程及 DexArena 数据入口

- 修改 `codeactionbench.json`、`dexarena.json`、`ebim.json`、`embodied-playground.json`、`embodiedlab.json` 和 `libero-max.json`：依据各自官方页面，将通用输入输出替换为实际观测、动作及评估流程。
- DexArena 官方数据集元数据请求返回 401，页面补充受控访问与固定版本入口；修正网站演示视频为经过缩短的片段，避免误称原样转载。未将未取得的轨迹宣称为已核验。

### RoboDojo 原始轨迹与任务流程

- 修改 `content/benchmarks/robodojo.json`：对已有扫积木视频对应的官方 HDF5 使用分段读取，核对 episode 0 的指令、702 帧、25 Hz 和首／中／末帧左右臂关节状态与动作；关联固定版本文件，明确为仿真演示及未知训练／测试划分。
- 修改 `content/benchmarks/rle-bench.json` 和 `robotarena-infinity.json`：根据官方论文与项目说明补充代码工程任务和真实到仿真的策略评测输入输出。
- 影响：样例的视频和数字记录可以交叉核对，任务说明不再依赖通用占位模板；未运行任何模型评测。

### 具身评测通用任务模板补全

- 修改 `content/benchmarks/habitat-3.json`、`maniskill3.json`、`robochallenge.json` 与 `roboeval-bimanual-challenge.json`：核对官方页面及 ManiSkill 观测文档，补充人机协作、仿真观测模式、实机挑战和双臂诊断各自的输入与输出。
- 保留各项目现有示例及来源边界，不将网站演示改称数据集测试成绩。

### RoboEval 挑战赛指定变体真实样例

- 修改 `content/benchmarks/roboeval-bimanual-challenge.json`，依据固定版本任务与 episode 元数据加入位置和姿态联合扰动的抬锅训练轨迹，展示指令、帧号、夹爪状态、动作、奖励和结束标志，并标注真实 train 划分。
- 从同一 Parquet 记录提取头部相机第 0 与第 115 帧，新增 `content/assets/images/roboeval-challenge-pot-episode0-{0,115}.png`；两帧均已查看，保留原始 PNG 和数据来源。
- 目的：让挑战赛条目包含实际指定变体的数据与画面，避免把普通演示或单次示范的奖励解释成模型测试成绩。

### BEHAVIOR-1K 收音机训练轨迹画面

- 修改 `content/benchmarks/behavior-1k.json`：核对官方 LeRobot 轨迹元数据、train 划分及头部相机时间索引，为 turning_on_radio 的 episode 10 增加独立视觉样例。
- 新增 `content/assets/images/behavior-2026-radio-episode10-{760,800,840}.png`：从固定版本视频分片的对应时间提取，三帧均已查看；保留数据集 MIT 许可和具体来源。
- 技能标注文件的 1776 帧与视频索引的 2769 帧不一致，现有证据不能证明二者逐帧对应，故页面明确分开展示并保留差异；不是模型评测成绩。

### 四项模型评测任务协议

- 修改 `content/benchmarks/milu.json`：根据作者数据卡说明多语言选择题、test 与 validation 用途及受控访问条件。
- 修改 `ocr-reasoning.json`：补充富文本图像、答案与推理评测以及作者 VLMEvalKit 运行方式；原图的独立权利限制不变。
- 修改 `wmt24pp.json`：说明英译目标语言、后编辑参考译文和低质量源句过滤。
- 修改 `video-mme-v2.json`：说明视频帧、字幕、关联选择题及有无字幕和推理设置；未转载受限题目或视频。
- 目的：替换笼统运行提示，让读者了解各项评测的实际任务和比较条件。

### 四项模型评测的输入输出与运行条件

- 修改 `content/benchmarks/frontiercode-1-1-extended.json`：说明真实 PR 来源、代码质量阻断规则与 1.1 公平联网要求。
- 修改 `kora-v2.json`：说明模拟儿童情境、多轮回复及风险机制评估，保留 V2 版本与受控数据边界。
- 修改 `posttrainbench-1-2.json`：依据官网补充四个基础模型、单卡 H100、十小时预算及 v1.2 多随机种子评估。
- 修改 `voice-code-bench.json`：说明纯音频输入、转写输出和由评测程序计算的实体恢复指标。
- 目的：替换泛化运行提示；这些说明不代表本站复跑评测。

### Colosseum 实际示范帧（2026-11-05）

- `content/benchmarks/colosseum.json`：添加滑动方块 episode4 的来源、原始路径、划分依据和展示说明；补充官方数据包链接与复用范围。无扰动配置与数据卡所述训练用途分开表述，避免误认模型成绩或凭画面断定任务成功。
- `content/assets/images/colosseum-slide-episode4-{0,44,87}.png`：从官方数据包提取同一左肩相机的三帧，保留原始分辨率，便于直接观察动作过程。

### Habitat 3.0 官方场景记录（2026-11-05）

- `content/benchmarks/habitat-3.json`：加入 Habitat 官方 v0.3.x 基准资源 small_small 的 episode 0 物体及目标位置，记录固定版本链接、数据用途和 CC BY-NC 许可；明确场景配置不是社会协作验证集或机器人实际执行结果。

### Colosseum 数据结构与任务说明（2026-11-05）

- `content/benchmarks/colosseum.json`：按官方数据卡补充训练和测试配置、相机观测、低维数据及目录结构，明确任务输入输出，并提供官方数据入口；避免详情页在已有证据时仍显示未整理。

### RLE-Bench 厨房任务接口（2026-11-05）

- `content/benchmarks/rle-bench.json`：按固定版本的官方 Task 01 模板补充三路相机、12 维动作、评测布局与评分公式，说明这属于任务接口而非模型轨迹；补充仓库及许可来源。

### LIBERO-MAX Lite 真实配对案例（2026-11-05）

- `content/benchmarks/libero-max.json`：从固定版本官方 Lite 清单补充摩卡壶任务的相机偏移案例，记录触发距离、相机参数、初态与策略种子；补全清单结构和来源，明确案例配置不等同执行结果。

### 大模型评测任务说明补全（2026-11-05）

- `content/benchmarks/aa-briefcase.json`：补充多种工作资料、交付物格式及每次独立运行边界。
- `content/benchmarks/riemann-bench.json`：补充研究级题目输入、闭式答案、程序验证与论文工具和采样设置，并区分后续计时修订。
- `content/benchmarks/exploitgym.json`：补充官方任务输入、三类隔离环境和论文的成功判定，区分获得标记与确认指定漏洞两项条件。以上均依据官方资料，便于理解具体测试内容。

### EBiM 官方喂食训练录像（2026-11-05）

- `content/benchmarks/ebim.json`：加入官方 Task 3 Phase 2 episode 2 的真实任务、视频、人工标签、train 划分和数据结构，明确未提供留出验证集，单条标签不是模型总成绩。
- `content/assets/videos/ebim-spoon-feeding-episode2.mp4`：下载官方头部视角完整录像并压缩至 854×480 供网页播放，保留时长。
- `content/assets/licenses/ebim-task3-cc-by-nc-sa-4.txt`：记录作者、固定版本、CC BY-NC-SA 4.0 和转码修改；区分官网平台图的 CC BY 4.0。

### BiGym 转换轨迹记录（2026-11-05）

- `content/benchmarks/bigym.json`：核对第三方 BiGym Plus 的洗碗机 episode 0 元数据和状态数值，补充任务说明、固定版本来源、划分与许可边界；不将其与官网视频视为同一轨迹，也不推断成功结果。

### CodeActionBench 官方单次运行记录（2026-11-05）

- `content/benchmarks/codeactionbench.json`：补充官网公开的 GPT-6 Astra 双臂抬锅执行、把手位置估计和单次验证结果，提供原始录像及固定任务说明链接；明确估计不是仿真真值、单次结果不是汇总成绩。官方完整数据尚待发布，录像只链接官网。

### DexArena 官方数据集访问与规模（2026-11-05）

- `content/benchmarks/dexarena.json`：依据官方数据卡与论文补充 3,000 条阶段演示的规模、发布集与追加集结构、登录及同意访问条件；明确目录分类不是推定的训练/验证划分，官网演示不能替代受控轨迹文件。

### Embodied Playground P5 真实复现记录（2026-11-05）

- `content/benchmarks/embodied-playground.json`：补充官网 P5 挂杯脚本复现的成功标记、控制步数、录像时长与 SHA-256，以及 EP-100 Hard / EP-20 的任务归属；明确其不是模型计分轨迹。补充官网视频外链和数据索引，未确认录像再发布许可，未复制原片。

### FrontierFinance 任务与评分说明（2026-11-05）

- `content/benchmarks/frontierfinance.json`：依据论文补充问题日期、研究材料、报告要求、各系统工具差异和按题宏平均的评分方法；保留完整数据集受控访问及重分发限制。

### EmbodiedLab 悬臂梁实验配置（2026-11-05）

- `content/benchmarks/embodiedlab.json`：补充官方高级实验的砝码、测量位置、隐藏采样范围、误差门槛与预算，并链接配置、任务卡与提交格式；明确这不是单次实验结果。
- `content/assets/images/embodiedlab-beam-pipeline.png`：加入论文 CC BY 4.0 原图，展示实验装置、参数采样与验证过程。

### PLawBench 任务说明与样题措辞（2026-11-05）

- `content/benchmarks/plawbench.json`：根据论文补充咨询、案件分析和法律文书三类任务的输入输出及中国法域范围；将“真实案例”改为“评测样题”，避免将模拟案情误述为实际案件。

### RoboChallenge 初版真实演示（2026-11-05）

- `content/benchmarks/robochallenge.json`：补充 Table30 初版打开抽屉 episode 0 的状态、帧数和视频文件信息，链接固定修订的官方分卷与数据卡；已检查全局画面，划分和视频转载许可未确认，未将演示当作模型成绩。

### LABBench2 单题任务说明（2026-11-05）

- `content/benchmarks/labbench2.json`：按论文区分单题输入、开放式回答以及图像、PDF 和检索模式，修正将题库总量当作一次输入的描述；保留数据访问受控的说明。

### ManipulationNet 官方积木示例（2026-11-05）

- `content/benchmarks/manipulationnet.json`：加入固定提交的 task299 图文积木任务、难度与对应原图链接，补充 300 条示例的结构及输入输出；已查看原图，明确示例不是模型轨迹，图片许可未确认故不复制。

### RobotArena ∞ 数据入口（2026-11-05）

- `content/benchmarks/robotarena-infinity.json`：补充代码指向的重建场景数据集、数据卡规模和受控访问条件；明确未取得文件，现有图片仍为论文流程图。

### REAL-Bench 仿真询问演示（2026-11-05）

- `content/benchmarks/real-bench.json`：补充官网实际 Simulator-User Loop 视频直链、时长与哈希，已下载并查看画面；说明任务编号、数据划分和再发布许可未确认。补充四类任务规模及代码、数据发布状态，并细化输入输出。

### REAL-Bench 演示来源字段修正（2026-11-05）

- `content/benchmarks/real-bench.json`：根据独立审查，将本站归纳的流程和自行核验的时长、哈希移出原始字段，原始节选改为官网原文；哈希与时长放入标明本站核验的记录，避免误认为官方轨迹结构。

### LVBench 许可与任务说明纠正（2026-11-05）

- `content/benchmarks/lvbench.json`：核对原作者仓库后，补充 CC BY-NC-SA 4.0、仅限学术研究及原视频第三方权利，明确与第三方镜像 MIT 标记的冲突；补充长视频选择题的输入输出，避免将镜像许可直接套用于原视频。

- 校验修正：已确认作者允许按 CC BY-NC-SA 4.0 条件复用题目标注，许可状态按项目语义设为“可按许可使用”；非商业、相同方式共享和镜像标记冲突仍明确保留。

- 修改 `content/benchmarks/robocasa365.json`，补充 NVIDIA 固定版本中 target 场景 OpenDrawer 轨迹 0 的原始指令、334 帧、20 Hz、train 划分及视频和动作数据来源；新增 `content/assets/videos/robocasa-target-open-drawer-episode-0.mp4`，原样展示左侧相机视频并注明 CC BY 4.0。target 是场景目录，train 是数据划分，该演示不代表验证集或模型成绩。
- 修正新样例的来源标记：原始指令遵循现有 schema，省略仅用于编辑改写内容的 `promptOrigin`，使内容生成校验通过。
- 根据独立审查收紧 RoboCasa365 新样例的 `raw`：只保留官方 episode 行的三个字段，将帧率、版本、相机和视频校验值放到说明中，避免将派生信息误认为原始记录。

- 修改 `content/benchmarks/cybergym-e2e.json`：依据官方项目页和代码仓库区分端到端与仅修补模式的输入、交付物和运行环境，说明 S1–S3 是发现并修补的主要成功条件，S4 检查原定参考漏洞。消除原先笼统的任务描述和对 S4 作用的歧义。

- 修改 `content/benchmarks/big-bench-audio.json`：补充官方语音推理四类问题、音频到音频设置的输出与判分方式，并说明数据集 train 标签的含义边界；删除样例原始字段中会过期的临时音频地址，保留站内音频和数据记录来源。

- 修改 `content/benchmarks/gdp-pdf.json`：依据官方论文公开任务概述，补充专业 PDF 任务中的表格、曲线、脚注、条款等输入及文档证据不足时的回答要求，保留本站尚未取得完整题目和附件的说明；论文称数据已发布，访问状态不能等同于未公开。

- 修改 `content/benchmarks/maniskill2.json`：增加官方处理版 PickCube-v0 episode 0 的元数据、来源与划分边界；从固定版本 HDF5 的 89 帧双相机 RGB 合成 `content/assets/videos/maniskill2-pickcube-rgbd-episode0.mp4`，按 10 帧/秒展示而非宣称实时速度，并沿用 `content/assets/licenses/cc-by-nc-4.txt` 标注数据卡中场景资产的非商业许可。该轨迹是仿真演示，控制模式与原始轨迹样例不同，不作为模型评测成绩。

- 修改 `content/benchmarks/rlbench.json` 并新增 `content/assets/videos/rlbench-place-cups-episode0.mp4`：从固定版本第三方转换 Parquet 中读取 episode 0 的 485 帧 image 与 wrist_image，按数据集的 10 帧/秒并排、缩放、重新编码；保留原始三帧、来源与许可边界，明确转换集标记 train，不能推断原版测试划分或模型成绩。

- 修改 `content/benchmarks/aa-omniscience.json`：补充 v1.1 无工具事实问答任务、3,000 题及 300 条公开 test 数据，明确与 v1.0 的 6,000 题和 600 条公开 train 不可直接比较；保留并标注旧版样例，新增官方数据浏览器可核对的 v1.1 第 15 题。文件下载接口限流，未声称下载固定 CSV。
- v1.1 样例复用现有 `content/assets/licenses/lhtb-apache-2-0.txt` 许可原文，并在样例中注明发布方和版本，避免重复维护相同文本。
- 将 AA-Omniscience 默认数据入口切至 v1.1，旧版样例仍各自保留 v1.0 固定来源。

- 修改 `content/benchmarks/simple-embodied.json`：补充官方 simple-eval 桌面抓取固定版本数据包、下载说明和 dr-level-0 的 episode 0 原始单帧记录；核对并查看侧面相机首帧，注明评测目录与内部 train 标签的区别、未运行评测和媒体许可未明确的边界。

- 新增 `content/benchmarks/libero-pro2.json` 和 `content/assets/videos/libero-pro2-libero10-base-review-000.mp4`：收录 LIBERO-Pro2.0 的任务、扰动、训练/留出评测范围和官方训练演示；依据固定版本元数据与原始视频标明许可和非商业使用边界，不将视频编号等同 HDF5 episode 编号或评测成绩。修改 `content/benchmarks/libero-pro.json` 增加版本关联，便于区分原版和 2.0。

- 修改 `content/benchmarks/libero-pro.json` 并新增 `content/assets/videos/libero-pro-sensenova-swap-task0-init0.mp4`：从 SenseNova 固定版本评测归档按 case_id 取得一条 LIBERO-PRO 仿真视频和结果字段，注明第三方运行、评测集、初始状态、单次成功标志及不得用于相应测试案例训练的边界；保留官方配置数据许可与上游素材边界。

- 修改 `content/benchmarks/simple-embodied.json` 并新增 `content/assets/videos/simple-sensenova-bend-icl-l0e01.mp4`：从 SenseNova 固定版本评测归档提取 BendPick ICL L0/E01 的视频及索引记录，原片因浏览器不兼容转为 H.264；标注第三方单次结果、评测集及许可边界，保留 PSI 原始数据许可未明确的说明。

- 新增 `content/benchmarks/r2r-vlnce.json`，收录 R2R-CE 连续导航任务、官方划分及 SenseNova episode 7 的评测字段；按固定版本提取并观看前视视频，注明 rand100 为第三方划分、单次结果以及 Matterport3D 场景转载边界。修改 `content/benchmarks/r2r.json` 增加与连续环境衍生评测的关联，避免混淆原版节点导航。

- 修改 `content/benchmarks/behavior-1k.json`：补充第三方 Pi0.5 整理图书 public_test 实例 301 的任务目标、原始失败结果及固定版本录像入口；已下载录像核看视角，明确单次部分得分不代表官方榜单成绩，录像仅链接原发布位置。

- 修改 `content/benchmarks/embodiedbench.json`：依据论文补充四个环境的任务、动作及测试规模，加入官方搬书、抓放和导航失败案例及固定版本原图入口；已下载核看三张图，未推断未公开的模型、实例编号和划分。官网录像当前持续缓冲，未声称播放成功。
- 补登 EmbodiedBench 论文 HTML 证据地址，使新增任务和案例说明的来源通过内容生成校验。
- 根据独立事实审查修正抓放案例：图中智能体将粉色圆柱误识别为星形物体，具体写明物体误认，避免仅描述颜色造成歧义。

- 修改 `content/benchmarks/personamem-v2.json`：按论文补充模拟多会话历史、四选一与开放式回答、32k/128k 设置、训练/验证/评测规模及开放式裁判条件，帮助区分个性化任务和普通检索。
- 修改 `content/benchmarks/gift-eval.json`：补充历史序列与未来窗口的输入输出、97 种数据集/频率/预测长度配置，以及原论文的末尾测试与滚动窗口设置；保留 Parquet 中 train 标签与原始训练集不同的说明。

- 修改 `content/benchmarks/graspnet-1billion.json`：补充 scene_0017 的 RealSense 同帧 RGB-D 真实训练场景，说明帧号、划分、镜像来源和许可名称差异，不作为模型结果。新增 `content/assets/images/graspnet-scene0017-realsense-0016.png` 原始 RGB 图及 `content/assets/licenses/graspnet-scene-by-nc-sa-4.txt` 归属和非商业相同方式共享说明；深度图仅本地核查。
- 根据独立审查，将 GraspNet 场景样例的原始节选改为归档中的 RGB 成员路径；场景、相机和帧号由本站解析，已在说明中标明，避免伪装为原生 JSON。

- 修改 `content/benchmarks/suctionnet-1billion.json`：复用 GraspNet 原始 RGB 场景图，核对同帧 XML 将对象 8 标为电钻，并读取官方对象 8 的 2,979 个吸盘密封候选点；明确 train 划分、共享图像来源和候选点未投影到画面，保留非商业及相同方式共享许可说明。
- 补充 SuctionNet 共享场景的训练与三类测试划分，以及已读取的对象密封标签字段和文件路径格式，消除数据结构空缺。

- 修改 `content/benchmarks/officeqa-pro-v2.json`：核对官方数据卡和发布文章，补充真实财政文档输入、多文档推理与答案形式、文档及题量、数据字段、访问条件和评分容差；明确完整受控文件尚未取得，避免把来源证据误写为必需的答案格式。

- 修改 `content/benchmarks/swe-refactor-bench.json`：依据论文补充四类迁移、离线环境与预算，修正原先笼统的通过率描述，区分三阶段综合得分和完整通过条件。
- 修改 `content/benchmarks/toolret.json`：补充仅查询与查询加指令两种检索配置、三类工具文档及 Completeness@K 的逐题判定，明确工具标签用于评分。

- 修改 `content/benchmarks/critpt.json`：补充研究问题背景、两阶段答案生成与完整挑战/分步 checkpoint 区别，明确两种分步上下文设置。
- 修改 `content/benchmarks/terminal-bench-3.json`：补充任务产物类型、独立验证容器和官方联网规则，区分任务要求与执行环境。
- 修改 `content/benchmarks/legal-research-vals.json`：依据官方论文补充美国法律研究输入、工具与来源核验，并更正 All-Pass 条件包括引用来源验证。

- 新增 `content/benchmarks/ladder.json`：收录 LADDER 仿真长步骤操作、任务规模和评分，补充 GPT-Policy 在 SimplerEnv-Long 的单次成功记录及官方固定版本来源；新增 `content/assets/videos/ladder-all3-plate-gpt-policy-episode10.mp4`，使用 CC BY 4.0 并保留归属，已播放核看。单次记录不代表整体成绩，实机与仿真分开说明。
- 修改 `content/brands.json`、`content/benchmarks/ladder.json` 并新增 `content/assets/logos/ladder.png`：使用 LADDER 官网图标及原始来源，供评测列表和详情页识别。

- 修改 `content/benchmarks/ladder.json` 并新增 `content/assets/videos/ladder-all3-plate-gpt-policy-episode12.mp4`：补充同一 GPT-Policy 仿真任务的 episode 12 失败记录及官方录像，与成功样例区分；已核对原始 300 步和失败标记、播放画面，保留 CC BY 4.0 归属，不推断失败原因。

- 修改 `content/benchmarks/tax-agent-bench.json`：按当前官方方法区分 Accuracy 的全项通过规则与 Weighted Pass 部分分规则，纠正先前混用公式，并补充美国税务研究输入输出。
- 修改 `content/benchmarks/deepsearchqa.json`：明确单答案与集合答案、隐藏答案类型和按题 F1 的精确率/召回率含义，登记官方论文和数据卡。
- 修改 `content/benchmarks/facts-parametric.json`：补充闭卷事实问题、简短实体输出、证据与模型评委的评测边界，登记官方论文。

- 修改 `content/benchmarks/ladder.json` 并新增 `content/assets/videos/ladder-psp-widowx-episode100.mp4`：补充官方 WidowX 实机 episode 100 的任务、掉落重试日志与最终结果，标明 PSP-Agent、实机划分、固定版本和 CC BY 4.0；已播放核看，单次结果不代表总体成绩。

## 2026-11-05：补充 LIBERO-Pro2.0 留出评测配置

- 修改 `content/benchmarks/libero-pro2.json`：依据固定版本官方评测压缩包、任务清单与划分清单补充 Spatial 任务 0 的 S01 静态扰动案例，注明目标、偏移、test 划分、来源和许可边界。
- 原因：现有样例仅为训练视频，不能直观看到留出评测的实际任务配置。
- 影响：读者可区分训练演示和未运行的测试配置；未声称录像或模型成绩。

- 审核修正：S01 的 xy_yaw 配置未明确给出旋转角度，改为仅说明配置名称和已记录的位置偏移，避免断言实际旋转。

## 2026-11-05：补充 RoboCasa 微波炉任务演示

- 修改 `content/benchmarks/robocasa.json`，依据原版论文补充基础与组合任务、实验条件和数据字段；新增第三方转换集 episode 200 的真实索引、训练划分和来源。
- 新增 `content/assets/videos/robocasa-mg100-episode200.mp4`：根据第三方转换集索引从左侧相机视频分片截取并转码 12 秒，展示关闭微波炉门的合成演示。
- 原因和影响：让读者看到另一类厨房任务及对应数据，明确该记录属于训练演示而非模型评测成绩；转换许可与上游场景资产权利的边界保持标注。

- 审核修正：将转换索引来源明确为第三方，避免误写为 RoboCasa 官方索引。

## 2026-11-05：完善 SPEED-Bench 任务说明

- 修改 `content/benchmarks/speed-bench.json`：依据论文 v2、NVIDIA 数据卡与 AIPerf dev 文档细化任务输入、接受长度和吞吐指标、两类数据及其规模和访问条件。
- 原因：原说明未具体解释提示词、并发和基准用途，且将数据集整体标成需授权访问。
- 影响：读者能区分性能评测与答题准确率，了解公开记录、上游受限内容及不同集成版本的边界；已有真实样例保持不变。

## 2026-11-05：补充 R2R 未见场景验证路径

- 修改 `content/benchmarks/r2r.json`：基于官方验证文件增加 path_id 4332 的路径参数和中文任务说明，并补充输入输出、seen/unseen 划分、字段和原论文成功阈值。
- 原因：原条目只有已见场景样例，难以理解未见建筑验证的实际数据。
- 影响：可以对照两类验证记录；明确新案例是参考路径而非运行结果，场景图像许可未核实，未转载画面。

- 核验修正：逐条统计发现 val_seen 中一条路径有四条指令，其余 339 条为三条；页面按实际记录说明。

## 2026-11-05：完善 Finance Agent v2 任务和评分说明

- 修改 `content/benchmarks/finance-agent.json`：对照官方方法页和固定版本公开 CSV，补充题目输入、工具、两小时限制、公开字段和私人验证访问条件。
- 原因：原文仅称逐项评分，遗漏关键检查项失败即整题零分和检查项权重，容易误解 Partial Credit。
- 影响：读者可区分公开样例与私有验证/测试，并了解加权、关键项门槛及三次运行的统计方式；不宣称自行运行或评分。

## 2026-11-05：补充 LIBERO 完整训练演示视频

- 修改 `content/benchmarks/libero.json`，为 episode 0 补充视频及第三方转换来源，修正两张图片误标为官方分片的说明，记录训练划分和原始帧重编码。
- 新增 `content/assets/videos/libero-episode0-reconstructed.mp4`：将该轨迹连续 214 张场景相机观测按数据卡 10 Hz 合成。
- 原因和影响：从首尾图片扩展为完整操作过程，保留 LIBERO 数据及转换集许可说明；视频属于训练演示，不是评测成绩。

- 页面核验修正：任务索引标签改为“转换集任务索引”，避免误认第三方文件为官方原始文件。

- 审核修正：补充 LIBERO 上游 CC BY 4.0 许可正文链接，保留转换集 Apache 许可与视频合成标记。

## 2026-11-05：纠正 LiveBench 版本与任务说明

- 修改 `content/benchmarks/livebench.json`：将 2026-06-25 明确为 LiveBench 1.0 版本，修正三条旧样例各自的发布日期，补充 1.0 的具体输入输出。
- 根据官网 2.0 的 2026-10-25 方法页记录新版本任务类别和总分权重，并提醒两版不能混同。
- 原因和影响：官网已升级 2.0，避免旧题、旧榜单和新版任务及分数被当成同一评测；未下载 2.0 完整题集或重新评分。

## 2026-11-05：补充 TOTO 薄荷糖真机轨迹

- 修改 `content/benchmarks/toto.json`：从官方离线数据增加薄荷糖舀取轨迹的首、中、末关节状态、动作、奖励和终止字段，提供三张对应原图入口与核验记录。
- 原因和影响：补充与现有杏仁轨迹不同材料及零奖励的真实案例；明确未推断训练/测试子划分和模型成绩，未转载许可不明的图片。

## 2026-11-06：核对并去除具身样例重复展示

- 修改 `content/benchmarks/robochallenge.json`：删除与关联 Table30 V2 条目重复的两条盖章任务展示，保留总条目的 Table30 初版实机演示和指向 V2 的关联。
- 修改 `content/benchmarks/libero.json`：两份转换数据所展示的第 0 帧状态、动作与索引一致，移除较简略的单帧展示，保留含完整视频及首尾帧的样例；不推断两个数据集全部轨迹相同。
- 原因和影响：减少重复计数和重复浏览；不同轨迹、不同随机种子及成功/失败运行保留。

## 2026-11-06：合并 ManipulationNet 重复任务展示

- 修改 `content/benchmarks/manipulationnet.json`：核对论文 2.3.1 节后，移除重复的 Peg-in-Hole Assembly 概述样例，保留含四档间隙条件和图片的完整案例。
- 原因和影响：两条记录描述同一项官方任务，去重后仍可查看任务条件及原始来源，不影响其他不同任务。

## 2026-11-06：合并 Table30 V2 盖章任务展示

- 修改 `content/benchmarks/robochallenge-table30-v2.json`：对照技术报告和官网任务页面，移除简略的 Stamp on paper 说明，保留含动作和评分步骤的盖章案例及两处来源。
- 原因和影响：避免同一盖章任务重复展示；保留其他不同任务及按按钮实机演示。

## 2026-11-06：合并具身任务概述与具体记录

- 修改 `content/benchmarks/aa-robotics.json`：将重复的红色按钮任务通过条件并入该任务的公开评测结果，保留实机视频入口。
- 修改 `content/benchmarks/roboquest.json`：将 Puzzle Box 的插销与提交条件并入开发场景演示，保留不同的 Tool-Call 训练记录，并明确演示与评测配置的区别。
- 原因和影响：减少同任务概述和具体案例的重复展示，保留任务条件、数据来源及训练/评测边界。

## 2026-11-06：合并 Embodied Playground P5 任务说明

- 修改 `content/benchmarks/embodied-playground.json`：将重复的 P5 挂杯任务概述合并进官网脚本复现记录，保留动作考点、复现结果和非模型成绩边界。
- 原因和影响：减少同一目标的重复展示，保留论文及复现素材来源；不同任务的汉诺塔案例保留。

## 2026-11-06：合并 EmbodiedLab 弹簧刚度任务

- 修改 `content/benchmarks/embodiedlab.json`：对照论文表 6 与官方任务卡，将重复的 Hooke’s law 概述合并至任务卡，保留至少四种载荷的验收要求及模板边界。
- 原因和影响：减少同一实验的重复展示，同时保留论文和任务卡来源，不把模板当作实际测量结果。

- 校验修正：研究记录复用已登记的论文来源地址，满足证据链接约束。

- 审核修正：恢复两张论文图片的原始 HTML 图像地址，避免错误跳转至摘要页。

## 2026-11-06：补充 Meta-World ML10 留出任务本地复现

- 修改 `content/benchmarks/meta-world.json`：区分 MT50 训练演示与 ML10 测试任务，登记固定官方代码、专家策略、环境版本、随机种子及单次结果。
- 新增 `content/assets/videos/metaworld-ml10-test-lever-seed42.mp4`、`content/assets/files/metaworld-ml10-test-lever-seed42-steps.json`、`content/assets/files/metaworld-ml10-test-lever-seed42-replay.txt` 和 `content/assets/licenses/metaworld-source-mit.txt`：提供顶视录像、91 步策略输出及奖励、复现脚本和官方许可。
- 原因和影响：补足此前只有训练演示的缺口；这是本站单次脚本专家复现，非模型榜单结果。标明动作会被环境裁剪，视频帧率为展示设置。

- 校验调整：按现有下载资源格式提供 Python 脚本文本文件。

- 页面核验修正：将训练演示的图像说明限定于 MT50，避免与新增 ML10 测试复现混淆。

## 2026-11-06：补充 CALVIN 第三方验证数据帧

- 修改 `content/benchmarks/calvin.json`：加入第三方 validation 数据的真实单帧状态与动作，登记查看接口、固定分片和核验哈希。
- 原因和影响：此前只有验证序列而无验证数据帧；新案例明确无任务指令或结果，不声称与已有序列对应或为官方原始测试成绩。图片已查看但许可未明，保留原数据查看入口。

- 审核修正：将本站计算的静态图像尺寸移至解释文字，避免误标为原始数据字段。

## 2026-11-06：对照 R2R-CE 官方验证数据与现有录像

- 修改 `content/benchmarks/r2r-vlnce.json`：下载官方 v1-3 数据，向已有 episode 7 案例补充 val_unseen 参考字段与来源，记录与第三方运行的指令、场景、起点匹配和初始朝向差异。
- 纠正数据字段说明：官方 test 不提供目标或参考路径。
- 原因和影响：补足可核验的官方验证数据，复用现有第三方录像而不重复建立样例；明确两个配置不同，未将录像冒称官方 v1-3 运行。

- 审核修正：将官方验证记录与第三方运行的对照移至说明和核验记录，原始数据区域只保留第三方运行字段，避免混淆来源。

- 复审修正：在明确标注的官方验证说明中保留目标坐标、半径和测地距离，避免来源拆分时丢失验证数据。

## 2026-12-11 · 综合核验研究分支启动

新增 docs/research/campaign/verification-campaign-report.md，登记分支基线、八张卡与四个并行工作组，供后续实验逐批核对。只修改研究文档。
- A 组新增 group-a/run.py、cases.json、evidence.json。读取八份固定证据，使用内存副本执行数量、配置、行号与冲突记录变异及恢复，26 条记录通过预期与六字段检查。

- 新增 docs/research/campaign/inventory.py 和 catalog-routing.json，按固定来源、文本特征及公开许可给 597 张已发布卡片生成非互斥候选清单。145 张需人工分流。此清单仅供研究排序，不改变发布状态。

- 新增 docs/research/campaign/manual_boundaries.py 和 manual-boundaries.json。对生产人工记录校验器执行 11 次独立检查，记录格式完整但错误宣称统一次数为 2 时的漏检，限定格式检查可支持的结论。

- 新增 docs/research/campaign/group-b 的 run.py、cases.json、evidence.json、README.md，以及 group-d 的 experiment.py、cases.json、evidence.json、report.md。前者记录 HumanEval、3DSRBench、API Perf 共 56 项实验，后者记录 AA-Image-T2I 的 20 项核验及不可独立复算的边界。仅影响研究资料。

- 新增 docs/research/campaign/group-c 下的 facts.py、fact-evidence.json、cases.json、publication.mjs、publication.json、allowlist.mjs、permissions.json 和 compile_probe.py，记录两卡证据、合成污染与权限实验。新增 version_and_consumer.py、summarize.py、覆盖矩阵、回归案例、成本报告及架构决定，并补全 verification-campaign-report.md。八卡的发现和五个漏检均留在研究目录；不改变站点和正式数据。

- 新增 group-c/compile-result.json、check_official_entries.py 和 official-entries.json，补入生成器、案例、矩阵及总报告。用真实客户端源码注入再编译复现第六项漏检，恢复后两个标记均消失；确认三张仅官方入口卡在生成的 HTML、详情和样例目录符合基线。

- summarize.py 将 group-c/permissions.json 里的受限样例准入实验纳入统一案例和注入分母，同步更新回归 JSON 与总报告。共 136 项记录，50 次注入检出 44 次。

- .gitignore 新增 docs/，停止跟踪 main 既有 371 份文档及本分支新增的 33 份研究文件，工作树保留本地副本。将命令和固定回归必读的 JSON Schema 及三份测试记录放入 scripts/verification，调整 verify_gsm8k.py、validate_verification_records.py 和 test_verify_gsm8k.py 的读取路径。离线候选复审仍从本地 docs 读取研究材料。

## 2026-12-12 · 国内子域名部署选型调研

- 本次仅追加 UPDATE_LOG.md，记录 wplus.top 多项目托管选型。未修改源码、工作流、DNS、备案或服务器，保留已有未提交内容。
- 核对远端 main 3d09672、Pages 工作流、vite.config.ts、scripts/catalog-inclusion.ts 与 scripts/postbuild.ts。沿用 Node 22 与完整 Git 历史构建可保留首次收录日期。独立子域名需单独设置 BASE_PATH=/ 和 SITE_URL，以免沿用 Pages 的资源路径与站点地图地址。
- Chrome 拦截请求读取当前开发分支已有 dist（614 条，main 为 597 条），文本按 gzip 估算，首页约 11.15 MB，GSM8K 和 3DSRBench 详情约 0.50、0.63 MB。三张大 Logo 在 main 中也存在，建议优先缩图与延迟加载。未做线上压测，带宽估算仅供选型。
- 推荐 2 核 4 GB，优先考虑持续上行和月流量，GitHub Actions 构建后发布静态产物。大陆服务器上线前需核实腾讯云接入备案与页面备案标识。

## 2026-12-12 · 腾讯云秒杀套餐复核

- 仅追加 UPDATE_LOG.md。为核对国内部署成本，查看 https://cloud.tencent.com/act/pro/ms2026 动态活动页与官方价格表。上海 2 核 4 GB 5 Mbps 首年活动价 88 元，三年 438 元，对应常规套餐月流量 500 GB。广州 4 核 8 GB 12 Mbps 一年 298 元，对应月流量 2000 GB。
- 优先建议低成本试运行一年，先优化首页。活动资格、实际流量包及续费价以登录后订单为准。未下单，未改动代码或部署环境。

## 2026-12-12 · 自托管自动部署与换机方案调研

- 仅追加 UPDATE_LOG.md，保留原有未提交记录。核对远端 main 7eed97e（614 条）、现有 Pages 工作流及 Dokploy、Coolify、CapRover 的部署与恢复文档，评估能否省去自建脚本。
- 现有 dist 在内存中打包 ZIP 为 130,657,445 字节，未重新构建。建议先验证 Dokploy 静态部署 API、实际上传限制与换机导入，保留 GitHub Actions 完整历史构建。项目导出不含业务数据、共享 Git 提供方等资源，需单独恢复。
- 未安装软件、上传产物、修改工作流或访问服务器，未实测部署及迁移耗时。

## 2026-12-12 · 构建时自动优化品牌标识

- package.json、package-lock.json 引入开发依赖 Sharp。scripts/optimize-logos.ts 按普通 128px、宽图 256px 等比缩小，WebP 质量 90，不放大小图。保留 SVG、动画、腾讯编辑性字标以及尺寸达标且更小的原文件。文件名带输出内容 SHA-256 前 16 位，超预算位图给出警告。
- scripts/content-pipeline.ts 仅对发布品牌去重处理，更新生成的 brands.json 并统计字节数。原始素材、外部链接和测试样例保持不变。scripts/verify-public-output.ts 从原始品牌重新计算清单与产物并逐字节比对，继续拒绝残留文件和损坏附件。
- tests/concrete-task-evidence.test.ts、tests/healthcare-publisher-marks.test.ts 核对版本化地址，腾讯和 LlamaIndex 继续校验官方文件哈希。597 条数据下，268 个本地标识从 12,776,468 降到 1,310,844 字节。

## 2026-12-12 · 目录按视口加载品牌标识

- src/views/ExploreView.vue 和 src/components/BenchmarkCard.vue 首批展示普通列表或第一组的前 12 张卡片标识。src/lib/nearby.ts 共享一个 IntersectionObserver，距视口 800px 时触发一次，离开组件时清理，不支持该接口时直接显示。
- src/components/PublisherMarks.vue 延迟挂载远处图片，保留标识占位、名称回退和详情页直接加载。单用原生懒加载时 Vue 接管后仍会下载远处图片。关闭 JavaScript 时目录只显示首批图片，详情页仍有完整标识。

## 2026-12-12 · 标识优化回归测试

- tests/optimize-logos.test.ts 覆盖等比缩放、透明度、稳定哈希、小图不放大、矢量保留和损坏输入。tests/content.test.ts 检查源图不变、原图不重复发布和产物损坏拦截。
- tests/browser/layout.test.ts 限制首批本地标识请求量，验证滚动到远处后可加载并解码。597 条基线生产构建、319 项单测（并发 2）、10 项浏览器测试通过。

## 2026-12-12 · 部署平台 Docker 依赖复核

- 仅追加 UPDATE_LOG.md。针对减少容器维护的需求，核对 Dokploy 与 Coolify 官方安装和静态构建文档。两者均依赖 Docker，可免写 Dockerfile。若保留可视化管理，优先试用 Dokploy 的静态发布与项目迁移。若完全不用 Docker，可用 GitHub Actions 发布到原生 Caddy。
- 本次仅选型，未安装平台，未更改服务器、源码或工作流。

## 2026-12-12 · 合并 #158、清理分支并同步主工作区

- #158 基于已合入 #157 的 7eed97e，GitHub PR CI 成功且无冲突，按仓库惯例压缩合并为 0ace991。线上首页已返回带哈希的 SVG 和 WebP 标识地址。
- 逐一核对两组 Git 文件树完全一致（16023c1 对 7eed97e、71c1c23 对 0ace991）后，移除本次独立工作树及本地 codex/aihot-17-benchmarks、codex/optimize-logo-delivery。远端源分支均已自动移除，本地和远端只剩 main。
- 本地主目录快进至 0ace991，保留原有 45 行未提交日志，补装锁定的 Sharp 依赖并重新生成 614 条公开记录、294 个本地标识。操作记录仅追加在本地 UPDATE_LOG.md，未额外修改跟踪的代码或依赖文件。

## 2026-12-12 · 固定服务器长期使用选型复核

- 仅追加 UPDATE_LOG.md，保留已有记录。对照 Reddit r/selfhosted、r/coolify 和 V2EX 用户经历，核实 GitHub 仓库关注度、自动部署及 Docker 清理文档。
- 将换机便利降为次要因素。针对单机多站点、减少手动 Docker 操作的需求，建议优先试用 Coolify。社区个案不能证明资源占用或稳定性差异。未安装平台或修改业务、服务器、工作流。

## 2026-12-12 · 全库卡片标签与简介核查

- 以 0ace991 为基线检查 614 张卡。content/benchmarks/ 下共调整 144 个 JSON，完整逐文件清单、原因和标签见 [审计表](artifacts/2026-12-12-card-metadata.md)。65 张补空标签，40 张细化单标签。57 张原简介与副标题相同，分别改写 53 张简介和 4 张副标题。另细化 7 张表达相近的简介。各项有重叠。
- 依据原有任务说明、交付物与评分描述编辑，标签也参与检索。逐条比较新旧数据，仅 tags、subtitle、officialDefinition.summary 变动，未调整来源、任务、样例、规模或评分。没有重新核验上游资料。
- content/reviews/ 下 julius-deepfinance、legal-research-vals-v2、odysseys-2、vals-index-v2-3 四份 JSON 对照原核验记录后只更新内容指纹，原定义和核验结论不变。

## 2026-12-12 · 防止目录卡片缺标签或隐藏简介

- src/content/schema.ts 要求正式条目至少有一个非空标签，忽略首尾空白和大小写检查重复，拒绝只差空白或常见句末标点的副标题和简介。草稿仍可不完整。src/components/BenchmarkCard.vue 直接展示独立简介，不再靠隐藏重复内容留空。
- tests/content.test.ts 增加发布字段反例。tests/browser/layout.test.ts 遍历四个目录，将实际卡片标签和简介与全部 614 条数据比对。保留列表模式原有布局。
- 内容校验、类型检查与生产构建通过，生成 623 个静态页面及 404。首次并行运行出现内存不足与复制错误，独立以并发 2 重跑 320 项单测全通过，11 项浏览器测试通过。桌面核对 4DCodeBench 和 SWE-sweep 均展示独立简介与三个标签。

## 2026-12-12 · 合并 #159 并验证 GitHub Pages

- #159 的 PR CI 成功，e9b7f18 无冲突压缩合入 main，提交 65898e7。比对文件树一致后移除独立工作树和本地 codex/card-metadata，远端源分支已自动移除。原预览截图保留在本地 .scratch/pr159-cards.png。
- 主工作区快进至同一提交，保留原有 61 行未提交更新说明和既有 stash，重新生成 614 条记录。仅在本地 UPDATE_LOG.md 追加操作记录。
- 首次 HTTP 请求超时。随后 Chrome 访问线上四目录及 4DCodeBench、SWE-sweep 详情页均返回 200。四目录分别 451、91、25、47 张，614 个不同 ID 的标签和简介与本地逐项一致。验证只请求站内资源，未检测第三方标识及国内各地线路。

## 2026-12-12 · Coolify 系统及面板选型

- 仅追加 UPDATE_LOG.md。按官方安装和防火墙文档复核腾讯云现有 Ubuntu Server 24.04 LTS、Docker 29 镜像。建议先检查 Docker 安装来源、已有服务与端口占用，再决定是否沿用。如新装，建议纯净 Ubuntu Server 24.04 LTS 64 位，由 Coolify 自动安装依赖。
- 浏览器管理使用 Coolify 自带面板，避免额外面板争用端口。未登录服务器、重装系统、修改防火墙或部署应用。

## 2026-12-13 · 上海服务器 Coolify 安装前连接检查

- 仅追加 UPDATE_LOG.md，保留原有内容。本机 SSH 公私钥指纹匹配，上海实例 SSH 可达，ubuntu 未接受现有公钥。首次连接的主机公钥单独保存在本机临时目录 wplus-shanghai-coolify-knownhosts，等待通过腾讯云控制台核对，未修改全局 SSH 配置。
- 已核实官方安装文档的预建管理员选项。尚未登录或安装，未更改防火墙、DNS 或部署项目。

## 2026-12-13 · 上海实例安装 Coolify 4.7.10

- 经用户确认主机指纹后连接上海实例。沿用 Ubuntu 24.04.4、Docker 29.6.1、Compose 5.3.1，未重装。官方安装器在 /data/coolify 创建面板、数据库、缓存、代理和监控，配置 Docker 日志轮转与地址池、生成本机管理 SSH 密钥。安装脚本及日志保留在 /root/wplus-coolify-install.sh、/root/wplus-install.log 与 /data/coolify/source 下。
- 预建管理员并确认关闭注册。/data/coolify/source/docker-compose.custom.yml 将 8000、6001、6002 限制在回环地址，移除 .env 中初始化密码和临时明文密码文件。代理默认映射 80、443、8080，未更改腾讯云防火墙或 DNS。未操作北京实例。
- 本机用户目录 .ssh/wplus-coolify 中 hosts 保存已核验主机公钥，admin.xml 和 env.dpapi 分别加密保存初始凭据及环境配置。仓库仅追加 UPDATE_LOG.md。未接入 GitHub、项目或域名。
- 服务端健康检查 OK，登录页 HTTP 200，管理员密码哈希匹配，项目数 0。本地启动脚本与后台 SSH 端口转发被自动审批策略拒绝，未验证本地浏览器登录。

## 2026-12-13 · 复核面板中文支持及后台联网任务

- 仅追加 UPDATE_LOG.md。只读检查上海 Coolify 的语言文件、个人外观页和任务调度，确认简体中文仅有 46 个翻译键，未见完整面板语言切换。项目数为 0，版本检查每小时执行，自动更新已开启。
- 未修改面板、服务器、网络或更新策略。

## 2026-12-13 · Benchmark 面板建项前核对

- 对照 main 65898e7 的 Pages 工作流及 Coolify 面板，确认 localhost Ready、当前无项目。仅在未提交的新建表单预填 Benchmark，便于用户确认操作；未创建项目、触发部署或更改域名。
- 仓库仅追加 UPDATE_LOG.md。保留完整 Git 历史和独立站点构建参数，避免收录日期或资源路径异常。

## 2026-12-13 · 用户手动部署操作说明

- 仅追加 UPDATE_LOG.md。按用户自行操作的要求核对 Coolify 公开仓库和 Nixpacks 手册，说明首次手动部署选择 Static site、/dist、80 以及完整 Git 历史检查，区分首次部署和后续自动触发。未继续操作面板或修改业务配置。

## 2026-12-13 · 按需加载全文搜索数据

- src/lib/catalogDelivery.ts 将任务、输入、输出与数据说明移至详情文件，另生成全文搜索文本。scripts/content-pipeline.ts 和 scripts/verify-public-output.ts 生成并核对仅含公开条目的 search-text.json，Vite 发布时加内容哈希。
- src/lib/search.ts、src/views/ExploreView.vue 先用卡片字段搜索，首次输入或带搜索词打开页面时请求补充数据，加载后重算匹配。失败或 15 秒超时保留基础搜索和重试入口。保留四目录的卡片摘要以支持跨目录导航。
- tests/content.test.ts、tests/browser/layout.test.ts 覆盖字段拆分、详情还原、请求失败、重试和复用。两种路径均通过构建，614 条详情、623 个静态页面和 404 校验通过。Pages 子路径深链搜索命中 SWE-sweep 并成功进入详情。

## 2026-12-13 · 延迟外部标识请求

- src/components/BenchmarkCard.vue、src/lib/nearby.ts 将外链标识卡片与本地标识分开观察，首批保持直接加载，其他外链在视口停留 250 毫秒才请求，离开取消等待。本地继续提前 800px 加载。content/brands.json 和 src/content/schema.ts 改用 4DCodeBench 官网同款 180px 图标，实测由 142112 降到 26909 字节。未复制第三方原图。
- 本地 Chrome 预览按请求内容估算 gzip 体积，1440 和 390 宽度首页约 404 KB 和 402 KB，首屏无外链请求。快速滚动模拟未触发外链，停留后发出请求。慢速浏览仍依赖外站。并行单测出现失败，独立临时目录串行复测 320 项通过，浏览器测试 12 项通过。

## 2026-12-13 · 收窄 #160 到首页性能优化

- 按用户要求移除本分支新增的 .github/workflows/standalone.yml、deploy/Dockerfile、deploy/Dockerfile.dockerignore、deploy/default.conf 和 deploy/README.md。取消独立站打包与部署准备，保留原有 GitHub Pages 工作流。
- 对照 94c46ec 核对，除本条记录外文件完全一致，搜索和标识加载优化不变。

## 2026-12-13 · 核对最终发布包的全文搜索数据

- scripts/verify-public-output.ts 在构建验收时要求 assets 中存在唯一带版本的 search-text JSON，逐字节比对已通过内容核验的生成文件，并检查客户端脚本引用的路径包含当前部署前缀，避免漏发、错误版本或损坏的文件进入发布包。
- tests/content.test.ts 更新模拟构建包，增加缺失、内容损坏、引用旧文件与重复版本四类反例及正常对照。专项测试和 Pages 子路径既有产物核验通过，未修改搜索交互或部署方式。

## 2026-12-13 · 合并 #160、同步主分支和线上测速

- e02217f 修复搜索包核验后，321 项单测、12 项浏览器测试、生产构建及 GitHub CI 通过。压缩合并为 a2f9918，核对源分支与合并提交文件树一致后移除本地 codex/catalog-speed 和独立工作树，远端已自动删除。main 快进同步并重新生成 614 条目录数据。保留原有未提交日志与 stash。
- GitHub Pages 上线后，Chrome 桌面 1440×900 三次独立缓存首页传输 414401、414339、414298 字节，首次绘制 3.988、3.300、2.432 秒，load 4.782、5.652、3.635 秒。缓存重访 29 个请求均命中，传输 0 字节。390×844 手机视口单次 411464 字节，首次绘制 2.228 秒。
- 首页未预先请求全文文件，检索“固定版本仓库及通用任务指令”后搜索文件返回 200（110328 字节），命中 SWE-sweep。仅测当前网络，不代表真实移动网络。该操作记录仅追加在本地 UPDATE_LOG.md。

## 2026-12-13 · 公安联网备案填表核对

- 仅追加 UPDATE_LOG.md。按腾讯云和阿里云指南核对接入商、域名服务商与日期字段。核实 AboutView.vue、ExploreView.vue 存在浏览器本地搜索，提示按属地要求确认交互服务分类。未取得注册商查询结果，需以域名证书核对。未填写或提交政务表单，未修改网站和服务器。

## 2026-12-23 · 新增 5 项评测与 2 个发布方标识

- 新增评测卡片（order 30140–30180）：`modal-bench`（llm / coding）、`aa-inboxbench`（llm / agents）、`frontiercutbench`（media / video-3d-gen）、`hiddenbench`（llm / agents）、`pipecat-stt-benchmark`（specialized / speech-asr），均附对应的 `content/reviews/<id>.json` 核验记录。
- 新增品牌与纯矢量 SVG 标识：`content/assets/logos/modal.svg`、`content/assets/logos/pipecat.svg`，登记至 `content/brands.json`（`modal` 设为 `wide: true`）；其余复用现有 `artificial-analysis`、`einsia-lab`、`cmu`。
- 展示与案例：`modal-bench`、`hiddenbench`、`pipecat-stt-benchmark` 均补全 `sampleSet` 及结构化 `walkthrough` 导读（含 `summary`、`input`、`output`、`checks`、精确连续原文 `excerpts` 与 `note`）；`aa-inboxbench` 保持 `private` 不重建私有内容；`frontiercutbench` 标注 `gated` 并附论文图 7/图 8 核验说明。
- 说明：`npm run validate` 已通过（686 条公开评测、1212 个样例、22 份报告）；正在/完成 `npm test` 与 `npm run build` 验收。
- 预览精修：缩短 `modal-bench` 的 `officialDefinition.summary` 避免桌面端单字孤行折行；将 `pipecat-stt-benchmark` 案例说明中的「上方官方 Hugging Face Viewer 链接」改为准确的「下方「原始来源」（官方 Hugging Face Viewer）」并同步更新两份 `content/reviews/*.json` 哈希。
- 新增通用声明式图解架构（避免每条评测手写独立 Vue 组件）：在 `src/content/schema.ts` 增加 `diagramSchema`（支持 `weights` / `clues` / `timeline` 三种积木，同时挂在 `entryStructure` 与 `sampleSchema`）；新增 `src/components/SampleDiagram.vue` 复用全站主题变量与深浅色规范；在 `src/components/SampleViewer.vue`（`SampleWalkthrough` 插槽及无导读 fallback 区域）与 `src/views/DetailView.vue`（无本地 `sampleSet` 的评测详情页）接入。
- 为本次新增的 5 条评测全部配置 `diagram` 数据：`modal-bench`（`weights`：前置必过 gate + 6 项加权条）、`aa-inboxbench`（`timeline`：10 分钟模拟时钟与 `pass^3`）、`frontiercutbench`（`weights`：三层等权九类宏平均）、`hiddenbench`（`clues`：4 条私有线索排除干扰项汇总至 `West City`）、`pipecat-stt-benchmark`（`timeline`：推流 → `speech_end` → `TTFS` → `Semantic WER`），同步更新 `content/reviews/*.json` 哈希。
- 首屏入口与体验精修：在 `src/components/BenchmarkDetailHeader.vue` 新增轻量的「获取数据集 / 申请数据集 / 数据未公开」与「GitHub 仓库」（自动过滤 `raw.githubusercontent.com`）快捷入口，兼顾工程师直达与普通读者阅读节奏；在 `src/components/DetailNavigation.vue` 增加 `padding-inline: 2px` 与 `overflow-x: auto` 修复约 938px 宽度吸顶导航左侧微裁；在 `src/components/SampleDiagram.vue` 为 `timeline` 步骤间补上 `→` 方向箭头（窄屏自动旋转为向下箭头）。
- `pipecat-stt-benchmark` 样板打磨：下载并校验 CC-BY-4.0 官方原始录音 `content/assets/audio/pipecat-stt-row6.wav`（235,256 B，SHA-256 `a9477670c444307b458fbbe85857268a6c8cbcc3105376e1c14b8a2a3211509b`），改为站内直接可播的 `type: "audio"` 案例；补入可浏览 GitHub 仓库地址、`Claude Sonnet 5.5` 评委、`Perfect`、`stop_secs` 及 2026-11 `us-west-2` 代表性量级；同时精简 `pipecat-stt-benchmark`、`modal-bench`、`hiddenbench` 中 `diagram` 与 `walkthrough` 的重复备注，并为 `hiddenbench` 补入可浏览 GitHub 仓库链接。同步更新 `content/reviews/*.json`。
- 强化未公开状态视觉识别（复用 `tokens.css` 既有 `--evidence-bg` / `--evidence-border` / `--evidence-text` / `--status-warn` 琥珀警示变量，自动适配深浅色）：在 `src/components/BenchmarkDetailHeader.vue` 将「数据未公开」标签升级为带圆点的琥珀警示样式；在 `src/components/SampleViewer.vue` 与 `src/styles/sample-viewer.css` 为 `sampleAccess.status === "private"` 的说明框新增「样例未公开」琥珀标签与左侧警示色条。

## 2026-12-25 · 为后两批 16 张新卡补齐通用 diagram 图解

- 全部复用既有 `diagramSchema` 与 `src/components/SampleDiagram.vue`（未改组件源码），按各卡已核验事实补齐 `item.diagram` 并同步更新对应 `content/reviews/<id>.json` 的 `contentSha256`（保留原审读结论与观察记录）：
  - `weights`（4 张）：`factory-enterprise-intelligence-index`（61 题 5 上游占比）、`harness-leaderboard`（双基准 50/50 宏平均）、`epoch-automation-reports`（Graphic design 单题 rubric 60/20/20）、`robocoliseum-season-2`（50 配置数量比例 + 等权 25% 说明）。
  - `clues`（2 张）：`mmar`（mix-music-speech 四选一示例）、`agentforgetbench`（mg-stress-001 记忆更新与保留示例）。
  - `timeline`（10 张）：`open-asr-leaderboard`、`higgsfield-arena-code-to-video-llm`、`aa-capability-indexes`、`repcount-a`、`league-of-robot-runners-2024`、`displib`、`ztts2-eval`、`higgs-multilingual-eval`、`mmau-pro`、`remote-labor-index`。
- 补齐 5 张新卡的官方标识：新增 `zyphra.svg`、`displib.png`（`wide: true`）、`league-of-robot-runners.png`、`mmar.png`、`svip-lab.png` 至 `content/assets/logos/` 并登记到 `content/brands.json`，绑定至 `ztts2-eval`、`displib`、`league-of-robot-runners-2024`、`mmar`、`repcount-a` 并同步 `content/reviews/*.json` 哈希。`agentforgetbench` 因仓库无项目 Logo 且论文声明系作者个人行为不代表 Meta，按规范保留纯文字不借用 Meta 标识。
- 单卡排版预览实验（仅对 `factory-enterprise-intelligence-index` 生效，未影响其余 701 张卡）：在 `src/views/DetailView.vue` 将「核心事实条（数据开放 / 任务来源 / 核心指标 / 评测方式 / 核验状态）」和 `构成与机制` 图解提前至 `站内案例` 之前；精简 `officialDefinition.overview` 为一句通俗说明；同步 `content/reviews/factory-enterprise-intelligence-index.json`。
- 两项通用 bug 修复：`src/content/schema.ts` 与 `src/components/SampleDiagram.vue` 为 `weights` 增加可选 `gateLabel`（不再把运行口径硬编码成「前置必过」）；`src/components/SampleViewer.vue` 在 `kind === "suite"` 且无 `walkthrough` 时不再把整套指数的 `taskContract` 塞进单道成员例题的「模型拿到什么 / 需要交付什么」框。
- 全面上线三层分层架构（顶层定制 `custom/` + 中层精品通用积木 `diagrams/` + 底层干净默认模板）：
  - 新建 `src/components/benchmarks/diagrams/`：`SampleDiagram.vue`（分发器）、`WeightsDiagram.vue`（含顶层堆叠总览条、主题同色系阶梯透明度、可点击 `benchmarkId` 成员链接与自定义 `gateLabel`）、`TimelineDiagram.vue`（贯穿圆点的连续水平/竖向轨道线，区分输入/门槛/输出节点）、`CluesDiagram.vue`（带分隔线与配色徽标的汇总推理卡），并删除旧 `src/components/SampleDiagram.vue`。
  - 新建 `src/components/benchmarks/custom/README.md` 约定后续高热度个性化 Vue 放置规范（既有 11 个 `*Pilot.vue` 暂保持原路径以控制本分支 diff）。
  - `src/content/schema.ts` 为 `weights.items` 增加可选 `benchmarkId`，并将上限放宽至 16 项以兼容全部 `composition` 指数。
  - `src/views/DetailView.vue` 将核心事实条（置于吸顶标签栏上方，私有评测自动琥珀高亮）推广至全站 702 张卡；将 `item.diagram` 与 13 张既有 `composition` 指数卡自动派生的可跳转 `weights` 权重图统一前置至 `站内案例` 之前（`构成与机制`）。
  - 按「宁缺毋滥」原则清理 5 张不适配通用框图的新卡（`mmar`、`ztts2-eval`、`higgs-multilingual-eval`、`repcount-a`、`mmau-pro`）；为 `factory-enterprise-intelligence-index`、`harness-leaderboard` 补齐 `benchmarkId` 成员直达链接；修正 `harness-leaderboard`（`评测协议`）、`frontiercutbench`（`零分门槛`）、`robocoliseum-season-2`（`比较口径`）、`epoch-automation-reports`（`评分方式`）的 `gateLabel`。同步更新 10 份 `content/reviews/*.json` 哈希。
- 细节打磨：`src/views/DetailView.vue` 将核心事实条 `shortMetric` 截断阈值由 20 放宽至 32 字（避免 `Factory EII` 截断为 `Factory cr…`）；`src/components/DetailNavigation.vue` 将隐藏「展开」文字的窄屏断点由 `365px` 调整为 `430px`，避免 `390px` 手机上 4 个标签挤压裁切按钮。
- 统一全站案例卡片渲染口径：移除 `src/components/SampleViewer.vue` 中将整套评测 `taskContract` 兜底塞进无 `walkthrough` 单题卡片的 `fallbackContract` 逻辑及对应死样式（`src/styles/sample-viewer.css`）；此后只有自带单题 `walkthrough` 的卡片才显示「模型拿到什么 / 需要交付什么 / 怎样才算完成」，其余 500+ 张普通案例统一走干净的「说明 → 原题/任务（长文可展开）→ 参考结果 → 原始数据/许可」结构。
