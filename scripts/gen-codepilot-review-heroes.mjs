#!/usr/bin/env node
// Hero generator for codepilot-review (all 9 locales): title + 3 highlights + facts from apps/codepilot.ts.
// Needs the dev server: npx next dev --webpack --port 3484  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3484'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "CodePilot Review: AI Agent Desktop",
  [
   "17+ providers incl. Ollama",
   "MCP, skills, memory",
   "Source-available, BSL 1.1"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Free",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "CodePilot im Test: KI-Client",
  [
   "17+ Anbieter inkl. Ollama",
   "MCP, Skills, Gedächtnis",
   "Quellverfügbar, BSL 1.1"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Kostenlos",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "CodePilot: escritorio de agentes IA",
  [
   "17+ proveedores con Ollama",
   "MCP, skills y memoria",
   "Código disponible, BSL 1.1"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux",
   "Gratis",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "CodePilot : bureau d’agents IA",
  [
   "17+ fournisseurs dont Ollama",
   "MCP, skills, mémoire",
   "Code disponible, BSL 1.1"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuit",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "CodePilotレビュー",
  [
   "Ollama含む17以上に対応",
   "MCP・スキル・メモリ",
   "ソース公開、BSL 1.1"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS・Windows・Linux",
   "無料",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "CodePilot 评测：AI 智能体",
  [
   "17+ 服务商，含 Ollama",
   "MCP、技能、记忆",
   "源码可用，BSL 1.1"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux",
   "免费",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "CodePilot: desktop de agentes IA",
  [
   "17+ provedores com Ollama",
   "MCP, skills e memória",
   "Código disponível, BSL 1.1"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuito",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة CodePilot: عميل مكتبي",
  [
   "17+ مزوّدًا منها Ollama",
   "MCP ومهارات وذاكرة",
   "المصدر متاح، BSL 1.1"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux",
   "مجاني",
   "BSL 1.1"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "CodePilot 리뷰: AI 에이전트",
  [
   "Ollama 포함 17개 이상",
   "MCP, 스킬, 메모리",
   "소스 공개, BSL 1.1"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS·Windows·Linux",
   "무료",
   "BSL 1.1"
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
        { label: labels[3], value: '0.70.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `codepilot-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `codepilot-review-hero-${lang}.png`)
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
