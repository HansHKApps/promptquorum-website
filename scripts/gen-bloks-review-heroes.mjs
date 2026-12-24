#!/usr/bin/env node
// Hero generator for bloks-review (all 9 locales): title + 3 highlights + facts from apps/bloks.ts.
// Needs the dev server: npx next dev --webpack --port 3481  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3481'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Bloks Review: AI Agent Team App', ['A team of AI agents on your PC', 'Cloud or local Ollama engines', 'Free app, FSL-1.1-MIT'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Win, Linux', 'Free app', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  de: ['Bloks Test: KI-Agenten-Team', ['KI-Agenten-Team auf Ihrem PC', 'Cloud- oder lokale Ollama-Engines', 'Gratis-App, FSL-1.1-MIT'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Win, Linux', 'Gratis-App', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de Bloks: equipo de agentes', ['Equipo de agentes IA en tu PC', 'Motores en la nube o Ollama local', 'App gratis, FSL-1.1-MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Win, Linux', 'App gratis', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  fr: ['Test de Bloks : équipe d’agents IA', ['Une équipe d’agents IA sur votre PC', 'Moteurs cloud ou Ollama local', 'Appli gratuite, FSL-1.1-MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Win, Linux', 'Appli gratuite', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  ja: ['Bloksレビュー：AIエージェントチーム', ['PC上でAIエージェントのチーム', 'クラウドかローカルOllama', '無料アプリ、FSL-1.1-MIT'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Mac/Win/Linux', '無料アプリ', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  zh: ['Bloks 评测：AI 智能体团队', ['在你的电脑上运行智能体团队', '云端或本地 Ollama 引擎', '免费应用，FSL-1.1-MIT'], ['平台', '价格', '许可', '版本'], ['Mac/Win/Linux', '免费应用', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do Bloks: equipe de agentes', ['Equipe de agentes de IA no PC', 'Nuvem ou Ollama local', 'App grátis, FSL-1.1-MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Win, Linux', 'App grátis', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة Bloks: فريق وكلاء ذكاء اصطناعي', ['فريق وكلاء ذكاء اصطناعي على حاسوبك', 'محركات سحابية أو Ollama محلي', 'تطبيق مجاني، FSL-1.1-MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Mac, Win, Linux', 'تطبيق مجاني', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
  ko: ['Bloks 리뷰: AI 에이전트 팀', ['내 PC의 AI 에이전트 팀', '클라우드 또는 로컬 Ollama', '무료 앱, FSL-1.1-MIT'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac/Win/Linux', '무료 앱', 'FSL-1.1-MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.3.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `bloks-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `bloks-review-hero-${lang}.png`)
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
