#!/usr/bin/env node
// Hero generator for kady-review (all 9 locales): title + 3 highlights + facts from apps/kady.ts.
// Needs the dev server: npx next dev --webpack --port 3581  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3581'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": [
  "Kady Review: Open-Source AI Research Assistant",
  [
   "Lab notebook and provenance log",
   "Ollama or hosted models",
   "Free, MIT, beta"
  ],
  [
   "Platform",
   "Price",
   "License",
   "Version"
  ],
  [
   "Node.js · Ollama",
   "Free app",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "de": [
  "Kady Test: Open-Source-KI-Forschungsassistent",
  [
   "Laborjournal und Herkunftsprotokoll",
   "Ollama oder gehostete Modelle",
   "Kostenlos, MIT, Beta"
  ],
  [
   "Plattform",
   "Preis",
   "Lizenz",
   "Version"
  ],
  [
   "Node.js · Ollama",
   "Kostenlose App",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "es": [
  "Kady: asistente de investigación con IA",
  [
   "Cuaderno de laboratorio y procedencia",
   "Ollama o modelos alojados",
   "Gratis, MIT, beta"
  ],
  [
   "Plataforma",
   "Precio",
   "Licencia",
   "Versión"
  ],
  [
   "Node.js · Ollama",
   "App gratuita",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "fr": [
  "Kady : assistant de recherche IA open source",
  [
   "Cahier de labo et traçabilité",
   "Ollama ou modèles hébergés",
   "Gratuit, MIT, bêta"
  ],
  [
   "Plateforme",
   "Prix",
   "Licence",
   "Version"
  ],
  [
   "Node.js · Ollama",
   "Application gratuite",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ja": [
  "Kadyレビュー：研究支援AI",
  [
   "ラボノートと来歴記録",
   "Ollamaまたはホスト型モデル",
   "無料、MIT、ベータ版"
  ],
  [
   "対応",
   "料金",
   "ライセンス",
   "バージョン"
  ],
  [
   "Node.js · Ollama",
   "無料アプリ",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "zh": [
  "Kady 评测：开源 AI 研究助手",
  [
   "实验笔记与来源记录",
   "Ollama 或托管模型",
   "免费，MIT，测试版"
  ],
  [
   "平台",
   "价格",
   "许可证",
   "版本"
  ],
  [
   "Node.js · Ollama",
   "免费应用",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "pt": [
  "Kady: assistente de pesquisa com IA",
  [
   "Caderno de laboratório e proveniência",
   "Ollama ou modelos hospedados",
   "Grátis, MIT, beta"
  ],
  [
   "Plataforma",
   "Preço",
   "Licença",
   "Versão"
  ],
  [
   "Node.js · Ollama",
   "App gratuito",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ar": [
  "مراجعة Kady للبحث العلمي",
  [
   "دفتر مختبر وسجل مصدر",
   "Ollama أو نماذج مستضافة",
   "مجاني، MIT، تجريبي"
  ],
  [
   "المنصة",
   "السعر",
   "الرخصة",
   "الإصدار"
  ],
  [
   "Node.js · Ollama",
   "تطبيق مجاني",
   "MIT"
  ],
  "PromptQuorum Guide"
 ],
 "ko": [
  "Kady 리뷰: 연구 어시스턴트",
  [
   "실험 노트와 출처 기록",
   "Ollama 또는 호스팅 모델",
   "무료, MIT, 베타"
  ],
  [
   "플랫폼",
   "가격",
   "라이선스",
   "버전"
  ],
  [
   "Node.js · Ollama",
   "무료 앱",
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
        { label: labels[3], value: '0.15.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(lang)) continue
    const webpPath = path.join(IMAGES_DIR, `kady-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kady-review-hero-${lang}.png`)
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
