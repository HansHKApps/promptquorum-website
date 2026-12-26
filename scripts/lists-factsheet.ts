// Prints a JSON fact sheet (from the tool records) for the given tool slugs, or for a filter:
//   npx tsx scripts/lists-factsheet.ts aiko vibe-transcribe
//   npx tsx scripts/lists-factsheet.ts --cat speech-to-text --min-upd 2026-09-26
// Used when writing list pages: every fact on a list comes from these records, never from memory.
import { localAiApps } from '../src/lib/power-local-llm/apps-barrel'

const args = process.argv.slice(2)
const flag = (name: string) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined }
const cat = flag('--cat'), minUpd = flag('--min-upd'), plat = flag('--plat')
let tools = localAiApps as any[]
if (cat || minUpd || plat) {
  tools = tools.filter((t) => (!cat || t.categories.includes(cat)) && (!plat || (t.platforms ?? []).includes(plat)) && (!minUpd || (t.lastUpstreamUpdate ?? '') >= minUpd) && t.reviewSlug && t.locality !== 'cloud' && t.status !== 'archived')
} else {
  tools = args.map((s) => tools.find((x) => x.slug === s) ?? { slug: s, missing: true })
}
console.log(JSON.stringify(tools.map((t) => t.missing ? t : ({
  slug: t.slug, name: t.name, cats: t.categories, ifs: t.interfaces, loc: t.locality, plat: t.platforms, lic: t.license, price: t.price,
  ram: t.hardware?.ramGb, cpuOnly: t.hardware?.cpuOnly, eff: t.installEffort, hq: t.hqCountry, upd: t.lastUpstreamUpdate, rev: t.reviewSlug,
  cmp: t.compare, tag: t.tagline?.en, store: Object.keys(t.storeLinks ?? {}), works: t.worksWith, status: t.status, url: t.url,
})), null, 0).replace(/\},\{/g, '},\n{'))
