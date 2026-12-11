#!/usr/bin/env node
/**
 * seo-lift-split.mjs — splits the click change of edited pages into impressions, CTR and
 * position, next to never-logged control pages, per device (added 2026-12-11).
 *
 * Why: the per-page CTR z-test in seo-measure.mjs has no control group. Sitewide CTR fell
 * 24-40% between Oct and Dec 2026 (new low-ranking impressions), so a page whose CTR merely
 * held steady can show up as "CTR declined". This report shows edited pages next to control.
 *
 * Usage:
 *   node scripts/seo-lift-split.mjs --pre pre.csv --post post.csv --from 2026-10-31 --to 2026-11-07 [--label "Nov batch desktop"]
 * CSV columns: url,clicks,impressions,position (one file per device and window; export with the
 * gsc tool, dimensions ["page"], device DESKTOP or MOBILE). --from/--to select edited pages by
 * their first logged change (deployedAt, else date). Control = pages never logged.
 * Read-only: prints a table, writes nothing.
 */
import fs from 'node:fs';
const arg = (k) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null; };
const [preF, postF, from, to] = [arg('--pre'), arg('--post'), arg('--from'), arg('--to')];
if (!preF || !postF || !from || !to) { console.error('Usage: --pre pre.csv --post post.csv --from YYYY-MM-DD --to YYYY-MM-DD [--label text]'); process.exit(1); }
const norm = (u) => { let s = u.replace(/^https?:\/\/www\.promptquorum\.com/, '').split('?')[0].replace(/\/+$/, ''); if (!s.startsWith('/')) s = '/' + s; return s; };
const load = (f) => { const m = new Map(); for (const l of fs.readFileSync(f, 'utf8').split('\n').slice(1)) { if (!l.trim()) continue; const [u, c, i, p] = l.split(','); m.set(norm(u), [+c, +i, +p]); } return m; };
const pre = load(preF), post = load(postF);
const log = JSON.parse(fs.readFileSync(new URL('../src/data/seo-changelog.json', import.meta.url), 'utf8'));
const first = new Map();
for (const e of [...log].sort((a, b) => a.date.localeCompare(b.date))) { const s = norm(e.slug); if (!first.has(s)) first.set(s, e); }
const start = (e) => (e.deployedAt || e.date).slice(0, 10);
const edited = [...first].filter(([s, e]) => start(e) >= from && start(e) <= to && pre.has(s)).map(([s]) => s);
const control = [...pre.keys()].filter((s) => !first.has(s));
const agg = (ps, m) => { let c = 0, i = 0, pw = 0; for (const p of ps) { const r = m.get(p); if (!r) continue; c += r[0]; i += r[1]; pw += r[1] * r[2]; } return { c, i, pos: i ? pw / i : NaN }; };
const pct = (a, b) => (a ? ((b / a - 1) * 100).toFixed(0) : 'n/a') + '%';
console.log(`\n${arg('--label') || 'Lift split'}  (edited ${from}..${to}, n=${edited.length}; control n=${control.length})\n`);
console.log('| Group | Clicks | Impressions | CTR | Position |\n|---|---|---|---|---|');
for (const [name, ps] of [['edited', edited], ['control', control]]) {
  const a = agg(ps, pre), b = agg(ps, post);
  console.log(`| ${name} | ${a.c} -> ${b.c} (${pct(a.c, b.c)}) | ${a.i} -> ${b.i} (${pct(a.i, b.i)}) | ${(a.c / a.i * 100).toFixed(2)}% -> ${(b.c / b.i * 100).toFixed(2)}% (${pct(a.c / a.i, b.c / b.i)}) | ${a.pos.toFixed(1)} -> ${b.pos.toFixed(1)} |`);
}
console.log('\nRead: edited vs control. Control CTR usually falls in a growing site; edited pages holding CTR = a relative gain. Selection bias applies unless the pages came from seo-holdout.mjs.');
