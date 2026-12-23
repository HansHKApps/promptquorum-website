#!/usr/bin/env node
// Hero generator for morphic-review (all 9 locales): title + 3 highlights + facts from apps/morphic.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Morphic: Self-Hosted AI Answer Engine",
  [
   "Cited answers from web search",
   "Ollama or cloud models",
   "Open source, Apache-2.0"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Docker · Self-hosted",
   "Free to self-host",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Morphic: KI-Antworten selbst hosten",
  [
   "Antworten mit Quellen aus der Websuche",
   "Ollama oder Cloud-Modelle",
   "Open Source, Apache-2.0"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Docker · Selbst gehostet",
   "Selbsthosting kostenlos",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Morphic: tu motor de respuestas con IA",
  [
   "Respuestas citadas desde la web",
   "Ollama o modelos en la nube",
   "Código abierto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Docker · Autoalojado",
   "Gratis para autoalojar",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Morphic : moteur de réponses IA",
  [
   "Réponses citées issues du web",
   "Ollama ou modèles cloud",
   "Open source, Apache-2.0"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Docker · Auto-hébergé",
   "Gratuit à auto-héberger",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Morphic：AI回答エンジン",
  [
   "Web検索の出典付き回答",
   "Ollamaやクラウドモデル",
   "オープンソース、Apache-2.0"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Docker・セルフホスト",
   "セルフホストは無料",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Morphic：自托管 AI 答案引擎",
  [
   "网页搜索，回答带引用",
   "Ollama 或云端模型",
   "开源，Apache-2.0"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Docker · 自托管",
   "自托管免费",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Morphic: respostas com IA no seu servidor",
  [
   "Respostas citadas da busca na web",
   "Ollama ou modelos na nuvem",
   "Código aberto, Apache-2.0"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Docker · Auto-hospedado",
   "Grátis para auto-hospedar",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Morphic: إجابات موثّقة",
  [
   "إجابات بمصادر من بحث الويب",
   "Ollama أو نماذج سحابية",
   "مفتوح المصدر، Apache-2.0"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Docker · استضافة ذاتية",
   "الاستضافة الذاتية مجانية",
   "Apache-2.0"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Morphic: AI 답변 엔진 셀프 호스팅",
  [
   "웹 검색 기반 출처 표기 답변",
   "Ollama 또는 클라우드 모델",
   "오픈소스, Apache-2.0"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Docker · 셀프 호스팅",
   "셀프 호스팅 무료",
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
        { label: labels[3], value: '1.12.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `morphic-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `morphic-review-hero-${lang}.png`)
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
