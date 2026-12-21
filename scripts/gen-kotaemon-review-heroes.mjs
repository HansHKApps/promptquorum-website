#!/usr/bin/env node
// Hero generator for kotaemon-review (all 9 locales): title + 3 highlights + facts from apps/kotaemon.ts.
// Needs the dev server: npx next dev --webpack --port 3475  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3475'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Kotaemon Review: Chat With Your Documents",
  [
   "Answers with citations",
   "Local or cloud models",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Kotaemon Test: Chat mit eigenen Dokumenten",
  [
   "Antworten mit Quellen",
   "Lokale oder Cloud-Modelle",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Kotaemon: chatea con tus documentos",
  [
   "Respuestas con citas",
   "Modelos locales o nube",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Kotaemon : discutez avec vos documents",
  [
   "Réponses avec citations",
   "Modèles locaux ou cloud",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Kotaemonレビュー：文書と会話する",
  [
   "出典付きの回答",
   "ローカル・クラウド対応",
   "オープンソース"
  ],
  [
   "対応環境",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Kotaemon 评测：与文档对话",
  [
   "带引用的回答",
   "本地或云端模型",
   "开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Kotaemon: converse com seus documentos",
  [
   "Respostas com citações",
   "Modelos locais ou nuvem",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "Grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "Kotaemon: محادثة مع مستنداتك",
  [
   "إجابات مع مراجع",
   "نماذج محلية أو سحابية",
   "مفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Kotaemon: 내 문서와 대화하기",
  [
   "출처가 달린 답변",
   "로컬·클라우드 지원",
   "오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · macOS · Linux · Windows",
   "무료",
   "Apache-2.0"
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
        { label: labels[3], value: '0.12.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `kotaemon-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kotaemon-review-hero-${lang}.png`)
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
