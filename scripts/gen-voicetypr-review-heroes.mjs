#!/usr/bin/env node
// Hero generator for voicetypr-review (all 9 locales): title + 3 highlights + facts from apps/voicetypr.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "VoiceTypr Review: Offline Dictation, Pay Once",
  [
   "Mac and Windows",
   "Local Whisper and Parakeet",
   "AGPL-3.0, from $39"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows",
   "$39 once",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "VoiceTypr Test: Offline-Diktat, einmal zahlen",
  [
   "Mac und Windows",
   "Lokales Whisper und Parakeet",
   "AGPL-3.0, ab 39 $"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows",
   "39 $ einmalig",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de VoiceTypr: dictado offline, pago único",
  [
   "Mac y Windows",
   "Whisper y Parakeet locales",
   "AGPL-3.0, desde 39 $"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Windows",
   "39 $ únicos",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de VoiceTypr : dictée hors ligne, prix unique",
  [
   "Mac et Windows",
   "Whisper et Parakeet locaux",
   "AGPL-3.0, dès 39 $"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Windows",
   "39 $ unique",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do VoiceTypr: ditado offline, preço único",
  [
   "Mac e Windows",
   "Whisper e Parakeet locais",
   "AGPL-3.0, de US$ 39"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Windows",
   "US$ 39 único",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "VoiceTyprレビュー：オフライン音声入力、買い切り",
  [
   "MacとWindows対応",
   "ローカルのWhisperとParakeet",
   "AGPL-3.0、39ドルから"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac、Windows",
   "39ドル買い切り",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "VoiceTypr 评测：离线听写，一次买断",
  [
   "支持 Mac 和 Windows",
   "本地 Whisper 与 Parakeet",
   "AGPL-3.0，39 美元起"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows",
   "39 美元买断",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة VoiceTypr: إملاء دون اتصال بدفعة واحدة",
  [
   "ماك وويندوز",
   "Whisper وParakeet محليان",
   "AGPL-3.0، من 39 دولارًا"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ماك، ويندوز",
   "39 دولارًا مرة واحدة",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "VoiceTypr 리뷰: 오프라인 받아쓰기, 1회 결제",
  [
   "Mac·Windows 지원",
   "로컬 Whisper·Parakeet",
   "AGPL-3.0, 39달러부터"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac, Windows",
   "39달러 1회",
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
        { label: labels[3], value: '2.1.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `voicetypr-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `voicetypr-review-hero-${lang}.png`)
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
