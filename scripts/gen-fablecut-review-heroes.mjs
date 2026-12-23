#!/usr/bin/env node
// Hero generator for fablecut-review (all 9 locales): title + 3 highlights + facts from apps/fablecut.ts.
// Needs the dev server: npx next dev --webpack --port 3913  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3913'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, License, Access, Version labels], [platform value, license value, access value], footer]
const L = {
 "en": [
  "FableCut Review: Video Editor for AI Agents",
  [
   "Agents edit one project.json",
   "MIT license per its site",
   "One npx command to start"
  ],
  [
   "Platform",
   "License",
   "Access",
   "Version"
  ],
  [
   "Browser",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "FableCut Rezension: Editor für KI-Agenten",
  [
   "Agenten bearbeiten eine project.json",
   "MIT-Lizenz laut Website",
   "Start mit einem npx-Befehl"
  ],
  [
   "Plattform",
   "Lizenz",
   "Zugang",
   "Version"
  ],
  [
   "Browser",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Avis sur FableCut : éditeur pour agents IA",
  [
   "Agents sur un seul project.json",
   "Licence MIT selon le site",
   "Une seule commande npx"
  ],
  [
   "Plateforme",
   "Licence",
   "Accès",
   "Version"
  ],
  [
   "Navigateur",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de FableCut: editor para agentes IA",
  [
   "Agentes editan un project.json",
   "Licencia MIT según su web",
   "Un solo comando npx"
  ],
  [
   "Plataforma",
   "Licencia",
   "Acceso",
   "Versión"
  ],
  [
   "Navegador",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do FableCut: editor para agentes",
  [
   "Agentes editam um project.json",
   "Licença MIT segundo o site",
   "Um único comando npx"
  ],
  [
   "Plataforma",
   "Licença",
   "Acesso",
   "Versão"
  ],
  [
   "Navegador",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "FableCutレビュー：動画編集",
  [
   "エージェントが編集",
   "MIT（公式サイト記載）",
   "npx一行で起動"
  ],
  [
   "対応",
   "ライセンス",
   "接続",
   "バージョン"
  ],
  [
   "ブラウザ",
   "MIT",
   "MCP・REST"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "FableCut 点评：视频编辑器",
  [
   "智能体编辑一个文件",
   "官网称 MIT 许可证",
   "一条 npx 命令启动"
  ],
  [
   "平台",
   "许可证",
   "接口",
   "版本"
  ],
  [
   "浏览器",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة FableCut — محرر فيديو للوكلاء",
  [
   "الوكلاء يعدلون ملف JSON واحداً",
   "رخصة MIT بحسب موقعه",
   "التثبيت بأمر npx واحد"
  ],
  [
   "المنصة",
   "الرخصة",
   "الواجهة",
   "الإصدار"
  ],
  [
   "المتصفح",
   "MIT",
   "MCP · REST"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "FableCut 리뷰: AI 영상 편집기",
  [
   "에이전트가 파일 하나 편집",
   "공식 사이트 기준 MIT",
   "npx 명령 한 줄로 실행"
  ],
  [
   "플랫폼",
   "라이선스",
   "연동",
   "버전"
  ],
  [
   "브라우저",
   "MIT",
   "MCP · REST"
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
        { label: labels[3], value: '1.24.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `fablecut-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `fablecut-review-hero-${lang}.png`)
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
