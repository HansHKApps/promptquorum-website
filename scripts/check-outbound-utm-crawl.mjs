#!/usr/bin/env node
// Order U1 crawl: lists every external link on sample pages (as rendered after hydration) with / without utm_source=promptquorum.com.
// Usage: node scripts/check-outbound-utm-crawl.mjs [baseUrl] [--raw]   (default http://localhost:3463)
// Links on SKIP_HOSTS (code hosts, stores, reference, social, own domain) are reported separately as "skipped by design".
import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const ts = require('typescript')
const src = fs.readFileSync(path.join(process.cwd(), 'src/lib/outbound-utm.ts'), 'utf8')
const m = { exports: {} }
new Function('module', 'exports', ts.transpileModule(src, { compilerOptions: { module: 1, target: 99 } }).outputText)(m, m.exports)
const { shouldTagUrl } = m.exports
const base = process.argv[2]?.startsWith('http') ? process.argv[2] : 'http://localhost:3463'
const LOCALES = ['', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']
const PAGES = (process.env.PAGES ?? '/local-llms/best-gpu-for-llm-inference-under-500-2026,/power-local-llm/asus-mini-pc-local-ai-2026,/local-llms/what-is-quantization,/power-local-llm/local-llm-software-directory,/prompt-engineering/prompt-engineering-basics,/smart-home,/balcony-solar,/prompt-bites').split(',')
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
let tagged = 0, missing = 0, skipped = 0, pages = 0
const miss = []
for (const p of PAGES) for (const l of LOCALES) {
  const url = base + (l ? `/${l}` : '') + p
  const page = await browser.newPage()
  try {
    const r = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    if (!r || r.status() >= 400) { await page.close(); continue }
    await page.waitForTimeout(600)
    const hrefs = await page.$$eval('a[href^="http"]', (as) => as.map((a) => a.href))
    pages++
    for (const h of hrefs) {
      if (!shouldTagUrl(h) && !new URL(h).searchParams.has('utm_source')) { skipped++; continue }
      if (new URL(h).searchParams.get('utm_source') === 'promptquorum.com') tagged++
      else if (!new URL(h).searchParams.has('utm_source')) { missing++; miss.push(`${url} -> ${h}`) }
    }
  } catch (e) { console.log('ERR', url, e.message.split('\n')[0]) }
  await page.close()
}
await browser.close()
console.log(JSON.stringify({ pages, tagged, missing, skippedByDesign: skipped }))
miss.slice(0, 30).forEach((x) => console.log('MISSING', x))
process.exit(missing ? 1 : 0)
