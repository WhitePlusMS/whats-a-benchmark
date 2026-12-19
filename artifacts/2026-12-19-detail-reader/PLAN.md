# 评测详情页 1:1 复原与前端重构方案

2026-12-19 · 待开发　[开发规范](SPEC.md) · [桌面基准](desktop.png) · [手机基准](mobile.png) · [全部展开](expanded.png)

**建议直接替换现有详情页和通用案例查看器，保留站点已有的内容、路由和取数能力。** 一张卡仍然只有一个地址。一套模板负责所有评测。读者先看案例，再读评分，最后按需核对数据与出处。没有新版开关、旧版入口或两套样式。

本次交付锁定页面目标、迁移次序和验收方法。以下文件变更均为开发计划，复原完成以前不能标记为已上线。

## 一、先看哪些东西会消失

| 现在 | 最终页面 | 实施动作 |
|---|---|---|
| 名称、机构、能力概括和简介各自独立 | 完全保留原有竖排 | 只动简介以下，保留标题区原有字体、字号、行距、强调和机构标识 |
| 头部两个跳转按钮、常驻资料栏和推荐对比 | 一行发布信息、版本与核验、加入对比、复制摘要 | 移除重复跳转，提取已有字段，推荐对比下移 |
| 六至八个导航项，多个并列大标题 | 案例、评分解读、数据与来源 | 删旧导航和对应的多段观测器，一次只高亮一段 |
| 案例总标题、切换工具栏、题目、答题与公布答案 | 一个带完整题名的阅读区 | 合并切题入口，直接展示已有结果与解读。原始记录在本例下方展开 |
| 「测什么」「具体任务」各占一节 | 案例末尾一行「任务要求」 | 把任务、输入、输出、条件、出处移入同一展开区 |
| 评分与比较条件、限制、推荐和同类评测分散 | 一个评分面板及其底栏 | 指标和关键限制默认可读，其他限制及同类评测按需展开 |
| 单独列出指数组成与版本关系 | 评分下按数据出现一至两行 | 表格、权重、指向、版本影响和证据全部保留 |
| 数据与许可、资源卡、资料列表占多个大区 | 概况、最多四个直达链接、三行资料 | 保留原始引用全集，独有资源补进参考资料。许可边界和出处内容能追到原文 |

不重画目录、对比、入门指南、站点顶栏或页脚。入门指南中嵌入的案例与详情页一起切换阅读形式。差异限定在嵌入位置、评分链接和是否写入地址。对比页保留现有简版样例。

## 二、从哪一版开始

两套基准各有用途。以下数字取自本地 Git 对象和原型快照，均按非草稿卡、实际 `sampleSet.samples` 和指数默认取用规则复算。

| 基准 | 卡片 | 自有案例 | 无站内案例 | 展示单例 | 展示多例 | 指数 | 出处 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 定稿快照与工作分支 `d7aa78a` | 670 | 1,196 | 105 | 266 | 299 | 11 | 5,607 |
| 本地 `origin/main` 的 `4a74011` | 681 | 1,209 | 105 | 275 | 301 | 12 | 5,681 |

- **还原外观**用最终 `reading.html` 和[规范第 9 节](SPEC.md)的三张图。内容、图标、字体、主题、视口和交互状态保持相同。禁止使用旧版 `combined.html` 作为最终截图。
- **验证覆盖**以开工时同步的主线为准，建议从主线新建 `codex/detail-reader`。先重算清单，再开始修改。当前两提交的 `src/` 没有差异，主线多了 11 张卡和 13 条案例，测试与内容有变化。不能拿旧快照覆盖主线。
- 主线的 12 张指数已经计入单例或多例，借用案例不再计入自有案例。无站内案例的 105 张也要走完整详情页流程。没有旧版对应物的新卡，用同类型规则和真实数据验收。
- 截图资源和开发资料留在本目录。原型的 `work/reading-nav.html`、`case.html`、`reading-body.html`、`combined.css`、`reading.css`、`reading.ts`、`credits.js` 可用于核对细节。最终 DOM、计算样式和实际交互优先。

## 三、代码怎么拆

### 页面只负责装配

