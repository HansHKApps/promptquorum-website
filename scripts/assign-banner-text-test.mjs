#!/usr/bin/env node
/**
 * assign-banner-text-test.mjs — static, seeded assignment of banner pages to the banner text/position test (2026-12-11).
 * Pool = every English path with a banner today: AFF_BANNER_GROUPS_PHASE1 + AFF_BANNER_EXPANSION_GROUPS (assignment.ts)
 * and AFF_BANNER_ROLLOUT (rollout.ts). Controls without banners are not in the pool. All 9 locales share a page's arm.
 * Arms (6 groups, stratified by cluster and size tier, seed 20261211): C untouched | T1 neutral text | T2 price text |
 * T3 compare text | T4 emotional text | P1 position change (no text). Output: scripts/data/aff-banner-text-test.json. Read-only apart from that file.
 * Run: node scripts/assign-banner-text-test.mjs
 */
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const A = read('src/lib/affiliate-banners/assignment.ts'), R = read('src/lib/affiliate-banners/rollout.ts');
const treated = [...A.matchAll(/^\s*'(\/[^']+)':\s*\{\s*cell:\s*'[A-Z]\d',\s*tier:\s*'(\w+)'/gm)].map((m) => ({ page: m[1], tier: m[2] }));
const rollout = [...R.matchAll(/^\s*'(\/[^']+)':\s*\{[^}]*words:\s*(\d+)/gm)].map((m) => ({ page: m[1], tier: +m[2] >= 8000 ? 'high' : 'medium' }));
const seen = new Set(); const pool = [];
for (const e of [...treated, ...rollout]) if (!seen.has(e.page)) { seen.add(e.page); pool.push(e); }
const ARMS = ['C', 'T1', 'T2', 'T3', 'T4', 'P1'];
let s = 20261211; const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const strata = new Map();
for (const e of pool.sort((a, b) => a.page.localeCompare(b.page))) { const k = e.page.split('/')[1] + '|' + e.tier; (strata.get(k) || strata.set(k, []).get(k)).push(e); }
const out = {}; let rot = 0;
for (const [, list] of [...strata].sort()) {
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  for (const e of list) { out[e.page] = { arm: ARMS[rot % ARMS.length], cluster: e.page.split('/')[1], tier: e.tier }; rot++; }
}
const count = (f) => ARMS.map((a) => `${a}: ${Object.values(out).filter((v) => v.arm === a && f(v)).length}`).join('  ');
fs.writeFileSync(new URL('scripts/data/aff-banner-text-test.json', root), JSON.stringify({ seed: 20261211, arms: ARMS, pages: out }, null, 1) + '\n');
console.log(`pool ${pool.length} pages\nall:  ${count(() => true)}`);
for (const c of [...new Set(Object.values(out).map((v) => v.cluster))]) console.log(`${c.padEnd(18)} ${count((v) => v.cluster === c)}`);
