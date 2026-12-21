#!/usr/bin/env node
// Hero generator for bolt-diy-review (all 9 locales): title + 3 highlights + facts from apps/bolt-diy.ts.
// Needs the dev server: npx next dev --webpack --port 3472  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3472'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ["bolt.diy Review: AI App Builder With Local Models", ["Prompts to web apps", "Cloud or local models", "Open source, MIT"], ["Platform", "Price", "License", "Version"], ["Windows · macOS · Linux", "Free", "MIT"], "PromptQuorum Guide"],
 de: ["bolt.diy Test: KI-App-Builder mit lokalen Modellen", ["Web-Apps aus Prompts", "Cloud oder lokale Modelle", "Open Source, MIT"], ["Plattform", "Preis", "Lizenz", "Version"], ["Windows · macOS · Linux", "Kostenlos", "MIT"], "PromptQuorum Guide"],
 es: ["bolt.diy: apps con IA y modelos locales", ["Apps web desde prompts", "Modelos en la nube o locales", "Código abierto, MIT"], ["Plataforma", "Precio", "Licencia", "Versión"], ["Windows · macOS · Linux", "Gratis", "MIT"], "PromptQuorum Guide"],
 fr: ["bolt.diy : apps par IA et modèles locaux", ["Apps web par prompt", "Modèles cloud ou locaux", "Open source, MIT"], ["Plateforme", "Prix", "Licence", "Version"], ["Windows · macOS · Linux", "Gratuit", "MIT"], "PromptQuorum Guide"],
 ja: ["bolt.diy：ローカルLLM対応のAIアプリ作成", ["プロンプトでWebアプリ", "クラウドもローカルも", "オープンソース（MIT）"], ["対応環境", "料金", "ライセンス", "バージョン"], ["Windows · macOS · Linux", "無料", "MIT"], "PromptQuorum Guide"],
 zh: ["bolt.diy：支持本地模型的 AI 应用生成器", ["提示词生成网页应用", "云端或本地模型", "开源，MIT"], ["平台", "价格", "许可证", "版本"], ["Windows · macOS · Linux", "免费", "MIT"], "PromptQuorum Guide"],
 pt: ["bolt.diy: apps com IA e modelos locais", ["Apps web por prompt", "Modelos na nuvem ou locais", "Código aberto, MIT"], ["Plataforma", "Preço", "Licença", "Versão"], ["Windows · macOS · Linux", "Grátis", "MIT"], "PromptQuorum Guide"],
 ar: ["bolt.diy: بناء تطبيقات ويب بنماذج محلية", ["تطبيقات ويب من الأوامر", "نماذج سحابية أو محلية", "مفتوح المصدر، MIT"], ["المنصة", "السعر", "الترخيص", "الإصدار"], ["Windows · macOS · Linux", "مجاني", "MIT"], "PromptQuorum Guide"],
 ko: ["bolt.diy: 로컬 모델 지원 AI 앱 빌더", ["프롬프트로 웹 앱 제작", "클라우드 또는 로컬 모델", "오픈소스, MIT"], ["플랫폼", "가격", "라이선스", "버전"], ["Windows · macOS · Linux", "무료", "MIT"], "PromptQuorum Guide"],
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
        { label: labels[3], value: '1.0.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `bolt-diy-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `bolt-diy-review-hero-${lang}.png`)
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
