import { createHash, randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const baselinePath = '.scratch/full/baseline.json';
const auditPath = '.scratch/full/audit';
const outputPath = 'docs/schema-phase-0/full-audit';
const dimensions = [
  ['身份与版本', /^(?:身份|名称)(?:和|及|与)?版本$/, ['officialDefinition']],
  ['任务输入输出', /^(?:任务)?输入(?:和|及|与)?输出$/, ['taskContract']],
  ['规模与划分', /^(?:数据)?规模(?:和|及|与)?划分$/, ['dataProfile']],
  ['评分协议与方向', /^评分(?:协议)?(?:(?:和|及|与)?方向)?$/, ['metric']],
  ['案例来源与许可', /^(?:案例|样例|示例|样本)来源(?:和|及|与)?许可$/, ['sampleAccess', 'reusePolicy', 'dataAccess']],
];
const verdicts = ['supported', 'partial', 'conflict', 'unreachable'];
const checkResults = ['supported', 'insufficient', 'conflict'];
const statusNames = { uncovered: '未覆盖', conflict: '有冲突', pending: '待复核', documented: '证据链齐全' };

const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;
const list = (value) => Array.isArray(value) ? value : [];
const decode = (value) => JSON.parse(value.replace(/^\uFEFF/, ''));

function pageKey(value) {
  if (!nonempty(value)) return null;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    url.hash = '';
    return url.origin + (url.pathname.replace(/\/$/, '') || '/') + url.search;
  } catch {
    return null;
  }
}

