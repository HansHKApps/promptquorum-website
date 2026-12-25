#!/usr/bin/env node
/**
 * Which pages compete with an original (PAGE_UPDATER.md Step 0.3), and which to work on first.
 *
 * Step A: every content page gets one original source (supplier + URL) or 'none', once per slug:
 *   the article's originalSource field, else the app record's url (reviews), else
 *   docs/tests/original-sources.json, else 'none'.
 * Step B: priority from 28 days of GSC data for the English URL. The data only sets priority:
 *   a page with an original stays in scope without traffic.
 *     P1  >= 1,000 impressions, CTR < 1%, name searches are the largest visible query group
 *     P2  >= 1,000 impressions, CTR < 1%
 *     P3  every other page with an original
 *
 * Usage: node scripts/find-name-search-pages.mjs --pages <export> --queries <export> [--out file.md] [--only slug,slug]
 *   <export>: the gsc tool's JSON ({rows:[{keys:[page(,query)],clicks,impressions,position}]})
 *   or a CSV with page[,query],clicks,impressions,position. Pages: dimension page.
 *   Queries: dimensions page,query.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CLUSTERS, findArticleFile, parseDifferentiation } from './article-differentiation.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8')
const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : null }
const SITE = 'https://www.promptquorum.com'
const MODIFIERS = new Set(['github', 'price', 'pricing', 'specs', 'spec', 'download', 'install', 'review'])

function readExport(file, dims) {
  const text = fs.readFileSync(file, 'utf8')
  if (text.trimStart().startsWith('{')) {
    const data = JSON.parse(text)
    if (data.row_count === 50000) console.warn(`warning: ${file} may be truncated`)
    return data.rows.map((r) => ({ page: r.keys[0], query: dims > 1 ? r.keys[1] : null, clicks: r.clicks, impressions: r.impressions, position: r.position }))
  }
  const [head, ...lines] = text.trim().split(/\r?\n/)
  const cols = head.split(',').map((h) => h.trim().toLowerCase())
  return lines.map((l) => {
    const c = l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, '').replace(/^"|"$/g, ''))
    const get = (k) => c[cols.indexOf(k)]
    return { page: get('page') ?? get('url'), query: get('query') ?? null, clicks: +get('clicks'), impressions: +get('impressions'), position: +get('position') }
  })
}

// ---------- Step A ----------
const apps = new Map()
for (const f of fs.readdirSync(path.join(root, 'src/lib/power-local-llm/apps'))) {
  const src = read(`src/lib/power-local-llm/apps/${f}`)
  const review = src.match(/reviewSlug:\s*['"]([^'"]+)/)?.[1]
  const url = src.match(/^\s*url:\s*['"]([^'"]+)/m)?.[1]
  const name = src.match(/^\s*name:\s*(['"])((?:\\.|(?!\1).)*)\1/m)?.[2]
  if (review && url) apps.set(`/power-local-llm/${review}`, { supplier: name, url, names: [name] })
}
const { pages: manual, aliases = {} } = JSON.parse(read('docs/tests/original-sources.json'))

function classify(page) {
  const file = findArticleFile(page, root)
  if (!file) return null
  const src = read(file)
  const recorded = parseDifferentiation(src).originalSource
  const listed = manual[page]
  const known = apps.get(page) ?? (listed && { supplier: listed[0], url: listed[1] ?? src.match(/https?:\/\/(?![^/'"\s]*promptquorum)[^'"\s\\)]+/)?.[0], names: listed[2] })
  if (recorded === 'none') return { url: 'none', names: [] }
  if (recorded) return { supplier: known?.supplier ?? new URL(recorded).hostname, url: recorded, names: known?.names ?? [] }
  return known ?? { url: 'none', names: [] }
}

// ---------- Step B ----------
const words = (s) => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean)
// Words that only say what kind of thing the name refers to ("strata llm", "draw things app").
const DESCRIPTORS = new Set(['ai', 'app', 'llm', 'local', 'desktop', 'engine', 'inference', 'tool', 'software', 'the'])
// Other intent groups. "Largest group" compares the name group with each of these.
const INTENTS = [
  ['comparison', /\b(vs|versus|alternatives?|compared?)\b/],
  ['trust', /\b(safe|safety|secure|security|legit|privacy|private|virus|malware|nsfw|unfiltered|censored|verification|trust)\b/],
  ['cost', /\b(free|cost|costs|paid|subscription|premium)\b/],
  ['platform', /\b(android|ios|iphone|ipad|windows|mac|macos|linux|apk|web|amd|nvidia|intel)\b/],
  ['question', /^(what|how|when|where|why|who|is|are|does|do|can|will)\b/],
]
export function queryGroup(query, names, slug) {
  const variants = new Set()
  for (const n of [...names, slug.replace(/-review.*$/, '').replace(/-/g, ' ')]) {
    const w = words(n)
    if (!w.length) continue
    variants.add(w.join(''))
    const core = w.filter((t) => !DESCRIPTORS.has(t))
    if (core.length && core.join('').length >= 4) variants.add(core.join(''))
  }
  const q = words(query)
  const isName = (list) => variants.has(list.join(''))
  const rest = q.filter((t) => !MODIFIERS.has(t))
  if (isName(q) || isName(rest) || isName(rest.filter((t) => !DESCRIPTORS.has(t)))) return 'name'
  return INTENTS.find(([, re]) => re.test(q.join(' ')))?.[0] ?? 'other'
}

const pageStats = new Map(readExport(arg('pages'), 1).map((r) => [r.page.replace(SITE, ''), r]))
const queries = new Map()
for (const r of readExport(arg('queries'), 2)) {
  const p = r.page.replace(SITE, '')
  if (!queries.has(p)) queries.set(p, [])
  queries.get(p).push(r)
}

const only = arg('only')?.split(',')
const rows = []
const counts = {}
for (const cluster of CLUSTERS) {
  const slugs = [...new Set([...read(`src/lib/${cluster}/slugs.ts`).matchAll(/^\s*['"]([a-z0-9-]+)['"]\s*:\s*['"]/gm)].map((m) => m[1]))]
  counts[cluster] = { original: 0, none: 0 }
  for (const slug of slugs) {
    const page = `/${cluster}/${slug}`
    const source = classify(page)
    if (!source) continue
    if (source.url === 'none') { counts[cluster].none++; continue }
    counts[cluster].original++
    const s = pageStats.get(page) ?? { clicks: 0, impressions: 0, position: 0 }
    const groups = { name: 0 }
    const names = []
    const searched = [...source.names, ...(aliases[page] ?? [])]
    for (const q of queries.get(page) ?? []) {
      const g = queryGroup(q.query, searched, slug)
      groups[g] = (groups[g] ?? 0) + q.impressions
      if (g === 'name') names.push(q)
    }
    const visible = Object.values(groups).reduce((a, b) => a + b, 0)
    const ctr = s.impressions ? s.clicks / s.impressions : 0
    const low = s.impressions >= 1000 && ctr < 0.01
    // 'other' is a leftover of unrelated long queries, not a group of searches with one intent.
    const leads = groups.name > 0 && Object.entries(groups).every(([g, n]) => g === 'other' || n <= groups.name)
    rows.push({
      page, source, impressions: s.impressions, clicks: s.clicks, ctr, position: s.position, leads,
      top: names.sort((a, b) => b.impressions - a.impressions).slice(0, 3).map((q) => q.query).join('; '),
      share: visible ? groups.name / visible : 0, priority: low ? (leads ? 'P1' : 'P2') : 'P3',
    })
  }
}
rows.sort((a, b) => a.priority.localeCompare(b.priority) || b.impressions - a.impressions)

const line = (r) => `| ${r.priority} | ${r.page} | ${r.source.supplier} ${r.source.url ?? '(no URL found)'} | ${r.impressions} | ${(r.ctr * 100).toFixed(2)}% | ${r.position ? r.position.toFixed(1) : '—'} | ${r.top || '—'} | ${(r.share * 100).toFixed(0)}% |`
const table = (list) => ['| Priority | Page | Original source | Impr. | CTR | Pos. | Top name queries | Name share |', '|---|---|---|---:|---:|---:|---|---:|', ...list.map(line)].join('\n')
const summary = [
  '| Cluster | With an original | Without |', '|---|---:|---:|',
  ...Object.entries(counts).map(([c, n]) => `| ${c} | ${n.original} | ${n.none} |`),
  '', `Priority: ${['P1', 'P2', 'P3'].map((p) => `${p} ${rows.filter((r) => r.priority === p).length}`).join(', ')}`,
].join('\n')

console.log(summary)
if (only) console.log('\n' + table(rows.filter((r) => only.includes(r.page.split('/').pop()))) + '\n' + rows.filter((r) => only.includes(r.page.split('/').pop())).map((r) => `${r.page} nameLeads=${r.leads}`).join('\n'))
const out = arg('out')
if (out) {
  fs.writeFileSync(out, `# Pages that compete with an original\n\nSource: \`scripts/find-name-search-pages.mjs\`, English URLs, 28 days of GSC data. GSC hides many queries, so shares are of the visible ones.\n\n${summary}\n\n${table(rows)}\n`)
  console.log(`\nwritten: ${out} (${rows.length} rows)`)
}
