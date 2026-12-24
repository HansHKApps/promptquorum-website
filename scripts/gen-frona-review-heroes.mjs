#!/usr/bin/env node
// Hero generator for frona-review (all 9 locales): title + 3 highlights + facts from apps/frona.ts.
// Needs the dev server: npx next dev --webpack --port 3497  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3497'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Frona Review: Self-Hosted AI Agents', ['Self-hosted AI agent platform', 'Sandboxed agents on your server', 'Ollama or cloud models'], ['Platform', 'Setup', 'License', 'Version'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  de: ['Frona Test: Selbst gehostete KI-Agenten', ['Selbst gehostete Agenten-Plattform', 'Agenten in Sandboxes, Ihr Server', 'Ollama oder Cloud-Modelle'], ['Plattform', 'Einrichtung', 'Lizenz', 'Version'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  es: ['Reseña de Frona: agentes autoalojados', ['Plataforma de agentes autoalojada', 'Agentes en sandbox, tu servidor', 'Ollama o modelos en la nube'], ['Plataforma', 'Instalación', 'Licencia', 'Versión'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  fr: ['Test de Frona : agents IA auto-hébergés', ['Plateforme d’agents auto-hébergée', 'Agents en sandbox, votre serveur', 'Ollama ou modèles cloud'], ['Plateforme', 'Installation', 'Licence', 'Version'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  ja: ['Fronaレビュー：セルフホスト型AIエージェント', ['セルフホスト型エージェント基盤', 'サンドボックスで自前サーバー', 'Ollamaかクラウドモデル'], ['対応環境', '導入', 'ライセンス', 'バージョン'], ['Docker/Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  zh: ['Frona 评测：自托管 AI 智能体', ['自托管智能体平台', '沙箱运行，用你的服务器', 'Ollama 或云端模型'], ['平台', '部署', '许可', '版本'], ['Docker/Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  pt: ['Análise do Frona: agentes auto-hospedados', ['Plataforma de agentes auto-hospedada', 'Agentes em sandbox, seu servidor', 'Ollama ou modelos na nuvem'], ['Plataforma', 'Instalação', 'Licença', 'Versão'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  ar: ['مراجعة Frona: وكلاء مستضافون ذاتياً', ['منصة وكلاء مستضافة ذاتياً', 'وكلاء في بيئة معزولة على خادمك', 'Ollama أو نماذج سحابية'], ['المنصة', 'التثبيت', 'الرخصة', 'الإصدار'], ['Docker, Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
  ko: ['Frona 리뷰: 셀프호스팅 AI 에이전트', ['셀프호스팅 에이전트 플랫폼', '샌드박스, 내 서버에서 실행', 'Ollama 또는 클라우드'], ['플랫폼', '설치', '라이선스', '버전'], ['Docker/Linux', 'Docker Compose', 'BSL 1.1'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: 'v2026.12.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `frona-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `frona-review-hero-${lang}.png`)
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
