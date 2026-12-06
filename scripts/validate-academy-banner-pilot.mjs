#!/usr/bin/env node
// Checks the Academy banner pilot (src/lib/academy-banners): wave 1 = 50 groups (20 with mid40+mid70, 20 with a panel: 10 left / 10 right), wave 2 = 200 groups (80 mid, 40 left + 40 right panels; app reviews allowed), variants balanced (max-min <= 1),
// every page exists in its cluster's slug map, no page is in another pilot or an exclusion list, controls are distinct and unbannered, and the copy has all 9 locales
// for every variant and field with no banned word. Run: npm run test:academy-banner-pilot
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url, { tsconfigPaths: true })
const imp = (p) => jiti.import(path.join(ROOT, p))
const { ACADEMY_BANNER_GROUPS: G, ACADEMY_BANNER_CONTROLS: C } = await imp('src/lib/academy-banners/pilot.ts')
const { ACADEMY_BANNER_COPY, ACADEMY_BANNER_UI, ACADEMY_BANNER_MARKER } = await imp('src/lib/academy-banners/copy.ts')
const { PILOT_GROUPS, PILOT_CONTROLS, PILOT_EXCLUDED } = await imp('src/lib/promo/pilot.ts')
const A = await imp('src/lib/affiliate-banners/assignment.ts')
const R = await imp('src/lib/affiliate-banners/rollout.ts')
const X = await imp('src/lib/affiliate-banners/extra.ts')
const { AD_TEST_PAGES } = await imp('src/lib/ad-test/config.ts')
const maps = {
  'local-llms': (await imp('src/lib/local-llms/slugs.ts')).LLM_SLUG_TO_KEY,
  'power-local-llm': (await imp('src/lib/power-local-llm/slugs.ts')).POWER_LLM_SLUG_TO_KEY,
  'prompt-bites': (await imp('src/lib/prompt-bites/slugs.ts')).PROMPT_BITES_SLUG_TO_KEY,
  'prompt-engineering': (await imp('src/lib/prompt-engineering/slugs.ts')).PE_SLUG_TO_KEY,
}
const errors = []
const fail = (m) => errors.push(m)
const LOCALES = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']

const entries = Object.entries(G)
const w1 = entries.filter(([, e]) => !e.wave), w2 = entries.filter(([, e]) => e.wave === 2)
if (w1.length !== 50) fail(`wave 1: expected 50 groups, got ${w1.length}`)
if (w2.length !== 200) fail(`wave 2: expected 200 groups, got ${w2.length}`)
if (entries.length !== w1.length + w2.length) fail('unknown wave value')
const tiers = (list, mid, left, right, name) => {
  const m = list.filter(([, e]) => e.mid40 && e.mid70).length
  if (m !== mid || list.filter(([, e]) => e.mid40 || e.mid70).length !== mid) fail(`${name}: expected ${mid} groups with mid40+mid70, got ${m}`)
  const L = list.filter(([, e]) => e.panel === 'left').length, R = list.filter(([, e]) => e.panel === 'right').length
  if (L !== left || R !== right) fail(`${name}: expected ${left} left + ${right} right panels, got ${L} + ${R}`)
  return [m, L, R]
}
const [mids1, L1, R1] = tiers(w1, 20, 10, 10, 'wave 1')
const [mids2, L2, R2] = tiers(w2, 80, 40, 40, 'wave 2')
const mids = mids1 + mids2, L = L1 + L2, Rr = R1 + R2
for (const [k, e] of entries) if (e.top !== true) fail(`${k}: top banner missing`)
const vc = { A: 0, B: 0, C: 0, D: 0 }
for (const [k, e] of entries) { if (!(e.variant in vc)) fail(`${k}: bad variant ${e.variant}`); else vc[e.variant]++ }
if (Math.max(...Object.values(vc)) - Math.min(...Object.values(vc)) > 1) fail(`variants not balanced: ${JSON.stringify(vc)}`)

const excluded = new Set([
  ...Object.keys(PILOT_GROUPS), ...Object.keys(PILOT_CONTROLS), ...Object.values(PILOT_CONTROLS), ...PILOT_EXCLUDED, ...AD_TEST_PAGES,
  ...Object.keys(A.AFF_BANNER_GROUPS), ...A.AFF_BANNER_CONTROLS, ...A.AFF_BANNER_NOFIT_CONTROLS, ...Object.keys(R.AFF_BANNER_ROLLOUT), ...Object.keys(X.AFF_EXTRA_BANNERS),
])
const exists = (p) => { const [, c, s] = p.split('/'); return !!maps[c]?.[s] }
for (const k of Object.keys(G)) {
  if (!exists(k)) fail(`${k}: not in its cluster slug map`)
  if (excluded.has(k)) fail(`${k}: is in the promo pilot, an affiliate banner list, the ad test or an exclusion list`)
  if (!G[k].wave && /-review$|-hands-on-test$/.test(k)) fail(`${k}: app page (review / hands-on test) is only allowed in wave 2`)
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

// Copy: all 9 locales, every field non-empty, no banned word (docs/academy/SPEC.md section 18), headline <= short rules
const BANNED = [
  /diploma|degree|accredit|certif|universit|official|qualification|graduat/i, // en
  /diplom|zertifi|offiziell|hochschule|universität|akkreditiert/i, // de
  /diplôme|certifi|officiel|université|accrédit/i, // fr
  /diploma|certificad|oficial|universidad|acreditad/i, // es
  /diploma|certificad|oficial|universidade|credenciad/i, // pt
  /資格|認定|公式|大学|卒業|学位/, // ja
  /证书|认证|官方|大学|毕业|学位|资格/, // zh
  /자격|인증|공식|대학|졸업|학위/, // ko
  /شهادة|معتمد|رسمي|جامعة|دبلوم|تخرج/, // ar
]
const SUPERLATIVES = /\b(best|leading|ultimate|#1|number one|world's)\b/i
for (const v of ['A', 'B', 'C', 'D']) {
  for (const l of LOCALES) {
    const t = ACADEMY_BANNER_COPY[v]?.[l]
    if (!t) { fail(`copy ${v}/${l} missing`); continue }
    for (const f of ['headline', 'sub', 'short']) {
      if (!t[f]?.trim()) fail(`copy ${v}/${l}.${f} empty`)
      for (const re of BANNED) if (re.test(t[f] ?? '')) fail(`copy ${v}/${l}.${f} has a banned word (${re}): ${t[f]}`)
      if (SUPERLATIVES.test(t[f] ?? '')) fail(`copy ${v}/${l}.${f} has a superlative`)
    }
  }
}
for (const l of LOCALES) for (const f of ['own', 'open']) if (!ACADEMY_BANNER_UI[l]?.[f]?.trim()) fail(`ui ${l}.${f} missing`)
if (ACADEMY_BANNER_MARKER !== 'PROMPTQUORUM ACADEMY') fail('marker must be PROMPTQUORUM ACADEMY')

if (errors.length) { console.error(`FAIL (${errors.length})\n- ` + errors.join('\n- ')); process.exit(1) }
console.log(`OK: ${entries.length} groups (${w1.length} + ${w2.length}; ${mids} with mid banners, ${L}+${Rr} panels), variants ${JSON.stringify(vc)}, ${Object.keys(C).length} controls, copy complete in 9 locales.`)
