#!/usr/bin/env node
// Hero generator for atlas-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/atlas.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'atlas-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl":["Records your coding agents","Own agent needs AI credits","Local mode needs no account"],"price":"Price","priceV":"Freemium","lic":"License","licV":"Apache-2.0","plat":"Platforms","platV":"Mac, Windows, Linux","footer":"PromptQuorum Guide"},
  de: {"hl":["Protokolliert Coding-Agenten","Eigener Agent braucht Credits","Local-Modus ohne Konto"],"price":"Preis","priceV":"Freemium","lic":"Lizenz","licV":"Apache-2.0","plat":"Plattformen","platV":"Mac, Windows, Linux","footer":"PromptQuorum-Leitfaden"},
  es: {"hl":["Registra tus agentes de código","Su agente exige créditos","Modo Local sin cuenta"],"price":"Precio","priceV":"Freemium","lic":"Licencia","licV":"Apache-2.0","plat":"Plataformas","platV":"Mac, Windows, Linux","footer":"Guía de PromptQuorum"},
  fr: {"hl":["Journal de vos agents de code","Son agent exige des crédits","Mode Local sans compte"],"price":"Prix","priceV":"Freemium","lic":"Licence","licV":"Apache-2.0","plat":"Plateformes","platV":"Mac, Windows, Linux","footer":"Guide PromptQuorum"},
  ja: {"hl":["コーディングエージェントを記録","内蔵エージェントは要クレジット","ローカルはアカウント不要"],"price":"価格","priceV":"フリーミアム","lic":"ライセンス","licV":"Apache-2.0","plat":"対応プラットフォーム","platV":"Mac, Windows, Linux","footer":"PromptQuorumガイド"},
  pt: {"hl":["Registra seus agentes de código","Agente próprio exige créditos","Modo Local sem conta"],"price":"Preço","priceV":"Freemium","lic":"Licença","licV":"Apache-2.0","plat":"Plataformas","platV":"Mac, Windows, Linux","footer":"Guia PromptQuorum"},
  ar: {"hl":["يسجّل عمل وكلاء البرمجة","وكيله يحتاج أرصدة مدفوعة","الوضع المحلي دون حساب"],"price":"السعر","priceV":"مجاني جزئياً","lic":"الرخصة","licV":"Apache-2.0","plat":"المنصات","platV":"Mac, Windows, Linux","footer":"دليل PromptQuorum"},
  zh: {"hl":["记录编程智能体的操作","内置智能体需付费额度","本地模式无需账户"],"price":"价格","priceV":"免费增值","lic":"许可证","licV":"Apache-2.0","plat":"支持平台","platV":"Mac, Windows, Linux","footer":"PromptQuorum 指南"},
  ko: {"hl":["코딩 에이전트 작업 기록","자체 에이전트는 크레딧 필요","로컬 모드는 계정 불필요"],"price":"가격","priceV":"부분 유료","lic":"라이선스","licV":"Apache-2.0","plat":"플랫폼","platV":"Mac, Windows, Linux","footer":"PromptQuorum 가이드"},
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: stripMd(article[lang].title),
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
