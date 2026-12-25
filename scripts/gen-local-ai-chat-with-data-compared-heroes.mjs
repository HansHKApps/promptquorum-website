#!/usr/bin/env node
// Hero generator for local-ai-chat-with-data-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-chat-with-data-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Chat With Your Data: Apps Compared (2026)",
    "highlights": [
      "SQL, files and spreadsheets",
      "Local model options",
      "Facts from the makers"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "4"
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
    "title": "Lokale KI für eigene Daten: Apps im Vergleich (2026)",
    "highlights": [
      "SQL, Dateien und Tabellen",
      "Lokale Modelloptionen",
      "Angaben der Hersteller"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "4"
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
    "title": "IA locale pour interroger ses données : comparatif (2026)",
    "highlights": [
      "SQL, fichiers et tableurs",
      "Options de modèle local",
      "Données des éditeurs"
    ],
    "facts": [
      {
        "label": "Applications",
        "value": "4"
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
    "title": "ローカルAIでデータに質問：アプリ比較（2026年）",
    "highlights": [
      "SQL・ファイル・表",
      "ローカルモデルの選択肢",
      "提供元の公式情報"
    ],
    "facts": [
      {
        "label": "アプリ数",
        "value": "4"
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
    "title": "用本地 AI 与数据对话：应用对比（2026）",
    "highlights": [
      "SQL、文件与表格",
      "本地模型选项",
      "信息来自开发者"
    ],
    "facts": [
      {
        "label": "应用数",
        "value": "4"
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
    "title": "IA local para preguntar a tus datos: apps comparadas (2026)",
    "highlights": [
      "SQL, archivos y hojas",
      "Opciones de modelo local",
      "Datos de los fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "4"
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
    "title": "IA local para perguntar aos seus dados: apps comparados (2026)",
    "highlights": [
      "SQL, arquivos e planilhas",
      "Opções de modelo local",
      "Dados dos fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "4"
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
    "title": "محادثة بياناتك بالذكاء المحلي",
    "highlights": [
      "SQL وملفات وجداول",
      "خيارات نموذج محلي",
      "معلومات من المطوّرين"
    ],
    "facts": [
      {
        "label": "التطبيقات",
        "value": "4"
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
    "title": "로컬 AI로 내 데이터에 질문하기: 앱 비교(2026)",
    "highlights": [
      "SQL·파일·스프레드시트",
      "로컬 모델 옵션",
      "개발사 공식 정보"
    ],
    "facts": [
      {
        "label": "앱 수",
        "value": "4"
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
  const png = path.join(IMAGES_DIR, `local-ai-chat-with-data-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
