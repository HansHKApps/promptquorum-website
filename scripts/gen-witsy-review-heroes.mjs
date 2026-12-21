#!/usr/bin/env node
// Hero generator for witsy-review (all 9 locales): title + 3 highlights + facts from apps/witsy.ts.
// Needs the dev server: npx next dev --webpack --port 3476  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3476'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ['Witsy Review: Desktop AI Assistant, MCP Client', ['Ollama and LM Studio', 'MCP client', 'No update since April 2026'], ['Platform', 'Price', 'License', 'Version'], ['Windows · macOS · Linux','Free','AGPL-3.0'], 'PromptQuorum Guide'],
 de: ['Witsy Test: Desktop-KI-Assistent mit MCP', ['Ollama und LM Studio', 'MCP-Client', 'Seit April 2026 kein Update'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows · macOS · Linux','Kostenlos','AGPL-3.0'], 'PromptQuorum Guide'],
 es: ['Witsy: asistente de IA de escritorio con MCP', ['Ollama y LM Studio', 'Cliente MCP', 'Sin actualizar desde abril 2026'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows · macOS · Linux','Gratis','AGPL-3.0'], 'PromptQuorum Guide'],
 fr: ['Witsy : assistant IA de bureau avec MCP', ['Ollama et LM Studio', 'Client MCP', 'Sans mise à jour depuis avril 2026'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows · macOS · Linux','Gratuit','AGPL-3.0'], 'PromptQuorum Guide'],
 ja: ['Witsy：MCP対応のデスクトップAI', ['OllamaとLM Studio', 'MCPクライアント', '2026年4月以降更新なし'], ['対応環境', '料金', 'ライセンス', 'バージョン'], ['Windows · macOS · Linux','無料','AGPL-3.0'], 'PromptQuorum Guide'],
 zh: ['Witsy：支持MCP的桌面AI助手', ['Ollama和LM Studio', 'MCP客户端', '2026年4月后未更新'], ['平台', '价格', '许可证', '版本'], ['Windows · macOS · Linux','免费','AGPL-3.0'], 'PromptQuorum Guide'],
 pt: ['Witsy: assistente de IA para desktop com MCP', ['Ollama e LM Studio', 'Cliente MCP', 'Sem atualização desde abril 2026'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows · macOS · Linux','Grátis','AGPL-3.0'], 'PromptQuorum Guide'],
 ar: ['Witsy: مساعد سطح المكتب مع MCP', ['Ollama وLM Studio', 'عميل MCP', 'لا تحديث منذ أبريل 2026'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Windows · macOS · Linux','مجاني','AGPL-3.0'], 'PromptQuorum Guide'],
 ko: ['Witsy: MCP 지원 데스크톱 AI', ['Ollama와 LM Studio', 'MCP 클라이언트', '2026년 4월 이후 업데이트 없음'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows · macOS · Linux','무료','AGPL-3.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.5.2', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `witsy-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `witsy-review-hero-${lang}.png`)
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
