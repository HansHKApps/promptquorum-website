#!/usr/bin/env node
// Checks the affiliate-banner pilot assignment (src/lib/affiliate-banners/assignment.ts): 72 treated groups (18 per
// cell), 27 controls, current URLs only, expansion reproducible from its seed, no overlap with the promo pilot (groups or controls), every page exists and is an
// affiliate-regime page (affiliateDisclosure: true), controls are not treated. Run: npm run test:affiliate-banner-assignment
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'
import { assignExpansion, INPUT_FILE } from './assign-affiliate-banner-expansion.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })
const { AFF_BANNER_GROUPS, AFF_BANNER_CONTROLS, AFF_BANNER_GROUPS_PHASE1, AFF_BANNER_CONTROLS_PHASE1, AFF_BANNER_EXPANSION_GROUPS, AFF_BANNER_EXPANSION_CONTROLS, AFF_BANNER_NOFIT_CONTROLS } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/assignment.ts'))
const { AFF_BANNER_PHASE2_START } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/config.ts'))
const { phaseOfDay, assignmentOfPhase } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/phases.ts'))
const { placementFor } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/lookup.ts'))
const { PILOT_GROUPS, PILOT_CONTROLS } = await jiti.import(path.join(ROOT, 'src/lib/promo/pilot.ts'))
const maps = {
  'local-llms': (await jiti.import(path.join(ROOT, 'src/lib/local-llms/slugs.ts'))).LLM_SLUG_TO_KEY,
  'power-local-llm': (await jiti.import(path.join(ROOT, 'src/lib/power-local-llm/slugs.ts'))).POWER_LLM_SLUG_TO_KEY,
}
const { AFF_BANNER_PAGE_OFFERS } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/page-offers.ts'))
const { BANNER_OFFERS } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/offers.ts'))
const { BANNER_UI } = await jiti.import(path.join(ROOT, 'src/lib/affiliate-banners/copy.ts'))
const errors = []
const fail = (m) => errors.push(m)

const treated = Object.entries(AFF_BANNER_GROUPS)
if (treated.length !== 72) fail(`expected 72 treated groups, got ${treated.length}`)
const per = {}
for (const [, e] of treated) per[e.cell] = (per[e.cell] ?? 0) + 1
const EXPECT = { A1: 18, A3: 18, B1: 18, B3: 18 }
for (const c of Object.keys(EXPECT)) if (per[c] !== EXPECT[c]) fail(`${c}: expected ${EXPECT[c]} groups, got ${per[c] ?? 0}`)
if (AFF_BANNER_CONTROLS.length !== 27) fail(`expected 27 controls, got ${AFF_BANNER_CONTROLS.length}`)
if (new Set(AFF_BANNER_CONTROLS).size !== AFF_BANNER_CONTROLS.length) fail('duplicate controls')

const promo = new Set([...Object.keys(PILOT_GROUPS), ...Object.values(PILOT_CONTROLS)])
const all = [...treated.map(([k]) => k), ...AFF_BANNER_CONTROLS, ...AFF_BANNER_NOFIT_CONTROLS]
const treatedSet = new Set(treated.map(([k]) => k))
for (const k of AFF_BANNER_CONTROLS) if (treatedSet.has(k)) fail(`${k}: is both treated and control`)
for (const k of all) if (promo.has(k)) fail(`${k}: overlaps the promo pilot (groups or controls)`)

// No-fit controls: exactly the 21 excluded pages with the reason "none of the 13 offers fits", never treated, never a random control, no banner.
{
  const frozen = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf8'))
  const want = frozen.excluded.filter((e) => e.reason.startsWith('none of the 13 offers fits')).map((e) => e.key).sort()
  if (want.length !== 21) fail(`the frozen input must hold 21 no-fit pages, got ${want.length}`)
  if (JSON.stringify([...AFF_BANNER_NOFIT_CONTROLS].sort()) !== JSON.stringify(want)) fail('AFF_BANNER_NOFIT_CONTROLS differs from the no-fit pages of the frozen input')
  if (new Set(AFF_BANNER_NOFIT_CONTROLS).size !== AFF_BANNER_NOFIT_CONTROLS.length) fail('duplicate no-fit controls')
  for (const k of AFF_BANNER_NOFIT_CONTROLS) {
    if (AFF_BANNER_GROUPS[k]) fail(`${k}: a no-fit control must never be treated`)
    if (AFF_BANNER_CONTROLS.includes(k)) fail(`${k}: is both a random control and a no-fit control`)
  }
}

