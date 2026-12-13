#!/usr/bin/env node
// Hero generator for olares-one-local-ai-review (all 9 locales). Sparse poster: localized title + 3 short highlights + facts.
// Needs the dev server: npx next dev --webpack --port 3435  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3435'
const PHOTO = process.env.HERO_PHOTO || 'olares-one-chassis.webp' // Olares-supplied product photo
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const f = (gpu, ram, price, aff) => [
  { label: gpu[0], value: 'RTX 5090 Mobile', tone: 'slate' },
  { label: ram[0], value: '96 GB DDR5', tone: 'slate' },
  { label: price[0], value: '$4,699', tone: 'emerald' },
  { label: aff[0], value: aff[1], tone: 'emerald' },
]

const SPECS = {
  en: { title: 'Olares One Review: RTX 5090 Mobile AI Desktop', highlights: ['24 GB GDDR7 VRAM', '$4,699 until Jan 4, 2027', 'Olares OS preinstalled'], facts: f(['GPU'], ['RAM'], ['Price'], ['Interface', 'Olares OS']), footer: 'PromptQuorum Guide', photo: PHOTO },
  de: { title: 'Olares One im Test: KI-Desktop mit RTX 5090 Mobile', highlights: ['24 GB GDDR7-VRAM', '$4,699 bis 4.1.2027', 'Olares OS vorinstalliert'], facts: f(['GPU'], ['RAM'], ['Preis'], ['Oberfläche', 'Olares OS']), footer: 'PromptQuorum-Leitfaden', photo: PHOTO },
  fr: { title: 'Test Olares One : mini-PC IA avec RTX 5090 Mobile', highlights: ['24 Go de VRAM GDDR7', '$4,699 jusqu’au 4/1/2027', 'Olares OS préinstallé'], facts: f(['GPU'], ['RAM'], ['Prix'], ['Interface', 'Olares OS']), footer: 'Guide PromptQuorum', photo: PHOTO },
  es: { title: 'Olares One: análisis del PC de IA con RTX 5090 Mobile', highlights: ['24 GB de VRAM GDDR7', '$4,699 hasta el 4/1/2027', 'Olares OS preinstalado'], facts: f(['GPU'], ['RAM'], ['Precio'], ['Interfaz', 'Olares OS']), footer: 'Guía de PromptQuorum', photo: PHOTO },
  pt: { title: 'Review do Olares One: PC de IA com RTX 5090 Mobile', highlights: ['24 GB de VRAM GDDR7', '$4,699 até 4/1/2027', 'Olares OS pré-instalado'], facts: f(['GPU'], ['RAM'], ['Preço'], ['Interface', 'Olares OS']), footer: 'Guia PromptQuorum', photo: PHOTO },
  ja: { title: 'Olares Oneレビュー：RTX 5090 Mobile搭載AIデスクトップ', highlights: ['VRAM 24GB GDDR7', '$4,699（2027/1/4まで）', 'Olares OSを搭載'], facts: f(['GPU'], ['RAM'], ['価格'], ['UI', 'Olares OS']), footer: 'PromptQuorumガイド', photo: PHOTO },
  zh: { title: 'Olares One评测：搭载RTX 5090 Mobile的AI主机', highlights: ['24GB GDDR7显存', '$4,699（至2027/1/4）', '预装Olares OS'], facts: f(['GPU'], ['内存'], ['价格'], ['界面', 'Olares OS']), footer: 'PromptQuorum 指南', photo: PHOTO },
  ko: { title: 'Olares One 리뷰: RTX 5090 Mobile AI 데스크톱', highlights: ['24GB GDDR7 VRAM', '$4,699 (2027/1/4까지)', 'Olares OS 기본 탑재'], facts: f(['GPU'], ['RAM'], ['가격'], ['인터페이스', 'Olares OS']), footer: 'PromptQuorum 가이드', photo: PHOTO },
  ar: { title: 'مراجعة Olares One: كمبيوتر ذكاء اصطناعي بـ RTX 5090 Mobile', highlights: ['24 GB من VRAM نوع GDDR7', '$4,699 حتى 2027-01-04', 'نظام Olares OS مثبّت مسبقًا'], facts: f(['المعالج الرسومي'], ['الذاكرة'], ['السعر'], ['الواجهة', 'Olares OS']), footer: 'دليل PromptQuorum', photo: PHOTO },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `olares-one-local-ai-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, ...spec }) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const pngPath = path.join(IMAGES_DIR, `olares-one-local-ai-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, Buffer.from(await res.arrayBuffer()))
      await sharp(pngPath).webp({ quality: 82, effort: 6 }).toFile(webpPath)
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
