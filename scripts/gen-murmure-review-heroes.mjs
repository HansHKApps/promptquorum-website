#!/usr/bin/env node
// Hero generator for murmure-review (all 9 locales): title + 3 highlights + facts from apps/murmure.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Murmure Review: Free Offline Dictation",
  [
   "Windows, Mac and Linux",
   "Runs on the CPU, no GPU",
   "Free, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "25 languages",
   "Free",
   "No telemetry"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Murmure Test: Kostenloses Offline-Diktat",
  [
   "Windows, Mac und Linux",
   "Läuft auf der CPU, keine GPU",
   "Kostenlos, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "25 Sprachen",
   "Kostenlos",
   "Keine Telemetrie"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Murmure: dictado gratis sin conexión",
  [
   "Windows, Mac y Linux",
   "Funciona en la CPU, sin GPU",
   "Gratis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "25 idiomas",
   "Gratis",
   "Sin telemetría"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Murmure : dictée gratuite hors ligne",
  [
   "Windows, Mac et Linux",
   "Tourne sur le processeur",
   "Gratuit, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "25 langues",
   "Gratuit",
   "Sans télémétrie"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Murmure: ditado grátis offline",
  [
   "Windows, Mac e Linux",
   "Roda na CPU, sem GPU",
   "Grátis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "25 idiomas",
   "Grátis",
   "Sem telemetria"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Murmureレビュー：無料オフライン音声入力",
  [
   "Windows・Mac・Linux対応",
   "CPUで動作、GPU不要",
   "無料、AGPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "25言語",
   "無料",
   "テレメトリーなし"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Murmure 评测：免费离线听写",
  [
   "支持 Windows、Mac、Linux",
   "在 CPU 上运行，无需 GPU",
   "免费，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "25 种语言",
   "免费",
   "无遥测"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Murmure: إملاء مجاني دون اتصال",
  [
   "ويندوز وماك ولينكس",
   "يعمل على المعالج دون GPU",
   "مجاني، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "25 لغة",
   "مجاني",
   "دون قياس عن بعد"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Murmure 리뷰: 무료 오프라인 받아쓰기",
  [
   "Windows·Mac·Linux 지원",
   "CPU에서 실행, GPU 불필요",
   "무료, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "25개 언어",
   "무료",
   "원격 측정 없음"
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
    const webpPath = path.join(IMAGES_DIR, `murmure-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `murmure-review-hero-${lang}.png`)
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
