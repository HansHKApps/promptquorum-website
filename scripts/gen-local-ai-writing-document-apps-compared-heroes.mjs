#!/usr/bin/env node
// Hero generator for local-ai-writing-document-apps-compared (all 9 locales). Run: HERO_BASE=http://localhost:3499 node scripts/gen-local-ai-writing-document-apps-compared-heroes.mjs
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3499'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const SPECS = {
  "en": {
    "lang": "en",
    "title": "Local AI Writing, Email and Document Tools Compared (2026)",
    "highlights": [
      "Documents, email, resumes",
      "Ollama setup options",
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
    "title": "Lokale KI zum Schreiben, für E-Mail und Dokumente im Vergleich (2026)",
    "highlights": [
      "Dokumente, E-Mail, Lebenslauf",
      "Mit Ollama nutzbar",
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
    "title": "IA locale pour écrire, e-mails et documents : comparatif (2026)",
    "highlights": [
      "Documents, e-mails et CV",
      "Utilisables avec Ollama",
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
    "title": "ローカルAIの文章・メール・文書ツール比較（2026年）",
    "highlights": [
      "文書・メール・履歴書",
      "Ollamaに対応",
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
    "title": "本地 AI 写作、邮件与文档工具对比（2026）",
    "highlights": [
      "文档、邮件与简历",
      "可接入 Ollama",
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
    "title": "IA local para escribir, correo y documentos: comparativa (2026)",
    "highlights": [
      "Documentos, correo, currículum",
      "Compatibles con Ollama",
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
    "title": "IA local para escrever, e-mail e documentos: comparativo (2026)",
    "highlights": [
      "Documentos, e-mail, currículo",
      "Compatíveis com Ollama",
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
    "title": "أدوات الكتابة والبريد والمستندات بالذكاء المحلي (2026)",
    "highlights": [
      "مستندات وبريد وسيرة ذاتية",
      "تعمل مع Ollama",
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
    "title": "로컬 AI 글쓰기·이메일·문서 도구 비교(2026)",
    "highlights": [
      "문서·이메일·이력서",
      "Ollama 연동",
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
  const png = path.join(IMAGES_DIR, `local-ai-writing-document-apps-compared-hero-${lang}.png`)
  fs.writeFileSync(png, Buffer.from(await res.arrayBuffer()))
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(png.replace(/png$/, 'webp'))
  fs.unlinkSync(png)
  console.log(`OK ${lang}`)
}
