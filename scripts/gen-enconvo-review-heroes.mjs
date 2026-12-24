#!/usr/bin/env node
// Hero generator for enconvo-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/enconvo.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 65498  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:65498'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Enconvo Review: Desktop AI Assistant with Ollama, LM Studio and MLX Models', ['Mac, Windows and Linux assistant', 'Ollama, LM Studio, MLX, per maker', 'Cloud models and Sync too'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Windows, Linux', 'Free + licence', 'Closed'], 'PromptQuorum Guide'],
  de: ['Enconvo-Rezension: Desktop-KI-Assistent mit Ollama-, LM-Studio- und MLX-Modellen', ['Assistent für Mac, Windows, Linux', 'Ollama, LM Studio, MLX, laut Hersteller', 'Auch Cloud-Modelle und Sync'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Windows, Linux', 'Free + Lizenz', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test d’Enconvo : assistant IA de bureau avec modèles Ollama, LM Studio et MLX', ['Assistant Mac, Windows et Linux', 'Ollama, LM Studio, MLX selon l’éditeur', 'Aussi modèles cloud et Sync'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Windows, Linux', 'Free + licence', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de Enconvo: asistente de IA de escritorio con modelos de Ollama, LM Studio y MLX', ['Asistente para Mac, Windows y Linux', 'Ollama, LM Studio, MLX, según el fabricante', 'Además modelos en la nube y Sync'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Windows, Linux', 'Free + licencia', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do Enconvo: assistente de IA para desktop com modelos do Ollama, LM Studio e MLX', ['Assistente para Mac, Windows e Linux', 'Ollama, LM Studio, MLX, segundo o fabricante', 'Também modelos na nuvem e Sync'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Windows, Linux', 'Free + licença', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['Enconvoレビュー：Ollama・LM Studio・MLXのモデルを使えるデスクトップAIアシスタント', ['Mac・Windows・Linux対応', '提供元によるとOllama等に対応', 'クラウドモデルとSyncも'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac・Windows・Linux', 'Free＋ライセンス', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['Enconvo 评测：支持 Ollama、LM Studio 和 MLX 模型的桌面 AI 助手', ['支持 Mac、Windows、Linux', '据开发者称支持 Ollama 等', '另有云端模型和同步'], ['平台', '价格', '许可证', '版本'], ['Mac、Windows、Linux', 'Free + 许可', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة Enconvo: مساعد ذكاء اصطناعي لسطح المكتب بنماذج Ollama وLM Studio وMLX', ['مساعد لـ Mac وWindows وLinux', 'Ollama وLM Studio وMLX بحسب الشركة', 'ونماذج سحابية ومزامنة أيضًا'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac وWindows وLinux', 'Free + ترخيص', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['Enconvo 리뷰: Ollama, LM Studio, MLX 모델을 쓰는 데스크톱 AI 어시스턴트', ['Mac·Windows·Linux 지원', '개발사 설명: Ollama 등 지원', '클라우드 모델과 동기화도'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac·Windows·Linux', 'Free + 라이선스', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '2.5.23', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `enconvo-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `enconvo-review-hero-${lang}.png`)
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
