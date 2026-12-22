#!/usr/bin/env node
// Hero generator for note-companion-review (all 9 locales): title + 3 highlights + facts from apps/note-companion.ts.
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Note Companion Review: Obsidian Plugin",
  [
   "Obsidian on desktop",
   "Cloud plan or self-hosted",
   "MIT licence, $15 cloud"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Obsidian",
   "Cloud $15",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Note Companion Test: Obsidian-Plugin",
  [
   "Obsidian am Desktop",
   "Cloud-Tarif oder selbst gehostet",
   "MIT-Lizenz, Cloud 15 $"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Obsidian",
   "Cloud 15 $",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Note Companion: plugin de Obsidian",
  [
   "Obsidian de escritorio",
   "Plan en la nube o autoalojado",
   "Licencia MIT, nube 15 $"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Obsidian",
   "Nube 15 $",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Note Companion : plugin Obsidian",
  [
   "Obsidian sur ordinateur",
   "Offre cloud ou auto-hébergé",
   "Licence MIT, cloud 15 $"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Obsidian",
   "Cloud 15 $",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Note Companion: plugin do Obsidian",
  [
   "Obsidian para desktop",
   "Plano na nuvem ou autohospedado",
   "Licença MIT, nuvem US$ 15"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Obsidian",
   "Nuvem US$ 15",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Note Companion レビュー：Obsidian",
  [
   "デスクトップ版 Obsidian",
   "クラウドかセルフホスト",
   "MIT、クラウド月額 $15"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Obsidian",
   "クラウド $15",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Note Companion 评测：Obsidian 插件",
  [
   "桌面版 Obsidian",
   "云订阅或自托管",
   "MIT 许可，云端 $15"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Obsidian",
   "云端 $15",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Note Companion: إضافة Obsidian",
  [
   "Obsidian لسطح المكتب",
   "خطة سحابية أو استضافة ذاتية",
   "رخصة MIT، السحابة 15 $"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Obsidian",
   "السحابة 15 $",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Note Companion 리뷰: Obsidian 플러그인",
  [
   "데스크톱용 Obsidian",
   "클라우드 또는 셀프 호스팅",
   "MIT, 클라우드 월 $15"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Obsidian",
   "클라우드 $15",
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
        { label: labels[3], value: '3.6.55', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `note-companion-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `note-companion-review-hero-${lang}.png`)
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
