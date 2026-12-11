#!/usr/bin/env node
/**
 * refresh-integrity-check.mjs — guard for refresh runs that add competitor-gap content (2026-12-11).
 * The risk-checker covers legal/reputational wording; it does not see what a refresh REMOVED, what it ADDED,
 * or whether added text was lifted from a competitor page. This script covers those three, read-only.
 *
 * Usage:
 *   node scripts/refresh-integrity-check.mjs <article.ts> [--base <git-ref, default HEAD>] [--competitor <text-file> ...] [--log]
 * Checks (on text lines only, i.e. string literals >= 25 chars, all locale blocks):
 *   1. REMOVED: text present in --base that is gone from the file (a refresh adds; it does not replace what ranks).
 *   2. ADDED: lists every new text line, per run, so a person can inspect a page that later drops.
 *   3. COPY: new text sharing any run of 8+ consecutive words with a --competitor text file (save the
 *      competitor page text to a file during the gap check).
 * --log appends the ADDED list to docs/seo-tracking/refresh-additions/<slug>.md (what each page gained).
 * Exit 1 on REMOVED or COPY, else 0. Run it before the risk-checker; any later text edit re-opens both.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const a = process.argv.slice(2);
const file = a.find((x) => !x.startsWith('--') && a[a.indexOf(x) - 1] !== '--base' && a[a.indexOf(x) - 1] !== '--competitor');
const base = a.includes('--base') ? a[a.indexOf('--base') + 1] : 'HEAD';
const comps = a.reduce((o, x, i) => (x === '--competitor' ? [...o, a[i + 1]] : o), []);
if (!file) { console.error('Usage: refresh-integrity-check.mjs <article.ts> [--base ref] [--competitor file ...] [--log]'); process.exit(2); }
const diff = execFileSync('git', ['diff', '-U0', base, '--', file], { encoding: 'utf8', maxBuffer: 1 << 28 });
const lit = (l) => { const m = [...l.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)].map((x) => x[1] ?? x[2] ?? x[3]).filter((t) => t.length >= 25); return m; };
const norm = (t) => t.toLowerCase().replace(/\\./g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const removed = [], added = [];
for (const l of diff.split('\n')) {
  if (l.startsWith('---') || l.startsWith('+++')) continue;
  if (l.startsWith('-')) removed.push(...lit(l.slice(1)));
  else if (l.startsWith('+')) added.push(...lit(l.slice(1)));
}
const addedN = added.map(norm), allAdded = addedN.join(' | ');
const gone = removed.filter((t) => !allAdded.includes(norm(t)));
const rewritten = gone.filter((t) => !addedN.some((n) => n.length && norm(t).split(' ').slice(0, 6).join(' ') && n.includes(norm(t).split(' ').slice(0, 6).join(' '))));
const trueAdded = added.filter((t) => !removed.some((r) => norm(r) === norm(t)));
const shingles = (t, n = 8) => { const w = norm(t).split(' '); const s = new Set(); for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' ')); return s; };
const copies = [];
for (const c of comps) {
  const cs = shingles(fs.readFileSync(c, 'utf8'));
  for (const t of trueAdded) { const hit = [...shingles(t)].find((s) => cs.has(s)); if (hit) copies.push({ c: path.basename(c), t, hit }); }
}
const slug = path.basename(file, '.ts');
console.log(`\nRefresh integrity: ${file} vs ${base}\n`);
console.log(`| Check | Result |\n|---|---|\n| Removed or replaced existing text | ${gone.length} line(s) ${gone.length ? 'FAIL' : 'ok'} |\n| New text lines (all locales) | ${trueAdded.length} |\n| Copy overlap with competitor text (8+ words) | ${comps.length ? copies.length + ' ' + (copies.length ? 'FAIL' : 'ok') : 'not checked (no --competitor file)'} |`);
if (gone.length) { console.log('\nREMOVED/REPLACED (justify each in the Step 6 report; a refresh adds, it does not replace what ranks):'); for (const t of gone.slice(0, 40)) console.log('- ' + t.slice(0, 160)); if (gone.length > 40) console.log(`- ... ${gone.length - 40} more`); }
if (copies.length) { console.log('\nPOSSIBLE COPY (rewrite from primary sources):'); for (const x of copies) console.log(`- [${x.c}] "${x.hit}" in: ${x.t.slice(0, 140)}`); }
if (a.includes('--log') && trueAdded.length) {
  const dir = new URL('../docs/seo-tracking/refresh-additions/', import.meta.url).pathname; fs.mkdirSync(dir, { recursive: true });
  const out = `\n## ${new Date().toISOString().slice(0, 10)} (vs ${base})\n` + trueAdded.map((t) => '- ' + t.slice(0, 300)).join('\n') + '\n';
  fs.appendFileSync(path.join(dir, slug + '.md'), out); console.log(`\nLogged ${trueAdded.length} additions to docs/seo-tracking/refresh-additions/${slug}.md`);
}
process.exit(gone.length || copies.length ? 1 : 0);
