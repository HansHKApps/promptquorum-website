#!/usr/bin/env node
// Hero generator for kerlig-review (all 9 locales). Same poster style as amuse-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/kerlig.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Kerlig Review: Mac Writing and Chat App with Ollama, LM Studio and Apple Foundation Models', ['Hotkey writing and chat on Mac', 'Ollama, LM Studio, Apple models, per maker', 'Cloud models with your own keys'], ['Platform', 'Price', 'License', 'Version'], ['Mac', 'One-time', 'Closed'], 'PromptQuorum Guide'],
  de: ['Kerlig-Rezension: Schreib- und Chat-App für den Mac mit Ollama, LM Studio und Apple Foundation Models', ['Schreiben und Chat per Tastenkürzel', 'Ollama, LM Studio, Apple-Modelle laut Hersteller', 'Cloud-Modelle mit eigenen Schlüsseln'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac', 'Einmalig', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Kerlig : appli d’écriture et de chat pour Mac avec Ollama, LM Studio et Apple Foundation Models', ['Écriture et chat par raccourci', 'Ollama, LM Studio, Apple selon l’éditeur', 'Modèles cloud avec vos clés'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac', 'Unique', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de Kerlig: app de escritura y chat para Mac con Ollama, LM Studio y Apple Foundation Models', ['Escritura y chat con atajo', 'Ollama, LM Studio, Apple, según el fabricante', 'Modelos en la nube con tus claves'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac', 'Pago único', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do Kerlig: app de escrita e chat para Mac com Ollama, LM Studio e Apple Foundation Models', ['Escrita e chat por atalho', 'Ollama, LM Studio, Apple, segundo o fabricante', 'Modelos na nuvem com suas chaves'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac', 'Pagamento único', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['Kerligレビュー：OllamaとLM Studioを使えるMac用の文章作成・チャットアプリ', ['ホットキーで文章作成とチャット', '提供元によるとOllama・LM Studio', '自分のキーでクラウドモデルも'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac', '買い切り', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['Kerlig 评测：支持 Ollama 和 LM Studio 的 Mac 写作与聊天应用', ['快捷键写作与聊天', '据开发者介绍支持 Ollama', '自有密钥使用云端模型'], ['平台', '价格', '许可证', '版本'], ['Mac', '一次性', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة Kerlig: تطبيق كتابة ودردشة لنظام Mac مع Ollama وLM Studio', ['كتابة ودردشة باختصار على Mac', 'Ollama وLM Studio بحسب الشركة', 'نماذج سحابية بمفاتيحك'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac', 'مرة واحدة', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['Kerlig 리뷰: Ollama와 LM Studio를 쓰는 Mac 글쓰기·채팅 앱', ['단축키로 글쓰기와 채팅', '개발사 설명: Ollama·LM Studio', '본인 키로 클라우드 모델도'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac', '1회 결제', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '2.13.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `kerlig-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `kerlig-review-hero-${lang}.png`)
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
