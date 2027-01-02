// Title pictures for the installer, chatbot, browser, voice and data lists of 2027-01-02. Needs a dev server:
//   BASE=http://localhost:3413 node scripts/gen-b3-list-heroes.mjs <slug> [<slug> ...]
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3413'
const OUT = path.join(process.cwd(), 'public', 'images')
const TONES = ['slate', 'emerald', 'slate', 'amber']
const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar']

const PICKS = { en: (n) => `${n} picks`, de: (n) => `${n} Empfehlungen`, fr: (n) => `${n} choix`, es: (n) => `${n} opciones`, pt: (n) => `${n} opções`, ja: (n) => `おすすめ${n}選`, zh: (n) => `精选${n}款`, ko: (n) => `추천 ${n}개`, ar: (n) => `${n} خيارات` }
const OWN = { en: 'Your own computer', de: 'Eigener Computer', fr: 'Votre ordinateur', es: 'Tu propio equipo', pt: 'Seu computador', ja: '自分のパソコン', zh: '自己的电脑', ko: '내 컴퓨터', ar: 'على حاسوبك' }
const LABELS = { en: ['Picks', 'Systems', 'Models', 'Topic'], de: ['Auswahl', 'Systeme', 'Modelle', 'Thema'], fr: ['Choix', 'Systèmes', 'Modèles', 'Sujet'], es: ['Opciones', 'Sistemas', 'Modelos', 'Tema'], pt: ['Opções', 'Sistemas', 'Modelos', 'Tema'], ja: ['厳選', '対応OS', 'モデル', 'テーマ'], zh: ['精选', '系统', '模型', '主题'], ko: ['추천', '운영체제', '모델', '주제'], ar: ['الخيارات', 'الأنظمة', 'النماذج', 'الموضوع'] }
const LOCAL = { en: 'Local option', de: 'Auch lokal', fr: 'Option locale', es: 'Opción local', pt: 'Opção local', ja: 'ローカル可', zh: '支持本地', ko: '로컬 가능', ar: 'خيار محلي' }

