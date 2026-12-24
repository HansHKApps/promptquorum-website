#!/usr/bin/env node
// Regenerates the 9 localized hero images for /balcony-solar/meyer-burger-solarwatt-heckert-balcony-solar after the 2026-12-23 refresh
// (old heroes called the three firms "German balcony solar panel makers", which the page no longer states).
// Posts each locale's published title + three short highlights to /api/hero-image and saves
// public/images/meyer-burger-solarwatt-heckert-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-meyer-burger-solarwatt-heckert-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3943'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'meyer-burger-solarwatt-heckert-balcony-solar'

const SPECS = {
  en: {
    title: "Meyer Burger, Solarwatt, and Heckert Solar: German Panel Maker Profile",
    highlights: ["Meyer Burger: insolvency filed in Germany", "Heckert lists Zeus balcony sets", "No Solarwatt balcony kit found"],
  },
  de: {
    title: "Meyer Burger, Solarwatt und Heckert Solar: Profil deutscher Panelhersteller",
    highlights: ["Meyer Burger: Insolvenzantrag in Deutschland", "Heckert listet Zeus-Balkonsets", "Kein Solarwatt-Balkonset gefunden"],
  },
  fr: {
    title: "Meyer Burger, Solarwatt et Heckert Solar : profil des fabricants allemands",
    highlights: ["Meyer Burger : insolvabilité demandée en Allemagne", "Heckert propose des kits balcon Zeus", "Aucun kit balcon Solarwatt trouvé"],
  },
  ja: {
    title: "マイヤーブルガー、ソーラーワット、ヘッケルトソーラー：ドイツのパネルメーカー3社のプロフィール",
    highlights: ["マイヤーブルガー独子会社 倒産申請", "ヘッケルトはZEUSセット掲載", "ソーラーワットのキット見当たらず"],
  },
  zh: {
    title: "Meyer Burger、Solarwatt、Heckert Solar：德国阳台光伏板制造商简介",
    highlights: ["Meyer Burger德国公司申请破产", "Heckert列出阳台套装", "未找到Solarwatt阳台套装"],
  },
  es: {
    title: "Meyer Burger, Solarwatt y Heckert Solar: perfil de fabricantes alemanes de paneles",
    highlights: ["Meyer Burger: insolvencia solicitada en Alemania", "Heckert ofrece kits de balcón Zeus", "No se halló kit Solarwatt de balcón"],
  },
  pt: {
    title: "Meyer Burger, Solarwatt e Heckert Solar: perfil dos fabricantes alemães de painéis",
    highlights: ["Meyer Burger: pedido de insolvência na Alemanha", "Heckert lista kits de varanda Zeus", "Sem kit de varanda Solarwatt encontrado"],
  },
  ar: {
    title: "Meyer Burger / Solarwatt / Heckert Solar — نبذة عن الشركات الألمانية المصنّعة للألواح",
    highlights: ["فرعان ألمانيان لـ Meyer Burger طلبا الإعسار", "Heckert Solar تعرض أطقم شرفة Zeus", "لا يظهر طقم شرفة من Solarwatt"],
  },
  ko: {
    title: "Meyer Burger, Solarwatt, Heckert Solar: 독일 패널 제조사 프로필",
    highlights: ["Meyer Burger 독일 도산신청", "Heckert 발코니 세트 게재", "Solarwatt 키트 미발견"],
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
