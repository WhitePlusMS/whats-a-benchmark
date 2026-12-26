import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { explainDifferences, renderOverview } from '../scripts/migration-overview.mjs';

test('只解释真实同名别名移除，不放过删错、缺行或其他字段', () => {
  const left = [{ id: 'demo', name: 'Demo', aliases: ['Demo', 'D'] }];
  const right = [{ ...left[0], aliases: ['D'] }];
  const row = { key: 'demo', section: 'catalog', path: '/aliases/0', before: 'Demo', after: 'D', change: 'changed' };
  const pair = [row, { ...row, path: '/aliases/1', before: 'D', after: undefined, change: 'removed' }];
  assert.equal(explainDifferences(pair, left, right).remaining, 0);
  assert.equal(explainDifferences([row], left, right).remaining, 1);
  assert.equal(explainDifferences(pair, left, left).remaining, 2);
  assert.equal(explainDifferences([...pair, { ...row, section: 'search' }], left, right).remaining, 1);
});

test('预加载只允许同页等量重排，跨页交换、缺失、普通链接均待查', () => {
  const row = { section: 'markup', key: '/a/', path: '/children/1/children/0/children/3/attrs/href',
    before: '/details/a.json', after: '/details/b.json', change: 'changed' };
  const swap = { ...row, path: row.path.replace('/3/', '/4/'), before: row.after, after: row.before };
  assert.equal(explainDifferences([row, swap]).remaining, 0);
  assert.equal(explainDifferences([row, { ...swap, key: '/b/' }]).remaining, 2);
  assert.equal(explainDifferences([row, swap, row]).remaining, 3);
  assert.equal(explainDifferences([row, { ...swap, path: '/attrs/href' }]).remaining, 2);
});

test('换行必须同时对应 Arena 详情、版本和 URL，任何正文变化都待查', () => {
  const row = { key: 'arena', section: 'details', path: '/dataAccess/requirements/0', change: 'changed', before: 'A\n', after: 'A' };
  const version = { ...row, section: 'directory', path: '/version', before: '1'.repeat(16), after: 'a'.repeat(16) };
  const url = { ...row, section: 'detail-url', path: '', before: `details/arena.${version.before}.json`, after: `details/arena.${version.after}.json` };
  assert.equal(explainDifferences([row, version, url]).remaining, 0);
  assert.equal(explainDifferences([row, version]).remaining, 2);
  assert.equal(explainDifferences([{ ...row, after: 'B' }, version, url]).remaining, 3);
});

function fixture(overrides = {}) {
  return {
    candidate: { rows: [] }, recheck: { rows: [] }, semantics: { ok: true, differences: [] },
    baseline: [], audit: [], secondLook: [], decisions: [], proposals: [], applied: null, cn: null, pages: null,
    ...overrides,
  };
}

test('暂缓优先，修订状态只认明确列出的 ID', () => {
  const { html, summary } = renderOverview(fixture({
    baseline: ['held', 'fixed', 'draft', 'unreviewed'].map(id => ({ id })),
    audit: [{ id: 'held', verdict: 'conflict' }, { id: 'fixed', verdict: 'supported' }],
    secondLook: [{ id: 'held', verdict: '卡片确错' }, { id: 'draft', verdict: '模型误读' }],
    decisions: [{ id: 'held', action: 'hold' }],
    proposals: ['held', 'fixed', 'draft'].map(id => ({ id, decision: { action: 'fix' }, diff: [{ path: '/text', old: '原值', new: '建议值' }] })),
    applied: ['fixed'],
  }));
  assert.match(html, /data-id="held" data-audit="hold" data-revision="draft"/);
  assert.match(html, /data-id="draft" data-audit="misread" data-revision="draft"/);
  assert.match(html, /data-id="fixed" data-audit="unresolved" data-revision="applied"/);
  assert.match(html, /data-id="unreviewed" data-audit="missing" data-revision="none"/);
  assert.deepEqual([summary.已修订, summary.草案, summary.暂缓, summary.审核待补证或待判断], [1, 2, 1, 3]);
});

