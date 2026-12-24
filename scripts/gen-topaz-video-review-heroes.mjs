#!/usr/bin/env node
// Hero generator for topaz-video-review (all 9 locales): title + 3 highlights + facts from apps/topaz-video.ts.
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Topaz Video Review: AI Enhancement', ['AI video upscaling and denoising', 'GPU and cloud rendering', 'Windows and Mac, subscription'], ['Platform', 'Price', 'License', 'Version'], ['Windows, Mac', 'From $299/yr', 'Proprietary'], 'PromptQuorum Guide'],
  de: ['Topaz Video Test: KI-Videoverbesserung', ['KI-Upscaling und Entrauschen', 'GPU- und Cloud-Rendering', 'Windows und Mac, Abo'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Windows, Mac', 'Ab 299 $/Jahr', 'Proprietär'], 'PromptQuorum Guide'],
  es: ['Reseña de Topaz Video: IA para vídeo', ['Escalado y reducción de ruido con IA', 'Renderizado en GPU y nube', 'Windows y Mac, suscripción'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Windows, Mac', 'Desde 299 $/año', 'Propietaria'], 'PromptQuorum Guide'],
  fr: ['Test de Topaz Video : IA vidéo', ['Upscaling et débruitage par IA', 'Rendu GPU et cloud', 'Windows et Mac, abonnement'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Windows, Mac', 'Dès 299 $/an', 'Propriétaire'], 'PromptQuorum Guide'],
  ja: ['Topaz Videoレビュー', ['AI動画アップスケール', 'GPUとクラウドで処理', 'Windows・Mac、サブスク'], ['対応環境', '価格', 'ライセンス', 'バージョン'], ['Windows、Mac', '年299ドルから', '商用'], 'PromptQuorum Guide'],
  zh: ['Topaz Video 评测', ['AI 视频放大与降噪', 'GPU 与云端渲染', 'Windows 和 Mac，订阅制'], ['平台', '价格', '许可', '版本'], ['Windows、Mac', '$299/年起', '商业软件'], 'PromptQuorum Guide'],
  pt: ['Análise do Topaz Video: IA em vídeo', ['Ampliação e redução de ruído com IA', 'Renderização em GPU e nuvem', 'Windows e Mac, assinatura'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Windows, Mac', 'De US$ 299/ano', 'Proprietária'], 'PromptQuorum Guide'],
  ar: ['مراجعة Topaz Video', ['رفع دقة الفيديو بالذكاء الاصطناعي', 'عرض عبر GPU والسحابة', 'اشتراك لنظامي Windows و Mac'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Windows وMac', 'من 299 دولارًا', 'تجاري'], 'PromptQuorum Guide'],
  ko: ['Topaz Video 리뷰', ['AI 영상 업스케일·노이즈 제거', 'GPU·클라우드 렌더링', 'Windows·Mac, 구독제'], ['플랫폼', '가격', '라이선스', '버전'], ['Windows, Mac', '연 $299부터', '상용'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '1.8.0', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `topaz-video-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `topaz-video-review-hero-${lang}.png`)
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
