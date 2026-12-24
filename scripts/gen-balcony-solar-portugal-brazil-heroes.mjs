#!/usr/bin/env node
// Regenerates the 9 localized hero images for balcony-solar-portugal-brazil after the 2026-12-23 refresh
// (the old EN hero showed 700W, "informal gray zone" and an outdated "verified" stamp).
// Posts the published per-locale title + three short highlights to /api/hero-image and saves
// public/images/balcony-solar-portugal-brazil-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-balcony-solar-portugal-brazil-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3951'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Balcony Solar in Portugal & Brazil: Legal Status Compared',
    highlights: ['Portugal: 800 W, no injection', 'Brazil: no plug-in category', 'Bill PL 5376/2026 pending'],
  },
  es: {
    title: 'Energía solar de balcón en Portugal y Brasil: estatus legal comparado',
    highlights: ['Portugal: 800 W sin inyección', 'Brasil: sin categoría enchufable', 'PL 5376/2026 pendiente'],
  },
  pt: {
    title: 'Energia solar de varanda em Portugal e no Brasil: status legal comparado',
    highlights: ['Portugal: 800 W sem injeção', 'Brasil: sem categoria plug-in', 'PL 5376/2026 pendente'],
  },
  ar: {
    title: 'الطاقة الشمسية للشرفات في البرتغال والبرازيل — مقارنة الوضع القانوني',
    highlights: ['800 واط دون ضخّ في البرتغال', 'لا فئة للتوصيل في البرازيل', 'المشروع PL 5376/2026 معلّق'],
  },
  ja: {
    title: 'ポルトガルとブラジルのバルコニーソーラー：法的状況を比較',
    highlights: ['ポルトガル：800W・逆潮流なし', 'ブラジル：専用区分なし', '法案は審議待ち'],
  },
  zh: {
    title: '葡萄牙与巴西的阳台光伏：法律状况对比',
    highlights: ['葡萄牙：800W不倒送', '巴西：无插电式类别', '法案PL 5376待审议'],
  },
  fr: {
    title: 'Solaire de balcon au Portugal et au Brésil : statut légal comparé',
    highlights: ['Portugal : 800 W sans injection', 'Brésil : pas de catégorie enfichable', 'Projet PL 5376/2026 en attente'],
  },
  de: {
    title: 'Balkonkraftwerk in Portugal und Brasilien: Rechtslage im Vergleich',
    highlights: ['Portugal: 800 W ohne Einspeisung', 'Brasilien: keine Steckersolar-Kategorie', 'Entwurf PL 5376/2026 offen'],
  },
  ko: {
    title: '포르투갈과 브라질의 베란다 태양광: 법적 지위 비교',
    highlights: ['포르투갈: 800 W, 역송 없음', '브라질: 플러그인 구분 없음', '법안 PL 5376 계류 중'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `balcony-solar-portugal-brazil-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `balcony-solar-portugal-brazil-overview-hero-${lang}.png`)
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
