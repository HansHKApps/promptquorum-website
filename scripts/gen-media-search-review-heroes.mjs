#!/usr/bin/env node
// Hero generator for media-search-review (all 9 locales): title + 3 highlights + facts from apps/media-search.ts.
// Needs the dev server: npx next dev --webpack --port 3484  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3484'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Media Search Review:|Offline AI File Search",
  [
   "Free Apache-2.0 Android app",
   "Searches photos, video, audio",
   "Offline after model download"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Android",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Media Search im Test:|Offline-KI-Suche",
  [
   "Kostenlos, Apache-2.0, Android",
   "Fotos, Videos, Audio, Dokumente",
   "Offline nach Modell-Download"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Android",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Media Search:|Búsqueda de IA sin conexión",
  [
   "Gratis, Apache-2.0, Android",
   "Fotos, vídeos, audio, documentos",
   "Sin conexión tras el modelo"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Android",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Media Search :|Recherche IA hors ligne",
  [
   "Gratuit, Apache-2.0, Android",
   "Photos, vidéos, audio, documents",
   "Hors ligne après le modèle"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Android",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Media Searchレビュー：|オフラインAI検索",
  [
   "無料・Apache-2.0",
   "写真・動画・音声・文書",
   "モデル取得後はオフライン"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Android",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Media Search 评测：|离线 AI 文件搜索",
  [
   "免费，Apache-2.0",
   "照片、视频、音频、文档",
   "下载模型后离线"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Android",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Media Search:|Busca de IA offline",
  [
   "Grátis, Apache-2.0, Android",
   "Fotos, vídeos, áudio, documentos",
   "Offline após baixar o modelo"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Android",
   "Grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Media Search:|بحث ذكي",
  [
   "مجاني برخصة Apache-2.0",
   "صور وفيديو وصوت ومستندات",
   "دون اتصال بعد تنزيل النموذج"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Android",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Media Search 리뷰:|오프라인 AI 검색",
  [
   "무료 Apache-2.0 앱",
   "사진, 영상, 오디오, 문서",
   "모델 다운로드 후 오프라인"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Android",
   "무료",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "0.1.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `media-search-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `media-search-review-hero-${lang}.png`)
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
