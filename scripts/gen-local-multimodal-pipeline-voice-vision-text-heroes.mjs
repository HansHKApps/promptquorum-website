#!/usr/bin/env node
// Regenerate the 9 localized hero images for local-multimodal-pipeline-voice-vision-text.
// Sparse Discover poster: localized title + 3 short highlights (<=7 words, <=16 chars for ja/zh/ko).
// Needs the dev server: npx next dev --webpack --port 3925 (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3925'
const SLUG = 'local-multimodal-pipeline-voice-vision-text-overview'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const TITLE = {
  en: 'Local Multimodal AI Pipeline 2026: Combine Voice, Vision, and Text Models Offline',
  de: 'Lokale multimodale KI-Pipeline 2026: Sprache, Vision und Text-Modelle offline kombinieren',
  fr: 'Pipeline IA multimodale locale 2026 : combiner voix, vision et texte hors ligne',
  ja: 'ローカルマルチモーダルAIパイプライン2026：音声・ビジョン・テキストモデルをオフラインで統合',
  zh: '本地多模态AI流水线2026：离线整合语音、视觉与文本模型',
  es: 'Pipeline multimodal de IA local 2026: combina voz, visión y texto sin conexión',
  pt: 'Pipeline multimodal de IA local 2026: combine voz, visão e texto offline',
  ar: 'خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي 2026 — دمج الصوت والرؤية والنص دون اتصال',
  ko: '로컬 멀티모달 AI 파이프라인 2026: 음성·비전·텍스트를 오프라인으로 결합하기',
}
const HIGHLIGHTS = {
  en: ['About 10 GB with one vision model', 'About 16 GB with separate models', 'Whisper, Gemma 4, Qwen3-VL, Piper'],
  de: ['Etwa 10 GB mit einem Bildmodell', 'Etwa 16 GB mit getrennten Modellen', 'Whisper, Gemma 4, Qwen3-VL, Piper'],
  fr: ['Environ 10 Go avec un modèle image', 'Environ 16 Go en modèles séparés', 'Whisper, Gemma 4, Qwen3-VL, Piper'],
  ja: ['1モデルなら約10 GB', '別モデルなら約16 GB', '音声・画像・テキスト'],
  zh: ['单模型约需 10 GB', '分开的模型约 16 GB', '语音、视觉、文本'],
  es: ['Unos 10 GB con un modelo', 'Unos 16 GB con modelos separados', 'Whisper, Gemma 4, Qwen3-VL, Piper'],
  pt: ['10 GB com modelo único', '16 GB com modelos separados', 'Whisper, Gemma 4, Qwen3-VL, Piper'],
  ar: ['نحو 10 غيغابايت مع نموذج رؤية', 'نحو 16 غيغابايت مع نماذج منفصلة', 'Whisper — Gemma 4 — Qwen3-VL — Piper'],
  ko: ['모델 하나면 약 10 GB', '모델을 나누면 약 16 GB', '음성·비전·텍스트'],
}
const FOOTER = 'Power Local LLM'

async function generateOne(lang) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title: TITLE[lang], subtitle: '', highlights: HIGHLIGHTS[lang], footer: FOOTER }),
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
