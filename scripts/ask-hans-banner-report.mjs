#!/usr/bin/env node
// Ask Hans banner pilot report: views, clicks, CTR, opens per placement x variant x shape x locale x device; the last 2 days are marked provisional.
// Usage: node scripts/ask-hans-banner-report.mjs --input counts.json [--end YYYY-MM-DD] [--min-views 1000] [--min-clicks 20] [--out report.md]
//   counts.json = {"rows":[{"name":"ask_hans_banner_view","day":"2026-12-10","placement":"top","variant":"A","shape":"728","locale":"de","device":"desktop","count":123}, ...]}
// Only --input is wired. The Umami API read (--umami, like promo-pilot-report.mjs) is NOT built: no API key and no verified endpoint; add it when a key exists.
import fs from 'node:fs'
import { buildReport } from './lib/ask-hans-banner-report-core.mjs'

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i === -1 ? d : process.argv[i + 1] }
const input = arg('input')
if (!input) { console.error('Usage: node scripts/ask-hans-banner-report.mjs --input counts.json [--end YYYY-MM-DD] [--out report.md]'); process.exit(2) }
const { rows } = JSON.parse(fs.readFileSync(input, 'utf8'))
const md = buildReport(rows, { end: arg('end'), minViews: Number(arg('min-views', 1000)), minClicks: Number(arg('min-clicks', 20)) })
const out = arg('out')
if (out) fs.writeFileSync(out, md + '\n'); else console.log(md)
