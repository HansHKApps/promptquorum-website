#!/usr/bin/env node
// Regenerates the 9 localized hero images for apsystems-microinverter-balcony-solar (2026-12-24 refresh).
// Posts the per-locale page title + three short, attributed highlights to /api/hero-image and
// saves public/images/apsystems-microinverter-balcony-solar-overview-hero-{lang}.webp.
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-apsystems-microinverter-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3950'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  en: {
    title: 'APsystems: Balcony Solar Microinverter Company Profile',
    highlights: ['Two origin statements: Jiaxing, Silicon Valley', 'STAR Market debut: 2022', 'APsystems pages read 24.12.2026'],
  },
  de: {
    title: 'APsystems: Unternehmensprofil für Balkonkraftwerk-Mikrowechselrichter',
    highlights: ['Zwei Herkunftsangaben: Jiaxing, Silicon Valley', 'STAR-Market-Debüt: 2022', 'APsystems-Seiten, gelesen 24.12.2026'],
  },
  fr: {
    title: "APsystems : profil de l'entreprise de micro-onduleurs solaires pour balcon",
    highlights: ['Deux origines citées : Jiaxing, Silicon Valley', 'Débuts au STAR Market : 2022', 'Pages APsystems lues le 24.12.2026'],
  },
  es: {
    title: 'APsystems: perfil de la empresa de microinversores para solar de balcón',
    highlights: ['Dos orígenes citados: Jiaxing, Silicon Valley', 'Debut en el STAR Market: 2022', 'Páginas de APsystems leídas 24.12.2026'],
  },
  pt: {
    title: 'APsystems: perfil da empresa de microinversores para energia solar de varanda',
    highlights: ['Duas origens citadas: Jiaxing, Vale do Silício', 'Estreia no STAR Market: 2022', 'Páginas da APsystems lidas 24.12.2026'],
  },
  // AR: avoid the letter waw and the colon (RTL renderer scrambles them), use a dash.
  ar: {
    title: 'APsystems — نبذة عن شركة العاكسات الصغيرة للطاقة الشمسية على الشرفة',
    highlights: ['صفحات ذكرت مكانين للتأسيس', 'الإدراج في STAR Market عام 2022', 'قراءة صفحات APsystems 24/12/2026'],
  },
  ja: {
    title: 'APsystems：バルコニーソーラー用マイクロインバーター企業プロフィール',
    titleLines: ['APsystems：バルコニーソーラー用', 'マイクロインバーター', '企業プロフィール'],
    highlights: ['嘉興とシリコンバレーの二説', 'STAR Market上場 2022年', '各ページ 12/24読取'],
  },
  zh: {
    title: 'APsystems：阳台光伏微型逆变器公司简介',
    titleLines: ['APsystems：阳台光伏', '微型逆变器公司简介'],
    highlights: ['嘉兴与硅谷两种起源说法', '科创板亮相 2022年', '各页面 12月24日读取'],
  },
  ko: {
    title: 'APsystems: 발코니 태양광 마이크로인버터 기업 프로필',
    titleLines: ['APsystems: 발코니 태양광', '마이크로인버터 기업 프로필'],
    highlights: ['자싱·실리콘밸리 두 기록', 'STAR 마켓 상장 2022년', '각 페이지 12/24 읽음'],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `apsystems-microinverter-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `apsystems-microinverter-balcony-solar-overview-hero-${lang}.png`)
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
