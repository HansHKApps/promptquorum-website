#!/usr/bin/env node
// Regenerates the 9 localized hero images for balcony-solar-brazil-status-2027 (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/balcony-solar-brazil-status-2027-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-balcony-solar-brazil-status-2027-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3953'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Balcony Solar in Brazil: Status Report 2027',
    highlights: ['MIT TR Brasil: no simplified category yet', 'Bill PL 5376/2026 proposes one', 'Distributed solar: 53.65 GW overall'],
  },
  de: {
    title: 'Balkonkraftwerke in Brasilien: Statusbericht 2027',
    highlights: ['MIT TR Brasil: noch keine Steckerkategorie', 'Gesetzentwurf PL 5376/2026 schlägt eine vor', 'Verteilte Solarleistung: 53,65 GW gesamt'],
  },
  fr: {
    title: 'Le solaire de balcon au Brésil : rapport de situation 2027',
    highlights: ['MIT TR Brasil : pas de catégorie simplifiée', 'Le projet PL 5376/2026 en propose une', 'Solaire réparti : 53,65 GW au total'],
  },
  es: {
    title: 'Energía solar de balcón en Brasil: informe de estado 2027',
    highlights: ['MIT TR Brasil: sin categoría simplificada', 'El proyecto PL 5376/2026 propone una', 'Solar distribuida: 53,65 GW en total'],
  },
  pt: {
    title: 'Energia solar de varanda no Brasil: relatório de status 2027',
    highlights: ['MIT TR Brasil: sem categoria simplificada', 'O PL 5376/2026 propõe uma', 'Solar distribuída: 53,65 GW no total'],
  },
  ar: {
    title: 'الطاقة الشمسية للشرفات في البرازيل — تقرير الحالة 2027',
    highlights: ['بحسب MIT TR Brasil: لا فئة مبسطة', 'مشروع PL 5376/2026 يقترح فئة', 'الطاقة الموزعة 53.65 GW إجمالًا'],
  },
  ja: {
    title: 'ブラジルのバルコニーソーラー：2027年現状レポート',
    highlights: ['MIT TR Brasil：簡易区分なし', '法案PL 5376/2026が提案', '分散型は計53.65GW'],
  },
  zh: {
    title: '巴西阳台光伏现状报告2027',
    highlights: ['MIT TR Brasil：尚无简化类别', '法案PL 5376/2026提议', '分布式光伏总计53.65 GW'],
  },
  ko: {
    title: '브라질 발코니 태양광 현황 보고서 2027',
    highlights: ['MIT TR Brasil: 범주 없음', 'PL 5376/2026 제안', '분산형 합계 53.65 GW'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `balcony-solar-brazil-status-2027-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `balcony-solar-brazil-status-2027-overview-hero-${lang}.png`)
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
