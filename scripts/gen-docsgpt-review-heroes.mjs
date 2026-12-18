#!/usr/bin/env node
// Hero generator for docsgpt-review (all 9 locales): title + 3 highlights + facts from apps/docsgpt.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "DocsGPT Review: Private Document AI",
  [
   "Answers with citations",
   "Local or cloud models",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Linux · Windows",
   "Free to self-host",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "DocsGPT Test: Private Dokumenten-KI",
  [
   "Antworten mit Quellen",
   "Lokale oder Cloud-Modelle",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Linux · Windows",
   "Selbsthosting gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "DocsGPT: IA privada para documentos",
  [
   "Respuestas con citas",
   "Modelos locales o nube",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Linux · Windows",
   "Autoalojado gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "DocsGPT : IA privée pour documents",
  [
   "Réponses avec citations",
   "Modèles locaux ou cloud",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Linux · Windows",
   "Auto-hébergement gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "DocsGPTレビュー：手元の文書AI",
  [
   "出典付きの回答",
   "ローカル・クラウド対応",
   "オープンソース（MIT）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS · Linux · Windows",
   "自己ホスト無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "DocsGPT 评测：私有文档 AI",
  [
   "带引用的回答",
   "本地或云端模型",
   "开源，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Linux · Windows",
   "自托管免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "DocsGPT: IA privada para documentos",
  [
   "Respostas com citações",
   "Modelos locais ou nuvem",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Linux · Windows",
   "Auto-hospedagem grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة DocsGPT: ذكاء خاص للمستندات",
  [
   "إجابات مع المصادر",
   "نماذج محلية أو سحابية",
   "مفتوح المصدر، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Linux · Windows",
   "استضافة ذاتية مجانية",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "DocsGPT 리뷰: 비공개 문서 AI",
  [
   "출처가 있는 답변",
   "로컬·클라우드 모델",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Linux · Windows",
   "자체 호스팅 무료",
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
        { label: labels[3], value: '1.3.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `docsgpt-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `docsgpt-review-hero-${lang}.png`)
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
