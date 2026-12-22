#!/usr/bin/env node
// Hero generator for docmost-review (all 9 locales): title + 3 highlights + facts from apps/docmost.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Docmost Review:|Self-Hosted Team Wiki",
  [
   "Wiki on your own servers",
   "AI in paid editions",
   "AGPL-3.0 community edition"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Self-hosted",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Docmost im Test:|selbst gehostetes Team-Wiki",
  [
   "Wiki auf eigenen Servern",
   "KI in Bezahl-Editionen",
   "Community-Edition AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Selbst gehostet",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Docmost:|wiki de equipo autoalojada",
  [
   "Wiki en tus propios servidores",
   "IA en ediciones de pago",
   "Edición comunitaria AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Autoalojado",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Docmost :|wiki d’équipe auto-hébergé",
  [
   "Wiki sur vos propres serveurs",
   "IA dans les éditions payantes",
   "Édition communautaire AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Auto-hébergé",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Docmostレビュー：|セルフホスト型チームWiki",
  [
   "自分のサーバーで動くWiki",
   "AIは有料版に搭載",
   "コミュニティ版AGPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "セルフホスト",
   "フリーミアム",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Docmost 评测：|可自托管的团队维基",
  [
   "维基运行在自己的服务器",
   "AI 功能在付费版",
   "社区版 AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "自托管",
   "免费增值",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Docmost:|wiki de equipe auto-hospedada",
  [
   "Wiki nos seus próprios servidores",
   "IA nas edições pagas",
   "Edição comunitária AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Auto-hospedado",
   "Freemium",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Docmost:|ويكي ذاتي الاستضافة",
  [
   "ويكي على خوادمك أنت",
   "الذكاء الاصطناعي في الإصدارات المدفوعة",
   "إصدار المجتمع AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "ذاتي الاستضافة",
   "فريميوم",
   "AGPL-3.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Docmost 리뷰:|자체 호스팅 팀 위키",
  [
   "내 서버에서 도는 위키",
   "AI는 유료 에디션에 포함",
   "커뮤니티 에디션 AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "자체 호스팅",
   "프리미엄",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "0.98.2", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `docmost-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `docmost-review-hero-${lang}.png`)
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
