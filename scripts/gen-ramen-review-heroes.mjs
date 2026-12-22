#!/usr/bin/env node
// Hero generator for ramen-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/ramen.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'ramen-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ["Chats saved to disk, per maker", "Long-chat speedup, maker data", "Paid plan, 14-day trial"], price: "Price", priceV: "Pro from $1.99/mo", lic: "Licence", licV: "Proprietary", plat: "Platforms", platV: "Mac, Win, Linux", footer: "PromptQuorum Guide" },
  de: { hl: ["Chats auf der Festplatte (laut Hersteller)", "Tempo bei langen Chats (Herstellerdaten)", "Bezahltarif, 14 Tage Test"], price: "Preis", priceV: "Pro ab 1,99 $/Monat", lic: "Lizenz", licV: "Proprietär", plat: "Plattformen", platV: "Mac, Win, Linux", footer: "PromptQuorum-Leitfaden" },
  fr: { hl: ["Chats sur disque (selon le fabricant)", "Longs chats accélérés (données fabricant)", "Formule payante, essai 14 jours"], price: "Prix", priceV: "Pro dès 1,99 $/mois", lic: "Licence", licV: "Propriétaire", plat: "Plateformes", platV: "Mac, Win, Linux", footer: "Guide PromptQuorum" },
  es: { hl: ["Chats en disco (según el fabricante)", "Chats largos más rápidos (datos del fabricante)", "Plan de pago, 14 días de prueba"], price: "Precio", priceV: "Pro desde $1.99/mes", lic: "Licencia", licV: "Propietaria", plat: "Plataformas", platV: "Mac, Win, Linux", footer: "Guía de PromptQuorum" },
  ja: { hl: ["チャットをディスク保存（メーカー説明）", "長いチャット高速化（メーカー値）", "有料プラン、14日トライアル"], price: "価格", priceV: "Pro 月$1.99から", lic: "ライセンス", licV: "独自仕様", plat: "対応プラットフォーム", platV: "Mac、Win、Linux", footer: "PromptQuorumガイド" },
  zh: { hl: ["聊天存入磁盘（据厂商）", "长对话提速（厂商数据）", "付费方案，14 天试用"], price: "价格", priceV: "Pro 每月 $1.99 起", lic: "许可证", licV: "专有", plat: "支持平台", platV: "Mac、Win、Linux", footer: "PromptQuorum 指南" },
  pt: { hl: ["Chats salvos em disco (segundo o fabricante)", "Chats longos mais rápidos (dados do fabricante)", "Plano pago, teste de 14 dias"], price: "Preço", priceV: "Pro a partir de US$ 1,99/mês", lic: "Licença", licV: "Proprietária", plat: "Plataformas", platV: "Mac, Win, Linux", footer: "Guia PromptQuorum" },
  ar: { hl: ["حفظ المحادثات على القرص بحسب الشركة", "تسريع المحادثات الطويلة بحسب الشركة", "خطة مدفوعة وتجربة 14 يومًا"], price: "السعر", priceV: "Pro من $1.99 شهريًا", lic: "الترخيص", licV: "مملوك", plat: "المنصات", platV: "Mac وWin وLinux", footer: "دليل PromptQuorum" },
  ko: { hl: ["채팅을 디스크에 저장(개발사 설명)", "긴 채팅 가속(개발사 자료)", "유료 플랜, 14일 체험"], price: "가격", priceV: "Pro 월 $1.99부터", lic: "라이선스", licV: "독점", plat: "플랫폼", platV: "Mac, Win, Linux", footer: "PromptQuorum 가이드" },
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
