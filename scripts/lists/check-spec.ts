// Light pre-flight for a list spec: NO build, NO type-check, NO dev server (they are the memory hogs; the orchestrator runs them).
//   npx tsx scripts/lists/check-spec.ts <slug>
// Checks: 9 locales with the same structure, every pick is a reviewed app, the table size N (>= 3 or skip the page), meta budgets,
// no year/month, no "we tested", no prices/star counts, links point to pages that exist, the guide exists and sits in a hub list.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Lang, ListCopy, ListSpec } from './list-spec'
import { isPlainOpenSourceLicense } from '../../src/lib/power-local-llm/list-roundups'

const LANGS: Lang[] = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const B = (l: Lang) => (l === 'ja' || l === 'zh' ? { t: [24, 32], d: [70, 110] } : l === 'ko' ? { t: [28, 38], d: [70, 110] } : l === 'ar' ? { t: [40, 55], d: [110, 150] } : { t: [48, 58], d: [140, 155] })
const MONTH = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i
const strings = (v: unknown, out: string[] = []): string[] => { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach((x) => strings(x, out)); else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out)); return out }
const keys = (f: string) => new Set([...readFileSync(f, 'utf8').matchAll(/^\s*'([a-z0-9-]+)':/gm)].map((m) => m[1]!))

