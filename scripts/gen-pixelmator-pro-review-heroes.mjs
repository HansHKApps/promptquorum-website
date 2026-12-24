#!/usr/bin/env node
// Hero generator for pixelmator-pro-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/pixelmator-pro.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'pixelmator-pro-review'

const L = {
  en: { title: 'Pixelmator Pro Review', hl: ['ML tools: Apple does not say where','Generative tools use cloud','Mac and iPad'], price: 'Price', priceV: 'One-time or subscription', lic: 'License', licV: 'Closed source', plat: 'Platform', platV: 'Mac, iPad', footer: 'PromptQuorum Guide' },
  de: { title: 'Pixelmator Pro Rezension', hl: ['ML-Werkzeuge: Ort unbekannt','Generative Tools in der Cloud','Mac und iPad'], price: 'Preis', priceV: 'Einmalkauf oder Abo', lic: 'Lizenz', licV: 'Nicht quelloffen', plat: 'Plattform', platV: 'Mac, iPad', footer: 'PromptQuorum-Leitfaden' },
  fr: { title: 'Test de Pixelmator Pro', hl: ['Outils ML : lieu non précisé','Outils génératifs en cloud','Mac et iPad'], price: 'Prix', priceV: 'Achat unique ou abonnement', lic: 'Licence', licV: 'Code fermé', plat: 'Plateforme', platV: 'Mac, iPad', footer: 'Guide PromptQuorum' },
  es: { title: 'Reseña de Pixelmator Pro', hl: ['Herramientas ML: lugar sin indicar','Funciones generativas en la nube','Mac e iPad'], price: 'Precio', priceV: 'Compra única o suscripción', lic: 'Licencia', licV: 'Código cerrado', plat: 'Plataforma', platV: 'Mac, iPad', footer: 'Guía de PromptQuorum' },
  ja: { title: 'Pixelmator Proレビュー', hl: ['ML機能の動作場所は不明','生成機能はクラウド','MacとiPad'], price: '価格', priceV: '買い切りまたは購読', lic: 'ライセンス', licV: 'クローズド', plat: '対応OS', platV: 'Mac、iPad', footer: 'PromptQuorumガイド' },
  zh: { title: 'Pixelmator Pro 评测', hl: ['机器学习工具位置未说明','生成式功能走云端','Mac 和 iPad'], price: '价格', priceV: '一次性购买或订阅', lic: '许可证', licV: '闭源', plat: '平台', platV: 'Mac、iPad', footer: 'PromptQuorum 指南' },
  pt: { title: 'Análise do Pixelmator Pro', hl: ['Ferramentas ML: local não informado','Recursos generativos na nuvem','Mac e iPad'], price: 'Preço', priceV: 'Compra única ou assinatura', lic: 'Licença', licV: 'Código fechado', plat: 'Plataforma', platV: 'Mac, iPad', footer: 'Guia PromptQuorum' },
  ar: { title: 'مراجعة Pixelmator Pro', hl: ['أدوات التعلم الآلي: المكان غير مذكور','الميزات التوليدية في السحابة','Mac وiPad'], price: 'السعر', priceV: 'شراء لمرة واحدة أو اشتراك', lic: 'الرخصة', licV: 'مغلق المصدر', plat: 'المنصة', platV: 'Mac وiPad', footer: 'دليل PromptQuorum' },
  ko: { title: 'Pixelmator Pro 리뷰', hl: ['ML 도구 실행 위치 미공개','생성 기능은 클라우드','Mac과 iPad'], price: '가격', priceV: '일회성 또는 구독', lic: '라이선스', licV: '비공개 소스', plat: '플랫폼', platV: 'Mac, iPad', footer: 'PromptQuorum 가이드' },
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: t.title,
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
