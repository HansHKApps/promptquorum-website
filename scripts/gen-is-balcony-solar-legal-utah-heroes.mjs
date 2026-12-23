#!/usr/bin/env node
// Regenerates the 9 localized hero images for is-balcony-solar-legal-utah (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/is-balcony-solar-legal-utah-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-is-balcony-solar-legal-utah-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3933'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'Is Balcony Solar Legal in Utah?',
    highlights: ['Applies since May 7, 2025', 'Up to 1,200 W, per bill text', 'H.B. 29 proposes 2027 changes'],
  },
  de: {
    title: 'Ist Balkonsolar in Utah legal?',
    highlights: ['Seit 7. Mai 2025 in Kraft', 'Bis 1.200 W laut Gesetzestext', 'H.B. 29 schlägt Änderungen vor'],
  },
  fr: {
    title: 'Le solaire de balcon est-il légal dans l’Utah ?',
    highlights: ['En vigueur depuis le 7 mai 2025', 'Jusqu’à 1 200 W selon le texte', 'Le H.B. 29 propose des changements'],
  },
  es: {
    title: '¿Es legal la energía solar de balcón en Utah?',
    highlights: ['Rige desde el 7 de mayo de 2025', 'Hasta 1200 W según el texto', 'El H.B. 29 propone cambios'],
  },
  pt: {
    title: 'A energia solar de varanda é legal em Utah?',
    highlights: ['Vale desde 7 de maio de 2025', 'Até 1.200 W segundo o texto', 'H.B. 29 propõe mudanças em 2027'],
  },
  ar: {
    title: 'هل الطاقة الشمسية للشرفات قانونية في يوتا؟',
    highlights: ['يسري منذ 7 مايو 2025', 'بحد أقصى 1,200 W حسب النص', 'تغييرات مقترحة في 2027'],
  },
  ja: {
    title: 'ユタ州でバルコニーソーラーは合法ですか？',
    highlights: ['2025年5月7日から適用', '条文上は最大1,200W', 'H.B. 29が変更を提案'],
  },
  zh: {
    title: '犹他州的阳台太阳能合法吗？',
    highlights: ['2025年5月7日起适用', '条文规定最高1,200瓦', 'H.B. 29提议修改'],
  },
  ko: {
    title: '유타주에서 발코니 태양광은 합법입니까?',
    highlights: ['2025년 5월 7일부터 적용', '조문상 최대 1,200W', 'H.B. 29가 변경 제안'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `is-balcony-solar-legal-utah-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `is-balcony-solar-legal-utah-overview-hero-${lang}.png`)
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
