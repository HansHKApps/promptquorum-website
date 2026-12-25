#!/usr/bin/env node
// Hero generator for specstory-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/specstory.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'specstory-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Saves agent chats as Markdown", "Cursor, Copilot and terminal agents", "Analytics on by default"], "price": "Price", "priceV": "Free (cloud extra)", "lic": "License", "licV": "Apache 2.0 CLI", "plat": "Platforms", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Agenten-Chats als Markdown", "Cursor, Copilot, Terminal-Agenten", "Analyse ab Werk an"], "price": "Preis", "priceV": "Gratis (Cloud extra)", "lic": "Lizenz", "licV": "CLI: Apache 2.0", "plat": "Plattformen", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Sessions d’agents en Markdown", "Cursor, Copilot et terminal", "Statistiques activées d’office"], "price": "Prix", "priceV": "Gratuit (cloud à part)", "lic": "Licence", "licV": "CLI Apache 2.0", "plat": "Plateformes", "platV": "Mac · Windows · Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Chats de agentes en Markdown", "Cursor, Copilot y terminal", "Analítica activada de serie"], "price": "Precio", "priceV": "Gratis (nube aparte)", "lic": "Licencia", "licV": "CLI Apache 2.0", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Conversas em Markdown", "Cursor, Copilot e terminal", "Análise ligada por padrão"], "price": "Preço", "priceV": "Grátis (nuvem à parte)", "lic": "Licença", "licV": "CLI Apache 2.0", "plat": "Plataformas", "platV": "Mac · Windows · Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["会話をMarkdownで保存", "Cursorと端末の各種AI", "利用分析は初期状態で有効"], "price": "価格", "priceV": "無料（クラウド別）", "lic": "ライセンス", "licV": "CLIはApache 2.0", "plat": "対応OS", "platV": "Mac · Windows · Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["对话保存为 Markdown", "支持 Cursor 与终端智能体", "使用统计默认开启"], "price": "价格", "priceV": "免费（云端另计）", "lic": "许可证", "licV": "命令行 Apache 2.0", "plat": "支持平台", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["حفظ المحادثات بصيغة Markdown", "لمحرر Cursor ووكلاء الطرفية", "الإحصاءات مفعّلة افتراضياً"], "price": "السعر", "priceV": "مجاني (السحابة منفصلة)", "lic": "الترخيص", "licV": "الأداة: Apache 2.0", "plat": "المنصات", "platV": "Mac · Windows · Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["대화를 Markdown으로 저장", "Cursor와 터미널 에이전트", "사용 통계 기본 켜짐"], "price": "가격", "priceV": "무료(클라우드 별도)", "lic": "라이선스", "licV": "CLI Apache 2.0", "plat": "플랫폼", "platV": "Mac · Windows · Linux", "footer": "PromptQuorum 가이드"},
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
