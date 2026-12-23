#!/usr/bin/env node
// Hero generator for unstract-review (all 9 locales): title + 3 highlights + facts from apps/unstract.ts.
// Needs the dev server: npx next dev --webpack --port 3581  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3581'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Unstract Review: Documents to Structured JSON",
  [
   "Prompts define the JSON fields",
   "REST API, ETL and MCP",
   "Open source, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Ollama",
   "Free core, paid editions",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Unstract Test: Dokumente in strukturiertes JSON",
  [
   "Prompts legen JSON-Felder fest",
   "REST-API, ETL und MCP",
   "Open Source, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Ollama",
   "Kern gratis, Editionen kostenpflichtig",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Unstract: de documentos a JSON estructurado",
  [
   "Prompts definen los campos JSON",
   "API REST, ETL y MCP",
   "Código abierto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Ollama",
   "Núcleo gratis, ediciones de pago",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Unstract : de document à JSON structuré",
  [
   "Des prompts définissent le JSON",
   "API REST, ETL et MCP",
   "Open source, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Ollama",
   "Cœur gratuit, éditions payantes",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Unstractレビュー：文書をJSON化",
  [
   "プロンプトでJSON項目を定義",
   "REST API・ETL・MCP対応",
   "オープンソース（AGPL-3.0）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Ollama",
   "コア無料、上位版は有料",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Unstract 评测：文档转 JSON",
  [
   "提示词定义 JSON 字段",
   "REST API、ETL 与 MCP",
   "开源，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Ollama",
   "核心免费，高级版付费",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Unstract: de documentos a JSON estruturado",
  [
   "Prompts definem os campos JSON",
   "API REST, ETL e MCP",
   "Código aberto, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Ollama",
   "Núcleo grátis, edições pagas",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Unstract للمستندات",
  [
   "تعليمات نصية تحدد حقول JSON",
   "واجهة API ومسار ETL وخادم MCP",
   "مفتوح المصدر، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Ollama",
   "النواة مجانية والإصدارات مدفوعة",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Unstract 리뷰: 문서를 JSON으로",
  [
   "프롬프트로 JSON 필드 정의",
   "REST API, ETL, MCP",
   "오픈소스, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Ollama",
   "코어 무료, 상위 에디션 유료",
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
        { label: labels[3], value: '0.207.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(lang)) continue
    const webpPath = path.join(IMAGES_DIR, `unstract-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `unstract-review-hero-${lang}.png`)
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
