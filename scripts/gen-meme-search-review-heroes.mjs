#!/usr/bin/env node
// Hero generator for meme-search-review (all 9 locales): title + 3 highlights + facts from apps/meme-search.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Meme Search Review: Private Image Search",
  [
   "Describes memes with local AI",
   "Keyword and vector search",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker Compose · Linux",
   "Free, open source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Meme Search Test: Bildsuche selbst hosten",
  [
   "Lokale KI beschreibt Ihre Memes",
   "Stichwort- und Vektorsuche",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker Compose · Linux",
   "Kostenlos, Open Source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Meme Search: búsqueda de imágenes propia",
  [
   "IA local describe tus memes",
   "Búsqueda por palabras y vectores",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker Compose · Linux",
   "Gratis, código abierto",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Meme Search : recherche d’images maison",
  [
   "IA locale décrit vos mèmes",
   "Recherche par mots et vecteurs",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker Compose · Linux",
   "Gratuit, open source",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Meme Searchレビュー：画像検索",
  [
   "ローカルAIがミームを説明",
   "キーワード・ベクトル検索",
   "オープンソース（Apache-2.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker Compose · Linux",
   "無料・オープンソース",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Meme Search 评测：自托管图片搜索",
  [
   "本地 AI 描述你的表情包",
   "关键词与向量搜索",
   "开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker Compose · Linux",
   "免费，开源",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Meme Search: busca de imagens própria",
  [
   "IA local descreve seus memes",
   "Busca por palavras e vetores",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker Compose · Linux",
   "Grátis, código aberto",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Meme Search: بحث صور خاص بك",
  [
   "ذكاء محلي يصف ميماتك",
   "بحث بالكلمات والمتجهات",
   "مفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker Compose · Linux",
   "مجاني، مفتوح المصدر",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Meme Search 리뷰: 내 서버의 이미지 검색",
  [
   "로컬 AI가 밈을 설명",
   "키워드·벡터 검색",
   "오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker Compose · Linux",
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
        { label: labels[3], value: '2.3.2', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `meme-search-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `meme-search-review-hero-${lang}.png`)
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
