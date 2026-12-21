#!/usr/bin/env node
// Hero generator for indie-ingenuity-compass-review (all 9 locales): title + 3 highlights + facts from apps/indie-ingenuity-compass.ts.
// Needs the dev server: npx next dev --webpack --port 3476  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3476'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Indie Ingenuity Compass: Offline AI Apps",
  [
   "Runs on your computer",
   "Free Pocket edition",
   "Voice and hands-free options"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Memory"
  ],
  [
   "macOS · Windows",
   "Free to $39",
   "Proprietary",
   "8 GB and up"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Indie Ingenuity Compass: Offline-KI-Apps",
  [
   "Läuft auf Ihrem Rechner",
   "Kostenlose Pocket-Version",
   "Sprache und freihändig"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Speicher"
  ],
  [
   "macOS · Windows",
   "0 bis 39 $",
   "Proprietär",
   "ab 8 GB"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Indie Ingenuity Compass: IA sin conexión",
  [
   "Funciona en tu equipo",
   "Edición Pocket gratis",
   "Voz y manos libres"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Memoria"
  ],
  [
   "macOS · Windows",
   "Gratis a 39 USD",
   "Propietaria",
   "desde 8 GB"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Indie Ingenuity Compass : IA hors ligne",
  [
   "Tourne sur votre ordinateur",
   "Édition Pocket gratuite",
   "Voix et mains libres"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Mémoire"
  ],
  [
   "macOS · Windows",
   "0 à 39 $",
   "Propriétaire",
   "dès 8 Go"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Indie Ingenuity Compass：オフラインAI",
  [
   "手元のPCで実行",
   "無料のPocket版",
   "音声・ハンズフリー対応"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "メモリ"
  ],
  [
   "macOS · Windows",
   "無料～39ドル",
   "プロプライエタリ",
   "8 GB以上"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Indie Ingenuity Compass：离线 AI",
  [
   "在您的电脑上运行",
   "免费 Pocket 版",
   "支持语音和免手操作"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "内存"
  ],
  [
   "macOS · Windows",
   "免费至 $39",
   "专有",
   "8 GB 起"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Indie Ingenuity Compass: IA offline",
  [
   "Roda no seu computador",
   "Edição Pocket grátis",
   "Voz e uso sem as mãos"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Memória"
  ],
  [
   "macOS · Windows",
   "Grátis a US$ 39",
   "Proprietária",
   "a partir de 8 GB"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "Indie Ingenuity Compass: ذكاء دون اتصال",
  [
   "يعمل على حاسوبك",
   "نسخة Pocket مجانية",
   "صوت ودون يدين"
  ],
  [
   "المنصة",
   "السعر",
   "الترخيص",
   "الذاكرة"
  ],
  [
   "macOS · Windows",
   "مجاني حتى 39$",
   "احتكاري",
   "8 GB فأكثر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Indie Ingenuity Compass: 오프라인 AI",
  [
   "내 컴퓨터에서 실행",
   "무료 Pocket 버전",
   "음성·핸즈프리 지원"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "메모리"
  ],
  [
   "macOS · Windows",
   "무료~$39",
   "독점",
   "8 GB 이상"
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
        { label: labels[3], value: values[3], tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `indie-ingenuity-compass-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `indie-ingenuity-compass-review-hero-${lang}.png`)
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
