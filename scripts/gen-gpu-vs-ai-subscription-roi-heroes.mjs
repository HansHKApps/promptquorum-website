#!/usr/bin/env node
// Regenerate the 9 localized hero images for /local-llms/gpu-vs-ai-subscription-roi (refresh 2026-12-23).
// Highlights mirror the page's own numbers (sparse Discover poster, <=7 words / <=16 CJK chars each).
// Needs the dev server: npx next dev --webpack --port 3932
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.PQ_BASE_URL || 'http://localhost:3932'
const SLUG = 'gpu-vs-ai-subscription-roi-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'GPU vs ChatGPT Plus 2026: When Buying a GPU Pays Back the Subscription',
  es: 'GPU vs ChatGPT Plus 2026: cuándo comprar una GPU compensa la suscripción',
  ar: '⁨GPU⁩ مقابل ⁨ChatGPT Plus 2026⁩ — متى يغطي شراء ⁨GPU⁩ تكلفة الاشتراك',
  pt: 'GPU vs ChatGPT Plus 2026: quando comprar uma GPU compensa a assinatura',
  de: 'GPU vs. ChatGPT Plus 2026: Wann sich der GPU-Kauf gegenüber dem Abo lohnt',
  fr: "GPU vs ChatGPT Plus 2026 : quand l'achat d'un GPU rentabilise l'abonnement",
  ja: 'GPU vs ChatGPT Plus 2026: GPU購入でサブスク代は回収できるか',
  zh: 'GPU vs ChatGPT Plus 2026:买GPU何时能收回订阅成本',
  ko: 'GPU vs ChatGPT Plus 2026: GPU 구매로 구독료를 회수하는 시점',
}
const HIGHLIGHTS = {
  en: ['16 GB RTX 5060 Ti: about $775', 'Breaks even in 39-40 months', 'Prices read 23 Dec 2026'],
  es: ['RTX 5060 Ti 16 GB: unos $775', 'Equilibrio en 39-40 meses', 'Precios leídos el 23 dic 2026'],
  ar: ['⁨16 GB⁩ — قرابة ⁨$775⁩', 'التعادل خلال ⁨39⁩ إلى ⁨40⁩ شهرًا', 'قُرئت الأسعار في ⁨23⁩ ديسمبر ⁨2026⁩'],
  pt: ['RTX 5060 Ti 16 GB: cerca de US$ 775', 'Equilíbrio em 39 a 40 meses', 'Preços lidos em 23/12/2026'],
  de: ['RTX 5060 Ti 16 GB: rund 775 $', 'Break-even nach 39-40 Monaten', 'Preise gelesen am 23.12.2026'],
  fr: ['RTX 5060 Ti 16 Go : environ 775 $', 'Rentabilisée en 39 à 40 mois', 'Prix lus le 23 déc. 2026'],
  ja: ['16 GB 約$775', '約39〜40か月で損益分岐', '2026年12月23日読取'],
  zh: ['16 GB 约$775', '约39至40个月回本', '读取于2026年12月23日'],
  ko: ['16 GB 약 $775', '약 39~40개월 손익분기', '2026년 12월 23일 읽음'],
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
