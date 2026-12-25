// Local AI App Directory — Diction (layer: iPhone voice keyboard with an open-source self-hosted speech server)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: diction.one/self-hosted, diction.one/privacy (last updated November 2026), diction.one/terms (last updated October 2026),
// GitHub DictionLabs/Diction (README, docs, LICENSE MIT, releases, API), App Store lookup for id6759807364 (version 17.0, 2026-12-15, free, iOS 17+).
// Gateway v17.0 released 2026-12-15 and App Store 17.0 dated 2026-12-15 -> not stale.
// HQ: GB. The privacy policy says Diction Labs is the trading name of an individual "based in the United Kingdom"; no impressum page exists (diction.one/imprint is 404).
// Currency: no money amounts in the review (app free, Diction Cloud price not stated), so no storefront prices are needed. Store names: DE "Diction KI-Sprachtastatur", JP "Diction AI音声キーボード", KR "Diction AI 음성 키보드", BR "Diction Teclado de Voz IA".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'diction',
  name: 'Diction',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'hybrid', // on-device and self-hosted modes documented; optional paid Diction Cloud; Writing Tools text can go to Diction Cloud when the server has no AI model
  platforms: ['ios', 'selfhosted'],
  worksWith: ['Ollama', 'Whisper', 'Parakeet', 'Docker'],
  engine: 'both', // on-device model in the app plus an external server (the gateway) running Parakeet or Whisper
  license: 'MIT (server only; iPhone app source not found)',
  price: 'free', // app and self-hosted server free per README; Diction Cloud is a paid subscription with a free trial (App Store)
  hardware: { ramGb: 3, vramGb: null, cpuOnly: true, variesByModel: true }, // README: about 3 GB free memory and 2 GB disk, no graphics card needed
  stars: 269, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'diction.one',
  storeLinks: {
    web: 'https://diction.one',
    appStore: 'https://apps.apple.com/app/id6759807364',
    github: 'https://github.com/DictionLabs/Diction',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-25: the App Store listing (id6759807364, version 17.0, free, iOS 17+) installs the keyboard with on-device mode and no terminal; the self-hosted server needs a Docker compose file and docker compose up (README), so that path is terminal-setup.',
  hqCountry: 'GB',
  hqCountrySource: 'https://diction.one/privacy', // privacy policy: Diction Labs is the trading name of an individual based in the United Kingdom; terms: laws of England and Wales
  tagline: {
    en: 'Free iPhone voice keyboard with an open-source Docker speech server you can run yourself; text for its AI tools can still go to its cloud',
    de: 'Kostenlose iPhone-Sprachtastatur mit quelloffenem Docker-Sprachserver zum Selbstbetrieb; Text für die KI-Werkzeuge kann trotzdem in die Cloud gehen',
    es: 'Teclado de voz gratuito para iPhone con servidor de voz Docker de código abierto que puedes ejecutar tú; el texto de sus herramientas de IA aún puede ir a su nube',
    fr: 'Clavier vocal gratuit pour iPhone avec serveur vocal Docker open source à héberger soi-même ; le texte des outils d’IA peut quand même aller dans son cloud',
    ja: '自分で動かせるオープンソースのDocker音声サーバーを持つ無料のiPhone音声キーボード。AIツール用のテキストはクラウドへ送られる場合あり',
    pt: 'Teclado de voz gratuito para iPhone com servidor de voz Docker de código aberto que você mesmo roda; o texto das ferramentas de IA ainda pode ir para a nuvem',
    ar: 'لوحة مفاتيح صوتية مجانية لـ iPhone مع خادم صوت Docker مفتوح المصدر تشغّله بنفسك؛ وقد يذهب نص أدوات الذكاء الاصطناعي إلى سحابتها',
    zh: '免费 iPhone 语音键盘，配有可自行运行的开源 Docker 语音服务器；其 AI 工具用的文字仍可能发往云端',
    ko: '직접 운영할 수 있는 오픈소스 Docker 음성 서버가 있는 무료 iPhone 음성 키보드. AI 도구용 텍스트는 클라우드로 갈 수 있음',
  },
  reviewSlug: 'diction-review',
  pqReview: {
    date: '2026-12-25',
    version: '17.0',
    versionSourceUrl: 'https://github.com/DictionLabs/Diction/releases',
  },
  // realtime, cpuUsable, apiServer from the README and docs read 2026-12-25 (streams audio while you talk; runs on any CPU, no graphics card; implements the OpenAI transcription API). Languages and speaker labels not set: Parakeet 25 vs Whisper 99 depends on the model chosen.
  compare: { realtime: true, cpuUsable: true, apiServer: true },
  verdict: 'Best for iPhone owners who already run Docker and want dictation through their own speech server; limited by Writing Tools text that can still go to Diction Cloud when the server has no AI model, a default pairing mode that accepts requests without a key, and an iPhone app whose source was not found.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://github.com/DictionLabs/Diction/releases',
}
