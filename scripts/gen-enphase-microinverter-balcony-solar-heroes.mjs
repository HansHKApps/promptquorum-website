#!/usr/bin/env node
// Regenerates the 9 localized hero images for enphase-microinverter-balcony-solar (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/enphase-microinverter-balcony-solar-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-enphase-microinverter-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3946'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Enphase: Balcony Solar Microinverter Company Profile',
    highlights: ['IQ Balcony pages in six countries', 'Germany launch: 7 May 2025', 'Enphase pages read 23.12.2026'],
  },
  de: {
    title: 'Enphase: Firmenprofil zum Balkonkraftwerk-Mikrowechselrichter',
    highlights: ['IQ Balcony in sechs Ländern', 'Deutschland-Start: 7. Mai 2025', 'Enphase-Seiten, gelesen 23.12.2026'],
  },
  fr: {
    title: "Enphase : profil d'entreprise micro-onduleur solaire pour balcon",
    highlights: ['IQ Balcony dans six pays', 'Lancement en Allemagne : 7 mai 2025', 'Pages Enphase lues le 23.12.2026'],
  },
  es: {
    title: 'Enphase: perfil de empresa de microinversores solares de balcón',
    highlights: ['IQ Balcony en seis países', 'Lanzamiento en Alemania: 7 mayo 2025', 'Páginas de Enphase leídas 23.12.2026'],
  },
  pt: {
    title: 'Enphase: perfil da empresa de microinversores para energia solar de varanda',
    highlights: ['IQ Balcony em seis países', 'Lançamento na Alemanha: 7 maio 2025', 'Páginas da Enphase lidas 23.12.2026'],
  },
  // AR: avoid the letter waw and the colon (RTL renderer scrambles them), use a dash.
  ar: {
    title: 'Enphase — ملف شركة لأنظمة الشرفات الشمسية',
    highlights: ['صفحات IQ Balcony في ست بلدان', 'الإطلاق في ألمانيا 7/5/2025', 'قراءة صفحات Enphase 23/12/2026'],
  },
  ja: {
    title: 'Enphase：バルコニー太陽光発電用マイクロインバーター企業プロフィール',
    titleLines: ['Enphase：バルコニー太陽光発電用', 'マイクロインバーター', '企業プロフィール'],
    highlights: ['IQ Balcony 6か国のページ', 'ドイツ発表 2025/5/7', '各国ページ 12/23読取'],
  },
  zh: {
    title: 'Enphase：阳台光伏微型逆变器企业概况',
    titleLines: ['Enphase：阳台光伏', '微型逆变器企业概况'],
    highlights: ['IQ Balcony六国页面', '德国发布 2025年5月7日', '各国页面 12月23日读取'],
  },
  ko: {
    title: 'Enphase: 발코니 태양광 마이크로인버터 기업 프로필',
    titleLines: ['Enphase: 발코니 태양광', '마이크로인버터 기업 프로필'],
    highlights: ['IQ Balcony 6개국 페이지', '독일 발표 2025/5/7', '국가별 페이지 12/23 읽음'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `enphase-microinverter-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `enphase-microinverter-balcony-solar-overview-hero-${lang}.png`)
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
