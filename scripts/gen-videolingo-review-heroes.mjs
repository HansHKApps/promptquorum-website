#!/usr/bin/env node
// Hero generator for videolingo-review (all 9 locales): title + 3 highlights + facts from apps/videolingo.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 en: ['VideoLingo Review: Video Translation, Local Speech', ['Bilingual subtitles','Local speech recognition','Open source, Apache-2.0'], ['Platform','Price','License','Version'], ['Windows · macOS · Linux','Free','Apache-2.0'], 'PromptQuorum Guide'],
 de: ['VideoLingo Test: Videoübersetzung, lokale Sprache', ['Zweisprachige Untertitel','Lokale Spracherkennung','Open Source, Apache-2.0'], ['Plattform','Preis','Lizenz','Version'], ['Windows · macOS · Linux','Kostenlos','Apache-2.0'], 'PromptQuorum Guide'],
 es: ['VideoLingo: traducción de vídeo, voz local', ['Subtítulos bilingües','Reconocimiento de voz local','Código abierto, Apache-2.0'], ['Plataforma','Precio','Licencia','Versión'], ['Windows · macOS · Linux','Gratis','Apache-2.0'], 'PromptQuorum Guide'],
 fr: ['VideoLingo : traduction vidéo, voix locale', ['Sous-titres bilingues','Reconnaissance vocale locale','Open source, Apache-2.0'], ['Plateforme','Prix','Licence','Version'], ['Windows · macOS · Linux','Gratuit','Apache-2.0'], 'PromptQuorum Guide'],
 ja: ['VideoLingo：ローカル音声認識の動画翻訳', ['二か国語字幕','ローカル音声認識','オープンソース（Apache-2.0）'], ['対応環境','料金','ライセンス','バージョン'], ['Windows · macOS · Linux','無料','Apache-2.0'], 'PromptQuorum Guide'],
 zh: ['VideoLingo：本地语音识别的视频翻译', ['双语字幕','本地语音识别','开源，Apache-2.0'], ['平台','价格','许可证','版本'], ['Windows · macOS · Linux','免费','Apache-2.0'], 'PromptQuorum Guide'],
 pt: ['VideoLingo: tradução de vídeo, fala local', ['Legendas bilíngues','Reconhecimento de fala local','Código aberto, Apache-2.0'], ['Plataforma','Preço','Licença','Versão'], ['Windows · macOS · Linux','Grátis','Apache-2.0'], 'PromptQuorum Guide'],
 ar: ['VideoLingo: ترجمة فيديو بتعرّف محلي', ['ترجمات ثنائية اللغة','تعرّف محلي على الكلام','مفتوح المصدر، Apache-2.0'], ['المنصة','السعر','الترخيص','الإصدار'], ['Windows · macOS · Linux','مجاني','Apache-2.0'], 'PromptQuorum Guide'],
 ko: ['VideoLingo: 로컬 음성 인식 영상 번역', ['이중 언어 자막','로컬 음성 인식','오픈소스, Apache-2.0'], ['플랫폼','가격','라이선스','버전'], ['Windows · macOS · Linux','무료','Apache-2.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.2.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `videolingo-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `videolingo-review-hero-${lang}.png`)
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
