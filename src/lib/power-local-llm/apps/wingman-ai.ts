// Local AI App Directory — Wingman AI (layer: desktop voice copilot)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against wingman-ai.com (home, pricing, privacy, terms; robots.txt allows /) and
// github.com/ShipBit/wingman-ai (README, templates/configs/defaults.yaml, release 3.3.4).
// HQ: ShipBit GmbH, Dortmund, Germany (privacy policy, controller address).
// Last upstream update: 2026-12-24 (release 3.3.4) -> NOT stale.
// Only Wingman AI Core is open source (GPL-3.0); the desktop client interface is not (terms section 2).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'wingman-ai',
  name: 'Wingman AI',
  categories: ['voice-assistants', 'realtime-voice-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local STT/TTS by default; conversation model defaults to the maker's cloud, local LLM selectable
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenAI', 'Google', 'Mistral', 'Groq', 'OpenRouter', 'MCP'],
  engine: 'both',
  license: 'GPL-3.0 core, closed-source client',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 229,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'agent', 'chat'],
  url: 'wingman-ai.com',
  storeLinks: {
    web: 'https://www.wingman-ai.com/',
    github: 'https://github.com/ShipBit/wingman-ai',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'wingman-ai.com/pricing offers .exe, .dmg (Apple Silicon, macOS 14+) and .AppImage (experimental) downloads; checked 2026-12-25',
  tagline: {
    en: 'Voice copilot for Star Citizen and other games; local speech by default, the language model defaults to the cloud',
    de: 'Sprach-Copilot für Star Citizen und andere Spiele; Sprache standardmäßig lokal, das Sprachmodell in der Cloud',
    fr: 'Copilote vocal pour Star Citizen et d’autres jeux ; voix locale par défaut, modèle de langage en cloud',
    es: 'Copiloto de voz para Star Citizen y otros juegos; voz local por defecto, modelo de lenguaje en la nube',
    pt: 'Copiloto de voz para Star Citizen e outros jogos; voz local por padrão, modelo de linguagem na nuvem',
    ja: 'Star Citizenなど向けの音声コパイロット。音声は既定でローカル、言語モデルは既定でクラウド',
    zh: '面向 Star Citizen 等游戏的语音副驾；语音默认本地，语言模型默认走云端',
    ar: 'مساعد صوتي للعبة Star Citizen وغيرها؛ الصوت محلي افتراضياً ونموذج اللغة سحابي',
    ko: 'Star Citizen 등 게임용 음성 코파일럿. 음성은 기본 로컬, 언어 모델은 기본 클라우드',
  },
  compare: { customLlm: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'wingman-ai-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.3.4',
    versionSourceUrl: 'https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4',
  },
  verdict: 'Best for players, above all of Star Citizen, who want voice commands and are willing to configure local models; limited by a cloud default for the language model, a closed-source client and game rules on automation.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4',
  hqCountry: 'DE',
  hqCountrySource: 'https://www.wingman-ai.com/privacy',
}
