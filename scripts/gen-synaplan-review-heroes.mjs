#!/usr/bin/env node
// Hero generator for synaplan-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/synaplan.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'synaplan-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Self-hosted document chat", "Answers with cited sources", "Local models via Ollama"], "price": "Price", "priceV": "Free self-host", "lic": "Licence", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Self-hosted", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Dokumenten-Chat selbst hosten", "Antworten mit Quellen", "Lokale Modelle über Ollama"], "price": "Preis", "priceV": "Selbsthosting gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Selbst gehostet", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Chat documentaire auto-hébergé", "Réponses avec sources", "Modèles locaux via Ollama"], "price": "Prix", "priceV": "Gratuit chez vous", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Auto-hébergé", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Chat con documentos propio", "Respuestas con fuentes", "Modelos locales con Ollama"], "price": "Precio", "priceV": "Gratis autoalojado", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Autoalojado", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Chat com documentos próprio", "Respostas com fontes", "Modelos locais via Ollama"], "price": "Preço", "priceV": "Grátis para hospedar", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Auto-hospedado", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["文書チャットを自前運用", "出典つきの回答", "Ollamaでローカル実行"], "price": "価格", "priceV": "自前運用は無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応プラットフォーム", "platV": "セルフホスト", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["自托管文档问答", "回答附带来源", "用 Ollama 运行本地模型"], "price": "价格", "priceV": "自托管免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持平台", "platV": "自托管", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["محادثة مستنداتك على خادمك", "إجابات مع ذكر المصادر", "نماذج محلية عبر Ollama"], "price": "السعر", "priceV": "مجاني ذاتيًا", "lic": "الرخصة", "licV": "Apache-2.0", "plat": "المنصات", "platV": "استضافة ذاتية", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["자체 호스팅 문서 채팅", "출처가 있는 답변", "Ollama로 로컬 모델 실행"], "price": "가격", "priceV": "자체 호스팅 무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "플랫폼", "platV": "자체 호스팅", "footer": "PromptQuorum 가이드"},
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
