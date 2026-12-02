#!/usr/bin/env node
// Reproducible assignment of the 2026-12-01 expansion of the banner pilot. Same input + same seed = same result.
// Strata = cluster x traffic tier (high = 28-day GSC impressions at or above the median of the candidates, else medium).
// Controls: round(N x controlShare), spread over the strata by largest remainder. Treated pages get the cells that bring
// the four cells of old + new groups level. input.removedAfterDraw pages are taken out of the treated list after the draw (the others keep their cells). The 52 groups and 20 controls from before are not re-drawn.
// Print: node scripts/assign-affiliate-banner-expansion.mjs   (validate-affiliate-banner-assignment.mjs compares assignment.ts with it)
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

export const BASE_CELL_COUNTS = { A1: 13, A3: 14, B1: 13, B3: 12 }

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function assignExpansion(input) {
  const rand = mulberry32(input.seed)
  const shuffle = (list) => {
    const a = [...list]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }
  const sorted = input.candidates.map((c) => c.impressions).sort((a, b) => a - b)
  const median = (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2
  const rows = [...input.candidates]
    .sort((a, b) => a.key.localeCompare(b.key, 'en'))
    .map((c) => ({ ...c, cluster: c.key.split('/')[1], tier: c.impressions >= median ? 'high' : 'medium' }))
  const strata = new Map()
  for (const r of rows) {
    const s = `${r.cluster}|${r.tier}`
    if (!strata.has(s)) strata.set(s, [])
    strata.get(s).push(r)
  }
  const names = [...strata.keys()].sort()
  const want = Math.round(rows.length * input.controlShare)
  const quota = names.map((s) => ({ s, exact: (strata.get(s).length * want) / rows.length, tie: rand() }))
  for (const q of quota) q.n = Math.floor(q.exact)
  let left = want - quota.reduce((t, q) => t + q.n, 0)
  for (const q of [...quota].sort((a, b) => (b.exact - b.n) - (a.exact - a.n) || a.tie - b.tie)) if (left > 0) { q.n++; left-- }

  const treated = []
  const controls = []
  for (const q of quota) {
    const list = shuffle(strata.get(q.s))
    controls.push(...list.slice(0, q.n))
    treated.push(...list.slice(q.n))
  }
  const total = Object.values(BASE_CELL_COUNTS).reduce((a, b) => a + b, 0) + treated.length
  const counts = { ...BASE_CELL_COUNTS }
  const deck = []
  while (deck.length + (total - treated.length) < total) {
    const cell = Object.keys(counts).sort((a, b) => counts[a] - counts[b] || a.localeCompare(b))[0]
    counts[cell]++
    deck.push(cell)
  }
  const cells = shuffle(deck)
  const removed = new Set(input.removedAfterDraw ?? [])  // removed after the draw: the cells of all other pages stay as drawn
  return {
    median,
    treated: treated.map((r, i) => ({ ...r, cell: cells[i], offers: cells[i].startsWith('B') ? r.offers : r.offers.slice(0, 1) })).filter((r) => !removed.has(r.key)),
    controls,
  }
}

export const INPUT_FILE = new URL('./data/aff-banner-expansion-2026-12-01.json', import.meta.url)

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(assignExpansion(JSON.parse(fs.readFileSync(INPUT_FILE, 'utf8'))), null, 1))
}
