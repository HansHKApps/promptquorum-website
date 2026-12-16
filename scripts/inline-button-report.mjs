#!/usr/bin/env node
// In-text affiliate button test report (docs/affiliate-inline-button-test.md).
// Metric: in-text `affiliate_click` per 1,000 page views of each arm's pages, 95% interval from resampling pages, vs P0.
// Clicks come from the composite property `inline_combo` of ONE round (--round, default r1), so rounds are never mixed. Splits: element, shop label, locale, visitor country, shop.
// Reads Umami (API) or a normalized JSON; prints the pull timestamp and the window. Read-only.
//   node scripts/inline-button-report.mjs --umami --launch YYYY-MM-DD[THH:MM:SSZ] [--end YYYY-MM-DD] [--round r1] [--out report.md] [--json out.json] [--reps 2000]
//   node scripts/inline-button-report.mjs --input counts.json   {"pageviews":{path:n},"combos":{inline_combo:n},"countryViews":{"DE":{path:n}},"devices":{"desktop":{"pageviews":{},"combos":{}},"mobile":{...}}}
// Umami endpoints are the same adapter as aff-banner-report.mjs (event-data/values, metrics type=path); the `device` filter is UNVERIFIED: if the API rejects it the device tables are skipped and say so.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { analyse, buildRows, byGroup, countByPage, localeOf, parseCombos, summarise, viewsByPage, foldToPages, GROUPS, ARMS, LOCALES, SPECIAL, THIN } from './lib/inline-button-report-core.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i === -1 ? d : (process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] == null ? true : process.argv[i + 1]) }
const day = (d) => new Date(d.includes('T') ? d : d + 'T00:00:00Z')
const iso = (d) => d.toISOString().slice(0, 10)
const assign = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/data/inline-button-test.json'), 'utf8'))
const pages = assign.pages
const shopPages = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/data/inline-shop-label.json'), 'utf8')).pages
const devicePages = new Set([...fs.readFileSync(path.join(ROOT, 'src/lib/device-links.ts'), 'utf8').split('isDeviceButtonPage')[0].matchAll(/'(\/[a-z-]+\/[a-z0-9-]+)'/g)].map((m) => m[1]))
const round = String(arg('round', 'r1'))
const opts = { reps: Number(arg('reps', 2000)), seed: 20261216 }
const launch = arg('launch', null) ? String(arg('launch')) : null
const end = String(arg('end', iso(new Date())))
const pulledAt = new Date().toISOString()

async function pull() {
  const key = process.env.UMAMI_API_KEY
  if (!key) throw new Error('UMAMI_API_KEY is not set (Umami Cloud > Settings > API keys).')
  const id = process.env.UMAMI_WEBSITE_ID || '1a0d1160-11ea-4882-a110-90fd9e5ebb75'
  const base = process.env.UMAMI_API_URL || 'https://api.umami.is/v1'
  const startAt = day(launch).getTime(), endAt = day(end).getTime() + 86400000 - 1
  const get = async (p, q) => {
    const r = await fetch(`${base}/websites/${id}/${p}?${new URLSearchParams(q)}`, { headers: { 'x-umami-api-key': key, accept: 'application/json' } })
    if (!r.ok) throw new Error(`Umami API ${p} (${JSON.stringify(q)}) -> HTTP ${r.status}`)
    return r.json()
  }
  const metrics = async (extra = {}) => Object.fromEntries((await get('metrics', { startAt, endAt, type: 'path', limit: 20000, ...extra })).map((r) => [r.x, r.y]))
  const values = async (prop, extra = {}) => Object.fromEntries((await get('event-data/values', { startAt, endAt, eventName: 'affiliate_click', propertyName: prop, ...extra })).map((r) => [r.value, r.total]))
  const attempt = async (fn) => { try { return await fn() } catch (e) { return { error: String(e.message ?? e) } } }
  const j = { pageviews: await metrics(), combos: await values('inline_combo'), formats: await values('button_format'), wording: await values('inline_wording'), arms: await values('inline_arm'), devices: {}, countryViews: {} }
  // Umami counts most desktop screens as "laptop": desktop = desktop + laptop.
  const add = (a, b) => { const o = { ...a }; for (const [k, n] of Object.entries(b)) o[k] = (o[k] ?? 0) + n; return o }
  for (const [name, kinds] of [['desktop', ['desktop', 'laptop']], ['mobile', ['mobile']]]) {
    j.devices[name] = await attempt(async () => {
      let pageviews = {}, combos = {}
      for (const device of kinds) { pageviews = add(pageviews, await metrics({ device })); combos = add(combos, await values('inline_combo', { device })) }
      return { pageviews, combos }
    })
  }
  const countries = await attempt(() => get('metrics', { startAt, endAt, type: 'country', limit: 15 }))
  for (const c of Array.isArray(countries) ? countries : []) j.countryViews[c.x] = await attempt(() => metrics({ country: c.x }))
  return j
}

