// One-time snapshot of the tool records for the list tooling, so agents can query facts (scripts/lists/q.py) without
// loading ~1,500 TypeScript modules each time (that load is the heavy part of any list job).
//   npx tsx scripts/lists/dump-records.ts   ->  node_modules/.cache/lists-records.json
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { localAiApps } from '../../src/lib/power-local-llm/apps-barrel'

const idx = JSON.parse(readFileSync('src/generated/feature-review-index.json', 'utf8')) as Record<string, { urlSlug: string; url: string }>
const rows = (localAiApps as any[]).map((t) => ({
  slug: t.slug, name: t.name, url: t.url ?? null, cats: t.categories ?? [], ifs: t.interfaces ?? [], loc: t.locality ?? null,
  plat: t.platforms ?? [], lic: t.license ?? null, price: t.price ?? null, ram: t.hardware?.ramGb ?? null, cpuOnly: t.hardware?.cpuOnly ?? null,
  eff: t.installEffort ?? null, hq: t.hqCountry ?? null, upd: t.lastUpstreamUpdate ?? null, review: idx[t.slug]?.url ?? null,
  cmp: t.compare ?? null, tag: t.tagline?.en ?? null, works: t.worksWith ?? null, status: t.status ?? null, up: t.upstreamStatus?.state ?? null,
  store: Object.keys(t.storeLinks ?? {}),
}))
mkdirSync('node_modules/.cache', { recursive: true })
writeFileSync('node_modules/.cache/lists-records.json', JSON.stringify(rows))
console.log(`wrote node_modules/.cache/lists-records.json: ${rows.length} apps, ${rows.filter((r) => r.review).length} with a review`)