// Phases: the frozen phase 1 lists (52 treated, 20 controls) plus the expansion (18 treated, 7 controls) are the phase 2 lists; the start day is a real date.
{
  const c1 = {}
  for (const e of Object.values(AFF_BANNER_GROUPS_PHASE1)) c1[e.cell] = (c1[e.cell] ?? 0) + 1
  if (Object.keys(AFF_BANNER_GROUPS_PHASE1).length !== 52 || JSON.stringify(c1) !== JSON.stringify({ A1: 13, A3: 14, B1: 13, B3: 12 })) fail(`phase 1 must stay 52 treated groups (A1 13, A3 14, B1 13, B3 12), got ${JSON.stringify(c1)}`)
  if (AFF_BANNER_CONTROLS_PHASE1.length !== 20) fail(`phase 1 must stay 20 controls, got ${AFF_BANNER_CONTROLS_PHASE1.length}`)
  if (Object.keys(AFF_BANNER_EXPANSION_GROUPS).length !== 20 || AFF_BANNER_EXPANSION_CONTROLS.length !== 7) fail('the expansion must be 20 treated groups and 7 controls')
  for (const k of Object.keys(AFF_BANNER_EXPANSION_GROUPS)) if (AFF_BANNER_GROUPS_PHASE1[k]) fail(`${k}: in the phase 1 list and in the expansion`)
  for (const k of AFF_BANNER_EXPANSION_CONTROLS) if (AFF_BANNER_CONTROLS_PHASE1.includes(k)) fail(`${k}: control in phase 1 and in the expansion`)
  for (const [k, e] of Object.entries(AFF_BANNER_GROUPS_PHASE1)) if (AFF_BANNER_GROUPS[k]?.cell !== e.cell) fail(`${k}: the cell changed between phase 1 and phase 2`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(AFF_BANNER_PHASE2_START) || Number.isNaN(Date.parse(AFF_BANNER_PHASE2_START))) fail(`AFF_BANNER_PHASE2_START is not a date: ${AFF_BANNER_PHASE2_START}`)
  else {
    const d = new Date(AFF_BANNER_PHASE2_START + 'T00:00:00Z'); const before = new Date(d); before.setUTCDate(d.getUTCDate() - 1); const long = new Date(d); long.setUTCDate(d.getUTCDate() - 5)
    const at = phaseOfDay(AFF_BANNER_PHASE2_START), tr = phaseOfDay(before.toISOString().slice(0, 10)), old = phaseOfDay(long.toISOString().slice(0, 10))
    if (at.phase !== 2 || tr.phase !== null || !tr.transition || old.phase !== 1) fail('phaseOfDay: start day must be phase 2, the day before the transition day, earlier days phase 1')
    if (assignmentOfPhase(1).controls.length !== 20 || assignmentOfPhase(2).controls.length !== 27) fail('assignmentOfPhase returns the wrong lists')
  }
}

// Placement: phase 1 = every treated group at AP2, phase 2 = every treated group at AP1 (owner decision 2026-12-02, no rotation).
for (const k of Object.keys(AFF_BANNER_GROUPS)) {
  if (placementFor(k, 1) !== 'AP2') fail(`${k}: phase 1 must be AP2`)
  if (placementFor(k, 2) !== 'AP1') fail(`${k}: phase 2 must be AP1`)
}

// A key must be the page's current URL: an old slug redirects, so its views and events are recorded under the new one.
for (const k of all) {
  const [, c, slug] = k.split('/')
  if (maps[c] && !(slug in maps[c])) fail(`${k}: not a current URL slug`)
}

// A redirected address never renders the page, so it can neither show a banner nor serve as a control.
const redirected = new Set([...fs.readFileSync(path.join(ROOT, 'next.config.ts'), 'utf8').matchAll(/source:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]))
for (const k of all) if (redirected.has(k)) fail(`${k}: this address is redirected in next.config.ts`)

