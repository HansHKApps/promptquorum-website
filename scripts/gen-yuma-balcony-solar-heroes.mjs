#!/usr/bin/env node
// Regenerates the 9 localized hero images for yuma-balcony-solar (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/yuma-balcony-solar-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-yuma-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3941'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Yuma: Balcony Solar Company Profile',
    highlights: ['Founded 2020, says Yuma', 'Yuma ships to DE, AT, FR', 'Shop lists other brands’ inverters'],
  },
  de: {
    title: 'Yuma: Unternehmensprofil im Balkonsolar-Markt',
    highlights: ['Gegründet 2020, laut Yuma', 'Versand laut Yuma: DE, AT, FR', 'Shop führt Technik anderer Marken'],
  },
  fr: {
    title: 'Yuma : profil de l’entreprise de solaire de balcon',
    highlights: ['Fondée en 2020, selon Yuma', 'Livraison selon Yuma : DE, AT, FR', 'Boutique : marques tierces'],
  },
  es: {
    title: 'Yuma: perfil de la empresa de solar de balcón',
    highlights: ['Fundada en 2020, según Yuma', 'Envíos según Yuma: DE, AT, FR', 'Su tienda lista marcas de terceros'],
  },
  pt: {
    title: 'Yuma: perfil da empresa de energia solar de varanda',
    highlights: ['Fundada em 2020, diz a Yuma', 'Envio, diz a Yuma: DE, AT, FR', 'A loja lista marcas de terceiros'],
  },
  ar: {
    title: 'Yuma: ملف تعريفي لشركة الطاقة الشمسية للشرفات',
    highlights: ['تأسست 2020 بحسب Yuma', 'شحن بحسب Yuma: ألمانيا، النمسا، فرنسا', 'متجرها يعرض علامات أخرى'],
  },
  ja: {
    title: 'Yuma:ベランダ太陽光発電\n企業プロフィール',
    highlights: ['Yuma記載:2020年設立', '独・墺・仏へ配送(Yuma記載)', 'Yumaの店は他社製機器を掲載'],
  },
  zh: {
    title: 'Yuma:阳台太阳能公司简介',
    highlights: ['据Yuma:2020年成立', '据Yuma:发货德奥法', '其商店列出他牌逆变器'],
  },
  ko: {
    title: 'Yuma: 발코니 태양광\n기업 프로필',
    highlights: ['2020년 설립(Yuma 기재)', 'Yuma 배송: DE·AT·FR', '쇼핑몰이 타사 제품 게재'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `yuma-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `yuma-balcony-solar-overview-hero-${lang}.png`)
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
