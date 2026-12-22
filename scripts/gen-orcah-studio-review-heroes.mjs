#!/usr/bin/env node
// Hero generator for orcah-studio-review (all 9 locales): title + 3 highlights + facts from apps/orcah-studio.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Orcah Studio Review: Local Video Search",
  [
   "Search scenes by speech and faces",
   "Mac app or Docker edition",
   "Docker free, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker free",
   "AGPL-3.0",
   "Mac $199"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Orcah Studio Test: lokale Videosuche",
  [
   "Szenen nach Sprache und Gesichtern",
   "Mac-App oder Docker-Edition",
   "Docker gratis, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker gratis",
   "AGPL-3.0",
   "Mac 199 $"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Orcah Studio: búsqueda de vídeo",
  [
   "Escenas por voz y caras",
   "App para Mac o edición Docker",
   "Docker gratis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker gratis",
   "AGPL-3.0",
   "Mac 199 $"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’Orcah Studio : recherche vidéo",
  [
   "Scènes par parole et visages",
   "App Mac ou édition Docker",
   "Docker gratuit, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker gratuit",
   "AGPL-3.0",
   "Mac 199 $"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Orcah Studio: busca de vídeo",
  [
   "Cenas por fala e rostos",
   "App para Mac ou edição Docker",
   "Docker grátis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker grátis",
   "AGPL-3.0",
   "Mac US$ 199"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Orcah Studioレビュー",
  [
   "話した言葉と顔でシーン検索",
   "MacアプリまたはDocker版",
   "Docker版は無料"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker無料",
   "AGPL-3.0",
   "Mac $199"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Orcah Studio 评测：本地视频搜索",
  [
   "按说话内容和人脸搜场景",
   "Mac 应用或 Docker 版",
   "Docker 版免费"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker 免费",
   "AGPL-3.0",
   "Mac $199"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Orcah Studio: بحث محلي في الفيديو",
  [
   "بحث عن المشاهد بالكلام والوجوه",
   "تطبيق ماك أو نسخة Docker",
   "Docker مجاني، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker مجاني",
   "AGPL-3.0",
   "ماك بـ 199 دولارًا"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Orcah Studio 리뷰: 로컬 영상 검색",
  [
   "말과 얼굴로 장면 검색",
   "Mac 앱 또는 Docker 판",
   "Docker 판 무료"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker 무료",
   "AGPL-3.0",
   "Mac $199"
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
        { label: labels[3], value: '0.40.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `orcah-studio-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `orcah-studio-review-hero-${lang}.png`)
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
