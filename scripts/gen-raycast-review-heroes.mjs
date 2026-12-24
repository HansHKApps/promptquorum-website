#!/usr/bin/env node
// Hero generator for raycast-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/raycast.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3479  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3479'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Raycast Review: AI Chat, AI Commands and Ollama Models in a Mac Launcher', ['Quick AI, AI Chat, AI Commands', 'Ollama models on Pro, per maker', 'Cloud models and dictation too'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Windows', 'Free + Pro', 'Closed'], 'PromptQuorum Guide'],
  de: ['Raycast-Rezension: KI-Chat, KI-Befehle und Ollama-Modelle in einem Mac-Launcher', ['Quick AI, AI Chat, AI Commands', 'Ollama-Modelle in Pro, laut Hersteller', 'Auch Cloud-Modelle und Diktat'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Windows', 'Free + Pro', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Raycast : chat IA, commandes IA et modèles Ollama dans un lanceur pour Mac', ['Quick AI, AI Chat, AI Commands', 'Modèles Ollama en Pro, selon l’éditeur', 'Aussi modèles cloud et dictée'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Windows', 'Free + Pro', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de Raycast: chat de IA, comandos de IA y modelos de Ollama en un lanzador para Mac', ['Quick AI, AI Chat, AI Commands', 'Modelos de Ollama en Pro, según el fabricante', 'Además modelos en la nube y dictado'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Windows', 'Free + Pro', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do Raycast: chat de IA, comandos de IA e modelos do Ollama em um lançador para Mac', ['Quick AI, AI Chat, AI Commands', 'Modelos do Ollama no Pro, segundo o fabricante', 'Também modelos na nuvem e ditado'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Windows', 'Free + Pro', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['Raycastレビュー：AIチャット、AIコマンド、Ollamaモデルを使えるMac用ランチャー', ['Quick AI・AI Chat・AI Commands', '提供元によるとProでOllama', 'クラウドモデルと音声入力も'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac・Windows', 'Free＋Pro', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['Raycast 评测：Mac 启动器中的 AI 聊天、AI 命令和 Ollama 模型', ['Quick AI、AI Chat、AI Commands', '据开发者介绍 Pro 可用 Ollama', '另有云端模型和听写'], ['平台', '价格', '许可证', '版本'], ['Mac、Windows', 'Free + Pro', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة Raycast: دردشة ذكاء اصطناعي وأوامر ونماذج Ollama داخل مشغّل تطبيقات لـ Mac', ['Quick AI وAI Chat وAI Commands', 'نماذج Ollama في Pro بحسب الشركة', 'ونماذج سحابية وإملاء أيضًا'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac وWindows', 'Free + Pro', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['Raycast 리뷰: Mac 런처에서 쓰는 AI 채팅, AI 명령, Ollama 모델', ['Quick AI·AI Chat·AI Commands', '개발사 설명: Pro에서 Ollama', '클라우드 모델과 받아쓰기도'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac·Windows', 'Free + Pro', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '2.18', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `raycast-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `raycast-review-hero-${lang}.png`)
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
