#!/usr/bin/env node
// Small WebP hero posters for one review, all 9 locales: 1200x675, quality 80.
import sharp from 'sharp'
import fs from 'fs'

const a = {"slug": "fastsurfer-review", "name": "FastSurfer", "colors": ["#111827", "#134E4A"], "chips": ["macOS · Linux", "Apache-2.0", "v2.6.1"], "head": {"en": ["Brain MRI analysis", "for research"], "de": ["Hirn-MRT-Analyse", "für die Forschung"], "fr": ["Analyse d’IRM cérébrale", "pour la recherche"], "es": ["Análisis de RM cerebral", "para investigación"], "pt": ["Análise de RM cerebral", "para pesquisa"], "ja": ["研究向けの", "脳MRI解析"], "zh": ["面向研究的", "脑部MRI分析"], "ar": ["تحليل رنين الدماغ", "لأغراض البحث"], "ko": ["연구용", "뇌 MRI 분석"]}}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const FONT = "'Helvetica Neue', Helvetica, 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Geeza Pro', Arial, sans-serif"
for (const [lang, lines] of Object.entries(a.head)) {
  const rtl = lang === 'ar'
  const x = rtl ? 1128 : 72
  const dir = rtl ? ' direction="rtl" text-anchor="start"' : ''
  const len = Math.max(...lines.map((l) => l.length))
  const size = len > 24 ? 64 : len > 20 ? 70 : 80
  const head = lines.map((line, i) => `<text x="${x}" y="${300 + i * 100}" font-size="${size}" font-weight="700" fill="#FFFFFF"${dir}>${esc(line)}</text>`).join('')
  let cx = 72
  const chips = a.chips.map((f) => {
    const w = f.length * 19 + 48
    const chip = `<rect x="${cx}" y="500" width="${w}" height="64" rx="32" fill="#FBBF24"/><text x="${cx + w / 2}" y="543" text-anchor="middle" font-size="32" font-weight="700" fill="#111827">${esc(f)}</text>`
    cx += w + 20
    return chip
  }).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" font-family="${FONT}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.colors[0]}"/><stop offset="1" stop-color="${a.colors[1]}"/></linearGradient></defs>
<rect width="1200" height="675" fill="url(#g)"/>
<text x="72" y="140" font-size="46" font-weight="700" fill="#FBBF24">${esc(a.name)}</text>
${head}${chips}
<text x="1128" y="640" text-anchor="end" font-size="24" fill="#CBD5E1">promptquorum.com</text></svg>`
  const out = `public/images/${a.slug}-hero-${lang}.webp`
  await sharp(Buffer.from(svg)).webp({ quality: 80, effort: 5 }).toFile(out)
  console.log(out, Math.round(fs.statSync(out).size / 1024), 'KB')
}
