// Post-page-updater completion check (docs/PAGE_UPDATER.md "Step 10").
// Fails (exit 1) when a recently refreshed article in a skin-supporting cluster
// is missing `designSkin: 'hub'`, or has it in only some locales.
// Also fails a refreshed article (any of the six clusters) that lacks the Step 0.3 / 0.4 fields:
// originalSource, and, when there is an original, nugget with sourceUrl and readDate.
// And one whose existing statements were not all re-checked (Step 0.6, scripts/claim-recheck.mjs).
// Usage: node scripts/check-page-updater-complete.mjs [--days 3] [--all] [--required-from YYYY-MM-DD] [--root <dir>]
//   default  : articles whose dateModified is within the last N days
//   --all    : full sweep (run every 3rd page-updater run): every article in a supported cluster
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { CLUSTERS, REQUIRED_FROM, differentiationProblems, latestDateModified, parseDifferentiation } from './article-differentiation.mjs'
import { claimProblems } from './claim-recheck.mjs'

const SKIN_CLUSTERS = ['local-llms', 'power-local-llm', 'prompt-engineering'] // renderers that implement article-skin
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'ar', 'ja', 'zh', 'ko']
const args = process.argv.slice(2)
const all = args.includes('--all')
const days = Number(args[args.indexOf('--days') + 1]) || 3
const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10)
const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback)
const root = option('--root', '.')
const requiredFrom = option('--required-from', REQUIRED_FROM)
const articlesIn = (cluster) => {
  const dir = join(root, 'src/lib', cluster, 'articles')
  return existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith('.ts')).map((f) => [f, readFileSync(join(dir, f), 'utf8')]) : []
}

const problems = []
let checked = 0
for (const cluster of SKIN_CLUSTERS) {
  for (const [f, src] of articlesIn(cluster)) {
    const mods = [...src.matchAll(/dateModified:\s*'(\d{4}-\d{2}-\d{2})'/g)].map((m) => m[1])
    const latest = mods.sort().at(-1)
    if (!all && !(latest && latest >= cutoff)) continue
    checked++
    const blocks = LOCALES.length // every article ships all 9 locales; nested `en: {` objects make counting blocks unreliable
    const skinned = (src.match(/^\s*["']?designSkin["']?:\s*["']hub["'],?\s*$/gm) ?? []).length
    if (skinned === 0) {
      if (!all) problems.push(`${cluster}/${f}: refreshed ${latest} but has no designSkin: 'hub'`)
    } else if (skinned !== blocks) {
      problems.push(`${cluster}/${f}: designSkin on ${skinned} of ${blocks} locale blocks (must be all or none)`)
    }
  }
}
let differentiated = 0
for (const cluster of CLUSTERS) {
  for (const [f, src] of articlesIn(cluster)) {
    const latest = latestDateModified(src)
    if (!latest || latest < requiredFrom || (!all && latest < cutoff)) continue
    differentiated++
    for (const p of differentiationProblems(parseDifferentiation(src))) problems.push(`${cluster}/${f}: refreshed ${latest}, ${p}`)
    for (const p of claimProblems(`src/lib/${cluster}/articles/${f}`, root)) problems.push(`${cluster}/${f}: refreshed ${latest}, ${p}`)
  }
}
if (problems.length) {
  console.error(problems.map((p) => 'INCOMPLETE ' + p).join('\n'))
  process.exit(1)
}
console.log(`page-updater completion check: ${checked} article(s) ok (${all ? 'full sweep' : `since ${cutoff}`})`)
console.log(`original source / nugget: ${differentiated} article(s) ok (required from dateModified ${requiredFrom})`)
