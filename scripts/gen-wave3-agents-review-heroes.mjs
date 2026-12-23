#!/usr/bin/env node
// Hero generator for deeix-chat-review, octop-review and bitterbot-review (9 locales each): title + 3 highlights + facts.
// Usage: APP=deeix-chat|octop|bitterbot [ONLY=en] HERO_BASE=http://localhost:3477 node scripts/gen-wave3-agents-review-heroes.mjs
// Needs the dev server: npx next dev --webpack --port 3477
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const BASE = process.env.HERO_BASE || 'http://localhost:3477'
const IMAGES_DIR = path.join(process.cwd(), 'public/images')
const LANGS = ['en', 'de', 'es', 'fr', 'ja', 'zh', 'pt', 'ar', 'ko']
const LABELS = {
  en: ['Platform', 'Price', 'License', 'Version'],
  de: ['Plattform', 'Preis', 'Lizenz', 'Version'],
  es: ['Plataforma', 'Precio', 'Licencia', 'Versión'],
  fr: ['Plateforme', 'Prix', 'Licence', 'Version'],
  ja: ['対応', '料金', 'ライセンス', 'バージョン'],
  zh: ['平台', '价格', '许可证', '版本'],
  pt: ['Plataforma', 'Preço', 'Licença', 'Versão'],
  ar: ['المنصة', 'السعر', 'الرخصة', 'الإصدار'],
  ko: ['플랫폼', '가격', '라이선스', '버전'],
}
const TONES = ['slate', 'emerald', 'slate', 'amber']

