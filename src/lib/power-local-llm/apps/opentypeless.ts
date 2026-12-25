// Local AI App Directory — OpenTypeless (layer: open-source voice typing app for desktop)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: opentypeless-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: opentypeless.com (home, pricing, privacy, terms, about, download, docs; robots.txt bars only /api/), github.com/tover0314-w/opentypeless (README, LICENSE, source, release v1.1.101).
// HQ unset: neither privacy policy nor terms names a company or country. Paid cloud plans are billed in USD.
// Last upstream update: 2026-12-20 (release v1.1.101) -> stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opentypeless',
  name: 'OpenTypeless',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // cloud, own API key, or the user's own local speech and text servers
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Speaches', 'Ollama', 'Deepgram', 'AssemblyAI', 'Groq', 'OpenAI', 'OpenRouter', 'DeepSeek'],
  engine: 'external', // no bundled speech model
  license: 'MIT',
  price: 'freemium', // free desktop app; managed cloud Pro $4.99/month or Lifetime $89.99
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 748,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'opentypeless.com',
  storeLinks: {
    web: 'https://www.opentypeless.com/en',
    github: 'https://github.com/tover0314-w/opentypeless',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v1.1.101 (2026-12-20) lists a universal .dmg, x64 .exe/.msi and .AppImage, .deb and .rpm for x86_64 and ARM64; local use needs a separate speech server',
  reviewSlug: 'opentypeless-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.101',
    versionSourceUrl: 'https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101',
  },
  compare: { languages: 99 },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/tover0314-w/opentypeless/releases/tag/v1.1.101',
  tagline: {
    en: 'Open-source voice typing for desktop with your choice of speech and text providers, including your own local servers',
    de: 'Quelloffene Spracheingabe für den Desktop mit frei wählbaren Sprach- und Textanbietern, auch eigenen lokalen Servern',
    fr: 'Saisie vocale open source sur ordinateur avec libre choix des fournisseurs, y compris vos propres serveurs locaux',
    es: 'Escritura por voz de código abierto para escritorio con proveedores a elegir, incluidos tus propios servidores locales',
    pt: 'Digitação por voz de código aberto no desktop com provedores à escolha, inclusive seus próprios servidores locais',
    ja: '音声認識と文章整形の提供元を選べるデスクトップ向けオープンソース音声入力。自前のローカルサーバーも利用可能',
    zh: '开源桌面语音输入，可自选语音与文本服务商，也支持自建本地服务器',
    ar: 'إملاء صوتي مفتوح المصدر للحاسوب مع حرية اختيار مزودي الصوت والنص، بما في ذلك خوادمك المحلية',
    ko: '음성·텍스트 업체를 직접 고를 수 있는 데스크톱용 오픈소스 음성 입력. 자체 로컬 서버도 지원',
  },
  verdict: 'Best for people who already run, or want to run, their own speech and text model servers and like a free desktop front end; limited by having no built-in speech model, unsigned Windows installers, a short cloud trial and by PromptQuorum not having tested it.',
}
