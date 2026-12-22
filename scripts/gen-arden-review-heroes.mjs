#!/usr/bin/env node
// Hero generator for arden-review (all 9 locales): title + 3 highlights + facts from apps/arden.ts.
// Needs the dev server: npx next dev --webpack --port 3484  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3484'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Arden Review:|Open-Source Mac AI Assistant",
  [
   "Free Apache-2.0 Mac assistant",
   "Models via your ChatGPT plan",
   "Local llama.cpp documented"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Arden im Test:|KI-Assistent für den Mac",
  [
   "Kostenlos, Apache-2.0, für Mac",
   "Modelle über ChatGPT-Tarif",
   "Lokales llama.cpp dokumentiert"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Arden:|Asistente de IA para Mac",
  [
   "Gratis, Apache-2.0, para Mac",
   "Modelos con plan de ChatGPT",
   "llama.cpp local documentado"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test d’Arden :|Assistant IA pour Mac",
  [
   "Gratuit, Apache-2.0, sur Mac",
   "Modèles via offre ChatGPT",
   "llama.cpp local documenté"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Ardenレビュー：|Mac向けAIアシスタント",
  [
   "無料、Apache-2.0",
   "ChatGPTプランで利用",
   "ローカルllama.cpp記載"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Arden 评测：|Mac 开源 AI 助理",
  [
   "免费，Apache-2.0",
   "通过 ChatGPT 套餐调用",
   "记载本地 llama.cpp"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Arden:|Assistente de IA no Mac",
  [
   "Grátis, Apache-2.0, para Mac",
   "Modelos pelo plano ChatGPT",
   "llama.cpp local documentado"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac",
   "Grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Arden:|مساعد Mac الذكي",
  [
   "مجاني برخصة Apache-2.0",
   "النماذج عبر خطة ChatGPT",
   "نموذج llama.cpp محلي موثَّق"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Arden 리뷰:|Mac용 AI 비서",
  [
   "무료 Apache-2.0",
   "ChatGPT 요금제로 호출",
   "로컬 llama.cpp 문서화"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac",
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
      title: title.replace('|', ' '),
      ...(title.includes('|') ? { titleLines: title.split('|') } : {}),
      highlights,
      facts: [
        { label: labels[0], value: values[0], tone: TONES[0] },
        { label: labels[1], value: values[1], tone: TONES[1] },
        { label: labels[2], value: values[2], tone: TONES[2] },
        { label: labels[3], value: "2.8.2", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `arden-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `arden-review-hero-${lang}.png`)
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
