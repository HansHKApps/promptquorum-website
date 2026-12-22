#!/usr/bin/env node
// Hero generator for chainner-review (all 9 locales): title + 3 highlights + facts from apps/chainner.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "chaiNNer Review:|Node-Based Image Editor",
  [
   "AI upscaling on your own GPU",
   "Windows, macOS, Linux",
   "Free, GPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Free",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "chaiNNer im Test:|knotenbasierter Bildeditor",
  [
   "KI-Upscaling auf Ihrer GPU",
   "Windows, macOS, Linux",
   "Gratis, GPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Gratis",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de chaiNNer:|editor de imágenes por nodos",
  [
   "Escalado con IA en tu GPU",
   "Windows, macOS, Linux",
   "Gratis, GPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win, macOS, Linux",
   "Gratis",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de chaiNNer :|éditeur d’images à nœuds",
  [
   "Upscaling IA sur votre GPU",
   "Windows, macOS, Linux",
   "Gratuit, GPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Gratuit",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "chaiNNerレビュー：|ノード式画像エディター",
  [
   "自分のGPUでAI拡大",
   "Win・Mac・Linux対応",
   "無料、GPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Win・Mac・Linux",
   "無料",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "chaiNNer 评测：|节点式图像编辑器",
  [
   "在自己的 GPU 上 AI 放大",
   "支持三大桌面系统",
   "免费，GPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win、macOS、Linux",
   "免费",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do chaiNNer:|editor de imagens por nós",
  [
   "Ampliação com IA na sua GPU",
   "Windows, macOS, Linux",
   "Grátis, GPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win, macOS, Linux",
   "Grátis",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة chaiNNer:|محرّر صور بالعُقد",
  [
   "تكبير بالذكاء الاصطناعي على GPU",
   "ويندوز وماك ولينكس",
   "مجاني، GPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ويندوز وماك ولينكس",
   "مجاني",
   "GPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "chaiNNer 리뷰:|노드 기반 이미지 편집기",
  [
   "내 GPU에서 AI 업스케일",
   "Win·Mac·Linux 지원",
   "무료, GPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win·Mac·Linux",
   "무료",
   "GPL-3.0"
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
        { label: labels[3], value: "0.26.1", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `chainner-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `chainner-review-hero-${lang}.png`)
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
