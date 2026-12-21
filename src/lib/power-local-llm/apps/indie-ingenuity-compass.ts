// Local AI App Directory — Indie Ingenuity Compass (layer: desktop offline AI chat apps)
// Added 2026-12-21 after the maker's email (not hands-on tested). One tile for the family: Compass Pocket, Compass, Access, Open.
// Facts read 2026-12-21 from indieingenuity.com product pages, /terms-of-service/, /privacy/, /faq/ and /blog/.
// local: the maker states the apps do not connect to the internet to operate. price freemium: Pocket free (personal,
// non-commercial), Compass $19, Access $24, Open $39, one-time. No version numbers or release notes are published.
// HQ: Terms say "a Texas limited liability company", Texas governing law.
// Unrelated to the "Compass - Local AI" tile (compass-local-ai).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'indie-ingenuity-compass',
  name: 'Indie Ingenuity Compass',
  categories: ['general-chat-clients', 'voice-assistants'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['GGUF'], // Compass Open only
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // product pages: Pocket 8/16 GB recommended
  stars: null,
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['chat', 'audio'],
  url: 'indieingenuity.com',
  storeLinks: { web: 'https://indieingenuity.com/pocket/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-21: indieingenuity.com/faq/ says to follow the download link, click the installer and open the app; product pages list macOS (Silicon) and Windows.',
  hqCountry: 'US',
  hqCountrySource: 'https://indieingenuity.com/terms-of-service/',
  tagline: {
    en: 'Offline AI chat apps for Mac and Windows: free text-only Pocket, plus paid voice, hands-free and bring-your-own-model editions',
    de: 'Offline-KI-Chat-Apps für Mac und Windows: kostenlose Textversion Pocket sowie bezahlte Ausgaben mit Sprache, Freihandbedienung und eigenen Modellen',
    fr: 'Applications de chat IA hors ligne pour Mac et Windows : Pocket textuel gratuit, et versions payantes vocale, mains libres ou avec vos modèles',
    es: 'Apps de chat con IA sin conexión para Mac y Windows: Pocket de texto gratis y ediciones de pago con voz, manos libres o tus propios modelos',
    pt: 'Apps de chat com IA offline para Mac e Windows: Pocket de texto grátis e edições pagas com voz, mãos livres ou seus próprios modelos',
    ja: 'MacとWindows向けオフラインAIチャット。無料のテキスト版Pocketと、音声・ハンズフリー・独自モデル対応の有料版',
    zh: '面向 Mac 和 Windows 的离线 AI 聊天应用：免费纯文本版 Pocket，以及语音、免手操作和自带模型的付费版',
    ko: 'Mac·Windows용 오프라인 AI 채팅 앱. 무료 텍스트 버전 Pocket과 음성·핸즈프리·자체 모델 유료 버전',
    ar: 'تطبيقات دردشة ذكية دون اتصال لنظامي Mac وWindows: نسخة Pocket نصية مجانية ونسخ مدفوعة بالصوت ودون يدين وبنماذجك',
  },
  reviewSlug: 'indie-ingenuity-compass-review',
  // Comparison (desktop chat), verified 2026-12-21 against product pages and terms. Attributes the maker does not state are left out.
  compare: {
    builtInEngine: true,
    voice: true, // Compass, Access, Open; not Pocket
  },
  verdict: 'Best for people who want a packaged offline AI chat app on Mac or Windows without choosing runtimes; limited by closed source, no published version history, a personal-use-only free edition, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-10-13', // latest product launch (Compass Open); no versioned releases published
  lastUpstreamUpdateSource: 'https://indieingenuity.com/blog/',
}
