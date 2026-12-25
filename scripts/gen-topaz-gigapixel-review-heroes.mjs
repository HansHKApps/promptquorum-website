#!/usr/bin/env node
// Hero generator for topaz-gigapixel-review (all 9 locales). Same poster style as stability-matrix-review: localized title + 3 short highlights,
// facts strip from src/lib/power-local-llm/apps/topaz-gigapixel.ts (platform, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3471  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3471'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Topaz Gigapixel Review: Paid Image Upscaler, Optional Cloud Rendering', ['Paid subscription', 'Optional cloud rendering', 'Mac and Windows'], ['Platform', 'Price', 'License', 'Version'], ['Mac, Win', 'Subscription', 'Proprietary'], 'PromptQuorum Guide'],
  de: ['Topaz Gigapixel Rezension: Bild-Upscaler mit optionalem Cloud-Rendering', ['Kostenpflichtiges Abo', 'Cloud-Rendering optional', 'Mac und Windows'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Mac, Win', 'Abo', 'Proprietär'], 'PromptQuorum-Leitfaden'],
  fr: ['Test de Topaz Gigapixel : upscaler payant, rendu cloud en option', ['Abonnement payant', 'Rendu cloud en option', 'Mac et Windows'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Mac, Win', 'Abonnement', 'Propriétaire'], 'Guide PromptQuorum'],
  es: ['Reseña de Topaz Gigapixel: escalador de pago, nube opcional', ['Suscripción de pago', 'Renderizado en la nube opcional', 'Mac y Windows'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Mac, Win', 'Suscripción', 'Propietaria'], 'Guía de PromptQuorum'],
  pt: ['Análise do Topaz Gigapixel: upscaler pago, nuvem opcional', ['Assinatura paga', 'Renderização na nuvem opcional', 'Mac e Windows'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Mac, Win', 'Assinatura', 'Proprietária'], 'Guia PromptQuorum'],
  ja: ['Topaz Gigapixelレビュー：クラウドも選べる有料アップスケーラー', ['有料サブスクリプション', 'クラウド処理も選択可', 'MacとWindows'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Mac・Win', 'サブスク', 'プロプライエタリ'], 'PromptQuorumガイド'],
  zh: ['Topaz Gigapixel 评测：付费图像放大，可选云端渲染', ['付费订阅', '可选云端渲染', '支持 Mac、Windows'], ['平台', '价格', '许可证', '版本'], ['Mac、Win', '订阅', '专有'], 'PromptQuorum 指南'],
  ar: ['مراجعة Topaz Gigapixel: أداة مدفوعة لتكبير الصور بمعالجة سحابية اختيارية', ['اشتراك مدفوع', 'معالجة سحابية اختيارية', 'ماك وويندوز'], ['المنصة', 'السعر', 'الترخيص', 'الإصدار'], ['ماك وويندوز', 'اشتراك', 'مملوك'], 'دليل PromptQuorum'],
  ko: ['Topaz Gigapixel 리뷰: 클라우드 선택형 유료 업스케일러', ['유료 구독', '클라우드 선택 가능', 'Mac, Windows'], ['플랫폼', '가격', '라이선스', '버전'], ['Mac·Win', '구독', '독점'], 'PromptQuorum 가이드'],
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
        { label: labels[3], value: '1.5.2', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `topaz-gigapixel-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `topaz-gigapixel-review-hero-${lang}.png`)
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