```text
DetailView.vue
├─ BenchmarkDetailHeader.vue     名称、简介、版本与操作
├─ DetailNavigation.vue          三个锚点和全局开合按钮
├─ #samples
│  ├─ SampleViewer.vue          可由入门指南直接使用
│  │  ├─ SampleWalkthrough / SampleMedia / 专用图解
│  │  └─ SampleRecord.vue       原始数据、记录及许可
│  └─ 任务要求                    一个原生 details
├─ DetailScore.vue              指标、限制、对比、组成和版本
└─ DetailData.vue               数据概况、访问与许可、参考资料
   └─ SourceList.vue            原编号、分组及具体位置
```

这棵树表示职责归属。`#samples` 直接写在视图里。保留原生 `details/summary` 与共用样式。避免为每个标题、按钮、折叠行都建一个只转发属性的文件。

| 模块 | 对外接口 | 内部实现与删除范围 |
|---|---|---|
| [DetailView.vue](../../src/views/DetailView.vue) | 读取 `route.meta.details` 与查询参数 | 保留加载错误、未找到、面包屑、归档、对比、成员解析与 `settled` 通知。删除已迁走的计算、模板和旧 `sectionObserver` |
| [BenchmarkDetailHeader.vue](../../src/components/BenchmarkDetailHeader.vue) | 沿用 `item / categoryName / selected` 和 `toggle` | 将发布与核验字段放回这里，移除头部专属 `action`、多余链接和样式。保留复制、错误反馈、`PublisherMarks` 和公告。目录仍用 `sampleAction` |
| 新 `src/components/DetailNavigation.vue` | 第一项文案、当前段、是否全开，发出切换事件 | 只渲染三个链接和按钮。配套 `src/composables/detailReading.ts` 接收本页根元素，负责滚动定位、正文开合与位置补偿。卸载时移除监听和计时器 |
| [SampleViewer.vue](../../src/components/SampleViewer.vue) | `item: Benchmark`，可选 `detailId / wideVisual`，`settled`，`visual({ sample })`，评分入口由调用处提供 | 保留预览、状态、案例选择、阅读区和媒体。移除答题交互、显示答案的插槽参数、整页原始数据标签和条件隐藏解析。指南传入本页 `#metrics`，普通详情指向 `#score`，借用时用成员的 `benchmarkPath` |
| 新 `src/components/SampleRecord.vue` | 当前记录、已有记录说明、原始数据开合值，发出开合事件 | 汇集底栏与两个原位展开区。「记录与许可」开关只属于该实例。用卡片和记录 ID 作为键，换题重建这一小块。原始数据状态仍交给 `sampleLocation` |
| 新 `src/components/DetailScore.vue` | `item: Benchmark` | 内部取 `discoveryLinks`、`ScoreTerms`、比较指南地址与关系名称。先渲染评分，再按条件渲染底栏和关系。沿用 `CitedText` 和原表格的权重格式 |
| 新 `src/components/DetailData.vue` | `item: Benchmark` | 负责概况、分组、资料摘要、披露范围、访问与复用、报告和核验记录。把链接筛选放进 `src/lib/detailResources.ts`，返回 `primary` 与 `rest` 两个只读列表 |
| [SourceList.vue](../../src/components/SourceList.vue) 与 [EvidenceLinks.vue](../../src/components/EvidenceLinks.vue) | 继续用 [sourceReferences.ts](../../src/lib/sourceReferences.ts) 的编号和 ID | 保留按原 URL 生成的锚点。可分组显示，禁止按分组、快捷链接或筛选结果重新编号。内层详情展开与路由定位只走一套规则 |

**约束**　类型从 [benchmark.ts](../../src/types/benchmark.ts) 与 [schema.ts](../../src/content/schema.ts) 推导。导航类型限定为 `"samples" | "score" | "data"`。模板使用带类型的 props、事件和插槽，禁止 `any`、绕过类型检查或复制整套内容模型。资源选择、分段和菜单文案用纯函数测试。只用一次的短条件留在所属模块。不要引入页面配置引擎、新状态库、新组件库或第二份内容注册表。

## 四、按这个顺序落地

每步连同对应测试和 `UPDATE_LOG.md` 一起提交。可在同一开发分支分批评审，等全部通过再发布。中间状态不对外提供两种详情页。

### 1. 固定验收环境，先保护现有能力

