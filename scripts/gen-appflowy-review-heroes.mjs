#!/usr/bin/env node
// Hero generator for appflowy-review (all 9 locales): title + 3 highlights + facts from apps/appflowy.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "AppFlowy Review: Open-Source Workspace",
  [
   "macOS, Windows, Linux, mobile",
   "Self-hosting option",
   "Free plan, AGPL-3.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Free plan",
   "AGPL-3.0",
   "Pro $12"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "AppFlowy Test: Open-Source-Arbeitsbereich",
  [
   "macOS, Windows, Linux, mobil",
   "Selbsthosting möglich",
   "Gratisplan, AGPL-3.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Gratisplan",
   "AGPL-3.0",
   "Pro 12 $"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de AppFlowy: espacio de código abierto",
  [
   "macOS, Windows, Linux, móvil",
   "Opción de autoalojamiento",
   "Plan gratis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Plan gratis",
   "AGPL-3.0",
   "Pro 12 $"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’AppFlowy : espace open source",
  [
   "macOS, Windows, Linux, mobile",
   "Auto-hébergement possible",
   "Offre gratuite, AGPL-3.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Offre gratuite",
   "AGPL-3.0",
   "Pro 12 $"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do AppFlowy: espaço de código aberto",
  [
   "macOS, Windows, Linux, celular",
   "Opção de autohospedagem",
   "Plano grátis, AGPL-3.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Plano grátis",
   "AGPL-3.0",
   "Pro US$ 12"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "AppFlowyレビュー：OSS版",
  [
   "Mac・Win・Linux・モバイル",
   "セルフホスト対応",
   "無料プラン、AGPL-3.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "無料プラン",
   "AGPL-3.0",
   "Pro $12"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "AppFlowy 评测：开源工作区",
  [
   "支持桌面和手机",
   "支持自托管",
   "免费版，AGPL-3.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "免费版",
   "AGPL-3.0",
   "Pro $12"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة AppFlowy: مساحة عمل مفتوحة المصدر",
  [
   "ماك وويندوز ولينكس وهاتف",
   "خيار الاستضافة الذاتية",
   "خطة مجانية، AGPL-3.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "خطة مجانية",
   "AGPL-3.0",
   "Pro بـ 12 دولارًا"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "AppFlowy 리뷰: 오픈소스 앱",
  [
   "데스크톱·모바일 지원",
   "셀프 호스팅 가능",
   "무료 플랜, AGPL-3.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "무료 플랜",
   "AGPL-3.0",
   "Pro $12"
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
        { label: labels[3], value: '0.15.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `appflowy-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `appflowy-review-hero-${lang}.png`)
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
