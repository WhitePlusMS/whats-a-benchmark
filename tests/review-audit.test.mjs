import assert from 'node:assert/strict';
import test from 'node:test';
import { reviewCard, webSummary } from '../scripts/review-audit.mjs';

const paper = 'https://arxiv.org/abs/2110.14168';
const manual = 'https://example.org/manual?version=2';
const card = { id: 'gsm8k', sources: [{ url: paper }, { url: manual }] };
const fields = ['身份与版本', '任务输入输出', '规模与划分', '评分协议与方向', '案例来源与许可'];
const checks = fields.map((field) => ({
  field, source: paper + '#abstract', location: 'Abstract', finding: '研究对象为 GSM8K', result: 'supported',
}));
const view = { type: 'text_result', domain: 'arxiv.org', ref_id: 'turn1view0',
  title: 'Training Verifiers to Solve Math Word Problems', snippet: 'Total lines: 228', url: paper };
const excerpt = { ...view, ref_id: 'turn0academia12', snippet: 'We introduce GSM8K, a dataset of math word problems.' };
const item = (action, ...results) => ({ type: 'item.completed', item: { type: 'web_search', action, results } });
const query = { type: 'search', queries: ['GSM8K original paper'] };
const search = item(query, excerpt);
const batch = (...results) => item({ type: 'other' }, ...results);
const open = (...results) => item({ type: 'open_page', url: paper }, ...results);
const failed = { type: 'text_result', ref_id: 'turn1view1', title: 'Internal Error' };

function review(operations, options = {}) {
  const baseline = options.card ?? card;
  const reply = { id: baseline.id, checks, verdict: 'supported', action: '核查原始资料', ...options.reply };
  const result = { ...reply, model: 'gpt-6-luna', actions: operations.filter((e) => e.type === 'item.completed')
    .map((e) => e.item.action), ...options.result };
  const events = [{ type: 'turn.started' }, ...operations,
    { type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(reply) } },
    ...(options.late ?? []), ...(options.incomplete ? [] : [{ type: 'turn.completed' }])];
  return reviewCard(baseline, JSON.stringify(result), events.map((event) => JSON.stringify(event)).join('\r\n'));
}

test('GSM8K 批量 other 按每个 view 记 URL、日志行号，跳过失败结果并保留部分裁决', () => {
  const second = { ...view, domain: 'example.org', url: manual, ref_id: 'turn1view2', snippet: 'Total lines: 474' };
  const partial = checks.map((check, index) => index === 4 ? { ...check, source: manual, result: 'insufficient' } : check);
  const row = review([search, batch(view, failed, second)], { reply: { checks: partial, verdict: 'partial' } });
  assert.deepEqual(row.searched, ['.scratch/full/audit/gsm8k.events:2']);
  assert.deepEqual(row.opened, [paper, manual].map((url) => ({ url, at: '.scratch/full/audit/gsm8k.events:3' })));
  assert.deepEqual(row.unevidencedDimensions, [fields[4]]);
  assert.equal(row.status, 'pending');
  assert.equal(row.checks[4].evidenced, false);
  assert.ok(row.issues.some(({ code }) => code === 'unresolved-verdict'));
});

test('search 混合返回、open_page 批量结果按各自 URL 判断，单纯打开不能代替检索', () => {
  const extra = { ...view, ref_id: 'turn1view2', url: manual };
  for (const operations of [[item(query, excerpt, view)], [search, open(view, extra)], [search, batch(view)]]) {
    const row = review(operations);
    assert.equal(row.status, 'documented');
    assert.equal(row.searched.length, 1);
    assert.deepEqual(row.opened.map(({ url }) => url), operations[1]?.item.action.type === 'open_page' ? [paper, manual] : [paper]);
  }
  for (const operation of [batch(view), item(query, view), item({ type: 'search', query: ' ' }, excerpt, view)]) {
    const row = review([operation]);
    assert.equal(row.opened.length, 1);
    assert.equal(row.searched.length, 0);
    assert.equal(row.status, 'pending');
  }
});

