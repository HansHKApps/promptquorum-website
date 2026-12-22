#!/usr/bin/env node
// Hero generator for snapotter-review (all 9 locales): title + 3 highlights + facts from apps/snapotter.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "SnapOtter Review: Private File Toolkit",
  [
   "200+ file tools, one Docker command",
   "Local AI: OCR, cutouts, transcripts",
   "Open source, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "Free, open source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "SnapOtter Test: Dateitools selbst hosten",
  [
   "200+ Tools, ein Docker-Befehl",
   "Lokale KI: OCR, Freisteller, Text",
   "Open Source, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "Kostenlos, Open Source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "SnapOtter: herramientas de archivos propias",
  [
   "Más de 200 herramientas, un comando",
   "IA local: OCR, recortes, texto",
   "Código abierto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "Gratis, código abierto",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "SnapOtter : outils de fichiers maison",
  [
   "200+ outils, une commande Docker",
   "IA locale : OCR, détourage, texte",
   "Open source, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "Gratuit, open source",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "SnapOtter：自分で動かすファイルツール",
  [
   "200以上のツールを搭載",
   "OCR・背景除去・文字起こし",
   "オープンソース（AGPL-3.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "無料・オープンソース",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "SnapOtter 评测：自托管文件工具",
  [
   "200+ 工具，一条命令安装",
   "本地 AI：OCR、抠图、转写",
   "开源，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "免费，开源",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "SnapOtter: ferramentas de arquivos próprias",
  [
   "Mais de 200 ferramentas, um comando",
   "IA local: OCR, recortes, texto",
   "Código aberto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "Grátis, código aberto",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة SnapOtter: أدوات ملفات بخادمك",
  [
   "أكثر من 200 أداة بأمر Docker واحد",
   "ذكاء محلي لـ OCR وإزالة الخلفية",
   "مفتوح المصدر، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Linux · macOS · Windows",
   "مجاني، مفتوح المصدر",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "SnapOtter 리뷰: 직접 호스팅하는 파일 도구",
  [
   "도구 200여 개 탑재",
   "OCR·배경 제거·받아쓰기",
   "오픈소스, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Linux · macOS · Windows",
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
        { label: labels[3], value: '2.4.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `snapotter-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `snapotter-review-hero-${lang}.png`)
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
