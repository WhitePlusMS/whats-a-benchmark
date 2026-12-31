import { columnBatchId, type ReportMatrix } from "./evaluation-scores";
import {
  conditionLabel,
  context,
  score,
  type Row,
} from "../src/preview/scores";
import { esc, labels, link, participant } from "./score-html";

export const matrixStyle = `
.sheet{margin:30px 0 42px}
.sheet h2{margin:0 0 12px;font-size:21px}
.sheet details{margin-top:12px;font-size:14px}
.sheet summary{cursor:pointer;width:fit-content;color:var(--accent)}
.sheet details p{margin:8px 0}
.sheet ol{padding-left:1.4em}
.sheet li{padding:4px 0;border:0}
.matrix{--side:195px;--surface:light-dark(#f6f8fb,#1c212a);--tint:light-dark(#edf6ff,#192c41);border:1px solid var(--line);border-radius:10px;max-height:max(360px,76svh);scroll-padding:84px 0 0 var(--side)}
.matrix table{border-collapse:separate;border-spacing:0;min-width:100%;line-height:1.4}
.matrix thead{position:sticky;top:0;z-index:2}
.matrix th,.matrix td{box-sizing:border-box;text-align:right;padding:13px 14px;vertical-align:middle}
.matrix thead th{background:var(--surface);font-size:14px;min-width:110px}
.matrix .side{position:sticky;left:0;z-index:1;width:var(--side);min-width:var(--side);max-width:var(--side);border-right:1px solid var(--line);text-align:left;background:var(--surface);font-size:14px}
.matrix small{font-weight:400;font-size:12px;margin-top:4px}
.matrix td{font-variant-numeric:tabular-nums;white-space:nowrap}
.matrix .measured{background:var(--tint);font-weight:600}
.matrix .missing{color:light-dark(#81899a,#919bab)}
.matrix tbody tr:last-child>*{border-bottom:0}
.matrix .group{background:var(--surface);padding:7px 14px;font-size:13px;text-align:left}
.matrix .group span{position:sticky;left:14px}
.matrix .group a{font-weight:400;margin-left:12px}
.matrix tr:hover td{background:var(--surface)}
.matrix :target{outline:2px solid var(--accent);outline-offset:-2px;scroll-margin-block:110px}
.matrix a{display:inline-block}
@media(max-width:650px){
.matrix{--side:134px}
.matrix th,.matrix td{padding:10px 9px;font-size:14px}
.matrix .side,.matrix thead th{font-size:13px}
.matrix thead th:not(.side){min-width:max(92px,calc((90vw - var(--side) - 2px)/2))}
.sheet h2{font-size:18px}
}
`;

// 刷新时浏览器可能只还原外层页面的滚动位置，表格会退回首列。
export const matrixAnchorScript = `<script>
window.addEventListener("pageshow", event => {
  if (event.persisted || !location.hash) return;
  requestAnimationFrame(() => document.querySelector(".matrix :target")
    ?.scrollIntoView({block:"center",inline:"nearest"}));
});
</script>`;

type Column = ReportMatrix["columns"][number];
type Group = NonNullable<ReportMatrix["groups"]>[number];

function groupHeader(group: Group, span: number) {
  const image = group.url ? link(group.url, "原图 ↗") : "";
  return `<th class="group" colspan="${span}"><span>${esc(group.label)}${image}</span></th>`;
}

function cell(row: Row | undefined) {
  if (!row) return '<td class="missing" aria-label="未披露">—</td>';
  const measured = row.role === "self" || row.role === "retest";
  const details = [row.value, context(row), row.notes]
    .filter((v) => v !== undefined && v !== "")
    .join(" · ");
  return `<td id="${esc(row.id)}" class="${measured ? "measured" : ""}" title="${esc(details)}">${esc(score(row))}</td>`;
}

export function renderMatrix(
  table: ReportMatrix,
  lookup: (id: string) => Row,
  card: (id: string, label?: string) => string,
) {
  const across = table.modelsOn === "columns";
  const batchId = (c: Column) => columnBatchId(table.id, c.id);
  // 按原表顺序查已经过校验的成绩，不从名称、排序或相邻单元格推断对应关系。
  const cells = table.rows.map((r) =>
    table.columns.map((c) =>
      Object.hasOwn(r.values, c.id)
        ? lookup([batchId(c), r.rowId, c.metricId].join("/"))
        : undefined,
    ),
  );
  const models = table.rows.map((r, i) => {
    const entry = cells[i].find((v) => v !== undefined)!;
    const info = [
      r.role && labels[r.role],
      conditionLabel(r.conditions),
      r.notes,
    ]
      .filter(Boolean)
      .join(" · ");
    return `<th ${across ? 'scope="col"' : 'scope="row" class="side"'}>${participant(entry)}${info ? "<small>" + esc(info) + "</small>" : ""}</th>`;
  });
  const metrics = table.columns.map((c) => {
    const info = conditionLabel(c.conditions);
    return `<th id="${batchId(c)}" ${across ? 'scope="row" class="side"' : 'scope="col"'} title="${esc(c.locator)}">${card(c.benchmarkId, c.label)}${info ? "<small>" + esc(info) + "</small>" : ""}</th>`;
  });
  const groups = (table.groups ?? []).map((g) => ({
    ...g,
    start: table.rows.findIndex((r) => r.rowId === g.fromRowId),
  }));
  const groupRow =
    across && groups.length
      ? '<tr><th class="side"></th>' +
        groups
          .map((g, i) =>
            groupHeader(g, (groups[i + 1]?.start ?? models.length) - g.start),
          )
          .join("") +
        "</tr>"
      : "";
  const head = across ? models : metrics;
  const body = (across ? metrics : models)
    .map((label, i) => {
      const group = !across && groups.find((g) => g.start === i);
      const prefix = group
        ? "<tr>" + groupHeader(group, head.length + 1) + "</tr>"
        : "";
      const line = across ? cells.map((r) => r[i]) : cells[i];
      return prefix + "<tr>" + label + line.map(cell).join("") + "</tr>";
    })
    .join("");
  const sources = table.columns
    .map((c, i) => {
      const entry = cells.find((r) => r[i])![i]!;
      const detail = [
        c.locator,
        entry.metricName,
        conditionLabel(c.conditions),
        c.notes,
      ]
        .filter(Boolean)
        .join(" · ");
      return "<li>" + esc(detail) + "</li>";
    })
    .join("");
  const common = conditionLabel(table.conditions);
  return `<article class="sheet"><h2>${esc(table.name)}</h2>${common ? "<p>" + esc(common) + "</p>" : ""}
    <section class="matrix" tabindex="0" aria-label="${esc(table.name)}"><table>
      <thead>${groupRow}<tr><th class="side" scope="col">${across ? "评测" : "参评对象"}</th>${head.join("")}</tr></thead>
      <tbody>${body}</tbody>
    </table></section>
    <details><summary>收录范围与出处</summary>${table.coverage ? "<p>" + esc(table.coverage) + "</p>" : ""}<ol>${sources}</ol></details>
  </article>`;
}
