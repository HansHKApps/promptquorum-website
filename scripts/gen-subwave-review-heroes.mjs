#!/usr/bin/env node
// Hero generator for subwave-review (all 9 locales): title + 3 highlights + facts from apps/subwave.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "SUB/WAVE Review: Radio With an AI DJ",
  [
   "One shared stream",
   "AI DJ picks and talks",
   "Local or cloud models"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "Free, paid extras optional",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "SUB/WAVE Test: Radio mit KI-DJ",
  [
   "Ein gemeinsamer Stream",
   "KI-DJ wählt und spricht",
   "Lokale oder Cloud-Modelle"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "Kostenlos, Extras optional",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "SUB/WAVE: radio propia con DJ de IA",
  [
   "Una emisión compartida",
   "El DJ elige y habla",
   "Modelos locales o en la nube"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "Gratis, extras opcionales",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "SUB/WAVE : radio perso avec DJ IA",
  [
   "Un flux partagé",
   "Le DJ choisit et parle",
   "Modèles locaux ou cloud"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "Gratuit, extras facultatifs",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "SUB/WAVEレビュー：AI DJ",
  [
   "全員が同じ放送を聴く",
   "AI DJが選曲して話す",
   "ローカルもクラウドも可"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "無料（追加は任意）",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "SUB/WAVE 评测：AI DJ 电台",
  [
   "共享一条电台流",
   "AI DJ 选歌并串词",
   "模型可本地或云端"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "免费，附加项可选",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "SUB/WAVE: rádio própria com DJ de IA",
  [
   "Uma transmissão compartilhada",
   "DJ de IA escolhe e fala",
   "Modelos locais ou na nuvem"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "Grátis, extras opcionais",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة SUB/WAVE: راديو بـ DJ ذكي",
  [
   "بث مشترك واحد",
   "DJ ذكي يختار ويتحدث",
   "نماذج محلية أو سحابية"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "مجاني، الإضافات اختيارية",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "SUB/WAVE 리뷰: AI DJ 라디오",
  [
   "하나의 공유 스트림",
   "AI DJ가 곡 선택과 멘트",
   "로컬·클라우드 모델"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · Desktop · iOS · Android",
   "무료, 추가 기능은 선택",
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
        { label: labels[3], value: '1.39.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `subwave-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `subwave-review-hero-${lang}.png`)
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