- [ ] 同步主线并记录提交号。运行文末校验命令，保存改造前失败项、构建体积、首页及详情请求清单。先核对本目录图片与规范，禁止用旧生产页生成新基准。
- [ ] 在 [layout.test.ts](../../tests/browser/layout.test.ts) 的 Vite 预览环境中建立独立的详情测试组。首批断言保护静态预览、目录返回、比较、复制、来源定位、指南和失败重试。把当前对旧按钮和旧类名的断言列入待替换清单。
- [ ] 生成可复查的卡片清单，按 ID 列出案例数、是否借用、主指标方向、来源 URL、独有资源、版本和许可状态。统计按主线实时计算，禁止将 681 写成产品常量。

**完成条件**　能用同一台机器对同一张卡重复截图，并能在改造前重现旧行为。此步不依赖新页面已实现。

### 2. 先换页面结构，一次完成三个入口

- [ ] 在 [DetailView.vue](../../src/views/DetailView.vue) 中按第三节移走评分、数据、头部资料。一次性删掉旧的并列栏目，保留所有可查信息。用实有字段控制有无内容，任务要求留在案例末尾。
- [ ] 加入三段导航。正文折叠项统一以一个作用域标识纳入批量操作，监听本页根节点捕获阶段的 `toggle`。不要对整个文档的 `details` 批量赋值。读取真实 `open` 值，避免维护第二份开合数组。用实测顶栏和导航高度运算。
- [ ] 沿用 [main.ts](../../src/main.ts) 的 `scrollBehavior` 以及 [deferredDetailAnchor.ts](../../src/lib/deferredDetailAnchor.ts) 的等待和取消逻辑。已有代码会展开目标祖先。补足同一引用重复点击、展开后布局稳定、短时高亮和焦点。仅详情页使用阅读导航偏移，其他路由仍走原规则。
- [ ] 保证已保存的回退位置优先，切题和展开原始数据只改地址、不跳回页首。处理无样例、失败、旧导航被取消、用户已手动滚动四种情况，不能无限等待或突然抢走滚动位置。

**完成条件**　标题区与基准一致。只有三个目录项。正文各有唯一归属。来自搜索、术语、指南、对比与分享的链接仍可达。

### 3. 彻底换掉旧答题流程

- [ ] 重写 [SampleViewer.vue](../../src/components/SampleViewer.vue) 成功态和预览外框，保留外部入口、加载、错误、无效编号和恢复路径。先抽出记录区，再删除旧模板。去掉 `sample-tabs`、单选表单、揭晓按钮、重复计数、旧侧栏和「原始数据含答案」的常驻提醒。原始记录内保留必要的来源、节选及数据说明。
- [ ] 在 [sampleViewer.ts](../../src/composables/sampleViewer.ts) 删掉 `choices`、`selectedOption`、`showAnswer` 及相应重置逻辑。删除视图层 `showExplanation`、`rawHasAnswer` 和只为隐藏题面服务的状态。保留 `index / current / mode`、重试和媒体失败记录。原始数据原位展开时无需因隐藏题面暂停媒体，换题或离开仍停止旧媒体。
- [ ] 保留 [sampleLocation.ts](../../src/lib/sampleLocation.ts) 的 ID 解析、详情地址判定和快速连点处理。指南 [GuideView.vue](../../src/views/GuideView.vue) 本地切题，不污染 URL。沿用 [sampleAccess.ts](../../src/lib/sampleAccess.ts) 与 [detailLoader.ts](../../src/content/detailLoader.ts) 解析指数成员，不把普通关联项当作组成项。
- [ ] 核对附录的 37 条短名，按 `卡片 ID + 样例 ID` 写回已核实的 `shortTitle`，单独提交内容差异。删除 [samplePickerLabel.ts](../../src/lib/samplePickerLabel.ts) 的 20 宽度截断，若只剩一处简单取值则直接内联并删文件。不要在前端查菜单表。
- [ ] [SampleMedia.vue](../../src/components/SampleMedia.vue) 负责同源图组署名，保留 [SampleImageDialog.vue](../../src/components/SampleImageDialog.vue)、重试令牌和媒体路径。检查 [interactivePilots.ts](../../src/content/interactivePilots.ts) 已有的 11 个图解入口。只有图解实际接管时才抑制默认媒体或网格。
- [ ] 根据调用关系收掉 `pilot.reveal` 与 GSM8K、MMMLU 仅用于未揭示的分支。保留原有题号限制和内容撤回规则。通用 `ArcTask` 不留永远为假的全局开关，ARC 专用练习内部的揭示、草稿和撤销仍属于该练习。确认 `KeepAlive` 的键及缓存范围没有扩大。

