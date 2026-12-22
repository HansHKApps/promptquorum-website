#!/usr/bin/env node
// Regenerates the 9 localized hero posters for smart-home/home-as-energy-microgrid
// after the 2026-12-22 refresh (islanding definition, four backup types).
// Usage: node scripts/gen-home-energy-microgrid-heroes.mjs [port] — needs `npx next dev --webpack --port <port>` running.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const PORT = process.argv[2] || '3432'
const BASE = `http://localhost:${PORT}`
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const ARTICLE = path.join(process.cwd(), 'src', 'lib', 'smart-home', 'articles', 'home-as-energy-microgrid-2027.ts')
const LANGS = ['en', 'de', 'fr', 'ja', 'zh', 'es', 'pt', 'ar', 'ko']

const FOOTER = {
  en: 'PromptQuorum Guide', de: 'PromptQuorum-Leitfaden', fr: 'Guide PromptQuorum',
  es: 'Guía de PromptQuorum', pt: 'Guia PromptQuorum', ja: 'PromptQuorumガイド',
  zh: 'PromptQuorum 指南', ar: 'دليل PromptQuorum', ko: 'PromptQuorum 가이드',
}

const HIGHLIGHTS = {
  en: ['Solar plus battery that can island', 'Four backup types explained', 'Size by kW and kWh'],
  de: ['Solar plus Speicher im Inselbetrieb', 'Vier Arten der Netzausfall-Versorgung', 'Nach kW und kWh dimensionieren'],
  fr: ['Solaire et batterie en îlotage', 'Quatre types de secours', 'Dimensionner en kW et kWh'],
  es: ['Solar y batería en modo isla', 'Cuatro tipos de respaldo', 'Dimensiona en kW y kWh'],
  pt: ['Solar e bateria em modo ilha', 'Quatro tipos de backup', 'Dimensione em kW e kWh'],
  ja: ['停電時も自立運転できる家', '停電対策は4種類', 'kWとkWhで容量を考える'],
  zh: ['停电时能孤岛运行的住宅', '四种备用类型', '按kW和kWh确定容量'],
  ko: ['정전 때도 독립 운전하는 집', '정전 대비 네 가지 유형', 'kW와 kWh로 용량 산정'],
  ar: ['طاقة شمسية وبطارية بتشغيل معزول', 'أربعة أنواع من الطاقة الاحتياطية', 'حدّد السعة بالكيلوواط والكيلوواط ساعة'],
}

function titleOf(lang) {
  let cur = null
  for (const ln of fs.readFileSync(ARTICLE, 'utf8').split('\n')) {
    const m = ln.match(/^  ([a-z]{2}): \{/)
    if (m) cur = m[1]
    const t = ln.match(/^    title: (.*),$/)
    if (t && cur === lang) return new Function(`return ${t[1]}`)()
  }
  throw new Error(`no title for ${lang}`)
}

let failed = 0
for (const lang of LANGS) {
  const spec = { lang, title: titleOf(lang), highlights: HIGHLIGHTS[lang], footer: FOOTER[lang] }
  if (lang === 'zh') spec.titleLines = ['把你家变成能源微电网', '（2026年）']
  if (process.env.ONLY && !process.env.ONLY.split(',').includes(lang)) continue
  const webp = path.join(IMAGES_DIR, `home-as-energy-microgrid-2027-overview-hero-${lang}.webp`)
  const png = webp.replace(/\.webp$/, '.png')
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(webp)
    fs.unlinkSync(png)
    console.log(`OK ${path.basename(webp)} (${fs.statSync(webp).size} bytes)`)
  } catch (err) {
    failed++
    console.error(`FAIL ${lang}: ${err.message}`)
  }
}
process.exitCode = failed ? 1 : 0
