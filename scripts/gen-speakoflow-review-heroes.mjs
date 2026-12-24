#!/usr/bin/env node
// Hero generator for speakoflow-review (all 9 locales): title + 3 highlights + facts from apps/speakoflow.ts.
// Needs the dev server: npx next dev --webpack --port 3497  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3497'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['SpeakoFlow Review: Dictation and Assistant', ['Dictate into any app', 'Voice assistant, meeting notes', 'Open source, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['3 platforms', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['SpeakoFlow Test: Diktieren und Assistent', ['Diktieren in jeder App', 'Sprachassistent, Meeting-Notizen', 'Open Source, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['3 Plattformen', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de SpeakoFlow: dictado y asistente', ['Dicta en cualquier app', 'Asistente de voz y notas', 'Código abierto, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['3 plataformas', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test de SpeakoFlow : dictée et assistant', ['Dictez dans toute appli', 'Assistant vocal, notes', 'Open source, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['3 plateformes', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['SpeakoFlowレビュー：音声入力とアシスタント', ['どのアプリにも音声入力', '音声アシスタントと会議メモ', 'オープンソース、MIT'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['3環境', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['SpeakoFlow 评测：语音输入与助手', ['在任意应用中语音输入', '语音助手与会议纪要', '开源，MIT 许可'], ['平台', '价格', '许可', '版本'], ['3 个平台', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do SpeakoFlow: ditado e assistente', ['Dite em qualquer app', 'Assistente de voz e notas', 'Código aberto, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['3 plataformas', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة SpeakoFlow: إملاء ومساعد', ['إملاء في أي تطبيق', 'مساعد صوتي وملاحظات', 'مفتوح المصدر، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['3 منصات', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['SpeakoFlow 리뷰: 음성 입력과 비서', ['어떤 앱에든 음성 입력', '음성 비서와 회의 메모', '오픈소스, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['3개 플랫폼', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '2.2.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `speakoflow-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `speakoflow-review-hero-${lang}.png`)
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
