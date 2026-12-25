#!/usr/bin/env node
// Hero generator for apache-maka-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/apache-maka.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'apache-maka-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorRef: () => ({}) }))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Open-source agent workspace", "Works with local models", "0.3.0 builds: no developer signature"], "price": "Price", "priceV": "Free", "lic": "License", "licV": "Apache-2.0", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Quelloffener Agenten-Arbeitsplatz", "Läuft mit lokalen Modellen", "0.3.0: ohne Entwicklersignatur"], "price": "Preis", "priceV": "Gratis", "lic": "Lizenz", "licV": "Apache-2.0", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Espace d'agents open source", "Compatible modèles locaux", "0.3.0 : sans signature développeur"], "price": "Prix", "priceV": "Gratuit", "lic": "Licence", "licV": "Apache-2.0", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Espacio de agentes de código abierto", "Funciona con modelos locales", "0.3.0: sin firma de desarrollador"], "price": "Precio", "priceV": "Gratis", "lic": "Licencia", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Espaço de agentes de código aberto", "Funciona com modelos locais", "0.3.0: sem assinatura de desenvolvedor"], "price": "Preço", "priceV": "Grátis", "lic": "Licença", "licV": "Apache-2.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["オープンソースのエージェント環境", "ローカルモデルに対応", "0.3.0版は開発者署名なし"], "price": "価格", "priceV": "無料", "lic": "ライセンス", "licV": "Apache-2.0", "plat": "対応OS", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["开源智能体工作区", "支持本地模型", "0.3.0 无开发者签名"], "price": "价格", "priceV": "免费", "lic": "许可证", "licV": "Apache-2.0", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["مساحة عمل مفتوحة المصدر للوكلاء", "تعمل بالنماذج المحلية", "الإصدار 0.3.0 بلا توقيع مطوّر"], "price": "السعر", "priceV": "مجاني", "lic": "الرخصة", "licV": "Apache-2.0", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["오픈소스 에이전트 작업 공간", "로컬 모델 지원", "0.3.0은 개발자 서명 없음"], "price": "가격", "priceV": "무료", "lic": "라이선스", "licV": "Apache-2.0", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
