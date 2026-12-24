#!/usr/bin/env node
// Hero generator for thunderai-review (all 9 locales). Same poster style as keeploop-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/thunderai.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['ThunderAI Review: A Thunderbird Add-on for AI Email Help with Cloud or Local Models', ['Reply, summarize, translate, tag', 'ChatGPT, Gemini, Claude or Ollama', 'Free, GPL-3.0'], ['Platform', 'Price', 'License', 'Version'], ['Thunderbird', 'Free', 'GPL-3.0'], 'PromptQuorum Guide'],
  de: ['ThunderAI-Rezension: Thunderbird-Add-on für KI-Hilfe bei E-Mails mit Cloud- oder lokalen Modellen', ['Antworten, zusammenfassen, übersetzen', 'ChatGPT, Gemini, Claude oder Ollama', 'Kostenlos, GPL-3.0'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Thunderbird', 'Gratis', 'GPL-3.0'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de ThunderAI : un module Thunderbird pour l’aide de l’IA sur vos e-mails, avec des modèles cloud ou locaux', ['Répondre, résumer, traduire, étiqueter', 'ChatGPT, Gemini, Claude ou Ollama', 'Gratuit, GPL-3.0'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Thunderbird', 'Gratuit', 'GPL-3.0'], 'Guide PromptQuorum'],
  es: ['Reseña de ThunderAI: un complemento de Thunderbird para ayuda de IA con el correo, con modelos en la nube o locales', ['Responder, resumir, traducir, etiquetar', 'ChatGPT, Gemini, Claude u Ollama', 'Gratis, GPL-3.0'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Thunderbird', 'Gratis', 'GPL-3.0'], 'Guía de PromptQuorum'],
  pt: ['Análise do ThunderAI: complemento do Thunderbird para ajuda de IA com e-mails, com modelos na nuvem ou locais', ['Responder, resumir, traduzir, etiquetar', 'ChatGPT, Gemini, Claude ou Ollama', 'Grátis, GPL-3.0'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Thunderbird', 'Grátis', 'GPL-3.0'], 'Guia PromptQuorum'],
  ja: ['ThunderAIレビュー：クラウドでもローカルでも使えるThunderbird用AIメールアドオン', ['返信・要約・翻訳・タグ付け', 'ChatGPT・Gemini・Claude・Ollama', '無料、GPL-3.0'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Thunderbird', '無料', 'GPL-3.0'], 'PromptQuorumガイド'],
  zh: ['ThunderAI 评测：可连接云端或本地模型的 Thunderbird AI 邮件附加组件', ['回复、总结、翻译、打标签', 'ChatGPT、Gemini、Claude 或 Ollama', '免费，GPL-3.0'], ['平台', '价格', '许可证', '版本'], ['Thunderbird', '免费', 'GPL-3.0'], 'PromptQuorum 指南'],
  ar: ['مراجعة ThunderAI: إضافة Thunderbird لمساعدة الذكاء الاصطناعي في البريد بنماذج سحابية أو محلية', ['الرد والتلخيص والترجمة والوسوم', 'ChatGPT أو Gemini أو Claude أو Ollama', 'مجاني، GPL-3.0'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Thunderbird', 'مجاني', 'GPL-3.0'], 'دليل PromptQuorum'],
  ko: ['ThunderAI 리뷰: 클라우드 또는 로컬 모델로 이메일에 AI를 쓰는 Thunderbird 부가 기능', ['답장·요약·번역·태그 지정', 'ChatGPT·Gemini·Claude·Ollama', '무료, GPL-3.0'], ['플랫폼', '가격', '라이선스', '버전'], ['Thunderbird', '무료', 'GPL-3.0'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '5.3.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `thunderai-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `thunderai-review-hero-${lang}.png`)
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
