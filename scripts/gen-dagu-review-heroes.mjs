#!/usr/bin/env node
// Hero generator for dagu-review (all 9 locales): localized title + 3 hand-written highlights + facts from apps/dagu.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'dagu-review'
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
      "Free edition: all users are admins",
      "YAML workflows with web view",
      "Local model steps possible"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "hl": [
      "Gratis: alle Nutzer sind Admins",
      "YAML-Workflows mit Weboberfläche",
      "Lokale Modelle als Schritt"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "es": {
    "hl": [
      "Gratis: todos son administradores",
      "Flujos YAML con interfaz web",
      "Pasos con modelos locales"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "Guía de PromptQuorum"
  },
  "fr": {
    "hl": [
      "Gratuit : tous les comptes admin",
      "Workflows YAML avec vue web",
      "Étapes avec modèle local"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "ja": {
    "hl": [
      "無料版は全員が管理者",
      "YAMLのワークフロー",
      "ローカルモデルも指定可"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "pt": {
    "hl": [
      "Grátis: todos são administradores",
      "Fluxos YAML com interface web",
      "Passos com modelo local"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ar": {
    "hl": [
      "المجاني: كل مستخدم مدير",
      "مسارات YAML بواجهة ويب",
      "خطوات بنموذج محلي"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "دليل PromptQuorum"
  },
  "zh": {
    "hl": [
      "免费版人人都是管理员",
      "YAML 工作流加网页界面",
      "步骤可调用本地模型"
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
        "value": "Mac, Windows, Linux"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "ko": {
    "hl": [
      "무료판은 모두가 관리자",
      "YAML 워크플로와 웹 화면",
      "로컬 모델 단계 가능"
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
        "value": "Mac, Windows, Linux"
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
