#!/usr/bin/env node
/**
 * Internal content freshness tracker (v2).
 * Run manually: `npm run freshness`
 *
 * Scope: EN content, all clusters — local-llms, prompt-engineering, power-local-llm,
 * prompt-bites, balcony-solar, smart-home, blog and the six cluster hubs.
 *
 * Blog is structurally different (blogContent.ts is one monolithic file with all
 * posts inline, not one file per article, and posts have no dateModified field) —
 * it's loaded via a dedicated path (loadBlogArticles) that prefers each post's
 * `last_full_refresh` field and falls back to `publishDate` as a freshness proxy
 * when that isn't set. A publishDate-derived date measures time since the post was
 * first published, not since it was last edited, so it can overstate staleness;
 * flagged per-post in the warnings list when this fallback is used.
 *
 * Per-locale scoring (v3): each of the 8 non-EN locales is read from the same file and compared
 * with the EN date of the page; `--locale-details` lists missing/undated blocks and the most
 * lagging translations. Quoted JSON-style keys ("dateModified") are parsed like bare ones.
 *
 * GSC weighting is optional: paste a Search Console "Pages" export into
 * freshness-data/input.txt (gitignored) before running. Without it, only the
 * unweighted section is produced.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'child_process'

const day = new Date().getDate()
const isAutoRun = process.env.FRESHNESS_AUTO === '1'
const forced = process.argv.includes('--force')
if (isAutoRun && !forced && day !== 1 && day !== 15) {
  console.log(`Freshness auto-run skipped (day ${day}, not 1st/15th). Run manually with --force if needed.`)
  process.exit(0)
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'freshness-data')
const INPUT_PATH = path.join(OUT_DIR, 'input.txt')

const BUCKETS = [
  { label: '0-5', min: 0, max: 6 },
  { label: '6-15', min: 6, max: 16 },
  { label: '16-30', min: 16, max: 31 },
  { label: '31-60', min: 31, max: 61 },
  { label: '61-120', min: 61, max: 121 },
  { label: '121+', min: 121, max: Infinity },
]

const CLUSTERS = [
  {
    name: 'local-llms',
    dir: path.join(ROOT, 'src/lib/local-llms/articles'),
    barrel: path.join(ROOT, 'src/lib/local-llms/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/local-llms/slugs.ts'),
    slugMapExport: 'LLM_SLUG_TO_KEY',
    urlPrefix: '/local-llms/',
    publishedFilter: null,
  },
  {
    name: 'prompt-engineering',
    dir: path.join(ROOT, 'src/lib/prompt-engineering/articles'),
    barrel: path.join(ROOT, 'src/lib/prompt-engineering/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/prompt-engineering/slugs.ts'),
    slugMapExport: 'PE_SLUG_TO_KEY',
    urlPrefix: '/prompt-engineering/',
    publishedFilter: null,
  },
  {
    name: 'power-local-llm',
    dir: path.join(ROOT, 'src/lib/power-local-llm/articles'),
    barrel: path.join(ROOT, 'src/lib/power-local-llm/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/power-local-llm/slugs.ts'),
    slugMapExport: 'POWER_LLM_SLUG_TO_KEY',
    urlPrefix: '/power-local-llm/',
    publishedFilter: path.join(ROOT, 'src/lib/power-local-llm/published.ts'),
  },
  {
    name: 'smart-home',
    dir: path.join(ROOT, 'src/lib/smart-home/articles'),
    barrel: path.join(ROOT, 'src/lib/smart-home/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/smart-home/slugs.ts'),
    slugMapExport: 'SMART_HOME_SLUG_TO_KEY',
    urlPrefix: '/smart-home/',
    publishedFilter: path.join(ROOT, 'src/lib/smart-home/published.ts'),
  },
  {
    name: 'prompt-bites',
    dir: path.join(ROOT, 'src/lib/prompt-bites/articles'),
    barrel: path.join(ROOT, 'src/lib/prompt-bites/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/prompt-bites/slugs.ts'),
    slugMapExport: 'PROMPT_BITES_SLUG_TO_KEY',
    urlPrefix: '/prompt-bites/',
    publishedFilter: path.join(ROOT, 'src/lib/prompt-bites/published.ts'),
  },
  {
    // published.ts derives its set from BALCONY_SOLAR_SLUG_TO_KEY at runtime
    // (`Object.keys(...).filter(...)`) rather than listing literal slugs, and its
    // current PENDING_SLUGS/LANG_ROLLOUT holdback lists are both empty — so every
    // slug in the map is published today. No publishedFilter file to regex-scan
    // against; revisit if a future holdback list is added.
    name: 'balcony-solar',
    dir: path.join(ROOT, 'src/lib/balcony-solar/articles'),
    barrel: path.join(ROOT, 'src/lib/balcony-solar/articles-barrel.ts'),
    slugsFile: path.join(ROOT, 'src/lib/balcony-solar/slugs.ts'),
    slugMapExport: 'BALCONY_SOLAR_SLUG_TO_KEY',
    urlPrefix: '/balcony-solar/',
    publishedFilter: null,
  },
]

const BLOG_CONTENT_PATH = path.join(ROOT, 'src/lib/blog/blogContent.ts')
const BLOG_SLUGS_PATH = path.join(ROOT, 'src/lib/blogSlugs.ts')

const NON_EN_LOCALE_RE = /^\/(de|fr|ja|zh|es|pt|ar|ko)\//

// ---------------------------------------------------------------------------
// Step 1: walk EN articles, resolve dateModified per article
// ---------------------------------------------------------------------------

function parseSlugMap(slugsFile, exportName) {
  const content = fs.readFileSync(slugsFile, 'utf-8')
  const re = new RegExp(`export const ${exportName}[^{]*\\{([\\s\\S]*?)\\n\\}`)
  const m = re.exec(content)
  if (!m) throw new Error(`Could not find ${exportName} in ${slugsFile}`)
  const body = m[1]
  const map = {}
  const lineRe = /['"]([^'"]+)['"]\s*:\s*['"]?([A-Za-z0-9_-]+)['"]?/g
  let lm
  while ((lm = lineRe.exec(body))) {
    map[lm[1]] = lm[2]
  }
  return map
}

/**
 * Two barrel conventions exist in this repo and both are valid:
 *
 *   local-llms / prompt-engineering / …:
 *     import { article as a_what_are_local_llms } from "./articles/what-are-local-llms"
 *     "what-are-local-llms": a_what_are_local_llms,
 *
 *   prompt-bites:
 *     import { article as howMuchVramForLocalLlm } from './articles/how-much-vram-for-local-llm'
 *     howMuchVramForLocalLlm,          // ES shorthand, key === variable name
 *
 * Matching only the first shape silently yielded an empty map for prompt-bites, which
 * dropped all 123 of its articles from every figure in the report.
 */
