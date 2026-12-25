#!/usr/bin/env node
// Hero generator for cloud-cli-review (all 9 locales). Sparse poster: localized title + 3 hand-written highlights + facts
// (price, license, platforms) taken from src/lib/power-local-llm/apps/cloud-cli.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3442'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'cloud-cli-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}))
const article = mod.exports.article
const stripMd = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim()

const L = {
  en: {"hl": ["Web UI for coding agents", "npm server listens on your network", "Desktop app is local by default"], "price": "Price", "priceV": "Free self-hosted", "lic": "License", "licV": "AGPL-3.0", "plat": "Platforms", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum Guide"},
  de: {"hl": ["Weboberfläche für Coding-Agenten", "npm-Server lauscht im Netzwerk", "Desktop-App standardmäßig lokal"], "price": "Preis", "priceV": "Selbst gehostet gratis", "lic": "Lizenz", "licV": "AGPL-3.0", "plat": "Plattformen", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum-Leitfaden"},
  fr: {"hl": ["Interface web pour agents de code", "Le serveur npm écoute sur le réseau", "App de bureau locale par défaut"], "price": "Prix", "priceV": "Auto-hébergé gratuit", "lic": "Licence", "licV": "AGPL-3.0", "plat": "Plateformes", "platV": "Mac, Windows, Linux", "footer": "Guide PromptQuorum"},
  es: {"hl": ["Interfaz web para agentes de código", "El servidor npm escucha en tu red", "App de escritorio local por defecto"], "price": "Precio", "priceV": "Autoalojado gratis", "lic": "Licencia", "licV": "AGPL-3.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guía de PromptQuorum"},
  pt: {"hl": ["Interface web para agentes de código", "Servidor npm escuta na sua rede", "App de desktop local por padrão"], "price": "Preço", "priceV": "Auto-hospedado grátis", "lic": "Licença", "licV": "AGPL-3.0", "plat": "Plataformas", "platV": "Mac, Windows, Linux", "footer": "Guia PromptQuorum"},
  ja: {"hl": ["コーディングエージェント用UI", "npm版はネットワークで待受", "デスクトップ版は既定でローカル"], "price": "価格", "priceV": "セルフホスト無料", "lic": "ライセンス", "licV": "AGPL-3.0", "plat": "対応環境", "platV": "Mac, Windows, Linux", "footer": "PromptQuorumガイド"},
  zh: {"hl": ["编程智能体的网页界面", "npm 版默认监听网络", "桌面版默认仅本机"], "price": "价格", "priceV": "自托管免费", "lic": "许可证", "licV": "AGPL-3.0", "plat": "支持平台", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 指南"},
  ar: {"hl": ["واجهة ويب لوكلاء البرمجة", "خادم npm يستمع على شبكتك", "تطبيق سطح المكتب محلي افتراضياً"], "price": "السعر", "priceV": "مجاني ذاتياً", "lic": "الترخيص", "licV": "AGPL-3.0", "plat": "المنصات", "platV": "Mac, Windows, Linux", "footer": "دليل PromptQuorum"},
  ko: {"hl": ["코딩 에이전트용 웹 UI", "npm 서버는 네트워크에서 수신", "데스크톱 앱은 기본 로컬"], "price": "가격", "priceV": "셀프 호스팅 무료", "lic": "라이선스", "licV": "AGPL-3.0", "plat": "플랫폼", "platV": "Mac, Windows, Linux", "footer": "PromptQuorum 가이드"},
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
