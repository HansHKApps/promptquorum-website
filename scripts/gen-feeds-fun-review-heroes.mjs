#!/usr/bin/env node
// Hero generator for feeds-fun-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/feeds-fun.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3611'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'feeds-fun-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: { hl: ['News reader with LLM-made tags', 'Your own scoring rules sort items', 'Hosted site or self-host with Docker'], price: 'Price', priceV: 'Free', lic: 'License', licV: 'BSD-3-Clause', plat: 'Platforms', platV: 'Web, self-hosted', footer: 'PromptQuorum Guide' },
  de: { hl: ['Newsreader mit KI-Tags per LLM', 'Eigene Regeln sortieren die Einträge', 'Gehostet oder selbst per Docker'], price: 'Preis', priceV: 'Gratis', lic: 'Lizenz', licV: 'BSD-3-Clause', plat: 'Plattformen', platV: 'Web, selbst gehostet', footer: 'PromptQuorum-Leitfaden' },
  fr: { hl: ['Lecteur de flux avec tags par LLM', 'Vos règles de score trient les items', 'Site hébergé ou Docker auto-hébergé'], price: 'Prix', priceV: 'Gratuit', lic: 'Licence', licV: 'BSD-3-Clause', plat: 'Plateformes', platV: 'Web, auto-hébergé', footer: 'Guide PromptQuorum' },
  es: { hl: ['Lector de noticias con etiquetas LLM', 'Tus reglas de puntuación ordenan', 'Sitio alojado o Docker propio'], price: 'Precio', priceV: 'Gratis', lic: 'Licencia', licV: 'BSD-3-Clause', plat: 'Plataformas', platV: 'Web, autoalojado', footer: 'Guía de PromptQuorum' },
  ja: { hl: ['LLMタグ付きニュースリーダー', '自分のルールで記事を採点', 'ホスト版かDockerで運用'], price: '価格', priceV: '無料', lic: 'ライセンス', licV: 'BSD-3-Clause', plat: '対応プラットフォーム', platV: 'Web・セルフホスト', footer: 'PromptQuorumガイド' },
  zh: { hl: ['LLM 打标签的新闻阅读器', '自定义规则给条目打分', '托管站点或 Docker 自建'], price: '价格', priceV: '免费', lic: '许可证', licV: 'BSD-3-Clause', plat: '支持平台', platV: 'Web、自托管', footer: 'PromptQuorum 指南' },
  pt: { hl: ['Leitor de notícias com tags por LLM', 'Suas regras de pontuação ordenam', 'Site hospedado ou Docker próprio'], price: 'Preço', priceV: 'Grátis', lic: 'Licença', licV: 'BSD-3-Clause', plat: 'Plataformas', platV: 'Web, auto-hospedado', footer: 'Guia PromptQuorum' },
  ar: { hl: ['قارئ أخبار بوسوم من نموذج لغوي', 'قواعدك الخاصة ترتب العناصر', 'موقع مستضاف أو Docker ذاتي'], price: 'السعر', priceV: 'مجاني', lic: 'الرخصة', licV: 'BSD-3-Clause', plat: 'المنصات', platV: 'ويب، ذاتي الاستضافة', footer: 'دليل PromptQuorum' },
  ko: { hl: ['LLM 태그 뉴스 리더', '내 규칙으로 항목 점수 매기기', '호스팅 사이트 또는 Docker'], price: '가격', priceV: '무료', lic: '라이선스', licV: 'BSD-3-Clause', plat: '플랫폼', platV: '웹, 셀프호스팅', footer: 'PromptQuorum 가이드' },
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
