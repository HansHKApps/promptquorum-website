#!/usr/bin/env node
// Hero generator for pictaria-server-review (all 9 locales): title + 3 highlights + facts from apps/pictaria-server.ts.
// Needs the dev server: npx next dev --webpack --port <port>  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
  en: ['Pictaria Server Review: Photo AI for Immich', ['Statistics and best-shot review', 'AI model: local or cloud', 'Free, AGPL-3.0'], ['Platform', 'Price', 'License', 'Version'], ['Docker · Node.js', 'Free', 'AGPL-3.0'], 'PromptQuorum Guide'],
  de: ['Pictaria Server Test: Foto-KI für Immich', ['Statistiken und Bestbild-Auswahl', 'KI-Modell lokal oder Cloud', 'Kostenlos, AGPL-3.0'], ['Plattform', 'Preis', 'Lizenz', 'Version'], ['Docker · Node.js', 'Kostenlos', 'AGPL-3.0'], 'PromptQuorum Guide'],
  es: ['Pictaria Server: fotos con IA para Immich', ['Estadísticas y mejores fotos', 'Modelo de IA local o nube', 'Gratis, AGPL-3.0'], ['Plataforma', 'Precio', 'Licencia', 'Versión'], ['Docker · Node.js', 'Gratis', 'AGPL-3.0'], 'PromptQuorum Guide'],
  fr: ['Pictaria Server : photos et IA pour Immich', ['Statistiques et meilleures photos', 'Modèle d’IA local ou cloud', 'Gratuit, AGPL-3.0'], ['Plateforme', 'Prix', 'Licence', 'Version'], ['Docker · Node.js', 'Gratuit', 'AGPL-3.0'], 'PromptQuorum Guide'],
  ja: ['Pictaria Serverレビュー：Immich拡張', ['統計とベストショット選別', 'AIはローカルかクラウド', '無料、AGPL-3.0'], ['プラットフォーム', '価格', 'ライセンス', 'バージョン'], ['Docker · Node.js', '無料', 'AGPL-3.0'], 'PromptQuorum Guide'],
  zh: ['Pictaria Server 评测：Immich 扩展', ['统计与最佳照片筛选', 'AI 模型：本地或云端', '免费，AGPL-3.0'], ['平台', '价格', '许可', '版本'], ['Docker · Node.js', '免费', 'AGPL-3.0'], 'PromptQuorum Guide'],
  pt: ['Pictaria Server: fotos com IA para Immich', ['Estatísticas e melhores fotos', 'Modelo de IA local ou nuvem', 'Grátis, AGPL-3.0'], ['Plataforma', 'Preço', 'Licença', 'Versão'], ['Docker · Node.js', 'Grátis', 'AGPL-3.0'], 'PromptQuorum Guide'],
  ar: ['مراجعة Pictaria Server: صور بالذكاء الاصطناعي لـ Immich', ['إحصاءات ومراجعة أفضل الصور', 'نموذج ذكاء اصطناعي محلي أو سحابي', 'مجاني، AGPL-3.0'], ['المنصة', 'السعر', 'الرخصة', 'الإصدار'], ['Docker · Node.js', 'مجاني', 'AGPL-3.0'], 'PromptQuorum Guide'],
  ko: ['Pictaria Server 리뷰: Immich 확장', ['통계와 베스트 샷 선별', 'AI 모델은 로컬 또는 클라우드', '무료, AGPL-3.0'], ['플랫폼', '가격', '라이선스', '버전'], ['Docker · Node.js', '무료', 'AGPL-3.0'], 'PromptQuorum Guide'],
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
        { label: labels[3], value: '1.2.6', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `pictaria-server-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `pictaria-server-review-hero-${lang}.png`)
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
