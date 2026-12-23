#!/usr/bin/env node
// Regenerate the 9 localized hero images for balcony-solar-mounting-guide.
// Highlights mirror the page's quick answer (sparse Discover poster, <=7 words / <=16 CJK chars each).
// AR text avoids the letter waw and the colon (renders wrong in the hero font).
// Needs the dev server: npx next dev --webpack --port 3938
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = 'http://localhost:3938'
const SLUG = 'balcony-solar-mounting-guide-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'Balcony Solar Mounting Guide',
  de: 'Balkonkraftwerk montieren: Geländer, Wand, Boden',
  fr: 'Fixation du solaire de balcon',
  ja: 'バルコニーソーラー取り付けガイド',
  zh: '阳台光伏安装指南',
  es: 'Guía de montaje de solar de balcón',
  pt: 'Guia de fixação de solar de varanda',
  ar: 'دليل تركيب الطاقة الشمسية على الشرفة',
  ko: '발코니 태양광 설치 가이드',
}
const HIGHLIGHTS = {
  en: ['Engineer: wind, not weight, decides', 'Manuals set per-product wind limits', 'Manual: inspect at least yearly'],
  de: ['Statiker: Wind zählt, nicht Gewicht', 'Anleitungen nennen Windgrenzen', 'Anleitung: mindestens jährlich prüfen'],
  fr: ['Ingénieur : le vent compte', 'Les notices fixent les limites', 'Notice : contrôle annuel au moins'],
  ja: ['技術者：重量より風荷重', '風の上限は説明書で確認', '説明書：年1回以上の点検'],
  zh: ['工程师：关键是风荷载', '风荷载上限看说明书', '说明书：至少每年检查'],
  es: ['Ingeniero: cuenta el viento', 'Los manuales fijan límites', 'Manual: revisar al menos al año'],
  pt: ['Engenheiro: conta o vento', 'Manuais definem os limites', 'Manual: revisar ao menos por ano'],
  ar: ['مهندس — الرياح أهم من الوزن', 'الأدلة تحدد حدود الرياح', 'الدليل — فحص سنوي على الأقل'],
  ko: ['기술자: 무게보다 풍하중', '풍하중 한도는 설명서 확인', '설명서: 연 1회 이상 점검'],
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
