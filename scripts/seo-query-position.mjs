#!/usr/bin/env node
/**
 * seo-query-position.mjs — same-query position check, edited pages vs never-logged control pages
 * (added 2026-12-11).
 *
 * Why: page-level position is blended with new queries Google starts showing a page for, so it cannot
 * tell whether a refresh improved rankings. This compares only queries present in BOTH windows, weighted
 * by their PRE-window impressions (fixed weights), so only the same searches count.
 * First result (2026-12-11, desktop, 28 edited vs 84 control pages): edited +0.03, control +1.41 positions
 * (worse); gap not significant (bootstrap CI -4.4..+1.3). No proven position gain from refreshes.
 *
 * Usage:
 *   node scripts/seo-query-position.mjs --pre pre.csv --post post.csv --from 2026-10-09 --to 2026-11-10 [--min-imp 5] [--min-queries 3] [--min-weight 40] [--label text]
 * CSV columns: page,query,clicks,impressions,position (gsc tool, dimensions ["page","query"], one device,
 * one window each; pull in slices until row_count < row_limit, because rows are sorted by clicks then
 * alphabetically and a full row_limit means truncation). EN pages only are compared (locale-prefixed skipped).
 * --from/--to select edited pages by first logged change (deployedAt, else date). Control = never logged.
 * Read-only: prints tables, writes nothing.
 */
import fs from 'node:fs';
const arg = (k, d = null) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const [preF, postF, from, to] = [arg('--pre'), arg('--post'), arg('--from'), arg('--to')];
if (!preF || !postF || !from || !to) { console.error('Usage: --pre pre.csv --post post.csv --from YYYY-MM-DD --to YYYY-MM-DD [--min-imp 5] [--min-queries 3] [--min-weight 40] [--label text]'); process.exit(1); }
const minImp = +arg('--min-imp', 5), minQ = +arg('--min-queries', 3), minW = +arg('--min-weight', 40);
const norm = (u) => { let s = u.replace(/^https?:\/\/www\.promptquorum\.com/, '').split('?')[0].replace(/\/+$/, ''); if (!s.startsWith('/')) s = '/' + s; return s; };
const LOC = /^\/(de|fr|ja|zh|es|pt|ar|ko)\//;
const parseLine = (l) => { const m = l.match(/^("(?:[^"]|"")*"|[^,]*),("(?:[^"]|"")*"|[^,]*),([^,]*),([^,]*),([^,]*)$/); if (!m) return null; const un = (x) => x.startsWith('"') ? x.slice(1, -1).replace(/""/g, '"') : x; return [un(m[1]), un(m[2]), +m[3], +m[4], +m[5]]; };
const load = (f) => { const m = new Map(); for (const l of fs.readFileSync(f, 'utf8').split('\n').slice(1)) { if (!l.trim()) continue; const r = parseLine(l); if (!r) continue; const p = norm(r[0]); if (LOC.test(p)) continue; if (!m.has(p)) m.set(p, new Map()); m.get(p).set(r[1], { c: r[2], i: r[3], pos: r[4] }); } return m; };
const pre = load(preF), post = load(postF);
const log = JSON.parse(fs.readFileSync(new URL('../src/data/seo-changelog.json', import.meta.url), 'utf8'));
const first = new Map();
for (const e of [...log].sort((a, b) => a.date.localeCompare(b.date))) { const s = norm(e.slug); if (!first.has(s)) first.set(s, e); }
const start = (e) => (e.deployedAt || e.date).slice(0, 10);
const okQuery = (q) => q.split(/\s+/).length <= 6 && !/http/.test(q);
const rows = [];
for (const [p, qs] of pre) {
  const po = post.get(p); if (!po) continue;
  const Q = [...qs].filter(([q, v]) => v.i >= minImp && okQuery(q));
  if (Q.length < minQ) continue;
  const W = Q.reduce((a, [, v]) => a + v.i, 0); if (W < minW) continue;
  const shared = Q.filter(([q]) => po.has(q)); if (shared.length < minQ) continue;
  const Wp = shared.reduce((a, [, v]) => a + v.i, 0);
  const a = shared.reduce((s, [, v]) => s + v.i * v.pos, 0) / Wp;
  const b = shared.reduce((s, [q, v]) => s + v.i * po.get(q).pos, 0) / Wp;
  const e = first.get(p);
  const grp = e ? (start(e) >= from && start(e) <= to ? 'edited' : 'other-logged') : 'control';
  rows.push({ p, grp, n: shared.length, w: Wp, a, b, d: b - a });
}
const mean = (v) => v.reduce((x, y) => x + y, 0) / v.length;
const median = (v) => { const s = [...v].sort((x, y) => x - y); const h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
const wmean = (r) => r.reduce((s, x) => s + x.w * x.d, 0) / r.reduce((s, x) => s + x.w, 0);
const boot = (A, B, n = 5000) => { const d = []; for (let k = 0; k < n; k++) { const sa = A.map(() => A[Math.floor(Math.random() * A.length)].d), sb = B.map(() => B[Math.floor(Math.random() * B.length)].d); d.push(mean(sa) - mean(sb)); } d.sort((x, y) => x - y); return [d[Math.floor(.025 * n)], d[Math.floor(.975 * n)]]; };
const f = (x) => (x >= 0 ? '+' : '') + x.toFixed(2);
const E = rows.filter((r) => r.grp === 'edited'), C = rows.filter((r) => r.grp === 'control');
console.log(`\n${arg('--label') || 'Same-query position'}  (edited first logged ${from}..${to}; minimum ${minImp} impressions per query before, queries present in both windows, fixed pre-impression weights)\n`);
console.log('Position change: negative = better (higher in results).\n');
console.log('| Group | Pages | Mean | Median | Impr-weighted | Better (<-0.5) | Flat | Worse (>+0.5) |\n|---|---|---|---|---|---|---|---|');
for (const [name, r] of [['edited', E], ['control', C]]) {
  if (!r.length) { console.log(`| ${name} | 0 | n/a | n/a | n/a | n/a | n/a | n/a |`); continue; }
  const d = r.map((x) => x.d);
  console.log(`| ${name} | ${r.length} | ${f(mean(d))} | ${f(median(d))} | ${f(wmean(r))} | ${d.filter((x) => x < -0.5).length} | ${d.filter((x) => Math.abs(x) <= 0.5).length} | ${d.filter((x) => x > 0.5).length} |`);
}
if (E.length >= 5 && C.length >= 5) {
  const [lo, hi] = boot(E, C);
  console.log(`\nEdited minus control (mean): ${f(mean(E.map((x) => x.d)) - mean(C.map((x) => x.d)))} positions, 95% bootstrap range ${f(lo)} to ${f(hi)}. ${lo < 0 && hi > 0 ? 'Range includes zero: no proven difference.' : (hi < 0 ? 'Edited pages improved more than control.' : 'Edited pages did worse than control.')}`);
} else console.log('\nToo few pages in a group (need 5+ each) for a range.');
console.log('\nPer edited page (sorted best first):\n\n| Page | Shared queries | Pre impr | Pos before | Pos after | Change |\n|---|---|---|---|---|---|');
for (const x of [...E].sort((a, b) => a.d - b.d)) console.log(`| ${x.p} | ${x.n} | ${Math.round(x.w)} | ${x.a.toFixed(1)} | ${x.b.toFixed(1)} | ${f(x.d)} |`);
console.log('\nRead: pages with few shared queries swing wildly (a -28 on 4 queries is noise); judge the group, not single pages. Selection bias applies unless pages came from seo-holdout.mjs. Last 1-2 days of GSC data are provisional.');
