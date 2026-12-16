#!/usr/bin/env node
/** Validator for the shop-name split of the in-text button test. Exit 1 on any violation. */
import fs from 'node:fs'
const root = new URL('../', import.meta.url)
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8')
const test = JSON.parse(read('scripts/data/inline-button-test.json')).pages
const { pages } = JSON.parse(read('scripts/data/inline-shop-label.json'))
const gen = new Map([...read('src/lib/inline-shop-label.generated.ts').matchAll(/^\s*'(\/[^']+)':\s*'(on|off)'/gm)].map((m) => [m[1], m[2]]))
const errs = []
const ws = Object.keys(test).filter((k) => test[k].group === 'W' || test[k].group === 'S')
for (const k of ws) if (!pages[k]) errs.push(`${k}: W/S page without a shop-label value`)
for (const k of Object.keys(pages)) if (!ws.includes(k)) errs.push(`${k}: not a W/S page`)
if (gen.size !== Object.keys(pages).length) errs.push('generated file and JSON differ in size')
for (const [k, v] of Object.entries(pages)) if (gen.get(k) !== v) errs.push(`${k}: generated value differs from JSON`)
const n = (f) => ws.filter(f).length
const devicePages = new Set([...read('src/lib/device-links.ts').split('isDeviceButtonPage')[0].matchAll(/'(\/[a-z-]+\/[a-z0-9-]+)'/g)].map((m) => m[1]))
for (const g of ['W', 'S']) for (const dev of [true, false]) {
  const cell = (v) => n((k) => test[k].group === g && devicePages.has(k) === dev && pages[k] === v)
  if (Math.abs(cell('on') - cell('off')) > 1) errs.push(`${g} ${dev ? 'device' : 'other'} pages are not level: on ${cell('on')} / off ${cell('off')}`)
}
if (Math.abs(n((k) => pages[k] === 'on') - n((k) => pages[k] === 'off')) > 4) errs.push('halves are not level overall')
if (errs.length) { console.error(errs.map((e) => 'FAIL ' + e).join('\n')); process.exit(1) }
console.log(`OK: ${ws.length} W/S pages, on ${n((k) => pages[k] === 'on')} / off ${n((k) => pages[k] === 'off')}`)
