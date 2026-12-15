#!/usr/bin/env node
/** Validator for the in-text button test assignment (docs/affiliate-inline-button-test.md). Exit 1 on any violation. */
import fs from 'node:fs'
const root = new URL('../', import.meta.url)
const data = JSON.parse(fs.readFileSync(new URL('scripts/data/inline-button-test.json', root), 'utf8'))
const gen = fs.readFileSync(new URL('src/lib/inline-button-test-arms.generated.ts', root), 'utf8')
const hold = JSON.parse(fs.readFileSync(new URL('src/data/seo-holdout.json', root), 'utf8'))
const excluded = new Set(hold.pairs.flatMap((p) => [p.edit, p.hold]))
const errs = []
const pages = Object.entries(data.pages)
const genKeys = [...gen.matchAll(/^\s*'(\/[^']+)':\s*'([A-Z]\d)'/gm)].map((m) => [m[1], m[2]])
if (new Set(genKeys.map((k) => k[0])).size !== genKeys.length) errs.push('a page appears twice in the generated file (two arms)')
if (genKeys.length !== pages.length) errs.push(`generated file has ${genKeys.length} pages, JSON has ${pages.length}`)
for (const [k, arm] of genKeys) if (data.pages[k]?.arm !== arm) errs.push(`${k}: generated arm ${arm} differs from JSON ${data.pages[k]?.arm}`)
for (const [k, v] of pages) {
  if (excluded.has(k)) errs.push(`${k} is an SEO holdout page and must stay untouched`)
  if (!['P0', 'T0', 'W1', 'W2', 'W3', 'S1', 'S2', 'S3'].includes(v.arm)) errs.push(`${k}: bad arm ${v.arm}`)
  if (/\/(de|fr|es|pt|ja|zh|ko|ar)\//.test(k) || /-(2026|2027)(\/|$)/.test(k) === undefined) errs.push(`${k}: not an English path`)
}
const clusters = [...new Set(pages.map(([, v]) => v.cluster))]
for (const c of clusters) for (const g of ['P0', 'T0', 'W', 'S']) if (!pages.some(([, v]) => v.cluster === c && v.group === g)) errs.push(`cluster ${c} has no ${g} page`)
const n = (g) => pages.filter(([, v]) => v.group === g).length
const counts = ['P0', 'T0', 'W', 'S'].map(n)
if (Math.max(...counts) - Math.min(...counts) > 2) errs.push(`groups are not level: ${counts.join('/')}`)
for (const g of ['W', 'S']) {
  const c = [1, 2, 3].map((i) => pages.filter(([, v]) => v.arm === `${g}${i}`).length)
  if (Math.max(...c) - Math.min(...c) > 1) errs.push(`${g} sub-arms are not level: ${c.join('/')}`)
}
if (errs.length) { console.error(errs.map((e) => 'FAIL ' + e).join('\n')); process.exit(1) }
console.log(`OK: ${pages.length} pages, groups P0/T0/W/S = ${counts.join('/')}, ${clusters.length} clusters, no holdout page, no page in two arms`)
