#!/usr/bin/env node
// Hero generator for voiceink-review (all 9 locales): title + 3 highlights + facts from apps/voiceink.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "VoiceInk Review: Mac Dictation",
  [
   "Dictates in any Mac app",
   "Local Whisper and Parakeet models",
   "Source is GPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS 15+",
   "$25 once",
   "7-day trial"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "VoiceInk Test: Mac-Diktat",
  [
   "Diktiert in jede Mac-App",
   "Lokale Whisper- und Parakeet-Modelle",
   "Quellcode unter GPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS 15+",
   "25 $ einmalig",
   "7 Tage Test"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de VoiceInk: dictado en Mac",
  [
   "Dicta en cualquier app de Mac",
   "Modelos locales Whisper y Parakeet",
   "Código bajo GPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS 15+",
   "25 $ único",
   "7 días de prueba"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de VoiceInk : dictée Mac",
  [
   "Dicte dans toute appli Mac",
   "Modèles locaux Whisper et Parakeet",
   "Code sous GPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS 15+",
   "25 $ une fois",
   "7 jours d’essai"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do VoiceInk: ditado no Mac",
  [
   "Dita em qualquer app do Mac",
   "Modelos locais Whisper e Parakeet",
   "Código sob GPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS 15+",
   "US$ 25 único",
   "7 dias de teste"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "VoiceInkレビュー：Mac音声入力",
  [
   "どのMacアプリにも入力",
   "Whisper・Parakeetをローカル実行",
   "ソースはGPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS 15以降",
   "25ドル買い切り",
   "7日間体験"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "VoiceInk 评测：Mac 听写",
  [
   "可在任意 Mac 应用听写",
   "本地 Whisper、Parakeet 模型",
   "源码采用 GPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS 15+",
   "25 美元买断",
   "7 天试用"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة VoiceInk: إملاء ماك",
  [
   "يُملي في أي تطبيق ماك",
   "نماذج Whisper وParakeet محلية",
   "الشيفرة بترخيص GPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS 15+",
   "25 دولارًا مرة واحدة",
   "تجربة 7 أيام"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "VoiceInk 리뷰: Mac 받아쓰기",
  [
   "모든 Mac 앱에 받아쓰기",
   "로컬 Whisper·Parakeet 모델",
   "소스는 GPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS 15 이상",
   "25달러 1회",
   "7일 체험"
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
        { label: labels[3], value: '2.30', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `voiceink-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `voiceink-review-hero-${lang}.png`)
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
