#!/usr/bin/env node
// Hero generator for deepchat-review (all 9 locales): title + 3 highlights + facts from apps/deepchat.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "DeepChat Review: Local and Cloud AI Chat",
  [
   "Ollama, LM Studio, cloud models",
   "MCP tools and agents",
   "Open source, Apache 2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Free",
   "Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "DeepChat Test: Chat für lokale und Cloud-KI",
  [
   "Ollama, LM Studio, Cloud-Modelle",
   "MCP-Werkzeuge und Agenten",
   "Open Source, Apache 2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Kostenlos",
   "Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "DeepChat: chat de IA local y en la nube",
  [
   "Ollama, LM Studio, modelos en la nube",
   "Herramientas MCP y agentes",
   "Código abierto, Apache 2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Windows · macOS · Linux",
   "Gratis",
   "Apache 2.0"
  ],
  "Guía de PromptQuorum"
 ],
 "fr": [
  "Avis DeepChat : chat IA locale et cloud",
  [
   "Ollama, LM Studio, modèles cloud",
   "Outils MCP et agents",
   "Open source, Apache 2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Windows · macOS · Linux",
   "Gratuit",
   "Apache 2.0"
  ],
  "Guide PromptQuorum"
 ],
 "ja": [
  "DeepChatレビュー：ローカル・クラウドAIチャット",
  [
   "Ollama・LM Studio・クラウド対応",
   "MCPツールとエージェント",
   "オープンソース（Apache 2.0）"
  ],
  [
   "対応OS",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Windows · macOS · Linux",
   "無料",
   "Apache 2.0"
  ],
  "PromptQuorumガイド"
 ],
 "zh": [
  "DeepChat 评测：本地与云端 AI 聊天",
  [
   "支持 Ollama、LM Studio、云端",
   "MCP 工具与智能体",
   "开源，Apache 2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Windows · macOS · Linux",
   "免费",
   "Apache 2.0"
  ],
  "PromptQuorum 指南"
 ],
 "pt": [
  "DeepChat: chat de IA local e na nuvem",
  [
   "Ollama, LM Studio, modelos na nuvem",
   "Ferramentas MCP e agentes",
   "Código aberto, Apache 2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Windows · macOS · Linux",
   "Grátis",
   "Apache 2.0"
  ],
  "Guia PromptQuorum"
 ],
 "ar": [
  "مراجعة DeepChat: دردشة محلية وسحابية",
  [
   "نماذج محلية وسحابية",
   "أدوات MCP ووكلاء",
   "مفتوح المصدر، Apache 2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Windows · macOS · Linux",
   "مجاني",
   "Apache 2.0"
  ],
  "دليل PromptQuorum"
 ],
 "ko": [
  "DeepChat 리뷰: 로컬·클라우드 AI 채팅",
  [
   "Ollama·LM Studio·클라우드 지원",
   "MCP 도구와 에이전트",
   "오픈소스, Apache 2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Windows · macOS · Linux",
   "무료",
   "Apache 2.0"
  ],
  "PromptQuorum 가이드"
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
        { label: labels[3], value: '1.2.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `deepchat-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `deepchat-review-hero-${lang}.png`)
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