test('摘要、无效引用、空正文、错误页、拦截页和未完成操作均不可作正文', () => {
  const invalid = [failed, excerpt, null, { ...view, type: 'image_result' },
    ...['turn0search1', 'turn1academia2', 'turn1view0x', 'view1', '', undefined].map((ref_id) => ({ ...view, ref_id })),
    ...['Total lines: 0', 'Total lines: -1', 'Total lines: 9 extra', '摘要', '', undefined].map((snippet) => ({ ...view, snippet })),
    ...['Internal Error', 'HTTP 403', '404 Not Found', 'Just a moment...', 'Verifying your browser | OpenReview',
      'Redirecting…', 'Access denied', 'Bad Gateway'].map((title) => ({ ...view, title })),
    ...['', 'file:///tmp/source', 'https://user:password@example.org', undefined].map((url) => ({ ...view, url })),
    { ...view, status: 'failed' }, { ...view, status_code: 502 }];
  const started = { ...batch(view), type: 'item.started' };
  const rejected = batch(view);
  rejected.item.status = 'failed';
  const row = review([search, started, rejected, batch(...invalid), open(...invalid)]);
  assert.deepEqual(row.opened, []);
  assert.equal(row.status, 'pending');
  assert.deepEqual(row.unevidencedDimensions, fields);
});

test('请求目标、错版本、站外来源和多 URL 均不能替代每一项的唯一证据', () => {
  const other = manual.replace('version=2', 'version=3');
  const row = review([search, open(failed, { ...view, url: other, ref_id: 'turn1view1' })]);
  assert.ok(!row.opened.some(({ url }) => url === paper));
  assert.equal(row.status, 'pending');
  for (const source of [other, manual, paper + '；' + manual]) {
    const edited = checks.map((check, i) => i === 1 ? { ...check, source } : check);
    const audited = review([search, batch(view, { ...view, url: other, ref_id: 'turn1view1' })], { reply: { checks: edited } });
    assert.equal(audited.status, 'pending');
    assert.deepEqual(audited.unevidencedDimensions, [fields[1]]);
  }
});

test('最终回复后的打开、缺维度、重复维度、未结束和不一致记录不能通过', () => {
  const late = review([search], { late: [batch(view)] });
  assert.equal(late.opened.length, 0);
  assert.equal(late.status, 'pending');
  const operations = [search, batch(view)];
  for (const options of [{ incomplete: true }, { reply: { checks: checks.slice(1) } },
    { reply: { checks: [...checks, checks[0]] } }, { reply: { checks: checks.map((check) => ({ ...check, location: '' })) } }]) {
    assert.equal(review(operations, options).status, 'pending');
  }
  assert.equal(review(operations, { result: { actions: [] } }).status, 'conflict');
  assert.equal(review(operations, { result: { action: '不同回复' } }).status, 'conflict');
});

test('按基线 ID 统计检索、正文与缺失，区分无日志、无操作和仅摘要', () => {
  const rows = [
    review([search, batch(view), batch(view)]),
    review([search, open(failed)], { card: { ...card, id: 'only-search' } }),
    review([batch(view)], { card: { ...card, id: 'only-body' } }),
    review([], { card: { ...card, id: 'no-web' } }),
    reviewCard({ id: 'missing' }),
  ];
  const summary = webSummary(rows);
  assert.deepEqual(summary.searchedIds, ['gsm8k', 'only-search']);
  assert.deepEqual(summary.openedIds, ['gsm8k', 'only-body']);
  assert.deepEqual(summary.noBodyIds, ['only-search', 'no-web']);
  assert.deepEqual(summary.noWebIds, ['no-web']);
  assert.deepEqual(summary.missingEventsIds, ['missing']);
  assert.deepEqual(summary.searchWithoutBodyIds, ['only-search']);
  assert.deepEqual(summary.openedWithoutSearchIds, ['only-body']);
  for (const [name, ids] of Object.entries(summary).filter(([name]) => name.endsWith('Ids'))) {
    assert.equal(summary[name.replace(/Ids$/, 'Count')], ids.length);
  }
});
