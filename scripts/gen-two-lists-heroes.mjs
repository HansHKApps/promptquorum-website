// Title pictures for the two all-platform lists (2027-01-01). Needs a dev server: BASE=http://localhost:3413
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3413'
const OUT = path.join(process.cwd(), 'public', 'images')
const TONES = ['slate', 'emerald', 'slate', 'amber']

// per language: [title, highlights[3], labels[4], values[4]]
const CHAT_V = (v) => [v[0], 'Win · Mac · Linux', 'iPhone · Android', v[1]]
const RAG_V = (v) => [v[0], 'Win · Mac · Linux', 'MIT · Apache-2.0', v[1]]
const PAGES = {
  'best-local-chat-with-documents-apps': {
    values: CHAT_V,
    L: {
      en: ['Chat With Your Documents Locally', ['12 picks', 'Computer and phone', 'Your own files'], ['Picks', 'Computer', 'Phone', 'Topic'], ['12', 'Documents']],
      de: ['Mit eigenen Dokumenten lokal chatten', ['12 Empfehlungen', 'Computer und Handy', 'Eigene Dateien'], ['Auswahl', 'Computer', 'Handy', 'Thema'], ['12', 'Dokumente']],
      fr: ['Discuter avec ses documents en local', ['12 choix', 'Ordinateur et téléphone', 'Vos propres fichiers'], ['Choix', 'Ordinateur', 'Téléphone', 'Sujet'], ['12', 'Documents']],
      es: ['Chatea en local con tus documentos', ['12 opciones', 'Ordenador y móvil', 'Tus propios archivos'], ['Opciones', 'Ordenador', 'Móvil', 'Tema'], ['12', 'Documentos']],
      pt: ['Converse localmente com seus documentos', ['12 opções', 'Computador e celular', 'Seus próprios arquivos'], ['Opções', 'Computador', 'Celular', 'Tema'], ['12', 'Documentos']],
      ja: ['自分の文書とローカルで対話', ['おすすめ12選', 'パソコンとスマホ', '自分のファイル'], ['厳選', 'パソコン', 'スマホ', 'テーマ'], ['12', '文書']],
      zh: ['在本地与自己的文档对话', ['精选12款', '电脑与手机', '你自己的文件'], ['精选', '电脑', '手机', '主题'], ['12', '文档']],
      ko: ['내 문서와 로컬에서 대화하기', ['추천 12개', '컴퓨터와 휴대전화', '내 파일'], ['추천', '컴퓨터', '휴대전화', '주제'], ['12', '문서']],
      ar: ['دردش مع مستنداتك محليًا', ['12 خيارًا', 'الحاسوب والهاتف', 'ملفاتك الخاصة'], ['الخيارات', 'الحاسوب', 'الهاتف', 'الموضوع'], ['12', 'المستندات']],
    },
  },
  'best-local-rag-frameworks': {
    values: RAG_V,
    L: {
      en: ['Local RAG Frameworks to Build On', ['10 picks', 'Libraries and servers', 'Your own hardware'], ['Picks', 'Systems', 'Licence', 'Type'], ['10', 'Developer']],
      de: ['Lokale RAG-Frameworks zum Aufbauen', ['10 Empfehlungen', 'Bibliotheken und Server', 'Eigene Hardware'], ['Auswahl', 'Systeme', 'Lizenz', 'Art'], ['10', 'Entwickler']],
      fr: ['Frameworks RAG locaux pour construire', ['10 choix', 'Bibliothèques et serveurs', 'Votre propre matériel'], ['Choix', 'Systèmes', 'Licence', 'Type'], ['10', 'Développeurs']],
      es: ['Frameworks RAG locales para construir', ['10 opciones', 'Bibliotecas y servidores', 'Tu propio hardware'], ['Opciones', 'Sistemas', 'Licencia', 'Tipo'], ['10', 'Desarrollo']],
      pt: ['Frameworks RAG locais para construir', ['10 opções', 'Bibliotecas e servidores', 'Seu próprio hardware'], ['Opções', 'Sistemas', 'Licença', 'Tipo'], ['10', 'Dev']],
      ja: ['開発の土台になるローカルRAG', ['おすすめ10選', 'ライブラリとサーバー', '自分のマシン'], ['厳選', '対応OS', 'ライセンス', '対象'], ['10', '開発者']],
      zh: ['用于开发的本地 RAG 框架', ['精选10款', '库与服务器', '自己的硬件'], ['精选', '系统', '许可证', '类型'], ['10', '开发']],
      ko: ['개발 기반이 되는 로컬 RAG', ['추천 10개', '라이브러리와 서버', '내 하드웨어'], ['추천', '운영체제', '라이선스', '대상'], ['10', '개발자']],
      ar: ['أطر RAG محلية للبناء عليها', ['10 خيارات', 'مكتبات وخوادم', 'على جهازك'], ['الخيارات', 'الأنظمة', 'الترخيص', 'النوع'], ['10', 'للمطورين']],
    },
  },
}

for (const [slug, { values, L }] of Object.entries(PAGES)) {
  for (const [lang, [title, highlights, labels, v]] of Object.entries(L)) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(lang)) continue
    const facts = values(v).map((value, i) => ({ label: labels[i], value, tone: TONES[i] }))
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, title, highlights, facts, footer: 'PromptQuorum Guide' }),
    })
    if (!res.ok) throw new Error(`${slug} ${lang}: HTTP ${res.status} ${await res.text()}`)
    const file = path.join(OUT, `${slug}-hero-${lang}.webp`)
    const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(file)
    console.log(`${slug}-hero-${lang}.webp ${Math.round(info.size / 1024)} KB`)
  }
}
