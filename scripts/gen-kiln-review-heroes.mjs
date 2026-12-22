#!/usr/bin/env node
// Hero generator for kiln-review (all 9 locales): title + 3 highlights + facts from apps/kiln.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Kiln Review:|AI Evals and Fine-Tuning",
  [
   "Evals, data and tuning",
   "Offline with Ollama",
   "Free desktop app"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Desktop",
   "Freemium",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Kiln im Test:|KI-Evals und Fine-Tuning",
  [
   "Evals, Daten, Tuning",
   "Offline mit Ollama",
   "Kostenlose Desktop-App"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Desktop",
   "Freemium",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Kiln:|evals y fine-tuning de IA",
  [
   "Evals, datos y ajuste",
   "Sin conexión con Ollama",
   "App de escritorio gratuita"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Escritorio",
   "Freemium",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Kiln :|évals et fine-tuning d’IA",
  [
   "Évals, données, tuning",
   "Hors ligne avec Ollama",
   "Appli de bureau gratuite"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Bureau",
   "Freemium",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Kilnレビュー：|AI評価とファインチューニング",
  [
   "評価・データ・チューニング",
   "Ollamaでオフライン",
   "無料デスクトップアプリ"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "デスクトップ",
   "フリーミアム",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Kiln 评测：|AI 评估与微调",
  [
   "评估、数据、微调",
   "Ollama 离线运行",
   "免费桌面应用"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "桌面端",
   "免费增值",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Kiln:|evals e fine-tuning de IA",
  [
   "Evals, dados e ajuste",
   "Offline com Ollama",
   "App de desktop gratuito"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Desktop",
   "Freemium",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Kiln:|تقييمات وضبط دقيق",
  [
   "تقييمات وبيانات وضبط",
   "دون اتصال عبر Ollama",
   "تطبيق سطح مكتب مجاني"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "سطح المكتب",
   "فريميوم",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Kiln 리뷰:|AI 평가와 파인튜닝",
  [
   "평가·데이터·튜닝",
   "Ollama로 오프라인",
   "무료 데스크톱 앱"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "데스크톱",
   "프리미엄",
   "MIT / EULA"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "1.3.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `kiln-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kiln-review-hero-${lang}.png`)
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
