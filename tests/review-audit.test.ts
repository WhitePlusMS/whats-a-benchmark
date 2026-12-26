import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, type TestContext } from 'node:test';
import { chromium } from 'playwright-core';

const cli = resolve('scripts/review-audit.mjs');
const input = '.scratch/full/audit';
const output = 'docs/schema-phase-0/full-audit';
const source = 'https://example.org/official?version=2';
const unknownSource = 'https://example.org/official?version=3';
const search = { type: 'search', queries: ['Demo version 2'] };
const open = { type: 'open_page', url: source };
const item = (type: string, data: object) => ({ type: 'item.completed', item: { type, ...data } });
const searchEvent = item('web_search', { action: search, results: [
  { type: 'text_result', url: source, snippet: 'Search excerpt', ref_id: 'turn0search0' },
] });
const pageResult = { type: 'text_result', url: source, title: 'Official manual', snippet: 'Total lines: 24', ref_id: 'turn1view0' };
const openEvent = item('web_search', { action: open, results: [pageResult] });
const finding = '第 2 版与基线一致';
const checks = ['身份版本', '任务输入输出', '规模/划分', '评分协议与方向', '案例来源及许可'].map((field) =>
  ({ field, result: 'supported', source: `${source}#manual`, location: '第 3 节', finding }));

interface Issue {
  code: string;
  locations: string[];
}

interface Summary {
  total: number;
  resultCount: number;
  statusCounts: Record<string, number>;
  uncoveredIds: string[];
  incompleteEvidenceIds: string[];
  conflicts: ({ id: string } & Issue)[];
  otherFiles: string[];
  cards: { id: string; status: string; searched: string[]; opened: { url: string; at: string }[];
    missingDimensions: string[]; unevidencedDimensions: string[]; issues: Issue[] }[];
}

