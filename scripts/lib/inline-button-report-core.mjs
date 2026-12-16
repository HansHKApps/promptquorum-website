// Core maths for the in-text button test report (docs/affiliate-inline-button-test.md). Pure functions, no network.
// Unit = English page path. Metric = in-text affiliate_click per 1,000 page views of the arm's pages; 95% interval by resampling pages.
export const LOCALE_PREFIX = /^\/(de|fr|es|pt|ja|zh|ko|ar)(?=\/|$)/
export const englishPath = (p) => String(p).split(/[?#]/)[0].replace(LOCALE_PREFIX, '').replace(/\/+$/, '') || '/'
export function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

/** Fold per-path counts (any locale) onto English pages: { '/cluster/slug': n }. Only pages of the test are kept. */
export function foldToPages(counts, pages) {
  const out = Object.fromEntries(Object.keys(pages).map((k) => [k, 0]))
  for (const [p, n] of Object.entries(counts ?? {})) { const e = englishPath(p); if (e in out) out[e] += Number(n) || 0 }
  return out
}

/** rows = [{ page, arm, group, views, clicks }]. Rate = clicks / views * 1000. */
export function rate(rows) { const v = rows.reduce((a, r) => a + r.views, 0), c = rows.reduce((a, r) => a + r.clicks, 0); return v ? (c / v) * 1000 : null }

export function bootstrap(a, b, { reps = 2000, seed = 20261216 } = {}) {
  // difference of rates (a - b) per 1,000 page views and the ratio a/b, resampling whole pages inside each set
  if (a.length < 3 || b.length < 3) return { diff: null, lo: null, hi: null, note: 'fewer than 3 pages in a set' }
  const rnd = mulberry32(seed), pick = (l) => Array.from({ length: l.length }, () => l[Math.floor(rnd() * l.length)])
  const ds = []
  for (let i = 0; i < reps; i++) { const ra = rate(pick(a)), rb = rate(pick(b)); if (ra != null && rb != null) ds.push(ra - rb) }
  ds.sort((x, y) => x - y)
  const q = (p) => ds[Math.min(ds.length - 1, Math.max(0, Math.floor(p * ds.length)))]
  const ra = rate(a), rb = rate(b)
  return { diff: ra != null && rb != null ? ra - rb : null, lo: ds.length ? q(0.025) : null, hi: ds.length ? q(0.975) : null }
}

export function summarise(rows, ref, opts) {
  const r = rate(rows)
  const rnd = mulberry32((opts?.seed ?? 20261216) + 7), rs = []
  if (rows.length >= 3) for (let i = 0; i < (opts?.reps ?? 2000); i++) { const x = rate(Array.from({ length: rows.length }, () => rows[Math.floor(rnd() * rows.length)])); if (x != null) rs.push(x) }
  rs.sort((x, y) => x - y)
  const d = ref ? bootstrap(rows, ref, opts) : null
  return {
    pages: rows.length, views: rows.reduce((a, x) => a + x.views, 0), clicks: rows.reduce((a, x) => a + x.clicks, 0), rate: r,
    lo: rs.length ? rs[Math.floor(0.025 * rs.length)] : null, hi: rs.length ? rs[Math.min(rs.length - 1, Math.floor(0.975 * rs.length))] : null,
    diff: d?.diff ?? null, dLo: d?.lo ?? null, dHi: d?.hi ?? null, dNote: d?.note,
  }
}

/** Build rows per page from folded counts. */
export function buildRows(pages, views, clicks) {
  return Object.entries(pages).map(([page, v]) => ({ page, arm: v.arm, group: v.group, cluster: v.cluster, views: views[page] ?? 0, clicks: clicks[page] ?? 0 }))
}

export const GROUPS = ['P0', 'T0', 'W', 'S']
export const ARMS = ['P0', 'T0', 'W1', 'W2', 'W3', 'S1', 'S2', 'S3']
export const SPECIAL = '/power-local-llm/uncensored-local-llm-creative-writing-ethics'

/** Full table set. `dev` = optional { desktop: {views, clicks}, mobile: {...} } folded counts. */
export function analyse({ pages, views, clicks, opts, special = SPECIAL }) {
  const out = {}
  const variants = { with: () => true, without: (r) => r.page !== special }
  for (const [vname, keep] of Object.entries(variants)) {
    const rows = buildRows(pages, views, clicks).filter(keep)
    const p0 = rows.filter((r) => r.group === 'P0')
    out[vname] = { groups: {}, arms: {} }
    for (const g of GROUPS) out[vname].groups[g] = summarise(rows.filter((r) => r.group === g), g === 'P0' ? null : p0, opts)
    for (const a of ARMS) out[vname].arms[a] = summarise(rows.filter((r) => r.arm === a), a === 'P0' ? null : p0, opts)
    out[vname].T0vsP0 = out[vname].groups.T0
  }
  return out
}

// ── Round 1 splits (2026-12-16): element, shop label, locale, visitor country, shop. ────────────────────────────
export const THIN = 20
export const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar']
export const localeOf = (p) => LOCALE_PREFIX.exec(String(p))?.[1] ?? 'en'

/** { "round|path|arm|element|shop_label|country|shop": n } -> click rows of ONE round; rounds are never mixed. */
export function parseCombos(values, round) {
  return Object.entries(values ?? {}).flatMap(([k, n]) => {
    const [r, path, arm, element, shopLabel, country, shop] = k.split('|')
    return r === round && shop != null ? [{ path, page: englishPath(path), locale: localeOf(path), arm, element, shopLabel, country, shop, n: Number(n) || 0 }] : []
  })
}
export function countByPage(clickRows, keep = () => true) {
  const out = {}
  for (const c of clickRows) if (keep(c)) out[c.page] = (out[c.page] ?? 0) + c.n
  return out
}
/** { path: views } -> views per English page, restricted to one locale when given. */
export function viewsByPage(pageviews, pages, locale) {
  return foldToPages(Object.fromEntries(Object.entries(pageviews ?? {}).filter(([p]) => !locale || localeOf(p) === locale)), pages)
}
/** One summary per group (P0 is the reference) for any subset of pages, views and clicks. */
export function byGroup({ pages, views, clicks, opts, keepPage = () => true }) {
  const rows = buildRows(pages, views, clicks).filter(keepPage)
  const p0 = rows.filter((r) => r.group === 'P0')
  return Object.fromEntries(GROUPS.map((g) => [g, summarise(rows.filter((r) => r.group === g), g === 'P0' ? null : p0, opts)]))
}
