#!/usr/bin/env node
// Hero generator (no dev server) for the opensre, synapseorch, fast-agent, areno and okf-agent-memory reviews, all 9 locales.
// Small WebP posters: app name, localized headline and three facts. 1200x675, quality 80.
import sharp from 'sharp'
import fs from 'fs'

const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ar', 'ko']
const APPS = {
  'opensre-review': {
    name: 'OpenSRE', colors: ['#0F172A', '#7C2D12'], facts: ['Mac · Linux · Windows', 'Apache 2.0', 'v0.1.2027.1.2'],
    head: { en: ['A 30-day health', 'report for your CI'], de: ['30-Tage-Bericht', 'für Ihre CI'], fr: ['Bilan de 30 jours', 'pour votre CI'], es: ['Informe de 30 días', 'de tu CI'], pt: ['Relatório de 30 dias', 'da sua CI'], ja: ['CIの30日分を', 'まとめて診断'], zh: ['给 CI 做一份', '30 天体检'], ar: ['تقرير 30 يومًا', 'عن خط CI'], ko: ['CI 상태를', '30일 보고서로'] },
  },
  'synapseorch-review': {
    name: 'SynapseOrch', colors: ['#0B1020', '#4C1D95'], facts: ['Self-hosted', 'AGPL-3.0', 'v2.2.14'],
    head: { en: ['Every agent gets', 'its own API'], de: ['Jeder Agent bekommt', 'eine eigene API'], fr: ['Chaque agent', 'a son API'], es: ['Cada agente,', 'su propia API'], pt: ['Cada agente com', 'sua própria API'], ja: ['エージェントごとに', '専用API'], zh: ['每个智能体', '都有独立 API'], ar: ['لكل وكيل', 'واجهة API خاصة'], ko: ['에이전트마다', '전용 API'] },
  },
  'fast-agent-review': {
    name: 'fast-agent', colors: ['#111827', '#065F46'], facts: ['CLI', 'Apache 2.0', 'v0.11.10'],
    head: { en: ['One command to a', 'llama.cpp agent'], de: ['Ein Befehl zum', 'llama.cpp-Agenten'], fr: ['Un agent llama.cpp', 'en une commande'], es: ['Un agente llama.cpp', 'con un comando'], pt: ['Um agente llama.cpp', 'com um comando'], ja: ['コマンド1つで', 'llama.cppエージェント'], zh: ['一条命令连上', 'llama.cpp 智能体'], ar: ['أمر واحد لوكيل', 'على llama.cpp'], ko: ['명령 하나로', 'llama.cpp 에이전트'] },
  },
  'areno-review': {
    name: 'AReno', colors: ['#172554', '#7F1D1D'], facts: ['MLX · CUDA', 'Apache 2.0', 'v0.13.0'],
    head: { en: ['Reinforcement learning', 'on one machine'], de: ['Reinforcement Learning', 'auf einem Rechner'], fr: ['L’apprentissage par', 'renforcement chez soi'], es: ['Aprendizaje por', 'refuerzo en un equipo'], pt: ['Aprendizado por reforço', 'em uma máquina'], ja: ['1台で始める', '強化学習'], zh: ['单机上做', '强化学习'], ar: ['تعلّم معزز', 'على جهاز واحد'], ko: ['컴퓨터 한 대로', '강화학습'] },
  },
  'okf-agent-memory-review': {
    name: 'OKF Agent Memory', colors: ['#052E16', '#1E3A8A'], facts: ['CLI · MCP', 'MIT', 'v0.9.2'],
    head: { en: ['The rules for', 'any source file'], de: ['Die Regeln zu', 'jeder Quelldatei'], fr: ['Les règles de', 'chaque fichier'], es: ['Las reglas de', 'cada archivo'], pt: ['As regras de', 'cada arquivo'], ja: ['ファイルごとの', 'ルールを確認'], zh: ['按文件找到', '相关规则'], ar: ['قواعد كل', 'ملف مصدر'], ko: ['파일별 규칙을', '바로 확인'] },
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