const file = (k) => {
  const [, c, slug] = k.split('/')
  const name = maps[c]?.[slug] ?? slug
  const dir = path.join(ROOT, 'src/lib', c, 'articles')
  // Article files keep their old year name after a URL rename.
  const withYear = [name, `${name}-2026`, `${name}-2027`, name.replace('-trend-', '-trend-2027-')].find((n) => fs.existsSync(path.join(dir, n + '.ts')))
  return path.join(dir, (withYear ?? name) + '.ts')
}
for (const k of all) {
  const f = file(k)
  if (!fs.existsSync(f)) { fail(`${k}: article file not found (${path.relative(ROOT, f)})`); continue }
  if (!fs.readFileSync(f, 'utf8').includes('affiliateDisclosure: true')) fail(`${k}: not an affiliate-regime page`)
}
// The 2026-12-01 expansion must match what the seeded script draws from its frozen input.
const input = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf8'))
const drawn = assignExpansion(input)
for (const k of input.removedAfterDraw ?? []) if (AFF_BANNER_GROUPS[k] || AFF_BANNER_PAGE_OFFERS[k]) fail(`${k}: removed after the draw but still treated or has offers`)
if (Object.keys(AFF_BANNER_EXPANSION_GROUPS).length !== drawn.treated.length) fail('the expansion groups differ in number from the seeded draw')
for (const r of drawn.treated) {
  const e = AFF_BANNER_GROUPS[r.key]
  if (!e || e.cell !== r.cell || e.tier !== r.tier) fail(`${r.key}: differs from the seeded draw (expected ${r.cell}, ${r.tier})`)
  if (JSON.stringify(AFF_BANNER_PAGE_OFFERS[r.key]) !== JSON.stringify(r.offers)) fail(`${r.key}: offers differ from the expansion input`)
}
for (const r of drawn.controls) if (!AFF_BANNER_CONTROLS.includes(r.key)) fail(`${r.key}: should be a control (seeded draw)`)
const u = '/power-local-llm/uncensored-local-llm-creative-writing-ethics'
if (AFF_BANNER_GROUPS[u]) fail('the uncensored page was removed from the affiliate programme and must not be a treated group')

// Offers: A cells need 1 offer, B cells 2 (distinct); every offer has 9-locale copy and enough merchants; plain URLs only.
const LOCALES = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
for (const [k, e] of treated) {
  const ids = AFF_BANNER_PAGE_OFFERS[k] ?? []
  const need = e.cell.startsWith('B') ? 2 : 1
  if (ids.length !== need) fail(`${k}: cell ${e.cell} needs ${need} offer(s), has ${ids.length}`)
  if (new Set(ids).size !== ids.length) fail(`${k}: duplicate offers`)
  for (const id of ids) if (!BANNER_OFFERS[id]) fail(`${k}: unknown offer ${id}`)
}
for (const k of Object.keys(AFF_BANNER_PAGE_OFFERS)) if (!AFF_BANNER_GROUPS[k]) fail(`${k}: offers set for a page that is not a treated group`)
for (const [id, o] of Object.entries(BANNER_OFFERS)) {
  for (const l of LOCALES) {
    const c = o.copy[l]
    if (!c?.headline || !c?.reason || !c?.bestFor) fail(`offer ${id}/${l}: missing copy`)
    const m = o.merchantsByLocale[l] ?? []
    if (m.length < 3) fail(`offer ${id}/${l}: ${m.length} merchants, need 3 for the 3-merchant arms`)
    for (const x of m) {
      if (!/^https:\/\//.test(x.url)) fail(`offer ${id}/${l}: ${x.vendor} url is not https`)
      if (/[?&](tag|aff|affid|affiliate|ref|utm_)[a-z_]*=/i.test(x.url)) fail(`offer ${id}/${l}: ${x.vendor} url carries a tracking/affiliate parameter`)
      if (x.affiliateStatus !== 'none') fail(`offer ${id}/${l}: ${x.vendor} affiliateStatus must be 'none' during the pilot`)
      if (x.verifiedAt || x.priceRange) fail(`offer ${id}/${l}: ${x.vendor} carries a price; the pilot shows none`)
    }
  }
}
// Disclosure: 9 locales, must never claim the link is an ad/sponsored/affiliate-paid.
for (const l of LOCALES) {
  const u = BANNER_UI[l]
  if (!u?.disclosure || !u?.cta?.includes('{vendor}') || !u?.tag || !u?.label) fail(`BANNER_UI.${l}: incomplete`)
  if (/\b(sponsored|anzeige|werbung|publicit[eé]|sponsoris[eé]|広告|广告|publicidad|patrocinado|إعلان|광고)\b/i.test(u.disclosure)) fail(`BANNER_UI.${l}: disclosure must not call the banner an ad`)
}

if (errors.length) { console.error('affiliate-banner assignment: FAIL\n' + errors.map((e) => ' - ' + e).join('\n')); process.exit(1) }
console.log(`affiliate-banner assignment: OK (${treated.length} treated, ${AFF_BANNER_CONTROLS.length} random controls + ${AFF_BANNER_NOFIT_CONTROLS.length} no-fit controls, ${JSON.stringify(per)})`)
