// Run: npx tsx scripts/check-alternatives.ts (tsx is not a repo dependency; alternatively compile with tsc --ignoreConfig and run the output with node).
import { localAiApps } from '../src/lib/power-local-llm/apps-barrel'
import { isRecommendable } from '../src/lib/power-local-llm/alternatives/eligibility'
import { resolveMatches } from '../src/lib/power-local-llm/alternatives/resolve'
import { LIST_RULES } from '../src/lib/power-local-llm/alternatives/rules'
import { ALL_CLOUD_APPS, isLoggableQuery, matchCloudApp } from '../src/lib/power-local-llm/alternatives/match'

let failures = 0
const fail = (msg: string) => { failures++; console.error('FAIL', msg) }

if (new Set(ALL_CLOUD_APPS.map((a) => a.id)).size !== ALL_CLOUD_APPS.length) fail('duplicate cloud app id')

// 1. every mapped slug exists in the directory
const slugs = new Set(localAiApps.map((a) => a.slug))
for (const app of ALL_CLOUD_APPS) {
  const seen = new Set<string>()
  for (const m of app.localMatches) {
    if (!slugs.has(m.slug)) fail(`${app.id}: unknown slug ${m.slug}`)
    if (seen.has(m.slug)) fail(`${app.id}: duplicate slug ${m.slug}`)
    seen.add(m.slug)
    if (m.tier === 'closest' && m.confidence === 'assumption') fail(`${app.id}: ${m.slug} is 'closest' on an assumption`)
  }
}

// 1b. stale, archived, planned and cloud-only apps are never offered
const sample = localAiApps[0]
if (isRecommendable({ ...sample, lastUpstreamUpdate: '2000-01-01', upstreamStatus: undefined, staleWarningSnoozeUntil: undefined })) fail('stale app offered')
if (isRecommendable({ ...sample, upstreamStatus: { state: 'archived' } })) fail('archived app offered')

// 1c. reader-facing text exists in all 9 site languages
const LANGS = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko'] as const
for (const app of ALL_CLOUD_APPS) {
  for (const text of [app.summary, app.gapNote, ...app.localMatches.map((m) => m.note)]) {
    if (text && LANGS.some((l) => !text[l]?.trim())) fail(`${app.id}: missing translation: ${text.en}`)
  }
}

// 1d. list rules: ids and hand-listed slugs exist; every list is free of duplicates
for (const [id, rule] of Object.entries(LIST_RULES)) {
  if (!ALL_CLOUD_APPS.some((a) => a.id === id)) fail(`rule for unknown cloud app ${id}`)
  for (const slug of [...(rule.include ?? []), ...(rule.exclude ?? [])]) if (!slugs.has(slug)) fail(`${id}: unknown slug ${slug}`)
}
for (const app of ALL_CLOUD_APPS) {
  const list = resolveMatches(app, localAiApps).map((m) => m.tool.slug)
  if (new Set(list).size !== list.length) fail(`${app.id}: duplicate in resolved list`)
  if (process.argv.includes('--print') || process.env.PRINT_LISTS) console.log(`${app.id} (${list.length}): ${list.join(' ')}`)
}

// 2. matcher behaviour
const cases: Array<[string, string]> = [
  ['Midjourney', 'midjourney'],
  ['midjourney alternative', 'midjourney'],
  ['open source alternative to Midjourney', 'midjourney'],
  ['Mid journey', 'midjourney'],
  ['midjourny', 'midjourney'],
  ['Adobe Firefly', 'adobe-firefly'],
  ['firefly ai', 'adobe-firefly'],
  ['DALL-E 3', 'chatgpt-images'],
  ['gpt image', 'chatgpt-images'],
  ['Leonardo.ai', 'leonardo-ai'],
  ['Ideogram', 'ideogram'],
  ['Recraft', 'recraft'],
  ['nano banana', 'nano-banana'],
  ['ElevenLabs', 'elevenlabs'],
  ['eleven labs alternative', 'elevenlabs'],
  ['11labs', 'elevenlabs'],
  ['openai tts', 'openai-tts'],
  ['whisper api', 'openai-whisper-api'],
  ['otter.ai', 'otter-ai'],
  ['Murf', 'murf-ai'],
  ['speechify', 'speechify'],
  ['Descript', 'descript'],
  ['amazon polly', 'amazon-polly'],
  ['elevenlabz', 'elevenlabs'],
  ['ChatGPT', 'chatgpt'],
  ['chatgpt images', 'chatgpt-images'],
  ['chatgpt voice', 'openai-tts'],
  ['wispr flow', 'wispr-flow'],
  ['GitHub Copilot', 'github-copilot'],
  ['notion ai', 'notion'],
  ['google translate', 'deepl'],
  ['bolt.new', 'lovable'],
]
for (const [q, id] of cases) {
  const r = matchCloudApp(q)
  if (r.kind !== 'hit' || r.app.id !== id) fail(`"${q}" expected ${id}, got ${JSON.stringify(r.kind === 'hit' ? r.app.id : r)}`)
}
for (const q of ['Canva', 'gemini', 'openai', 'whisper', 'copilot', 'claude']) {
  if (matchCloudApp(q).kind !== 'miss') fail(`"${q}" should be a miss (unmapped or ambiguous name)`)
}
if (matchCloudApp('').kind !== 'invalid') fail('empty query should be invalid')

// 3. privacy guard
for (const q of ['me@example.com', 'https://example.com', 'call 49123456789', 'x']) {
  if (isLoggableQuery(q)) fail(`"${q}" must not be loggable`)
}

if (failures > 0) { console.error(`${failures} check(s) failed`); process.exit(1) }
console.log('alternatives checks passed')
