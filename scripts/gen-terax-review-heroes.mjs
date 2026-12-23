#!/usr/bin/env node
// Hero generator for terax-review (all 9 locales): title + 3 highlights + facts from apps/terax.ts.
// Needs the dev server: npx next dev --webpack --port 3593  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3593'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Terax Review: Local-Model AI Terminal",
  [
   "Terminal, editor and AI in one app",
   "Local models via Ollama, MLX",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Free, open source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Terax Test: KI-Terminal mit lokalen Modellen",
  [
   "Terminal, Editor und KI in einer App",
   "Lokale Modelle via Ollama, MLX",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Kostenlos, Open Source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Terax: terminal con IA y modelos locales",
  [
   "Terminal, editor e IA en una app",
   "Modelos locales: Ollama, MLX",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux",
   "Gratis, código abierto",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Terax : terminal IA et modèles locaux",
  [
   "Terminal, éditeur et IA en une appli",
   "Modèles locaux : Ollama, MLX",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuit, open source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Terax：ローカルモデル対応AI端末",
  [
   "ターミナル・エディター・AI一体",
   "Ollama・MLXのローカルモデル",
   "オープンソース（Apache-2.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS · Windows · Linux",
   "無料・オープンソース",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Terax 评测：本地模型 AI 终端",
  [
   "终端、编辑器与 AI 合一",
   "可用 Ollama、MLX 本地模型",
   "开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux",
   "免费，开源",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Terax: terminal com IA e modelos locais",
  [
   "Terminal, editor e IA em um app",
   "Modelos locais: Ollama, MLX",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux",
   "Grátis, código aberto",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Terax: طرفية ذكاء اصطناعي محلي",
  [
   "طرفية ومحرر وذكاء اصطناعي في تطبيق",
   "نماذج محلية عبر Ollama أو MLX",
   "مفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux",
   "مجاني، مفتوح المصدر",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Terax 리뷰: 로컬 모델 AI 터미널",
  [
   "터미널·편집기·AI를 한 앱에",
   "Ollama·MLX 로컬 모델 지원",
   "오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux",
   "무료, 오픈소스",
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
        { label: labels[3], value: '0.9.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `terax-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `terax-review-hero-${lang}.png`)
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
