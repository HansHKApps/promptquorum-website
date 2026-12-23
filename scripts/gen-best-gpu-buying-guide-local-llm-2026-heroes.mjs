#!/usr/bin/env node
// Regenerates the 9 localized decision-flowchart hero images for best-gpu-buying-guide-local-llm
// (file names keep the old -2026 prefix on purpose). Renders an HTML table with Playwright Chromium,
// 1200x675, lossless WebP. Usage: node scripts/gen-best-gpu-buying-guide-local-llm-2026-heroes.mjs [lang...]
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import { chromium } from 'playwright'

const DIR = path.join(process.cwd(), 'public/images')
const PREFIX = 'best-gpu-buying-guide-local-llm-2026-decision-flowchart-hero-'
const ARFONT = 'file://' + path.join(process.cwd(), 'public/fonts/noto-sans-arabic-3fd1b3eda9c5392f.woff2')

const D = {
  en: { title: '4 Questions to Pick Your GPU', sub: 'Answer in order', h: ['Question', 'Answer'],
    rows: [['Biggest model you want to run?', '7B budget, 14B mid, 33B RTX 4090, 70B RTX 5090/dual'],
      ['Hard budget limit?', 'Tight: RTX 3060 12GB / $2,800+: RTX 4090 or 5090'],
      ['NVIDIA or AMD?', 'NVIDIA unless you already own AMD hardware']],
    foot: 'Answer model size first, then budget, then brand, then PSU headroom.' },
  de: { title: '4 Fragen zur GPU-Wahl', sub: 'In dieser Reihenfolge beantworten', h: ['Frage', 'Antwort'],
    rows: [['Größtes Modell, das Sie ausführen wollen?', '7B Budget, 14B Mittelklasse, 33B RTX 4090, 70B RTX 5090/Dual'],
      ['Harte Budgetgrenze?', 'Knapp: RTX 3060 12GB / ab 2.800 $: RTX 4090 oder 5090'],
      ['NVIDIA oder AMD?', 'NVIDIA, außer Sie besitzen bereits AMD-Hardware']],
    foot: 'Beantworten Sie zuerst die Modellgröße, dann Budget, dann Marke, dann Netzteilreserve.' },
  fr: { title: '4 Questions pour Choisir Votre GPU', sub: 'Répondez dans l\'ordre', h: ['Question', 'Réponse'],
    rows: [['Plus gros modèle que vous voulez exécuter ?', '7B budget, 14B milieu, 33B RTX 4090, 70B RTX 5090/double'],
      ['Limite budgétaire stricte ?', 'Serré : RTX 3060 12Go / dès 2 800 $ : RTX 4090 ou 5090'],
      ['NVIDIA ou AMD ?', 'NVIDIA sauf si vous possédez déjà du matériel AMD']],
    foot: 'Répondez d\'abord à la taille du modèle, puis au budget, puis à la marque, puis à la marge d\'alimentation.' },
  ja: { title: 'GPU選びの4つの質問', sub: '順番に答えましょう', h: ['質問', '回答'],
    rows: [['実行したい最大モデルは？', '7B予算重視、14B中位、33B RTX 4090、70B RTX 5090/デュアル'],
      ['厳格な予算上限は？', 'タイト：RTX 3060 12GB／2,800ドル以上：RTX 4090または5090'],
      ['NVIDIAかAMDか？', 'すでにAMDハードウェアを持っていない限りNVIDIA']],
    foot: 'まずモデルサイズ、次に予算、ブランド、電源余裕の順で答えましょう。' },
  zh: { title: '选购GPU的4个问题', sub: '按顺序回答', h: ['问题', '答案'],
    rows: [['你想运行的最大模型是？', '7B预算型，14B中端，33B RTX 4090，70B RTX 5090/双卡'],
      ['严格的预算上限是？', '紧张：RTX 3060 12GB／2800美元以上：RTX 4090或5090'],
      ['NVIDIA还是AMD？', '除非已拥有AMD硬件，否则选NVIDIA']],
    foot: '先确定模型大小，再考虑预算，然后品牌，最后电源余量。' },
  es: { title: '4 Preguntas para Elegir tu GPU', sub: 'Responde en orden', h: ['Pregunta', 'Respuesta'],
    rows: [['¿Modelo más grande que quieres ejecutar?', '7B económico, 14B medio, 33B RTX 4090, 70B RTX 5090/doble'],
      ['¿Límite de presupuesto estricto?', 'Ajustado: RTX 3060 12GB / desde 2.800 $: RTX 4090 o 5090'],
      ['¿NVIDIA o AMD?', 'NVIDIA a menos que ya tengas hardware AMD']],
    foot: 'Responde primero el tamaño del modelo, luego el presupuesto, la marca y el margen de la fuente.' },
  pt: { title: '4 Perguntas para Escolher sua GPU', sub: 'Responda em ordem', h: ['Pergunta', 'Resposta'],
    rows: [['Maior modelo que você quer rodar?', '7B econômico, 14B médio, 33B RTX 4090, 70B RTX 5090/dupla'],
      ['Limite de orçamento rígido?', 'Apertado: RTX 3060 12GB / a partir de US$ 2.800: RTX 4090 ou 5090'],
      ['NVIDIA ou AMD?', 'NVIDIA a menos que você já possua hardware AMD']],
    foot: 'Responda primeiro o tamanho do modelo, depois orçamento, marca e margem da fonte.' },
  ar: { title: '٤ أسئلة لاختيار بطاقة الرسومات', sub: 'أجب بالترتيب', h: ['السؤال', 'الإجابة'], rtl: true,
    rows: [['ما أكبر نموذج تريد تشغيله؟', '7B اقتصادي، 14B متوسط، 33B RTX 4090، 70B RTX 5090 أو بطاقتان'],
      ['ما حد الميزانية الصارم؟', 'ضيقة — RTX 3060 12GB / من $2,800 — RTX 4090 أو 5090'],
      ['NVIDIA أم AMD؟', 'NVIDIA إلا إذا كنت تملك أجهزة AMD بالفعل']],
    foot: 'أجب أولًا عن حجم النموذج ثم الميزانية ثم العلامة التجارية ثم هامش الطاقة.' },
  ko: { title: 'GPU 선택을 위한 4가지 질문', sub: '순서대로 답하세요', h: ['질문', '답변'],
    rows: [['실행하려는 가장 큰 모델은?', '7B 예산형, 14B 중급, 33B RTX 4090, 70B RTX 5090/듀얼'],
      ['엄격한 예산 한도는?', '빠듯함: RTX 3060 12GB / $2,800 이상: RTX 4090 또는 5090'],
      ['NVIDIA인가 AMD인가?', '이미 AMD 하드웨어가 없다면 NVIDIA']],
    foot: '모델 크기를 먼저 답한 후, 예산, 브랜드, 전원 공급 여유 순으로 답하세요.' },
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
// RTL: isolate Latin/number runs so model names and prices keep their order
const bidi = (s) => s.replace(/([A-Za-z0-9$][A-Za-z0-9$,.\/ ]*[A-Za-z0-9$]|[A-Za-z0-9$])/g, '<bdi dir="ltr">$1</bdi>')
const html = (lang, d) => `<!doctype html><html lang="${lang}" dir="${d.rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
@font-face{font-family:NotoAr;src:url('${ARFONT}')}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:675px;background:#fff;font-family:${d.rtl ? "NotoAr," : ''}"Noto Sans","Helvetica Neue","PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Geeza Pro",sans-serif;position:relative}
.top{background:#6750A4;height:128px;padding:30px 60px;color:#fff}
.top h1{font-size:32px;font-weight:400;line-height:40px}.top p{font-size:18px;opacity:.85;margin-top:8px}
table{margin:30px 60px 0;width:1080px;border-collapse:collapse;table-layout:fixed}
th{font-size:15px;font-weight:400;color:#79747E;text-align:start;padding:6px 0 10px;border-bottom:2px solid #E6E0F0}
td{font-size:22px;padding:16px 0;border-bottom:1px solid #EEE;vertical-align:middle;line-height:26px}
td:first-child{color:#1C1B1F;padding-inline-end:30px}td:last-child{color:#6750A4}
col.a{width:${d.rtl ? 400 : 630}px}col.b{width:${d.rtl ? 680 : 450}px}${d.rtl ? 'td{font-size:20px}' : ''}
.foot{position:absolute;bottom:30px;left:60px;right:60px;display:flex;justify-content:space-between;font-size:15px;color:#79747E}
</style></head><body><div class="top"><h1>${esc(d.title)}</h1><p>${esc(d.sub)}</p></div>
<table><colgroup><col class="a"><col class="b"></colgroup><tr><th>${esc(d.h[0])}</th><th>${esc(d.h[1])}</th></tr>
${d.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${d.rtl ? bidi(esc(r[1])) : esc(r[1])}</td></tr>`).join('')}</table>
<div class="foot"><span>${esc(d.foot)}</span><span dir="ltr">promptquorum.com</span></div></body></html>`

const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(D)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
for (const lang of langs) {
  await page.setContent(html(lang, D[lang]), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const png = await page.screenshot({ type: 'png' })
  const out = path.join(DIR, `${PREFIX}${lang}.webp`)
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(out)
  console.log(`OK ${path.basename(out)} ${fs.statSync(out).size}`)
}
await browser.close()
