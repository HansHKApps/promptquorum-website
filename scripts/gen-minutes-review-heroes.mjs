#!/usr/bin/env node
// Hero generator for minutes-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights (<= 7 words;
// <= 16 characters for zh/ja/ko) + facts (price, license, platforms) from src/lib/power-local-llm/apps/minutes.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3434'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'minutes-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['Meetings saved as Markdown files', 'MCP clients can search them', 'MIT licensed, free per README'], price: 'Price', priceV: 'Free per README', lic: 'License', licV: 'MIT', plat: 'Runs on', platV: 'Mac, Windows, Linux CLI', footer: 'PromptQuorum Guide' },
  de: { hl: ['Meetings als Markdown-Dateien', 'MCP-Clients können sie durchsuchen', 'MIT-Lizenz, laut README kostenlos'], price: 'Preis', priceV: 'Laut README kostenlos', lic: 'Lizenz', licV: 'MIT', plat: 'Läuft auf', platV: 'Mac, Windows, Linux-CLI', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Réunions en fichiers Markdown', 'Consultables par les clients MCP', 'Licence MIT, gratuit selon README'], price: 'Prix', priceV: 'Gratuit selon README', lic: 'Licence', licV: 'MIT', plat: 'Fonctionne sur', platV: 'Mac, Windows, CLI Linux', footer: 'Guide PromptQuorum' },
  es: { hl: ['Reuniones en archivos Markdown', 'Los clientes MCP pueden buscarlas', 'Licencia MIT, gratis según README'], price: 'Precio', priceV: 'Gratis según README', lic: 'Licencia', licV: 'MIT', plat: 'Funciona en', platV: 'Mac, Windows, CLI de Linux', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['会議をMarkdownで保存', 'MCPクライアントが検索', 'MIT・READMEでは無料'], price: '価格', priceV: 'READMEでは無料', lic: 'ライセンス', licV: 'MIT', plat: '動作環境', platV: 'Mac、Windows、Linux CLI', footer: 'PromptQuorumガイド' },
  zh: { hl: ['会议保存为 Markdown', 'MCP 客户端可检索', 'MIT，README 称免费'], price: '价格', priceV: 'README 称免费', lic: '许可证', licV: 'MIT', plat: '运行于', platV: 'Mac、Windows、Linux CLI', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Reuniões em arquivos Markdown', 'Clientes MCP podem pesquisá-las', 'Licença MIT, grátis segundo README'], price: 'Preço', priceV: 'Grátis segundo README', lic: 'Licença', licV: 'MIT', plat: 'Roda em', platV: 'Mac, Windows, CLI do Linux', footer: 'Guia PromptQuorum' },
  ar: { hl: ['اجتماعات بصيغة ملفات Markdown', 'عملاء MCP يبحثون فيها', 'رخصة MIT — مجاني بحسب README'], price: 'السعر', priceV: 'مجاني بحسب README', lic: 'الترخيص', licV: 'MIT', plat: 'يعمل على', platV: 'Mac وWindows وLinux CLI', footer: 'دليل PromptQuorum' },
  ko: { hl: ['Markdown으로 회의 저장', 'MCP 클라이언트가 검색', 'MIT, README상 무료'], price: '가격', priceV: 'README상 무료', lic: '라이선스', licV: 'MIT', plat: '실행 환경', platV: 'Mac, Windows, Linux CLI', footer: 'PromptQuorum 가이드' },
}

// Arabic poster title: shortened/NBSP-joined so the RTL wrap in /api/hero-image does not leave an orphan word (fixopen-d, 2026-11-18).
const AR_TITLE = 'مراجعة Minutes — ذاكرة اجتماعات مفتوحة المصدر لوكلاء الذكاء الاصطناعي'

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const spec = {
    lang,
    title: lang === 'ar' ? AR_TITLE : stripMd(article[lang].title),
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