async function put(root: string, path: string, content: string) {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

async function fixture(context: TestContext, ids: string[]) {
  const root = await mkdtemp(join(tmpdir(), 'review-audit-'));
  context.after(() => rm(root, { recursive: true, force: true }));
  const baseline = ids.map((id) => ({ id, name: id === 'valid' ? '<img src=x onerror=alert(1)> 核查测试' : id,
    officialDefinition: { sourceUrls: [source] }, metric: { sourceUrls: [source] } }));
  await put(root, '.scratch/full/baseline.json', '\uFEFF' + JSON.stringify(baseline));
  return root;
}

async function audit(root: string, id: string, options: { checks?: typeof checks; verdict?: string; events?: typeof openEvent[];
  actions?: object[]; reply?: object; resultId?: string; incomplete?: boolean } = {}) {
  const result = { id: options.resultId ?? id, checks: options.checks ?? checks, verdict: options.verdict ?? 'supported',
    action: '人工复核 </script><script>globalThis.injected=true</script>' };
  const events = [
    { type: 'turn.started' },
    ...(options.events ?? [searchEvent, openEvent]),
    item('agent_message', { text: JSON.stringify(options.reply ? { ...result, ...options.reply } : result) }),
    ...(options.incomplete ? [] : [{ type: 'turn.completed' }]),
  ].map((event) => JSON.stringify(event)).join('\r\n');
  await put(root, `${input}/${id}.events`, events);
  await put(root, `${input}/${id}.json`, JSON.stringify({ ...result, actions: options.actions ?? [search, open] }));
}

function run(root: string) {
  return spawnSync(process.execPath, [cli], { cwd: root, encoding: 'utf8' });
}

async function generate(root: string): Promise<Summary> {
  const execution = run(root);
  assert.equal(execution.status, 0, execution.stderr);
  return JSON.parse(await readFile(join(root, output, 'summary.json'), 'utf8')) as Summary;
}

test('preserves baseline order, acceptance boundaries and conflict locations without changing inputs', async (context) => {
  const root = await fixture(context, ['valid', 'missing', 'broken', 'duplicate', 'wrong-id', 'mismatch']);
  await audit(root, 'valid');
  await put(root, `${input}/only-outside.json`, '{}');
  await put(root, `${input}/broken.events`, '{"type":"turn.started"}\n{"type":');
  await put(root, `${input}/broken.json`, '{');
  await audit(root, 'duplicate', { checks: [...checks.slice(0, 4), { ...checks[0], result: 'conflict' }] });
  await audit(root, 'wrong-id', { resultId: 'valid' });
  await audit(root, 'mismatch', { reply: { verdict: 'partial' }, actions: [open] });

  const originals = await Promise.all((await readdir(join(root, input))).map(async (name) =>
    [name, await readFile(join(root, input, name))] as const));
  const summary = await generate(root);
  assert.equal(summary.total, 6);
  assert.equal(summary.resultCount, 3);
  assert.deepEqual(summary.statusCounts, { uncovered: 2, conflict: 3, pending: 0, documented: 1 });
  assert.deepEqual(summary.uncoveredIds, ['missing', 'broken', 'wrong-id']);
  assert.deepEqual(summary.incompleteEvidenceIds, ['missing', 'broken', 'duplicate', 'wrong-id']);
  assert.deepEqual(summary.otherFiles, ['only-outside.json']);
  assert.deepEqual(summary.cards.map(({ id }) => id), ['valid', 'missing', 'broken', 'duplicate', 'wrong-id', 'mismatch']);
  assert.deepEqual(summary.cards[0].searched, [`${input}/valid.events:2`]);
  assert.deepEqual(summary.cards[0].opened, [{ url: source, at: `${input}/valid.events:3` }]);
  assert.deepEqual(summary.cards[3].missingDimensions, ['案例来源与许可']);
  assert.ok(summary.cards[2].issues.some(({ code, locations }) => code === 'invalid-event' && locations[0].endsWith('.events:2')));
  assert.ok(summary.conflicts.some(({ id, code, locations }) => id === 'duplicate' && code === 'duplicate-dimension'
    && locations[0].endsWith('#/checks/0') && locations[1].endsWith('#/checks/4')));
  assert.ok(summary.conflicts.some(({ code }) => code === 'inconsistent-verdict'));
  assert.ok(summary.conflicts.some(({ id, code, locations }) => id === 'mismatch' && code === 'reply-mismatch'
    && locations[1].endsWith('.events:4')));
  assert.ok(summary.conflicts.some(({ id, code }) => id === 'mismatch' && code === 'actions-mismatch'));
  for (const [name, body] of originals) assert.deepEqual(await readFile(join(root, input, name)), body);
  assert.deepEqual(await readdir(join(root, input)), originals.map(([name]) => name));
  assert.deepEqual(await readdir(join(root, output)), ['index.html', 'summary.json']);
});

test('requires search, actual page results, a matching site URL and five distinct evidenced checks', async (context) => {
  const root = await fixture(context, ['failed', 'other', 'new-url', 'incomplete', 'claimed']);
  const failed = { type: 'open_page', url: source };
  const other = { type: 'other' };
  const emptySearch = { type: 'search', queries: ['   '] };
  await audit(root, 'failed', { events: [searchEvent, item('web_search', {
    action: failed, results: [{ type: 'text_result', title: 'Internal Error' }, { ...pageResult, ref_id: 'turn2search0' }],
  })] });
  await audit(root, 'other', { events: [searchEvent, item('web_search', { action: other, results: [pageResult] })], actions: [search, other] });
  const alternateOpen = { type: 'open_page', url: unknownSource };
  await audit(root, 'new-url', { checks: checks.map((check) => ({ ...check, source: unknownSource })),
    events: [searchEvent, item('web_search', { action: alternateOpen, results: [{ ...pageResult, url: unknownSource }] })],
    actions: [search, alternateOpen] });
  await audit(root, 'incomplete', { incomplete: true });
  await audit(root, 'claimed', { events: [item('web_search', { action: emptySearch, results: [pageResult] }), openEvent],
    actions: [emptySearch, open], checks: checks.map((check) => ({ ...check, location: '' })) });
  const summary = await generate(root);
  assert.equal(summary.statusCounts.pending, 4);
  assert.equal(summary.statusCounts.documented, 1);
  // The CLI labels a batch as "other". Only its successful view result carries the page evidence.
  assert.deepEqual(summary.cards.slice(0, 2).map(({ opened }) => opened.length), [0, 1]);
  assert.equal(summary.cards[1].status, 'documented');
  assert.equal(summary.cards[1].opened[0].url, source);
  assert.ok(summary.cards[2].issues.some(({ code }) => code === 'source-not-on-card'));
  assert.equal(summary.cards[2].unevidencedDimensions.length, 5);
  assert.ok(summary.cards[3].issues.some(({ code }) => code === 'incomplete-events'));
  assert.ok(summary.cards[4].issues.some(({ code }) => code === 'search-unverified'));
  assert.equal(summary.cards[4].unevidencedDimensions.length, 5);
});

test('renders self-contained escaped HTML and supports offline filtering in Chromium when configured', async (context) => {
  const root = await fixture(context, ['valid', 'missing']);
  await audit(root, 'valid');
  await generate(root);
  const file = join(root, output, 'index.html');
  const html = await readFile(file, 'utf8');
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(html, /&lt;\/script&gt;&lt;script&gt;globalThis\.injected=true/);
  assert.match(html, /default-src 'none'; script-src 'sha256-/);
  assert.equal([...html.matchAll(/<script(?:\s|>)/g)].length, 1);
  const executablePath = process.env.REVIEW_AUDIT_CHROMIUM;
  if (!executablePath) {
    context.diagnostic('未配置 REVIEW_AUDIT_CHROMIUM，完成静态 HTML 检查');
    return;
  }
  const browser = await chromium.launch({ executablePath });
  context.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  const networkRequests: string[] = [];
  page.on('request', (request) => { if (/^https?:/.test(request.url())) networkRequests.push(request.url()); });
  await page.goto(`${pathToFileURL(file).href}#card-valid`);
  assert.equal(await page.locator('#card-valid').getAttribute('open'), '');
  await page.locator('#search').fill('第 2 版');
  assert.equal(await page.locator('#count').textContent(), '显示 1 / 2 张');
  await page.locator('#status').selectOption('uncovered');
  assert.equal(await page.locator('#count').textContent(), '显示 0 / 2 张');
  await page.locator('#search').clear();
  await page.locator('#issue').selectOption('missing-result');
  assert.equal(await page.locator('#count').textContent(), '显示 1 / 2 张');
  assert.equal(await page.locator('.card:visible').getAttribute('id'), 'card-missing');
  assert.deepEqual(networkRequests, []);
});

test('rejects duplicate baseline IDs before writing a report', async (context) => {
  const root = await fixture(context, ['valid', 'VALID']);
  const execution = run(root);
  assert.notEqual(execution.status, 0);
  assert.match(execution.stderr, /重复 ID/);
  await assert.rejects(readFile(join(root, output, 'index.html')), { code: 'ENOENT' });
});
