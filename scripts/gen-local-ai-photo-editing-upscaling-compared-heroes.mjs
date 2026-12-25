#!/usr/bin/env node
// Hero generator for local-ai-photo-editing-upscaling-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-photo-editing-upscaling-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Photo Editing and Upscaling Apps Compared (2026)",
    "highlights": [
      "Upscaling and editing side by side",
      "Free and paid apps",
      "Facts from the makers"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "12"
      },
      {
        "label": "Source",
        "value": "Official docs"
      },
      {
        "label": "Benchmarks",
        "value": "None"
      }
    ],
    "footer": "PromptQuorum Guide"
  },
  "de": {
    "lang": "de",
    "title": "Lokale KI-Fotobearbeitung und Upscaling: Apps im Vergleich (2026)",
    "highlights": [
      "Upscaling und Editoren im Vergleich",
      "Kostenlose und bezahlte Apps",
      "Angaben der Hersteller"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "12"
      },
      {
        "label": "Quelle",
        "value": "Offizielle Docs"
      },
      {
        "label": "Benchmarks",
        "value": "Keine"
      }
    ],
    "footer": "PromptQuorum-Leitfaden"
  },
  "fr": {
    "lang": "fr",
    "title": "Retouche photo et upscaling par IA locale : comparatif (2026)",
    "highlights": [
      "Upscaling et retouche comparés",
      "Applis gratuites et payantes",
      "Données des éditeurs"
    ],
    "facts": [
      {
        "label": "Applications",
        "value": "12"
      },
      {
        "label": "Source",
        "value": "Docs officielles"
      },
      {
        "label": "Benchmarks",
        "value": "Aucun"
      }
    ],
    "footer": "Guide PromptQuorum"
  },
  "ja": {
    "lang": "ja",
    "title": "ローカルAI写真編集・アップスケールアプリ比較（2026年）",
    "highlights": [
      "拡大と編集を一覧比較",
      "無料と有料のアプリ",
      "提供元の公式情報"
    ],
    "facts": [
      {
        "label": "アプリ数",
        "value": "12"
      },
      {
        "label": "情報源",
        "value": "公式ドキュメント"
      },
      {
        "label": "ベンチマーク",
        "value": "なし"
      }
    ],
    "footer": "PromptQuorumガイド"
  },
  "zh": {
    "lang": "zh",
    "title": "本地 AI 照片编辑与画质放大应用对比（2026）",
    "highlights": [
      "放大与修图并排对比",
      "免费与付费应用",
      "信息来自开发者"
    ],
    "facts": [
      {
        "label": "应用数",
        "value": "12"
      },
      {
        "label": "来源",
        "value": "官方文档"
      },
      {
        "label": "基准测试",
        "value": "无"
      }
    ],
    "footer": "PromptQuorum 指南"
  },
  "es": {
    "lang": "es",
    "title": "Edición de fotos y escalado con IA local: apps comparadas (2026)",
    "highlights": [
      "Escalado y edición comparados",
      "Apps gratis y de pago",
      "Datos de los fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "12"
      },
      {
        "label": "Fuente",
        "value": "Docs oficiales"
      },
      {
        "label": "Benchmarks",
        "value": "Ninguno"
      }
    ],
    "footer": "Guía PromptQuorum"
  },
  "pt": {
    "lang": "pt",
    "title": "Edição de fotos e upscaling com IA local: apps comparados (2026)",
    "highlights": [
      "Ampliação e edição lado a lado",
      "Apps grátis e pagos",
      "Dados dos fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "12"
      },
      {
        "label": "Fonte",
        "value": "Docs oficiais"
      },
      {
        "label": "Benchmarks",
        "value": "Nenhum"
      }
    ],
    "footer": "Guia PromptQuorum"
  },
  "ar": {
    "lang": "ar",
    "title": "تطبيقات تحرير الصور ورفع دقتها بالذكاء الاصطناعي المحلي (2026)",
    "highlights": [
      "رفع الدقة والتحرير معًا",
      "تطبيقات مجانية ومدفوعة",
      "معلومات من المطوّرين"
    ],
    "facts": [
      {
        "label": "التطبيقات",
        "value": "12"
      },
      {
        "label": "المصدر",
        "value": "الوثائق الرسمية"
      },
      {
        "label": "الاختبارات",
        "value": "لا يوجد"
      }
    ],
    "footer": "دليل PromptQuorum"
  },
  "ko": {
    "lang": "ko",
    "title": "로컬 AI 사진 편집·업스케일링 앱 비교(2026)",
    "highlights": [
      "업스케일링·편집 비교",
      "무료와 유료 앱",
      "개발사 공식 정보"
    ],
    "facts": [
      {
        "label": "앱 수",
        "value": "12"
      },
      {
        "label": "출처",
        "value": "공식 문서"
      },
      {
        "label": "벤치마크",
        "value": "없음"
      }
    ],
    "footer": "PromptQuorum 가이드"
  }
}

for (const [lang, spec] of Object.entries(SPECS)) {
  const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  const png = path.join(IMAGES_DIR, `local-ai-photo-editing-upscaling-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
