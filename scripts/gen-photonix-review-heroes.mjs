#!/usr/bin/env node
// Hero generator for photonix-review (all 9 locales): title + 3 highlights + facts from apps/photonix.ts.
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Photonix Review: Private Photo Library",
  [
   "Face and object tags on your server",
   "CLIP search, one Docker Compose file",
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
  "Photonix: Fotos selbst hosten",
  [
   "Gesichter und Objekte lokal erkannt",
   "CLIP-Suche, eine Compose-Datei",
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
  "Photonix: tus fotos en tu servidor",
  [
   "Caras y objetos con IA local",
   "Búsqueda CLIP, un archivo Compose",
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
  "Photonix : vos photos, votre serveur",
  [
   "Visages et objets en IA locale",
   "Recherche CLIP, un fichier Compose",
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
  "Photonix：写真管理ツール",
  [
   "顔・物体をローカルで認識",
   "CLIP検索に対応",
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
  "Photonix 评测：自托管相册",
  [
   "人脸与物体本地识别",
   "支持 CLIP 搜索",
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
  "Photonix: suas fotos no seu servidor",
  [
   "Rostos e objetos com IA local",
   "Busca CLIP, um arquivo Compose",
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
  "مراجعة Photonix لمكتبة صور خاصة",
  [
   "وجوه وأجسام بذكاء محلي",
   "بحث CLIP بملف Compose واحد",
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
  "Photonix 리뷰: 내 서버의 사진 관리",
  [
   "얼굴·사물을 로컬에서 인식",
   "CLIP 검색 지원",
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
        { label: labels[3], value: 'v0.24.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `photonix-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `photonix-review-hero-${lang}.png`)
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
