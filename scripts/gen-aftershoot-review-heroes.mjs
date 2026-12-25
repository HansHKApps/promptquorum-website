#!/usr/bin/env node
// Hero generator for aftershoot-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/aftershoot.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3461'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'aftershoot-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['AI culling, editing, retouching','Works on your PC, per maker','Plans from $10 a month'], price: 'Price', priceV: 'From $10/mo', lic: 'License', licV: 'Closed source', plat: 'Platform', platV: 'Mac, Windows', footer: 'PromptQuorum Guide' },
  de: { hl: ['KI-Auswahl, Bearbeitung, Retusche','Laut Hersteller auf dem PC','Tarife ab 10 $ im Monat'], price: 'Preis', priceV: 'Ab 10 $/Monat', lic: 'Lizenz', licV: 'Nicht quelloffen', plat: 'Plattform', platV: 'Mac, Windows', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Tri, édition, retouche par IA','Sur votre PC selon l’éditeur','Dès 10 $ par mois'], price: 'Prix', priceV: 'Dès 10 $/mois', lic: 'Licence', licV: 'Code fermé', plat: 'Plateforme', platV: 'Mac, Windows', footer: 'Guide PromptQuorum' },
  es: { hl: ['Selección, edición y retoque con IA','En tu PC según el fabricante','Desde 10 $ al mes'], price: 'Precio', priceV: 'Desde 10 $/mes', lic: 'Licencia', licV: 'Código cerrado', plat: 'Plataforma', platV: 'Mac, Windows', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['AIセレクト・編集・レタッチ','開発元によるとPC上で動作','月10ドルから'], price: '価格', priceV: '月10ドルから', lic: 'ライセンス', licV: 'クローズド', plat: '対応OS', platV: 'Mac、Windows', footer: 'PromptQuorumガイド' },
  zh: { hl: ['AI 筛选、编辑、修饰','据开发商称在本机运行','每月 $10 起'], price: '价格', priceV: '每月 $10 起', lic: '许可证', licV: '闭源', plat: '平台', platV: 'Mac、Windows', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Seleção, edição e retoque com IA','No seu PC, diz o fabricante','A partir de US$ 10 por mês'], price: 'Preço', priceV: 'Desde US$ 10/mês', lic: 'Licença', licV: 'Código fechado', plat: 'Plataforma', platV: 'Mac, Windows', footer: 'Guia PromptQuorum' },
  ar: { hl: ['اختيار وتحرير وتنقيح بالذكاء الاصطناعي','يعمل على حاسوبك بحسب المطوّر','من 10 دولارات شهريًا'], price: 'السعر', priceV: 'من 10 دولارات', lic: 'الرخصة', licV: 'مغلق المصدر', plat: 'المنصة', platV: 'Mac وWindows', footer: 'دليل PromptQuorum' },
  ko: { hl: ['AI 선별·편집·보정','개발사에 따르면 내 PC에서','월 10달러부터'], price: '가격', priceV: '월 $10부터', lic: '라이선스', licV: '비공개 소스', plat: '플랫폼', platV: 'Mac, Windows', footer: 'PromptQuorum 가이드' },
}

// Korean, Japanese and Chinese titles wrap mid-word at poster width, so the poster uses a one-line short title (the highlights carry the message).
const TITLE_OVERRIDE = { ar: 'مراجعة Aftershoot', zh: 'Aftershoot 评测', ja: 'Aftershootレビュー', ko: 'Aftershoot 리뷰' }

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: TITLE_OVERRIDE[lang] || stripMd(article[lang].title),
    highlights: t.hl,
    facts: [
      { label: t.price, value: t.priceV },
      { label: t.lic, value: t.licV },
      { label: t.plat, value: t.platV },
    ],
    footer: t.footer,
  }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const buf = Buffer.from(await res.arrayBuffer())
    const png = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
    fs.writeFileSync(png, buf)
    await sharp(png).webp({ lossless: true, effort: 6 }).toFile(path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.webp`))
    fs.unlinkSync(png)
    console.log(`OK ${lang}`)
    generated++
  } catch (e) {
    console.error(`FAIL ${lang}: ${e.message}`)
    failures.push(lang)
  }
}
console.log(`Generated ${generated}, failed ${failures.length}`)
if (failures.length) process.exitCode = 1
