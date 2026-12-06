#!/usr/bin/env node
// Checks the Ask Hans banner pilot (src/lib/ask-hans-banners): wave 1 = 50 groups (20 with mid40+mid70, 20 side panels: 10 left / 10 right), wave 2 = 43 groups (17 with mid40+mid70 and a panel: 9 left / 8 right), none on prompt-engineering pages, variants balanced
// (max-min <= 1), every page exists in its cluster's slug map, no page is in another pilot (promo, affiliate, ad test, Academy waves 1+2) or an exclusion list, controls are distinct and unbannered,
// and the copy has all 9 locales for every variant and field, no "free" claim and no superlative. Run: npm run test:ask-hans-banner-pilot
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })
const imp = (p) => jiti.import(path.join(ROOT, p))
const { ASK_HANS_BANNER_GROUPS: G, ASK_HANS_BANNER_CONTROLS: C } = await imp('src/lib/ask-hans-banners/pilot.ts')
const { ASK_HANS_BANNER_COPY, ASK_HANS_BANNER_UI, ASK_HANS_BANNER_MARKER } = await imp('src/lib/ask-hans-banners/copy.ts')
const { PILOT_GROUPS, PILOT_CONTROLS, PILOT_EXCLUDED } = await imp('src/lib/promo/pilot.ts')
const A = await imp('src/lib/affiliate-banners/assignment.ts')
const R = await imp('src/lib/affiliate-banners/rollout.ts')
const X = await imp('src/lib/affiliate-banners/extra.ts')
const { AD_TEST_PAGES } = await imp('src/lib/ad-test/config.ts')
const { ACADEMY_BANNER_GROUPS, ACADEMY_BANNER_CONTROLS } = await imp('src/lib/academy-banners/pilot.ts')
const maps = {
  'local-llms': (await imp('src/lib/local-llms/slugs.ts')).LLM_SLUG_TO_KEY,
  'power-local-llm': (await imp('src/lib/power-local-llm/slugs.ts')).POWER_LLM_SLUG_TO_KEY,
  'prompt-bites': (await imp('src/lib/prompt-bites/slugs.ts')).PROMPT_BITES_SLUG_TO_KEY,
  'prompt-engineering': (await imp('src/lib/prompt-engineering/slugs.ts')).PE_SLUG_TO_KEY,
}
const errors = []
const fail = (m) => errors.push(m)
const LOCALES = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']

const all = Object.entries(G)
const cnt = (arr, f) => arr.filter(([, e]) => f(e)).length
const entries = all.filter(([, e]) => !e.wave)
const w2 = all.filter(([, e]) => e.wave === 2)
const w3 = all.filter(([, e]) => e.wave === 3)
if (w3.length !== 207) fail(`expected 207 wave 3 groups, got ${w3.length}`)
if (cnt(w3, (e) => e.mid40 && e.mid70) !== 83 || cnt(w3, (e) => e.mid40 || e.mid70) !== 83) fail('wave 3: expected 83 groups with mid40+mid70')
if (cnt(w3, (e) => e.panel === 'left') !== 42 || cnt(w3, (e) => e.panel === 'right') !== 41) fail('wave 3: expected 42 left + 41 right panels')
if (entries.length !== 50) fail(`expected 50 wave 1 groups, got ${entries.length}`)
if (w2.length !== 43) fail(`expected 43 wave 2 groups, got ${w2.length}`)
if (cnt(entries, (e) => e.mid40 && e.mid70) !== 20 || cnt(entries, (e) => e.mid40 || e.mid70) !== 20) fail('wave 1: expected 20 groups with mid40+mid70')
if (cnt(entries, (e) => e.panel === 'left') !== 10 || cnt(entries, (e) => e.panel === 'right') !== 10) fail('wave 1: expected 10 left + 10 right panels')
if (cnt(w2, (e) => e.mid40 && e.mid70) !== 17 || cnt(w2, (e) => e.mid40 || e.mid70) !== 17) fail('wave 2: expected 17 groups with mid40+mid70')
if (cnt(w2, (e) => e.panel === 'left') !== 9 || cnt(w2, (e) => e.panel === 'right') !== 8) fail('wave 2: expected 9 left + 8 right panels')
const mids = cnt(all, (e) => e.mid40 && e.mid70)
const L = cnt(all, (e) => e.panel === 'left'), Rr = cnt(all, (e) => e.panel === 'right')
for (const [k, e] of all) {
  if (e.top !== true) fail(`${k}: top banner missing`)
  if (e.panel && k.startsWith('/prompt-engineering/')) fail(`${k}: the prompt-engineering template has no side-panel wrapper`)
}
const vc = { A: 0, B: 0, C: 0, D: 0 }
for (const [k, e] of all) { if (!(e.variant in vc)) fail(`${k}: bad variant ${e.variant}`); else vc[e.variant]++ }
if (Math.max(...Object.values(vc)) - Math.min(...Object.values(vc)) > 1) fail(`variants not balanced: ${JSON.stringify(vc)}`)

