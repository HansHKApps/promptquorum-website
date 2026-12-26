#!/usr/bin/env node
/**
 * Local-currency check for refreshed articles (docs/geo-translation.md R1/R2, docs/PAGE_UPDATER.md Step 5).
 *
 * Why this exists: the localization rules always required local prices, but nothing enforced them and
 * the refresh protocol said "do not re-translate unchanged sections", so old USD prices stayed in
 * every non-EN block. 2026-12-22 measurement: only 14-32% of the articles that show prices in English
 * show the local currency in de / fr / es / ja / pt, and ko was never required.
 *
 * Rule (R1): when the EN block states a US-dollar price, each of de, fr, es, ja, pt and ko must show
 * its own currency at least once (lenient test), OR carry the canonical fallback note, OR the article
 * is listed in scripts/local-currency-allowlist.json with a written reason (vendor prices billed only
 * in USD stay in USD). zh, ar and en stay in USD and are never checked.
 *
 * Whole-block check (R2): the entire locale block is read, including sections the refresh did not touch.
 *
 * Usage:
 *   node scripts/validate-local-currency.mjs --changed --strict   # articles changed vs origin/main; exit 1 on a miss
 *   node scripts/validate-local-currency.mjs <file.ts> [...]      # specific article files
 *   node scripts/validate-local-currency.mjs --list [--clicks pages.csv] [--cluster=x] [--locale=x] [--limit=N]
 *                                                                  # backlog, most-clicked first, holdout pages skipped
 *   node scripts/validate-local-currency.mjs --self-test
 *
 * --clicks takes a GSC pages export with a `url` (or `page`) column and a `clicks` column; the clicks of
 * all locale versions of a page are summed under its English path.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { changedArticleFiles, articleUrlPath } from './changed-article-files.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ALLOWLIST_FILE = 'scripts/local-currency-allowlist.json'
const HOLDOUT_FILE = 'src/data/seo-holdout.json'
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'ar', 'ja', 'zh', 'ko']
/** Locales that must show their own currency. zh, ar and en stay in USD (geo-translation.md, R1). */
export const CHECKED = ['de', 'fr', 'es', 'ja', 'pt', 'ko']

// USD in the EN block. `R$` (BRL) and `${...}` template substitutions are not USD; `US$` is.
const USD = /(?:(?<![A-Za-z])|(?<=US))\$\s?\d|\bUSD\s?\d|\d\s?USD\b/g
// Dollar amounts still sitting in a non-EN block (information only, never a failure).
const USD_LEFT = new RegExp(`${USD.source}|\\d\\s?(?:ドル|달러|dólares|dollars)`, 'g')

/** Local currency, by locale (lenient: one occurrence anywhere in the block is enough). */
export const CURRENCY = {
  de: /€|\bEUR\b/,
  fr: /€|\bEUR\b/,
  es: /€|\bEUR\b|\bMXN\b/,
  ja: /[¥￥]\s?\d|\d[\d,.]*\s*万?円|\bJPY\b/,
  pt: /R\$\s?\d|\bBRL\b/,
  ko: /₩\s?\d|\d[\d,]*\s*(?:만\s*)?원|\bKRW\b/,
}

