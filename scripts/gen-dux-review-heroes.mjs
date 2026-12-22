#!/usr/bin/env node
// Hero generator for dux-review (all 9 locales): title + 3 highlights + facts from apps/dux.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "dux Review:|Local AI for Your Data Files",
  [
   "Ask questions in plain language",
   "Model runs on your computer",
   "Free DuckDB app, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "dux im Test:|Lokale KI für Ihre Daten",
  [
   "Fragen in normaler Sprache",
   "Modell läuft auf Ihrem Rechner",
   "Kostenlose DuckDB-App, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de dux:|IA local para tus datos",
  [
   "Pregunta en lenguaje natural",
   "Modelo en tu propio equipo",
   "App DuckDB gratuita, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Windows",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de dux :|IA locale pour vos données",
  [
   "Questions en langage naturel",
   "Modèle sur votre ordinateur",
   "Appli DuckDB gratuite, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Windows",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "duxレビュー：|データ向けローカルAI",
  [
   "自然な言葉で質問",
   "モデルは自分のPCで動作",
   "無料のDuckDBアプリ（MIT）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac、Windows",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "dux 评测：|数据文件的本地 AI",
  [
   "用自然语言提问",
   "模型运行在你的电脑上",
   "免费 DuckDB 应用，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do dux:|IA local para seus dados",
  [
   "Pergunte em linguagem natural",
   "Modelo no seu computador",
   "App DuckDB gratuito, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Windows",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة dux:|ذكاء اصطناعي محلي لبياناتك",
  [
   "اسأل بلغة عادية",
   "النموذج يعمل على حاسوبك",
   "تطبيق DuckDB مجاني، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "dux 리뷰:|데이터용 로컬 AI",
  [
   "자연어로 질문",
   "모델은 내 컴퓨터에서 실행",
   "무료 DuckDB 앱, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac, Windows",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "0.4.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `dux-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `dux-review-hero-${lang}.png`)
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
