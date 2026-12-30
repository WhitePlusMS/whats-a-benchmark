import { createDraft, setStatus, inspectDeletion, deleteEntry } from "./content-maintenance";

import { prepareReview } from "./new-card-review";
import { reviewStatus } from "./review-status";

const [command, id, ...rest] = process.argv.slice(2);
try {
  if (!command || command === "help") {
    console.info(
      [
        "npm run content -- new <id>",
        "npm run content -- review <id>",
        "npm run content -- review-status [id]  只读查看审读记录和变更字段",
        "npm run content -- publish <id>",
        "npm run content -- draft <id>",
        "npm run content -- archive <id> [本站归档原因]",
        "npm run content -- check-delete <id>",
        "npm run content -- delete <id>",
        "主档位于 content/benchmarks/<id>/benchmark.json。填写完整后，用 review 生成待核验记录，复核后再发布。",
        "用 check-delete 查看引用和影响。delete 移除整张卡片目录（含审读记录、成绩及专属附件），保留共享附件。",
      ].join("\n"),
    );
  } else if (command === "review-status") {
    if (rest.length) throw new Error("收到多余参数");
    console.info(JSON.stringify(await reviewStatus(process.cwd(), id), null, 2));
  } else {
    if (!id) throw new Error("缺少评测 ID");
    if (command !== "archive" && rest.length) throw new Error("收到多余参数");
    const root = process.cwd();
    switch (command) {
      case "new":
        console.info(await createDraft(root, id));
        break;
      case "review":
        console.info(await prepareReview(root, id));
        break;
      case "publish":
        await setStatus(root, id, "published");
        break;
      case "draft":
        await setStatus(root, id, "draft");
        break;
      case "archive":
        await setStatus(root, id, "archived", rest.join(" "));
        break;
      case "check-delete":
        console.info(JSON.stringify(await inspectDeletion(root, id), null, 2));
        break;
      case "delete":
        console.info(JSON.stringify(await deleteEntry(root, id), null, 2));
        break;
      default:
        throw new Error(`未知命令：${command}，使用 npm run content -- help`);
    }
    if (command !== "check-delete" && command !== "review")
      console.info("[content] 已保存源文件；执行 npm run build 后更新发布产物。");
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
