// Title pictures for jadeai-review and career-ops-review. Needs a dev server: BASE=http://localhost:3402
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3402'
const OUT = path.join(process.cwd(), 'public', 'images')
const TONES = ['slate', 'emerald', 'slate', 'amber']
const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ar', 'ko']
const LABELS = {
  en: ['Version', 'Install', 'Price', 'Topic'], de: ['Version', 'Installation', 'Preis', 'Thema'], fr: ['Version', 'Installation', 'Prix', 'Sujet'],
  es: ['Versión', 'Instalación', 'Precio', 'Tema'], pt: ['Versão', 'Instalação', 'Preço', 'Tema'], ja: ['版', '導入', '価格', 'テーマ'],
  zh: ['版本', '安装', '价格', '主题'], ar: ['الإصدار', 'التثبيت', 'السعر', 'الموضوع'], ko: ['버전', '설치', '가격', '주제'],
}
const FREE = { en: 'Free', de: 'Kostenlos', fr: 'Gratuit', es: 'Gratis', pt: 'Grátis', ja: '無料', zh: '免费', ar: 'مجاني', ko: '무료' }
const TOPIC = { en: 'Resumes', de: 'Lebenslauf', fr: 'CV', es: 'Currículum', pt: 'Currículo', ja: '履歴書', zh: '简历', ar: 'السيرة', ko: '이력서' }
const APPS = {
  jadeai: {
    version: '0.8.2', install: 'Mac / Windows',
    title: { en: 'JadeAI: One-Page PDF Export', de: 'JadeAI: PDF auf einer Seite', fr: 'JadeAI : export d’une page', es: 'JadeAI: PDF de una página', pt: 'JadeAI: PDF de uma página', ja: 'JadeAI：1ページPDF出力', zh: 'JadeAI：一页 PDF 导出', ar: 'JadeAI: تصدير في صفحة واحدة', ko: 'JadeAI: 한 페이지 PDF' },
    highlights: {
      en: ['50 templates', 'Job-ad match', 'Mock interviews'], de: ['50 Vorlagen', 'Stellenabgleich', 'Probeinterviews'], fr: ['50 modèles', 'Comparaison à l’offre', 'Entretiens simulés'],
      es: ['50 plantillas', 'Análisis de ofertas', 'Entrevistas simuladas'], pt: ['50 modelos', 'Análise de vagas', 'Entrevistas simuladas'], ja: ['50テンプレート', '求人照合', '模擬面接'],
      zh: ['50 个模板', '职位匹配', '模拟面试'], ar: ['50 قالبا', 'مطابقة الإعلان', 'مقابلات تجريبية'], ko: ['템플릿 50종', '공고 비교', '모의 면접'],
    },
  },
  'career-ops': {
    version: '2.0.0', install: 'Terminal',
    title: { en: 'Career-Ops: A CV per Role', de: 'Career-Ops: Lebenslauf je Stelle', fr: 'Career-Ops : un CV par poste', es: 'Career-Ops: un CV por puesto', pt: 'Career-Ops: um currículo por vaga', ja: 'Career-Ops：求人ごとの経歴書', zh: 'Career-Ops：按职位定制简历', ar: 'Career-Ops: سيرة لكل وظيفة', ko: 'Career-Ops: 공고별 이력서' },
    highlights: {
      en: ['Scores job ads', 'Tailored PDF', 'You press Submit'], de: ['Bewertet Anzeigen', 'Angepasstes PDF', 'Sie senden selbst'], fr: ['Note les offres', 'PDF adapté', 'Vous envoyez'],
      es: ['Puntúa ofertas', 'PDF adaptado', 'Tú envías'], pt: ['Avalia vagas', 'PDF adaptado', 'Você envia'], ja: ['求人を採点', '調整済みPDF', '送信は自分で'],
      zh: ['职位评分', '定制 PDF', '由你提交'], ar: ['تقييم الإعلانات', 'PDF مكيّف', 'أنت ترسل'], ko: ['공고 평가', '맞춤 PDF', '제출은 직접'],
    },
  },
}

for (const [slug, app] of Object.entries(APPS)) {
  for (const lang of LANGS) {
    const facts = [app.version, app.install, FREE[lang], TOPIC[lang]].map((value, i) => ({ label: LABELS[lang][i], value, tone: TONES[i] }))
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, title: app.title[lang], highlights: app.highlights[lang], facts, footer: 'PromptQuorum Guide' }),
    })
    if (!res.ok) throw new Error(`${slug} ${lang}: HTTP ${res.status} ${await res.text()}`)
    const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(path.join(OUT, `${slug}-review-hero-${lang}.webp`))
    console.log(`${slug} ${lang} ${Math.round(info.size / 1024)} KB`)
  }
}
