#!/usr/bin/env node
// Regenerates the 9 localized hero images for deye-microinverter-balcony-solar (2026-12-23 refresh).
// Posts each locale's article title plus three short, attributed highlights to /api/hero-image and
// saves public/images/deye-microinverter-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-deye-microinverter-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3940'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'deye-microinverter-balcony-solar'

const SPECS = {
  en: {
    title: 'Deye: Balcony Solar Microinverter Company Profile',
    highlights: ['Per Deye: Shanghai-listed since 2021', 'Microinverters from 600 to 1,000 W', 'German relay case, 2023'],
  },
  de: {
    title: 'Deye Balkonkraftwerk: Firmenprofil und Mikrowechselrichter',
    highlights: ['Laut Deye: seit 2021 in Shanghai notiert', 'Mikrowechselrichter 600 bis 1.000 W', 'Relais-Fall in Deutschland, 2023'],
  },
  fr: {
    title: 'Deye : profil du fabricant de micro-onduleurs et de stockage',
    highlights: ['Selon Deye : cotée à Shanghai', 'Micro-onduleurs de 600 à 1 000 W', 'Cas du relais allemand, 2023'],
  },
  ja: {
    title: 'Deye：マイクロインバーターと蓄電システムの企業プロフィール',
    titleLines: ['Deye：マイクロインバーターと', '蓄電システムの企業プロフィール'],
    highlights: ['同社発表：上海に上場', 'ベランダ向け600〜1000 W', '2023年のリレー問題'],
  },
  zh: {
    title: 'Deye：微型逆变器与储能企业概况',
    titleLines: ['Deye：微型逆变器与储能', '企业概况'],
    highlights: ['据Deye：上海上市', '微型逆变器600至1000 W', '2023年德国继电器事件'],
  },
  es: {
    title: 'Deye: perfil del fabricante de microinversores y almacenamiento',
    highlights: ['Según Deye: cotiza en Shanghái', 'Microinversores de 600 a 1000 W', 'Caso del relé en Alemania, 2023'],
  },
  pt: {
    title: 'Deye: perfil do fabricante de microinversores e armazenamento',
    highlights: ['Segundo a Deye: listada em Xangai', 'Microinversores de 600 a 1.000 W', 'Caso do relé na Alemanha, 2023'],
  },
  ar: {
    title: 'Deye — نبذة عن الشركة',
    highlights: ['بحسب Deye — مدرجة في شنغهاي', 'محولات دقيقة حتى 1,000 W', 'قضية مرحّل ألمانية عام 2023'],
  },
  ko: {
    title: 'Deye 기업 소개',
    highlights: ['Deye 발표: 상하이 상장', '마이크로인버터와 저장', '2023년 독일 릴레이 사례'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${SLUG}-overview-hero-${lang}.png`)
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
