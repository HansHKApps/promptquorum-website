#!/usr/bin/env node
// Hero generator for local-ai-browser-sidebars-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-browser-sidebars-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Browser Sidebars Compared (2026)",
    "highlights": [
      "Browsers and an extension",
      "Ollama setup options",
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
    "title": "KI-Seitenleisten im Browser: lokale Optionen im Vergleich (2026)",
    "highlights": [
      "Browser und eine Erweiterung",
      "Mit Ollama nutzbar",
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
    "title": "Barres latérales IA du navigateur : options locales (2026)",
    "highlights": [
      "Navigateurs et extension",
      "Utilisables avec Ollama",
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
    "title": "ローカルAIブラウザサイドバー比較（2026年）",
    "highlights": [
      "ブラウザと拡張機能",
      "Ollamaに対応",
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
    "title": "本地 AI 浏览器侧边栏对比（2026）",
    "highlights": [
      "浏览器与扩展",
      "可接入 Ollama",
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
    "title": "Barras laterales de IA en el navegador, con opción local (2026)",
    "highlights": [
      "Navegadores y extensión",
      "Compatibles con Ollama",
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
    "title": "Barras laterais de IA no navegador, com opção local (2026)",
    "highlights": [
      "Navegadores e extensão",
      "Compatíveis com Ollama",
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
    "title": "الأشرطة الجانبية للذكاء في المتصفح مع خيار محلي (2026)",
    "highlights": [
      "متصفحات وإضافة",
      "تعمل مع Ollama",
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
    "title": "로컬 AI 브라우저 사이드바 비교(2026)",
    "highlights": [
      "브라우저와 확장",
      "Ollama 연동",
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
  const png = path.join(IMAGES_DIR, `local-ai-browser-sidebars-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
