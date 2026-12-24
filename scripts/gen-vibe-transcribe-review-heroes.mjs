#!/usr/bin/env node
// Hero generator for vibe-transcribe-review (all 9 locales): title + 3 highlights + facts from apps/vibe-transcribe.ts.
// Needs the dev server: npx next dev --webpack --port 3448  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3448'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Vibe Review: Local Transcription', ['Audio and video to text', 'Windows, Mac and Linux', 'Free, MIT license'], ['Platform', 'Price', 'License', 'Version'], ['3 platforms', 'Free', 'MIT'], 'PromptQuorum Guide'],
  de: ['Vibe Test: Lokale Transkription', ['Audio und Video zu Text', 'Windows, Mac und Linux', 'Kostenlos, MIT-Lizenz'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['3 Plattformen', 'Kostenlos', 'MIT'], 'PromptQuorum Guide'],
  es: ['Reseña de Vibe: transcripción local', ['De audio y vídeo a texto', 'Windows, Mac y Linux', 'Gratis, licencia MIT'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['3 plataformas', 'Gratis', 'MIT'], 'PromptQuorum Guide'],
  fr: ['Test de Vibe : transcription locale', ['De l’audio et vidéo au texte', 'Windows, Mac et Linux', 'Gratuit, licence MIT'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['3 plateformes', 'Gratuit', 'MIT'], 'PromptQuorum Guide'],
  ja: ['Vibeレビュー：ローカル文字起こし', ['音声と動画をテキストに', 'Windows・Mac・Linux', '無料、MITライセンス'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['3環境', '無料', 'MIT'], 'PromptQuorum Guide'],
  zh: ['Vibe 评测：本地转录', ['音视频转文字', 'Windows、Mac、Linux', '免费，MIT 许可'], ['平台', '价格', '许可', '版本'], ['3 个平台', '免费', 'MIT'], 'PromptQuorum Guide'],
  pt: ['Análise do Vibe: transcrição local', ['Áudio e vídeo em texto', 'Windows, Mac e Linux', 'Grátis, licença MIT'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['3 plataformas', 'Grátis', 'MIT'], 'PromptQuorum Guide'],
  ar: ['مراجعة Vibe: تفريغ محلي', ['من الصوت والفيديو إلى نص', 'ويندوز وماك ولينكس', 'مجاني، ترخيص MIT'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['3 منصات', 'مجاني', 'MIT'], 'PromptQuorum Guide'],
  ko: ['Vibe 리뷰: 로컬 변환', ['오디오·영상을 텍스트로', 'Windows·Mac·Linux', '무료, MIT 라이선스'], ['플랫폼', '가격', '라이선스', '버전'], ['3개 플랫폼', '무료', 'MIT'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '3.4.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `vibe-transcribe-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `vibe-transcribe-review-hero-${lang}.png`)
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
