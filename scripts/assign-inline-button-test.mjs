#!/usr/bin/env node
/**
 * assign-inline-button-test.mjs — static, seeded assignment of affiliate pages to the in-text button test (2026-12-15/16).
 * Brief: docs/affiliate-inline-button-test.md. Unit = English page path; all 9 locales share the arm.
 * Pool = every page whose English block has at least one `affiliateLinks` entry (page-level, section-level or ranked-item-level),
 *        minus the SEO holdout pages (src/data/seo-holdout.json, both edit and hold groups, waves 1 and 2).
 * Groups: P0 big picture button (today) | T0 old purple text button | W picture + wording (W1 W2 W3) | S small picture + wording (S1 S2 S3).
 * Stratified by cluster x traffic tier (above / below the cluster's median impressions, scripts/data/inline-button-traffic.json), seed 20261216.
 * The uncensored creative-writing page (about 25% of site clicks) is its own stratum: P0 or T0 by seed.
 * Output: src/lib/inline-button-test-arms.generated.ts (+ scripts/data/inline-button-test.json). Run: npm run assign:inline-button-test
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const ts = require('typescript')
const root = new URL('../', import.meta.url).pathname
const SEED = 20261216
const CLUSTERS = [
  ['local-llms', 'LLM_SLUG_TO_KEY'], ['power-local-llm', 'POWER_LLM_SLUG_TO_KEY'], ['prompt-bites', 'PROMPT_BITES_SLUG_TO_KEY'],
  ['smart-home', 'SMART_HOME_SLUG_TO_KEY'], ['balcony-solar', 'BALCONY_SOLAR_SLUG_TO_KEY'], ['prompt-engineering', 'PE_SLUG_TO_KEY'],
]
const SPECIAL = '/power-local-llm/uncensored-local-llm-creative-writing-ethics'
const GROUPS = ['P0', 'T0', 'W', 'S']
const SUBS = { W: ['W1', 'W2', 'W3'], S: ['S1', 'S2', 'S3'] }

/** article key -> file, from the cluster's articles-barrel.ts (same parser idea as scripts/freshness.mjs). */
function barrelFiles(cluster) {
  const bp = path.join(root, `src/lib/${cluster}/articles-barrel.ts`)
  const content = fs.readFileSync(bp, 'utf8')
  const importMap = {}
  for (const line of content.split('\n')) {
    const m = line.match(/^import\s*\{\s*article\s+as\s+(\w+)\s*\}\s*from\s*['"]([^'"]+)['"]/)
    if (m) importMap[m[1]] = m[2]
  }
  const out = {}
  for (const line of content.split('\n')) {
    const e = line.match(/^\s*['"]?([\w.-]+)['"]?\s*:\s*(\w+)\s*,/)
    const sh = line.match(/^\s*(\w+)\s*,\s*$/)
    const key = e && importMap[e[2]] ? e[1] : sh && importMap[sh[1]] ? sh[1] : null
    const v = e && importMap[e[2]] ? e[2] : sh && importMap[sh[1]] ? sh[1] : null
    if (key) out[key] = path.resolve(path.dirname(bp), importMap[v] + '.ts')
  }
  return out
}

function slugMap(cluster, exportName) {
  const src = fs.readFileSync(path.join(root, `src/lib/${cluster}/slugs.ts`), 'utf8')
  const m = src.match(new RegExp(`export const ${exportName}[^{]*\\{([\\s\\S]*?)\\n\\}`))
  if (!m) throw new Error(`no ${exportName}`)
  return [...m[1].matchAll(/^\s*'([^']+)'\s*:\s*'([^']+)'/gm)].map((x) => [x[1], x[2]])
}

/** True when the EN block of the article file contains a non-empty `affiliateLinks: [...]` anywhere. */
function enHasAffiliateLinks(file) {
  const src = fs.readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true)
  let found = false
  const nameOf = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '')
  const visitAll = (node, fn) => { fn(node); ts.forEachChild(node, (c) => visitAll(c, fn)) }
  visitAll(sf, (node) => {
    if (found || !ts.isPropertyAssignment(node) || nameOf(node) !== 'en' || !ts.isObjectLiteralExpression(node.initializer)) return
    visitAll(node.initializer, (n) => {
      if (ts.isPropertyAssignment(n) && nameOf(n) === 'affiliateLinks' && ts.isArrayLiteralExpression(n.initializer) && n.initializer.elements.length > 0) found = true
    })
  })
  return found
}