// per list: [number of picks, systems value, per language [title, middle highlight, topic]]
const PAGES = {
  'best-local-ai-one-click-installers': [7, 'Win · Mac · Linux', {
    en: ['Local AI Installers', 'One-click setup', 'Setup'], de: ['Installer für lokale KI', 'Ein Klick', 'Einrichten'], fr: ['Installer une IA locale', 'En un clic', 'Installation'], es: ['Instaladores de IA local', 'En un clic', 'Instalación'], pt: ['Instaladores de IA local', 'Em um clique', 'Instalação'], ja: ['ローカルAIの簡単導入', 'ワンクリック', '導入'], zh: ['本地 AI 一键安装', '一键部署', '安装'], ko: ['로컬 AI 원클릭 설치', '클릭 한 번', '설치'], ar: ['مثبّتات الذكاء المحلي', 'بنقرة واحدة', 'التثبيت'] }],
  'best-self-hosted-ai-chatbot-platforms': [8, 'Docker · Server', {
    en: ['Self-Hosted AI Chatbots', 'For chat apps and support', 'Chatbots'], de: ['KI-Chatbots selbst hosten', 'Messenger und Support', 'Chatbots'], fr: ['Chatbots IA auto-hébergés', 'Messageries et support', 'Chatbots'], es: ['Chatbots de IA autoalojados', 'Mensajería y soporte', 'Chatbots'], pt: ['Chatbots de IA auto-hospedados', 'Mensagens e suporte', 'Chatbots'], ja: ['自分で運用するAIチャットボット', 'チャットとサポート', 'ボット'], zh: ['自托管 AI 聊天机器人', '聊天应用与客服', '机器人'], ko: ['직접 호스팅하는 AI 챗봇', '메신저와 고객지원', '챗봇'], ar: ['روبوتات دردشة تستضيفها بنفسك', 'المراسلة والدعم', 'الروبوتات'] }],
  'best-local-ai-browser-assistants': [8, 'Win · Mac · Linux', {
    en: ['Local AI in Your Browser', 'Sidebars and AI browsers', 'Browser'], de: ['Lokale KI im Browser', 'Seitenleisten und Browser', 'Browser'], fr: ['IA locale dans le navigateur', 'Panneaux et navigateurs', 'Navigateur'], es: ['IA local en tu navegador', 'Paneles y navegadores', 'Navegador'], pt: ['IA local no navegador', 'Painéis e navegadores', 'Navegador'], ja: ['ブラウザで使うローカルAI', 'サイドバーとAIブラウザ', 'ブラウザ'], zh: ['浏览器里的本地 AI', '侧边栏与 AI 浏览器', '浏览器'], ko: ['브라우저 속 로컬 AI', '사이드바와 AI 브라우저', '브라우저'], ar: ['ذكاء محلي داخل المتصفح', 'لوحات ومتصفحات', 'المتصفح'] }],
  'best-local-ai-voice-assistants': [8, 'Win · Mac · Linux', {
    en: ['Local AI Voice Assistants', 'Talk to your own setup', 'Voice'], de: ['Lokale Sprachassistenten', 'Per Stimme steuern', 'Sprache'], fr: ['Assistants vocaux locaux', 'Parler à son IA', 'Voix'], es: ['Asistentes de voz locales', 'Habla con tu IA', 'Voz'], pt: ['Assistentes de voz locais', 'Fale com sua IA', 'Voz'], ja: ['ローカル音声アシスタント', '声で操作', '音声'], zh: ['本地 AI 语音助手', '动口不动手', '语音'], ko: ['로컬 AI 음성 비서', '말로 조작', '음성'], ar: ['مساعدات صوتية محلية', 'تحدّث إلى جهازك', 'الصوت'] }],
  'best-local-ai-voice-agents': [6, 'Win · Mac · Linux', {
    en: ['Local AI Voice Agents', 'Live spoken conversation', 'Voice agents'], de: ['Lokale Voice Agents', 'Gespräche in Echtzeit', 'Voice Agents'], fr: ['Agents vocaux locaux', 'Conversation en direct', 'Agents vocaux'], es: ['Agentes de voz locales', 'Conversación en vivo', 'Agentes de voz'], pt: ['Agentes de voz locais', 'Conversa ao vivo', 'Agentes de voz'], ja: ['ローカル音声エージェント', 'リアルタイム会話', '音声対話'], zh: ['本地 AI 语音智能体', '实时语音对话', '语音智能体'], ko: ['로컬 AI 음성 에이전트', '실시간 대화', '음성 에이전트'], ar: ['وكلاء صوت محليون', 'محادثة حيّة', 'وكلاء الصوت'] }],
  'best-local-ai-chat-with-data-apps': [8, 'Win · Mac · Linux', {
    en: ['Chat With Your Data Locally', 'Databases and files', 'Data'], de: ['Mit Daten lokal chatten', 'Datenbanken und Dateien', 'Daten'], fr: ['Interroger ses données en local', 'Bases et fichiers', 'Données'], es: ['Chatea en local con tus datos', 'Bases y archivos', 'Datos'], pt: ['Converse com seus dados', 'Bancos e arquivos', 'Dados'], ja: ['自分のデータとローカルで対話', 'DBとファイル', 'データ'], zh: ['在本地与数据对话', '数据库与文件', '数据'], ko: ['내 데이터와 로컬에서 대화', '데이터베이스와 파일', '데이터'], ar: ['دردش مع بياناتك محلياً', 'قواعد وملفات', 'البيانات'] }],
}

for (const slug of process.argv.slice(2)) {
  const [n, systems, byLang] = PAGES[slug]
  for (const lang of LANGS) {
    const [title, middle, topic] = byLang[lang]
    const facts = [String(n), systems, LOCAL[lang], topic].map((value, i) => ({ label: LABELS[lang][i], value, tone: TONES[i] }))
    const res = await fetch(`${BASE}/api/hero-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, title, highlights: [PICKS[lang](n), middle, OWN[lang]], facts, footer: 'PromptQuorum Guide' }),
    })
    if (!res.ok) throw new Error(`${lang}: HTTP ${res.status} ${await res.text()}`)
    const file = path.join(OUT, `${slug}-hero-${lang}.webp`)
    const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(1200, 675).webp({ quality: 80, effort: 5 }).toFile(file)
    console.log(`${slug} ${lang} ${Math.round(info.size / 1024)} KB`)
  }
}