async function main() {
  const slug = process.argv[2] ?? ''
  const errs: string[] = [], warns: string[] = [], info: string[] = []
  const spec = (await import(pathToFileURL(join('scripts/lists/specs', `${slug}.ts`)).href)).spec as ListSpec
  const recs = JSON.parse(readFileSync('node_modules/.cache/lists-records.json', 'utf8')) as any[]
  const R = new Map(recs.map((t) => [t.slug, t]))
  const reviewed = (t: any) => !!t?.review && t.loc !== 'cloud' && t.up !== 'archived'

  if (spec.slug !== slug) errs.push(`spec.slug "${spec.slug}" != file name "${slug}"`)
  if (!/^[a-z0-9-]+$/.test(slug) || /20\d\d/.test(slug) || MONTH.test(slug)) errs.push('slug must be lowercase words only: no year, no month')
  const held = readFileSync('src/data/seo-holdout.json', 'utf8') + readFileSync('docs/tests/protected-pages.json', 'utf8')
  if (held.includes(`"${slug}"`) || held.includes(`/${slug}"`)) errs.push('this slug is in the hold group or the protected list')

  // locales + structure parity
  const en = spec.copy.en
  for (const l of LANGS) {
    const c = spec.copy[l] as ListCopy | undefined
    if (!c) { errs.push(`missing locale ${l}`); continue }
    if (l !== 'en' && c === en) errs.push(`${l} is the English copy (not translated)`)
    const same = (a: number, b: number, what: string) => a !== b && errs.push(`${l}: ${what} ${a} != en ${b}`)
    same(c.picks.length, en.picks.length, 'picks'); same(c.faq.faqs.length, en.faq.faqs.length, 'faqs'); same(c.tldr.items.length, en.tldr.items.length, 'tldr items')
    same(c.mistakes.items.length, en.mistakes.items.length, 'mistakes'); same(c.how.items.length, en.how.items.length, 'how items'); same(c.which.items.length, en.which.items.length, 'which items')
    if (c.picks.map((p) => p.slug).join() !== en.picks.map((p) => p.slug).join()) errs.push(`${l}: pick slugs/order differ from en`)
    const b = B(l)
    if (['en', 'de', 'fr', 'es', 'pt'].includes(l)) {
      const words = c.leadAnswerBlock.replace(/\{app:[a-z0-9-]+\}/g, 'App').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().split(/\s+/).length
      if (words < 25 || words > 50) errs.push(`${l} leadAnswerBlock is ${words} words (above-fold rule: 25-50)`)
    }
    for (const [f, v, r] of [['seoTitle', c.seoTitle, b.t], ['metaDescription', c.metaDescription, b.d]] as const) if (v.length < r[0]! || v.length > r[1]!) errs.push(`${l} ${f} is ${v.length} chars, budget ${r[0]}-${r[1]}`)
    if (!c.labels?.facts) errs.push(`${l}: labels missing`)
  }
  if (en.picks.length < 6 || en.picks.length > 10) warns.push(`picks: ${en.picks.length} (expected 6-10)`)
  if (en.faq.faqs.length < 6 || en.faq.faqs.length > 10) warns.push(`faqs: ${en.faq.faqs.length} (expected 6-10)`)

  // picks and tokens are real, reviewed, current apps
  const today = Date.now()
  const tokens = new Set<string>(); for (const m of strings(spec.copy).join('\n').matchAll(/\{app:([a-z0-9-]+)\}/g)) tokens.add(m[1]!)
  for (const s of new Set([...en.picks.map((p) => p.slug), ...tokens])) {
    const t = R.get(s)
    if (!t) { errs.push(`app "${s}" is not in the records`); continue }
    if (!reviewed(t)) errs.push(`app "${s}" has no review, is cloud-only or archived`)
    if (!t.upd) warns.push(`app "${s}" has no dated upstream update`)
    else if ((today - new Date(t.upd).getTime()) / 864e5 > 90) warns.push(`app "${s}" is quiet: last update ${t.upd} (over 90 days; do not make it a pick)`)
  }

  // table size
  const f = spec.roundup
  const table = recs.filter((t) => reviewed(t) && !f.exclude?.includes(t.slug) && (f.include?.includes(t.slug) || (t.cats.some((c: string) => f.cats.includes(c)) && (!f.plat || t.plat.includes(f.plat)) && (!f.openSource || (t.price === 'free' && isPlainOpenSourceLicense(t.lic))) && (!f.localOnly || t.loc === 'local'))))
  info.push(`table: ${table.length} apps (cats ${f.cats.join('+')}${f.plat ? ', plat ' + f.plat : ''}${f.openSource ? ', free + plain open-source licence' : ''}${f.localOnly ? ', runs locally only' : ''})`)
  if (table.length < 3) errs.push(`only ${table.length} apps fit: fewer than 3, so skip this page and report it`) // owner 2027-01-02: a best list can be written from three apps
  for (const p of en.picks) if (!table.some((t) => t.slug === p.slug)) warns.push(`pick "${p.slug}" is not in the table: add it to roundup.include`)

  // text hygiene (English text; the other locales are translations of it)
  const enText = strings(spec.copy.en)
  for (const s of [en.title, en.seoTitle, en.metaDescription, en.twitterDescription]) if (/20\d\d/.test(s) || MONTH.test(s)) errs.push(`year or month in a title/meta: "${s}"`)
  for (const s of enText) {
    if (/\b(we|our)\s+(tested|measured|benchmarked|ran)\b/i.test(s)) errs.push(`first-person test claim: "${s.slice(0, 90)}"`)
    if (/\b(written|generated) by (an? )?(AI|Claude)\b|AI-written/i.test(s)) errs.push(`AI-authorship wording: "${s.slice(0, 90)}"`)
    if (/\b\d[\d,.]*\s*k?\s*(GitHub )?(stars|★)/i.test(s)) errs.push(`typed star count: "${s.slice(0, 90)}"`)
    if (/[$€£¥]\s?\d|\b\d+\s?(USD|EUR)\b/.test(s)) warns.push(`price in text (rule: labels only, no amounts): "${s.slice(0, 90)}"`)
    if (/\b(fastest|most accurate|tokens? per second|tok\/s|benchmark)/i.test(s)) warns.push(`speed/accuracy wording (only OK as "did not benchmark"): "${s.slice(0, 90)}"`)
  }

  // links
  const known = new Map<string, Set<string>>([['power-local-llm', keys('src/lib/power-local-llm/slugs.ts')], ['local-llms', keys('src/lib/local-llms/slugs.ts')], ['prompt-bites', keys('src/lib/prompt-bites/slugs.ts')]])
  const planned = new Set(readdirSync('scripts/lists/specs').filter((x) => x.endsWith('.ts')).map((x) => x.slice(0, -3)))
  const links = [...strings(spec.copy.en).join('\n').matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1]!)
  for (const u of new Set(links)) {
    const m = /^\/(power-local-llm|local-llms|prompt-bites)\/([a-z0-9-]+)$/.exec(u)
    if (u === '/directory') continue
    if (!m) { warns.push(`link not checked: ${u}`); continue }
    if (!known.get(m[1]!)!.has(m[2]!) && !(m[1] === 'power-local-llm' && planned.has(m[2]!))) errs.push(`link target does not exist: ${u}`)
    if (held.includes(`/${m[2]}"`) || held.includes(`"${m[2]}"`)) info.push(`links to a held/frozen page (one-way link is fine, never edit that page): ${u}`)
  }
  if (!known.get('power-local-llm')!.has(spec.guideSlug)) errs.push(`guideSlug "${spec.guideSlug}" does not exist`)
  if (!links.includes(`/power-local-llm/${spec.guideSlug}`)) warns.push(`related links do not include the guide /power-local-llm/${spec.guideSlug}`)
  const hub = readFileSync('src/lib/power-local-llm/page-helpers.tsx', 'utf8').split('\n')
  if (!hub.some((l) => l.trim() === `'${spec.guideSlug}',`)) errs.push(`guide "${spec.guideSlug}" is not in any HUB_THEMES list, so the page cannot be placed in a hub`)

  info.forEach((x) => console.log('info  ', x)); warns.forEach((x) => console.log('WARN  ', x)); errs.forEach((x) => console.log('ERROR ', x))
  console.log(errs.length ? `FAIL: ${errs.length} error(s), ${warns.length} warning(s)` : `OK: 0 errors, ${warns.length} warning(s)`)
  process.exit(errs.length ? 1 : 0)
}
main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1) })
