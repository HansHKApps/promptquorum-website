#!/usr/bin/env node
// Regenerates the 9 localized hero images for balkonstrom-balcony-solar (2026-12-23 refresh).
// Posts each locale's title plus three short, attributed highlights to /api/hero-image and
// saves public/images/balkonstrom-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-balkonstrom-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3949'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'balkonstrom-balcony-solar'

const SPECS = {
  en: {
    title: 'Balkonstrom GmbH: Company Profile',
    highlights: ['Per its Impressum: GmbH in Uettingen', 'Delivery: Germany and Austria', 'Sources read 23 December 2026'],
  },
  de: {
    title: 'Balkonstrom GmbH: Firmenprofil',
    highlights: ['Laut Impressum: GmbH in Uettingen', 'Lieferung: Deutschland und Österreich', 'Gelesen am 23. Dezember 2026'],
  },
  fr: {
    title: "Balkonstrom GmbH : profil de l'entreprise",
    highlights: ["Selon l'Impressum : GmbH à Uettingen", 'Livraison : Allemagne et Autriche', 'Lu le 23 décembre 2026'],
  },
  ja: {
    title: 'Balkonstrom GmbH会社概要',
    highlights: ['所在地:Uettingen(表記)', '配送先:ドイツとオーストリア', '2026年12月23日に読み取り'],
  },
  zh: {
    title: 'Balkonstrom GmbH公司简介',
    highlights: ['所在地:Uettingen(其声明)', '配送:德国和奥地利', '读取于2026年12月23日'],
  },
  es: {
    title: 'Balkonstrom GmbH: perfil de la empresa',
    highlights: ['Según su Impressum: GmbH en Uettingen', 'Envíos: Alemania y Austria', 'Leído el 23 de diciembre de 2026'],
  },
  pt: {
    title: 'Balkonstrom GmbH: perfil da empresa',
    highlights: ['Segundo o Impressum: GmbH em Uettingen', 'Entrega: Alemanha e Áustria', 'Lido em 23 de dezembro de 2026'],
  },
  ar: {
    title: 'Balkonstrom GmbH — ملف الشركة',
    highlights: ['بحسب Impressum — Uettingen', 'التوصيل — ألمانيا، النمسا', 'قُرئت المصادر في 23 ديسمبر 2026'],
  },
  ko: {
    title: 'Balkonstrom GmbH 회사 프로필',
    highlights: ['소재지: Uettingen(표기)', '배송: 독일·오스트리아', '2026년 12월 23일 읽음'],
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
