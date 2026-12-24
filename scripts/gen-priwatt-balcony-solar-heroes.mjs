#!/usr/bin/env node
// Regenerates the 9 localized hero images for priwatt-balcony-solar (2026-12-23 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/priwatt-balcony-solar-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-priwatt-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3942'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'priwatt: Insolvency Status and Shop Operator',
    highlights: ['Reports: proceedings opened end Oct 2026', 'Shop names a separate seller', 'Kits listed from €189'],
  },
  de: {
    title: 'priwatt: Insolvenzstatus und Shop-Betreiber',
    highlights: ['Laut Berichten: Verfahren Ende Okt. 2026 eröffnet', 'Shop nennt anderen Verkäufer', 'Sets ab 189 € gelistet'],
  },
  fr: {
    title: 'priwatt : insolvabilité et exploitant du shop',
    highlights: ['Presse : procédure ouverte fin oct. 2026', 'La boutique cite un autre vendeur', 'Kits listés dès 189 €'],
  },
  es: {
    title: 'priwatt: concurso y operador de la tienda',
    highlights: ['Según informes: concurso abierto a fines de oct. 2026', 'La tienda indica otra vendedora', 'Kits desde 189 € en lista'],
  },
  pt: {
    title: 'priwatt: insolvência e operadora da loja',
    highlights: ['Segundo relatos: processo aberto no fim de out. 2026', 'A loja indica outra vendedora', 'Kits listados desde 189 €'],
  },
  ar: {
    title: 'priwatt — حالة الإعسار، مشغّل المتجر',
    highlights: ['وفق التقارير فُتحت الإجراءات نهاية أكتوبر 2026', 'المتجر يذكر بائعًا آخر', 'مجموعات تبدأ من 189 يورو'],
  },
  ja: {
    title: 'priwatt：倒産手続と運営元',
    highlights: ['報道:2026年10月末に手続開始', '別会社を販売者と明記', 'キットは189ユーロから'],
  },
  zh: {
    title: 'priwatt：破产程序与运营方',
    highlights: ['报道：2026年10月底开启程序', '商店注明另一家销售方', '套件标价189欧元起'],
  },
  ko: {
    title: 'priwatt: 도산 절차와 쇼핑몰 운영사',
    highlights: ['보도: 2026년 10월말 절차 개시', '별도 회사를 판매자로 명시', '키트 189유로부터'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `priwatt-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `priwatt-balcony-solar-overview-hero-${lang}.png`)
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
