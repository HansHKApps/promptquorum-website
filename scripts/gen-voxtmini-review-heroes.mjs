#!/usr/bin/env node
// Hero generator for voxtmini-review (all 9 locales): title + 3 highlights + facts from apps/voxtmini.ts.
// Needs the dev server: npx next dev --webpack --port 3487  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3487'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "VoxtMini Review: Free Local Voice Input",
  [
   "Mac with Apple silicon",
   "Local-first MLX models",
   "Free, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Apple silicon",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "VoxtMini Test: Kostenlose lokale Spracheingabe",
  [
   "Mac mit Apple Silicon",
   "Lokale MLX-Modelle",
   "Gratis, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Apple Silicon",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de VoxtMini: voz local gratuita",
  [
   "Mac con Apple silicon",
   "Modelos MLX locales",
   "Gratis, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Apple silicon",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de VoxtMini : saisie vocale locale",
  [
   "Mac Apple silicon",
   "Modèles MLX locaux",
   "Gratuit, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Apple silicon",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do VoxtMini: voz local grátis",
  [
   "Mac com Apple silicon",
   "Modelos MLX locais",
   "Grátis, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Apple silicon",
   "Grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "VoxtMiniレビュー：音声入力",
  [
   "Apple silicon搭載Mac",
   "ローカルMLXモデル",
   "無料、Apache-2.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "VoxtMini 评测：免费本地语音输入",
  [
   "Apple 芯片 Mac",
   "本地 MLX 模型",
   "免费，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة VoxtMini: إدخال صوتي",
  [
   "ماك بمعالج أبل سيليكون",
   "نماذج MLX محلية",
   "مجاني، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ماك",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "VoxtMini 리뷰: 무료 로컬 음성 입력",
  [
   "Apple 실리콘 Mac",
   "로컬 MLX 모델",
   "무료, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac",
   "무료",
   "Apache-2.0"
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
        { label: labels[3], value: '0.1.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `voxtmini-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `voxtmini-review-hero-${lang}.png`)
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
