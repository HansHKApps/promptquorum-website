#!/usr/bin/env node
// Hero generator for smart-second-brain-review (all 9 locales): title + 3 highlights + facts from apps/smart-second-brain.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Smart Second Brain Review: Obsidian Plugin",
  [
   "Obsidian, desktop and mobile",
   "Local or cloud AI provider",
   "Free, MIT licence"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Obsidian",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Smart Second Brain Test: Obsidian-Plugin",
  [
   "Obsidian, Desktop und Mobil",
   "Lokaler oder Cloud-KI-Anbieter",
   "Kostenlos, MIT-Lizenz"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Obsidian",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Smart Second Brain: plugin de Obsidian",
  [
   "Obsidian, escritorio y móvil",
   "IA local o en la nube",
   "Gratis, licencia MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Obsidian",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Smart Second Brain : plugin Obsidian",
  [
   "Obsidian, ordinateur et mobile",
   "IA locale ou cloud",
   "Gratuit, licence MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Obsidian",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Smart Second Brain: plugin do Obsidian",
  [
   "Obsidian, desktop e celular",
   "IA local ou na nuvem",
   "Grátis, licença MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Obsidian",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Smart Second Brain レビュー",
  [
   "デスクトップとモバイル",
   "ローカルかクラウドの AI",
   "無料、MIT ライセンス"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Obsidian",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Smart Second Brain 评测",
  [
   "桌面和移动端 Obsidian",
   "本地或云端 AI",
   "免费，MIT 许可"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Obsidian",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Smart Second Brain: إضافة Obsidian",
  [
   "Obsidian لسطح المكتب والجوال",
   "ذكاء اصطناعي محلي أو سحابي",
   "مجاني، رخصة MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Obsidian",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Smart Second Brain 리뷰",
  [
   "데스크톱과 모바일 Obsidian",
   "로컬 또는 클라우드 AI",
   "무료, MIT 라이선스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Obsidian",
   "무료",
   "MIT"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title,
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: '2.8.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `smart-second-brain-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `smart-second-brain-review-hero-${lang}.png`)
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
