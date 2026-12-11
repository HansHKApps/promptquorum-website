#!/usr/bin/env node
// Hero generator for sprich-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/sprich.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3437  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3437'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  en: { title: "Sprich Review: German-Made Dictation App for Mac and Windows", highlights: ["Local on Mac, cloud on Windows", "German and English", "Free plan, Pro or Lifetime"],
    facts: [{ label: 'Platforms', value: 'Mac, Windows', tone: 'slate' }, { label: 'Price', value: 'Free, Pro €9.99/month', tone: 'emerald' }, { label: 'License', value: 'Not stated', tone: 'slate' }, { label: 'Version', value: '1.0.6', tone: 'amber' }], footer: 'PromptQuorum Guide' },
  de: { title: "Sprich Rezension: Diktier-App aus Deutschland für Mac und Windows", highlights: ["Lokal am Mac, Cloud unter Windows", "Deutsch und Englisch", "Gratis, Pro oder Lifetime"],
    facts: [{ label: 'Plattformen', value: 'Mac, Windows', tone: 'slate' }, { label: 'Preis', value: 'Gratis, Pro 9,99 €/Monat', tone: 'emerald' }, { label: 'Lizenz', value: 'Nicht angegeben', tone: 'slate' }, { label: 'Version', value: '1.0.6', tone: 'amber' }], footer: 'PromptQuorum-Leitfaden' },
  fr: { title: "Avis Sprich : l’app de dictée allemande pour Mac et Windows", highlights: ["Local sur Mac, cloud sous Windows", "Allemand et anglais", "Gratuit, Pro ou à vie"],
    facts: [{ label: 'Plateformes', value: 'Mac, Windows', tone: 'slate' }, { label: 'Prix', value: 'Gratuit, Pro 9,99 €/mois', tone: 'emerald' }, { label: 'Licence', value: 'Non indiquée', tone: 'slate' }, { label: 'Version', value: '1.0.6', tone: 'amber' }], footer: 'Guide PromptQuorum' },
  es: { title: "Reseña de Sprich: app de dictado alemana para Mac y Windows", highlights: ["Local en Mac, nube en Windows", "Alemán e inglés", "Gratis, Pro o de por vida"],
    facts: [{ label: 'Plataformas', value: 'Mac, Windows', tone: 'slate' }, { label: 'Precio', value: 'Gratis, Pro 9,99 €/mes', tone: 'emerald' }, { label: 'Licencia', value: 'No indicada', tone: 'slate' }, { label: 'Versión', value: '1.0.6', tone: 'amber' }], footer: 'Guía de PromptQuorum' },
  ja: { title: "Sprichレビュー：Mac・Windows対応のドイツ製音声入力アプリ", highlights: ["Macはローカル、Windowsはクラウド", "ドイツ語と英語", "無料・Pro・買い切り"],
    facts: [{ label: '対応', value: 'Mac、Windows', tone: 'slate' }, { label: '価格', value: '無料、Pro月9.99ユーロ', tone: 'emerald' }, { label: 'ライセンス', value: '記載なし', tone: 'slate' }, { label: 'バージョン', value: '1.0.6', tone: 'amber' }], footer: 'PromptQuorumガイド' },
  zh: { title: "Sprich 评测：支持 Mac 和 Windows 的德国听写应用", highlights: ["Mac本地版，Windows云端版", "德语和英语", "免费、Pro或买断"],
    facts: [{ label: '平台', value: 'Mac、Windows', tone: 'slate' }, { label: '价格', value: '免费，Pro每月9.99欧元', tone: 'emerald' }, { label: '许可证', value: '未说明', tone: 'slate' }, { label: '版本', value: '1.0.6', tone: 'amber' }], footer: 'PromptQuorum 指南' },
  pt: { title: "Análise do Sprich: app de ditado alemão para Mac e Windows", highlights: ["Local no Mac, nuvem no Windows", "Alemão e inglês", "Grátis, Pro ou vitalício"],
    facts: [{ label: 'Plataformas', value: 'Mac, Windows', tone: 'slate' }, { label: 'Preço', value: 'Grátis, Pro 9,99 €/mês', tone: 'emerald' }, { label: 'Licença', value: 'Não informada', tone: 'slate' }, { label: 'Versão', value: '1.0.6', tone: 'amber' }], footer: 'Guia PromptQuorum' },
  ar: { title: "مراجعة Sprich: تطبيق إملاء ألماني لأجهزة Mac وWindows", highlights: ["محلي على Mac وسحابي على Windows", "الألمانية والإنجليزية", "مجاني أو Pro أو مدى الحياة"],
    facts: [{ label: 'المنصات', value: 'Mac, Windows', tone: 'slate' }, { label: 'السعر', value: 'مجاني، Pro بـ 9.99 يورو شهريًا', tone: 'emerald' }, { label: 'الترخيص', value: 'غير مذكور', tone: 'slate' }, { label: 'الإصدار', value: '1.0.6', tone: 'amber' }], footer: 'دليل PromptQuorum' },
  ko: { title: "Sprich 리뷰: Mac과 Windows용 독일산 받아쓰기 앱", highlights: ["Mac은 로컬, Windows는 클라우드", "독일어와 영어", "무료·Pro·평생 이용권"],
    facts: [{ label: '플랫폼', value: 'Mac, Windows', tone: 'slate' }, { label: '가격', value: '무료, Pro 월 9.99유로', tone: 'emerald' }, { label: '라이선스', value: '표기 없음', tone: 'slate' }, { label: '버전', value: '1.0.6', tone: 'amber' }], footer: 'PromptQuorum 가이드' },
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `sprich-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `sprich-review-hero-${lang}.png`)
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