function citedUrls(value) {
  return [...new Set((String(value ?? '').match(/https?:\/\/[^\s<>"'，。；、！？）》】]+/gi) ?? [])
    .map((url) => url.replace(/[.,;]+$/, ''))
    .map((url) => url.endsWith(')') && url.split(')').length > url.split('(').length ? url.slice(0, -1) : url)
    .filter(pageKey))];
}

function siteReferences(card) {
  const entries = [];
  const add = (url, path) => {
    if (pageKey(url)) entries.push({ url, path });
  };
  list(card.sources).forEach((source, index) => add(source?.url, `sources[${index}].url`));
  for (const field of new Set(dimensions.flatMap(([, , fields]) => fields))) {
    list(card[field]?.sourceUrls).forEach((url, index) => add(url, `${field}.sourceUrls[${index}]`));
    add(card[field]?.url, `${field}.url`);
  }
  return entries;
}

const errorPage = /^(?:internal (?:server )?error|failed to|error\b|access (?:denied|restricted)|forbidden|(?:page )?not found|could not (?:open|fetch)|not safe to open|bad gateway|service unavailable|too many requests|unauthorized|(?:http(?: error)?\s*)?\(?[45]\d\d\b|页面不存在|访问被拒绝|请求失败)/i;
const interstitial = /^(?:redirect(?:ing)?\b|just a moment|(?:verify(?:ing)?|checking) your browser|verify (?:you|that)|attention required|captcha|sign in\b|log in\b|security check|please wait|enable javascript)/i;

// CLI 操作只描述一批请求中的一项。正文证据必须来自单条返回值，不能用同批其他页面或请求地址补全。
function classifyResult(result) {
  if (result?.type !== 'text_result' || result.error || result.failed || result.status_code >= 400
    || (result.status !== undefined && !['completed', 'success', 200].includes(result.status))) return '错误或非文本';
  if ([result.title, result.snippet].some((value) => nonempty(value)
    && (errorPage.test(value.trim()) || interstitial.test(value.trim())))) return '错误或拦截页';
  if (!pageKey(result.url) || !nonempty(result.snippet) || !nonempty(result.ref_id)) return '缺少网页证据';
  const snippet = result.snippet.trim();
  if (/^turn\d+view\d+$/.test(result.ref_id)) {
    const lines = /^Total lines:\s*([1-9]\d*)$/i.exec(snippet);
    return lines && Number.isSafeInteger(Number(lines[1])) ? '正文' : '无有效正文';
  }
  if (/^turn\d+(?:search|academia|news|reddit|youtube)\d+$/.test(result.ref_id)
    && !/^Total lines:/i.test(snippet)) return '检索摘要';
  return '未证实';
}

function readTimeline(raw, file, issue) {
  const events = [];
  const searches = [];
  const opened = [];
  const web = [];
  let turnEnd = 0;
  let lastMessage;
  for (const [index, line] of (raw ?? '').split(/\r?\n/).entries()) {
    if (!nonempty(line)) continue;
    const lineNumber = index + 1;
    const at = `${file}:${lineNumber}`;
    let event;
    try {
      event = decode(line);
    } catch {
      issue('pending', 'invalid-event', '日志行无法解析', at);
      continue;
    }
    if (!nonempty(event?.type)) {
      issue('pending', 'invalid-event', '日志行缺少事件类型', at);
      continue;
    }
    if (event.type === 'turn.completed') turnEnd = lineNumber;
    if (event.type !== 'item.completed') continue;
    const item = event.item;
    if (item?.type === 'agent_message') lastMessage = { text: item.text, at, lineNumber };
    if (item?.type !== 'web_search') continue;
    const action = item.action;
    web.push({ action, at, lineNumber });
    const results = list(item.results);
    const queries = [...new Set([action?.query, ...list(action?.queries)].filter(nonempty))];
    const completed = !item.error && (item.status === undefined || item.status === 'completed')
      && ['search', 'open_page', 'other', 'find_in_page'].includes(action?.type);
    const evidence = results.map((result) => ({
      url: result?.url ?? '', title: result?.title ?? '', ref: result?.ref_id ?? '',
      kind: completed ? classifyResult(result) : '操作未成功',
      lines: nonempty(result?.snippet) && /^Total lines:\s*\d+$/i.test(result.snippet.trim()) ? result.snippet.trim() : '',
    }));
    const pageResults = evidence.filter(({ kind }) => kind === '正文');
    if (action?.type === 'search' && queries.length && evidence.some(({ kind }) => kind === '检索摘要')) searches.push(at);
    for (const url of new Set(pageResults.map((result) => result.url))) opened.push({ url, at });
    events.push({ at, type: action?.type ?? 'unknown', queries, target: action?.url ?? '',
      results: evidence,
      searched: searches.at(-1) === at, opened: pageResults.length > 0 });
  }
  return { events, searches, opened, web, turnEnd, lastMessage };
}

export function reviewCard(card, resultText, eventsText, readErrors = []) {
  const resultFile = `${auditPath}/${card.id}.json`;
  const eventsFile = `${auditPath}/${card.id}.events`;
  const issues = [...readErrors];
  const issue = (level, code, message, ...locations) => issues.push({ level, code, message, locations });
  const timeline = readTimeline(eventsText, eventsFile, issue);
  const references = siteReferences(card);
  let result;
  if (resultText === undefined) issue('pending', 'missing-result', '尚无结果文件', resultFile);
  else {
    try { result = decode(resultText); }
    catch { issue('pending', 'invalid-result', '结果文件无法解析，可能仍在写入', resultFile); }
  }
  const validResult = result?.id === card.id && verdicts.includes(result.verdict)
    && Array.isArray(result.checks) && typeof result.action === 'string';
  if (result && result.id !== card.id) {
    issue('conflict', 'id-mismatch', `结果 ID ${String(result.id)} 与基线 ID ${card.id} 不一致`, `${resultFile}#/id`);
  } else if (resultText !== undefined && !validResult && !issues.some(({ code }) => code === 'invalid-result')) {
    issue('pending', 'invalid-result', '结果缺少有效的 ID、裁决、检查项或建议', resultFile);
  }
  if (eventsText === undefined || !timeline.turnEnd || !timeline.lastMessage || timeline.turnEnd <= timeline.lastMessage.lineNumber) {
    issue('pending', 'incomplete-events', '日志缺失或尚无完整的最终回复', eventsFile);
  }
  const last = timeline.lastMessage;
  const precedingWeb = timeline.web.filter(({ lineNumber }) => !last || lineNumber < last.lineNumber);
  if (precedingWeb.length !== timeline.web.length) issue('pending', 'late-web', '存在最终回复之后的网页操作', eventsFile);
  if (validResult && last && timeline.turnEnd > last.lineNumber) {
    try {
      const reply = decode(last.text);
      const submitted = { id: result.id, verdict: result.verdict, checks: result.checks, action: result.action };
      const logged = { id: reply?.id, verdict: reply?.verdict, checks: reply?.checks, action: reply?.action };
      for (const key of Object.keys(submitted)) {
        if (!isDeepStrictEqual(submitted[key], logged[key])) {
          issue('conflict', 'reply-mismatch', `结果的 ${key} 与最终日志回复不一致`, `${resultFile}#/${key}`, last.at);
        }
      }
    } catch {
      issue('pending', 'invalid-reply', '最终日志回复无法解析为结果 JSON', last.at);
    }
    if (!Array.isArray(result.actions)) {
      issue('pending', 'missing-actions', '结果缺少网页操作副本', `${resultFile}#/actions`);
    } else if (!isDeepStrictEqual(result.actions, precedingWeb.map(({ action }) => action ?? null))) {
      issue('conflict', 'actions-mismatch', '结果操作列表与日志不一致', `${resultFile}#/actions`, ...precedingWeb.map(({ at }) => at), last.at);
    }
  }
  const preceding = new Set(precedingWeb.map(({ at }) => at));
  const searched = timeline.searches.filter((at) => preceding.has(at));
  const opened = timeline.opened.filter(({ at }) => preceding.has(at));
  if (!searched.length) issue('pending', 'search-unverified', '未记录带有效结果的已完成检索', eventsFile);
  if (!opened.length) issue('pending', 'open-unverified', '未记录可核对 URL 的有效网页正文', eventsFile);

  const checks = list(result?.checks).map((check, index) => {
    const at = `${resultFile}#/checks/${index}`;
    const field = nonempty(check?.field) ? check.field : '';
    const normalized = field.normalize('NFKC').replace(/^[1-5]\s*[.、)．:：]?\s*/, '').replace(/[\s/／、]/g, '');
    const dimension = dimensions.find(([name, pattern]) => name === normalized || pattern.test(normalized))?.[0] ?? null;
    const urls = citedUrls(check?.source);
    const resultValue = checkResults.includes(check?.result) ? check.result : null;
    const finding = typeof check?.finding === 'string' ? check.finding : '';
    const location = typeof check?.location === 'string' ? check.location : '';
    if (!dimension || !resultValue) issue('pending', 'unknown-check', '检查项字段或判定无法识别', at);
    if (resultValue === 'conflict') issue('conflict', 'reported-conflict', finding || 'Luna 报告事实冲突', at);
    if (resultValue === 'insufficient') issue('pending', 'insufficient', 'Luna 报告证据不足', at);
    if (urls.length !== 1 || !nonempty(location) || !nonempty(finding)) {
      issue('pending', 'incomplete-citation', '检查项需要单一来源 URL、来源位置及具体发现', at);
    }
    const sources = urls.map((url) => {
      const key = pageKey(url);
      const openedAt = opened.filter((entry) => pageKey(entry.url) === key).map(({ at: line }) => line);
      const site = references.filter((ref) => pageKey(ref.url) === key);
      if (!openedAt.length) issue('pending', 'source-not-opened', `未能证实打开此来源 ${url}`, `${at}/source`, eventsFile);
      if (!site.length) issue('pending', 'source-not-on-card', `基线找不到对应来源 ${url}`, `${at}/source`, `${baselinePath}#${card.id}`);
      return { url, openedAt, site };
    });
    return { at, field, dimension, result: resultValue, finding, location, source: check?.source ?? '', sources,
      evidenced: Boolean(dimension && resultValue === 'supported' && nonempty(location) && nonempty(finding)
        && sources.length === 1 && sources[0].openedAt.length && sources[0].site.length) };
  });

  const missingDimensions = [];
  const unevidencedDimensions = [];
  for (const [dimension] of dimensions) {
    const matches = checks.filter((check) => check.dimension === dimension);
    if (!matches.length) missingDimensions.push(dimension);
    if (matches.length !== 1 || !matches[0].evidenced) unevidencedDimensions.push(dimension);
    if (matches.length > 1) {
      const outcomes = new Set(matches.map((check) => check.result).filter(Boolean));
      issue(outcomes.size > 1 ? 'conflict' : 'pending', 'duplicate-dimension', `检查项重复：${dimension}`, ...matches.map(({ at }) => at));
    }
  }
  if (validResult && missingDimensions.length) {
    issue('pending', 'missing-dimensions', `缺少检查项：${missingDimensions.join('、')}`, `${resultFile}#/checks`);
  }
  const verdict = verdicts.includes(result?.verdict) ? result.verdict : null;
  const conflicts = checks.filter((check) => check.result === 'conflict');
  const insufficient = checks.filter((check) => check.result === 'insufficient');
  const allClaimedSupported = !missingDimensions.length && checks.length === dimensions.length
    && checks.every((check) => check.result === 'supported');
  if (verdict === 'conflict') issue('conflict', 'reported-verdict', 'Luna 总体裁决报告冲突', `${resultFile}#/verdict`);
  if (verdict === 'partial' || verdict === 'unreachable') {
    issue('pending', 'unresolved-verdict', `Luna 总体裁决为 ${verdict}`, `${resultFile}#/verdict`);
  }
  if ((conflicts.length && verdict && verdict !== 'conflict') || (verdict === 'conflict' && !conflicts.length)
    || (verdict === 'supported' && insufficient.length)
    || (['partial', 'unreachable'].includes(verdict) && allClaimedSupported)) {
    issue('conflict', 'inconsistent-verdict', '总体裁决与逐项判定不一致', `${resultFile}#/verdict`,
      ...(allClaimedSupported ? checks : [...conflicts, ...insufficient]).map(({ at }) => at));
  }
  const status = issues.some(({ level }) => level === 'conflict') ? 'conflict'
    : !validResult ? 'uncovered' : issues.length ? 'pending' : 'documented';
  return { id: card.id, name: card.name ?? card.id, version: card.version ?? '', status, verdict,
    resultAvailable: validResult, action: result?.action ?? '', checkedAt: result?.checkedAt ?? '', searched, opened,
    hasEvents: eventsText !== undefined, webCount: precedingWeb.length,
    missingDimensions, unevidencedDimensions, checks, issues, events: timeline.events };
}

const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function renderRow(row) {
  const issues = row.issues.map(({ message, locations }) => `<li>${escape(message)} <small>${escape(locations.join(' · '))}</small></li>`).join('');
  const checks = row.checks.map((check) => `<li><strong>${escape(check.dimension ?? check.field)} · ${escape(check.result ?? '未识别')}</strong>
    <p>${escape(check.finding)}</p><p>${escape(check.source)} · ${escape(check.location)}</p>
    ${check.sources.map(({ url, openedAt, site }) => `<p>${escape(url)}<br>打开：${escape(openedAt.join('、') || '未证实')}<br>基线：${escape(site.map(({ path, url: siteUrl }) => `${path} ${siteUrl}`).join('、') || '无对应')}</p>`).join('')}</li>`).join('');
  const events = row.events.map((event) => `<li>${escape(event.at)} · ${escape(event.type)}${event.searched ? ' · 有检索结果' : ''}${event.opened ? ' · 已打开' : ''}
    <p>${escape([event.target, ...event.queries].filter(Boolean).join(' · '))}</p>
    <p>${escape(event.results.map(({ title, url, ref, kind, lines }) => [ref, kind, lines, title, url].filter(Boolean).join(' ')).join('\n'))}</p></li>`).join('');
  return `<details class="card" id="card-${escape(row.id)}" data-status="${row.status}" data-issues="${escape(row.issues.map(({ code }) => code).join(' '))}">
    <summary><strong>${escape(row.name)}</strong> <span>${escape(row.id)}</span> <b>${statusNames[row.status]}</b></summary>
    <section><p>${escape(row.version)}</p><p>Luna 裁决 ${escape(row.verdict ?? '无')} · ${escape(row.checkedAt)}${row.action ? ` · ${escape(row.action)}` : ''}</p>
    <p>有效检索 ${row.searched.length} 次 · 成功打开 ${new Set(row.opened.map(({ url }) => pageKey(url))).size} 个页面 · 缺证检查项 ${escape(row.unevidencedDimensions.join('、') || '无')}</p>
    ${issues ? `<h3>冲突与待复核</h3><ul>${issues}</ul>` : ''}${checks ? `<h3>逐项证据</h3><ol>${checks}</ol>` : ''}
    ${events ? `<details><summary>原始网页操作位置</summary><ol>${events}</ol></details>` : ''}</section></details>`;
}

function renderHtml(rows, summary) {
  const script = `const rows = [...document.querySelectorAll('.card')];
const searchable = rows.map((row) => row.textContent.toLowerCase());
const search = document.querySelector('#search');
const status = document.querySelector('#status');
const issue = document.querySelector('#issue');
function filter() {
  const terms = search.value.toLowerCase().trim().split(/\\s+/).filter(Boolean);
  let visible = 0;
  rows.forEach((row, index) => {
    row.hidden = Boolean((status.value && row.dataset.status !== status.value)
      || (issue.value && !row.dataset.issues.split(' ').includes(issue.value))
      || !terms.every((term) => searchable[index].includes(term)));
    if (!row.hidden) visible++;
  });
  document.querySelector('#count').textContent = '显示 ' + visible + ' / ' + rows.length + ' 张';
}
search.addEventListener('input', filter);
status.addEventListener('change', filter);
issue.addEventListener('change', filter);
const initial = rows.find((row) => '#' + row.id === location.hash);
if (initial) initial.open = true;`;
  const hash = createHash('sha256').update(script).digest('base64');
  return `<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>联网核查证据复核</title>
<style>
body{font:16px/1.6 system-ui,sans-serif;color:#172537;background:#f5f7fa;margin:0 auto;padding:1rem;max-width:75rem}
h1{margin:.3rem 0} header p{max-width:62rem} .filters{display:flex;gap:.8rem;flex-wrap:wrap;align-items:end;margin:1rem 0}
label{display:grid;gap:.15rem} input,select{font:inherit;padding:.4rem;border:1px solid #6a7687;border-radius:.3rem;background:white;color:inherit;max-width:90vw}
.card{margin:.55rem 0;border:1px solid #ccd5e0;background:white;border-radius:.4rem;overflow-wrap:anywhere} summary{cursor:pointer;padding:.65rem}
summary b{float:right;margin-left:.5rem} summary span,small{color:#4c586a} section{padding:0 1rem 1rem} li p{white-space:pre-line;margin:.25rem 0}
li{margin:.4rem 0} .card[data-status=conflict] b{color:#9e221d} .card[data-status=documented] b{color:#216249}
</style>
<header><h1>联网核查证据复核</h1><p>快照生成于 ${escape(summary.generatedAt)}。本报告核对 Luna 的本地操作和引用记录。证据链齐全仍需人工核实发现、来源权威性和许可结论。</p>
<p>${Object.entries(statusNames).map(([key, label]) => `${label} ${summary.statusCounts[key]}`).join(' · ')}</p>
<p>有检索 ${summary.searchedCount} 张 · 有正文 ${summary.openedCount} 张 · 已有日志但无有效正文 ${summary.noBodyCount} 张 · 缺日志 ${summary.missingEventsCount} 张</p>
<p>按每条结果的 view 引用、正行数与返回 URL 核对页面。搜索摘要不算正文。忽略锚点及末尾斜杠，保留查询参数。正文记录只能证明工具返回了页面，无法证明每项结论。</p>
<details><summary>已有日志但无有效正文的 ID</summary><p>${escape(summary.noBodyIds.join('、') || '无')}</p></details></header>
<main><div class="filters"><label>搜索<input id="search" type="search" placeholder="卡片、来源或发现"></label>
<label>复核状态<select id="status"><option value="">全部</option>${Object.entries(statusNames).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</select></label>
<label>问题类型<select id="issue"><option value="">全部</option>${Object.entries(summary.issueCounts).map(([code, count]) => `<option value="${escape(code)}">${escape(summary.issueLabels[code])}（${count}）</option>`).join('')}</select></label></div>
<p id="count" role="status">显示 ${rows.length} / ${rows.length} 张</p>${rows.map(renderRow).join('\n')}</main>
<script>${script}</script></html>\n`;
}

export function webSummary(rows) {
  const groups = {
    searched: (row) => row.searched.length > 0,
    opened: (row) => row.opened.length > 0,
    noBody: (row) => row.hasEvents && !row.opened.length,
    missingEvents: (row) => !row.hasEvents,
    noWeb: (row) => row.hasEvents && !row.webCount,
    openedWithoutSearch: (row) => row.opened.length > 0 && !row.searched.length,
    searchWithoutBody: (row) => row.searched.length > 0 && !row.opened.length,
    unverifiedSource: (row) => row.issues.some(({ code }) => code === 'source-not-opened'),
  };
  const summary = {};
  for (const [key, matches] of Object.entries(groups)) {
    const ids = rows.filter(matches).map(({ id }) => id);
    summary[key + 'Count'] = ids.length;
    summary[key + 'Ids'] = ids;
  }
  return summary;
}

function collectReport() {
  const baseline = decode(readFileSync(baselinePath, 'utf8'));
  if (!Array.isArray(baseline) || !baseline.length) throw new Error('基线必须是非空数组');
  const ids = new Set();
  for (const card of baseline) {
    if (typeof card?.id !== 'string' || !/^[a-z0-9][a-z0-9_-]*$/i.test(card.id) || ids.has(card.id.toLowerCase())) {
      throw new Error(`基线含非法或重复 ID ${String(card?.id)}`);
    }
    ids.add(card.id.toLowerCase());
  }
  const capturedAt = new Date().toISOString();
  let auditFiles;
  try { auditFiles = readdirSync(auditPath, { withFileTypes: true }); }
  catch (error) { if (error.code !== 'ENOENT') throw error; auditFiles = []; }
  const files = new Map(auditFiles.filter(({ name }) => /\.(json|events)$/.test(name)).map((entry) => [entry.name, entry]));
  const rows = baseline.map((card) => {
    const errors = [];
    const read = (extension) => {
      const name = `${card.id}.${extension}`;
      const entry = files.get(name);
      if (!entry) return undefined;
      const path = `${auditPath}/${name}`;
      try {
        if (!entry.isFile() || !lstatSync(path).isFile()) throw new Error('非常规文件');
        return readFileSync(path, 'utf8');
      } catch (error) {
        errors.push({ level: 'pending', code: 'unreadable-file', message: `输入文件读取失败（${error.code ?? error.message}）`, locations: [path] });
        return undefined;
      }
    };
    return reviewCard(card, read('json'), read('events'), errors);
  });
  const statusCounts = Object.fromEntries(Object.keys(statusNames).map((status) => [status, rows.filter((row) => row.status === status).length]));
  const issueCounts = {};
  const labels = {};
  for (const row of rows) {
    for (const { code, message } of row.issues) {
      issueCounts[code] = (issueCounts[code] ?? 0) + 1;
      labels[code] ??= message.split(/[：：（]/)[0];
    }
  }
  const issueLabels = { ...labels, 'id-mismatch': 'ID 不一致', 'reported-conflict': 'Luna 报告逐项冲突',
    'source-not-opened': '来源打开未证实', 'source-not-on-card': '来源缺少基线对应', 'reply-mismatch': '最终回复不一致',
    'missing-dimensions': '缺少检查项', 'duplicate-dimension': '检查项重复', 'unresolved-verdict': 'Luna 裁决待复核' };
  const baselineIds = new Set(baseline.map(({ id }) => id));
  const summary = { generatedAt: new Date().toISOString(), capturedAt, baselinePath, auditPath, total: rows.length,
    statusCounts, issueCounts, issueLabels, resultCount: rows.filter(({ resultAvailable }) => resultAvailable).length,
    ...webSummary(rows),
    uncoveredIds: rows.filter(({ resultAvailable }) => !resultAvailable).map(({ id }) => id),
    incompleteEvidenceIds: rows.filter((row) => !row.resultAvailable || !row.searched.length || !row.opened.length || row.unevidencedDimensions.length).map(({ id }) => id),
    conflicts: rows.flatMap(({ id, issues }) => issues.filter(({ level }) => level === 'conflict').map((issue) => ({ id, ...issue }))),
    otherFiles: [...files.keys()].filter((file) => !baselineIds.has(file.replace(/\.(json|events)$/, ''))).sort(),
    cards: rows.map(({ id, status, verdict, resultAvailable, hasEvents, webCount, searched, opened, missingDimensions, unevidencedDimensions, issues }) =>
      ({ id, status, verdict, resultAvailable, hasEvents, webCount, searched, opened, missingDimensions, unevidencedDimensions, issues })) };
  return { rows, summary };
}

function writeReport(html, summary) {
  let directory = '.';
  for (const segment of outputPath.split('/')) {
    directory = join(directory, segment);
    try { mkdirSync(directory); }
    catch (error) { if (error.code !== 'EEXIST') throw error; }
    if (!lstatSync(directory).isDirectory()) throw new Error(`输出目录必须是真实目录 ${directory}`);
  }
  for (const [name, body] of [['index.html', html], ['summary.json', JSON.stringify(summary, null, 2) + '\n']]) {
    const output = join(directory, name);
    const temporary = join(directory, `.${name}.${randomUUID()}.tmp`);
    try {
      const existing = lstatSync(output, { throwIfNoEntry: false });
      if (existing && !existing.isFile()) throw new Error(`输出目标必须是常规文件 ${output}`);
      writeFileSync(temporary, body, { flag: 'wx' });
      renameSync(temporary, output);
    } finally {
      rmSync(temporary, { force: true });
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { rows, summary } = collectReport();
  if (process.argv.includes('--ids')) {
    console.log(JSON.stringify(webSummary(rows), null, 2));
  } else {
    const readOnly = process.env.REVIEW_AUDIT_READ_ONLY === '1';
    if (!readOnly) writeReport(renderHtml(rows, summary), summary);
    console.log(`已扫描 ${summary.total} 张卡，读取有效结果 ${summary.resultCount} 份，${readOnly ? '只读核查' : '报告见 ' + outputPath}`);
    console.log(`有检索 ${summary.searchedCount}，有正文 ${summary.openedCount}，其中缺检索 ${summary.openedWithoutSearchCount}，缺日志 ${summary.missingEventsCount}`);
    console.log(`已有日志但无有效正文 ${summary.noBodyCount}，ID ${summary.noBodyIds.join('、') || '无'}`);
    console.log(`其中无网页操作 ${summary.noWebCount}，ID ${summary.noWebIds.join('、') || '无'}`);
  }
}