**完成条件**　多个案例能直接定位，也能逐条浏览。换题、展开原始数据、媒体重试及快速前进后退不串题。无答案不留空框。指南和图解实际可用。

### 4. 完成评分与资料，收掉旧样式

- [ ] 按[开发规范](SPEC.md)实现分段、首条限制、同类评测去重、指数表和版本行。保留 [interpretation.ts](../../src/content/interpretation.ts) 的共享语义与 [comparisonGuide.ts](../../src/lib/comparisonGuide.ts) 的实际目标。不能误删供对比页使用的字段。
- [ ] 用真实资料验证 `detailResources`。主线 61 张卡有 194 条具身资源记录，按卡对照出处后，177 条已有对应来源，17 条没有。每张卡的原始资源 URL 都须出现在常用入口、原始出处或补充链接之一。另核对全部 `sources` 仍可按原编号访问，包含不同查询、片段及分组子位置。
- [ ] [detail.css](../../src/styles/detail.css) 只保留页面骨架、导航、共用折叠行及真正共用的排版。评分、资料和记录私有样式随所属文件加载。[sample-viewer.css](../../src/styles/sample-viewer.css) 原位重写，子组件内部样式随模板归属移动。核对 scoped 样式能否跨到子元素，避免靠叠加选择器抢优先级。
- [ ] 检查 [main.css](../../src/styles/main.css)、[motion.css](../../src/styles/motion.css)、[reading.css](../../src/styles/reading.css) 和图解样式引用。清掉失去消费者的答题、切换和旧资源卡样式。现有 `reading.css` 还服务其他页面，禁止用同名原型文件整份覆盖。保留浅深主题、焦点、减弱动画和移动端断点。

**完成条件**　评分和资料与基准一致，全部展开后原有可查内容没有减少。没有失效样式、孤立状态、双份渲染和新增按 ID 选布局的分支。

### 5. 对照成品，再清理并独立评审

- [ ] 运行下列完整验收。提交同尺寸成品截图、差异图或零差异报告、失败项和修复记录。逐张检查首屏、折叠态、展开态，不接受只用一张首屏图说明复原完成。
- [ ] 独立评审者从主线差异、真实卡片和原型复核。重点看文案、间距、案例归属、引用、触屏和回退。确认每个删除项已有目标位置或明确废弃理由。发现问题修复后重跑对应场景。
- [ ] 如需回退，按提交逆序恢复受影响批次。短标题与布局分开回退。不要通过保留两套线上实现来回退。

## 五、验收清单

### 1. 和原型逐像素比

1. 先按[规范](SPEC.md)复现三张图。无本机原型目录时，以随附 PNG 为准。被测对象为生产构建的 `/benchmarks/3dsrbench/`，用同一浏览器、字体、主题、滚动条、标识、样例、DPR 与视口。比较前等待 `document.fonts.ready`、图片解码和布局稳定，关闭动画并移开鼠标。采集范围和操作顺序见规范第 9 节。
2. 用现有 `playwright-core` 截图和 `sharp` 解码 RGBA。先比成图尺寸，再比定位表和像素，输出差异数与差异区域。相同环境以 **三张图尺寸相同、稳定像素差异为 0** 为目标。连续截图检验偶发渲染差异，候选页面有持续差异必须定位修复。不得模糊图片、覆盖基准或用宽松百分比自动放行。
3. 先查容器与字体，再找最早偏移的一行，最后查间距、边框、颜色和图标。若数据已变化，分别跑定稿内容的隔离截图和主线真实内容，不在运行时代入旧数据。跨平台字体渲染差异单列证据，需在同环境复核后才可宣称 1:1。
4. 在 320、390、768、1024、1360、1440 宽度和关键断点两侧检查。默认、全开、深色和键盘状态均无整页横向滚动、遮挡、双重滚动条或不可达按钮。表格、代码和原始数据可在自身区域滚动。至少在手机宽度实测触控、长标题、选择框以及大图关闭。

### 2. 检查每张卡的内容和入口

用 [tests/fixtures/fullCatalog](../../tests/fixtures/fullCatalog.ts) 对应的当期全量数据遍历构建产物。每张卡同时检查静态 HTML 与浏览器加载后的首个案例。按 ID 校验每条自有案例均可选中，题面、媒体、结果、说明、许可和来源随 ID 更新，指数另验借用路径。对无样例、长说明、访问受限、计分方向和资源覆盖分别输出通过数及异常 ID。

