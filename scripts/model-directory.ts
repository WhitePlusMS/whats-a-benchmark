import { modelDateLabel } from "./evaluation-scores";
import { TRACKS, getBenchmarkTrack } from "../src/content/tracks";
import type { ContentWorkspace } from "./content-pipeline";
import { esc, link } from "./score-html";

type Scores = NonNullable<ContentWorkspace["evaluationScores"]>;

export function modelDirectory(
  entries: ContentWorkspace["entries"],
  scores: Scores,
) {
  const tracks = new Map(entries.map((b) => [b.id, getBenchmarkTrack(b)]));
  const publishers = new Map<string, (typeof scores.modelProfiles)[number][]>();
  for (const m of scores.modelProfiles) {
    const list = publishers.get(m.publisher) ?? [];
    list.push(m);
    publishers.set(m.publisher, list);
  }
  const groups = [...publishers].sort(
    ([a, x], [b, y]) => y.length - x.length || a.localeCompare(b),
  );
  const sections = groups
    .map(([publisher, models]) => {
      const items = models
        .sort(
          (a, b) =>
            (b.releaseDate ?? "").localeCompare(a.releaseDate ?? "") ||
            a.name.localeCompare(b.name),
        )
        .map((m) => {
          const label = modelDateLabel(m.releaseUrl);
          const rows = scores.byModel.get(m.id)?.rows ?? [];
          const ids = new Set(rows.map((row) => row.benchmarkId));
          const areas = new Set([...ids].map((id) => tracks.get(id)));
          const keys = TRACKS.filter((t) => areas.has(t.id))
            .map((t) => t.id)
            .join(" ");
          return `<li data-id="${esc(m.id)}" data-tracks="${keys}">${link(m.id + "/", m.name)}<small>${label && m.releaseDate ? label + " " : ""}${m.releaseDate ?? "日期待核"} · ${ids.size} 项实测</small></li>`;
        })
        .join("");
      return `<details><summary><strong>${esc(publisher)}</strong><span>${models.length}</span></summary><ul>${items}</ul></details>`;
    })
    .join("");
  return `<div class="directory"><div class="tools"><input type="search" aria-label="搜索模型" placeholder="搜索模型或发布方"><select aria-label="实测领域"><option value="">全部实测领域</option>${TRACKS.map((t) => `<option value="${t.id}">${esc(t.shortName)}</option>`).join("")}</select><output aria-live="polite">${scores.modelProfiles.length} 个模型</output><button type="button">全部展开</button></div>${sections}</div>`;
}

export const directoryStyle = `
.directory .tools{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:20px 0}
.directory :is(input,select,button){box-sizing:border-box;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:7px;font:inherit;padding:8px 12px}
.directory output{opacity:.8;font-size:14px;margin-right:auto}
.directory details{border-top:1px solid var(--line)}
.directory summary{padding:13px 4px;cursor:pointer;color:var(--accent)}
.directory strong{color:var(--ink);margin-left:6px}
.directory span{float:right;font-variant-numeric:tabular-nums}
.directory button{cursor:pointer;color:var(--accent)}
.directory ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:8px;margin-bottom:16px}
.directory li{border:1px solid var(--line);border-radius:8px;padding:10px 14px;position:relative}
.directory li:hover{border-color:var(--accent)}
.directory a::after{content:"";position:absolute;inset:0}
@media(max-width:740px){.directory input{width:100%}.directory .tools{gap:8px;font-size:14px}.directory button,.directory select{padding:7px}}
`;

export const directoryScript = `<script>
const host=document.querySelector(".directory");
const search=host.querySelector("input"), area=host.querySelector("select"), toggle=host.querySelector("button");
const norm=s=>s.toLowerCase().replace(/[ ._-]/g,"");
const groups=Array.from(host.querySelectorAll("details"),box=>{
  const publisher=box.querySelector("strong").textContent;
  const items=Array.from(box.querySelectorAll("li"),li=>({
    li, text:norm(publisher+" "+li.dataset.id+" "+li.querySelector("a").textContent), tracks:li.dataset.tracks.split(" ")
  }));
  return {box,items};
});
function label(){
  toggle.textContent=groups.some(({box})=>!box.hidden&&!box.open)?"全部展开":"全部收起";
}
function refresh(){
  const q=norm(search.value);
  let total=0;
  for(const {box,items} of groups){
    let n=0;
    for(const {li,text,tracks} of items){
      li.hidden=!text.includes(q)||!!area.value&&!tracks.includes(area.value);
      if(!li.hidden)n++;
    }
    box.hidden=!n;
    box.querySelector("span").textContent=n;
    box.open=n>0&&!!q;
    total+=n;
  }
  host.querySelector("output").textContent=total?total+" 个模型":"没有匹配的模型";
  toggle.disabled=!total;
  label();
}
toggle.onclick=()=>{
  const open=groups.some(({box})=>!box.hidden&&!box.open);
  for(const {box} of groups)if(!box.hidden)box.open=open;
};
host.addEventListener("toggle",label,true);
search.oninput=area.onchange=refresh;
refresh();
</script>`;
