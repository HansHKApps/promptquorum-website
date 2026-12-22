#!/usr/bin/env node
// Hero generator for airunner-review (all 9 locales): title + 3 highlights + facts from apps/airunner.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "AI Runner Review: Local AI Engine",
  [
   "Language, speech, image models",
   "Runs behind an HTTP API",
   "Free, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Free",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "AI Runner Test: lokale KI-Engine",
  [
   "Sprach-, Audio-, Bildmodelle",
   "Läuft hinter einer HTTP-API",
   "Kostenlos, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Kostenlos",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de AI Runner: motor de IA local",
  [
   "Modelos de lenguaje, voz e imagen",
   "Funciona tras una API HTTP",
   "Gratis, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Gratis",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’AI Runner : moteur d’IA local",
  [
   "Modèles de langage, voix, image",
   "Fonctionne via une API HTTP",
   "Gratuit, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Gratuit",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do AI Runner: motor de IA local",
  [
   "Modelos de linguagem, voz e imagem",
   "Roda atrás de uma API HTTP",
   "Grátis, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Grátis",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "AI Runnerレビュー",
  [
   "言語・音声・画像モデルを実行",
   "HTTP APIの背後で動作",
   "無料、Apache-2.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "無料",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "AI Runner 评测：本地 AI 引擎",
  [
   "语言、语音和图像模型",
   "在 HTTP API 之后运行",
   "免费，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "免费",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة AI Runner: محرك ذكاء اصطناعي محلي",
  [
   "نماذج اللغة والصوت والصور",
   "يعمل خلف واجهة HTTP",
   "مجاني، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "مجاني",
   "Apache-2.0",
   "Linux .deb"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "AI Runner 리뷰: 로컬 AI 엔진",
  [
   "언어·음성·이미지 모델 실행",
   "HTTP API 뒤에서 동작",
   "무료, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "무료",
   "Apache-2.0",
   "Linux .deb"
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
        { label: labels[3], value: 'v6.1.29', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `airunner-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `airunner-review-hero-${lang}.png`)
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