/** Canonical fallback notes (docs/geo-translation.md, "Fallback note"). Existing corpus wording is recognised too. */
export const FALLBACK_NOTE = {
  de: /Preise in Deutschland (?:können|koennen) (?:abweichen|variieren)|Preise (?:können|koennen) (?:je nach Region |regional )?(?:abweichen|variieren)|in Deutschland können sie abweichen|in Ihrem Land abweichen|nicht in (?:der )?EU erhältlich/i,
  fr: /prix (?:en France|locaux|dans votre pays) (?:peuvent|pourraient) (?:varier|différer)|en France ils peuvent différer|peuvent différer dans votre pays|les prix en France diffèrent|non disponible en (?:UE|EU)/i,
  es: /Los precios en tu país pueden variar|precios locales pueden variar|precios pueden variar según (?:tu|su|el) país/i,
  ja: /価格は(?:地域|販売店|為替)[^。\n]{0,24}(?:異なり|変動)|日本での価格は(?:税や輸入コストにより)?異な|(?:価格|金額)[^。\n]{0,60}日本では異なる場合|日本非対応|日本(?:未発売|では販売されていません)/,
  pt: /Os preços no Brasil podem variar|preços no Brasil (?:podem|devem) (?:variar|ser consultados)|[Pp]reços[^.\n]{0,80}no Brasil (?:eles )?podem variar|no Brasil,? os preços (?:podem variar|variam)|no Brasil eles podem variar|Os preços variam conforme o país/i,
  ko: /한국(?:에서의| 내)?\s?(?:가격|판매가)[^.\n]{0,30}(?:다를|달라질|다릅니다|차이)|(?:가격|판매가)[^.\n]{0,30}국가별로 다를 수|국내 가격은 (?:다를|다름)|한국에서는 가격이 다를 수/,
}

const SKIP_KEYS = new Set(['codeBlock', 'code', 'codeLanguage', 'command', 'commands', 'href', 'url', 'slug', 'canonicalSlug', 'id', 'anchor', 'heroImage'])
const propName = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteralLike(p.name)) ? p.name.text : null)
const unwrap = (n) => {
  while (n && (ts.isAsExpression(n) || ts.isSatisfiesExpression?.(n) || ts.isParenthesizedExpression(n))) n = n.expression
  return n
}

/** Every user-facing string of a node, joined; code fields are skipped, `${x}` substitutions become " 0 ". */
function collect(node, out) {
  if (ts.isStringLiteralLike(node)) { out.push(node.text); return }
  if (ts.isTemplateExpression(node)) {
    out.push(node.head.text)
    for (const s of node.templateSpans) out.push(' 0 ', s.literal.text)
    return
  }
  if (ts.isPropertyAssignment(node)) {
    const n = propName(node)
    if (n && SKIP_KEYS.has(n)) return
    collect(node.initializer, out)
    return
  }
  ts.forEachChild(node, (c) => collect(c, out))
}

