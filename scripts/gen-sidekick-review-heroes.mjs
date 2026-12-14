#!/usr/bin/env node
// Hero generator for sidekick-review (all 9 locales): localized title + 3 short highlights.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const DIR = path.join(process.cwd(), 'public/images')
const L = {
  en: ['Sidekick Review: Local AI Chat for Mac', ['Chat with your own files', 'Free and open source', 'Apple Silicon only'], 'PromptQuorum Guide'],
  de: ['Sidekick Review: Lokale KI für den Mac', ['Chat mit eigenen Dateien', 'Kostenlos und quelloffen', 'Nur Apple Silicon'], 'PromptQuorum-Leitfaden'],
  fr: ['Sidekick : IA locale pour Mac', ['Dialoguez avec vos fichiers', 'Gratuit et open source', 'Apple Silicon uniquement'], 'Guide PromptQuorum'],
  es: ['Sidekick: IA local para Mac', ['Chatea con tus archivos', 'Gratis y de código abierto', 'Solo Apple Silicon'], 'Guía de PromptQuorum'],
  pt: ['Sidekick: IA local para Mac', ['Converse com seus arquivos', 'Grátis e de código aberto', 'Somente Apple Silicon'], 'Guia PromptQuorum'],
  ja: ['Sidekickレビュー:MacのローカルAI', ['自分のファイルと対話', '無料・オープンソース', 'Apple Silicon専用'], 'PromptQuorumガイド'],
  zh: ['Sidekick评测:Mac本地AI', ['与你的文件对话', '免费开源', '仅限Apple Silicon'], 'PromptQuorum 指南'],
  ar: ['مراجعة Sidekick: ذكاء محلي على Mac', ['حاور ملفاتك الخاصة', 'مجاني ومفتوح المصدر', 'لأجهزة Apple Silicon فقط'], 'دليل PromptQuorum'],
  ko: ['Sidekick 리뷰: Mac용 로컬 AI', ['내 파일과 대화', '무료 오픈소스', 'Apple Silicon 전용'], 'PromptQuorum 가이드'],
}

for (const [lang, [title, highlights, footer]] of Object.entries(L)) {
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title, highlights, footer }),
  })
  if (!res.ok) throw new Error(`${lang}: ${res.status}`)
  const out = path.join(DIR, `sidekick-review-hero-${lang}.webp`)
  await sharp(Buffer.from(await res.arrayBuffer())).webp({ lossless: true, effort: 6 }).toFile(out)
  console.log(out)
}
