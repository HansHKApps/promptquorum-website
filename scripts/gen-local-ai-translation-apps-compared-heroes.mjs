#!/usr/bin/env node
// Hero generator for local-ai-translation-apps-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-translation-apps-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Translation Apps Compared (2026)",
    "highlights": [
      "Web, subtitles, games, API",
      "Local translation options",
      "Facts from the makers"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "5"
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
    "title": "Lokale KI-Übersetzer im Vergleich (2026)",
    "highlights": [
      "Web, Untertitel, Spiele, API",
      "Lokale Übersetzung möglich",
      "Angaben der Hersteller"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "5"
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
    "title": "Applications de traduction par IA locale comparées (2026)",
    "highlights": [
      "Web, sous-titres, jeux, API",
      "Options de traduction locale",
      "Données des éditeurs"
    ],
    "facts": [
      {
        "label": "Applications",
        "value": "5"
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
    "title": "ローカルAI翻訳アプリ比較（2026年）",
    "highlights": [
      "Web・字幕・ゲーム・API",
      "ローカル翻訳に対応",
      "提供元の公式情報"
    ],
    "facts": [
      {
        "label": "アプリ数",
        "value": "5"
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
    "title": "本地 AI 翻译应用对比（2026）",
    "highlights": [
      "网页、字幕、游戏与 API",
      "本地翻译选项",
      "信息来自开发者"
    ],
    "facts": [
      {
        "label": "应用数",
        "value": "5"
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
    "title": "Apps de traducción con IA local comparadas (2026)",
    "highlights": [
      "Web, subtítulos, juegos, API",
      "Opciones de traducción local",
      "Datos de los fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "5"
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
    "title": "Apps de tradução com IA local comparados (2026)",
    "highlights": [
      "Web, legendas, jogos, API",
      "Opções de tradução local",
      "Dados dos fabricantes"
    ],
    "facts": [
      {
        "label": "Apps",
        "value": "5"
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
    "title": "مقارنة تطبيقات الترجمة بالذكاء الاصطناعي المحلي (2026)",
    "highlights": [
      "ويب ونصوص وألعاب وAPI",
      "خيارات ترجمة محلية",
      "معلومات من المطوّرين"
    ],
    "facts": [
      {
        "label": "التطبيقات",
        "value": "5"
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
    "title": "로컬 AI 번역 앱 비교(2026)",
    "highlights": [
      "웹·자막·게임·API",
      "로컬 번역 옵션",
      "개발사 공식 정보"
    ],
    "facts": [
      {
        "label": "앱 수",
        "value": "5"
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
  const png = path.join(IMAGES_DIR, `local-ai-translation-apps-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
