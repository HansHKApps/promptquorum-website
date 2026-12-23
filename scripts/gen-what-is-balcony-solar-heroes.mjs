#!/usr/bin/env node
// Regenerates the 9 localized hero images for /balcony-solar/what-is-balcony-solar after the 2026-12-23 refresh
// (old heroes carried "no electrician" bullets that the page no longer states).
// Posts each locale's published title + three short highlights to /api/hero-image and saves
// public/images/what-is-balcony-solar-overview-hero-{lang}.webp (lossless).
// Usage: HERO_BASE=http://localhost:<port> node scripts/gen-what-is-balcony-solar-heroes.mjs   (ONLY=de to run one locale)

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3935'
const IMAGES_DIR = path.join(process.cwd(), 'public', 'images')

const SPECS = {
  de: {
    title: "Was ist ein Balkonkraftwerk? Steckersolar-Anlagen erklärt",
    highlights: ["Steckersolar ohne Dacharbeiten", "Grenzwerte je nach Land", "Sicherheitsregeln prüfen"],
  },
  es: {
    title: "¿Qué es la energía solar de balcón? Paneles solares enchufables explicados",
    highlights: ["Kit enchufable, sin tejado", "Límites legales según el país", "Revisa las normas de seguridad"],
  },
  fr: {
    title: "Qu'est-ce que le solaire de balcon ? Les panneaux solaires enfichables expliqués",
    highlights: ["Kit enfichable, sans toiture", "Limites légales selon le pays", "Vérifier les règles de sécurité"],
  },
  pt: {
    title: "O Que É Energia Solar de Varanda? Painéis Solares Plug-and-Play Explicados",
    highlights: ["Kit plug-in, sem telhado", "Limites legais variam por país", "Confira as regras de segurança"],
  },
  ar: {
    title: "ما هي الطاقة الشمسية للشرفة؟ شرح الألواح الشمسية القابلة للتوصيل",
    highlights: ["طقم صغير بقابس، بلا سطح", "القواعد القانونية تختلف حسب البلد", "راجع قواعد السلامة المحلية"],
  },
  ja: {
    title: "バルコニーソーラーとは?差し込み式ソーラーパネルを解説",
    highlights: ["屋根不要のプラグイン式", "上限は国によって異なる", "地域の安全ルールを確認"],
  },
  zh: {
    title: "什么是阳台光伏?插电式太阳能板详解",
    highlights: ["插电式光伏板,无需屋顶", "法律限值因国家而异", "请查看当地安全规则"],
  },
  ko: {
    title: "베란다 태양광이란? 플러그인 태양광 패널 완벽 설명",
    highlights: ["플러그인 패널, 지붕 불필요", "법적 한도는 나라마다 다름", "현지 안전 규정 확인"],
  },
  en: {
    title: "What Is Balcony Solar? Plug-In Solar Panels Explained",
    highlights: ["Plug-in panels, no roof work", "Legal limits vary by country", "Check safety rules locally"],
  },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `what-is-balcony-solar-overview-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `what-is-balcony-solar-overview-hero-${lang}.png`)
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
