#!/usr/bin/env node
/**
 * Randomised holdout for page refreshes.
 *
 *   node scripts/seo-holdout.mjs --pages pages.csv --pairs 20 [--seed 11] [--min-impr 2000] [--append] [--write]
 * --append adds a new wave of pairs to the existing file, never reusing a group already in it.
 *
 * pages.csv = GSC pages export, columns url,clicks,impressions,position (28 days, all locales).
 * A "page group" is the English slug plus its 8 locale versions; impressions are summed per group.
 * Eligible = never in src/data/seo-changelog.json (any locale) and >= --min-impr impressions.
 * Groups are sorted by impressions inside each cluster, paired with their nearest neighbour, and a seeded
 * coin decides which of the two is EDITED and which is HELD BACK. Result: src/data/seo-holdout.json.
 * Held pages must not be edited until the measurement is over; seo-autolog warns if one is.
 * Dry run unless --write.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const argv = process.argv.slice(2)
const val = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d }
const pagesFile = val('pages'), nPairs = Number(val('pairs', 20)), seed = Number(val('seed', 11)), minImpr = Number(val('min-impr', 2000))
if (!pagesFile) { console.error('usage: seo-holdout.mjs --pages pages.csv --pairs N [--seed S] [--min-impr N] [--write]'); process.exit(1) }
let s = seed >>> 0
const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const LOC = /^\/(ar|de|es|fr|hi|ja|ko|pt|zh)(?=\/)/
const norm = (u) => u.replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0].replace(/\/$/, '') || '/'
const group = (p) => p.replace(LOC, '')
const logged = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/seo-changelog.json'), 'utf8')).map((e) => group(norm('/' + e.slug.replace(/^\//, '')))))
const lines = fs.readFileSync(pagesFile, 'utf8').trim().split('\n'); const head = lines.shift().split(',')
const ci = head.indexOf('clicks'), ii = head.indexOf('impressions'), ui = head.indexOf('url')
const g = new Map()
for (const l of lines) { const r = l.split(','); const gp = group(norm(r[ui])); const o = g.get(gp) ?? { clicks: 0, impr: 0 }; o.clicks += +r[ci]; o.impr += +r[ii]; g.set(gp, o) }
const clusters = ['balcony-solar', 'local-llms', 'power-local-llm', 'prompt-bites', 'prompt-engineering', 'smart-home']
const OUT = path.join(ROOT, 'src/data/seo-holdout.json')
const prev = argv.includes('--append') && fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : null
const used = new Set(prev ? prev.pairs.flatMap((x) => [x.edit, x.hold]) : [])
const wave = prev ? Math.max(...prev.pairs.map((x) => x.wave ?? 1)) + 1 : 1
const elig = [...g].filter(([p, o]) => o.impr >= minImpr && !logged.has(p) && !used.has(p) && clusters.includes(p.split('/')[1]) && p.split('/').length === 3)
const byCl = new Map()
for (const [p, o] of elig) { const c = p.split('/')[1]; (byCl.get(c) ?? byCl.set(c, []).get(c)).push({ p, ...o }) }
const pairs = []
for (const [c, arr] of byCl) { arr.sort((a, b) => b.impr - a.impr); for (let i = 0; i + 1 < arr.length; i += 2) pairs.push({ cluster: c, a: arr[i], b: arr[i + 1] }) }
// choose nPairs pairs spread across clusters in proportion to what is available
for (let i = pairs.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pairs[i], pairs[j]] = [pairs[j], pairs[i]] }
const chosen = pairs.slice(0, nPairs).map((x) => { const edit = rnd() < 0.5 ? x.a : x.b; const hold = edit === x.a ? x.b : x.a; return { wave, cluster: x.cluster, edit: edit.p, hold: hold.p, editImpr28d: edit.impr, holdImpr28d: hold.impr, editClicks28d: edit.clicks, holdClicks28d: hold.clicks } })
console.log(`eligible groups: ${elig.length}, pairs available: ${pairs.length}, chosen: ${chosen.length}`)
const per = {}; for (const c of chosen) per[c.cluster] = (per[c.cluster] ?? 0) + 1
console.log('pairs per cluster', JSON.stringify(per))
const sum = (k) => chosen.reduce((a, c) => a + c[k], 0)
console.log(`edit group: ${sum('editImpr28d')} impr, ${sum('editClicks28d')} clicks | hold group: ${sum('holdImpr28d')} impr, ${sum('holdClicks28d')} clicks (28d, all locales)`)
const all = prev ? [...prev.pairs.map((x) => ({ wave: 1, ...x })), ...chosen] : chosen
const out = { created: prev?.created ?? new Date().toISOString().slice(0, 10), ...(prev ? { wave2Created: new Date().toISOString().slice(0, 10) } : {}), seed: prev ? [prev.seed, seed].flat() : seed, minImpr28d: minImpr, rule: 'Edit every page of the EDIT group (all 9 locales); do not touch any page of the HOLD group until the 84-day check is done. Compare edit vs hold at T+28, T+56, T+84 against the 28 days before the edit.', pairs: all }
if (argv.includes('--write')) { fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n'); console.log('Written to src/data/seo-holdout.json') } else console.log('(dry run — add --write)')
