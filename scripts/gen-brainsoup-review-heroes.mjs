#!/usr/bin/env node
// Hero generator for brainsoup-review (all 9 locales): title + 3 highlights + facts from apps/brainsoup.ts.
// Needs the dev server: npx next dev --webpack --port 3461  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['BrainSoup Review: Agent Chat', ['Multi-agent chat for Windows', 'Cloud and Ollama, per the maker', 'From $5 a month'], ['Platform', 'Price', 'License', 'Version'], ['Windows', 'From $5/mo', 'Proprietary'], 'PromptQuorum Guide'],
  de: ['BrainSoup Test: Agenten-Chat', ['Multi-Agenten-Chat für Windows', 'Cloud und Ollama, laut Hersteller', 'Ab 5 $ im Monat'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows', 'Ab 5 $/Monat', 'Proprietär'], 'PromptQuorum Guide'],
  es: ['Reseña de BrainSoup: agentes', ['Chat multiagente para Windows', 'Nube y Ollama, según el desarrollador', 'Desde 5 $ al mes'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows', 'Desde 5 $/mes', 'Propietaria'], 'PromptQuorum Guide'],
  fr: ['Test de BrainSoup : agents', ['Chat multi-agents pour Windows', 'Cloud et Ollama, selon l’éditeur', 'Dès 5 $ par mois'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows', 'Dès 5 $/mois', 'Propriétaire'], 'PromptQuorum Guide'],
  ja: ['BrainSoupレビュー', ['Windows向けマルチエージェント', '開発元によるとクラウドとOllama', '月5ドルから'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Windows', '月5ドルから', '商用'], 'PromptQuorum Guide'],
  zh: ['BrainSoup 评测', ['Windows 多智能体聊天', '据开发者称支持云端和 Ollama', '每月 $5 起'], ['平台', '价格', '许可', '版本'], ['Windows', '$5/月起', '商业软件'], 'PromptQuorum Guide'],
  pt: ['Análise do BrainSoup: agentes', ['Chat multiagente para Windows', 'Nuvem e Ollama, segundo o desenvolvedor', 'A partir de US$ 5 por mês'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows', 'US$ 5/mês', 'Proprietária'], 'PromptQuorum Guide'],
  ar: ['مراجعة BrainSoup: الوكلاء', ['دردشة متعددة الوكلاء لنظام Windows', 'سحابة وOllama بحسب المطوّر', 'من 5 دولارات شهريًا'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Windows', 'من 5$ شهريًا', 'تجاري'], 'PromptQuorum Guide'],
  ko: ['BrainSoup 리뷰: 에이전트', ['Windows 멀티 에이전트 채팅', '개발사 설명: 클라우드·Ollama', '월 5달러부터'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows', '월 $5부터', '상용'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '1.31.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `brainsoup-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `brainsoup-review-hero-${lang}.png`)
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
