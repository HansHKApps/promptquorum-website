#!/usr/bin/env node
// Hero generator for immersive-translate-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/immersive-translate.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3517  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3517'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Immersive Translate Review: Browser Translator with Cloud Engines and an Ollama Option', ['Bilingual pages, PDFs, subtitles', 'Ollama setup documented, per maker', 'Local Translation for Pro and Max'], ['Platform', 'Price', 'License', 'Version'], ['Browsers, iOS, Android', 'Free + Pro', 'Closed'], 'PromptQuorum Guide'],
  de: ['Immersive-Translate-Rezension: Browser-Übersetzer mit Cloud-Engines und Ollama-Option', ['Zweisprachige Seiten, PDFs, Untertitel', 'Ollama-Setup dokumentiert, laut Hersteller', 'Local Translation für Pro und Max'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Browser, iOS, Android', 'Free + Pro', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test d’Immersive Translate : traducteur de navigateur avec moteurs cloud et option Ollama', ['Pages, PDF, sous-titres bilingues', 'Ollama documenté, selon l’éditeur', 'Local Translation pour Pro et Max'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Navigateurs, iOS, Android', 'Free + Pro', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de Immersive Translate: traductor de navegador con motores en la nube y opción de Ollama', ['Páginas, PDF y subtítulos bilingües', 'Ollama documentado, según el fabricante', 'Local Translation para Pro y Max'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Navegadores, iOS, Android', 'Free + Pro', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do Immersive Translate: tradutor de navegador com motores na nuvem e opção de Ollama', ['Páginas, PDFs e legendas bilíngues', 'Ollama documentado, segundo o fabricante', 'Local Translation para Pro e Max'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Navegadores, iOS, Android', 'Free + Pro', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['Immersive Translateレビュー：クラウドエンジンとOllamaの選択肢を持つブラウザ翻訳', ['対訳のページ・PDF・字幕', '提供元によるとOllama設定を文書化', 'Pro・MaxにLocal Translation'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['ブラウザ・iOS・Android', 'Free＋Pro', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['Immersive Translate 评测：带云端引擎和 Ollama 选项的浏览器翻译', ['双语网页、PDF、字幕', '据开发者介绍有 Ollama 设置', 'Pro 和 Max 提供 Local Translation'], ['平台', '价格', '许可证', '版本'], ['浏览器、iOS、Android', 'Free + Pro', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة Immersive Translate: مترجم للمتصفح بمحركات سحابية وخيار Ollama', ['صفحات وPDF وترجمات ثنائية اللغة', 'إعداد Ollama موثّق بحسب الشركة', 'Local Translation لـ Pro وMax'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['المتصفحات وiOS وAndroid', 'Free + Pro', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['Immersive Translate 리뷰: 클라우드 엔진과 Ollama 옵션을 갖춘 브라우저 번역기', ['이중 언어 페이지·PDF·자막', '개발사 설명: Ollama 설정 문서화', 'Pro·Max용 Local Translation'], ['플랫폼', '가격', '라이선스', '버전'], ['브라우저·iOS·Android', 'Free + Pro', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '1.36.6', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `immersive-translate-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `immersive-translate-review-hero-${lang}.png`)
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
