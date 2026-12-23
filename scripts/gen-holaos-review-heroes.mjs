#!/usr/bin/env node
// Hero generator for holaos-review (all 9 locales): title + 3 highlights + facts from apps/holaos.ts.
// Needs the dev server: npx next dev --webpack --port 3593  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3593'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "HolaOS Review: Benchmark Local Models",
  [
   "Runs open models via Ollama",
   "BenchClub grades the answers",
   "Free; license has extra conditions"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Free to start",
   "Modified Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "HolaOS Test: Lokale Modelle benchmarken",
  [
   "Offene Modelle via Ollama",
   "BenchClub bewertet die Antworten",
   "Gratis; Lizenz mit Zusatzbedingungen"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Kostenlos zum Start",
   "Modifizierte Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "HolaOS: benchmarks de modelos locales",
  [
   "Modelos abiertos con Ollama",
   "BenchClub califica las respuestas",
   "Gratis; licencia con condiciones"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "macOS · Windows · Linux",
   "Gratis al inicio",
   "Apache 2.0 modificada"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "HolaOS : benchmarks de modèles locaux",
  [
   "Modèles ouverts via Ollama",
   "BenchClub note les réponses",
   "Gratuit ; licence à conditions"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "macOS · Windows · Linux",
   "Gratuit au départ",
   "Apache 2.0 modifiée"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "HolaOS：ローカルモデルを評価",
  [
   "Ollamaでオープンモデル実行",
   "BenchClubが回答を採点",
   "無料。ライセンスに追加条件"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "macOS · Windows · Linux",
   "無料で開始",
   "改変Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "HolaOS 评测：本地模型基准测试",
  [
   "通过 Ollama 运行开放模型",
   "BenchClub 给回答打分",
   "免费；许可证有附加条件"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "macOS · Windows · Linux",
   "免费起步",
   "修改版 Apache 2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "HolaOS: benchmarks de modelos locais",
  [
   "Modelos abertos pelo Ollama",
   "BenchClub avalia as respostas",
   "Grátis; licença com condições"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "macOS · Windows · Linux",
   "Grátis para começar",
   "Apache 2.0 modificada"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة HolaOS: اختبار النماذج المحلية",
  [
   "نماذج مفتوحة عبر Ollama",
   "BenchClub يقيّم الإجابات",
   "مجاني؛ ترخيص بشروط إضافية"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "macOS · Windows · Linux",
   "مجاني للبدء",
   "Apache 2.0 معدَّل"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "HolaOS 리뷰: 로컬 모델 평가",
  [
   "Ollama로 오픈 모델 실행",
   "BenchClub가 답변 채점",
   "무료, 라이선스에 추가 조건"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "macOS · Windows · Linux",
   "무료로 시작",
   "수정 Apache 2.0"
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
        { label: labels[3], value: '0.2.5', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `holaos-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `holaos-review-hero-${lang}.png`)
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
