#!/usr/bin/env node
// Regenerates the 9 localized hero images for /balcony-solar/growatt-balcony-solar after the 2026-12-23 refresh
// (old heroes carried the retired "Sequoia" and "Germany only" claims).
// Posts each locale's title + three short highlights to /api/hero-image and saves
// public/images/growatt-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-growatt-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3944'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: "Growatt: Where It Is Made, Ownership and Balcony Range",
    highlights: ["Headquarters in Shenzhen", "Factories: Huizhou, Haiphong", "Not listed; IPO filed 2026"],
  },
  de: {
    title: "Growatt: Herkunft, Produktion, Eigentümer und Balkonprodukte",
    highlights: ["Sitz in Shenzhen", "Werke in Huizhou, Haiphong", "Börsengang 2026 beantragt"],
  },
  fr: {
    title: "Growatt : origine, production, actionnariat et gamme balcon",
    highlights: ["Siège à Shenzhen", "Usines à Huizhou, Haiphong", "Non cotée, IPO demandée"],
  },
  es: {
    title: "Growatt: origen, producción, propiedad y gama para balcón",
    highlights: ["Sede en Shenzhen", "Fábricas en Huizhou, Haiphong", "Sin cotizar; IPO solicitada"],
  },
  pt: {
    title: "Growatt: origem, produção, acionistas e linha para varanda",
    highlights: ["Sede em Shenzhen", "Fábricas em Huizhou, Haiphong", "Não listada, IPO pedido"],
  },
  ar: {
    title: "من أين شركة Growatt؟ بلد المنشأ",
    highlights: ["المقر في شنتشن", "غير مدرجة في البورصة", "تأسست عام 2011"],
  },
  ja: {
    title: "Growatt:製造国・本社・所有構造・バルコニー製品",
    highlights: ["本社は中国の深セン", "工場は恵州とハイフォン", "未上場、IPO申請済み"],
  },
  zh: {
    title: "Growatt:产地、总部、股权结构与阳台产品线",
    highlights: ["总部在深圳", "工厂在惠州和海防", "未上市,已申请IPO"],
  },
  ko: {
    title: "Growatt: 제조국, 본사, 소유 구조와 발코니 제품군",
    highlights: ["본사는 중국 선전", "공장은 후이저우·하이퐁", "비상장, IPO 신청"],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `growatt-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `growatt-balcony-solar-overview-hero-${lang}.png`)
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
