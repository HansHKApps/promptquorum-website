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
    highlights: ['Founded 2020, says Yuma', 'Ships to Germany, Austria, France', 'Sells other brands’ inverters, storage'],
  },
  de: {
    title: 'Yuma: Unternehmensprofil Balkonkraftwerke',
    highlights: ['Gegründet 2020, laut Yuma', 'Versand: DE, AT und FR', 'Verkauft Technik anderer Marken'],
  },
  fr: {
    title: 'Yuma : profil de l’entreprise de solaire de balcon',
    highlights: ['Fondée en 2020, selon Yuma', 'Livraison : DE, AT et FR', 'Vend des marques tierces'],
  },
  es: {
    title: 'Yuma: perfil de la empresa de energía solar de balcón',
    highlights: ['Fundada en 2020, según Yuma', 'Envíos a DE, AT y FR', 'Vende marcas de terceros'],
  },
  pt: {
    title: 'Yuma: perfil da empresa de energia solar de varanda',
    highlights: ['Fundada em 2020, diz a Yuma', 'Envio: DE, AT e FR', 'Vende marcas de terceiros'],
  },
  ar: {
    title: 'Yuma — ملف تعريفي لشركة الطاقة الشمسية للشرفات',
    highlights: ['تأسست 2020 بحسب Yuma', 'شحن إلى ألمانيا، النمسا، فرنسا', 'تبيع منتجات علامات أخرى'],
  },
  ja: {
    title: 'Yuma:ベランダ太陽光\n企業の概要',
    highlights: ['2020年設立、ケルン拠点', '独・墺・仏へ配送(Yuma記載)', '他社製インバーター等を販売'],
  },
  zh: {
    title: 'Yuma:阳台太阳能公司简介',
    highlights: ['据Yuma:2020年成立于科隆', '发货至德国、奥地利、法国', '销售其他品牌逆变器储能'],
  },
  ko: {
    title: 'Yuma: 발코니 태양광\n기업 프로필',
    highlights: ['2020년 설립, 쾰른 본사', '독일·오스트리아·프랑스 배송', '타사 인버터·저장 장치 판매'],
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
