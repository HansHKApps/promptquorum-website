#!/usr/bin/env node
// Hero generator for notely-voice-review (all 9 locales): title + 3 highlights + facts from apps/notely-voice.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Notely Voice Review: Voice Notes on Phones",
  [
   "Transcribes on your phone",
   "Live translator via cloud",
   "Open-source Android build"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "iPhone · Android",
   "Free tier",
   "GPL-3.0 / proprietary"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Notely Voice Test: Sprachnotizen am Handy",
  [
   "Transkription auf dem Handy",
   "Live-Übersetzer per Cloud",
   "Open-Source-Build für Android"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "iPhone · Android",
   "Gratisstufe",
   "GPL-3.0 / proprietär"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Notely Voice: notas de voz en el móvil",
  [
   "Transcribe en tu móvil",
   "Traductor en vivo en la nube",
   "Build Android de código abierto"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "iPhone · Android",
   "Nivel gratuito",
   "GPL-3.0 / propietaria"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Notely Voice : notes vocales au téléphone",
  [
   "Transcrit sur le téléphone",
   "Traducteur en direct via cloud",
   "Build Android open source"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "iPhone · Android",
   "Offre gratuite",
   "GPL-3.0 / propriétaire"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Notely Voiceレビュー：スマホの音声メモ",
  [
   "端末内で文字起こし",
   "ライブ翻訳はクラウド",
   "Android版はOSS"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "iPhone・Android",
   "無料プランあり",
   "GPL-3.0／独自"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Notely Voice 评测：手机语音笔记",
  [
   "在手机上转写",
   "实时翻译走云端",
   "Android 开源版本"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "iPhone · Android",
   "有免费档",
   "GPL-3.0 / 专有"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Notely Voice: notas de voz no celular",
  [
   "Transcreve no celular",
   "Tradutor ao vivo na nuvem",
   "Build Android de código aberto"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "iPhone · Android",
   "Nível gratuito",
   "GPL-3.0 / proprietária"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Notely Voice: ملاحظات صوتية",
  [
   "تفريغ على هاتفك",
   "مترجم فوري عبر السحابة",
   "نسخة Android مفتوحة المصدر"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "iPhone · Android",
   "فئة مجانية",
   "GPL-3.0 / مغلقة"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Notely Voice 리뷰: 휴대폰 음성 노트",
  [
   "휴대폰에서 받아쓰기",
   "클라우드 실시간 번역",
   "Android 오픈소스 빌드"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "iPhone · Android",
   "무료 등급",
   "GPL-3.0 / 독점"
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
        { label: labels[3], value: '2.0.8', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `notely-voice-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `notely-voice-review-hero-${lang}.png`)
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
