#!/usr/bin/env node
// Hero generator for vegaflow-review (all 9 locales): title + 3 highlights + facts from apps/vegaflow.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Vegaflow Review:|Private Voice Agent for Mac",
  [
   "Press Space, say it, it clicks",
   "Built-in model runs on your Mac",
   "macOS 26, Apple silicon"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "Closed source"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Vegaflow im Test:|Privater Sprachagent für den Mac",
  [
   "Leertaste, sprechen, es klickt",
   "Modell läuft auf Ihrem Mac",
   "macOS 26, Apple Silicon"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS 26",
   "Apple Silicon",
   "Closed Source"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Vegaflow:|Agente de voz privado para Mac",
  [
   "Pulsa espacio, habla y hace clic",
   "Modelo integrado en tu Mac",
   "macOS 26, Apple silicon"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "Código cerrado"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Vegaflow :|Agent vocal privé pour Mac",
  [
   "Espace, parlez, il clique",
   "Modèle intégré sur votre Mac",
   "macOS 26, Apple silicon"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "Code fermé"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Vegaflowレビュー：|Mac向け音声エージェント",
  [
   "スペースキーで話すと操作",
   "モデルはMac上で動作",
   "macOS 26以降が必要"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "クローズドソース"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Vegaflow 评测：|Mac 私密语音智能体",
  [
   "按空格键说话即可操作",
   "内置模型在 Mac 上运行",
   "macOS 26 或更高版本"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "闭源"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Vegaflow:|Agente de voz privado p/ Mac",
  [
   "Espaço, fale e ele clica",
   "Modelo integrado no seu Mac",
   "macOS 26, Apple silicon"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "Código fechado"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Vegaflow:|وكيل صوتي خاص",
  [
   "اضغط المسافة وتحدث فينقر",
   "النموذج المدمج يعمل على Mac",
   "macOS 26 أو أحدث"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "مغلق المصدر"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Vegaflow 리뷰:|Mac용 프라이빗 음성 에이전트",
  [
   "스페이스바로 말하면 조작",
   "내장 모델이 Mac에서 실행",
   "macOS 26 필요"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS 26",
   "Apple silicon",
   "비공개 소스"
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
        { label: labels[3], value: "0.2.11", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `vegaflow-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `vegaflow-review-hero-${lang}.png`)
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
