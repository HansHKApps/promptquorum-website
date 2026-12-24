#!/usr/bin/env node
// Regenerates the 9 localized hero images for hoymiles-microinverter-balcony-solar (2026-12-23 refresh).
// Posts each locale's article title plus three short, attributed highlights to /api/hero-image and
// saves public/images/hoymiles-microinverter-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-hoymiles-microinverter-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3940'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'hoymiles-microinverter-balcony-solar'

const SPECS = {
  en: {
    title: 'Hoymiles: Balcony Solar Microinverter and Storage Company Profile',
    highlights: ['Per Hoymiles: founded 2012', 'Microinverters and plug-in storage', 'CSA certificate copy: UL 3700 listing'],
  },
  de: {
    title: 'Hoymiles: Firmenprofil mit Mikrowechselrichtern und Speichern',
    highlights: ['Laut Hoymiles: gegründet 2012', 'Mikrowechselrichter und Steckerspeicher', 'CSA-Zertifikatskopie: UL-3700-Listung'],
  },
  fr: {
    title: "Hoymiles : profil de l'entreprise, micro-onduleurs et stockage",
    highlights: ['Selon Hoymiles : fondée en 2012', 'Micro-onduleurs et stockage enfichable', 'Copie de certificat CSA : UL 3700'],
  },
  ja: {
    title: 'Hoymiles：マイクロインバーターと蓄電池の会社概要',
    highlights: ['2012年設立(同社発表)', 'マイクロインバーターと蓄電池', 'UL 3700はCSA写しに記載'],
  },
  zh: {
    title: 'Hoymiles公司简介',
    highlights: ['据Hoymiles：2012年成立', '微型逆变器与储能系统', 'CSA证书副本列入UL 3700'],
  },
  es: {
    title: 'Hoymiles: perfil de la empresa, microinversores y almacenamiento',
    highlights: ['Según Hoymiles: fundada en 2012', 'Microinversores y baterías enchufables', 'Copia de certificado CSA: UL 3700'],
  },
  pt: {
    title: 'Hoymiles: perfil da empresa, microinversores e armazenamento',
    highlights: ['Segundo a Hoymiles: fundada em 2012', 'Microinversores e armazenamento plug-in', 'Cópia de certificado CSA: UL 3700'],
  },
  ar: {
    title: 'Hoymiles — نبذة عن الشركة',
    highlights: ['بحسب Hoymiles — تأسست 2012', 'محولات دقيقة مع تخزين', 'نسخة شهادة CSA — UL 3700'],
  },
  ko: {
    title: 'Hoymiles 기업 소개',
    highlights: ['2012년 설립(자사 발표)', '마이크로인버터와 저장장치', 'CSA 사본: UL 3700'],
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
