#!/usr/bin/env node
// Hero generator for smartsub-review (all 9 locales): title + 3 highlights + facts from apps/smartsub.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "SmartSub Review: Subtitles and Dubbing",
  [
   "Local Whisper transcription",
   "Translation, AI dubbing, burn-in",
   "Free, MIT licence"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "SmartSub im Test: Untertitel und Vertonung",
  [
   "Lokale Whisper-Transkription",
   "Übersetzung, Vertonung, Einbrennen",
   "Kostenlos, MIT-Lizenz"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "SmartSub: subtítulos y doblaje",
  [
   "Transcripción local con Whisper",
   "Traducción, doblaje, incrustación",
   "Gratis, licencia MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win · Mac · Linux",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "SmartSub : sous-titres et doublage",
  [
   "Transcription locale Whisper",
   "Traduction, doublage, incrustation",
   "Gratuit, licence MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win · Mac · Linux",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "SmartSubレビュー：字幕と吹き替え",
  [
   "Whisperでローカル転写",
   "翻訳・吹き替え・焼き込み",
   "無料、MITライセンス"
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
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "SmartSub 评测：字幕与配音",
  [
   "本地 Whisper 转写",
   "翻译、配音、字幕烧录",
   "免费，MIT 许可"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win · Mac · Linux",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "SmartSub: legendas e dublagem",
  [
   "Transcrição local com Whisper",
   "Tradução, dublagem, gravação",
   "Grátis, licença MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win · Mac · Linux",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة SmartSub: ترجمات ودبلجة",
  [
   "نسخ صوتي محلي بـ Whisper",
   "ترجمة ودبلجة ودمج الترجمات",
   "مجاني برخصة MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Win · Mac · Linux",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "SmartSub 리뷰: 자막과 더빙",
  [
   "Whisper 로컬 음성 인식",
   "번역, 더빙, 자막 입히기",
   "무료, MIT 라이선스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win · Mac · Linux",
   "무료",
   "MIT"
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
        { label: labels[3], value: '3.13.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `smartsub-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `smartsub-review-hero-${lang}.png`)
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
