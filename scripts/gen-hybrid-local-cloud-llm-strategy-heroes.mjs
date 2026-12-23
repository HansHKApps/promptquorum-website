#!/usr/bin/env node
// Regenerate the 9 localized hero images for hybrid-local-cloud-llm-strategy.
// Sparse Discover poster: localized title + 3 short highlights (<=7 words, <=16 chars for ja/zh/ko).
// Needs the dev server: npx next dev --webpack --port 3921 (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3921'
const SLUG = 'hybrid-local-cloud-llm-strategy-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'When Should You Combine Local and Cloud LLM Inference?',
  de: 'Wann sollten Sie lokale und Cloud-LLM-Inferenz kombinieren?',
  fr: 'Quand faut-il combiner inférence LLM locale et cloud ?',
  ja: 'ローカルとクラウドのLLM推論を組み合わせるべきタイミングとは？',
  zh: '什么时候应该结合本地和云端LLM推理？',
  es: '¿Cuándo deberías combinar inferencia de LLM local y en la nube?',
  pt: 'Quando você deve combinar inferência de LLM local e na nuvem?',
  ar: 'متى يجب الجمع بين الاستدلال المحلي واستدلال LLM السحابي؟',
  ko: '로컬과 클라우드 LLM 추론을 언제 결합해야 할까요?',
}
const HIGHLIGHTS = {
  en: ['Run everyday work locally', 'Burst to the cloud at peaks', 'Keep sensitive requests local'],
  de: ['Alltag lokal ausführen', 'Spitzen in die Cloud', 'Sensible Anfragen lokal halten'],
  fr: ['Le quotidien en local', 'Les pics vers le cloud', 'Requêtes sensibles en local'],
  ja: ['日常は手元で実行', 'ピーク時だけクラウド', '機密は手元に残す'],
  zh: ['日常任务在本地运行', '高峰期再用云端', '敏感请求留在本地'],
  es: ['Lo diario, en local', 'Los picos, en la nube', 'Solicitudes sensibles en local'],
  pt: ['O cotidiano, em local', 'Os picos vão para a nuvem', 'Requisições sensíveis ficam locais'],
  ar: ['شغّل المهام اليومية محليًا', 'استخدم السحابة عند الازدحام', 'أبقِ البيانات الحساسة محليًا'],
  ko: ['일상 작업은 로컬에서', '피크는 클라우드로', '민감한 요청은 로컬 유지'],
}
const FOOTER = {
  en: 'Prompt Bites', de: 'Prompt Bites', fr: 'Prompt Bites', es: 'Prompt Bites', pt: 'Prompt Bites',
  ja: 'Prompt Bites', zh: 'Prompt Bites', ar: 'Prompt Bites', ko: 'Prompt Bites',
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
