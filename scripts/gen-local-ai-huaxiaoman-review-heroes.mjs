#!/usr/bin/env node
// Hero generator for local-ai-huaxiaoman-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/local-ai-huaxiaoman.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3491  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3491'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  "en": {
    "title": "Local AI: Offline Private Chat Review (Huaxiaoman, iPhone)",
    "highlights": [
      "Models run on your iPhone",
      "Photo and file questions",
      "One-time unlock"
    ],
    "facts": [
      {
        "label": "Platform",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "Price",
        "value": "Free + unlock",
        "tone": "emerald"
      },
      {
        "label": "License",
        "value": "Closed source",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "title": "Local AI: Offline Private Chat: Rezension (Huaxiaoman, iPhone)",
    "highlights": [
      "Modelle laufen auf dem iPhone",
      "Fragen zu Fotos und Dateien",
      "Einmalkauf statt Abo"
    ],
    "facts": [
      {
        "label": "Plattform",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "Preis",
        "value": "Gratis + Kauf",
        "tone": "emerald"
      },
      {
        "label": "Lizenz",
        "value": "Closed Source",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "fr": {
    "title": "Avis sur Local AI: Offline Private Chat (Huaxiaoman, iPhone)",
    "highlights": [
      "Modèles sur votre iPhone",
      "Questions sur photos et fichiers",
      "Achat unique"
    ],
    "facts": [
      {
        "label": "Plateforme",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "Prix",
        "value": "Gratuit + achat",
        "tone": "emerald"
      },
      {
        "label": "Licence",
        "value": "Code fermé",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "es": {
    "title": "Reseña de Local AI: Offline Private Chat (Huaxiaoman, iPhone)",
    "highlights": [
      "Modelos en tu iPhone",
      "Preguntas sobre fotos y archivos",
      "Compra única"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "Precio",
        "value": "Gratis + compra",
        "tone": "emerald"
      },
      {
        "label": "Licencia",
        "value": "Código cerrado",
        "tone": "slate"
      },
      {
        "label": "Versión",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "Guía de PromptQuorum"
  },
  "pt": {
    "title": "Análise do Local AI: Offline Private Chat (Huaxiaoman, iPhone)",
    "highlights": [
      "Modelos no seu iPhone",
      "Perguntas sobre fotos e arquivos",
      "Compra única"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "Preço",
        "value": "Grátis + compra",
        "tone": "emerald"
      },
      {
        "label": "Licença",
        "value": "Código fechado",
        "tone": "slate"
      },
      {
        "label": "Versão",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ja": {
    "title": "Local AI: Offline Private Chat レビュー（Huaxiaoman、iPhone）",
    "highlights": [
      "モデルはiPhone上で動作",
      "写真やファイルに質問",
      "買い切りで解除"
    ],
    "facts": [
      {
        "label": "対応",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "価格",
        "value": "無料+買い切り",
        "tone": "emerald"
      },
      {
        "label": "ライセンス",
        "value": "非公開",
        "tone": "slate"
      },
      {
        "label": "バージョン",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "zh": {
    "title": "Local AI: Offline Private Chat 评测（Huaxiaoman，iPhone）",
    "highlights": [
      "模型在 iPhone 上运行",
      "照片和文件提问",
      "一次性解锁"
    ],
    "facts": [
      {
        "label": "平台",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "价格",
        "value": "免费+解锁",
        "tone": "emerald"
      },
      {
        "label": "许可证",
        "value": "闭源",
        "tone": "slate"
      },
      {
        "label": "版本",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "ko": {
    "title": "Local AI: Offline Private Chat 리뷰 (Huaxiaoman, iPhone)",
    "highlights": [
      "모델은 iPhone에서 실행",
      "사진·파일 질문",
      "일회성 해제"
    ],
    "facts": [
      {
        "label": "플랫폼",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "가격",
        "value": "무료+결제",
        "tone": "emerald"
      },
      {
        "label": "라이선스",
        "value": "비공개",
        "tone": "slate"
      },
      {
        "label": "버전",
        "value": "1.0.10",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 가이드"
  },
  "ar": {
    "title": "مراجعة Local AI: Offline Private Chat (من Huaxiaoman على iPhone)",
    "highlights": [
      "النماذج تعمل على iPhone",
      "أسئلة عن الصور والملفات",
      "شراء لمرة واحدة"
    ],
    "facts": [
      {
        "label": "المنصة",
        "value": "iPhone, iPad",
        "tone": "slate"
      },
      {
        "label": "السعر",
        "value": "مجاني + شراء",
        "tone": "emerald"
      },
      {
        "label": "الترخيص",
        "value": "مغلق المصدر",
        "tone": "slate"
      },
      {
        "label": "الإصدار",
        "value": "1.0.10",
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
    const webpPath = path.join(IMAGES_DIR, `local-ai-huaxiaoman-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `local-ai-huaxiaoman-review-hero-${lang}.png`)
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
