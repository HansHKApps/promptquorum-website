#!/usr/bin/env node
// Hero generator for pandawiki-review (all 9 locales): title + 3 highlights + facts from apps/pandawiki.ts.
// Needs the dev server: npx next dev --webpack --port 3571  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3571'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "PandaWiki Review: AI Wiki on Your Server",
  [
   "AI answers from your documents",
   "Local models via Ollama",
   "Open source, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Linux · Docker",
   "Free edition + paid",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "PandaWiki Test: KI-Wiki selbst hosten",
  [
   "KI-Antworten aus Ihren Dokumenten",
   "Lokale Modelle über Ollama",
   "Open Source, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Linux · Docker",
   "Freie Edition + Bezahl",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "PandaWiki: wiki con IA autoalojado",
  [
   "Respuestas de IA de tus documentos",
   "Modelos locales con Ollama",
   "Código abierto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Linux · Docker",
   "Edición gratis + de pago",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "PandaWiki : wiki IA auto-hébergé",
  [
   "Réponses IA tirées de vos documents",
   "Modèles locaux via Ollama",
   "Open source, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Linux · Docker",
   "Édition gratuite + payante",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "PandaWikiレビュー：セルフホストAI Wiki",
  [
   "文書からAIが回答",
   "Ollamaでローカルモデル",
   "オープンソース（AGPL-3.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Linux · Docker",
   "無料版＋有料版",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "PandaWiki 评测：自托管 AI Wiki",
  [
   "AI 依据你的文档回答",
   "可用 Ollama 本地模型",
   "开源，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Linux · Docker",
   "免费版＋付费版",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "PandaWiki: wiki com IA auto-hospedado",
  [
   "Respostas de IA dos seus documentos",
   "Modelos locais com Ollama",
   "Código aberto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Linux · Docker",
   "Edição grátis + paga",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة PandaWiki: ويكي ذكاء اصطناعي ذاتي الاستضافة",
  [
   "إجابات من مستنداتك",
   "نماذج محلية عبر Ollama",
   "مفتوح المصدر، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Linux · Docker",
   "نسخة مجانية + مدفوعة",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "PandaWiki 리뷰: 직접 호스팅 AI 위키",
  [
   "내 문서로 AI가 답변",
   "Ollama로 로컬 모델",
   "오픈소스, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Linux · Docker",
   "무료 에디션 + 유료",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ]
}

const TONES = ['slate', 'emerald', 'slate', 'amber']
const SPECS = Object.fromEntries(
  Object.entries(L).map(([lang, [title, highlights, labels, values, footer]]) => [
    lang,
    {
      title,
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: '3.87.9', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `pandawiki-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pandawiki-review-hero-${lang}.png`)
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
