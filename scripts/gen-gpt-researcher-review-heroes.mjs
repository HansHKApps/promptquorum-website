#!/usr/bin/env node
// Hero generator for gpt-researcher-review (all 9 locales): title + 3 highlights + facts from apps/gpt-researcher.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "GPT Researcher Review: Local Research Agent",
  [
   "Writes cited reports",
   "Works with Ollama",
   "Free and open source"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Python",
   "Free"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "GPT Researcher Test: Lokaler Recherche-Agent",
  [
   "Schreibt belegte Berichte",
   "Läuft mit Ollama",
   "Kostenlos und Open Source"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Python",
   "Kostenlos"
  ],
  "PromptQuorum-Leitfaden"
 ],
 "es": [
  "GPT Researcher: agente de investigación local",
  [
   "Informes con citas",
   "Funciona con Ollama",
   "Gratis y de código abierto"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Python",
   "Gratis"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "GPT Researcher : agent de recherche local",
  [
   "Rapports avec citations",
   "Fonctionne avec Ollama",
   "Gratuit et open source"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Python",
   "Gratuit"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "GPT Researcherレビュー：ローカル調査",
  [
   "出典付きレポート",
   "Ollamaに対応",
   "無料のオープンソース"
  ],
  [
   "プラットフォーム",
   "価格",
   "ライセンス",
   "バージョン"
  ],
  [
   "Python",
   "無料"
  ],
  "PromptQuorumガイド"
 ],
 "zh": [
  "GPT Researcher评测：本地研究智能体",
  [
   "生成带引用报告",
   "支持Ollama",
   "免费开源"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Python",
   "免费"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "GPT Researcher: agente de pesquisa local",
  [
   "Relatórios com citações",
   "Funciona com Ollama",
   "Grátis e de código aberto"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Python",
   "Grátis"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة GPT Researcher: وكيل بحث محلي",
  [
   "تقارير موثقة بالمراجع",
   "يعمل مع Ollama",
   "مجاني ومفتوح المصدر"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الإصدار"
  ],
  [
   "Python",
   "مجاني"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "GPT Researcher 리뷰: 로컬 조사 에이전트",
  [
   "출처 있는 보고서",
   "Ollama 지원",
   "무료 오픈소스"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Python",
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
        { label: labels[3], value: 'v3.8.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `gpt-researcher-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `gpt-researcher-review-hero-${lang}.png`)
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
