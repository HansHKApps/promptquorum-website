#!/usr/bin/env node
// Hero generator for phorminx-review (all 9 locales): title + 3 highlights + facts from apps/phorminx.ts.
// Needs the dev server: npx next dev --webpack --port 3477  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Phorminx Review: Windows Dictation', ['Dictation and meeting notes', 'Speech on your PC, per maker', 'Open source, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['Windows', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['Phorminx Test: Windows-Diktat', ['Diktat und Meeting-Notizen', 'Sprache auf dem PC, laut Hersteller', 'Open Source, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de Phorminx: dictado en Windows', ['Dictado y notas de reuniones', 'Voz en tu PC, según el creador', 'Código abierto, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test de Phorminx : dictée sous Windows', ['Dictée et notes de réunion', 'Voix sur le PC, selon l’éditeur', 'Open source, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['Phorminxレビュー：Windows音声入力', ['音声入力と会議ノート', 'PC上で音声処理（開発元説明）', 'オープンソース、MIT'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Windows', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['Phorminx 评测：Windows 听写', ['听写与会议笔记', '电脑上处理语音（据开发者）', '开源，MIT 许可'], ['平台', '价格', '许可', '版本'], ['Windows', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do Phorminx: ditado no Windows', ['Ditado e notas de reuniões', 'Voz no PC, segundo o criador', 'Código aberto, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة Phorminx: إملاء على ويندوز', ['إملاء وملاحظات اجتماعات', 'الكلام على الحاسوب بحسب المطوّر', 'مفتوح المصدر، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Windows', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['Phorminx 리뷰: Windows 받아쓰기', ['받아쓰기와 회의 노트', 'PC에서 음성 처리(개발사)', '오픈소스, MIT'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '0.2.10', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `phorminx-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `phorminx-review-hero-${lang}.png`)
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
