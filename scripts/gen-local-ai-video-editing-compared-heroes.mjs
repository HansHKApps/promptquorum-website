#!/usr/bin/env node
// Hero generator for local-ai-video-editing-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-video-editing-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Video Editing Apps Compared (2026)",
    "highlights": [
      "Editors, clip makers, upscaler",
      "Free and paid apps",
      "Facts from the makers"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "6"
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
    "title": "Lokale KI-Videobearbeitung: Apps im Vergleich (2026)",
    "highlights": [
      "Editoren, Clip-Tools, Upscaler",
      "Kostenlose und bezahlte Apps",
      "Angaben der Hersteller"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "6"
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
    "title": "Montage vidéo par IA locale : applications comparées (2026)",
    "highlights": [
      "Éditeurs, extraits et upscaling",
      "Applis gratuites et payantes",
      "Données des éditeurs"
    ],
    "facts": [
      {
        "label": "Applications",
        "value": "6"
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
    "title": "ローカルAI動画編集アプリ比較（2026年）",
    "highlights": [
      "編集・ショート生成・高画質化",
      "無料と有料のアプリ",
      "提供元の公式情報"
    ],
    "facts": [
      {
        "label": "アプリ数",
        "value": "6"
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
    "title": "本地 AI 视频编辑应用对比（2026）",
    "highlights": [
      "剪辑、短片与画质提升",
      "免费与付费应用",
      "信息来自开发者"
    ],
    "facts": [
      {
        "label": "应用数",
        "value": "6"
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
    "title": "Edición de vídeo con IA local: apps comparadas (2026)",
    "highlights": [
      "Editores, clips y escalado",
      "Apps gratis y de pago",
      "Datos de los fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "6"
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
    "title": "Edição de vídeo com IA local: apps comparados (2026)",
    "highlights": [
      "Editores, cortes e upscaling",
      "Apps grátis e pagos",
      "Dados dos fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "6"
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
    "title": "تطبيقات تحرير الفيديو بالذكاء الاصطناعي المحلي (2026)",
    "highlights": [
      "تحرير ومقاطع قصيرة",
      "تطبيقات مجانية ومدفوعة",
      "معلومات من المطوّرين"
    ],
    "facts": [
      {
        "label": "التطبيقات",
        "value": "6"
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
    "title": "로컬 AI 영상 편집 앱 비교(2026)",
    "highlights": [
      "편집·쇼츠·업스케일링",
      "무료와 유료 앱",
      "개발사 공식 정보"
    ],
    "facts": [
      {
        "label": "앱 수",
        "value": "6"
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
  const png = path.join(IMAGES_DIR, `local-ai-video-editing-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
