#!/usr/bin/env node
// Hero generator for davinci-resolve-studio-review (all 9 locales). Same poster style as keeploop-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/davinci-resolve-studio.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ["DaVinci Resolve Studio Review: The AI Tools of Blackmagic Design's Paid Video Editor", ['DaVinci Neural Engine AI tools', 'Models downloaded, per the maker', 'Paid, closed source'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Win, Linux', 'Paid', 'Closed'], 'PromptQuorum Guide'],
  de: ['DaVinci Resolve Studio im Test: KI-Werkzeuge des kostenpflichtigen Videoeditors', ['KI-Werkzeuge der Neural Engine', 'Modelle geladen, laut Hersteller', 'Kostenpflichtig, geschlossen'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Win, Linux', 'Kostenpflichtig', 'Geschlossen'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de DaVinci Resolve Studio : outils d’IA de l’éditeur vidéo payant', ['Outils d’IA du Neural Engine', 'Modèles téléchargés, selon le fabricant', 'Payant, code fermé'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Win, Linux', 'Payant', 'Fermée'], 'Guide PromptQuorum'],
  es: ['Reseña de DaVinci Resolve Studio: herramientas de IA del editor de pago', ['Herramientas de IA Neural Engine', 'Modelos descargados, según el fabricante', 'De pago, código cerrado'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Win, Linux', 'De pago', 'Cerrada'], 'Guía de PromptQuorum'],
  pt: ['Análise do DaVinci Resolve Studio: ferramentas de IA do editor pago', ['Ferramentas de IA do Neural Engine', 'Modelos baixados, segundo o fabricante', 'Pago, código fechado'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Win, Linux', 'Pago', 'Fechada'], 'Guia PromptQuorum'],
  ja: ['DaVinci Resolve Studioレビュー：有料動画編集ソフトのAIツール', ['Neural EngineのAIツール', 'モデルをダウンロード（メーカー）', '有料・クローズドソース'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac・Win・Linux', '有料', 'クローズド'], 'PromptQuorumガイド'],
  zh: ['DaVinci Resolve Studio 评测：付费视频编辑软件的 AI 工具', ['Neural Engine AI 工具', '据厂商：需下载模型', '付费，闭源'], ['平台', '价格', '许可证', '版本'], ['Mac、Win、Linux', '付费', '闭源'], 'PromptQuorum 指南'],
  ar: ['مراجعة DaVinci Resolve Studio: أدوات الذكاء الاصطناعي في المحرر المدفوع', ['أدوات Neural Engine', 'نماذج تُنزَّل، بحسب الشركة', 'مدفوع ومغلق المصدر'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['Mac وWin وLinux', 'مدفوع', 'مغلق'], 'دليل PromptQuorum'],
  ko: ['DaVinci Resolve Studio 리뷰: 유료 영상 편집기의 AI 도구', ['Neural Engine AI 도구', '제조사: 모델 내려받기', '유료, 비공개 소스'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac, Win, Linux', '유료', '비공개'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '21.2.2', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `davinci-resolve-studio-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `davinci-resolve-studio-review-hero-${lang}.png`)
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
