#!/usr/bin/env node
// Hero generator for mercury-cli-review (all 9 locales): title + 3 highlights + facts from apps/mercury-cli.ts.
// Needs the dev server: npx next dev --webpack --port 3482  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3482'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Mercury CLI Review:|Open-Source Terminal Coding Agent",
  [
   "85 providers or local models",
   "Built-in llama.cpp engine",
   "macOS, Linux and Windows"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "Free"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Mercury CLI im Test:|Open-Source-Coding-Agent fürs Terminal",
  [
   "85 Anbieter oder lokale Modelle",
   "Eingebaute llama.cpp-Engine",
   "macOS, Linux und Windows"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "Kostenlos"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Reseña de Mercury CLI:|Agente de código para la terminal",
  [
   "85 proveedores o modelos locales",
   "Motor llama.cpp integrado",
   "macOS, Linux y Windows"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "Gratis"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Test de Mercury CLI :|Agent de code pour terminal",
  [
   "85 fournisseurs ou modèles locaux",
   "Moteur llama.cpp intégré",
   "macOS, Linux et Windows"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "Gratuit"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Mercury CLIレビュー：|ターミナル用コーディングエージェント",
  [
   "85プロバイダーかローカルモデル",
   "内蔵llama.cppエンジン",
   "macOS・Linux・Windows"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "無料"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Mercury CLI 评测：|开源终端编程智能体",
  [
   "85 个提供商或本地模型",
   "内置 llama.cpp 引擎",
   "支持 macOS、Linux、Windows"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "免费"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Análise do Mercury CLI:|Agente de código para terminal",
  [
   "85 provedores ou modelos locais",
   "Motor llama.cpp integrado",
   "macOS, Linux e Windows"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "Grátis"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Mercury CLI:|وكيل برمجة",
  [
   "85 مزوّدًا أو نماذج محلية",
   "محرك llama.cpp مدمج",
   "macOS · Linux · Windows"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "مجاني"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Mercury CLI 리뷰:|오픈소스 터미널 코딩 에이전트",
  [
   "85개 제공업체 또는 로컬 모델",
   "내장 llama.cpp 엔진",
   "macOS·Linux·Windows"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "v1.1.10",
   "Apache-2.0",
   "무료"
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
        { label: labels[3], value: "1.1.10", tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `mercury-cli-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `mercury-cli-review-hero-${lang}.png`)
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
