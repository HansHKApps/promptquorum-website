#!/usr/bin/env node
// Hero generator for outlier-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/outlier.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3467  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3467'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  "en": {
    "title": "Outlier Review: Local AI Chat and Coding App for Mac",
    "highlights": [
      "Models run on your Mac",
      "Free version available",
      "Apple silicon only"
    ],
    "facts": [
      {
        "label": "Platform",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "Price",
        "value": "Free + Pro",
        "tone": "emerald"
      },
      {
        "label": "License",
        "value": "Proprietary",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "title": "Outlier Test: Lokale KI für Chat und Code auf dem Mac",
    "highlights": [
      "Modelle laufen auf dem Mac",
      "Gratisversion verfügbar",
      "Nur Apple Silicon"
    ],
    "facts": [
      {
        "label": "Plattform",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "Preis",
        "value": "Gratis + Pro",
        "tone": "emerald"
      },
      {
        "label": "Lizenz",
        "value": "Proprietär",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "fr": {
    "title": "Test d’Outlier : IA locale pour discuter et coder sur Mac",
    "highlights": [
      "Modèles exécutés sur le Mac",
      "Version gratuite",
      "Apple silicon seulement"
    ],
    "facts": [
      {
        "label": "Plateforme",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "Prix",
        "value": "Gratuit + Pro",
        "tone": "emerald"
      },
      {
        "label": "Licence",
        "value": "Propriétaire",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "es": {
    "title": "Reseña de Outlier: IA local para chat y código en Mac",
    "highlights": [
      "Modelos en tu Mac",
      "Versión gratuita",
      "Solo Apple silicon"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "Precio",
        "value": "Gratis + Pro",
        "tone": "emerald"
      },
      {
        "label": "Licencia",
        "value": "Propietaria",
        "tone": "slate"
      },
      {
        "label": "Versión",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "Guía de PromptQuorum"
  },
  "pt": {
    "title": "Análise do Outlier: IA local para chat e código no Mac",
    "highlights": [
      "Modelos rodam no Mac",
      "Versão grátis",
      "Só Apple silicon"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "Preço",
        "value": "Grátis + Pro",
        "tone": "emerald"
      },
      {
        "label": "Licença",
        "value": "Proprietária",
        "tone": "slate"
      },
      {
        "label": "Versão",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ja": {
    "title": "Outlierレビュー：MacでローカルAIチャットとコーディング",
    "highlights": [
      "モデルはMac上で動作",
      "無料版あり",
      "Apple silicon専用"
    ],
    "facts": [
      {
        "label": "対応",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "価格",
        "value": "無料 + Pro",
        "tone": "emerald"
      },
      {
        "label": "ライセンス",
        "value": "プロプライエタリ",
        "tone": "slate"
      },
      {
        "label": "バージョン",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "zh": {
    "title": "Outlier 评测：在 Mac 上本地运行的 AI 聊天与编程应用",
    "highlights": [
      "模型在 Mac 上运行",
      "提供免费版",
      "仅限 Apple 芯片"
    ],
    "facts": [
      {
        "label": "平台",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "价格",
        "value": "免费 + Pro",
        "tone": "emerald"
      },
      {
        "label": "许可证",
        "value": "专有",
        "tone": "slate"
      },
      {
        "label": "版本",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "ko": {
    "title": "Outlier 리뷰: Mac에서 실행하는 로컬 AI 채팅·코딩 앱",
    "highlights": [
      "모델은 Mac에서 실행",
      "무료 버전 제공",
      "Apple silicon 전용"
    ],
    "facts": [
      {
        "label": "플랫폼",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "가격",
        "value": "무료 + Pro",
        "tone": "emerald"
      },
      {
        "label": "라이선스",
        "value": "독점",
        "tone": "slate"
      },
      {
        "label": "버전",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 가이드"
  },
  "ar": {
    "title": "مراجعة Outlier: محادثة وبرمجة بذكاء اصطناعي محلي على Mac",
    "highlights": [
      "النماذج تعمل على Mac",
      "نسخة مجانية",
      "Apple silicon فقط"
    ],
    "facts": [
      {
        "label": "المنصة",
        "value": "Mac",
        "tone": "slate"
      },
      {
        "label": "السعر",
        "value": "مجاني + Pro",
        "tone": "emerald"
      },
      {
        "label": "الترخيص",
        "value": "مملوك",
        "tone": "slate"
      },
      {
        "label": "الإصدار",
        "value": "1.11.1020",
        "tone": "amber"
      }
    ],
    "footer": "دليل PromptQuorum"
  }
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `outlier-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `outlier-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
