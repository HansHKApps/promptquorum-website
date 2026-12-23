#!/usr/bin/env node
// Hero generator for penecho-review (all 9 locales): title + 3 highlights + facts from apps/penecho.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "PenEcho Review: Agents Plus AI Canvas",
  [
   "Several agents on one Line",
   "One-click review",
   "AI canvas, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Free, cloud optional",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "PenEcho Test: Agenten mit KI-Leinwand",
  [
   "Mehrere Agenten, eine Line",
   "Review mit einem Klick",
   "KI-Leinwand, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Kostenlos, Cloud optional",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "PenEcho: agentes con lienzo de IA",
  [
   "Varios agentes en una Line",
   "Revisión en un clic",
   "Lienzo de IA, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux",
   "Gratis, nube opcional",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "PenEcho : agents et canevas IA",
  [
   "Plusieurs agents, une Line",
   "Relecture en un clic",
   "Canevas IA, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuit, cloud facultatif",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "PenEchoレビュー：作業環境",
  [
   "複数エージェントを1つのLineで",
   "ワンクリックレビュー",
   "AIキャンバス搭載"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS · Windows · Linux",
   "無料（クラウドは任意）",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "PenEcho 评测：AI 画布",
  [
   "多个 Agent 协作",
   "一键审查",
   "带 AI 画布"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux",
   "免费，云端可选",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "PenEcho: agentes com tela de IA",
  [
   "Vários agentes em uma Line",
   "Revisão em um clique",
   "Tela de IA, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux",
   "Grátis, nuvem opcional",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة PenEcho: وكلاء ولوحة ذكاء",
  [
   "عدة وكلاء على Line واحد",
   "مراجعة بنقرة واحدة",
   "لوحة ذكاء، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux",
   "مجاني، السحابة اختيارية",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "PenEcho 리뷰: AI 캔버스",
  [
   "한 Line에 여러 에이전트",
   "원클릭 리뷰",
   "AI 캔버스 포함"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux",
   "무료, 클라우드는 선택",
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
        { label: labels[3], value: '1.5.1', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `penecho-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `penecho-review-hero-${lang}.png`)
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
