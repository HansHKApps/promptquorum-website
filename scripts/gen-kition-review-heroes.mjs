#!/usr/bin/env node
// Hero generator for kition-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights (<= 7 words;
// <= 16 characters for zh/ja/ko) + facts (price, license, platforms) from src/lib/power-local-llm/apps/kition.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3911'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'kition-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ starsFor: () => () => '0' }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['16 editors for you and an agent', 'Installers for macOS, Windows, Linux', 'Version 0.2.9, still a beta'], price: 'Pricing page', priceV: 'No paid tiers', lic: 'License', licV: 'Apache 2.0', plat: 'Platforms', platV: 'macOS, Windows, Linux', footer: 'PromptQuorum Guide' },
  de: { hl: ['16 Editoren für Sie und einen Agenten', 'Installer für macOS, Windows, Linux', 'Version 0.2.9, noch Beta'], price: 'Preisseite', priceV: 'Keine Bezahlstufen', lic: 'Lizenz', licV: 'Apache 2.0', plat: 'Plattformen', platV: 'macOS, Windows, Linux', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['16 éditeurs pour vous et un agent', 'Installateurs macOS, Windows, Linux', 'Version 0.2.9, encore en bêta'], price: 'Page des tarifs', priceV: 'Aucun palier payant', lic: 'Licence', licV: 'Apache 2.0', plat: 'Plateformes', platV: 'macOS, Windows, Linux', footer: 'Guide PromptQuorum' },
  es: { hl: ['16 editores para ti y un agente', 'Instaladores para macOS, Windows, Linux', 'Versión 0.2.9, aún en beta'], price: 'Página de precios', priceV: 'Sin niveles de pago', lic: 'Licencia', licV: 'Apache 2.0', plat: 'Plataformas', platV: 'macOS, Windows, Linux', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['16のエディター', 'インストーラーあり', 'バージョン0.2.9はベータ'], price: '料金ページ', priceV: '有料プランなし', lic: 'ライセンス', licV: 'Apache 2.0', plat: '対応プラットフォーム', platV: 'macOS、Windows、Linux', footer: 'PromptQuorumガイド' },
  zh: { hl: ['16 个编辑器', '提供安装包', '0.2.9 版仍为测试版'], price: '定价页', priceV: '无付费档', lic: '许可证', licV: 'Apache 2.0', plat: '支持平台', platV: 'macOS、Windows、Linux', footer: 'PromptQuorum 指南' },
  pt: { hl: ['16 editores para você e um agente', 'Instaladores para macOS, Windows, Linux', 'Versão 0.2.9, ainda em beta'], price: 'Página de preços', priceV: 'Sem níveis pagos', lic: 'Licença', licV: 'Apache 2.0', plat: 'Plataformas', platV: 'macOS, Windows, Linux', footer: 'Guia PromptQuorum' },
  ar: { hl: ['16 محررًا في تطبيق مكتبي', 'مثبّتات لأنظمة سطح المكتب', 'الإصدار 0.2.9 تجريبي'], price: 'صفحة الأسعار', priceV: 'بلا اشتراك', lic: 'الترخيص', licV: 'Apache 2.0', plat: 'المنصات', platV: 'macOS, Windows, Linux', footer: 'دليل PromptQuorum' },
  ko: { hl: ['편집기 16개', '설치 파일 제공', '0.2.9 베타 버전'], price: '가격 페이지', priceV: '유료 요금제 없음', lic: '라이선스', licV: 'Apache 2.0', plat: '플랫폼', platV: 'macOS, Windows, Linux', footer: 'PromptQuorum 가이드' },
}
// Hero title overrides: AR avoids the letter waw and the digits next to Latin text (bidi); ja/zh/ko shortened so the title does not wrap mid-word.
const TITLE = { ar: 'مراجعة Kition — محررات لملفاتك بالذكاء الاصطناعي', ja: 'Kition AIレビュー', zh: 'Kition 点评：16 个编辑器', ko: 'Kition 리뷰: 편집기 16개' }

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: TITLE[lang] || stripMd(article[lang].title),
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
