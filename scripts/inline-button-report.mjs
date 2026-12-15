#!/usr/bin/env node
// In-text affiliate button test report (docs/affiliate-inline-button-test.md).
// Metric: in-text `affiliate_click` per 1,000 page views of each arm's pages, 95% interval from resampling pages, vs P0.
// Reads Umami (API) or a normalized JSON; prints the pull timestamp and the window. Read-only.
//   node scripts/inline-button-report.mjs --umami --launch YYYY-MM-DD [--end YYYY-MM-DD] [--out report.md] [--json out.json] [--reps 2000]
//   node scripts/inline-button-report.mjs --input counts.json   {"pageviews":{path:n},"clicks":{source_page:n},"devices":{"desktop":{"pageviews":{},"clicks":{}},"mobile":{...}},"formats":{"picture":n,...},"wording":{"Check price":n,...}}
// Umami endpoints are the same adapter as aff-banner-report.mjs (event-data/values, metrics type=path); the `device` filter is UNVERIFIED: if the API rejects it the device tables are skipped and say so.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { foldToPages, analyse, GROUPS, ARMS, SPECIAL } from './lib/inline-button-report-core.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i === -1 ? d : (process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] == null ? true : process.argv[i + 1]) }
const day = (d) => new Date(d + 'T00:00:00Z')
const iso = (d) => d.toISOString().slice(0, 10)
const assign = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/data/inline-button-test.json'), 'utf8'))
const pages = assign.pages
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
  const j = { pageviews: await metrics(), clicks: await values('source_page'), formats: await values('button_format'), wording: await values('inline_wording'), arms: await values('inline_arm'), devices: {} }
  for (const dev of ['desktop', 'mobile']) {
    try { j.devices[dev] = { pageviews: await metrics({ device: dev }), clicks: await values('source_page', { device: dev }) } } catch (e) { j.devices[dev] = { error: String(e.message ?? e) } }
  }
  return j
}

let data
if (arg('umami', false)) { if (!launch) { console.error('--umami needs --launch YYYY-MM-DD'); process.exit(2) } data = await pull() }
else if (typeof arg('input', false) === 'string') data = JSON.parse(fs.readFileSync(String(arg('input')), 'utf8'))
else { console.error('Usage: inline-button-report.mjs --input counts.json | --umami --launch YYYY-MM-DD [--end YYYY-MM-DD] [--out report.md] [--json out.json]'); process.exit(2) }

const res = analyse({ pages, views: foldToPages(data.pageviews, pages), clicks: foldToPages(data.clicks, pages), opts })
const f = (x, d = 2) => (x == null ? 'n/a' : x.toFixed(d))
const range = (s) => (s.lo == null ? 'n/a' : `[${f(s.lo)}, ${f(s.hi)}]`)
const vs = (s) => (s.diff == null ? (s.dNote ?? '-') : `${s.diff >= 0 ? '+' : ''}${f(s.diff)} [${f(s.dLo)}, ${f(s.dHi)}]${s.dLo > 0 || s.dHi < 0 ? ' *' : ''}`)
const row = (name, s) => `| ${name} | ${s.pages} | ${s.views} | ${s.clicks} | ${f(s.rate)} | ${range(s)} | ${vs(s)} |`
const head = '| Arm | Pages | Page views | In-text clicks | Clicks / 1,000 views | 95% range | Difference vs P0 (95% range) |\n|--|--|--|--|--|--|--|'
const L = ['# In-text affiliate button test report', '',
  `Pulled ${pulledAt} (UTC). Window: ${launch ?? 'n/a'} to ${end}. Seed ${assign.seed}; ${Object.keys(pages).length} pages (English paths, all 9 locales share the arm).`, '',
  '**Metric:** in-text `affiliate_click` per 1,000 page views of the arm\'s pages (page views from Umami path metrics, all locales folded onto the English page). 95% ranges: whole pages resampled, ' + opts.reps + ' resamples. `*` = the difference range excludes zero. Within-test comparison only, never against weeks before the launch.',
  '**Power:** about 12-25 clicks per arm per week. P0 vs T0 should be readable after 3 weeks; sub-arms are direction, not proof. Stop rule: an arm clearly below P0 after 3 weeks (range excludes zero) is switched off.', '']
for (const [v, label] of [['with', 'All pages'], ['without', `Without ${SPECIAL.split('/').pop()}`]]) {
  const r = res[v]
  L.push(`## ${label}`, '', '### Groups', '', head)
  for (const g of GROUPS) L.push(row(g, r.groups[g]))
  L.push('', '### Pooled questions', '', '- P0 vs T0 (main question): ' + vs(r.groups.T0), '- W pooled vs P0: ' + vs(r.groups.W), '- S pooled vs P0: ' + vs(r.groups.S), '', '### Sub-arms (thin, direction only)', '', head)
  for (const a of ARMS) L.push(row(a, r.arms[a]))
  L.push('')
}
for (const dev of ['desktop', 'mobile']) {
  const d = data.devices?.[dev]
  L.push(`## ${dev[0].toUpperCase() + dev.slice(1)} only`, '')
  if (!d || d.error) { L.push(`Not available: ${d?.error ?? 'no device data in the input'}.`, ''); continue }
  const r = analyse({ pages, views: foldToPages(d.pageviews, pages), clicks: foldToPages(d.clicks, pages), opts }).with
  L.push(head); for (const g of GROUPS) L.push(row(g, r.groups[g])); L.push('')
}
const table = (title, obj) => { const e = Object.entries(obj ?? {}).filter(([k]) => k !== '').sort((a, b) => b[1] - a[1]); if (!e.length) return; L.push(`## ${title}`, '', '| Value | Clicks |', '|--|--|', ...e.map(([k, n]) => `| ${k} | ${n} |`), '') }
table('Clicks by inline_arm (pages in the test and outside it)', data.arms); table('Clicks by button_format', data.formats); table('Clicks by wording shown', data.wording)
const md = L.join('\n') + '\n'
if (typeof arg('out', false) === 'string') fs.writeFileSync(String(arg('out')), md); else process.stdout.write(md)
if (typeof arg('json', false) === 'string') fs.writeFileSync(String(arg('json')), JSON.stringify({ pulledAt, launch, end, res }, null, 1))
