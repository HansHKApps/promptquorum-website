#!/usr/bin/env node
// Generates src/generated/review-backlinks.json: for each directory tool, the tools whose own
// review names it in its competitor / alternatives table ("also compared in"). The review page
// renders these as a short link list in the directory block, so a review that other reviews
// compare against is reachable from those reviews' readers. Reverse of competitorToolSlugs().
// Data-driven: a new review with a competitor table adds the links by itself at the next build.
//
// Usage:
//   node scripts/generate-review-backlinks.mjs          # write the file
//   node scripts/generate-review-backlinks.mjs --check  # fail if stale
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'src/generated/review-backlinks.json')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })

const { localAiApps } = await jiti.import('@/lib/power-local-llm/apps-barrel')
const { powerLLMContent } = await jiti.import('@/lib/power-local-llm/articles-barrel')
const { competitorToolSlugs } = await jiti.import('@/lib/power-local-llm/competitor-links')

const known = new Set(localAiApps.map((t) => t.slug))
const back = {}
for (const tool of localAiApps) {
  if (!tool.reviewSlug) continue
  const en = powerLLMContent[tool.reviewSlug]?.en
  if (!en) continue
  for (const target of competitorToolSlugs(en, tool.slug)) {
    if (!known.has(target) || target === tool.slug) continue
    ;(back[target] ??= []).push(tool.slug)
  }
}
const result = Object.fromEntries(Object.keys(back).sort().map((k) => [k, [...new Set(back[k])].sort()]))
const json = JSON.stringify(result, null, 2) + '\n'

if (process.argv.includes('--check')) {
  const existing = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf-8') : null
  if (existing !== json) {
    console.error('❌ src/generated/review-backlinks.json is stale. Run `node scripts/generate-review-backlinks.mjs` and commit it.')
    process.exit(1)
  }
  console.log('✅ review-backlinks.json is up to date')
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, json)
  const n = Object.keys(result).length
  const total = Object.values(result).reduce((a, v) => a + v.length, 0)
  console.log(`Wrote review-backlinks.json: ${n} tools have incoming comparison links (${total} links).`)
}
