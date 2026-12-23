#!/usr/bin/env node
// Regenerate the 9 localized hero images for the prompt-bite how-much-vram-for-local-llm.
// Highlights mirror the article's sourced figures (Ollama library download sizes); sparse Discover poster, <=7 words / <=16 CJK chars each.
// Needs the dev server: npx next dev --webpack --port 3923
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = 'http://localhost:3923'
const SLUG = 'how-much-vram-for-local-llm-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'How Much VRAM for a Local LLM?',
  de: 'Wie viel VRAM für lokale LLMs?',
  fr: 'Quelle VRAM pour un LLM local ?',
  ja: 'ローカルLLMのVRAM目安',
  zh: '本地大模型的显存需求',
  es: '¿Cuánta VRAM para un LLM local?',
  pt: 'Quanta VRAM para um LLM local?',
  ar: 'كم ⁨VRAM⁩ للنماذج المحلية؟',
  ko: '로컬 LLM의 VRAM 기준',
}
const HIGHLIGHTS = {
  en: ['Model file plus context cache', 'Llama 3.1 8B Q4_K_M: 4.9 GB', 'Qwen3 14B Q4_K_M: 9.3 GB'],
  de: ['Modelldatei plus Kontext-Cache', 'Llama 3.1 8B Q4_K_M: 4,9 GB', 'Qwen3 14B Q4_K_M: 9,3 GB'],
  fr: ['Fichier modèle plus cache', 'Llama 3.1 8B Q4_K_M : 4,9 Go', 'Qwen3 14B Q4_K_M : 9,3 Go'],
  ja: ['モデルファイルとキャッシュ', 'Llama 3.1 8B：4.9GB', 'Qwen3 14B：9.3GB'],
  zh: ['模型文件加上下文缓存', 'Llama 3.1 8B：4.9GB', 'Qwen3 14B：9.3GB'],
  es: ['Archivo del modelo más caché', 'Llama 3.1 8B Q4_K_M: 4,9 GB', 'Qwen3 14B Q4_K_M: 9,3 GB'],
  pt: ['Arquivo do modelo mais cache', 'Llama 3.1 8B Q4_K_M: 4,9 GB', 'Qwen3 14B Q4_K_M: 9,3 GB'],
  ar: ['ملف النموذج مع ذاكرة السياق', '⁨Llama 3.1 8B⁩ — ⁨4.9 GB⁩', '⁨Qwen3 14B⁩ — ⁨9.3 GB⁩'],
  ko: ['모델 파일 + 컨텍스트 캐시', 'Llama 3.1 8B: 4.9 GB', 'Qwen3 14B: 9.3 GB'],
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