const holdout = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo-holdout.json'), 'utf8'))
const excluded = new Set(holdout.pairs.flatMap((p) => [p.edit, p.hold]))
const traffic = JSON.parse(fs.readFileSync(path.join(root, 'scripts/data/inline-button-traffic.json'), 'utf8')).impressions

const pool = []
let skippedHoldout = 0
for (const [cluster, exp] of CLUSTERS) {
  const files = barrelFiles(cluster)
  for (const [slug, key] of slugMap(cluster, exp)) {
    const file = files[key]
    if (!file || !fs.existsSync(file) || !enHasAffiliateLinks(file)) continue
    const page = `/${cluster}/${slug}`
    if (excluded.has(page)) { skippedHoldout++; continue }
    pool.push({ page, cluster, impr: traffic[page] ?? 0 })
  }
}
pool.sort((a, b) => a.page.localeCompare(b.page))
// traffic tier: above / below the cluster median (ties go to "low")
for (const c of new Set(pool.map((p) => p.cluster))) {
  const v = pool.filter((p) => p.cluster === c).map((p) => p.impr).sort((a, b) => a - b)
  const med = v[Math.floor(v.length / 2)]
  for (const p of pool.filter((x) => x.cluster === c)) p.tier = p.impr > med ? 'high' : 'low'
}

let s = SEED
const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const shuffle = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] } return l }

const out = {}
const special = pool.find((p) => p.page === SPECIAL)
if (special) out[SPECIAL] = { group: rnd() < 0.5 ? 'P0' : 'T0', cluster: special.cluster, tier: 'special' }
const strata = new Map()
for (const p of pool) if (p.page !== SPECIAL) (strata.get(`${p.cluster}|${p.tier}`) ?? strata.set(`${p.cluster}|${p.tier}`, []).get(`${p.cluster}|${p.tier}`)).push(p)
let rot = special && out[SPECIAL].group === 'P0' ? 1 : 0 // keep the four groups level overall
for (const [, list] of [...strata].sort((a, b) => a[0].localeCompare(b[0]))) {
  for (const p of shuffle(list)) { out[p.page] = { group: GROUPS[rot % 4], cluster: p.cluster, tier: p.tier }; rot++ }
}
// sub-arms: one running counter over the cluster-sorted pages of the group, so every sub-arm is within 1 page overall and spread over every cluster
for (const g of ['W', 'S']) {
  const byCluster = new Map()
  for (const k of Object.keys(out).filter((x) => out[x].group === g).sort()) (byCluster.get(out[k].cluster) ?? byCluster.set(out[k].cluster, []).get(out[k].cluster)).push(k)
  let i = 0
  for (const [, pages] of [...byCluster].sort((a, b) => a[0].localeCompare(b[0]))) for (const k of shuffle(pages)) out[k].arm = SUBS[g][i++ % 3]
}
for (const k of Object.keys(out)) out[k].arm ??= out[k].group

fs.writeFileSync(path.join(root, 'scripts/data/inline-button-test.json'), JSON.stringify({ seed: SEED, groups: GROUPS, pages: out }, null, 1) + '\n')
const body = Object.entries(out).sort().map(([k, v]) => `  '${k}': '${v.arm}',`).join('\n')
fs.writeFileSync(path.join(root, 'src/lib/inline-button-test-arms.generated.ts'),
  `// GENERATED by scripts/assign-inline-button-test.mjs (seed ${SEED}). Do not edit by hand. English path -> arm (docs/affiliate-inline-button-test.md).\nexport type InlineButtonArm = 'P0' | 'T0' | 'W1' | 'W2' | 'W3' | 'S1' | 'S2' | 'S3'\nexport const INLINE_BUTTON_TEST_ARMS: Readonly<Record<string, InlineButtonArm>> = {\n${body}\n}\n`)

const count = (f) => GROUPS.map((g) => `${g}: ${Object.values(out).filter((v) => v.group === g && f(v)).length}`).join('  ')
console.log(`pool ${pool.length} pages (holdout pages skipped: ${skippedHoldout})\nall:  ${count(() => true)}`)
for (const c of [...new Set(pool.map((p) => p.cluster))]) console.log(`${c.padEnd(18)} ${count((v) => v.cluster === c)}`)
console.log('sub-arms: ' + ['W1', 'W2', 'W3', 'S1', 'S2', 'S3'].map((a) => `${a}: ${Object.values(out).filter((v) => v.arm === a).length}`).join('  '))
console.log(`special page ${SPECIAL}: ${out[SPECIAL]?.group ?? 'not in pool'}`)
