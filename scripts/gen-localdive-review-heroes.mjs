#!/usr/bin/env node
// Hero generator for localdive-review (all 9 locales): title + 3 highlights + facts from apps/localdive.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "localdive Review:|Local Voice Agent for Your PC",
  [
   "Listens, looks, points and clicks",
   "Models run on your computer",
   "Free and open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Mac, Windows, Linux",
   "Free",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "localdive im Test:|Lokaler Sprachagent für Ihren PC",
  [
   "Hört zu, schaut, zeigt und klickt",
   "Modelle laufen auf Ihrem Rechner",
   "Kostenlos und Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Mac, Windows, Linux",
   "Kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de localdive:|Agente de voz local para tu PC",
  [
   "Escucha, mira, señala y hace clic",
   "Modelos en tu propio equipo",
   "Gratis y de código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Mac, Windows, Linux",
   "Gratis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de localdive :|Agent vocal local pour votre PC",
  [
   "Écoute, regarde, pointe et clique",
   "Modèles sur votre ordinateur",
   "Gratuit et open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Mac, Windows, Linux",
   "Gratuit",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "localdiveレビュー：|PC向けローカル音声エージェント",
  [
   "聞いて、見て、指して、クリック",
   "モデルは自分のPCで動作",
   "無料OSS、Apache-2.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Mac、Windows、Linux",
   "無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "localdive 评测：|电脑的本地语音智能体",
  [
   "能听、能看、能指、能点",
   "模型运行在你的电脑上",
   "免费开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Mac、Windows、Linux",
   "免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do localdive:|Agente de voz local para seu PC",
  [
   "Ouve, olha, aponta e clica",
   "Modelos no seu computador",
   "Grátis e open source, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Mac, Windows, Linux",
   "Grátis",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة localdive:|وكيل صوتي محلي",
  [
   "يستمع ويرى ويشير وينقر",
   "النماذج تعمل على حاسوبك",
   "مجاني ومفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Mac وWindows وLinux",
   "مجاني",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "localdive 리뷰:|PC용 로컬 음성 에이전트",
  [
   "듣고, 보고, 가리키고, 클릭",
   "모델은 내 컴퓨터에서 실행",
   "무료 오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Mac, Windows, Linux",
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
        { label: labels[3], value: "0.2.5", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `localdive-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `localdive-review-hero-${lang}.png`)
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
