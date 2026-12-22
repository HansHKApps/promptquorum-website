#!/usr/bin/env node
// Hero generator for qownnotes-review (all 9 locales): title + 3 highlights + facts from apps/qownnotes.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "QOwnNotes Review:|Markdown Notes, Opt-In AI",
  [
   "Plain-text Markdown notes",
   "Opt-in AI and MCP server",
   "Free, GPL-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Free",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "QOwnNotes im Test:|Markdown-Notizen, KI optional",
  [
   "Notizen als Markdown-Dateien",
   "KI und MCP-Server optional",
   "Gratis, GPL-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Gratis",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de QOwnNotes:|notas Markdown, IA opcional",
  [
   "Notas en Markdown plano",
   "IA y servidor MCP opcionales",
   "Gratis, GPL-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Win, macOS, Linux",
   "Gratis",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de QOwnNotes :|notes Markdown, IA en option",
  [
   "Notes en Markdown brut",
   "IA et serveur MCP en option",
   "Gratuit, GPL-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Win, macOS, Linux",
   "Gratuit",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "QOwnNotesレビュー：|Markdownノート、AIは任意",
  [
   "プレーンテキストのMarkdown",
   "AIとMCPサーバーは任意",
   "無料、GPL-2.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Win・Mac・Linux",
   "無料",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "QOwnNotes 评测：|Markdown 笔记，AI 可选",
  [
   "纯文本 Markdown 笔记",
   "AI 与 MCP 服务器可选",
   "免费，GPL-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Win、macOS、Linux",
   "免费",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do QOwnNotes:|notas Markdown, IA opcional",
  [
   "Notas em Markdown simples",
   "IA e servidor MCP opcionais",
   "Grátis, GPL-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Win, macOS, Linux",
   "Grátis",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة QOwnNotes:|ملاحظات Markdown وذكاء اختياري",
  [
   "ملاحظات Markdown نصية",
   "الذكاء الاصطناعي وMCP اختياريان",
   "مجاني، GPL-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ويندوز وماك ولينكس",
   "مجاني",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "QOwnNotes 리뷰:|Markdown 노트, AI는 선택",
  [
   "일반 텍스트 Markdown 노트",
   "AI와 MCP 서버는 선택",
   "무료, GPL-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Win·Mac·Linux",
   "무료",
   "GPL-2.0"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "26.12.10", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `qownnotes-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `qownnotes-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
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
