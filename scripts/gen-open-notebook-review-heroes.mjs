#!/usr/bin/env node
// Hero generator for open-notebook-review (all 9 locales): title + 3 highlights + facts from apps/open-notebook.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Open Notebook Review: Local Research Notebook",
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
   "Docker · macOS · Linux · Windows",
   "Free to self-host",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Open Notebook Test: Lokales Recherche-Notizbuch",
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
   "Docker · macOS · Linux · Windows",
   "Selbsthosting gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Open Notebook: cuaderno de investigación local",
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
   "Docker · macOS · Linux · Windows",
   "Autoalojado gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Open Notebook : carnet de recherche local",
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
   "Docker · macOS · Linux · Windows",
   "Auto-hébergé gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Open Notebook：ローカルリサーチノート",
  [
   "出典付きの回答",
   "ローカル・クラウド対応",
   "オープンソース（MIT）"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "自己ホスト無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Open Notebook：本地研究笔记本",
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
   "Docker · macOS · Linux · Windows",
   "自托管免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Open Notebook: caderno de pesquisa local",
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
   "Docker · macOS · Linux · Windows",
   "Auto-hospedado grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "Open Notebook: دفتر بحث محلي",
  [
   "إجابات مع مراجع",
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
   "Docker · macOS · Linux · Windows",
   "الاستضافة الذاتية مجانية",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Open Notebook: 로컬 리서치 노트북",
  [
   "출처가 달린 답변",
   "로컬·클라우드 지원",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · macOS · Linux · Windows",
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
        { label: labels[3], value: '1.16.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `open-notebook-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `open-notebook-review-hero-${lang}.png`)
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
