#!/usr/bin/env node
// Hero generator for frigate-review (all 9 locales): title + 3 highlights + facts from apps/frigate.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Frigate Review: Local AI for Cameras",
  [
   "Object detection at home",
   "Optional local LLM",
   "Free and open source"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker",
   "Free"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Frigate Test: Lokale KI für Kameras",
  [
   "Erkennung zu Hause",
   "Optional mit lokalem LLM",
   "Kostenlos und Open Source"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker",
   "Kostenlos"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "Frigate: IA local para tus cámaras",
  [
   "Detección en casa",
   "LLM local opcional",
   "Gratis y de código abierto"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker",
   "Gratis"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Frigate : l’IA locale pour vos caméras",
  [
   "Détection à la maison",
   "LLM local en option",
   "Gratuit et open source"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker",
   "Gratuit"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "Frigateレビュー：カメラのローカルAI",
  [
   "自宅で物体検知",
   "ローカルLLMは任意",
   "無料のオープンソース"
  ],
  [
   "プラットフォーム",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker",
   "無料"
  ],
  "PromptQuorumガイド"
 ],
 "zh": [
  "Frigate评测：摄像头本地AI",
  [
   "在家完成目标检测",
   "可选本地大模型",
   "免费开源"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker",
   "免费"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "Frigate: IA local para suas câmeras",
  [
   "Detecção em casa",
   "LLM local opcional",
   "Grátis e de código aberto"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker",
   "Grátis"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة Frigate: ذكاء محلي للكاميرات",
  [
   "كشف الأجسام في المنزل",
   "نموذج محلي اختياري",
   "مجاني ومفتوح المصدر"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Docker",
   "مجاني"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "Frigate 리뷰: 카메라용 로컬 AI",
  [
   "집에서 객체 감지",
   "선택형 로컬 LLM",
   "무료 오픈소스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker",
   "무료"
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
        { label: labels[3], value: 'v0.18.4', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `frigate-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `frigate-review-hero-${lang}.png`)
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
