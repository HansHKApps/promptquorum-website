#!/usr/bin/env node
// Hero generator for exprism-review (9 locales). Titles are read from the generated article file.
// Needs the dev server: npx next dev --webpack --port 3493  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3493'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const src = fs.readFileSync('src/lib/power-local-llm/articles/exprism-review.ts', 'utf8')
const article = new Function('return (' + src.slice(src.indexOf('= {') + 2).replace(/\}\s*$/, '}') + ')')()

const H = {
  en: { h: ['Notes, video, publishing', 'Local AI, works offline', 'Early Access'], f: [['Platform', 'Mac, Windows'], ['Price', '€19 / month'], ['License', 'Not stated'], ['Version', '0.1.39']], foot: 'PromptQuorum Guide' },
  de: { h: ['Notizen, Video, Veröffentlichen', 'Lokale KI, auch offline', 'Early Access'], f: [['Plattform', 'Mac, Windows'], ['Preis', '19 € / Monat'], ['Lizenz', 'Nicht genannt'], ['Version', '0.1.39']], foot: 'PromptQuorum-Leitfaden' },
  fr: { h: ['Notes, vidéo, publication', 'IA locale, hors ligne', 'Accès anticipé'], f: [['Plateforme', 'Mac, Windows'], ['Prix', '19 € / mois'], ['Licence', 'Non indiquée'], ['Version', '0.1.39']], foot: 'Guide PromptQuorum' },
  es: { h: ['Notas, vídeo, publicación', 'IA local, sin conexión', 'Acceso anticipado'], f: [['Plataforma', 'Mac, Windows'], ['Precio', '19 € / mes'], ['Licencia', 'No indicada'], ['Versión', '0.1.39']], foot: 'Guía de PromptQuorum' },
  pt: { h: ['Notas, vídeo, publicação', 'IA local, offline', 'Acesso antecipado'], f: [['Plataforma', 'Mac, Windows'], ['Preço', '19 € / mês'], ['Licença', 'Não informada'], ['Versão', '0.1.39']], foot: 'Guia PromptQuorum' },
  ja: { h: ['ノート・動画・公開', 'ローカルAI、オフライン可', '早期アクセス'], f: [['対応OS', 'Mac、Windows'], ['料金', '月19ユーロ'], ['ライセンス', '記載なし'], ['バージョン', '0.1.39']], foot: 'PromptQuorum ガイド' },
  zh: { h: ['笔记、视频、发布', '本地 AI，可离线', '抢先体验'], f: [['平台', 'Mac、Windows'], ['价格', '每月 19 欧元'], ['许可证', '未说明'], ['版本', '0.1.39']], foot: 'PromptQuorum 指南' },
  ar: { h: ['ملاحظات وفيديو ونشر', 'ذكاء محلي دون اتصال', 'وصول مبكر'], f: [['المنصة', 'Mac، Windows'], ['السعر', '19 يورو شهريًا'], ['الترخيص', 'غير مذكور'], ['الإصدار', '0.1.39']], foot: 'دليل PromptQuorum' },
  ko: { h: ['노트, 영상, 게시', '로컬 AI, 오프라인 가능', '얼리 액세스'], f: [['플랫폼', 'Mac, Windows'], ['가격', '월 19유로'], ['라이선스', '표시 없음'], ['버전', '0.1.39']], foot: 'PromptQuorum 가이드' },
}
const tones = ['slate', 'emerald', 'slate', 'amber']

async function main() {
  let generated = 0
  for (const [lang, v] of Object.entries(H)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const spec = { lang, title: article[lang].title, highlights: v.h, facts: v.f.map(([label, value], i) => ({ label, value, tone: tones[i] })), footer: v.foot }
    const webpPath = path.join(IMAGES_DIR, `exprism-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const pngPath = path.join(IMAGES_DIR, `exprism-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, Buffer.from(await res.arrayBuffer()))
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) { console.error(`FAILED ${lang}:`, e.message) }
  }
  console.log(`done: ${generated}`)
}
main()
