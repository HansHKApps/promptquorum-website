#!/usr/bin/env node
// Hero generator for pi-desktop-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/pi-desktop.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'pi-desktop-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl":["Agent workspace for your desktop","Local or cloud models","Plugins run with your rights"],"price":"Price","priceV":"Free","lic":"License","licV":"LGPL-3.0","plat":"Platforms","platV":"Mac, Windows, Linux","footer":"PromptQuorum Guide"},
  de: {"hl":["Arbeitsplatz für KI-Agenten","Lokale oder Cloud-Modelle","Plugins mit Ihren Rechten"],"price":"Preis","priceV":"Gratis","lic":"Lizenz","licV":"LGPL-3.0","plat":"Plattformen","platV":"Mac, Windows, Linux","footer":"PromptQuorum-Leitfaden"},
  es: {"hl":["Escritorio para agentes de IA","Modelos locales o en la nube","Plugins con tus permisos"],"price":"Precio","priceV":"Gratis","lic":"Licencia","licV":"LGPL-3.0","plat":"Plataformas","platV":"Mac, Windows, Linux","footer":"Guía de PromptQuorum"},
  fr: {"hl":["Un bureau pour agents IA","Modèles locaux ou cloud","Plugins avec vos droits"],"price":"Prix","priceV":"Gratuit","lic":"Licence","licV":"LGPL-3.0","plat":"Plateformes","platV":"Mac, Windows, Linux","footer":"Guide PromptQuorum"},
  ja: {"hl":["AIエージェント用の作業環境","ローカルもクラウドも対応","プラグインは自分の権限で動作"],"price":"価格","priceV":"無料","lic":"ライセンス","licV":"LGPL-3.0","plat":"対応プラットフォーム","platV":"Mac, Windows, Linux","footer":"PromptQuorumガイド"},
  pt: {"hl":["Desktop para agentes de IA","Modelos locais ou em nuvem","Plugins com suas permissões"],"price":"Preço","priceV":"Grátis","lic":"Licença","licV":"LGPL-3.0","plat":"Plataformas","platV":"Mac, Windows, Linux","footer":"Guia PromptQuorum"},
  ar: {"hl":["بيئة مكتبية لوكلاء الذكاء الاصطناعي","نماذج محلية أو سحابية","الإضافات تعمل بصلاحياتك"],"price":"السعر","priceV":"مجاني","lic":"الرخصة","licV":"LGPL-3.0","plat":"المنصات","platV":"Mac, Windows, Linux","footer":"دليل PromptQuorum"},
  zh: {"hl":["AI 智能体桌面工作区","本地或云端模型","插件以你的权限运行"],"price":"价格","priceV":"免费","lic":"许可证","licV":"LGPL-3.0","plat":"支持平台","platV":"Mac, Windows, Linux","footer":"PromptQuorum 指南"},
  ko: {"hl":["AI 에이전트 데스크톱 작업 환경","로컬 또는 클라우드 모델","플러그인은 내 권한으로 실행"],"price":"가격","priceV":"무료","lic":"라이선스","licV":"LGPL-3.0","plat":"플랫폼","platV":"Mac, Windows, Linux","footer":"PromptQuorum 가이드"},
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
