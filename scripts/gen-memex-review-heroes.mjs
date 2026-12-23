#!/usr/bin/env node
// Hero generator for memex-review (all 9 locales): title + 3 highlights + facts from apps/memex.ts.
// Needs the dev server: npx next dev --webpack --port 3824  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3824'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

// [title, highlights[3], [Platform, Price, License, Version labels], [platform value, price value, license value], footer]
const L = {
 "en": ["Memex Review: Open-Source AI Journal App", ["GPL-3.0 journal for iPhone and Android","AI turns captures into timeline cards","Bring your own AI provider"], ["Platform","Price","License","Version"], ["iOS · Android","Free","GPL-3.0"], "PromptQuorum Guide"],
 "de": ["Memex Rezension: quelloffene KI-Journal-App", ["GPL-3.0-Journal für iPhone und Android","KI macht Timeline-Karten aus Notizen","Eigener KI-Anbieter"], ["Plattform","Preis","Lizenz","Version"], ["iOS · Android","Kostenlos","GPL-3.0"], "PromptQuorum Guide"],
 "es": ["Reseña de Memex: diario de IA open source", ["Diario GPL-3.0 para iPhone y Android","La IA crea tarjetas de línea de tiempo","Tu propio proveedor de IA"], ["Plataforma","Precio","Licencia","Versión"], ["iOS · Android","Gratis","GPL-3.0"], "PromptQuorum Guide"],
 "fr": ["Avis sur Memex : journal IA open source", ["Journal GPL-3.0 pour iPhone et Android","L'IA crée des cartes chronologiques","Votre propre fournisseur d'IA"], ["Plateforme","Prix","Licence","Version"], ["iOS · Android","Gratuit","GPL-3.0"], "PromptQuorum Guide"],
 "ja": ["Memexレビュー：AI日記", ["GPL-3.0のオープンソース","AIが記録をタイムラインカードに","自分のAI提供元を接続"], ["対応","料金","ライセンス","バージョン"], ["iOS · Android","無料","GPL-3.0"], "PromptQuorum Guide"],
 "zh": ["Memex 点评：开源 AI 日记", ["GPL-3.0 开源日记应用","AI 把记录整理成时间线卡片","自行接入 AI 提供商"], ["平台","价格","许可证","版本"], ["iOS · Android","免费","GPL-3.0"], "PromptQuorum Guide"],
 "pt": ["Análise do Memex: diário de IA open source", ["Diário GPL-3.0 para iPhone e Android","A IA cria cartões de linha do tempo","Seu próprio provedor de IA"], ["Plataforma","Preço","Licença","Versão"], ["iOS · Android","Grátis","GPL-3.0"], "PromptQuorum Guide"],
 "ar": ["مراجعة Memex: مذكرات بالذكاء الاصطناعي", ["مذكرات مفتوحة المصدر GPL-3.0","الذكاء الاصطناعي ينظّم السجلات","اربط مزوّد الذكاء الاصطناعي بنفسك"], ["المنصة","السعر","الرخصة","الإصدار"], ["iOS · Android","مجاني","GPL-3.0"], "PromptQuorum Guide"],
 "ko": ["Memex 리뷰: 오픈소스 AI 일기 앱", ["GPL-3.0 오픈소스 일기","AI가 기록을 타임라인 카드로","직접 AI 제공업체 연결"], ["플랫폼","가격","라이선스","버전"], ["iOS · Android","무료","GPL-3.0"], "PromptQuorum Guide"]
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
        { label: labels[3], value: '1.0.41', tone: TONES[3] },
      ],
      footer,
    },
  ]),
)

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `memex-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `memex-review-hero-${lang}.png`)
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
