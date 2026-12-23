#!/usr/bin/env node
// Regenerate the 9 localized hero images for local-llms/local-llms-vs-cloud-apis.
// Sparse Discover poster: localized title + 3 short highlights from the article text.
// Needs the dev server: npx next dev --webpack --port 3930
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3930'
const SLUG = 'local-llms-vs-cloud-apis-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const L = (s) => `\u2068${s}\u2069`

const TITLE = {
  en: 'Local LLMs vs Cloud APIs in 2026',
  de: 'Lokale LLMs vs. Cloud-APIs 2026',
  fr: 'LLMs locaux vs APIs cloud en 2026',
  ja: 'ローカルLLM vs クラウドAPI 2026',
  zh: '本地LLM vs 云端API 2026',
  es: 'LLMs locales vs APIs en la nube 2026',
  pt: 'LLMs locais vs APIs na nuvem 2026',
  ar: `${L('LLM')} محلي مقابل ${L('API')} سحابي في ${L('2026')}`,
  ko: '로컬 LLM vs 클라우드 API 2026',
}
const HIGHLIGHTS = {
  en: ['Local: no per-token fee', 'Cloud: from $0.10 per 1M tokens', 'Split by data sensitivity'],
  de: ['Lokal: keine Token-Gebühr', 'Cloud: ab 0,10 $ pro Mio.', 'Nach Sensibilität aufteilen'],
  fr: ['Local : sans frais au token', 'Cloud : dès 0,10 $ le million', 'Répartir selon la sensibilité'],
  ja: ['ローカル：トークン料金なし', 'クラウドは0.10ドル〜', '機密度で振り分ける'],
  zh: ['本地：无按token计费', '云端：每百万0.10美元起', '按数据敏感度分流'],
  es: ['Local: sin tarifa por token', 'Nube: desde 0,10 $ el millón', 'Divide según la sensibilidad'],
  pt: ['Local: sem tarifa por token', 'Nuvem: desde US$ 0,10 o milhão', 'Divida pela sensibilidade'],
  ar: ['محلي — بلا رسوم لكل رمز', 'سحابي — الدفع لكل رمز', 'قسّم حسب حساسية البيانات'],
  ko: ['로컬: 토큰당 요금 없음', '클라우드: 0.10달러부터', '민감도에 따라 나누기'],
}
const FOOTER = {
  en: 'PromptQuorum Guide', de: 'PromptQuorum-Leitfaden', fr: 'Guide PromptQuorum',
  es: 'Guía de PromptQuorum', pt: 'Guia PromptQuorum', ja: 'PromptQuorumガイド',
  zh: 'PromptQuorum 指南', ar: `دليل ${L('PromptQuorum')}`, ko: 'PromptQuorum 가이드',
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
