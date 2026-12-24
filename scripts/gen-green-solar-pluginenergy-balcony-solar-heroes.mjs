#!/usr/bin/env node
// Regenerates the 9 localized hero images for green-solar-pluginenergy-balcony-solar (2026-12-23 refresh).
// Posts each locale's article title plus three short, attributed highlights to /api/hero-image and
// saves public/images/green-solar-pluginenergy-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-green-solar-pluginenergy-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3948'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')
const SLUG = 'green-solar-pluginenergy-balcony-solar'

const SPECS = {
  en: {
    title: 'Green Solar and PluginEnergy: Balkonkraftwerk Shop Profile',
    highlights: ['Per imprints: Austria and Germany', 'Press: 2025 Stiftung Warentest had one set', 'Prices and returns per shop pages'],
  },
  de: {
    title: 'Green Solar und PluginEnergy: Balkonkraftwerk-Shops im Profil',
    highlights: ['Laut Impressum: Österreich, Deutschland', 'Laut Presse: Stiftung Warentest 2025, ein Set', 'Preise und Rückgabe laut Shops'],
  },
  fr: {
    title: 'Green Solar et PluginEnergy : profil des boutiques Balkonkraftwerk',
    highlights: ['Mentions légales : Autriche, Allemagne', 'Presse : Stiftung Warentest 2025, un kit', 'Prix et retours selon les boutiques'],
  },
  ja: {
    title: 'Green SolarとPluginEnergyのショップ紹介',
    highlights: ['運営者情報:オーストリア、ドイツ', '報道：2025年テストに1セット', '価格と返品は各社ページより'],
  },
  zh: {
    title: 'Green Solar与PluginEnergy商店简介',
    highlights: ['法律声明：奥地利、德国', '据报道：2025年测试含一款套件', '价格与退货据商店页面'],
  },
  es: {
    title: 'Green Solar y PluginEnergy: perfil de las tiendas Balkonkraftwerk',
    highlights: ['Aviso legal: Austria y Alemania', 'Prensa: Stiftung Warentest 2025, un kit', 'Precios y devoluciones según tiendas'],
  },
  pt: {
    title: 'Green Solar e PluginEnergy: perfil das lojas de Balkonkraftwerk',
    highlights: ['Dados legais: Áustria e Alemanha', 'Imprensa: Stiftung Warentest 2025, um kit', 'Preços e devoluções segundo as lojas'],
  },
  ar: {
    title: 'Green Solar — PluginEnergy — ملف المتجرين',
    highlights: ['بحسب الإفصاح القانوني — النمسا، ألمانيا', 'بحسب الصحافة — اختبار Stiftung Warentest 2025 شمل طقمًا', 'الأسعار، الإرجاع — بحسب صفحات المتجرين'],
  },
  ko: {
    title: 'Green Solar와 PluginEnergy 쇼핑몰 소개',
    highlights: ['사업자 정보: 오스트리아·독일', '보도: 2025년 시험에 세트 1종', '가격·반품은 각사 페이지 기준'],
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
