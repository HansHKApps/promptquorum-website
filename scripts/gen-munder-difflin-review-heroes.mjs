#!/usr/bin/env node
// Hero generator for munder-difflin-review (all 9 locales): title + 3 highlights + facts from apps/munder-difflin.ts.
// Needs the dev server: npx next dev --webpack --port 3931  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3931'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Munder Difflin Review: AI Agent Office', ['Runs your coding CLIs as a team', 'Local models optional (Ollama)', 'Free MIT-licensed Classic edition'], ['Platform', 'Price', 'License', 'Version'], ['macOS · Windows · Linux', 'Free; paid plans', 'MIT'], 'PromptQuorum Guide'],
  de: ['Munder Difflin Test: KI-Agenten-Büro', ['Coding-CLIs als Team', 'Lokale Modelle optional', 'Kostenlos, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['macOS · Windows · Linux', 'Kostenlos; Bezahlpläne', 'MIT'], 'PromptQuorum Guide'],
  es: ['Munder Difflin: oficina de agentes IA', ['Tus CLI de código, en equipo', 'Modelos locales opcionales', 'Gratis, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['macOS · Windows · Linux', 'Gratis; planes de pago', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Munder Difflin : bureau d’agents IA', ['Vos CLI de code en équipe', 'Modèles locaux en option', 'Gratuit, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['macOS · Windows · Linux', 'Gratuit ; plans payants', 'MIT'], 'PromptQuorum Guide'],
  ja: ['Munder Difflin：AIエージェントのオフィス', ['CLIエージェントをチーム化', 'ローカルモデルは任意', '無料・MITライセンス'], ['対応', '料金', 'ライセンス', 'バージョン'], ['macOS · Windows · Linux', '無料・有料プランあり', 'MIT'], 'PromptQuorum Guide'],
  zh: ['Munder Difflin 评测：AI 智能体办公室', ['命令行智能体组成团队', '本地模型可选', '免费，MIT 许可证'], ['平台', '价格', '许可证', '版本'], ['macOS · Windows · Linux', '免费，另有付费方案', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Munder Difflin: escritório de agentes IA', ['Suas CLIs de código em equipe', 'Modelos locais opcionais', 'Grátis, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['macOS · Windows · Linux', 'Grátis; planos pagos', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة Munder Difflin: مكتب وكلاء الذكاء الاصطناعي', ['أدوات البرمجة كفريق واحد', 'نماذج محلية اختيارية', 'مجاني، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['macOS · Windows · Linux', 'مجاني؛ خطط مدفوعة', 'MIT'], 'PromptQuorum Guide'],
  ko: ['Munder Difflin 리뷰: AI 에이전트 오피스', ['코딩 CLI를 하나의 팀으로', '로컬 모델은 선택 사항', '무료, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['macOS · Windows · Linux', '무료, 유료 플랜 있음', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.6.5', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `munder-difflin-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `munder-difflin-review-hero-${lang}.png`)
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
