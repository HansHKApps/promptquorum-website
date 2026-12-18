#!/usr/bin/env node
// Hero generator for mtplx-review (all 9 locales): title + 3 highlights + facts from apps/mtplx.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "MTPLX Review: Local LLMs on Your Mac",
  [
   "Built for Apple Silicon",
   "OpenAI-compatible server",
   "Free and open source"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "MTPLX Test: Lokale LLMs auf dem Mac",
  [
   "Für Apple Silicon gebaut",
   "OpenAI-kompatibler Server",
   "Kostenlos und Open Source"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "MTPLX: LLM locales en tu Mac",
  [
   "Hecho para Apple Silicon",
   "Servidor compatible con OpenAI",
   "Gratis y de código abierto"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac",
   "Gratis",
   "Apache-2.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "MTPLX : des LLM locaux sur votre Mac",
  [
   "Conçu pour Apple Silicon",
   "Serveur compatible OpenAI",
   "Gratuit et open source"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac",
   "Gratuit",
   "Apache-2.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "MTPLXレビュー：MacでローカルLLMを実行",
  [
   "Apple Silicon専用",
   "OpenAI互換サーバー",
   "無料のオープンソース"
  ],
  [
   "プラットフォーム",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorumガイド"
 ],
 "zh": [
  "MTPLX评测：在Mac上运行本地大模型",
  [
   "专为Apple Silicon打造",
   "兼容OpenAI的服务器",
   "免费开源"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "MTPLX: LLMs locais mais rápidos no seu Mac",
  [
   "Feito para Apple Silicon",
   "Servidor compatível com OpenAI",
   "Gratuito e de código aberto"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac",
   "Gratuito",
   "Apache-2.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة MTPLX: نماذج محلية على Mac",
  [
   "مصمم لـ Apple Silicon",
   "خادم متوافق مع OpenAI",
   "مجاني ومفتوح المصدر"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Mac",
   "مجاني",
   "Apache-2.0"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "MTPLX 리뷰: Mac에서 로컬 LLM 실행",
  [
   "Apple Silicon 전용",
   "OpenAI 호환 서버",
   "무료 오픈소스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac",
   "무료",
   "Apache-2.0"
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
        { label: labels[3], value: '3.1.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `mtplx-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `mtplx-review-hero-${lang}.png`)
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
