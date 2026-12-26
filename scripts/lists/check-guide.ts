// Light pre-flight for a topic GUIDE spec (no build, no type-check, no dev server).
//   npx tsx scripts/lists/check-guide.ts <slug>
// Checks: 9 locales with the same structure, table size N (>= 8), meta budgets, no year/month, no "we tested", no winner wording,
// {app:} tokens are reviewed apps, links point to pages that exist, the list page and the umbrella guide exist.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Lang, GuideCopy, GuideSpec } from './guide-spec'
import { isPlainOpenSourceLicense } from '../../src/lib/power-local-llm/list-roundups'

const LANGS: Lang[] = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const B = (l: Lang) => (l === 'ja' || l === 'zh' ? { t: [24, 32], d: [70, 110] } : l === 'ko' ? { t: [28, 38], d: [70, 110] } : l === 'ar' ? { t: [40, 55], d: [110, 150] } : { t: [48, 58], d: [140, 155] })
const MONTH = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i
const strings = (v: unknown, out: string[] = []): string[] => { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach((x) => strings(x, out)); else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out)); return out }
const keys = (f: string) => new Set([...readFileSync(f, 'utf8').matchAll(/^\s*'([a-z0-9-]+)':/gm)].map((m) => m[1]!))

async function main() {
  const slug = process.argv[2] ?? ''
  const errs: string[] = [], warns: string[] = [], info: string[] = []
  const spec = (await import(pathToFileURL(join('scripts/lists/specs', `${slug}.ts`)).href)).spec as GuideSpec
  const recs = JSON.parse(readFileSync('node_modules/.cache/lists-records.json', 'utf8')) as any[]
  const R = new Map(recs.map((t) => [t.slug, t]))
  const reviewed = (t: any) => !!t?.review && t.loc !== 'cloud' && t.up !== 'archived'

  if (spec.slug !== slug) errs.push(`spec.slug "${spec.slug}" != file name "${slug}"`)
  if (!/^[a-z0-9-]+$/.test(slug) || /20\d\d/.test(slug) || MONTH.test(slug)) errs.push('slug must be lowercase words only: no year, no month')
  const held = readFileSync('src/data/seo-holdout.json', 'utf8') + readFileSync('docs/tests/protected-pages.json', 'utf8')
  if (held.includes(`"${slug}"`) || held.includes(`/${slug}"`)) errs.push('this slug is in the hold group or the protected list')

  const en = spec.copy.en
  for (const l of LANGS) {
    const c = spec.copy[l] as GuideCopy | undefined
    if (!c) { errs.push(`missing locale ${l}`); continue }
    if (l !== 'en' && c === en) errs.push(`${l} is the English copy (not translated)`)
    const same = (a: number, b: number, what: string) => a !== b && errs.push(`${l}: ${what} ${a} != en ${b}`)
    same(c.faq.faqs.length, en.faq.faqs.length, 'faqs'); same(c.tldr.items.length, en.tldr.items.length, 'tldr items'); same(c.kinds.items.length, en.kinds.items.length, 'kinds items')
    same(c.differ.items.length, en.differ.items.length, 'differ items'); same(c.read.items.length, en.read.items.length, 'read items'); same(c.limits.items.length, en.limits.items.length, 'limits items')
    const b = B(l)
    if (['en', 'de', 'fr', 'es', 'pt'].includes(l)) {
      const words = c.leadAnswerBlock.replace(/\{app:[a-z0-9-]+\}/g, 'App').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().split(/\s+/).length
      if (words < 25 || words > 50) errs.push(`${l} leadAnswerBlock is ${words} words (above-fold rule: 25-50)`)
    }
    for (const [f, v, r] of [['seoTitle', c.seoTitle, b.t], ['metaDescription', c.metaDescription, b.d]] as const) if (v.length < r[0]! || v.length > r[1]!) errs.push(`${l} ${f} is ${v.length} chars, budget ${r[0]}-${r[1]}`)
  }
  if (en.kinds.items.length < 3 || en.kinds.items.length > 8) warns.push(`kinds: ${en.kinds.items.length} (expected 3-8)`)
  if (en.faq.faqs.length < 6 || en.faq.faqs.length > 10) warns.push(`faqs: ${en.faq.faqs.length} (expected 6-10)`)

  const today = Date.now()
  const tokens = new Set<string>(); for (const m of strings(spec.copy).join('\n').matchAll(/\{app:([a-z0-9-]+)\}/g)) tokens.add(m[1]!)
  for (const s of tokens) {
    const t = R.get(s)
    if (!t) { errs.push(`app "${s}" is not in the records`); continue }
    if (!reviewed(t)) errs.push(`app "${s}" has no review, is cloud-only or archived`)
    else if (t.upd && (today - new Date(t.upd).getTime()) / 864e5 > 90) warns.push(`app "${s}" is quiet: last update ${t.upd} (over 90 days)`)
  }

  const f = spec.roundup
  const table = recs.filter((t) => reviewed(t) && !f.exclude?.includes(t.slug) && (f.include?.includes(t.slug) || (t.cats.some((c: string) => f.cats.includes(c)) && (!f.plat || t.plat.includes(f.plat)) && (!f.openSource || (t.price === 'free' && isPlainOpenSourceLicense(t.lic))) && (!f.localOnly || t.loc === 'local'))))
  info.push(`table: ${table.length} apps (cats ${f.cats.join('+')})`)
  if (table.length < 8) errs.push(`only ${table.length} apps fit: fewer than 8`)
  if (!f.columns?.includes('interfaces')) warns.push(`roundup.columns should include 'interfaces' (the "how you use it" column)`)

  const enText = strings(spec.copy.en)
  for (const s of [en.title, en.seoTitle, en.metaDescription, en.twitterDescription]) if (/20\d\d/.test(s) || MONTH.test(s)) errs.push(`year or month in a title/meta: "${s}"`)
  for (const s of enText) {
    if (/\b(we|our)\s+(tested|measured|benchmarked|ran)\b/i.test(s)) errs.push(`first-person test claim: "${s.slice(0, 90)}"`)
    if (/\b(written|generated) by (an? )?(AI|Claude)\b|AI-written/i.test(s)) errs.push(`AI-authorship wording: "${s.slice(0, 90)}"`)
    if (/\b\d[\d,.]*\s*k?\s*(GitHub )?(stars|★)/i.test(s)) errs.push(`typed star count: "${s.slice(0, 90)}"`)
    if (/[$€£¥]\s?\d|\b\d+\s?(USD|EUR)\b/.test(s)) warns.push(`price in text (rule: labels only, no amounts): "${s.slice(0, 90)}"`)
    if (/\b(fastest|most accurate|tokens? per second|tok\/s|benchmark)/i.test(s)) warns.push(`speed/accuracy wording (only OK as "did not benchmark"): "${s.slice(0, 90)}"`)
    if (/\b(winner|top pick|our pick|the best|best overall|we recommend|ranked? #?1)\b/i.test(s)) warns.push(`winner wording in a guide (a guide has no winner; picks belong to the list page): "${s.slice(0, 90)}"`)
  }

  const known = new Map<string, Set<string>>([['power-local-llm', keys('src/lib/power-local-llm/slugs.ts')], ['local-llms', keys('src/lib/local-llms/slugs.ts')], ['prompt-bites', keys('src/lib/prompt-bites/slugs.ts')]])
  const planned = new Set([...readdirSync('scripts/lists/specs').filter((x) => x.endsWith('.ts')).map((x) => x.slice(0, -3)), ...readFileSync('scripts/lists/guide-slugs.txt', 'utf8').split('\n').filter(Boolean)])
  const links = [...strings(spec.copy.en).join('\n').matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1]!)
  for (const u of new Set(links)) {
    const m = /^\/(power-local-llm|local-llms|prompt-bites)\/([a-z0-9-]+)$/.exec(u)
    if (u === '/directory') continue
    if (!m) { warns.push(`link not checked: ${u}`); continue }
    if (!known.get(m[1]!)!.has(m[2]!) && !(m[1] === 'power-local-llm' && planned.has(m[2]!))) errs.push(`link target does not exist: ${u}`)
    if (held.includes(`/${m[2]}"`) || held.includes(`"${m[2]}"`)) info.push(`links to a held/frozen page (one-way link is fine, never edit that page): ${u}`)
  }
  if (spec.listSlug) {
    if (!known.get('power-local-llm')!.has(spec.listSlug)) errs.push(`listSlug "${spec.listSlug}" does not exist`)
    if (!links.includes(`/power-local-llm/${spec.listSlug}`)) errs.push(`the guide must link its list page /power-local-llm/${spec.listSlug}`)
  }
  if (!known.get('power-local-llm')!.has(spec.guideSlug)) errs.push(`guideSlug "${spec.guideSlug}" does not exist`)
  if (!links.includes(`/power-local-llm/${spec.guideSlug}`)) warns.push(`related links do not include the umbrella guide /power-local-llm/${spec.guideSlug}`)
  const hub = readFileSync('src/lib/power-local-llm/page-helpers.tsx', 'utf8').split('\n')
  if (!hub.some((l) => l.trim() === `'${spec.guideSlug}',`)) errs.push(`guide "${spec.guideSlug}" is not in any HUB_THEMES list`)

  info.forEach((x) => console.log('info  ', x)); warns.forEach((x) => console.log('WARN  ', x)); errs.forEach((x) => console.log('ERROR ', x))
  console.log(errs.length ? `FAIL: ${errs.length} error(s), ${warns.length} warning(s)` : `OK: 0 errors, ${warns.length} warning(s)`)
  process.exit(errs.length ? 1 : 0)
}
main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1) })