let data
if (arg('umami', false)) { if (!launch) { console.error('--umami needs --launch YYYY-MM-DD'); process.exit(2) } data = await pull() }
else if (typeof arg('input', false) === 'string') data = JSON.parse(fs.readFileSync(String(arg('input')), 'utf8'))
else { console.error('Usage: inline-button-report.mjs --input counts.json | --umami --launch YYYY-MM-DD [--end YYYY-MM-DD] [--out report.md] [--json out.json]'); process.exit(2) }

const clickRows = parseCombos(data.combos, round)
const clicksOf = (keep) => countByPage(clickRows, keep)
const views = viewsByPage(data.pageviews, pages)
const res = analyse({ pages, views, clicks: clicksOf(), opts })
const f = (x, d = 2) => (x == null ? 'n/a' : x.toFixed(d))
const range = (s) => (s.lo == null ? 'n/a' : `[${f(s.lo)}, ${f(s.hi)}]`)
const vs = (s) => (s.diff == null ? (s.dNote ?? '-') : `${s.diff >= 0 ? '+' : ''}${f(s.diff)} [${f(s.dLo)}, ${f(s.dHi)}]${s.dLo > 0 || s.dHi < 0 ? ' *' : ''}`)
const row = (name, s) => `| ${name} | ${s.pages} | ${s.views} | ${s.clicks} | ${f(s.rate)} | ${range(s)} | ${vs(s)} |`
const head = '| Arm | Pages | Page views | In-text clicks | Clicks / 1,000 views | 95% range | Difference vs P0 (95% range) |\n|--|--|--|--|--|--|--|'
const groupTable = (r) => [head, ...GROUPS.map((g) => row(g, r[g]))]
// market tables: one cell per group, "rate [range] (clicks)"
const cell = (s) => (!s.views ? 'no views' : `${f(s.rate)} ${range(s)} (${s.clicks})${s.clicks < THIN ? ' **thin**' : ''}`)
const marketHead = (label) => `| ${label} | ${GROUPS.join(' | ')} |\n|--|${GROUPS.map(() => '--').join('|')}|`
const marketRow = (name, r) => `| ${name} | ${GROUPS.map((g) => cell(r[g])).join(' | ')} |`
const L = [`# In-text affiliate button test report, round ${round}`, '',
  `Pulled ${pulledAt} (UTC). Window: ${launch ?? 'n/a'} to ${end}. Seed ${assign.seed}; ${Object.keys(pages).length} pages (English paths, all 9 locales share the arm). Only clicks of round ${round} are counted.`, '',
  '**Metric:** in-text `affiliate_click` per 1,000 page views of the arm\'s pages (page views from Umami path metrics, all locales folded onto the English page). 95% ranges: whole pages resampled, ' + opts.reps + ' resamples. `*` = the difference range excludes zero. Within-test comparison only, never against weeks before the launch.',
  `**Power:** about 25 clicks per group per week sitewide. A difference of about 40-50% can show after 3 weeks, 10-20% cannot. Sub-arms and single markets are direction only; a cell marked **thin** has under ${THIN} clicks and is too thin to read.`, '']
for (const [v, label] of [['with', 'All pages'], ['without', `Without ${SPECIAL.split('/').pop()}`]]) {
  const r = res[v]
  L.push(`## ${label}`, '', '### Groups', '', ...groupTable(r.groups))
  L.push('', '### Pooled questions', '', '- P0 vs T0 (main question): ' + vs(r.groups.T0), '- W pooled vs P0: ' + vs(r.groups.W), '- S pooled vs P0: ' + vs(r.groups.S), '', '### Sub-arms (thin, direction only)', '', head)
  for (const a of ARMS) L.push(row(a, r.arms[a]))
  L.push('')
}
L.push('## By element', '', 'Device pages show only device cards, other pages only buttons, so each table uses the page views of its own kind of page.', '')
for (const [element, isDevice] of [['device-card', true], ['button', false]]) {
  L.push(`### ${element} (${isDevice ? 'device pages' : 'other pages'})`, '', ...groupTable(byGroup({ pages, views, clicks: clicksOf((c) => c.element === element), opts, keepPage: (r) => devicePages.has(r.page) === isDevice })), '')
}
L.push('## Shop name in the label (W and S pages, pooled over wording)', '', 'A shop name can only appear on device cards (buttons are fixed provider links without country routing). Split by the page assignment, not by what one click showed.', '',
  '| Pages | Shop name | Pages | Page views | Clicks | Clicks / 1,000 views | 95% range | Difference vs without |', '|--|--|--|--|--|--|--|--|')
