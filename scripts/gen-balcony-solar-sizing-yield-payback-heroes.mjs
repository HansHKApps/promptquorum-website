#!/usr/bin/env node
// Regenerates the 9 localized hero images for balcony-solar-sizing-yield-payback (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/balcony-solar-sizing-yield-payback-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-balcony-solar-sizing-yield-payback-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3933'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: { title: 'Balcony Solar Sizing, Yield & Payback', highlights: ['PVGIS: Stuttgart ~1,130 kWh/kWp', 'Tokyo study: 29–40 years', 'Kit prices read 23 Dec 2026'] },
  de: { title: 'Balkonkraftwerk: Ertrag und Amortisation', highlights: ['PVGIS: Stuttgart ~1.130 kWh/kWp', 'Tokio-Studie: 29–40 Jahre', 'Kitpreise gelesen 23. Dez. 2026'] },
  fr: { title: 'Solaire de balcon : rendement et amortissement', highlights: ['PVGIS : Stuttgart ~1 130 kWh/kWc', 'Étude de Tokyo : 29–40 ans', 'Prix lus le 23 déc. 2026'] },
  es: { title: 'Solar de balcón: rendimiento y amortización', highlights: ['PVGIS: Stuttgart ~1.130 kWh/kWp', 'Estudio de Tokio: 29–40 años', 'Precios leídos 23 dic. 2026'] },
  pt: { title: 'Solar de varanda: rendimento e retorno', highlights: ['PVGIS: Stuttgart ~1.130 kWh/kWp', 'Estudo de Tóquio: 29–40 anos', 'Preços lidos 23 dez. 2026'] },
  ar: { title: 'إنتاج الطاقة الشمسية للشرفات — مدة الاسترداد', highlights: ['PVGIS شتوتغارت نحو 1,130 kWh/kWp', 'دراسة طوكيو من 29 إلى 40 سنة', 'أسعار قُرئت 23 ديسمبر 2026'] },
  ja: { title: 'バルコニーソーラーの発電量と回収期間', highlights: ['シュトゥットガルト:年約1,130kWh', '東京都調査:29〜40年', '価格読取 12月23日'] },
  zh: { title: '阳台光伏回本周期', highlights: ['PVGIS斯图加特:约1,130kWh', '东京都研究:29–40年', '价格读取于12月23日'] },
  ko: { title: '베란다 태양광 회수 기간', highlights: ['슈투트가르트: 연 약 1,130kWh', '도쿄도 연구: 29~40년', '가격 12월 23일에 읽음'] },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `balcony-solar-sizing-yield-payback-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `balcony-solar-sizing-yield-payback-overview-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
