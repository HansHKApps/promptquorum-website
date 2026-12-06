// Pure analysis for the Ask Hans banner pilot report (no I/O). Rows: { name, day?, placement, variant, shape, locale, device, count }
// name = ask_hans_banner_view | ask_hans_banner_click | ask_hans_banner_open (open rows have no shape). Winner rule (same as the affiliate pilot):
// a cell needs >= minViews views and >= minClicks clicks to be judged; a candidate winner has a 95% interval of (cell CTR - CTR of all other cells of the
// same table) above zero. Cells below the threshold are "not enough data", never ranked. Page-health regression is checked by hand (GSC treated vs control).
export const DIMS = ['placement', 'variant', 'shape', 'locale', 'device']

export function wilson(k, n, z = 1.96) {
  if (n === 0) return [0, 0]
  const p = k / n, d = 1 + (z * z) / n
  const c = p + (z * z) / (2 * n), m = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))
  return [Math.max(0, (c - m) / d), Math.min(1, (c + m) / d)]
}

/** 95% interval of the CTR difference p1 - p2 (normal approximation). */
export function diffInterval(k1, n1, k2, n2, z = 1.96) {
  if (n1 === 0 || n2 === 0) return [-1, 1]
  const p1 = k1 / n1, p2 = k2 / n2, se = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2)
  return [p1 - p2 - z * se, p1 - p2 + z * se]
}

export function provisionalCutoff(end) {
  const d = new Date(end + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() - 1)
  return d.toISOString().slice(0, 10) // days >= this are provisional (last 2 days)
}

export function aggregate(rows, keys, end) {
  const cut = end ? provisionalCutoff(end) : null
  const m = new Map()
  for (const r of rows) {
    const k = keys.map((d) => r[d] ?? '-').join(' | ')
    const c = m.get(k) ?? { key: k, parts: Object.fromEntries(keys.map((d) => [d, r[d] ?? '-'])), views: 0, clicks: 0, opens: 0, provisionalViews: 0 }
    const n = Number(r.count) || 0
    if (r.name === 'ask_hans_banner_view') { c.views += n; if (cut && r.day && r.day >= cut) c.provisionalViews += n }
    else if (r.name === 'ask_hans_banner_click') c.clicks += n
    else if (r.name === 'ask_hans_banner_open') c.opens += n
    m.set(k, c)
  }
  return [...m.values()]
}

export function judge(cells, { minViews = 1000, minClicks = 20 } = {}) {
  const tv = cells.reduce((a, c) => a + c.views, 0), tc = cells.reduce((a, c) => a + c.clicks, 0)
  return cells.map((c) => {
    const [lo, hi] = wilson(c.clicks, c.views)
    const enough = c.views >= minViews && c.clicks >= minClicks
    let verdict = 'not enough data', diff = null
    if (enough) {
      diff = diffInterval(c.clicks, c.views, tc - c.clicks, tv - c.views)
      verdict = diff[0] > 0 ? 'candidate winner' : diff[1] < 0 ? 'below the rest' : 'no clear difference'
    }
    return { ...c, ctr: c.views ? c.clicks / c.views : 0, ctrLo: lo, ctrHi: hi, openRate: c.clicks ? c.opens / c.clicks : null, enough, diff, verdict }
  })
}

const pct = (x) => (x * 100).toFixed(2) + '%'
export function table(title, judged) {
  const out = [`### ${title}`, '', '| Cell | Views | Clicks | CTR (95%) | Opens | Verdict |', '|---|---:|---:|---|---:|---|']
  for (const c of [...judged].sort((a, b) => b.views - a.views)) {
    out.push(`| ${c.key} | ${c.views}${c.provisionalViews ? ` (${c.provisionalViews} provisional)` : ''} | ${c.clicks} | ${pct(c.ctr)} (${pct(c.ctrLo)}-${pct(c.ctrHi)}) | ${c.opens} | ${c.verdict} |`)
  }
  return out.join('\n')
}

export function buildReport(rows, { end, minViews, minClicks } = {}) {
  const parts = ['# Ask Hans banner pilot report', '', `Window end: ${end ?? 'n/a'} (the last 2 days are provisional). Winner rule: >= ${minViews ?? 1000} views and >= ${minClicks ?? 20} clicks per cell, interval above zero; smaller cells are "not enough data" and not ranked.`, '']
  for (const d of DIMS) parts.push(table(`By ${d}`, judge(aggregate(rows, [d], end), { minViews, minClicks })), '')
  parts.push(table('By placement x variant x shape', judge(aggregate(rows, ['placement', 'variant', 'shape'], end), { minViews, minClicks })), '')
  parts.push('Opens carry no shape (the Ask Hans open event does not know it): read them per placement and variant.', '')
  return parts.join('\n')
}
