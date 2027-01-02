// Title pictures for list pages, from scripts/lists/heroes/<slug>.json. Needs a dev server: BASE=http://localhost:3423
//   node scripts/lists/heroes.mjs <slug>
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3423'
const slug = process.argv[2]
const { picks, data } = JSON.parse(fs.readFileSync(`scripts/lists/heroes/${slug}.json`, 'utf8'))
const LABELS = {
  en: ['Picks', 'Runs', 'Topic', 'Local', '{n} picks', 'Your own computer'],
  de: ['Auswahl', 'Betrieb', 'Thema', 'Lokal', '{n} Empfehlungen', 'Eigener Computer'],
  fr: ['Choix', 'Exécution', 'Sujet', 'En local', '{n} choix', 'Votre ordinateur'],
  es: ['Opciones', 'Ejecución', 'Tema', 'Local', '{n} opciones', 'Tu propio equipo'],
  pt: ['Opções', 'Execução', 'Tema', 'Local', '{n} opções', 'Seu computador'],
  ja: ['厳選', '実行', 'テーマ', 'ローカル', 'おすすめ{n}選', '自分のパソコン'],
  zh: ['精选', '运行', '主题', '本地', '精选{n}款', '自己的电脑'],
  ko: ['추천', '실행', '주제', '로컬', '추천 {n}개', '내 컴퓨터'],
  ar: ['الخيارات', 'التشغيل', 'الموضوع', 'محلي', '{n} خيارات', 'على حاسوبك'],
}
const TONES = ['slate', 'emerald', 'amber']
for (const [lang, [title, highlight, topic]] of Object.entries(data)) {
  const L = LABELS[lang]
  const facts = [[L[0], String(picks)], [L[1], L[3]], [L[2], topic]].map(([label, value], i) => ({ label, value, tone: TONES[i] }))
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title, highlights: [L[4].replace('{n}', picks), highlight, L[5]], facts, footer: 'PromptQuorum Guide' }),
  })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  const file = path.join('public', 'images', `${slug}-hero-${lang}.webp`)
  const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(file)
  console.log(`${lang} ${Math.round(info.size / 1024)} KB`)
}