/** { en: text, de: text, ... } for the article's locale map, or null when none is found. */
export function localeTexts(source, file = 'article.ts') {
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  const consts = new Map()
  sf.forEachChild((n) => {
    if (!ts.isVariableStatement(n)) return
    for (const d of n.declarationList.declarations) if (ts.isIdentifier(d.name) && d.initializer) consts.set(d.name.text, d.initializer)
  })
  let found = null
  const visit = (node) => {
    if (found) return
    if (ts.isObjectLiteralExpression(node)) {
      const m = new Map()
      for (const p of node.properties) {
        if (ts.isPropertyAssignment(p) && propName(p)) m.set(propName(p), p.initializer)
        else if (ts.isShorthandPropertyAssignment(p)) m.set(p.name.text, consts.get(p.name.text))
      }
      const blocks = LOCALES.filter((l) => m.get(l) && ts.isObjectLiteralExpression(unwrap(m.get(l))))
      if (m.get('en') && blocks.length >= 3) { found = m; return }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  if (!found) return null
  const out = {}
  for (const l of LOCALES) {
    if (!found.get(l)) continue
    const parts = []
    collect(unwrap(found.get(l)), parts)
    out[l] = parts.join('\n')
  }
  return out
}

const count = (re, s) => (s.match(new RegExp(re.source, 'g' + (re.flags.includes('i') ? 'i' : ''))) ?? []).length

/**
 * Per-locale currency status (the R6 vocabulary):
 *   ok       local currency shown
 *   fallback no local currency, canonical fallback note present
 *   n/a      EN states no price, locale stays in USD, or the article is allowlisted
 *   MISSING  violation: USD price in EN, neither local currency nor the note in this block
 *   NOBLOCK  violation: the locale block does not exist
 */
export function checkTexts(texts, allow = null) {
  const enUsd = count(USD, texts.en ?? '')
  const res = { enUsd, allow, locales: {} }
  for (const l of CHECKED) {
    const text = texts[l]
    if (!enUsd || allow) { res.locales[l] = { status: 'n/a' }; continue }
    if (text === undefined) { res.locales[l] = { status: 'NOBLOCK' }; continue }
    const usdLeft = count(USD_LEFT, text)
    if (CURRENCY[l].test(text)) res.locales[l] = { status: 'ok', usdLeft }
    else if (FALLBACK_NOTE[l].test(text)) res.locales[l] = { status: 'fallback', usdLeft }
    else res.locales[l] = { status: 'MISSING', usdLeft }
  }
  return res
}

export const violations = (res) => CHECKED.filter((l) => ['MISSING', 'NOBLOCK'].includes(res.locales[l].status))

function loadAllowlist() {
  const p = path.join(ROOT, ALLOWLIST_FILE)
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')).entries ?? {} : {}
}

function allowlistProblems(entries) {
  const out = []
  for (const [file, e] of Object.entries(entries)) {
    if (!fs.existsSync(path.join(ROOT, file))) out.push(`${file}: allowlist entry points at a file that does not exist`)
    if (!e || typeof e.reason !== 'string' || e.reason.trim().length < 25) out.push(`${file}: allowlist entry needs a written reason of at least 25 characters (which prices, who bills them)`)
  }
  return out
}

function heldPaths() {
  const p = path.join(ROOT, HOLDOUT_FILE)
  if (!fs.existsSync(p)) return new Set()
  try { return new Set((JSON.parse(fs.readFileSync(p, 'utf8')).pairs ?? []).map((x) => x.hold)) } catch { return new Set() }
}

function analyse(file, allowlist) {
  const texts = localeTexts(fs.readFileSync(path.join(ROOT, file), 'utf8'), file)
  if (!texts?.en) return { file, error: 'no en/de/... locale map found' }
  return { file, ...checkTexts(texts, allowlist[file] ?? null) }
}

function printReport(r) {
  console.log(`\nLocalization report: ${r.file}`)
  if (r.allow) console.log(`  currency: n/a for all locales, allowlisted: ${r.allow.reason}`)
  else if (!r.enUsd) console.log('  currency: n/a for all locales (EN states no US-dollar price)')
  for (const l of CHECKED) {
    const s = r.locales[l]
    if (r.allow || !r.enUsd) continue
    const extra = s.usdLeft ? ` (${s.usdLeft} dollar amount${s.usdLeft > 1 ? 's' : ''} still in the block, check each is a vendor-only USD price)` : ''
    console.log(`  ${l} currency: ${s.status}${extra}`)
  }
  for (const l of ['ja', 'ko']) console.log(`  ${l} local-example: <added | present | none found>   (R3, fill in by hand)`)
}

function csvClicks(file) {
  const lines = fs.readFileSync(file, 'utf8').trim().split('\n')
  const head = lines.shift().split(',').map((h) => h.trim().replace(/^"|"$/g, ''))
  const ui = Math.max(head.indexOf('url'), head.indexOf('page')), ci = head.indexOf('clicks')
  if (ui < 0 || ci < 0) throw new Error('--clicks CSV needs a url (or page) column and a clicks column')
  const LOC = /^\/(ar|de|es|fr|ja|ko|pt|zh)(?=\/)/
  const m = new Map()
  for (const l of lines) {
    const c = l.split(',').map((x) => x.trim().replace(/^"|"$/g, ''))
    const p = c[ui].replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0].replace(/\/$/, '').replace(LOC, '')
    m.set(p, (m.get(p) ?? 0) + Number(c[ci] || 0))
  }
  return m
}

function allArticleFiles() {
  const out = []
  const lib = path.join(ROOT, 'src/lib')
  for (const e of fs.readdirSync(lib, { withFileTypes: true })) {
    const dir = path.join(lib, e.name, 'articles')
    if (!e.isDirectory() || !fs.existsSync(dir)) continue
    for (const n of fs.readdirSync(dir)) if (n.endsWith('.ts') && !n.endsWith('-barrel.ts')) out.push(`src/lib/${e.name}/articles/${n}`)
  }
  return out.sort()
}

function selfTest() {
  const mk = (en, rest) => `export const article = { en: { body: '${en}' }, ${Object.entries(rest).map(([k, v]) => `${k}: { body: '${v}' }`).join(', ')} }`
  const full = { de: '1.299 €', fr: '1 299 €', es: '€1.199', ja: '¥198,000', pt: 'R$ 7.499', ko: '₩1,890,000', zh: '$1,299', ar: '$1,299' }
  const cases = [
    ['compliant', mk('Costs $1,299', full), null, []],
    ['no price in EN passes', mk('Runs locally, free', { de: 'kostenlos', fr: 'gratuit', es: 'gratis', ja: '無料', pt: 'grátis', ko: '무료' }), null, []],
    ['USD-only ja/ko/de fails', mk('Costs $1,299', { ...full, de: 'Kostet $1,299', ja: '$1,299', ko: '$1,299' }), null, ['de', 'ja', 'ko']],
    ['fallback note passes', mk('Costs $1,299', { ...full, ko: '$1,299. 한국에서의 가격은 다를 수 있습니다.', de: '$1,299 (Preise in Deutschland können abweichen)' }), null, []],
    ['R$ is not an EN USD price', mk('Preço R$ 7.499', full), null, []],
    ['template substitution is not a price', 'export const article = { en: { body: `${a} and ${b}` }, de: { body: `${a}` }, fr: { body: "x" } }', null, []],
    ['allowlist passes', mk('Pro plan $20 per month', { ...full, ja: '$20', ko: '$20' }), { reason: 'SaaS plan billed only in USD by the vendor' }, []],
    ['ko won in words', mk('Costs $50', { ...full, ko: '약 7만 원' }), null, []],
    ['ja yen in kanji', mk('Costs $50', { ...full, ja: '約7,500円' }), null, []],
    ['zh and ar are never checked', mk('Costs $50', { ...full, zh: 'x', ar: 'y' }), null, []],
    ['missing block fails', 'export const article = { en: { body: "Costs $50" }, de: { body: "50 €" }, fr: { body: "50 €" }, es: { body: "50 €" }, ja: { body: "50円" }, pt: { body: "R$ 50" } }', null, ['ko']],
    ['code blocks are ignored', "export const article = { en: { codeBlock: 'echo $5', body: 'free' }, de: { body: 'frei' }, fr: { body: 'x' } }", null, []],
  ]
  let failed = 0
  for (const [name, src, allow, want] of cases) {
    const texts = localeTexts(src)
    const got = texts ? violations(checkTexts(texts, allow)) : ['PARSE']
    if (JSON.stringify(got) !== JSON.stringify(want)) { failed += 1; console.log(`FAIL ${name}: want [${want}] got [${got}]`) }
  }
  // The six canonical notes in docs/geo-translation.md must be recognised, or docs and tool disagree.
  const canonical = {
    de: 'Preise in US-Dollar; die Preise in Deutschland können abweichen.',
    fr: 'Prix en dollars US ; les prix en France peuvent varier.',
    es: 'Los precios en tu país pueden variar según impuestos locales.',
    ja: '価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
    pt: 'Os preços no Brasil podem variar bastante devido a impostos de importação.',
    ko: '가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
  }
  for (const [l, note] of Object.entries(canonical)) {
    if (!FALLBACK_NOTE[l].test(note)) { failed += 1; console.log(`FAIL canonical ${l} note is not recognised`) }
    if (CURRENCY[l].test(note)) { failed += 1; console.log(`FAIL canonical ${l} note must not look like a local price`) }
  }
  console.log(failed ? `${failed} self-test failure(s)` : `self-test ok (${cases.length} cases + ${Object.keys(canonical).length} canonical notes)`)
  process.exit(failed ? 1 : 0)
}

function main() {
  const args = process.argv.slice(2)
  if (args.includes('--self-test')) return selfTest()
  const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.split('=')[1]
  const valueOf = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : flag(n) }
  const strict = args.includes('--strict')
  const allowlist = loadAllowlist()
  const problems = allowlistProblems(allowlist)
  const held = heldPaths()

  if (args.includes('--list')) {
    const clicks = valueOf('clicks') ? csvClicks(valueOf('clicks')) : null
    const cluster = flag('cluster'), locale = flag('locale'), limit = Number(flag('limit') ?? 40)
    const rows = []
    let skippedHeld = 0, skippedAllow = 0
    for (const file of allArticleFiles()) {
      if (cluster && !file.startsWith(`src/lib/${cluster}/`)) continue
      const r = analyse(file, allowlist)
      if (r.error || !r.enUsd) continue
      if (allowlist[file]) { skippedAllow += 1; continue }
      const miss = violations(r).filter((l) => !locale || l === locale)
      if (!miss.length) continue
      const urlPath = articleUrlPath(file)
      if (held.has(urlPath)) { skippedHeld += 1; continue }
      rows.push({ file, urlPath, miss, enUsd: r.enUsd, clicks: clicks ? clicks.get(urlPath) ?? 0 : null })
    }
    rows.sort((a, b) => (b.clicks ?? 0) - (a.clicks ?? 0) || b.enUsd - a.enUsd || a.file.localeCompare(b.file))
    console.log(`Local-currency backlog: ${rows.length} article(s) with a USD price in EN and a missing local currency`)
    console.log(`  skipped: ${skippedHeld} SEO holdout page(s), ${skippedAllow} allowlisted page(s)${clicks ? '' : '; no --clicks file, ordered by USD amounts then name'}`)
    for (const l of CHECKED) console.log(`  ${l}: ${rows.filter((r) => r.miss.includes(l)).length}`)
    console.log('')
    for (const [i, r] of rows.slice(0, limit).entries()) {
      console.log(`${String(i + 1).padStart(3)}. ${r.clicks === null ? '' : `${String(r.clicks).padStart(5)} clicks  `}${r.urlPath}  [missing: ${r.miss.join(',')}]  (${r.enUsd} USD in EN)`)
    }
    if (rows.length > limit) console.log(`  ... ${rows.length - limit} more (--limit=${rows.length})`)
    return
  }

  let files = args.filter((a) => a.endsWith('.ts'))
  let ref = null
  if (!files.length && args.some((a) => a === '--changed' || a.startsWith('--changed='))) {
    const res = changedArticleFiles(flag('changed'))
    files = res.files
    ref = res.ref
    console.log(`--changed: ${files.length} article file(s) differ from ${ref}`)
  }
  if (!files.length) {
    if (problems.length) { console.error(problems.map((p) => `INCOMPLETE ${p}`).join('\n')); if (strict) process.exit(1) }
    console.log('Local-currency check: no article files to check (use --changed, --list or a file path).')
    return
  }

  const failures = []
  for (const file of files) {
    const rel = path.isAbsolute(file) ? path.relative(ROOT, file) : file
    const r = analyse(rel, allowlist)
    if (r.error) { console.log(`\n${rel}: ${r.error}`); continue }
    printReport(r)
    const miss = violations(r)
    if (miss.length) failures.push(`${rel}: USD price in EN, no local currency or fallback note in ${miss.join(', ')}`)
    const url = articleUrlPath(rel)
    if (url && held.has(url)) console.log(`  WARNING: ${url} is a held-back SEO holdout page and must not be edited until the measurement is over (${HOLDOUT_FILE})`)
  }
  for (const p of problems) failures.push(p)
  console.log('')
  if (!failures.length) { console.log(`Local-currency check: ${files.length} article(s) ok`); return }
  for (const f of failures) console.log(`INCOMPLETE ${f}`)
  console.log('\nFix in the same run: researched local retail price (geo-translation.md, Currency Localization), or the canonical fallback note, or an allowlist entry with a reason for vendor-USD-only prices.')
  if (strict) process.exit(1)
}

main()
