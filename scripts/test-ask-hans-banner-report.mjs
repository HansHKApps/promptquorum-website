#!/usr/bin/env node
// Test for the Ask Hans banner report core: thresholds, provisional days, winner rule. Run: npm run test:ask-hans-banner-report
import { aggregate, buildReport, diffInterval, judge, provisionalCutoff, wilson } from './lib/ask-hans-banner-report-core.mjs'
let bad = 0
const ok = (c, m) => { if (!c) { bad++; console.error('FAIL', m) } else console.log('ok  ', m) }
const row = (name, p, v, s, n, day = '2026-12-10') => ({ name, day, placement: p, variant: v, shape: s, locale: 'en', device: 'desktop', count: n })
const rows = [
  row('ask_hans_banner_view', 'top', 'A', '728', 5000), row('ask_hans_banner_click', 'top', 'A', '728', 200),
  row('ask_hans_banner_view', 'top', 'B', '728', 5000), row('ask_hans_banner_click', 'top', 'B', '728', 50),
  row('ask_hans_banner_view', 'mid40', 'A', '728', 300), row('ask_hans_banner_click', 'mid40', 'A', '728', 9),
  row('ask_hans_banner_view', 'top', 'A', '728', 40, '2026-12-14'),
]
ok(provisionalCutoff('2026-12-14') === '2026-12-13', 'last 2 days = end-1 and end')
const cells = judge(aggregate(rows, ['placement', 'variant'], '2026-12-14'))
const get = (k) => cells.find((c) => c.key === k)
ok(get('top | A').provisionalViews === 40, 'provisional views counted')
ok(get('top | A').verdict === 'candidate winner', 'A top beats the rest (interval above zero)')
ok(get('top | B').verdict === 'below the rest', 'B top is below the rest')
ok(get('mid40 | A').verdict === 'not enough data', 'small cell is not ranked')
const [lo, hi] = wilson(50, 1000); ok(lo < 0.05 && hi > 0.05, 'wilson interval brackets the rate')
const [dl] = diffInterval(200, 5000, 50, 5000); ok(dl > 0, 'difference interval above zero')
const md = buildReport(rows, { end: '2026-12-14' })
ok(md.includes('By placement x variant x shape') && md.includes('provisional'), 'report renders tables and provisional marks')
process.exit(bad ? 1 : 0)
