#!/usr/bin/env node
// Hero generator for lollms-webui-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/lollms-webui.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'lollms-webui-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Successor of Lollms WebUI", "Self-hosted chat for many users", "Local engines or cloud APIs"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache 2.0", "plat": "Platforms", "platV": "Windows, Linux, Mac", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Nachfolger von Lollms WebUI", "Eigener Chat für mehrere Nutzer", "Lokale Engines oder Cloud-APIs"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache 2.0", "plat": "Plattformen", "platV": "Windows, Linux, Mac", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Successeur de Lollms WebUI", "Chat auto-hébergé multi-utilisateur", "Moteurs locaux ou API cloud"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache 2.0", "plat": "Plateformes", "platV": "Windows, Linux, Mac", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Sucesor de Lollms WebUI", "Chat propio para varios usuarios", "Motores locales o APIs en la nube"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache 2.0", "plat": "Plataformas", "platV": "Windows, Linux, Mac", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Sucessor do Lollms WebUI", "Chat próprio para vários usuários", "Motores locais ou APIs na nuvem"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache 2.0", "plat": "Plataformas", "platV": "Windows, Linux, Mac", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["Lollms WebUIの後継", "複数人で使う自前チャット", "ローカルかクラウドに接続"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache 2.0", "plat": "対応OS", "platV": "Windows, Linux, Mac", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["Lollms WebUI 的后继", "自建多用户聊天服务器", "本地引擎或云 API"], "price": "价格", "priceV": "免费", "lic": "许可", "licV": "Apache 2.0", "plat": "支持平台", "platV": "Windows, Linux, Mac", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["خلف Lollms WebUI", "محادثة خاصة لعدة مستخدمين", "محركات محلية أو واجهات سحابية"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "Apache 2.0", "plat": "المنصات", "platV": "Windows, Linux, Mac", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["Lollms WebUI의 후속작", "여러 명이 쓰는 자체 채팅", "로컬 엔진 또는 클라우드 API"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache 2.0", "plat": "플랫폼", "platV": "Windows, Linux, Mac", "footer": "PromptQuorum 가이드"},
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
