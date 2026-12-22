#!/usr/bin/env node
// Hero generator for notediscovery-review (all 9 locales): title + 3 highlights + facts from apps/notediscovery.ts.
// Needs the dev server: npx next dev --webpack --port 3571  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3571'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "NoteDiscovery Review: Self-Hosted Notes",
  [
   "Plain markdown files, graph view",
   "MCP server for AI assistants",
   "Open source, MIT"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Python",
   "Free",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "NoteDiscovery Test: Notizen selbst hosten",
  [
   "Markdown-Dateien, Graphansicht",
   "MCP-Server für KI-Assistenten",
   "Open Source, MIT"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Python",
   "Kostenlos",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "NoteDiscovery: notas autoalojadas",
  [
   "Archivos Markdown y grafo",
   "Servidor MCP para asistentes de IA",
   "Código abierto, MIT"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Python",
   "Gratis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "NoteDiscovery : notes auto-hébergées",
  [
   "Fichiers Markdown et graphe",
   "Serveur MCP pour assistants IA",
   "Open source, MIT"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Python",
   "Gratuit",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "NoteDiscovery：セルフホスト型ノート",
  [
   "Markdownファイルとグラフ表示",
   "AI向けMCPサーバー内蔵",
   "オープンソース（MIT）"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Python",
   "無料",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "NoteDiscovery 评测：自托管笔记",
  [
   "Markdown 文件与图谱视图",
   "面向 AI 助手的 MCP 服务器",
   "开源，MIT"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Python",
   "免费",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "NoteDiscovery: notas auto-hospedadas",
  [
   "Arquivos Markdown e grafo",
   "Servidor MCP para assistentes de IA",
   "Código aberto, MIT"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Python",
   "Grátis",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة NoteDiscovery: ملاحظات ذاتية الاستضافة",
  [
   "ملفات Markdown وعرض بياني",
   "خادم MCP لمساعدي الذكاء الاصطناعي",
   "مفتوح المصدر، MIT"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Python",
   "مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "NoteDiscovery 리뷰: 직접 호스팅 노트",
  [
   "마크다운 파일과 그래프 보기",
   "AI용 MCP 서버 내장",
   "오픈소스, MIT"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Python",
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
      title,
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: '0.37.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `notediscovery-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `notediscovery-review-hero-${lang}.png`)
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
