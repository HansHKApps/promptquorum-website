// Title pictures for the developer and smart-home lists of 2027-01-02. Needs a dev server:
//   BASE=http://localhost:3413 node scripts/gen-b1-list-heroes.mjs <slug> [<slug> ...]
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.BASE || 'http://localhost:3413'
const OUT = path.join(process.cwd(), 'public', 'images')
const TONES = ['slate', 'emerald', 'slate', 'amber']
const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar']

const PICKS = { en: (n) => `${n} picks`, de: (n) => `${n} Empfehlungen`, fr: (n) => `${n} choix`, es: (n) => `${n} opciones`, pt: (n) => `${n} opções`, ja: (n) => `おすすめ${n}選`, zh: (n) => `精选${n}款`, ko: (n) => `추천 ${n}개`, ar: (n) => `${n} خيارات` }
const OWN = { en: 'Your own computer', de: 'Eigener Computer', fr: 'Votre ordinateur', es: 'Tu propio equipo', pt: 'Seu computador', ja: '自分のパソコン', zh: '自己的电脑', ko: '내 컴퓨터', ar: 'على حاسوبك' }
const LABELS = { en: ['Picks', 'Models', 'Price', 'Topic'], de: ['Auswahl', 'Modelle', 'Preis', 'Thema'], fr: ['Choix', 'Modèles', 'Prix', 'Sujet'], es: ['Opciones', 'Modelos', 'Precio', 'Tema'], pt: ['Opções', 'Modelos', 'Preço', 'Tema'], ja: ['厳選', 'モデル', '価格', 'テーマ'], zh: ['精选', '模型', '价格', '主题'], ko: ['추천', '모델', '가격', '주제'], ar: ['الخيارات', 'النماذج', 'السعر', 'الموضوع'] }
const FREE = { en: 'Free', de: 'Kostenlos', fr: 'Gratuit', es: 'Gratis', pt: 'Grátis', ja: '無料', zh: '免费', ko: '무료', ar: 'مجاني' }

// per list: number of picks, then per language [title, middle highlight, topic]
const PAGES = {
  'best-local-ai-agent-frameworks': [5, {
    en: ['Local AI Agent Frameworks', 'Build your agent', 'Agents'], de: ['Lokale Agenten-Frameworks', 'Selbst bauen', 'Agenten'], fr: ['Frameworks d’agents IA locaux', 'Créer son agent', 'Agents'], es: ['Agentes de IA local: frameworks', 'Crea tu agente', 'Agentes'], pt: ['Frameworks de agentes locais', 'Crie seu agente', 'Agentes'], ja: ['ローカルAIエージェント開発', 'エージェントを自作', 'エージェント'], zh: ['本地 AI 智能体框架', '自建智能体', '智能体'], ko: ['로컬 AI 에이전트 프레임워크', '직접 만들기', '에이전트'], ar: ['أطر وكلاء الذكاء المحلي', 'ابنِ وكيلك', 'الوكلاء'] }],
  'best-local-ai-sdks': [4, {
    en: ['Local AI SDKs for Your App', 'Build into apps', 'SDKs'], de: ['SDKs für lokale KI', 'In Apps einbauen', 'SDKs'], fr: ['SDK pour l’IA locale', 'Intégrer à vos apps', 'SDK'], es: ['SDK para IA local', 'Intégralo en tu app', 'SDK'], pt: ['SDKs para IA local', 'Integre ao seu app', 'SDKs'], ja: ['ローカルAIのSDK', 'アプリに組み込む', 'SDK'], zh: ['本地 AI 开发 SDK', '嵌入你的应用', 'SDK'], ko: ['로컬 AI SDK', '앱에 넣기', 'SDK'], ar: ['حزم تطوير الذكاء المحلي', 'أضفها لتطبيقك', 'SDK'] }],
  'best-local-ai-fine-tuning-tools': [5, {
    en: ['Local Fine-Tuning Tools', 'Train your model', 'Training'], de: ['Lokales Fine-Tuning', 'Eigenes Modell', 'Training'], fr: ['Fine-tuning en local', 'Entraîner son modèle', 'Entraînement'], es: ['Fine-tuning en local', 'Entrena tu modelo', 'Entrenamiento'], pt: ['Fine-tuning local', 'Treine seu modelo', 'Treino'], ja: ['ローカルでファインチューニング', '自分のモデル', '学習'], zh: ['本地模型微调工具', '训练自己的模型', '训练'], ko: ['로컬 파인튜닝 도구', '내 모델 학습', '학습'], ar: ['أدوات الضبط الدقيق المحلي', 'درّب نموذجك', 'التدريب'] }],
  'best-local-ai-developer-tools': [4, {
    en: ['Developer Tools for AI Work', 'Inspect and test', 'Dev tools'], de: ['Werkzeuge für KI-Entwicklung', 'Prüfen und testen', 'Entwicklung'], fr: ['Outils de développement IA', 'Inspecter et tester', 'Développement'], es: ['Herramientas para desarrollar IA', 'Revisar y probar', 'Desarrollo'], pt: ['Ferramentas para devs de IA', 'Inspecionar e testar', 'Desenvolvimento'], ja: ['AI開発者向けツール', '確認とテスト', '開発'], zh: ['AI 开发者工具', '检查与测试', '开发'], ko: ['AI 개발자 도구', '점검과 테스트', '개발'], ar: ['أدوات مطوري الذكاء الاصطناعي', 'فحص واختبار', 'التطوير'] }],
  'best-local-ai-smart-home-apps': [5, {
    en: ['Local AI for Your Smart Home', 'Voice and cameras', 'Smart home'], de: ['Lokale KI fürs Smart Home', 'Sprache und Kameras', 'Smart Home'], fr: ['IA locale pour la maison', 'Voix et caméras', 'Domotique'], es: ['IA local para tu casa', 'Voz y cámaras', 'Domótica'], pt: ['IA local na casa inteligente', 'Voz e câmeras', 'Casa'], ja: ['スマートホームのローカルAI', '音声とカメラ', '住まい'], zh: ['智能家居本地 AI', '语音与摄像头', '智能家居'], ko: ['스마트홈 로컬 AI', '음성과 카메라', '스마트홈'], ar: ['ذكاء محلي للمنزل الذكي', 'الصوت والكاميرات', 'المنزل'] }],
  'best-local-ai-deep-research-tools': [5, {
    en: ['Local AI Deep Research Tools', 'Cited reports', 'Research'], de: ['Deep Research mit lokaler KI', 'Berichte mit Quellen', 'Recherche'], fr: ['Recherche approfondie en local', 'Rapports sourcés', 'Recherche'], es: ['Investigación con IA local', 'Informes con fuentes', 'Investigación'], pt: ['Pesquisa profunda com IA local', 'Relatórios com fontes', 'Pesquisa'], ja: ['ローカルAIで深掘り調査', '出典付きレポート', '調査'], zh: ['本地 AI 深度研究工具', '带引用的报告', '研究'], ko: ['로컬 AI 심층 조사', '출처 있는 보고서', '조사'], ar: ['أدوات البحث المعمّق محلياً', 'تقارير موثقة', 'البحث'] }],
}

for (const slug of process.argv.slice(2)) {
  const [n, byLang] = PAGES[slug]
  for (const lang of LANGS) {
    const [title, middle, topic] = byLang[lang]
    const facts = [String(n), 'Ollama', FREE[lang], topic].map((value, i) => ({ label: LABELS[lang][i], value, tone: TONES[i] }))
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