| 必测对象 | 操作与通过条件 |
|---|---|
| `3dsrbench` | 三张图逐一比对。首条无答案，次条有答案，第三条到达末端。展开、手动关闭、再展开全部，检查任务行和引用可回跳 |
| `mmlu-pro`、`scan-anything-1-0`、`hle-diamond` | 十例下拉可直接到末条。单例无选择器。受限卡仅提供对应的真实获取说明和申请入口 |
| `aa-intelligence-index`、新卡 `aa-intelligence-index-v5-1` | 指数本身没有题库。核对成员来源、成员评分链接、总分说明、权重表与版本关系。历史地址 `artificial-analysis-coding-agent-index-v2-1/?sample=msw-fix-reset-generator-state#samples` 仍取 `frontiercode-aa-2-0` |
| `fleurs`、`bigym-2`、`roboprocessbench` | 音频、视频、图片组、步骤、同源署名及失败重试。原始数据与记录可同时展开。核对正式媒体文件可播放，不能用原型转码副本代替正式验证 |
| `aa-agentperf`、新卡 `artificial-analysis-diarization-index` | 混合方向用中性色，越低越好用向下箭头。对照真实字段和术语，首条限制始终可见 |
| `arc-agi-2`、`gsm8k`、`mmmlu` 及其他已注册图解 | 对注册表逐项跑有效与不适用案例。图解只出现一次。原始数据开关不清空草稿，切题不串状态，撤回的内容不进入客户端 |
| 同一来源的多个定位、核验记录和搜索结果 | 由数据自动取有嵌套来源及研究记录的卡。直达、刷新、收起后重复点、跨卡返回都展开正确祖先，原编号、目标 URL、焦点、高亮、导航归属一致 |
| 目录、指南、比较、子路径部署 | 返回保留筛选与滚动。对比增删与分享有效。指南切题不改地址，评分链接到 `#metrics`。Markdown 复制含真实部署地址。模拟慢网、坏 JSON、失效媒体和连续导航，不回滚到旧请求 |

### 3. 改造旧测试，保住静态站约束

| 文件 | 应替换的断言与应保留的能力 |
|---|---|
| `tests/sample-viewer.test.ts`、`sample-properties.test.ts`、`sample-viewer-lifecycle.test.ts` | 删除对选项记忆、显隐答案和旧标签页的假设。改验当前 ID 对应的结果与说明、切题复位、原始数据原位展开、媒体重试及练习实例寿命 |
| `tests/sample-location.test.ts`、`sample-access.test.ts`、`deferred-detail-anchor.test.ts` | 保留快速换题、历史、无效 ID、组成项、指南本地模式、取消旧请求。增加新折叠层定位测试 |
| `tests/source-references.test.ts` 与新增 `tests/detail-resources.test.ts` | 验证原始编号、同 URL 不同位置、入口优先级、相同名称、网址去重、四项上限和独有资源不遗漏 |
| `tests/*-experience.test.ts` 与 `tests/browser/layout.test.ts` | 把旧 H2、`.answer-button`、旧外框及源码字符串断言改为用户能观察的角色、名称、内容和实际结果。继续检查题号限制、图解内容、静态预览、图像、旧地址和整站布局。不能只删旧断言 |
| [samplePreview.ts](../../src/composables/samplePreview.ts)、[sampleLoader.ts](../../src/composables/sampleLoader.ts)、[vite.config.ts](../../vite.config.ts) | 保持静态首题投影与按需加载。静态预览只含原有 `id / title / prompt / options / promptOrigin / type / excerpt` 字段，不额外注入答案、解读、整套样例或原始 JSON。客户端只加载当前所需公开内容，无水合警告，首页不打包全量详情 |

在项目根目录使用现有依赖执行。`test:layout` 读取已构建的产物，必须在构建之后运行。没有 Playwright 自带浏览器时，通过已有的 `PLAYWRIGHT_CHROME_EXECUTABLE` 指向实际 Chrome。

```powershell
npm run validate
npm run typecheck
npm test
npm run build
npm run test:layout
git diff --check
```

### 4. 合并前最后确认

