#!/usr/bin/env node
// Regenerate the 9 localized hero images for power-local-llm/voice-ai-writers-cloud-vs-local.
// Sparse Discover poster: short localized title + 3 highlights (<=7 words, <=16 CJK chars each) that mirror the page.
// Needs the dev server: npx next dev --webpack --port 3922
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3922'
const SLUG = 'voice-ai-writers'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'AI Writing Tools 2026: Cloud or Local?',
  de: 'KI-Schreibtools 2026: Cloud oder lokal?',
  fr: 'Écriture IA 2026 : cloud ou local ?',
  es: 'Escritura con IA 2026: ¿nube o local?',
  pt: 'Escrita com IA 2026: nuvem ou local?',
  ja: 'AI執筆:クラウド対ローカル',
  zh: 'AI写作2026：云端还是本地？',
  ko: 'AI 글쓰기 2026: 클라우드 vs 로컬',
  ar: 'الكتابة بالذكاء الاصطناعي 2026 — سحابي أم محلي؟',
}
const HIGHLIGHTS = {
  en: ['G2: 88% report net time saved', 'Grammarly vs. Jasper plan prices', 'Cloud vs. local dictation'],
  de: ['G2: 88 % sparen netto Zeit', 'Grammarly vs. Jasper: Preise', 'Diktat: Cloud oder lokal'],
  fr: ['G2 : 88 % gagnent du temps', 'Prix Grammarly et Jasper', 'Dictée : cloud ou locale'],
  es: ['G2: el 88 % ahorra tiempo', 'Precios de Grammarly y Jasper', 'Dictado: nube o local'],
  pt: ['G2: 88% economizam tempo', 'Preços do Grammarly e Jasper', 'Ditado: nuvem ou local'],
  ja: ['G2:88%が時間を節約', 'Grammarly対Jasper', '音声入力の比較'],
  zh: ['G2：88%节省时间', '套餐价格对比', '语音输入对比'],
  ko: ['G2: 88%가 시간 절약', '요금제 가격 비교', '음성 입력 비교'],
  ar: ['تحليل 2,771 تقييمًا', 'مقارنة أسعار الخطط', 'الإملاء — سحابي أم محلي'],
}
const FOOTER = {
  en: 'PromptQuorum Guide', de: 'PromptQuorum-Leitfaden', fr: 'Guide PromptQuorum',
  es: 'Guía de PromptQuorum', pt: 'Guia PromptQuorum', ja: 'PromptQuorumガイド',
  zh: 'PromptQuorum 指南', ar: 'دليل PromptQuorum', ko: 'PromptQuorum 가이드',
}

async function generateOne(lang) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title: TITLE[lang], subtitle: '', highlights: HIGHLIGHTS[lang], footer: FOOTER[lang] }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const pngPath = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
  const webpPath = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.webp`)
  fs.writeFileSync(pngPath, buf)
  await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
  fs.unlinkSync(pngPath)
  console.log(`OK ${path.basename(webpPath)} (${fs.statSync(webpPath).size} bytes)`)
}

const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TITLE)
let failed = 0
for (const lang of langs) {
  try { await generateOne(lang) } catch (e) { failed++; console.error(`FAIL ${lang}: ${e.message}`) }
}
if (failed) process.exitCode = 1