const excluded = new Set([
  ...Object.keys(PILOT_GROUPS), ...Object.keys(PILOT_CONTROLS), ...Object.values(PILOT_CONTROLS), ...PILOT_EXCLUDED, ...AD_TEST_PAGES,
  ...Object.keys(A.AFF_BANNER_GROUPS), ...A.AFF_BANNER_CONTROLS, ...A.AFF_BANNER_NOFIT_CONTROLS, ...Object.keys(R.AFF_BANNER_ROLLOUT), ...Object.keys(X.AFF_EXTRA_BANNERS),
  ...Object.keys(ACADEMY_BANNER_GROUPS), ...Object.keys(ACADEMY_BANNER_CONTROLS),
])
const exists = (p) => { const [, c, s] = p.split('/'); return !!maps[c]?.[s] }
for (const k of Object.keys(G)) {
  if (!exists(k)) fail(`${k}: not in its cluster slug map`)
  if (excluded.has(k)) fail(`${k}: has another banner (promo pilot, affiliate, ad test, Academy) or is in an exclusion list`)
}
const seen = new Set()
for (const [c, t] of Object.entries(C)) {
  if (!exists(c)) fail(`control ${c}: not in its cluster slug map`)
  if (G[c]) fail(`control ${c} is a treated page`)
  if (excluded.has(c)) fail(`control ${c} is in another pilot or an exclusion list`)
  if (!G[t]) fail(`control ${c} points to a page that is not a treated group (${t})`)
  if (seen.has(t)) fail(`two controls for ${t}`)
  seen.add(t)
}

// Copy: all 9 locales, every field non-empty; same rules as the Ask Hans promo copy: no "free", no superlatives, no accuracy claims
const FREE = [/\bfree\b/i, /kostenlos|gratis/i, /gratuit/i, /de graça|grátis/i, /無料/, /免费/, /무료/, /مجان/]
const SUPERLATIVES = /\b(best|leading|ultimate|#1|number one|world's|always|guarantee|accurate)\b|beste|meilleur|mejor|melhor|最高|最好|最佳|최고|الأفضل/i
for (const v of ['A', 'B', 'C', 'D']) {
  for (const l of LOCALES) {
    const t = ASK_HANS_BANNER_COPY[v]?.[l]
    if (!t) { fail(`copy ${v}/${l} missing`); continue }
    for (const f of ['headline', 'sub', 'short']) {
      if (!t[f]?.trim()) fail(`copy ${v}/${l}.${f} empty`)
      for (const re of FREE) if (re.test(t[f] ?? '')) fail(`copy ${v}/${l}.${f} has a "free" claim: ${t[f]}`)
      if (SUPERLATIVES.test(t[f] ?? '')) fail(`copy ${v}/${l}.${f} has a superlative / accuracy claim: ${t[f]}`)
    }
  }
}
for (const l of LOCALES) for (const f of ['own', 'open']) if (!ASK_HANS_BANNER_UI[l]?.[f]?.trim()) fail(`ui ${l}.${f} missing`)
if (ASK_HANS_BANNER_MARKER !== 'ASK HANS') fail('marker must be ASK HANS')

if (errors.length) { console.error(`FAIL (${errors.length})\n- ` + errors.join('\n- ')); process.exit(1) }
console.log(`OK: ${all.length} groups (${entries.length} + ${w2.length} + ${w3.length}) (${mids} with mid banners, ${L}+${Rr} panels), variants ${JSON.stringify(vc)}, ${Object.keys(C).length} controls, copy complete in 9 locales.`)
