#!/usr/bin/env node
// Hero generator (no dev server) for the agent-safehouse, siliconscope and x-anylabeling reviews, all 9 locales.
// Small WebP posters: app name, localized headline and three facts. 1200x675, quality 80.
import sharp from 'sharp'
import fs from 'fs'

const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ar', 'ko']
const APPS = {
  'agent-safehouse-review': {
    name: 'Agent Safehouse', colors: ['#0F172A', '#14532D'], facts: ['macOS', 'Apache 2.0', 'v0.14.0'],
    head: {
      en: ['A deny-first sandbox', 'for coding agents'], de: ['Sandbox mit Standardverbot', 'für Coding-Agenten'], fr: ['Un bac à sable fermé', 'pour agents de code'],
      es: ['Un sandbox cerrado', 'para agentes de código'], pt: ['Um sandbox fechado', 'para agentes de código'], ja: ['コーディングエージェント用', 'サンドボックス'],
      zh: ['编程智能体的', '默认拒绝沙箱'], ar: ['بيئة معزولة', 'لوكلاء البرمجة'], ko: ['코딩 에이전트를 위한', '기본 차단 샌드박스'],
    },
  },
  'siliconscope-review': {
    name: 'SiliconScope', colors: ['#0B1020', '#1E3A8A'], facts: ['Apple Silicon', 'MIT', 'v5.0.0'],
    head: {
      en: ['What limits your', 'local model?'], de: ['Was bremst Ihr', 'lokales Modell?'], fr: ['Qu’est-ce qui freine', 'votre modèle local ?'],
      es: ['¿Qué frena tu', 'modelo local?'], pt: ['O que limita seu', 'modelo local?'], ja: ['ローカルモデルを', '抑えるものは？'],
      zh: ['什么在限制', '你的本地模型？'], ar: ['ما الذي يحدّ', 'من نموذجك المحلي؟'], ko: ['로컬 모델을', '가로막는 것은?'],
    },
  },
  'x-anylabeling-review': {
    name: 'X-AnyLabeling', colors: ['#1E1B4B', '#831843'], facts: ['Windows · Mac · Linux', 'GPL-3.0', 'v4.3.5'],
    head: {
      en: ['AI drafts the labels,', 'you check them'], de: ['KI entwirft Labels,', 'Sie prüfen'], fr: ['L’IA annote,', 'vous vérifiez'],
      es: ['La IA anota,', 'tú revisas'], pt: ['A IA rotula,', 'você confere'], ja: ['AIが下書き、', '人が確認'],
      zh: ['AI 先标注，', '你来复核'], ar: ['الذكاء الاصطناعي يوسم', 'وأنت تراجع'], ko: ['AI가 라벨 초안,', '사람이 검토'],
    },
  },
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const FONT = "'Helvetica Neue', Helvetica, 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Geeza Pro', Arial, sans-serif"

for (const [slug, a] of Object.entries(APPS)) {
  for (const lang of LANGS) {
    const rtl = lang === 'ar'
    const x = rtl ? 1128 : 72
    // With direction="rtl", librsvg anchors "start" at the right edge.
    const dir = rtl ? ' direction="rtl" text-anchor="start"' : ''
    const size = Math.max(...a.head[lang].map((l) => l.length)) > 22 ? 70 : 80
    const head = a.head[lang].map((line, i) => `<text x="${x}" y="${300 + i * 100}" font-size="${size}" font-weight="700" fill="#FFFFFF"${dir}>${esc(line)}</text>`).join('')
    let cx = 72
    const chips = a.facts.map((f) => {
      const w = f.length * 19 + 48
      const chip = `<rect x="${cx}" y="500" width="${w}" height="64" rx="32" fill="#FBBF24"/><text x="${cx + w / 2}" y="543" text-anchor="middle" font-size="32" font-weight="700" fill="#111827">${esc(f)}</text>`
      cx += w + 20
      return chip
    }).join('')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" font-family="${FONT}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.colors[0]}"/><stop offset="1" stop-color="${a.colors[1]}"/></linearGradient></defs>
<rect width="1200" height="675" fill="url(#g)"/>
<text x="72" y="140" font-size="46" font-weight="700" fill="#FBBF24">${a.name}</text>
${head}${chips}
<text x="1128" y="640" text-anchor="end" font-size="24" fill="#CBD5E1">promptquorum.com</text></svg>`
    const out = `public/images/${slug}-hero-${lang}.webp`
    await sharp(Buffer.from(svg)).webp({ quality: 80, effort: 5 }).toFile(out)
    console.log(out, Math.round(fs.statSync(out).size / 1024), 'KB')
  }
}
