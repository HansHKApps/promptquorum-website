#!/usr/bin/env node
// Regenerates the 9 localized hero images for /balcony-solar/do-you-need-a-battery-balcony-solar after the 2026-12-23 refresh
// (old heroes carried a stale per-kWh price-gap bullet); highlight 2 softened 2026-12-23 after the risk review (no absolute 'only').
// Posts each locale's published title + three short highlights to /api/hero-image and saves
// public/images/do-you-need-a-battery-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-do-you-need-a-battery-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3939'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: "Do You Need a Battery for Balcony Solar?",
    highlights: ["Battery is optional", "Pays if import beats export", "Storage rules differ by country"],
  },
  es: {
    title: "¿Necesitas una batería para la energía solar de balcón?",
    highlights: ["La batería es opcional", "Compensa si la compra supera el vertido", "Normas de almacenamiento según país"],
  },
  pt: {
    title: "Você precisa de uma bateria para energia solar de varanda?",
    highlights: ["Bateria é opcional", "Compensa se a compra supera a injeção", "Regras de armazenamento variam por país"],
  },
  ar: {
    title: "هل تحتاج إلى بطارية للطاقة الشمسية للشرفة؟",
    highlights: ["البطارية اختيارية", "قد تفيد إذا فاق الشراء التصدير", "أنظمة التخزين تختلف بحسب البلد"],
  },
  ja: {
    title: "バルコニーソーラーにバッテリーは必要？",
    highlights: ["バッテリーは任意", "購入が売電より高いと得な場合も", "蓄電の規則は国で異なる"],
  },
  zh: {
    title: "阳台光伏需要电池吗？",
    highlights: ["电池是可选的", "购电价高于上网价可能划算", "储能规则因国而异"],
  },
  fr: {
    title: "Avez-vous besoin d'une batterie pour le solaire de balcon ?",
    highlights: ["Batterie facultative", "Rentable si achat supérieur à injection", "Règles de stockage selon le pays"],
  },
  ko: {
    title: "발코니 태양광에 배터리가 필요한가요?",
    highlights: ["배터리는 선택 사항", "구매가가 높으면 이득일 수도", "저장 규칙은 나라마다 다름"],
  },
  de: {
    title: "Brauchen Sie einen Speicher für Balkonsolar?",
    highlights: ["Speicher ist optional", "Kann lohnen bei teurem Bezug", "Regeln je nach Land verschieden"],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `do-you-need-a-battery-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `do-you-need-a-battery-balcony-solar-overview-hero-${lang}.png`)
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
