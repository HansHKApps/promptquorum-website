#!/usr/bin/env node
// Hero generator for openflowkit-review (all 9 locales): title + 3 highlights + facts from apps/openflowkit.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "OpenFlowKit Review:|Local-First Diagrams, MCP",
  [
   "Diagrams stay in the browser",
   "Ollama or your own key",
   "MCP server for agents"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Web",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "OpenFlowKit im Test:|Diagramme local-first, MCP",
  [
   "Diagramme bleiben im Browser",
   "Ollama oder eigener Schlüssel",
   "MCP-Server für Agenten"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Web",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de OpenFlowKit:|diagramas local-first y MCP",
  [
   "Diagramas en tu navegador",
   "Ollama o tu propia clave",
   "Servidor MCP para agentes"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Web",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’OpenFlowKit :|diagrammes local-first, MCP",
  [
   "Diagrammes dans le navigateur",
   "Ollama ou votre propre clé",
   "Serveur MCP pour agents"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Web",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "OpenFlowKitレビュー：|ローカルファーストの図とMCP",
  [
   "図はブラウザに保存",
   "Ollamaや自分のキーで",
   "エージェント向けMCP"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Web",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "OpenFlowKit 评测：|本地优先图表与 MCP",
  [
   "图表保存在浏览器中",
   "Ollama 或自带密钥",
   "面向智能体的 MCP"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "网页",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do OpenFlowKit:|diagramas local-first e MCP",
  [
   "Diagramas no seu navegador",
   "Ollama ou sua própria chave",
   "Servidor MCP para agentes"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Web",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة OpenFlowKit:|مخططات محلية أولًا",
  [
   "المخططات تبقى في المتصفح",
   "Ollama أو مفتاحك الخاص",
   "خادم MCP للوكلاء"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ويب",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "OpenFlowKit 리뷰:|로컬 우선 다이어그램과 MCP",
  [
   "다이어그램은 브라우저에 저장",
   "Ollama 또는 내 키로",
   "에이전트용 MCP 서버"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "웹",
   "무료",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "2.2.0", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `openflowkit-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `openflowkit-review-hero-${lang}.png`)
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
