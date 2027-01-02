import { modelDirectory, directoryStyle, directoryScript } from "./model-directory";
import { modelDateLabel } from "./evaluation-scores";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { ContentWorkspace } from "./content-pipeline";
import { esc, labels, link, participant } from "./score-html";
import { matrixAnchorScript, matrixStyle, renderMatrix } from "./score-matrix";
import {
  context,
  score,
  roles,
  reportDate,
  rangeLabel,
  type Row,
} from "../src/preview/scores";

type Scores = NonNullable<ContentWorkspace["evaluationScores"]>;
const filterScript = `<script>
const norm = s => s.toLowerCase().replace(/[ ._-]/g, "");
for (const input of document.querySelectorAll(".find")) {
  const rows = input.nextElementSibling.querySelectorAll("tbody tr, li");
  const texts = Array.from(rows, row => norm(row.textContent + " " + (row.dataset.id || "")));
  const filter = () => {
    const query = norm(input.value);
    rows.forEach((row, i) => row.hidden = !texts[i].includes(query));
  };
  input.addEventListener("input", filter);
  window.addEventListener("hashchange", () => {
    const target = document.querySelector(":target");
    if (input.value && target?.hidden && input.nextElementSibling.contains(target)) {
      input.value = "";
      filter();
      target.scrollIntoView({block: "center"});
    }
  });
}
</script>`;
const style = `
:root{color-scheme:light dark;--bg:light-dark(#fff,#11141a);--line:light-dark(#dde3ec,#303743);--ink:light-dark(#202836,#eef2f8);--accent:light-dark(#175a99,#95c6ff)}
body{background:var(--bg);color:var(--ink);font:15px/1.65 system-ui;margin:auto;max-width:1150px;padding:28px 5%;overflow-wrap:anywhere}
nav{display:flex;gap:24px;border-bottom:1px solid var(--line);padding-bottom:16px}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
h1{line-height:1.25;margin:22px 0 10px}h2{font-size:19px;margin-top:35px}
section{overflow:auto}table{border-collapse:collapse;width:100%;min-width:680px}
td,th{text-align:left;padding:10px;border-bottom:1px solid var(--line);vertical-align:top}
.list td:nth-child(3){font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}
.list tr:target{outline:2px solid var(--accent);outline-offset:-2px;scroll-margin-block:100px}
.list th{white-space:nowrap}
.list td:first-child,.list th:first-child{position:sticky;left:0;background:var(--bg);max-width:26vw}
.list td:first-child{border-right:1px solid var(--line)}
.find{box-sizing:border-box;margin-bottom:12px}
small{display:block;opacity:.78}input{padding:10px;width:min(90%,420px);font:inherit;border-radius:6px;border:1px solid var(--line)}
li{padding:9px 0;border-bottom:1px solid var(--line)}ul{padding:0;list-style:none}
@media(max-width:740px){
body{padding:20px 5%}
h1{font-size:24px}
.list table,.list tbody{display:block;min-width:0}
.list thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.list tr:not([hidden]){display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,.75fr);gap:6px 10px;padding:14px 6px;border-top:1px solid var(--line)}
.list td,.list td:first-child{position:static;max-width:none;padding:0;border:0}
.list td:first-child{font-weight:600}
.list td:first-child small{font-weight:400}
.list td:nth-child(3){text-align:right;white-space:normal}
.list td:last-child{grid-column:1/-1;font-size:14px}
.find{width:100%;font-size:16px}
}
`;

export function scorePaths(s?: Scores) {
  return s && (s.reports.size || s.modelProfiles.length)
    ? [
        "/reports/",
        "/models/",
        ...[...s.reports.keys()].map((id) => "/reports/" + id + "/"),
        ...s.modelProfiles.map((m) => "/models/" + m.id + "/"),
      ]
    : [];
}

