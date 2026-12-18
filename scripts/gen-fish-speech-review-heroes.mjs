#!/usr/bin/env node
// Hero generator for fish-speech-review (all 9 locales): title + 3 highlights + facts from apps/fish-speech.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Fish Speech Review: Local Voice Cloning",
  [
   "Runs on your own GPU",
   "Clones voices from short audio",
   "Check the licence first"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Linux",
   "Free*",
   "Restricted"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Fish Speech Test: Lokales Voice Cloning",
  [
   "Läuft auf eigener GPU",
   "Klont aus kurzem Audio",
   "Erst die Lizenz prüfen"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Linux",
   "Kostenlos*",
   "Beschränkt"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "Fish Speech: clonación de voz en local",
  [
   "Funciona en tu GPU",
   "Clona con audio corto",
   "Revisa la licencia"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Linux",
   "Gratis*",
   "Limitada"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Fish Speech : clonage vocal en local",
  [
   "Tourne sur votre GPU",
   "Clone depuis un court audio",
   "Vérifiez la licence"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Linux",
   "Gratuit*",
   "Limitée"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "Fish Speechレビュー：ローカル音声クローン",
  [
   "自分のGPUで実行",
   "短い音声からクローン",
   "まずライセンス確認"
  ],
  [
   "プラットフォーム",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Linux",
   "無料*",
   "制限あり"
  ],
  "PromptQuorumガイド"
 ],
 "zh": [
  "Fish Speech评测：本地语音克隆",
  [
   "在自己的GPU上运行",
   "短音频即可克隆",
   "先看许可证"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Linux",
   "免费*",
   "有限制"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "Fish Speech: clonagem de voz local",
  [
   "Roda na sua GPU",
   "Clona com áudio curto",
   "Confira a licença"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Linux",
   "Grátis*",
   "Restrita"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة Fish Speech: استنساخ الصوت محليًا",
  [
   "يعمل على معالجك الرسومي",
   "يستنسخ من تسجيل قصير",
   "راجع الترخيص أولًا"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Linux",
   "مجاني*",
   "مقيّد"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "Fish Speech 리뷰: 로컬 음성 복제",
  [
   "내 GPU에서 실행",
   "짧은 음성으로 복제",
   "라이선스 먼저 확인"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Linux",
   "무료*",
   "제한"
  ],
  "PromptQuorum 가이드"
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
        { label: labels[3], value: 'v3.0.0-beta', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `fish-speech-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `fish-speech-review-hero-${lang}.png`)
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
