#!/usr/bin/env node
// Hero generator for hexabot-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/hexabot.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'hexabot-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Self-hosted AI workflow platform", "Free plan: 1 user, 10 workflows", "Local models via OpenAI API"], "price": "Price", "priceV": "Free plan", "lic": "Licence", "licV": "FCL-1.0", "plat": "Platforms", "platV": "Self-hosted", "footer": "PromptQuorum Guide"},
  de: {"hl": ["KI-Workflows selbst hosten", "Gratis: 1 Nutzer, 10 Workflows", "Lokale Modelle per OpenAI-API"], "price": "Preis", "priceV": "Gratisplan", "lic": "Lizenz", "licV": "FCL-1.0", "plat": "Plattformen", "platV": "Selbst gehostet", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Flux IA auto-hébergés", "Gratuit : 1 utilisateur, 10 flux", "Modèles locaux via API OpenAI"], "price": "Prix", "priceV": "Offre gratuite", "lic": "Licence", "licV": "FCL-1.0", "plat": "Plateformes", "platV": "Auto-hébergé", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Flujos de IA autoalojados", "Gratis: 1 usuario, 10 flujos", "Modelos locales vía API OpenAI"], "price": "Precio", "priceV": "Plan gratis", "lic": "Licencia", "licV": "FCL-1.0", "plat": "Plataformas", "platV": "Autoalojado", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Fluxos de IA auto-hospedados", "Grátis: 1 usuário, 10 fluxos", "Modelos locais via API OpenAI"], "price": "Preço", "priceV": "Plano grátis", "lic": "Licença", "licV": "FCL-1.0", "plat": "Plataformas", "platV": "Auto-hospedado", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["AIワークフローを自前運用", "無料は1ユーザー・10件まで", "OpenAI互換でローカル接続"], "price": "価格", "priceV": "無料プラン", "lic": "ライセンス", "licV": "FCL-1.0", "plat": "対応プラットフォーム", "platV": "セルフホスト", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["自托管 AI 工作流平台", "免费版限 1 人、10 个工作流", "本地模型走 OpenAI 兼容接口"], "price": "价格", "priceV": "有免费版", "lic": "许可证", "licV": "FCL-1.0", "plat": "支持平台", "platV": "自托管", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["مسارات ذكاء اصطناعي بنفسك", "مجانًا: مستخدم و10 مسارات", "نماذج محلية عبر واجهة OpenAI"], "price": "السعر", "priceV": "خطة مجانية", "lic": "الرخصة", "licV": "FCL-1.0", "plat": "المنصات", "platV": "استضافة ذاتية", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["자체 호스팅 AI 워크플로", "무료: 사용자 1명, 워크플로 10개", "OpenAI 호환 로컬 모델 연결"], "price": "가격", "priceV": "무료 플랜", "lic": "라이선스", "licV": "FCL-1.0", "plat": "플랫폼", "platV": "자체 호스팅", "footer": "PromptQuorum 가이드"},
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
