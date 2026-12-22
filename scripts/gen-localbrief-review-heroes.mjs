#!/usr/bin/env node
// Hero generator for localbrief-review (all 9 locales): title + 3 highlights + facts from apps/localbrief.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "LocalBrief Review:|Offline AI Meeting Notes",
  [
   "Records, transcribes, summarises",
   "Models run on your device",
   "iPhone, iPad and Mac"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "LocalBrief im Test:|Offline-KI-Meeting-Notizen",
  [
   "Aufnahme, Transkript, Zusammenfassung",
   "Modelle laufen auf dem Gerät",
   "iPhone, iPad und Mac"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "Closed Source"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de LocalBrief:|Notas de reuniones offline",
  [
   "Graba, transcribe y resume",
   "Modelos en tu dispositivo",
   "iPhone, iPad y Mac"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de LocalBrief :|Notes de réunion hors ligne",
  [
   "Enregistre, transcrit, résume",
   "Modèles sur votre appareil",
   "iPhone, iPad et Mac"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "LocalBriefレビュー：|オフラインAI会議ノート",
  [
   "録音、文字起こし、要約",
   "モデルは端末内で動作",
   "iPhoneとMac対応"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "iOS 17以降",
   "macOS 14.2以降",
   "クローズドソース"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "LocalBrief 评测：|离线 AI 会议笔记",
  [
   "录音、转写、生成摘要",
   "模型在设备上运行",
   "支持 iPhone 和 Mac"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do LocalBrief:|Notas de reunião offline",
  [
   "Grava, transcreve e resume",
   "Modelos no seu dispositivo",
   "iPhone, iPad e Mac"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة LocalBrief:|مسجّل اجتماعات",
  [
   "يسجّل وينسخ ويلخّص",
   "النماذج تعمل على جهازك",
   "متاح على iPhone و Mac"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "LocalBrief 리뷰:|오프라인 AI 회의 노트",
  [
   "녹음, 전사, 요약",
   "모델이 기기에서 실행",
   "iPhone·Mac 지원"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "iOS 17+",
   "macOS 14.2+",
   "비공개 소스"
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
        { label: labels[3], value: "1.4.0", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `localbrief-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `localbrief-review-hero-${lang}.png`)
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
