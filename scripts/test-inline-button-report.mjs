// Test of the in-text button report maths with synthetic counts (no network). Run: npm run test:inline-button-report
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { foldToPages, englishPath, analyse, parseCombos, rate } from './lib/inline-button-report-core.mjs'
const assign = JSON.parse(fs.readFileSync(new URL('./data/inline-button-test.json', import.meta.url), 'utf8'))
const pages = assign.pages, keys = Object.keys(pages)
assert.equal(englishPath('/ja/power-local-llm/x/?a=1#b'), '/power-local-llm/x')
const pv = {}, cl = {}
keys.forEach((k, i) => { pv[k] = 1000 + (i % 7) * 100; pv[`/de${k}`] = 500; cl[k] = pages[k].group === 'T0' ? 8 : 2; cl[`/ja${k}`] = 1 })
const folded = foldToPages(pv, pages)
assert.equal(folded[keys[0]], 1000 + 500, 'locale page views fold onto the English page')
assert.equal(foldToPages({ '/not/in/test': 9 }, pages)[keys[0]], 0, 'pages outside the test are ignored')
const res = analyse({ pages, views: folded, clicks: foldToPages(cl, pages), opts: { reps: 300 } }).with
assert.ok(res.groups.T0.rate > res.groups.P0.rate * 2, 'T0 was fed 3x the clicks of P0')
assert.ok(res.groups.T0.diff > 0 && res.groups.T0.dLo > 0, 'T0 vs P0 interval excludes zero when the difference is large')
assert.ok(Math.abs(rate([{ views: 2000, clicks: 10 }]) - 5) < 1e-9)
const combos = {}
keys.forEach((k, i) => { combos[`r1|${k}|${pages[k].arm}|${i % 2 ? 'device-card' : 'button'}|off|DE|amazon.de`] = cl[k]; combos[`r1|/ja${k}|${pages[k].arm}|button|off|JP|amazon.co.jp`] = 1; combos[`r2|${k}|${pages[k].arm}|button|off|DE|amazon.de`] = 500 })
assert.equal(parseCombos(combos, 'r1').reduce((a, c) => a + c.n, 0), keys.reduce((a, k) => a + cl[k] + 1, 0), 'only round r1 is counted')
const tmp = '/tmp/inline-button-report-test.json'
fs.writeFileSync(tmp, JSON.stringify({ pageviews: pv, combos, countryViews: { DE: pv }, formats: { picture: 3 }, wording: { 'Check price': 2 }, arms: { P0: 4 }, devices: { desktop: { pageviews: pv, combos }, mobile: { error: 'x' } } }))
const out = execFileSync('node', [new URL('./inline-button-report.mjs', import.meta.url).pathname, '--input', tmp, '--launch', '2026-12-16T21:00:00Z', '--end', '2026-12-23', '--reps', '100']).toString()
for (const s of ['Pulled ', 'Window: 2026-12-16T21:00:00Z to 2026-12-23', 'P0 vs T0', 'Desktop only', 'Without uncensored', 'Sub-arms', 'By element', 'Shop name in the label', 'By page language', 'By visitor country', 'By shop / partner', 'Balance:', '**thin**']) assert.ok(out.includes(s), 'report misses: ' + s)
console.log('PASS inline-button report maths and output (synthetic counts)')
