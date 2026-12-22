#!/usr/bin/env node
// Hero generator for lingarr-review (all 9 locales): title + 3 highlights + facts from apps/lingarr.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Lingarr Review: Subtitle Translation",
  [
   "Translate subtitles on your server",
   "Local Ollama or cloud services",
   "Open source, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "Free, open source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Lingarr: Untertitel selbst übersetzen",
  [
   "Übersetzung auf dem eigenen Server",
   "Lokales Ollama oder Cloud-Dienste",
   "Open Source, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "Kostenlos, Open Source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Lingarr: traduce subtítulos en tu servidor",
  [
   "Traducción en tu propio servidor",
   "Ollama local o servicios en la nube",
   "Código abierto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "Gratis, código abierto",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Lingarr : sous-titres sur votre serveur",
  [
   "Traduction sur votre propre serveur",
   "Ollama local ou services cloud",
   "Open source, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "Gratuit, open source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Lingarr：字幕翻訳ツール",
  [
   "自分のサーバーで字幕を翻訳",
   "ローカルOllamaもクラウドも可",
   "オープンソース・AGPL"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "無料・オープンソース",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Lingarr 评测：字幕翻译",
  [
   "在自己的服务器上翻译字幕",
   "本地 Ollama 或云服务均可",
   "开源，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Linux · 树莓派",
   "免费，开源",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Lingarr: traduza legendas no seu servidor",
  [
   "Tradução no seu próprio servidor",
   "Ollama local ou serviços na nuvem",
   "Código aberto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "Grátis, código aberto",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Lingarr لترجمة الترجمات النصية",
  [
   "ترجمة على خادمك الخاص",
   "Ollama محلي أو خدمات سحابية",
   "مفتوح المصدر، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "مجاني، مفتوح المصدر",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Lingarr 리뷰: 자막 번역 도구",
  [
   "내 서버에서 자막 번역",
   "로컬 Ollama·클라우드 모두 지원",
   "오픈소스, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Linux · Raspberry Pi",
   "무료, 오픈소스",
   "AGPL-3.0"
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
        { label: labels[3], value: '1.5.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `lingarr-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `lingarr-review-hero-${lang}.png`)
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