function parseBarrel(barrelPath) {
  const content = fs.readFileSync(barrelPath, 'utf-8')
  const importMap = {}
  for (const line of content.split('\n')) {
    const m = line.match(/^import\s*\{\s*article\s+as\s+(\w+)\s*\}\s*from\s*['"]([^'"]+)['"]/)
    if (m) importMap[m[1]] = m[2]
  }
  const keyToVar = {}
  for (const line of content.split('\n')) {
    const explicit = line.match(/^\s*['"]?([\w.-]+)['"]?\s*:\s*(\w+)\s*,/)
    if (explicit && importMap[explicit[2]]) {
      keyToVar[explicit[1]] = explicit[2]
      continue
    }
    const shorthand = line.match(/^\s*(\w+)\s*,\s*$/)
    if (shorthand && importMap[shorthand[1]]) keyToVar[shorthand[1]] = shorthand[1]
  }
  const keyToFile = {}
  const barrelDir = path.dirname(barrelPath)
  for (const [key, varName] of Object.entries(keyToVar)) {
    const rel = importMap[varName]
    if (rel) keyToFile[key] = path.resolve(barrelDir, rel + '.ts')
  }
  return keyToFile
}

function parsePublishedSet(publishedFile) {
  if (!publishedFile) return null
  const content = fs.readFileSync(publishedFile, 'utf-8')
  const set = new Set()
  for (const m of content.matchAll(/'([a-z0-9-]+)'/g)) set.add(m[1])
  return set
}

// Extracts the latest ISO date literal ('YYYY-MM-DD') from an arbitrary JS
// expression string — covers ternaries, template literals, comparisons, etc.
function extractIsoFromExpression(expr) {
  const hits = []
  const re = /'(\d{4}-\d{2}-\d{2})'/g
  let m
  while ((m = re.exec(expr))) hits.push(m[1])
  return hits.length ? hits.sort().pop() : null
}

// Resolves a constant name to an ISO date string.
//
// Resolution order:
//   1. If filePath is given, search that file for `(export )? const NAME = …`.
//      a. Simple literal  → use it directly.
//      b. Expression      → take the latest ISO date literal inside it, then also
//         resolve any UPPER_SNAKE_CASE identifiers it references (one level deep,
//         via the src/lib export-grep below), and return the latest date overall.
//   2. Fallback: grep src/lib for `export const NAME = 'literal'` (original behaviour).
//
// Falls back gracefully at every step; never throws.
const constantCache = new Map()
function resolveConstant(name, filePath = null) {
  const cacheKey = filePath ? `${filePath}::${name}` : name
  if (constantCache.has(cacheKey)) return constantCache.get(cacheKey)

  let result = null

  // Step 1: file-local search (non-exported and exported consts in the same file)
  if (filePath) {
    try {
      const src = fs.readFileSync(filePath, 'utf-8')
      const localRe = new RegExp(`(?:export )?const ${name}\\s*=\\s*([^;\\n]+)`)
      const lm = localRe.exec(src)
      if (lm) {
        const rhs = lm[1].trim()
        // a. Direct ISO literal: const NAME = 'YYYY-MM-DD'
        const directIso = /^['"](\d{4}-\d{2}-\d{2})['"]/.exec(rhs)
        if (directIso) {
          result = directIso[1]
        } else {
          // b. Expression — gather ISO dates from literals and from referenced consts
          const candidates = []
          const litDate = extractIsoFromExpression(rhs)
          if (litDate) candidates.push(litDate)
          // Resolve every UPPER_SNAKE_CASE identifier found in the expression
          const refRe = /\b([A-Z_][A-Z0-9_]{2,})\b/g
          let rm
          while ((rm = refRe.exec(rhs))) {
            if (rm[1] === name) continue // avoid self-reference
            const refVal = resolveConstant(rm[1]) // exported-only search, no filePath
            if (refVal && /^\d{4}-\d{2}-\d{2}$/.test(refVal)) candidates.push(refVal)
          }
          if (candidates.length) result = candidates.sort().pop()
        }
      }
    } catch {
      // unreadable file — fall through to Step 2
    }
  }

  // Step 2: grep src/lib for `export const NAME = 'literal'` (original behaviour)
  if (!result) {
    const out = execSync(
      `grep -rhoE "export const ${name}\\s*=\\s*'[^']*'" ${path.join(ROOT, 'src/lib')} || true`,
      { encoding: 'utf-8' }
    ).trim()
    const m = /=\s*'([^']*)'/.exec(out.split('\n')[0] || '')
    if (m) result = m[1]
  }

  constantCache.set(cacheKey, result)
  return result
}

// Accepts ISO 'YYYY-MM-DD' or loose 'Month D, YYYY' (with optional leading words,
// e.g. "Published March 14, 2026") — the latter covers known bad records like
// lm-studio-vs-jan-ai.ts's dateModified: 'April 8, 2026'.
function parseFlexibleDate(raw) {
  if (!raw) return null
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim())
  if (iso) return { date: new Date(raw.trim() + 'T00:00:00Z'), wasLoose: false }
  const loose = /([A-Z][a-z]+ \d{1,2},? \d{4})/.exec(raw)
  if (loose) {
    const d = new Date(loose[1])
    if (!isNaN(d.getTime())) return { date: d, wasLoose: true }
  }
  return null
}

