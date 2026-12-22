#!/usr/bin/env node
// Hero generator for localsr-review (all 9 locales): title + 3 highlights + facts from apps/localsr.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "LocalSR Review:|Offline AI Upscaler",
  [
   "Models run on your computer",
   "Photos and video, up to 4x",
   "Mac, Windows, Linux, phone"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "Free"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "LocalSR im Test:|Offline-KI-Upscaler",
  [
   "Modelle laufen auf Ihrem Computer",
   "Foto und Video bis 4x",
   "Mac, Windows, Linux, Handy"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "Kostenlos"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de LocalSR:|Escalador de foto y vídeo offline",
  [
   "Modelos en tu ordenador",
   "Foto y vídeo hasta 4x",
   "Mac, Windows, Linux y móvil"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "Gratis"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de LocalSR :|Upscaler IA hors ligne",
  [
   "Modèles sur votre ordinateur",
   "Photo et vidéo jusqu’à 4x",
   "Mac, Windows, Linux, mobile"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "Gratuit"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "LocalSRレビュー：|オフラインAI写真・動画拡大",
  [
   "モデルはパソコン内で動作",
   "写真と動画を最大4倍",
   "PCとスマホに対応"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "無料"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "LocalSR 评测：|离线 AI 照片与视频放大",
  [
   "模型在您的电脑上运行",
   "照片和视频最高 4 倍",
   "支持电脑和手机"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "免费"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do LocalSR:|Ampliador de foto e vídeo offline",
  [
   "Modelos no seu computador",
   "Foto e vídeo até 4x",
   "Mac, Windows, Linux e celular"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "Grátis"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة LocalSR:|مكبّر صور وفيديو",
  [
   "النماذج تعمل على حاسوبك",
   "صور وفيديو حتى 4 أضعاف",
   "حاسوب وهاتف"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "مجاني"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "LocalSR 리뷰:|오프라인 AI 사진·동영상 업스케일러",
  [
   "모델이 내 컴퓨터에서 실행",
   "사진·동영상 최대 4배",
   "PC와 휴대폰 지원"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "v0.7.4-beta",
   "AGPL-3.0",
   "무료"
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
        { label: labels[3], value: "0.7.4-beta", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `localsr-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `localsr-review-hero-${lang}.png`)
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