export async function writeScorePages(
  directory: string,
  workspace: ContentWorkspace,
) {
  const s = workspace.evaluationScores;
  if (!s || !scorePaths(s).length) return [];
  const cards = new Map(
    workspace.entries
      .filter((b) => b.status === "published")
      .map((b) => [b.id, b.name]),
  );
  const card = (id: string, label?: string, scoreId?: string) => {
    const query = scoreId ? "?score=" + encodeURIComponent(scoreId) : "";
    return link("../../benchmarks/" + id + "/" + query + "#results", label ?? cards.get(id) ?? id);
  };
  const names = new Map(
    [...s.reports].map(([id, r]) => [
      id,
      [r.source.publisher, r.name ?? id, reportDate(r)]
        .filter(Boolean)
        .join(" · "),
    ]),
  );
  async function page(
    path: string,
    title: string,
    body: string,
    { matrix = false, heading = title } = {},
  ) {
    const root = path.split("/").length === 2 ? "../" : "../../";
    const extraStyle = path === "models/" ? directoryStyle : matrix ? matrixStyle : "";
    const script = (body.includes('class="find"') ? filterScript : "") +
      (matrix ? matrixAnchorScript : path === "models/" ? directoryScript : "");
    const dir = join(directory, path);
    await mkdir(dir, { recursive: true });
    await writeFile(
      join(dir, "index.html"),
      `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} · 到底测什么？</title><style>${style}${extraStyle}</style><nav>${link(root, "到底测什么？")}${link(root + "models/", "模型")}${link(root + "reports/", "成绩报告")}</nav><main><h1>${esc(heading)}</h1>${body}</main>${script}</html>`,
    );
  }
  async function index(
    path: string,
    title: string,
    entries: Map<string, string>,
  ) {
    const items = [...entries]
      .sort((a, b) => a[1].localeCompare(b[1]))
      .map(
        ([id, name]) =>
          '<li data-id="' + id + '">' + link(id + "/", name) + "</li>",
      )
      .join("");
    await page(
      path,
      title,
      `<input class="find" type="search" aria-label="搜索${title}" placeholder="搜索${entries.size} 个条目"><ul>${items}</ul>`,
    );
  }
  function table(rows: readonly Row[], model = false) {
    if (!rows.length) return "";
    return (
      (rows.length > 20
        ? '<input class="find" type="search" aria-label="筛选本表" placeholder="搜索本表的名称、指标或条件">'
        : "") +
      `<section class="list"><table><thead><tr><th>${model ? "评测" : "参评对象"}</th><th>指标</th><th>成绩</th><th>条件与出处</th></tr></thead><tbody>` +
      rows
        .map((r) => {
          const batch = s!.byBenchmark.get(r.benchmarkId)!.batches[r.batchId];
          const report = batch.reportId!;
          const from = model
            ? link(
                "../../reports/" + report + "/#" + encodeURI(r.id),
                names.get(report)!,
              )
            : "";
          return `<tr id="${esc(r.id)}"><td>${model ? card(r.benchmarkId, undefined, r.id) : participant(r)}<small>${r.role ? labels[r.role] : roles[batch.source.kind]}</small></td><td>${esc(r.metricName)}</td><td title="${esc(String(r.value))}">${esc(score(r))}</td><td>${from}<small>${esc([rangeLabel(r), context(r), r.notes, r.replay && "复用自 " + r.replay.from].filter(Boolean).join(" · "))}</small></td></tr>`;
        })
        .join("") +
      "</tbody></table></section>"
    );
  }
  await page("models/", "模型", modelDirectory(workspace.entries, s));
  await index("reports/", "成绩报告", names);
  const values = new Map<string, Row>();
  for (const [id, b] of s.byBenchmark) {
    if (!cards.has(id)) throw new Error("未发布评测 " + id);
    for (const row of [...b.rows, ...(b.mentions ?? [])])
      values.set(row.id, row);
  }
  function lookup(key: string) {
    const value = values.get(key);
    if (!value) throw new Error("报告缺值 " + key);
    return value;
  }
  for (const [id, r] of s.reports) {
    const blocks = r.tables.map((t) => {
      if ("columns" in t) return renderMatrix(t, lookup, card);
      const rows = t.rows.flatMap((row) =>
        Object.keys(row.values).map((metric) =>
          lookup([t.id, row.rowId, metric].join("/")),
        ),
      );
      for (const extra of s.byBenchmark.get(t.benchmarkId)?.replays ?? []) {
        if (extra.batchId !== t.id || !extra.replay) continue;
        const indices = rows.flatMap((row, i) =>
          row.metricId === extra.metricId ? [i] : [],
        );
        rows.splice(
          indices[extra.replay.position - 1] ?? rows.length,
          0,
          extra,
        );
      }
      return `<h2 id="${t.id}">${card(t.benchmarkId)}</h2><p>${esc([t.locator, t.coverage, t.notes].filter(Boolean).join(" · "))}</p>${table(rows)}`;
    });
    await page(
      "reports/" + id + "/",
      names.get(id)!,
      [roles[r.source.kind], r.source.publisher, reportDate(r)].map(esc).join(" · ") +
        " · " +
        link(r.source.url, "原始来源 ↗") +
        blocks.join(""),
      {
        heading: r.name ?? id,
        matrix: r.tables.some((t) => "columns" in t),
      },
    );
  }
  for (const m of s.modelProfiles) {
    const b = s.byModel.get(m.id);
    const rows = (list: readonly Row[]) =>
      table(
        [...list].sort((a, c) =>
          (b!.batches[c.batchId].source.publishedAt ?? "").localeCompare(
            b!.batches[a.batchId].source.publishedAt ?? "",
          ),
        ),
        true,
      );
    const detail = [
      esc(m.publisher),
      m.releaseDate && [modelDateLabel(m.releaseUrl), esc(m.releaseDate)].filter(Boolean).join(" "),
      m.releaseUrl && link(m.releaseUrl, "模型来源 ↗"),
    ]
      .filter(Boolean)
      .join(" · ");
    await page(
      "models/" + m.id + "/",
      m.name,
      detail +
        (b?.rows.length
          ? "<h2>实测成绩</h2>" + rows(b.rows)
          : "<p>暂无实测成绩</p>") +
        (b?.mentions?.length
          ? "<h2>报告对照 · 不计入实测</h2>" + rows(b.mentions)
          : ""),
    );
  }
  return scorePaths(s).map((path) => path.slice(1));
}
