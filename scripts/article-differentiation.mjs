/**
 * Shared helpers for PAGE_UPDATER.md Step 0.3 (original source) and Step 0.4 (nugget),
 * and for the protected-page list (docs/tests/protected-pages.json).
 *
 * Fields, in the EN block of an article object:
 *   originalSource: '<URL>' | 'none'
 *   nugget: { angle: '…', fact: '…', sourceUrl: '<URL>', readDate: 'YYYY-MM-DD' } | 'none-found'
 */
import fs from 'node:fs'
import path from 'node:path'

export const CLUSTERS = ['local-llms', 'power-local-llm', 'prompt-engineering', 'prompt-bites', 'smart-home', 'balcony-solar']
export const PROTECTED_FILE = 'docs/tests/protected-pages.json'
/** Articles with a dateModified from this day on must carry the fields. Older ones are the backlog. */
export const REQUIRED_FROM = '2026-12-25'

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/
const LOCALE_PREFIX = /^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/

/** Text of the `{…}` that starts at `open`, skipping braces inside string literals. */
export function braceBlock(src, open) {
  let depth = 0
  let quote = null
  for (let i = open; i < src.length; i++) {
    const c = src[i]
    if (quote) {
      if (c === '\\') i++
      else if (c === quote) quote = null
    } else if (c === "'" || c === '"' || c === '`') quote = c
    else if (c === '/' && src[i + 1] === '/') { const n = src.indexOf('\n', i); i = n < 0 ? src.length : n }
    else if (c === '{') depth++
    else if (c === '}' && --depth === 0) return src.slice(open, i + 1)
  }
  return null
}

const stringProp = (block, key) => {
  const m = block.match(new RegExp(`(?<![\\w])["']?${key}["']?\\s*:\\s*(?:'((?:\\\\.|[^'\\\\])*)'|"((?:\\\\.|[^"\\\\])*)"|\`((?:\\\\.|[^\`\\\\])*)\`)`))
  return m ? (m[1] ?? m[2] ?? m[3]).replace(/\\(.)/g, '$1') : null
}

/** First occurrence wins: the fields live in the EN block, which comes first. */
export function parseDifferentiation(src) {
  const originalSource = src.match(/^\s*["']?originalSource["']?\s*:\s*["']([^"'\n]*)["']/m)?.[1] ?? null
  let nugget = null
  const m = src.match(/^\s*["']?nugget["']?\s*:\s*/m)
  if (m) {
    const at = m.index + m[0].length
    if (src[at] === '{') {
      const block = braceBlock(src, at) ?? ''
      nugget = Object.fromEntries(['angle', 'fact', 'sourceUrl', 'readDate'].map((k) => [k, stringProp(block, k)]))
    } else nugget = src.slice(at).match(/^["']none-found["']/) ? 'none-found' : 'invalid'
  }
  return { originalSource, nugget }
}

export const hasOriginal = ({ originalSource }) => !!originalSource && originalSource !== 'none'

/** Problems with the two fields; [] = complete. */
export function differentiationProblems(d) {
  const { originalSource, nugget } = d
  if (!originalSource) return ["no originalSource (Step 0.3: '<URL>' or 'none')"]
  if (originalSource !== 'none' && !/^https?:\/\/\S+$/.test(originalSource)) return [`originalSource "${originalSource}" is not a URL or 'none'`]
  if (!hasOriginal(d) || nugget === 'none-found') return []
  if (!nugget) return ["has an original source but no nugget (Step 0.4: object or 'none-found')"]
  if (nugget === 'invalid') return ["nugget must be an object or 'none-found'"]
  const out = []
  if (!nugget.angle) out.push('nugget.angle missing')
  if (!nugget.fact) out.push('nugget.fact missing')
  if (!/^https?:\/\/\S+$/.test(nugget.sourceUrl ?? '')) out.push('nugget.sourceUrl missing or not a URL')
  if (!ISO_DAY.test(nugget.readDate ?? '')) out.push('nugget.readDate missing or not YYYY-MM-DD')
  return out
}

export function latestDateModified(src) {
  const dates = [...src.matchAll(/(?:\bdateModified["']?\s*:|\b\w*MODIFIED\w*\s*=)[^\n]*/g)]
    .flatMap((m) => m[0].match(/\d{4}-\d{2}-\d{2}/g) ?? [])
  return dates.sort().at(-1) ?? null
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '')

/** URL or path (any locale) -> repo-relative article file, or null. Handles slug ≠ file name. */
export function findArticleFile(urlOrPath, root) {
  const p = (/^https?:/.test(urlOrPath) ? new URL(urlOrPath).pathname : urlOrPath).replace(/\/$/, '').replace(LOCALE_PREFIX, '')
  const [, cluster, slug] = p.split('/')
  if (!CLUSTERS.includes(cluster) || !slug) return null
  const dir = path.join(root, 'src/lib', cluster)
  const rel = (name) => `src/lib/${cluster}/articles/${name}.ts`
  const key = read(path.join(dir, 'slugs.ts')).match(new RegExp(`["']${escapeRe(slug)}["']\\s*:\\s*["']([^"']+)["']`))?.[1] ?? slug
  const barrel = read(path.join(dir, 'articles-barrel.ts'))
  const ident = barrel.match(new RegExp(`^\\s*["']?${escapeRe(key)}["']?\\s*:\\s*(\\w+)\\s*,?`, 'm'))?.[1]
  const imported = ident && barrel.match(new RegExp(`\\b${ident}\\b[^\\n]*from\\s+["']\\./articles/([^"']+)["']`))?.[1]
  return [imported, key, slug].filter(Boolean).map(rel).find((f) => fs.existsSync(path.join(root, f))) ?? null
}

export function parseProtected(json) {
  return json ? JSON.parse(json).pages ?? [] : []
}

export const loadProtected = (root) => parseProtected(read(path.join(root, PROTECTED_FILE)))

const today = () => new Date().toISOString().slice(0, 10)
export const isActive = (entry, day = today()) => entry.until >= day

/** The active protection entry for an article file, or null. */
export function protectionFor(file, root) {
  return loadProtected(root).find((e) => isActive(e) && findArticleFile(e.path, root) === file) ?? null
}
