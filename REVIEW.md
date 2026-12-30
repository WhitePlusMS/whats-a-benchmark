# 新卡事实核验

1. 用 `npm run content -- new <id>` 创建草稿。填好卡片，给每项主张登记对应原始来源。
2. 用 `npm run content -- review <id>` 创建 `content/benchmarks/<id>/review.json`。命令只提取待核验主张，已有记录会拒绝覆盖。修改已核验内容时，先将旧记录移到工作区外备查，再生成新模板，逐项对照。
3. 打开论文、官方源码或数据，按版本核对定义、任务、数据、访问方式、复用许可、样例和评分。对照卡片其他字段，包括版本、限制和样例。填入实际核验日期 `reviewedAt`，与卡片 `verifiedAt` 一致。
4. 每条记录保留 `field` 与 `claim`。在 `evidence` 填该字段已经登记的原始链接，在 `observed.location` 填章节、表号、固定提交和行号等定位，在 `observed.finding` 写明实读结论或复算步骤。核验人须从原始材料独立取值。
5. 对 `dataProfile.scale`，按各行及行内数字出现顺序，在 `observed.scaleNumbers` 填十进制数字字符串，移除千位逗号，保留小数位。例：3,600 张图、36 种语言对应 `["3600", "36"]`。没有数字时用空数组。单位、统计对象及区间含义由核验人核对。
6. 证据支持时填 `status` 为 `passed`、`reason` 为 `null`。错误、冲突或证据缺失分别记 `failed`、`conflicted`、`insufficient`，并填写原因。待查记录可随草稿保留。对有来源冲突的卡片，可以如实陈述两方口径并核验披露本身。
7. 执行 `npm run content -- publish <id>` 和 `npm run build`，将卡片及记录一起提交。CI 会检查记录、字段来源和数字一致性。评审人仍须打开原始来源确认记录属实。

`content/verification-baseline.json` 仅列出仍待核验的历史豁免 ID。新增卡片不得加入。核验记录不随站点发布，删除卡片目录也会删除对应记录。
