#!/usr/bin/env node
// Hero generator for weknora-review (all 9 locales): title + 3 highlights + facts from apps/weknora.ts.
// Needs the dev server: npx next dev --webpack --port 3571  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3571'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "WeKnora Review: Self-Hosted Document Q&A",
  [
   "Answers with citations",
   "Agents and auto-built wiki",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Helm · Lite",
   "Free to self-host",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "WeKnora Test: Dokumenten-Q&A selbst hosten",
  [
   "Antworten mit Quellen",
   "Agenten und Auto-Wiki",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Helm · Lite",
   "Selbsthosting gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "WeKnora: preguntas a documentos autoalojadas",
  [
   "Respuestas con citas",
   "Agentes y wiki automático",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Helm · Lite",
   "Autoalojado gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "WeKnora : questions sur documents auto-hébergées",
  [
   "Réponses avec citations",
   "Agents et wiki automatique",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Helm · Lite",
   "Auto-hébergement gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "WeKnoraレビュー：セルフホスト文書Q&A",
  [
   "出典付きの回答",
   "エージェントと自動Wiki",
   "オープンソース（MIT）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Helm · Lite",
   "自己ホスト無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "WeKnora 评测：自托管文档问答",
  [
   "带引用的回答",
   "智能体与自动 Wiki",
   "开源，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Helm · Lite",
   "自托管免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "WeKnora: perguntas a documentos auto-hospedadas",
  [
   "Respostas com citações",
   "Agentes e wiki automático",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Helm · Lite",
   "Auto-hospedagem grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة WeKnora: أسئلة المستندات بالاستضافة الذاتية",
  [
   "إجابات مع المصادر",
   "وكلاء وويكي تلقائي",
   "مفتوح المصدر، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Helm · Lite",
   "استضافة ذاتية مجانية",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "WeKnora 리뷰: 직접 호스팅 문서 Q&A",
  [
   "출처가 있는 답변",
   "에이전트와 자동 위키",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Helm · Lite",
   "자체 호스팅 무료",
   "MIT"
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
        { label: labels[3], value: '0.9.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `weknora-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `weknora-review-hero-${lang}.png`)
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
