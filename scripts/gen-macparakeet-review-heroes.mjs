#!/usr/bin/env node
// Hero generator for macparakeet-review (all 9 locales): title + 3 highlights + facts from apps/macparakeet.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "MacParakeet Review: Free Mac Dictation",
  [
   "Dictation, files and meetings",
   "Runs on Apple Silicon models",
   "Free, GPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS 14.2+",
   "Free",
   "Apple Silicon only"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "MacParakeet Test: Kostenloses Mac-Diktat",
  [
   "Diktat, Dateien und Meetings",
   "Läuft mit Apple-Silicon-Modellen",
   "Kostenlos, GPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS 14.2+",
   "Kostenlos",
   "Nur Apple Silicon"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de MacParakeet: dictado gratis en Mac",
  [
   "Dictado, archivos y reuniones",
   "Modelos en Apple Silicon",
   "Gratis, GPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS 14.2+",
   "Gratis",
   "Solo Apple Silicon"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de MacParakeet : dictée Mac gratuite",
  [
   "Dictée, fichiers et réunions",
   "Modèles sur Apple Silicon",
   "Gratuit, GPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS 14.2+",
   "Gratuit",
   "Apple Silicon seul"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do MacParakeet: ditado grátis no Mac",
  [
   "Ditado, arquivos e reuniões",
   "Modelos em Apple Silicon",
   "Grátis, GPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS 14.2+",
   "Grátis",
   "Só Apple Silicon"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "MacParakeetレビュー：無料Mac音声入力",
  [
   "音声入力・文字起こし・会議録音",
   "Apple Siliconのモデルで動作",
   "無料、GPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS 14.2以降",
   "無料",
   "Apple Silicon専用"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "MacParakeet 评测：免费 Mac 听写",
  [
   "听写、转写与会议录音",
   "在 Apple 芯片上用本地模型",
   "免费，GPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS 14.2+",
   "免费",
   "仅限 Apple 芯片"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة MacParakeet: إملاء مجاني لماك",
  [
   "إملاء وتفريغ واجتماعات",
   "نماذج على Apple Silicon",
   "مجاني، GPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS 14.2+",
   "مجاني",
   "Apple Silicon فقط"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "MacParakeet 리뷰: 무료 Mac 받아쓰기",
  [
   "받아쓰기·변환·회의 녹음",
   "Apple Silicon 모델로 실행",
   "무료, GPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS 14.2 이상",
   "무료",
   "Apple Silicon 전용"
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
        { label: labels[3], value: '0.8.10', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `macparakeet-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `macparakeet-review-hero-${lang}.png`)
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
