#!/usr/bin/env node
// Hero generator for avibe-review (all 9 locales): localized title + 3 hand-written highlights + facts from apps/avibe.ts.
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import ts from 'typescript'

const BASE = process.env.HERO_BASE || 'http://localhost:3443'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SLUG = 'avibe-review'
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
      "Agents run on your computer",
      "The model is your choice",
      "Local model needs compatible API"
    ],
    "facts": [
      {
        "label": "Price",
        "value": "Free"
      },
      {
        "label": "License",
        "value": "MIT"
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
      "Agenten laufen auf Ihrem Rechner",
      "Das Modell wählen Sie",
      "Lokales Modell braucht API"
    ],
    "facts": [
      {
        "label": "Preis",
        "value": "Gratis"
      },
      {
        "label": "Lizenz",
        "value": "MIT"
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
      "Agentes en tu propio equipo",
      "El modelo lo eliges tú",
      "Modelo local: API compatible"
    ],
    "facts": [
      {
        "label": "Precio",
        "value": "Gratis"
      },
      {
        "label": "Licencia",
        "value": "MIT"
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
      "Agents sur votre ordinateur",
      "Le modèle reste votre choix",
      "Modèle local : API compatible"
    ],
    "facts": [
      {
        "label": "Prix",
        "value": "Gratuit"
      },
      {
        "label": "Licence",
        "value": "MIT"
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
      "エージェントは自分のPC",
      "モデルは自分で選ぶ",
      "ローカルは互換APIが必要"
    ],
    "facts": [
      {
        "label": "価格",
        "value": "無料"
      },
      {
        "label": "ライセンス",
        "value": "MIT"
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
      "Agentes no seu computador",
      "O modelo é escolha sua",
      "Modelo local: API compatível"
    ],
    "facts": [
      {
        "label": "Preço",
        "value": "Grátis"
      },
      {
        "label": "Licença",
        "value": "MIT"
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
      "الوكلاء على حاسوبك",
      "النموذج من اختيارك",
      "النموذج المحلي يحتاج توافقًا"
    ],
    "facts": [
      {
        "label": "السعر",
        "value": "مجاني"
      },
      {
        "label": "الترخيص",
        "value": "MIT"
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
      "智能体跑在你的电脑上",
      "模型由你选择",
      "本地模型需接口兼容"
    ],
    "facts": [
      {
        "label": "价格",
        "value": "免费"
      },
      {
        "label": "许可",
        "value": "MIT"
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
      "에이전트는 내 컴퓨터에서",
      "모델은 내가 선택",
      "로컬 모델은 호환 API 필요"
    ],
    "facts": [
      {
        "label": "가격",
        "value": "무료"
      },
      {
        "label": "라이선스",
        "value": "MIT"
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
