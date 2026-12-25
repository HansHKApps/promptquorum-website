#!/usr/bin/env node
// Hero generator for rssbox-review (all 9 locales): localized title + 3 hand-written highlights + facts from apps/rssbox.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'rssbox-review'
const SRC = path.join(process.cwd(), `src/lib/power-local-llm/articles/${SLUG}.ts`)
const js = ts.transpileModule(fs.readFileSync(SRC, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({ authorPerson: () => ({}) }))
const article = mod.exports.article

const L = {
  "en": {
    "hl": [
      "Change the default login",
      "Translate feeds on your server",
      "Works with a local model"
    ],
    "facts": [
      {
        "label": "Price",
        "value": "Free"
      },
      {
        "label": "License",
        "value": "GPL 3.0"
      },
      {
        "label": "Platforms",
        "value": "Docker"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "hl": [
      "Standard-Login ändern",
      "Feeds auf eigenem Server",
      "Mit lokalem Modell nutzbar"
    ],
    "facts": [
      {
        "label": "Preis",
        "value": "Gratis"
      },
      {
        "label": "Lizenz",
        "value": "GPL 3.0"
      },
      {
        "label": "Plattformen",
        "value": "Docker"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "es": {
    "hl": [
      "Cambia el acceso por defecto",
      "Traduce feeds en tu servidor",
      "Admite un modelo local"
    ],
    "facts": [
      {
        "label": "Precio",
        "value": "Gratis"
      },
      {
        "label": "Licencia",
        "value": "GPL 3.0"
      },
      {
        "label": "Plataformas",
        "value": "Docker"
      }
    ],
    "footer": "Guía de PromptQuorum"
  },
  "fr": {
    "hl": [
      "Changez l’accès par défaut",
      "Flux traduits chez vous",
      "Compatible avec un modèle local"
    ],
    "facts": [
      {
        "label": "Prix",
        "value": "Gratuit"
      },
      {
        "label": "Licence",
        "value": "GPL 3.0"
      },
      {
        "label": "Plateformes",
        "value": "Docker"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "ja": {
    "hl": [
      "初期ログインは必ず変更",
      "自前サーバーで翻訳",
      "ローカルモデル対応"
    ],
    "facts": [
      {
        "label": "価格",
        "value": "無料"
      },
      {
        "label": "ライセンス",
        "value": "GPL 3.0"
      },
      {
        "label": "対応",
        "value": "Docker"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "pt": {
    "hl": [
      "Troque o login padrão",
      "Feeds traduzidos no seu servidor",
      "Funciona com modelo local"
    ],
    "facts": [
      {
        "label": "Preço",
        "value": "Grátis"
      },
      {
        "label": "Licença",
        "value": "GPL 3.0"
      },
      {
        "label": "Plataformas",
        "value": "Docker"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ar": {
    "hl": [
      "غيّر بيانات الدخول الافتراضية",
      "ترجمة الخلاصات على خادمك",
      "يعمل مع نموذج محلي"
    ],
    "facts": [
      {
        "label": "السعر",
        "value": "مجاني"
      },
      {
        "label": "الترخيص",
        "value": "GPL 3.0"
      },
      {
        "label": "المنصات",
        "value": "Docker"
      }
    ],
    "footer": "دليل PromptQuorum"
  },
  "zh": {
    "hl": [
      "先改默认账号密码",
      "自己的服务器翻译订阅",
      "可接本地模型"
    ],
    "facts": [
      {
        "label": "价格",
        "value": "免费"
      },
      {
        "label": "许可",
        "value": "GPL 3.0"
      },
      {
        "label": "平台",
        "value": "Docker"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "ko": {
    "hl": [
      "기본 로그인부터 변경",
      "내 서버에서 피드 번역",
      "로컬 모델 사용 가능"
    ],
    "facts": [
      {
        "label": "가격",
        "value": "무료"
      },
      {
        "label": "라이선스",
        "value": "GPL 3.0"
      },
      {
        "label": "플랫폼",
        "value": "Docker"
      }
    ],
    "footer": "PromptQuorum 가이드"
  }
}

let generated = 0
const failures = []
const only = process.env.LANGS ? process.env.LANGS.split(',') : null
for (const lang of Object.keys(L)) {
  if (only && !only.includes(lang)) continue
  const t = L[lang]
  const body = { lang, title: article[lang].title, highlights: t.hl, facts: t.facts, footer: t.footer }
  try {
    const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
    const png = path.join(IMAGES_DIR, `${SLUG}-hero-${lang}.png`)
    fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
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
