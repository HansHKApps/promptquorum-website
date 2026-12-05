#!/usr/bin/env node
// Checks the banner ROLLOUT (src/lib/affiliate-banners/rollout.ts, order 2026-12-05): the rollout pages are EXACTLY the marked affiliate pages
// (affiliatePage: true) that are neither one of the 72 treated pages, nor one of the 27 random controls, nor a redirect address; every offer exists
// (shop offer with 9-language copy, or internal:<category key> in the Offer table); `more` differs from the top offers; prints the placement table.
// Run: npm run test:affiliate-banner-rollout
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })
const { AFF_BANNER_GROUPS, AFF_BANNER_CONTROLS } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/assignment.ts'))
const { AFF_BANNER_ROLLOUT, AFF_ROLLOUT_SECOND_MIN_WORDS } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/rollout.ts'))
const { OFFER_COPY } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/copy.ts'))
const { OFFER_TABLE } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/offer-table.generated.ts'))
const LANGS = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const REDIRECTS = new Set(['/local-llms/apple-silicon-vs-nvidia-gpu-local-llm', '/power-local-llm/local-llm-software-directory'])
const errors = []
const fail = (m) => errors.push(m)

// marked pages -> English paths
const marked = []
for (const cl of ['local-llms', 'power-local-llm', 'prompt-bites', 'smart-home', 'balcony-solar', 'prompt-engineering']) {
  const dir = path.join(ROOT, 'src/lib', cl, 'articles')
  if (!fs.existsSync(dir)) continue
  const slugs = fs.readFileSync(path.join(ROOT, 'src/lib', cl, 'slugs.ts'), 'utf8')
  const sm = {}
  for (const m of slugs.matchAll(/'([a-z0-9-]+)'\s*:\s*'([^']+)'/g)) (sm[m[2]] ??= []).push(m[1])
  const keys = new Set(Object.values(sm).flat())
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts'))) {
    const t = fs.readFileSync(path.join(dir, f), 'utf8')
    if (!/^\s+affiliatePage:\s*true/m.test(t)) continue
    const stem = f.slice(0, -3)
    const camel = stem.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
    const slug = keys.has(stem) ? stem : (sm[stem] ?? sm[camel] ?? [null])[0]
    if (!slug) { fail(`${cl}/${stem}: no URL slug found`); continue }
    marked.push(`/${cl}/${slug}`)
  }
}
const treated = new Set(Object.keys(AFF_BANNER_GROUPS))
const controls = new Set(AFF_BANNER_CONTROLS)
const expected = marked.filter((p) => !treated.has(p) && !controls.has(p) && !REDIRECTS.has(p))
const have = new Set(Object.keys(AFF_BANNER_ROLLOUT))
for (const p of expected) if (!have.has(p)) fail(`marked page without banner assignment: ${p}`)
for (const p of have) {
  if (!expected.includes(p)) fail(`rollout entry that is not an eligible marked page: ${p}`)
  if (treated.has(p) || controls.has(p)) fail(`${p}: rollout overlaps treated or control`)
}
const table = new Set(OFFER_TABLE.map((r) => r.key))
const stats = { pages: 0, second: 0, internal: 0, A1: 0, B1: 0 }
for (const [p, e] of Object.entries(AFF_BANNER_ROLLOUT)) {
  stats.pages++
  for (const o of e.offers) {
    if (o.startsWith('internal:')) { stats.internal++; if (!table.has(o.slice(9))) fail(`${p}: unknown internal category ${o}`) }
    else if (!OFFER_COPY[o]) fail(`${p}: unknown offer ${o}`)
    else for (const l of LANGS) if (!OFFER_COPY[o][l]?.headline) fail(`${p}: offer ${o} has no ${l} copy`)
  }
  if (e.more) {
    if (!OFFER_COPY[e.more]) fail(`${p}: unknown second offer ${e.more}`)
    if (e.offers.includes(e.more)) fail(`${p}: second offer equals a top offer`)
    if (e.words >= AFF_ROLLOUT_SECOND_MIN_WORDS) stats.second++
  }
  if (!e.offers[0]?.startsWith('internal:')) stats[e.offers.length >= 2 ? 'B1' : 'A1']++
}
for (const o of Object.keys(OFFER_COPY)) {
  const row = OFFER_TABLE.find((r) => r.offer === o)
  if (!row) fail(`offer ${o} has no row in the Offer table`)
}
if (errors.length) { console.error('rollout validation FAILED'); for (const e of errors) console.error(' - ' + e); process.exit(1) }
const top = stats.pages, sec = stats.second
console.log(`rollout OK: ${top} pages (A1 ${stats.A1}, B1 ${stats.B1}, internal ${stats.internal}), second banner on ${sec} pages (>= ${AFF_ROLLOUT_SECOND_MIN_WORDS} words)`)
console.log(`placements = pages x 9 languages x banners: rollout ${top} x 9 x 1 + ${sec} x 9 = ${(top + sec) * 9}; pilot ${treated.size} x 9 x 1 = ${treated.size * 9}; controls ${controls.size} x 9 x 0 = 0`)
