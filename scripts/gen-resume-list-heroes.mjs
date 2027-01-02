// Title pictures for best-local-ai-resume-builders. Needs a dev server: BASE=http://localhost:3413
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3413'
const OUT = path.join(process.cwd(), 'public', 'images')
const TONES = ['slate', 'emerald', 'slate', 'amber']

// per language: [title, highlights[3], labels[4], [picks, topic]]
const L = {
  en: ['Local AI Resume Builders', ['9 picks', 'Write and tailor', 'Your own computer'], ['Picks', 'Models', 'Price', 'Topic'], ['9', 'Resumes']],
  de: ['Lebenslauf mit lokaler KI', ['9 Empfehlungen', 'Schreiben und anpassen', 'Eigener Computer'], ['Auswahl', 'Modelle', 'Preis', 'Thema'], ['9', 'Lebenslauf']],
  fr: ['Créer son CV avec une IA locale', ['9 choix', 'Rédiger et adapter', 'Votre ordinateur'], ['Choix', 'Modèles', 'Prix', 'Sujet'], ['9', 'CV']],
  es: ['Tu currículum con IA local', ['9 opciones', 'Redactar y adaptar', 'Tu propio equipo'], ['Opciones', 'Modelos', 'Precio', 'Tema'], ['9', 'Currículum']],
  pt: ['Seu currículo com IA local', ['9 opções', 'Escrever e adaptar', 'Seu computador'], ['Opções', 'Modelos', 'Preço', 'Tema'], ['9', 'Currículo']],
  ja: ['ローカルAIで履歴書を作る', ['おすすめ9選', '作成と調整', '自分のパソコン'], ['厳選', 'モデル', '価格', 'テーマ'], ['9', '履歴書']],
  zh: ['用本地 AI 写简历', ['精选9款', '撰写与定制', '自己的电脑'], ['精选', '模型', '价格', '主题'], ['9', '简历']],
  ko: ['로컬 AI로 이력서 만들기', ['추천 9개', '작성과 맞춤 수정', '내 컴퓨터'], ['추천', '모델', '가격', '주제'], ['9', '이력서']],
  ar: ['سيرتك الذاتية بذكاء اصطناعي محلي', ['9 خيارات', 'كتابة وتكييف', 'على حاسوبك'], ['الخيارات', 'النماذج', 'السعر', 'الموضوع'], ['9', 'السيرة الذاتية']],
}
const FREE = { en: 'Free', de: 'Kostenlos', fr: 'Gratuit', es: 'Gratis', pt: 'Grátis', ja: '無料', zh: '免费', ko: '무료', ar: 'مجاني' }

for (const [lang, [title, highlights, labels, [picks, topic]]] of Object.entries(L)) {
  const facts = [picks, 'Ollama', FREE[lang], topic].map((value, i) => ({ label: labels[i], value, tone: TONES[i] }))
  const res = await fetch(`${BASE}/api/hero-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, title, highlights, facts, footer: 'PromptQuorum Guide' }),
  })
  if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
  const file = path.join(OUT, `best-local-ai-resume-builders-hero-${lang}.webp`)
  const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(file)
  console.log(`${lang} ${Math.round(info.size / 1024)} KB`)
}