- [ ] 三张图有同环境复原报告，窄屏、深色、键盘和展开后的实际页面已检查。
- [ ] 全量卡片、案例、来源与资源清单按实施时主线全部对齐。失败项已修复并复测。增加一张使用已有数据类型的卡片不需要改 Vue、CSS 或路由。
- [ ] 没有 `edition`、`.revised`、`data-preview`、`window.__pack`、离线目录弹窗、模拟路由、伪造请求、固定站点域名、原型存储替身或整包快照进入产品。正式站保持主题记忆、路由、对比、真实目录和站点元数据。
- [ ] 对照构建前后的首页包、详情请求及预加载，确认没有退化。评审记录区分浏览器实测、静态检查和未验证项。

## 附录　原型中的短题名

原型给七张卡覆盖了 37 个显示名。按 ID 对照时全部能在 `4a74011` 找到，最长 14 个字符。下表仅供内容迁移核对，不作为运行时配置。实施时逐条核对题意、记录来源和当前短名，如主线已经有改动先复核。不得顺手改 ID、顺序、原题、答案或许可。

<details>
<summary>查看 37 条样例与短题名对照</summary>

| 卡片 ID | 样例 ID | 原型短题名 |
|---|---|---|
| `aa-multilingual-index` | `global-mmlu-lite-zh-business-ethics-57` | 中文 · 商业伦理 |
| `aa-multilingual-index` | `global-mmlu-lite-en-astronomy-test-58` | 英语 · 天文学 |
| `aa-multilingual-index` | `global-mmlu-lite-fr-astronomy-test-58` | 法语 · 天文学 |
| `aa-multilingual-index` | `global-mmlu-lite-hi-astronomy-test-58` | 印地语 · 天文学 |
| `aa-multilingual-index` | `global-mmlu-lite-ja-astronomy-test-58` | 日语 · 天文学 |
| `arena-vision` | `arena-vision-public-blog-captioning-example` | 照片英文描述 |
| `arena-vision` | `arena-vision-public-blog-ocr-document-translation` | 文件翻译与总结 |
| `arena-vision` | `arena-vision-public-blog-creative-ulysses` | 抽象作品命名 |
| `arena-vision` | `arena-vision-public-blog-creative-wabi-sabi` | 空间感官描述 |
| `arena-vision` | `arena-vision-public-blog-diagram-function-family` | 函数族选择 |
| `arena-vision` | `arena-vision-public-blog-entity-pokemon` | 图像实体识别 |
| `arena-vision` | `arena-vision-public-blog-homework-answer` | 图片作业答题 |
| `arena-vision` | `arena-vision-public-blog-humor-weekdays-fridays` | 工作日与周五梗图 |
| `arena-vision` | `arena-vision-public-blog-ocr-article-text` | 文章文本提取 |
| `bigym-2` | `bigym-2-official-task` | 关洗碗机门 |
| `bigym-2` | `bigym-2-concrete-task` | 将杯子放入洗碗机 |
| `bigym-2` | `bigym-2-move-plate-astra-620000` | 搬盘子 · 620000 |
| `bigym-2` | `bigym-2-move-plate-astra-620005` | 搬盘子 · 620005 |
| `ladder` | `ladder-gpt-policy-all3-plate-episode10` | 三件物品 · 仿真成功 |
| `ladder` | `ladder-gpt-policy-all3-plate-episode12` | 三件物品 · 仿真失败 |
| `ladder` | `ladder-psp-widowx-episode100` | 两根胡萝卜 · 实机 |
| `small-overlapping-speech-bench` | `clip_000` | 重叠朗读 · 000 |
| `small-overlapping-speech-bench` | `clip_001` | 重叠朗读 · 001 |
| `small-overlapping-speech-bench` | `clip_002` | 重叠朗读 · 002 |
| `terminal-bench-science-0-1` | `official-case-terminal-bench-science-0-1-symbolic-regression` | 数值特征二分类 |
| `terminal-bench-science-0-1` | `terminal-bench-science-mendota-ice-phenology` | 湖面结冰与解冻 |
| `terminal-bench-science-0-1` | `terminal-bench-science-ode-law-discovery` | 识别动力学方程 |
| `mmlu-pro` | `1` | 多项式变换 |
| `mmlu-pro` | `2` | 整数约束 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-5` | 健康 · 垂体解剖 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-10` | 物理 · 望远镜 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-15` | 商业 · 伦理管理 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-20` | 生物 · 节肢动物 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-25` | 化学 · EPR 谱线 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-30` | 计算机 · 流水线 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-55` | 历史 · 俄国史料 |
| `mmlu-pro` | `mmlu-pro-validation-diverse-65` | 法律 · ad hoc 法官 |

</details>