// Splits an article file into its locale blocks, whatever the indent (2 or 4 spaces) and
// whether keys are bare or quoted.
const LOCALES = ['de', 'fr', 'es', 'ja', 'zh', 'pt', 'ar', 'ko']
const _blockCache = new Map()
function splitLocaleBlocks(fullSrc) {
  if (_blockCache.has(fullSrc)) return _blockCache.get(fullSrc)
  // Only look after `export const article`: generated list pages and some hand-written guides declare
  // locale-keyed helper constants (LABELS, PICKS, ...) above the article, and the first `en: {` in the
  // file would then be that constant (no dates), not the article's English block.
  const articleStart = fullSrc.search(/export const article\b/)
  const src = articleStart > 0 ? fullSrc.slice(articleStart) : fullSrc
  const re = /\n( {2,4})["']?(en|de|fr|es|ja|zh|pt|ar|ko)["']?:\s*\{/g
  const hits = []
  let m
  while ((m = re.exec(src))) hits.push({ indent: m[1].length, loc: m[2], start: m.index, end: m.index + m[0].length })
  // Files are not uniformly indented (a later-added `ko:` block may sit at 2 spaces while the
  // rest sit at 4), so accept every locale key at 2-4 spaces; first occurrence per locale wins.
  // A block ends at the next locale key of any kind — dates sit at the top of each block.
  const blocks = {}
  hits.forEach((h, i) => {
    if (!(h.loc in blocks)) blocks[h.loc] = src.slice(h.end, i + 1 < hits.length ? hits[i + 1].start : src.length)
  })
  _blockCache.clear()
  _blockCache.set(fullSrc, blocks)
  return blocks
}

function extractEnBlock(src) {
  return splitLocaleBlocks(src).en ?? src
}

function extractLocaleBlock(src, loc) {
  return splitLocaleBlocks(src)[loc] ?? null
}

// Returns true if the field key exists in the block at all (regardless of value type).
// Used to emit a data-quality warning when the key is present but its value cannot be resolved.
function hasField(block, field) {
  return new RegExp(`\\n\\s*["']?${field}["']?:\\s*`).test(block)
}

function extractField(block, field, filePath = null) {
  // Quoted values first — matched by same-quote-char, not by stopping at the first
  // comma, since date values like 'Published March 14, 2026' contain one.
  const quotedRe = new RegExp(`\\n\\s*["']?${field}["']?:\\s*(['"])((?:\\\\.|(?!\\1)[\\s\\S])*)\\1`)
  const qm = quotedRe.exec(block)
  if (qm) return qm[2]
  // bare identifier — resolve via file-local search first, then src/lib export grep
  const identRe = new RegExp(`\\n\\s*["']?${field}["']?:\\s*([A-Z_][A-Z0-9_]*)\\s*,?`)
  const im = identRe.exec(block)
  if (im) return resolveConstant(im[1], filePath)
  return null
}

// Brace-balanced lookup of `key: { ... }` — unlike extractEnBlock's fixed-indent
// regex, this works at any nesting depth, which blogContent.ts needs (postId ->
// en -> fields, an extra level versus the one-file-per-article clusters above).
function extractNamedBlock(text, key, indent) {
  // Exact indent (rather than \s*) matters here: a bare `\s*` match finds the
  // FIRST occurrence of `key: {` anywhere in the text, including nested section
  // keys deep inside an unrelated earlier post (e.g. "comparison" as a section
  // id) — silently extracting the wrong block instead of failing loudly.
  // Optional quotes handle keys that aren't valid bare JS identifiers, e.g.
  // 'geopolitics-and-ai' (hyphens require quoting).
  const indentPattern = indent != null ? ' '.repeat(indent) : '\\s*'
  const re = new RegExp(`(^|\\n)${indentPattern}['"]?${key}['"]?:\\s*\\{`)
  const m = re.exec(text)
  if (!m) return null
  const braceStart = m.index + m[0].length - 1
  let depth = 0
  for (let i = braceStart; i < text.length; i++) {
    if (text[i] === '{') depth++
    else if (text[i] === '}') {
      depth--
      if (depth === 0) return text.slice(braceStart + 1, i)
    }
  }
  return null
}

function parseBlogSlugMap() {
  const content = fs.readFileSync(BLOG_SLUGS_PATH, 'utf-8')
  const map = {}
  const re = /['"]([^'"]+)['"]\s*:\s*['"]([^'"]+)['"]/g
  let m
  while ((m = re.exec(content))) map[m[1]] = m[2]
  return map
}

function loadBlogArticles() {
  const articles = []
  const warnings = []
  const slugMap = parseBlogSlugMap()
  const fullSrc = fs.readFileSync(BLOG_CONTENT_PATH, 'utf-8')

  for (const [slug, postId] of Object.entries(slugMap)) {
    const postBlock = extractNamedBlock(fullSrc, postId, 2)
    if (!postBlock) {
      warnings.push(`blog/${slug}: could not locate postId "${postId}" block — skipped`)
      continue
    }
    const enBlock = extractNamedBlock(postBlock, 'en', 4)
    if (!enBlock) {
      warnings.push(`blog/${slug}: no en block found — skipped`)
      continue
    }

    const lastFullRefreshRaw = extractField(enBlock, 'last_full_refresh')
    const publishDateRaw = extractField(enBlock, 'publishDate')

    let parsed = lastFullRefreshRaw ? parseFlexibleDate(lastFullRefreshRaw) : null
    let usedField = 'last_full_refresh'
    if (!parsed && publishDateRaw) {
      parsed = parseFlexibleDate(publishDateRaw)
      usedField = 'publishDate'
    }
    if (!parsed) {
      warnings.push(`blog/${slug}: no parseable date (last_full_refresh=${lastFullRefreshRaw}, publishDate=${publishDateRaw}) — excluded from stats`)
      continue
    }
    if (parsed.wasLoose) {
      warnings.push(`blog/${slug}: ${usedField} is not ISO 8601 ("${usedField === 'last_full_refresh' ? lastFullRefreshRaw : publishDateRaw}") — parsed leniently, fix at source`)
    }
    if (usedField === 'publishDate') {
      warnings.push(`blog/${slug}: no last_full_refresh set — using publishDate as a freshness proxy (measures time since publish, not since last edit)`)
    }

    const locales = {}
    for (const loc of LOCALES) {
      const lb = extractNamedBlock(postBlock, loc, 4)
      const raw = lb ? extractField(lb, 'last_full_refresh') || extractField(lb, 'publishDate') : null
      const lp = raw ? parseFlexibleDate(raw) : null
      locales[loc] = lb ? (lp ? lp.date : 'nodate') : 'missing'
    }

    articles.push({
      cluster: 'blog',
      slug,
      urlPath: '/blog/' + slug,
      date: parsed.date,
      dateSource: usedField,
      locales,
    })
  }
  return { articles, warnings }
}

// Hubs: the date is src/data/hub-dates.json (also shown on the page). Locales and the
// "text changed after the date" warning come from git via scripts/hub_text.py.
function loadHubs() {
  const dates = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/hub-dates.json'), 'utf-8'))
  const changed = JSON.parse(execSync('python3 scripts/hub_text.py dates', { cwd: ROOT, encoding: 'utf-8' }))
  const articles = []
  const warnings = []
  for (const [hub, found] of Object.entries(changed)) {
    const date = parseFlexibleDate(dates[hub]).date
    const newest = Object.values(found).sort().pop()
    if (newest > dates[hub]) {
      warnings.push(`hubs/${hub}: text changed ${newest}, after its date ${dates[hub]} — update src/data/hub-dates.json`)
    }
    const locales = {}
    for (const loc of LOCALES) locales[loc] = found[loc] ? new Date(found[loc] + 'T00:00:00Z') : 'missing'
    articles.push({ cluster: 'hubs', slug: hub, urlPath: '/' + hub, date, dateSource: 'hub-dates', locales })
  }
  return { articles, warnings }
}

function loadArticles() {
  const articles = []
  const warnings = []
  for (const cluster of CLUSTERS) {
    const slugMap = parseSlugMap(cluster.slugsFile, cluster.slugMapExport)
    const keyToFile = parseBarrel(cluster.barrel)
    const publishedSet = parsePublishedSet(cluster.publishedFilter)

    for (const [slug, key] of Object.entries(slugMap)) {
      if (publishedSet && !publishedSet.has(slug)) continue
      const filePath = keyToFile[key]
      if (!filePath || !fs.existsSync(filePath)) {
        warnings.push(`${cluster.name}/${slug}: no content file (Coming Soon placeholder) — skipped`)
        continue
      }
      const src = fs.readFileSync(filePath, 'utf-8')
      const enBlock = extractEnBlock(src)
      const dateModifiedRaw = extractField(enBlock, 'dateModified', filePath)
      const publishDateRaw = extractField(enBlock, 'publishDate', filePath)

      let parsed = dateModifiedRaw ? parseFlexibleDate(dateModifiedRaw) : null
      let usedField = 'dateModified'
      if (!parsed && publishDateRaw) {
        parsed = parseFlexibleDate(publishDateRaw)
        usedField = 'publishDate'
        // Warn when the dateModified key exists but its value could not be resolved —
        // that means the resolver needs to be extended, not that the data is missing.
        if (hasField(enBlock, 'dateModified')) {
          warnings.push(`${cluster.name}/${slug}: dateModified key present but value could not be resolved (bare identifier?) — falling back to publishDate; fix resolveConstant or use a literal`)
        }
      }
      if (!parsed) {
        warnings.push(`${cluster.name}/${slug}: no parseable date (dateModified=${dateModifiedRaw}, publishDate=${publishDateRaw}) — excluded from stats`)
        continue
      }
      if (parsed.wasLoose) {
        warnings.push(`${cluster.name}/${slug}: ${usedField} is not ISO 8601 ("${usedField === 'dateModified' ? dateModifiedRaw : publishDateRaw}") — parsed leniently, fix at source`)
      }

      const locales = {}
      for (const loc of LOCALES) {
        const lb = extractLocaleBlock(src, loc)
        const raw = lb ? extractField(lb, 'dateModified', filePath) || extractField(lb, 'publishDate', filePath) : null
        const lp = raw ? parseFlexibleDate(raw) : null
        locales[loc] = lb ? (lp ? lp.date : 'nodate') : 'missing'
      }

      articles.push({
        cluster: cluster.name,
        slug,
        urlPath: cluster.urlPrefix + slug,
        date: parsed.date,
        dateSource: usedField,
        locales,
      })
    }
  }

  const blog = loadBlogArticles()
  articles.push(...blog.articles)
  warnings.push(...blog.warnings)

  const hubs = loadHubs()
  articles.push(...hubs.articles)
  warnings.push(...hubs.warnings)

  return { articles, warnings }
}

function daysSince(date, now) {
  const d = new Date(date)
  d.setUTCHours(0, 0, 0, 0)
  const n = new Date(now)
  n.setUTCHours(0, 0, 0, 0)
  return Math.floor((n.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
}

function bucketize(items, getAge) {
  const total = items.length
  return BUCKETS.map((b) => {
    const inBucket = items.filter((i) => {
      const age = getAge(i)
      return age >= b.min && age < b.max
    })
    return {
      label: b.label,
      count: inBucket.length,
      pct: total ? +((100 * inBucket.length) / total).toFixed(1) : 0,
    }
  })
}

function bucketizeWeighted(items, getAge, getWeight) {
  const totalWeight = items.reduce((s, i) => s + getWeight(i), 0)
  return BUCKETS.map((b) => {
    const w = items
      .filter((i) => {
        const age = getAge(i)
        return age >= b.min && age < b.max
      })
      .reduce((s, i) => s + getWeight(i), 0)
    return {
      label: b.label,
      impressions: w,
      pct: totalWeight ? +((100 * w) / totalWeight).toFixed(1) : 0,
    }
  })
}

function mean(nums) {
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0
}

function median(nums) {
  if (!nums.length) return 0
  const sorted = [...nums].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

// Impression-cumulative median: the age at which cumulative impression share
// (sorted by age ascending) first reaches 50% of total impressions.
function weightedMedian(items, getAge, getWeight) {
  const sorted = [...items].sort((a, b) => getAge(a) - getAge(b))
  const total = sorted.reduce((s, i) => s + getWeight(i), 0)
  if (!total) return 0
  let cum = 0
  for (const item of sorted) {
    cum += getWeight(item)
    if (cum >= total / 2) return getAge(item)
  }
  return getAge(sorted[sorted.length - 1])
}

// ---------------------------------------------------------------------------
// Step 2: GSC paste ingestion
// ---------------------------------------------------------------------------

// Accepts two pasted shapes, both line-pair (URL line, then a data line):
//   full "Pages" export:  clicks \t impressions \t CTR \t position
//   impressions-only view: just the impressions number (with thousands commas)
// Only impressions is used anywhere in the weighting math, so a narrower paste
// still produces a complete weighted report — clicks/CTR/position are optional extras.
function parseGscInput(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 0)
  const rows = []
  let discardedQueryString = 0

  for (let i = 0; i < lines.length - 1; i++) {
    if (!/^https?:\/\//.test(lines[i])) continue
    const dataLine = lines[i + 1]
    const parts = dataLine.split('\t').map((p) => p.trim()).filter((p) => p.length > 0)
    if (parts.length === 0) continue

    const firstNum = parseInt(parts[0].replace(/,/g, ''), 10)
    if (Number.isNaN(firstNum)) continue // not a real data row, keep scanning

    let clicks = null
    let impressions
    let ctr = null
    let position = null
    if (parts.length >= 4) {
      clicks = firstNum
      impressions = parseInt(parts[1].replace(/,/g, ''), 10) || 0
      ctr = parts[2]
      position = parseFloat(parts[3]) || 0
    } else {
      impressions = firstNum
    }
    i++ // consume the data line

    const urlLine = lines[i - 1]
    let url
    try {
      url = new URL(urlLine)
    } catch {
      continue
    }

    if (url.search) {
      discardedQueryString++
      continue
    }

    const isNonEn = NON_EN_LOCALE_RE.test(url.pathname)
    rows.push({
      pathname: url.pathname.replace(/\/$/, ''),
      clicks,
      impressions,
      ctr,
      position,
      isEn: !isNonEn,
    })
  }

  return { rows, discardedQueryString }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const now = new Date()
  const todayIso = now.toISOString().slice(0, 10)

  const { articles, warnings } = loadArticles()
  const ages = articles.map((a) => daysSince(a.date, now))

  const unweighted = {
    n: articles.length,
    meanDays: +mean(ages).toFixed(1),
    medianDays: median(ages),
    buckets: bucketize(articles.map((a, idx) => ages[idx]).map((age) => ({ age })), (x) => x.age),
  }

  console.log(`=== Freshness Report — ${todayIso} ===`)
  console.log(`UNWEIGHTED (all EN articles, n=${unweighted.n})`)
  console.log(`  Mean: ${unweighted.meanDays} days | Median: ${unweighted.medianDays} days`)
  for (const b of unweighted.buckets) {
    console.log(`  ${b.label.padEnd(7)} ${String(b.count).padStart(4)} pages (${b.pct}%)`)
  }

  // Per-locale freshness: compare each translation's own date to the EN date of the same page.
  // lag = EN date minus locale date (days); > LOCALE_LAG_DAYS means the translation trails EN.
  const LOCALE_LAG_DAYS = 30
  const localeStats = {}
  const localeLagging = []
  for (const loc of LOCALES) {
    let withDate = 0, noDate = 0, missing = 0, lagging = 0
    const ageList = []
    for (const a of articles) {
      const v = a.locales?.[loc]
      if (v === 'missing') { missing++; continue }
      if (v === 'nodate') { noDate++; continue }
      withDate++
      ageList.push(daysSince(v, now))
      const lag = Math.round((a.date - v) / 86400000)
      if (lag > LOCALE_LAG_DAYS) {
        lagging++
        localeLagging.push({ urlPath: a.urlPath, locale: loc, lagDays: lag, localeAgeDays: daysSince(v, now) })
      }
    }
    localeStats[loc] = {
      withDate, noDate, missing, lagging,
      meanDays: ageList.length ? +mean(ageList).toFixed(1) : null,
      medianDays: ageList.length ? median(ageList) : null,
    }
  }
  console.log(`\nPER-LOCALE FRESHNESS (own dateModified; lagging = trails the EN date by > ${LOCALE_LAG_DAYS}d)`)
  console.log(`  loc   dated  nodate  missing  lagging  mean  median`)
  for (const loc of LOCALES) {
    const t = localeStats[loc]
    console.log(`  ${loc.padEnd(4)} ${String(t.withDate).padStart(6)} ${String(t.noDate).padStart(7)} ${String(t.missing).padStart(8)} ${String(t.lagging).padStart(8)} ${String(t.meanDays ?? '-').padStart(5)} ${String(t.medianDays ?? '-').padStart(7)}`)
  }

  if (process.argv.includes('--locale-details')) {
    console.log(`\nLOCALE DETAILS (--locale-details): pages whose locale block is missing / has no date, and lagging translations`)
    for (const loc of LOCALES) {
      const miss = articles.filter((a) => a.locales?.[loc] === 'missing').map((a) => a.urlPath)
      const nod = articles.filter((a) => a.locales?.[loc] === 'nodate').map((a) => a.urlPath)
      console.log(`  [${loc}] missing block: ${miss.length}${miss.length ? ' → ' + miss.slice(0, 40).join(', ') : ''}`)
      console.log(`  [${loc}] block without date: ${nod.length}${nod.length ? ' → ' + nod.join(', ') : ''}`)
    }
    const top = [...localeLagging].sort((a, b) => b.lagDays - a.lagDays).slice(0, 60)
    console.log(`  Most-lagging translations (top ${top.length} of ${localeLagging.length}):`)
    for (const l of top) console.log(`    ${l.locale} ${l.urlPath}  trails EN by ${l.lagDays}d (own age ${l.localeAgeDays}d)`)
  }

  const aged90to120 = articles
    .map((a) => ({ ...a, age: daysSince(a.date, now) }))
    .filter((a) => a.age >= 90 && a.age <= 120)
    .sort((a, b) => b.age - a.age)

  console.log(`\nARTICLES 90-120 DAYS OLD (${aged90to120.length}):`)
  for (const a of aged90to120) {
    console.log(`  ${a.urlPath.padEnd(60)} ${String(a.age).padStart(3)}d  (${a.dateSource})`)
  }

  const report = {
    generatedAt: now.toISOString(),
    scope: 'EN articles: local-llms, prompt-engineering, power-local-llm, smart-home, balcony-solar, blog',
    unweighted,
    articlesAged90to120: aged90to120.map((a) => ({
      cluster: a.cluster,
      slug: a.slug,
      urlPath: a.urlPath,
      ageDays: a.age,
      dateSource: a.dateSource,
    })),
    warnings,
    locales: { lagThresholdDays: LOCALE_LAG_DAYS, stats: localeStats, lagging: localeLagging },
  }

  let weightedSection = null
  let priorityList = []
  let enShare = null
  let discardedQueryString = 0

  if (fs.existsSync(INPUT_PATH)) {
    const raw = fs.readFileSync(INPUT_PATH, 'utf-8')
    const { rows, discardedQueryString: dq } = parseGscInput(raw)
    discardedQueryString = dq

    const enRows = rows.filter((r) => r.isEn)
    const nonEnRows = rows.filter((r) => !r.isEn)
    const enImpressions = enRows.reduce((s, r) => s + r.impressions, 0)
    const totalImpressions = rows.reduce((s, r) => s + r.impressions, 0)
    enShare = totalImpressions ? +((100 * enImpressions) / totalImpressions).toFixed(1) : 0

    const byPath = new Map(enRows.map((r) => [r.pathname, r]))
    const matched = []
    for (const a of articles) {
      const gscRow = byPath.get(a.urlPath)
      if (gscRow) matched.push({ ...a, age: daysSince(a.date, now), impressions: gscRow.impressions })
    }
    const matchedPaths = new Set(matched.map((m) => m.urlPath))
    const unmatchedGscRows = enRows.filter((r) => r.impressions > 0 && !articles.some((a) => a.urlPath === r.pathname))
    const unmatchedArticles = articles.filter((a) => !matchedPaths.has(a.urlPath))

    const wMean = +(
      matched.reduce((s, m) => s + m.age * m.impressions, 0) /
      (matched.reduce((s, m) => s + m.impressions, 0) || 1)
    ).toFixed(1)
    const wMedian = weightedMedian(matched, (m) => m.age, (m) => m.impressions)
    const weightedBuckets = bucketizeWeighted(matched, (m) => m.age, (m) => m.impressions)

    weightedSection = {
      n: matched.length,
      meanDays: wMean,
      medianDays: wMedian,
      buckets: weightedBuckets,
      unmatchedGscRows: unmatchedGscRows.length,
      unmatchedArticles: unmatchedArticles.length,
    }

    // Priority refresh list: 121+ days AND top-quartile by impressions (among matched).
    const sortedByImpressions = [...matched].sort((a, b) => b.impressions - a.impressions)
    const quartileCutoffIdx = Math.ceil(sortedByImpressions.length * 0.25)
    const topQuartileThreshold = sortedByImpressions[quartileCutoffIdx - 1]?.impressions ?? Infinity
    priorityList = matched
      .filter((m) => m.age >= 121 && m.impressions >= topQuartileThreshold)
      .sort((a, b) => b.impressions - a.impressions)

    console.log(`\nWEIGHTED (by impressions, n=${weightedSection.n} matched)`)
    console.log(`  Mean: ${weightedSection.meanDays} days | Median: ${weightedSection.medianDays} days`)
    for (const b of weightedSection.buckets) {
      console.log(`  ${b.label.padEnd(7)} ${String(b.impressions).padStart(8)} impr (${b.pct}%)`)
    }
    console.log(`  Unmatched: ${weightedSection.unmatchedGscRows} GSC rows / ${weightedSection.unmatchedArticles} articles`)

    console.log(`\nEN share of impressions: ${enShare}%`)
    console.log(`Discarded (query-string) rows: ${discardedQueryString}`)
    console.log(`Non-EN rows in paste: ${nonEnRows.length} (${nonEnRows.reduce((s, r) => s + r.impressions, 0)} impressions — free byproduct, not used for weighting)`)

    console.log(`\nPRIORITY REFRESH LIST (121+ days, top-quartile impressions): ${priorityList.length} pages`)
    for (const p of priorityList) {
      console.log(`  ${p.urlPath}  —  ${p.age}d old, ${p.impressions} impressions`)
    }

    report.weighted = weightedSection
    report.byproducts = {
      enShareOfImpressions: enShare,
      discardedQueryStringRows: discardedQueryString,
      nonEnRows: nonEnRows.length,
      nonEnImpressions: nonEnRows.reduce((s, r) => s + r.impressions, 0),
    }
    report.priorityRefreshList = priorityList.map((p) => ({
      urlPath: p.urlPath,
      ageDays: p.age,
      impressions: p.impressions,
    }))
  } else {
    console.log(`\n(no freshness-data/input.txt found — skipping GSC-weighted section; paste a Search Console export to enable it)`)
  }

  if (warnings.length) {
    console.log(`\nData-quality warnings (${warnings.length}):`)
    for (const w of warnings) console.log(`  - ${w}`)
  }

  const outPath = path.join(OUT_DIR, `${todayIso}-unweighted.json`)
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2))
  console.log(`\nSaved: ${path.relative(ROOT, outPath)}`)
}

main()
