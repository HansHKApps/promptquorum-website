#!/usr/bin/env node
// Regenerates the 9 localized hero images for goodwe-balcony-solar (2026-12-23 refresh).
// Posts each locale's article title plus three short, attributed highlights to /api/hero-image and
// saves public/images/goodwe-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-goodwe-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3945'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'goodwe-balcony-solar'

const SPECS = {
  en: {
    title: 'GoodWe Profile: Origin, Ownership and Balcony Storage',
    highlights: ['Per GoodWe: founded 2010, China', 'Annual report: chairman controls 33.00%', 'ESA Athena storage, 1.92 to 15 kWh'],
  },
  de: {
    title: 'GoodWe: Herkunft, Eigentümer und Balkonspeicher im Profil',
    highlights: ['Laut GoodWe: 2010 in China gegründet', 'Jahresbericht: Vorsitzender 33,00 %', 'ESA Athena: 1,92 bis 15 kWh'],
  },
  fr: {
    title: 'GoodWe : origine, propriétaire et stockage pour balcon',
    highlights: ['Selon GoodWe : fondée en 2010, Chine', 'Rapport annuel : président 33,00 %', 'ESA Athena : 1,92 à 15 kWh'],
  },
  ja: {
    title: 'GoodWe:出身国と蓄電池の会社概要',
    highlights: ['2010年設立(同社発表)', '年次報告書:会長が33.00%を支配', 'ESA Athena蓄電池'],
  },
  zh: {
    title: 'GoodWe公司简介',
    highlights: ['据GoodWe:2010年成立', '年报:董事长控制33.00%股份', 'ESA Athena储能'],
  },
  es: {
    title: 'GoodWe: origen, propietario y almacenamiento para balcón',
    highlights: ['Según GoodWe: fundada en 2010', 'Informe anual: presidente 33,00 %', 'ESA Athena: 1,92 a 15 kWh'],
  },
  pt: {
    title: 'GoodWe: origem, proprietário e armazenamento para varanda',
    highlights: ['Segundo a GoodWe: fundada em 2010', 'Relatório anual: presidente 33,00 %', 'ESA Athena: 1,92 a 15 kWh'],
  },
  ar: {
    title: 'GoodWe — نبذة عن الشركة',
    highlights: ['بحسب GoodWe — تأسست 2010', 'التقرير السنوي — رئيس المجلس 33.00%', 'تخزين ESA Athena للشرفات'],
  },
  ko: {
    title: 'GoodWe 기업 소개',
    highlights: ['2010년 설립(자사 발표)', '연차보고서: 회장이 33.00% 지배', 'ESA Athena 저장장치'],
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
