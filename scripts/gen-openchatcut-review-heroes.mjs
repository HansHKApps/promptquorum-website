#!/usr/bin/env node
// Hero generator for openchatcut-review (all 9 locales): title + 3 highlights + facts from apps/openchatcut.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "OpenChatCut Review: AI Video Editor",
  [
   "Agent edits a real timeline",
   "Free AGPL edition",
   "Local AI only in Pro"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "OpenChatCut im Test: Videoeditor mit KI",
  [
   "Agent schneidet echte Timeline",
   "Kostenlose AGPL-Edition",
   "Lokale KI nur in Pro"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "OpenChatCut: editor de vídeo con IA",
  [
   "Agente sobre línea de tiempo",
   "Edición AGPL gratuita",
   "IA local solo en Pro"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win · Mac · Linux",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "OpenChatCut : éditeur vidéo IA",
  [
   "Un agent sur la timeline",
   "Édition AGPL gratuite",
   "IA locale seulement en Pro"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "OpenChatCutレビュー：AI動画編集",
  [
   "エージェントが編集",
   "無料のAGPL版",
   "ローカルAIはPro版のみ"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Win・Mac・Linux",
   "フリーミアム",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "OpenChatCut 评测：AI 视频编辑器",
  [
   "智能体编辑时间线",
   "免费 AGPL 开源版",
   "本地 AI 仅限 Pro"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win · Mac · Linux",
   "免费增值",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "OpenChatCut: editor de vídeo com IA",
  [
   "Agente na linha do tempo",
   "Edição AGPL gratuita",
   "IA local só no Pro"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win · Mac · Linux",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة OpenChatCut: محرر فيديو ذكي",
  [
   "وكيل يحرر الخط الزمني",
   "نسخة AGPL مجانية",
   "الذكاء المحلي في Pro فقط"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Win · Mac · Linux",
   "فريميوم",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "OpenChatCut 리뷰: AI 영상 편집기",
  [
   "에이전트가 타임라인 편집",
   "무료 AGPL 에디션",
   "로컬 AI는 Pro 전용"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win · Mac · Linux",
   "프리미엄",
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
        { label: labels[3], value: '0.2.18', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `openchatcut-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `openchatcut-review-hero-${lang}.png`)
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
