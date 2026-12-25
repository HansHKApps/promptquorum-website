#!/usr/bin/env node
// Hero generator for local-ai-camera-smart-home-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-camera-smart-home-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Camera and Smart Home Tools Compared (2026)",
    "highlights": [
      "Recording, detection, descriptions",
      "Local model options",
      "Facts from the makers"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "3"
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
    "title": "Lokale KI für Kameras und Smart Home im Vergleich (2026)",
    "highlights": [
      "Aufzeichnung und Erkennung",
      "Lokale Modelle möglich",
      "Angaben der Hersteller"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "3"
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
    "title": "IA locale pour caméras et maison connectée : comparatif (2026)",
    "highlights": [
      "Enregistrement et détection",
      "Modèles locaux possibles",
      "Données des éditeurs"
    ],
    "facts": [
      {
        "label": "Applications",
        "value": "3"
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
    "title": "ローカルAIのカメラ・スマートホーム向けツール比較（2026年）",
    "highlights": [
      "録画・検出・説明",
      "ローカルモデル対応",
      "提供元の公式情報"
    ],
    "facts": [
      {
        "label": "アプリ数",
        "value": "3"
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
    "title": "本地 AI 摄像头与智能家居工具对比（2026）",
    "highlights": [
      "录像、检测与描述",
      "支持本地模型",
      "信息来自开发者"
    ],
    "facts": [
      {
        "label": "应用数",
        "value": "3"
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
    "title": "IA local para cámaras y hogar inteligente: comparativa (2026)",
    "highlights": [
      "Grabación y detección",
      "Con modelos locales",
      "Datos de los fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "3"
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
    "title": "IA local para câmeras e casa inteligente: comparativo (2026)",
    "highlights": [
      "Gravação e detecção",
      "Com modelos locais",
      "Dados dos fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "3"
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
    "title": "أدوات الكاميرات والمنزل الذكي بالذكاء المحلي",
    "highlights": [
      "تسجيل وكشف ووصف",
      "خيارات نماذج محلية",
      "معلومات من المطوّرين"
    ],
    "facts": [
      {
        "label": "التطبيقات",
        "value": "3"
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
    "title": "로컬 AI 카메라·스마트홈 도구 비교(2026)",
    "highlights": [
      "녹화·감지·설명",
      "로컬 모델 옵션",
      "개발사 공식 정보"
    ],
    "facts": [
      {
        "label": "앱 수",
        "value": "3"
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
  const png = path.join(IMAGES_DIR, `local-ai-camera-smart-home-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
