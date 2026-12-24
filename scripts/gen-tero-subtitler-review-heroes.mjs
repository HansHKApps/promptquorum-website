#!/usr/bin/env node
// Hero generator for tero-subtitler-review (all 9 locales): title + 3 highlights + facts from apps/tero-subtitler.ts.
// Needs the dev server: npx next dev --webpack --port 3591  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3591'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Tero Subtitler Review: Subtitle Editor', ['Subtitle editor with Whisper', 'Windows, Mac and Linux', 'Free, MPL-2.0 license'], ['Platform', 'Price', 'License', 'Version'], ['3 platforms', 'Free', 'MPL-2.0'], 'PromptQuorum Guide'],
  de: ['Tero Subtitler Test: Untertiteleditor', ['Untertiteleditor mit Whisper', 'Windows, Mac und Linux', 'Kostenlos, Lizenz MPL-2.0'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['3 Plattformen', 'Kostenlos', 'MPL-2.0'], 'PromptQuorum Guide'],
  es: ['Reseña de Tero Subtitler: subtítulos', ['Editor de subtítulos con Whisper', 'Windows, Mac y Linux', 'Gratis, licencia MPL-2.0'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['3 plataformas', 'Gratis', 'MPL-2.0'], 'PromptQuorum Guide'],
  fr: ['Test de Tero Subtitler : sous-titres', ['Éditeur de sous-titres, Whisper', 'Windows, Mac et Linux', 'Gratuit, licence MPL-2.0'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['3 plateformes', 'Gratuit', 'MPL-2.0'], 'PromptQuorum Guide'],
  ja: ['Tero Subtitlerレビュー', ['Whisper対応の字幕エディタ', 'Windows・Mac・Linux', '無料、MPL-2.0ライセンス'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['3環境', '無料', 'MPL-2.0'], 'PromptQuorum Guide'],
  zh: ['Tero Subtitler 评测：字幕编辑', ['带 Whisper 的字幕编辑器', 'Windows、Mac、Linux', '免费，MPL-2.0 许可'], ['平台', '价格', '许可', '版本'], ['3 个平台', '免费', 'MPL-2.0'], 'PromptQuorum Guide'],
  pt: ['Análise do Tero Subtitler: legendas', ['Editor de legendas com Whisper', 'Windows, Mac e Linux', 'Grátis, licença MPL-2.0'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['3 plataformas', 'Grátis', 'MPL-2.0'], 'PromptQuorum Guide'],
  ar: ['مراجعة Tero Subtitler: ترجمات', ['محرّر ترجمات مع Whisper', 'ويندوز وماك ولينكس', 'مجاني، ترخيص MPL-2.0'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['3 منصات', 'مجاني', 'MPL-2.0'], 'PromptQuorum Guide'],
  ko: ['Tero Subtitler 리뷰: 자막 편집', ['Whisper 쓰는 자막 편집기', 'Windows·Mac·Linux', '무료, MPL-2.0 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['3개 플랫폼', '무료', 'MPL-2.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '1.0.2.3', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `tero-subtitler-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `tero-subtitler-review-hero-${lang}.png`)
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