// per app: version, license, platform text, and per locale [title, [3 highlights], price value]
const APPS = {
  'deeix-chat': {
    version: '0.4.6', license: 'Apache-2.0', platform: 'Windows · macOS · Linux · Docker',
    L: {
      en: ['DEEIX Chat Review: Self-Hosted AI Workspace', ['Desktop app or Docker', 'MCP tools and file chat', 'Accounts, SSO, admin console'], 'Free'],
      de: ['DEEIX Chat Test: KI zum Selbsthosten', ['Desktop-App oder Docker', 'MCP-Tools und Datei-Chat', 'Konten, SSO, Admin-Konsole'], 'Kostenlos'],
      es: ['DEEIX Chat: espacio de IA autoalojado', ['App de escritorio o Docker', 'Herramientas MCP y chat con archivos', 'Cuentas, SSO y consola de admin'], 'Gratis'],
      fr: ['DEEIX Chat : espace IA auto-hébergé', ['Application de bureau ou Docker', 'Outils MCP et chat sur fichiers', 'Comptes, SSO, console d’admin'], 'Gratuit'],
      ja: ['DEEIX Chat：自己ホストAI', ['デスクトップ版かDockerで利用', 'MCPツールとファイルチャット', 'アカウント・SSO・管理画面'], '無料'],
      zh: ['DEEIX Chat 评测：自托管 AI 工作区', ['桌面应用或 Docker 部署', 'MCP 工具与文件聊天', '账号、SSO、管理控制台'], '免费'],
      pt: ['DEEIX Chat: espaço de IA autohospedado', ['App de desktop ou Docker', 'Ferramentas MCP e chat com arquivos', 'Contas, SSO e console de admin'], 'Grátis'],
      ar: ['مراجعة DEEIX Chat: مساحة ذكاء مستضافة ذاتياً', ['تطبيق مكتبي أو Docker', 'أدوات MCP ودردشة الملفات', 'حسابات وSSO ولوحة إدارة'], 'مجاني'],
      ko: ['DEEIX Chat 리뷰: 자체 호스팅 AI', ['데스크톱 앱 또는 Docker', 'MCP 도구와 파일 채팅', '계정·SSO·관리 콘솔'], '무료'],
    },
  },
  octop: {
    version: '1.0.3b14', license: 'MIT', platform: 'Windows · macOS · Linux · Docker',
    L: {
      en: ['Octop Review: Self-Hosted Multi-Agent Assistant', ['Desktop installers and Docker', 'Ollama and many chat apps', 'Multi-user web dashboard'], 'Free'],
      de: ['Octop Test: Selbst gehosteter Multi-Agent-Assistent', ['Desktop-Installer und Docker', 'Ollama und viele Chat-Apps', 'Web-Dashboard für mehrere Nutzer'], 'Kostenlos'],
      es: ['Octop: asistente multiagente autoalojado', ['Instaladores de escritorio y Docker', 'Ollama y muchas apps de chat', 'Panel web multiusuario'], 'Gratis'],
      fr: ['Octop : assistant multi-agents auto-hébergé', ['Installateurs de bureau et Docker', 'Ollama et de nombreuses applis de chat', 'Tableau de bord web multi-utilisateur'], 'Gratuit'],
      ja: ['Octop：セルフホスト型マルチエージェント', ['デスクトップ版とDocker', 'Ollamaと多数のチャットアプリ', 'マルチユーザーのWeb管理画面'], '無料'],
      zh: ['Octop 评测：自托管多智能体助手', ['桌面安装包与 Docker', '支持 Ollama 与多种聊天应用', '多用户 Web 控制台'], '免费'],
      pt: ['Octop: assistente multiagente autohospedado', ['Instaladores de desktop e Docker', 'Ollama e vários apps de chat', 'Painel web multiusuário'], 'Grátis'],
      ar: ['مراجعة Octop: مساعد متعدد الوكلاء مستضاف ذاتياً', ['مثبّتات مكتبية وDocker', 'Ollama وتطبيقات دردشة كثيرة', 'لوحة ويب متعددة المستخدمين'], 'مجاني'],
      ko: ['Octop 리뷰: 자체 호스팅 멀티 에이전트', ['데스크톱 설치 파일과 Docker', 'Ollama와 다양한 채팅 앱', '다중 사용자 웹 대시보드'], '무료'],
    },
  },
  bitterbot: {
    version: '1.19.0', license: 'MIT', platform: 'macOS · Linux · Windows (WSL2) · Docker',
    L: {
      en: ['Bitterbot Review: Personal AI Agent with Memory', ['Persistent memory, Dream Engine', 'Ollama or vLLM models', 'WhatsApp, Telegram, Slack'], 'Free'],
      de: ['Bitterbot Test: Persönlicher KI-Agent mit Gedächtnis', ['Dauerhaftes Gedächtnis, Dream Engine', 'Modelle über Ollama oder vLLM', 'WhatsApp, Telegram, Slack'], 'Kostenlos'],
      es: ['Bitterbot: agente de IA personal con memoria', ['Memoria persistente y Dream Engine', 'Modelos con Ollama o vLLM', 'WhatsApp, Telegram y Slack'], 'Gratis'],
      fr: ['Bitterbot : agent d’IA personnel à mémoire', ['Mémoire persistante, Dream Engine', 'Modèles via Ollama ou vLLM', 'WhatsApp, Telegram, Slack'], 'Gratuit'],
      ja: ['Bitterbot：記憶を持つ個人用AI', ['永続メモリとDream Engine', 'OllamaやvLLMのモデル', 'WhatsApp・Telegram・Slack'], '無料'],
      zh: ['Bitterbot 评测：带记忆的个人 AI 智能体', ['持久记忆与 Dream Engine', '可接 Ollama 或 vLLM 模型', 'WhatsApp、Telegram、Slack'], '免费'],
      pt: ['Bitterbot: agente de IA pessoal com memória', ['Memória persistente e Dream Engine', 'Modelos via Ollama ou vLLM', 'WhatsApp, Telegram e Slack'], 'Grátis'],
      ar: ['مراجعة Bitterbot: وكيل ذكاء شخصي بذاكرة', ['ذاكرة دائمة وDream Engine', 'نماذج عبر Ollama أو vLLM', 'WhatsApp وTelegram وSlack'], 'مجاني'],
      ko: ['Bitterbot 리뷰: 기억하는 개인 AI 에이전트', ['영구 메모리와 Dream Engine', 'Ollama·vLLM 모델 지원', 'WhatsApp·Telegram·Slack'], '무료'],
    },
  },
}

const app = process.env.APP
if (!APPS[app]) { console.error('set APP=' + Object.keys(APPS).join('|')); process.exit(1) }
const A = APPS[app]

async function main() {
  let generated = 0
  for (const lang of LANGS) {
    if (process.env.ONLY && process.env.ONLY !== lang) continue
    const [title, highlights, price] = A.L[lang]
    const lb = LABELS[lang]
    const spec = {
      lang, title, highlights,
      facts: [
        { label: lb[0], value: A.platform, tone: TONES[0] },
        { label: lb[1], value: price, tone: TONES[1] },
        { label: lb[2], value: A.license, tone: TONES[2] },
        { label: lb[3], value: A.version, tone: TONES[3] },
      ],
      footer: 'PromptQuorum Guide',
    }
    const webpPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.webp`)
    try {
      const res = await fetch(`${BASE}/api/hero-image`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spec) })
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const pngPath = path.join(IMAGES_DIR, `${app}-review-hero-${lang}.png`)
      fs.writeFileSync(pngPath, buf)
      await sharp(pngPath).webp({ lossless: true, effort: 6 }).toFile(webpPath)
      fs.unlinkSync(pngPath)
      console.log(`  ${webpPath}`)
      generated++
    } catch (e) {
      console.error(`FAILED ${lang}:`, e.message)
    }
  }
  console.log(`done: ${generated}`)
}
main()
