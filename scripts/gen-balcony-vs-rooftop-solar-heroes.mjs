#!/usr/bin/env node
// Regenerates the 9 localized hero images for balcony-vs-rooftop-solar (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/balcony-vs-rooftop-solar-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-balcony-vs-rooftop-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3937'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Balcony Solar vs. Rooftop Solar: Which Should You Choose?',
    highlights: ['Kit about €200–300 (Verbraucherzentrale)', 'Rooftop about €10,000–20,000', 'Read on December 23, 2026'],
  },
  de: {
    title: 'Balkonkraftwerk vs. Dachanlage: Was ist die richtige Wahl?',
    highlights: ['Steckerset etwa 200–300 €', 'Dachanlage etwa 10.000–20.000 €', 'Verbraucherzentrale, gelesen 23.12.2026'],
  },
  fr: {
    title: 'Solaire de balcon vs. solaire de toiture : lequel choisir ?',
    highlights: ['Kit de balcon : environ 200–300 €', 'Toiture : environ 10 000–20 000 €', 'Verbraucherzentrale, lu le 23.12.2026'],
  },
  es: {
    title: 'Energía solar de balcón vs. solar en el tejado: ¿cuál elegir?',
    highlights: ['Kit de balcón: unos 200–300 €', 'Tejado: unos 10.000–20.000 €', 'Verbraucherzentrale, leído 23.12.2026'],
  },
  pt: {
    title: 'Energia solar de varanda vs. energia solar no telhado: qual escolher?',
    highlights: ['Kit de varanda: cerca de 200–300 €', 'Telhado: cerca de 10.000–20.000 €', 'Verbraucherzentrale, lido 23.12.2026'],
  },
  // AR: avoid the letter waw and the colon (RTL renderer scrambles them), use a dash and the euro sign.
  ar: {
    title: 'الطاقة الشمسية للشرفة مقابل السطح — أيهما تختار؟',
    highlights: ['طقم الشرفة €200–300 تقريبًا', 'نظام السطح €10,000–20,000 تقريبًا', 'المصدر Verbraucherzentrale قُرئ 23 ديسمبر 2026'],
  },
  ja: {
    title: 'バルコニーソーラー vs. 屋根置きソーラー：どちらを選ぶべき？',
    titleLines: ['バルコニーソーラー vs.', '屋根置きソーラー：', 'どちらを選ぶべき？'],
    highlights: ['キット約200〜300ユーロ', '大型屋根約1万〜2万ユーロ', '独消費者センター 12/23読取'],
  },
  zh: {
    title: '阳台光伏 vs. 屋顶光伏：应该选哪个？',
    highlights: ['套件约200–300欧元', '屋顶系统约1万–2万欧元', '德国消费者中心，12月23日读取'],
  },
  ko: {
    title: '발코니 태양광 vs. 지붕 태양광: 무엇을 선택해야 할까요?',
    titleLines: ['발코니 태양광 vs. 지붕 태양광:', '무엇을 선택해야 할까요?'],
    highlights: ['키트 약 200~300유로', '지붕 약 1만~2만 유로', '독일 소비자센터 12/23 읽음'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `balcony-vs-rooftop-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `balcony-vs-rooftop-solar-overview-hero-${lang}.png`)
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