test('补查正文不替代原始审核，撤销的建议不会列入待补草案', () => {
  const { html, summary } = renderOverview(fixture({
    baseline: [{ id: 'demo' }],
    audit: [{ id: 'demo', verdict: 'partial' }],
    secondLook: [{ id: 'demo', verdict: '卡片确错' }],
    decisions: [{ id: 'demo', action: 'hold' }],
    supplemental: [{ id: 'demo', bodyRead: true, reason: '<重新检查>', source: ['https://example.org'] }],
  }));
  assert.match(html, /正文补查 · 已读正文/);
  assert.match(html, /&lt;重新检查&gt;/);
  assert.match(html, /初审部分有据/);
  assert.equal(summary.建议待补, 0);
  assert.equal(summary.暂缓, 1);
});

test('按场景和初拍快照匹配复拍，缺失、过期和失败均待验收', () => {
  const base = { id: 'scene', path: '/benchmarks/demo/', theme: 'dark', viewport: { width: 390, height: 844 }, state: 'default' };
  const initial = { ...base, status: 'changed', changed: 3, total: 100, after: 'images/a.webp' };
  const expanded = { ...initial, state: 'expanded', changed: 5 };
  const failed = { ...base, theme: 'light', status: 'failed' };
  const pending = { ...base, theme: 'light', state: 'expanded', status: 'pending' };
  const { html, summary } = renderOverview(fixture({
    candidate: { engine: 'one', rows: [initial, expanded, failed, pending] },
    recheck: { snapshot: { engine: 'one', run: 'current' }, rows: [
      { initial: { ...initial, after: '../candidate/images/a.webp' }, result: { run: 'current', status: 'identical', pairs: [
        { round: 1, difference: { changed: 0, total: 100 } }, { round: 2, difference: { changed: 0, total: 100 } },
      ] } },
      { initial: { ...expanded, changed: 4 }, result: { run: 'current', status: 'identical' } },
      { initial: failed, result: { run: 'current', status: 'failed' } },
    ] },
  }));
  assert.deepEqual([summary.场景, summary.待初拍, summary.待复拍, summary.复拍一致, summary.像素未完成], [4, 1, 1, 1, 3]);
  assert.match(html, /3 \/ 100 像素/);
  assert.match(html, /第 2 轮 · 0 \/ 100 像素/);
  assert.match(html, /待复拍<\/strong><br>已有复拍对应旧记录/);
  assert.match(html, /<strong>截图失败<\/strong>/);
});

test('转义文本与属性，并仅将 HTTP(S) 来源变为链接', () => {
  const id = '"<img src=x onerror=alert(1)>';
  const { html } = renderOverview(fixture({
    decisions: [{ id, action: 'fix', sources: ['javascript:alert(1)', 'https://example.org/?a=1&b=2'] }],
    proposals: [{ id, diff: [{ path: '/x', new: '</pre><script>alert(1)</script>' }] }],
  }));
  assert.match(html, /data-id="&quot;&lt;img/);
  assert.match(html, /字段不存在/);
  assert.match(html, /&lt;\/pre&gt;&lt;script&gt;/);
  assert.match(html, /href="https:\/\/example.org\/\?a=1&amp;b=2"/);
  assert.doesNotMatch(html, /<img|<script>alert|href="javascript:/i);
});

test('离线筛选脚本组合匹配 ID、审核状态和修订状态', () => {
  const { html } = renderOverview(fixture());
  const controls = Object.fromEntries(['query', 'audit', 'revision', 'matches'].map(id => [id, {
    value: '', disabled: true, addEventListener(event, callback) { this[event] = callback; },
  }]));
  const entries = [
    { dataset: { id: 'Alpha', audit: 'hold', revision: 'draft' } },
    { dataset: { id: 'alpha-beta', audit: 'wrong', revision: 'applied' } },
  ];
  runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], { document: {
    getElementById: id => controls[id], querySelectorAll: () => entries,
  } });
  assert.equal(controls.matches.textContent, '2 条');
  controls.query.value = ' BETA ';
  controls.query.input();
  assert.deepEqual(entries.map(entry => entry.hidden), [true, false]);
  controls.audit.value = 'hold';
  controls.audit.change();
  assert.equal(controls.matches.textContent, '0 条');
  controls.query.value = 'ALPHA';
  controls.revision.value = 'draft';
  controls.revision.change();
  assert.deepEqual(entries.map(entry => entry.hidden), [false, true]);
});

test('未提供或暂时无法读取的产物对照保留各自状态', () => {
  const { html } = renderOverview(fixture({ pages: { unreadable: true } }));
  assert.match(html, /中国站产物对照 · 未提供/);
  assert.match(html, /Pages 产物对照 · 无法读取/);
});
