#!/usr/bin/env node
// Hero generator for topaz-photo-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/topaz-photo.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3911'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'topaz-photo-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Local or cloud rendering','Denoise, sharpen, upscale','Subscription only'], price: 'Price', priceV: 'Subscription', lic: 'License', licV: 'Closed source', plat: 'Platform', platV: 'Mac, Windows', footer: 'PromptQuorum Guide' },
  de: { hl: ['Lokales oder Cloud-Rendering','Entrauschen, Schärfen, Hochskalieren','Nur im Abo'], price: 'Preis', priceV: 'Abo', lic: 'Lizenz', licV: 'Nicht quelloffen', plat: 'Plattform', platV: 'Mac, Windows', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Rendu local ou cloud','Débruiter, accentuer, agrandir','Abonnement uniquement'], price: 'Prix', priceV: 'Abonnement', lic: 'Licence', licV: 'Code fermé', plat: 'Plateforme', platV: 'Mac, Windows', footer: 'Guide PromptQuorum' },
  es: { hl: ['Renderizado local o en la nube','Reducir ruido, nitidez, ampliar','Solo por suscripción'], price: 'Precio', priceV: 'Suscripción', lic: 'Licencia', licV: 'Código cerrado', plat: 'Plataforma', platV: 'Mac, Windows', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['ローカルまたはクラウド処理','ノイズ除去・シャープ化・拡大','サブスク専用'], price: '価格', priceV: 'サブスク', lic: 'ライセンス', licV: 'クローズド', plat: '対応OS', platV: 'Mac・Windows', footer: 'PromptQuorumガイド' },
  zh: { hl: ['本地或云端渲染','降噪、锐化、放大','仅限订阅'], price: '价格', priceV: '订阅', lic: '许可证', licV: '闭源', plat: '平台', platV: 'Mac、Windows', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Renderização local ou na nuvem','Ruído, nitidez, ampliação','Apenas por assinatura'], price: 'Preço', priceV: 'Assinatura', lic: 'Licença', licV: 'Código fechado', plat: 'Plataforma', platV: 'Mac, Windows', footer: 'Guia PromptQuorum' },
  ar: { hl: ['معالجة محلية أو سحابية','إزالة الضوضاء والحدّة والتكبير','بالاشتراك فقط'], price: 'السعر', priceV: 'اشتراك', lic: 'الرخصة', licV: 'مغلق المصدر', plat: 'المنصة', platV: 'Mac وWindows', footer: 'دليل PromptQuorum' },
  ko: { hl: ['로컬 또는 클라우드 렌더링','노이즈 제거·선명화·확대','구독 전용'], price: '가격', priceV: '구독', lic: '라이선스', licV: '비공개 소스', plat: '플랫폼', platV: 'Mac·Windows', footer: 'PromptQuorum 가이드' },
}

// CJK titles wrap mid-word at poster width, so the poster uses a one-line short title (the highlights carry the message).
const TITLE_OVERRIDE = { zh: 'Topaz Photo 评测', ja: 'Topaz Photoレビュー', ko: 'Topaz Photo 리뷰' }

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
