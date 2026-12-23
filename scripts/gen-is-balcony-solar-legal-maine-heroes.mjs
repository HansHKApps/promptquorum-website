#!/usr/bin/env node
// Regenerate the 9 localized hero images for the prompt-bite is-balcony-solar-legal-maine.
// Highlights mirror the page's quick answer (sparse Discover poster, <=7 words / <=16 CJK chars each).
// AR text avoids the letter waw and the colon (renders wrong in the hero font).
// Needs the dev server: npx next dev --webpack --port 3934
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = 'http://localhost:3934'
const SLUG = 'is-balcony-solar-legal-maine-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'Is Balcony Solar Legal in Maine?',
  de: 'Ist ein Balkonkraftwerk in Maine legal?',
  fr: 'Le solaire de balcon est-il légal au Maine ?',
  ja: 'メイン州のバルコニーソーラーは合法？',
  zh: '缅因州阳台太阳能合法吗？',
  es: '¿Es legal la energía solar de balcón en Maine?',
  pt: 'A energia solar de varanda é legal em Maine?',
  ar: 'هل الطاقة الشمسية للشرفات قانونية في مين؟',
  ko: '메인주 발코니 태양광, 합법입니까?',
}
const HIGHLIGHTS = {
  en: ['Signed April 6, 2026', 'Above 420 W: electrician, notice', 'Effective July 29 per Legislature'],
  de: ['Unterzeichnet am 6. April 2026', 'Über 420 W: Elektriker, Meldung', 'Ab 29. Juli laut Parlament'],
  fr: ['Signée le 6 avril 2026', 'Au-delà de 420 W : électricien, avis', 'En vigueur le 29 juillet (Législature)'],
  ja: ['2026年4月6日に署名', '420W超：電気技師と届出', '施行は7月29日（議会）'],
  zh: ['2026年4月6日签署', '超420瓦：电工加通知', '7月29日生效（议会）'],
  es: ['Firmada el 6 de abril de 2026', 'Sobre 420 W: electricista, aviso', 'Vigencia 29 de julio (Legislatura)'],
  pt: ['Sancionada em 6 de abril de 2026', 'Acima de 420 W: eletricista, aviso', 'Vigência 29 de julho (Legislatura)'],
  ar: ['صدر في ⁨6⁩ أبريل ⁨2026⁩', 'فوق ⁨420 W⁩ — كهربائي مع إخطار', 'السريان بحسب الهيئة التشريعية'],
  ko: ['2026년 4월 6일 서명', '420W 초과: 전기기사·통보', '시행: 의회 7월 29일'],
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