for (const [label, keepPage, clickKeep] of [
  ['device pages, device-card clicks', (r) => devicePages.has(r.page), (c) => c.element === 'device-card'],
  ['all W/S pages, all clicks', () => true, () => true],
]) for (const form of ['W+S', 'W', 'S']) {
  const rows = buildRows(pages, views, clicksOf(clickKeep)).filter((r) => shopPages[r.page] && keepPage(r) && (form === 'W+S' || r.group === form))
  const off = rows.filter((r) => shopPages[r.page] === 'off')
  for (const v of ['off', 'on']) {
    const s = summarise(rows.filter((r) => shopPages[r.page] === v), v === 'on' ? off : null, opts)
    L.push(`| ${label}, ${form} | ${v === 'on' ? 'with' : 'without'} | ${s.pages} | ${s.views} | ${s.clicks} | ${f(s.rate)}${s.clicks < THIN ? ' **thin**' : ''} | ${range(s)} | ${v === 'on' ? vs(s) : '-'} |`)
  }
}
L.push('')
for (const dev of ['desktop', 'mobile']) {
  const d = data.devices?.[dev]
  L.push(`## ${dev === 'desktop' ? 'Desktop only (desktop + laptop)' : 'Mobile only'}`, '')
  if (!d || d.error) { L.push(`Not available: ${d?.error ?? 'no device data in the input'}.`, ''); continue }
  L.push(...groupTable(byGroup({ pages, views: viewsByPage(d.pageviews, pages), clicks: countByPage(parseCombos(d.combos, round)), opts })), '')
}
const localeGroups = (list) => byGroup({ pages, views: foldToPages(Object.fromEntries(Object.entries(data.pageviews ?? {}).filter(([p]) => list.includes(localeOf(p)))), pages), clicks: clicksOf((c) => list.includes(c.locale)), opts })
L.push('## By page language', '', marketHead('Locale'), ...LOCALES.map((l) => marketRow(l, localeGroups([l]))),
  marketRow('pooled: ja + ko + zh', localeGroups(['ja', 'ko', 'zh'])), marketRow('pooled: de + fr + es + pt', localeGroups(['de', 'fr', 'es', 'pt'])), marketRow('pooled: all non-English', localeGroups(LOCALES.filter((l) => l !== 'en'))), '')
const countries = Object.entries(data.countryViews ?? {}).filter(([, v]) => !v.error)
L.push('## By visitor country (top 15 by site page views, plus other)', '')
if (!countries.length) L.push('Not available: no country page views (the API rejected the country filter, or none in the input).', '')
else {
  const perCountry = countries.map(([c, v]) => [c, viewsByPage(v, pages)])
  const rest = Object.fromEntries(Object.keys(pages).map((k) => [k, Math.max(0, views[k] - perCountry.reduce((a, [, v]) => a + v[k], 0))]))
  const named = new Set(countries.map(([c]) => c))
  L.push(marketHead('Country'), ...perCountry.map(([c, v]) => marketRow(c, byGroup({ pages, views: v, clicks: clicksOf((x) => x.country === c), opts }))),
    marketRow('other', byGroup({ pages, views: rest, clicks: clicksOf((x) => !named.has(x.country)), opts })), '')
}
const shopTotals = {}
for (const c of clickRows) shopTotals[c.shop] = (shopTotals[c.shop] ?? 0) + c.n
const top = Object.entries(shopTotals).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([s]) => s)
L.push('## By shop / partner (top 15 by clicks, plus other)', '', 'Page views have no shop, so each rate is clicks to that shop per 1,000 page views of the whole group.', '', marketHead('Shop'),
  ...top.map((s) => marketRow(s, byGroup({ pages, views, clicks: clicksOf((c) => c.shop === s), opts }))), marketRow('other', byGroup({ pages, views, clicks: clicksOf((c) => !top.includes(c.shop)), opts })), '')
const share = (v, keys) => { const per = GROUPS.map((g) => keys.map((k) => Object.keys(pages).filter((p) => pages[p].group === g).reduce((a, p) => a + (v[k][p] ?? 0), 0))); return keys.map((k, i) => `| ${k} | ${per.map((col) => { const t = col.reduce((a, b) => a + b, 0); return t ? `${((100 * col[i]) / t).toFixed(1)}%` : 'n/a' }).join(' | ')} |`) }
L.push('## Balance: share of each group\'s page views (a skewed group is not comparable)', '', marketHead('Locale'), ...share(Object.fromEntries(LOCALES.map((l) => [l, viewsByPage(data.pageviews, pages, l)])), LOCALES), '')
if (countries.length) {
  const v = Object.fromEntries(countries.map(([c, x]) => [c, viewsByPage(x, pages)]))
  v.other = Object.fromEntries(Object.keys(pages).map((p) => [p, Math.max(0, views[p] - countries.reduce((a, [c]) => a + v[c][p], 0))]))
  L.push(marketHead('Country'), ...share(v, [...countries.map(([c]) => c), 'other']), '')
}
const table = (title, obj) => { const e = Object.entries(obj ?? {}).filter(([k]) => k !== '').sort((a, b) => b[1] - a[1]); if (!e.length) return; L.push(`## ${title}`, '', '| Value | Clicks |', '|--|--|', ...e.map(([k, n]) => `| ${k} | ${n} |`), '') }
table('Clicks by inline_arm (pages in the test and outside it)', data.arms); table('Clicks by button_format', data.formats); table('Clicks by wording shown', data.wording)
const md = L.join('\n') + '\n'
if (typeof arg('out', false) === 'string') fs.writeFileSync(String(arg('out')), md); else process.stdout.write(md)
if (typeof arg('json', false) === 'string') fs.writeFileSync(String(arg('json')), JSON.stringify({ pulledAt, launch, end, res }, null, 1))
