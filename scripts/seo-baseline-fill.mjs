#!/usr/bin/env node
/**
 * Fill missing baselines in the SEO change log from GSC history.
 *
 * Why: an entry without a baseline can never be measured (seo-measure skips it). Baselines used to be
 * typed in by hand when the change was logged, so every forgotten --clicks/--impressions left an
 * unmeasurable entry. GSC keeps 16 months, so the "before" numbers can be pulled afterwards: the 28 days
 * that ended the day before the change went live (deployedAt, or the log date for older entries).
 *
 *   node scripts/seo-baseline-fill.mjs --list
 *       Which 28-day windows still need a GSC page export (one line per distinct start date).
 *
 *   node scripts/seo-baseline-fill.mjs --export pages.csv --end 2026-10-30 [--days 28] [--write]
 *       pages.csv = GSC pages for that window (url,clicks,impressions,position; the GSC "Pages"
 *       CSV also works). Fills every baseline-less entry whose start date is --end + 1 day.
 *       Dry run unless --write.
 *
 * Stored baseline: { position, impressions, clicks, ctr, period: "28d to <end>", source: "gsc-backfill" }.
 * A page that does not appear in the export had no impressions in the window (new page): such entries
 * are counted and left without baseline, because there is nothing to compare against.
 * Pending entries (deployedAt: null) are skipped: their clock has not started.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const CHANGELOG_PATH = path.join(__dirname, '..', 'src/data/seo-changelog.json')
const argv = process.argv.slice(2)
const val = (n) => {
  const i = argv.indexOf(`--${n}`)
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : undefined
}
const has = (n) => argv.includes(`--${n}`)
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/
const dayMs = 86400000
const addDays = (d, n) => new Date(new Date(`${d}T00:00:00Z`).getTime() + n * dayMs).toISOString().slice(0, 10)
const slugOf = (s) => {
  let p = String(s).trim()
  try { p = new URL(p).pathname } catch { /* already a path */ }
  p = '/' + p.replace(/^\/+/, '').replace(/\/+$/, '')
  return p === '/' ? '/' : p
}
const startOf = (e) => (e.deployedAt === null ? null : e.deployedAt ?? e.date.slice(0, 10))
const needsBaseline = (e) => !e.baseline || !(e.baseline.impressions > 0)

const data = JSON.parse(fs.readFileSync(CHANGELOG_PATH, 'utf8'))
const days = Number(val('days') ?? 28)

if (has('list')) {
  const byStart = new Map()
  for (const e of data) {
    if (!needsBaseline(e)) continue
    const s = startOf(e)
    if (!s) continue
    byStart.set(s, (byStart.get(s) ?? 0) + 1)
  }
  if (!byStart.size) { console.log('No entry is missing a baseline.'); process.exit(0) }
  console.log(`Entries missing a baseline, grouped by the window to export (${days} days ending the day before they went live):\n`)
  console.log('| Live (start) | Export window | Entries |\n|---|---|---:|')
  for (const [s, n] of [...byStart].sort()) console.log(`| ${s} | ${addDays(s, -days)} → ${addDays(s, -1)} | ${n} |`)
  process.exit(0)
}

const file = val('export')
const end = val('end')
if (!file || !end || !ISO_DAY.test(end)) {
  console.error('Usage: --list | --export <pages.csv> --end YYYY-MM-DD [--days 28] [--write]')
  process.exit(1)
}

function csvLine(line) {
  const out = []
  let cur = '', q = false
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++ } else if (c === '"') q = false; else cur += c }
    else if (c === '"') q = true
    else if (c === ',' || c === '\t') { out.push(cur); cur = '' }
    else cur += c
  }
  out.push(cur)
  return out
}
const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.trim())
const head = csvLine(lines[0]).map((h) => h.trim().toLowerCase())
const col = (re) => head.findIndex((h) => re.test(h))
const cUrl = col(/^(url|top pages|page|pages)$/), cClk = col(/^clicks$/), cImp = col(/^impressions$/), cPos = col(/^position$/)
if (cUrl < 0 || cClk < 0 || cImp < 0) { console.error(`need url, clicks, impressions columns (got: ${head.join(', ')})`); process.exit(1) }

// Rows with a query string or #fragment are tracking variants of the same page; summing them would
// double-count, and dropping the query (as the path does) would overwrite the real row. Use clean URLs only.
const pages = new Map()
for (const r of lines.slice(1).map(csvLine)) {
  const raw = r[cUrl]?.trim()
  if (!raw || /[?#]/.test(raw)) continue
  const clicks = Number(String(r[cClk]).replace(/,/g, '')), impressions = Number(String(r[cImp]).replace(/,/g, ''))
  if (!Number.isFinite(clicks) || !Number.isFinite(impressions)) continue
  const position = cPos >= 0 ? Number(String(r[cPos]).replace(/,/g, '')) : 0
  pages.set(slugOf(raw), { clicks, impressions, position: Number.isFinite(position) ? position : 0 })
}
if (!pages.size) { console.error(`${file}: no usable rows`); process.exit(1) }

const start = addDays(end, 1)
let filled = 0, noImpr = 0, kept = 0
for (const e of data) {
  if (!needsBaseline(e) || startOf(e) !== start) continue
  const p = pages.get(slugOf(e.slug))
  if (!p || p.impressions <= 0) { noImpr++; continue }
  e.baseline = {
    position: Math.round(p.position * 100) / 100,
    impressions: p.impressions,
    clicks: p.clicks,
    ctr: p.clicks / p.impressions,
    period: `${days}d to ${end}`,
    source: 'gsc-backfill',
  }
  filled++
}
console.log(`Window ${addDays(end, 1 - days)} → ${end} (live ${start}): ${filled} baseline(s) filled, ${noImpr} left empty (no impressions in the window), ${pages.size} pages in export.`)
if (has('write') && filled) {
  fs.writeFileSync(CHANGELOG_PATH, JSON.stringify(data, null, 2))
  console.log('Written to src/data/seo-changelog.json.')
} else if (!has('write')) {
  console.log('(dry run — add --write to store)')
}
