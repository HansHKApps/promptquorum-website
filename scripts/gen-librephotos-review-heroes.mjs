#!/usr/bin/env node
// Hero generator for librephotos-review (all 9 locales): title + 3 highlights + facts from apps/librephotos.ts.
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "LibrePhotos Review: Local AI Photo Manager",
  [
   "Search photos by meaning",
   "AI runs on your own PC",
   "Free, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "LibrePhotos Test: Fotoverwaltung mit lokaler KI",
  [
   "Fotos nach Inhalt suchen",
   "KI läuft auf Ihrem PC",
   "Kostenlos, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "LibrePhotos: gestor de fotos con IA local",
  [
   "Busca fotos por significado",
   "La IA corre en tu PC",
   "Gratis, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "LibrePhotos : photos avec IA locale",
  [
   "Recherche par le sens",
   "L’IA tourne sur votre PC",
   "Gratuit, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "LibrePhotosレビュー：ローカルAI写真管理",
  [
   "意味で写真を検索",
   "AIは自分のPCで動作",
   "無料、MIT"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "LibrePhotos 评测：本地 AI 照片管理",
  [
   "按含义搜索照片",
   "AI 在你的电脑上运行",
   "免费，MIT"
  ],
  [
   "平台",
   "价格",
   "许可",
   "版本"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "LibrePhotos: fotos com IA local",
  [
   "Busca fotos por significado",
   "A IA roda no seu PC",
   "Grátis, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة LibrePhotos: صور بذكاء محلي",
  [
   "بحث في الصور بالمعنى",
   "الذكاء يعمل على حاسوبك",
   "مجاني، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Windows · Mac · Linux · Docker",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "LibrePhotos 리뷰: 로컬 AI 사진 관리",
  [
   "의미로 사진 검색",
   "AI는 내 PC에서 실행",
   "무료, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · Mac · Linux · Docker",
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
        { label: labels[3], value: '1.9.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `librephotos-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `librephotos-review-hero-${lang}.png`)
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
