#!/usr/bin/env node
// Hero generator for locul-review (all 9 locales). Sparse poster: localized title + <=3 short highlights,
// facts strip from src/lib/power-local-llm/apps/locul.ts (platforms, price, license, version).
// Needs the dev server: npx next dev --webpack --port 3492  (HERO_BASE overrides)
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3492'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')

const SPECS = {
  "en": {
    "title": "Locul Review: Scheduled AI Bots on Mac and Windows",
    "highlights": [
      "Scheduled AI bots",
      "Cloud or local models",
      "Memory from your notes"
    ],
    "facts": [
      {
        "label": "Platform",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "Price",
        "value": "Free + paid",
        "tone": "emerald"
      },
      {
        "label": "License",
        "value": "Closed source",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "title": "Locul im Überblick: Geplante KI-Bots für Mac und Windows",
    "highlights": [
      "Geplante KI-Bots",
      "Cloud oder lokal",
      "Gedächtnis aus Notizen"
    ],
    "facts": [
      {
        "label": "Plattform",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "Preis",
        "value": "Gratis + Abo",
        "tone": "emerald"
      },
      {
        "label": "Lizenz",
        "value": "Closed Source",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "es": {
    "title": "Reseña de Locul: bots de IA programados en Mac y Windows",
    "highlights": [
      "Bots de IA programados",
      "Modelos en la nube o locales",
      "Memoria de tus notas"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "Precio",
        "value": "Gratis + pago",
        "tone": "emerald"
      },
      {
        "label": "Licencia",
        "value": "Código cerrado",
        "tone": "slate"
      },
      {
        "label": "Versión",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "Guía de PromptQuorum"
  },
  "fr": {
    "title": "Avis sur Locul : des bots IA planifiés sur Mac et Windows",
    "highlights": [
      "Bots IA planifiés",
      "Modèles cloud ou locaux",
      "Mémoire issue des notes"
    ],
    "facts": [
      {
        "label": "Plateforme",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "Prix",
        "value": "Gratuit + payant",
        "tone": "emerald"
      },
      {
        "label": "Licence",
        "value": "Code fermé",
        "tone": "slate"
      },
      {
        "label": "Version",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "ja": {
    "title": "Loculレビュー：Mac・Windowsで定期実行するAIボット",
    "highlights": [
      "定期実行のAIボット",
      "クラウドかローカル",
      "メモから記憶を作成"
    ],
    "facts": [
      {
        "label": "対応",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "価格",
        "value": "無料+有料",
        "tone": "emerald"
      },
      {
        "label": "ライセンス",
        "value": "非公開",
        "tone": "slate"
      },
      {
        "label": "バージョン",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "pt": {
    "title": "Análise do Locul: bots de IA agendados no Mac e Windows",
    "highlights": [
      "Bots de IA agendados",
      "Modelos na nuvem ou locais",
      "Memória das suas notas"
    ],
    "facts": [
      {
        "label": "Plataforma",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "Preço",
        "value": "Grátis + pago",
        "tone": "emerald"
      },
      {
        "label": "Licença",
        "value": "Código fechado",
        "tone": "slate"
      },
      {
        "label": "Versão",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ar": {
    "title": "مراجعة Locul: روبوتات ذكاء اصطناعي مجدولة على Mac وWindows",
    "highlights": [
      "روبوتات ذكاء اصطناعي مجدولة",
      "نماذج سحابية أو محلية",
      "ذاكرة من ملاحظاتك"
    ],
    "facts": [
      {
        "label": "المنصة",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "السعر",
        "value": "مجاني + مدفوع",
        "tone": "emerald"
      },
      {
        "label": "الترخيص",
        "value": "مغلق المصدر",
        "tone": "slate"
      },
      {
        "label": "الإصدار",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "دليل PromptQuorum"
  },
  "zh": {
    "title": "Locul 评测：在 Mac 和 Windows 上定时运行 AI 机器人",
    "highlights": [
      "定时运行的 AI 机器人",
      "云端或本地模型",
      "用笔记建立记忆"
    ],
    "facts": [
      {
        "label": "平台",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "价格",
        "value": "免费+付费",
        "tone": "emerald"
      },
      {
        "label": "许可证",
        "value": "闭源",
        "tone": "slate"
      },
      {
        "label": "版本",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "ko": {
    "title": "Locul 리뷰: Mac·Windows에서 예약 실행하는 AI 봇",
    "highlights": [
      "예약 실행 AI 봇",
      "클라우드 또는 로컬 모델",
      "노트 기반 메모리"
    ],
    "facts": [
      {
        "label": "플랫폼",
        "value": "Mac, Windows",
        "tone": "slate"
      },
      {
        "label": "가격",
        "value": "무료+유료",
        "tone": "emerald"
      },
      {
        "label": "라이선스",
        "value": "비공개",
        "tone": "slate"
      },
      {
        "label": "버전",
        "value": "1.0.100",
        "tone": "amber"
      }
    ],
    "footer": "PromptQuorum 가이드"
  }
}

async function main() {
  let generated = 0
  for (const [lang, spec] of Object.entries(SPECS)) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const webpPath = path.join(IMAGES_DIR, `locul-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, ...spec }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `locul-review-hero-${lang}.png`)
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
