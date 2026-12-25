// Local AI App Directory — SeekerClaw (Android AI agent)
// Added 2026-12-25. Facts read 2026-12-25 from: seekerclaw.xyz (home, privacy policy, terms), github.com/sepivip/SeekerClaw (README,
// CHANGELOG, source, releases, issues, MIT LICENSE) and the Google Play listing. Not tested hands-on.
// LOCALITY = hybrid: the agent (tools, memory, rules) runs on the phone; the model answers from a cloud provider by default, or from your
// own OpenAI-compatible server (Ollama, LiteLLM named in README/CHANGELOG). The model does not run on the phone.
// Privacy policy read first: names no country; seekerclaw.xyz/impressum is 404. HQ: the Google Play developer listing shows Georgia; the
// creator's GitHub profile gives Tbilisi; the terms name the law and courts of Georgia.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'seekerclaw',
  name: 'SeekerClaw',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['android'],
  worksWith: ['Ollama', 'LiteLLM', 'OpenAI-compatible APIs', 'MCP'],
  engine: 'external', // no inference in-process
  license: 'MIT',
  price: 'free', // app is free (Play listing price 0); you pay your own model provider
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // PROJECT.md: Android 14+ with 4GB+ RAM; README: arm64
  stars: 322, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'phone', 'chat'],
  url: 'seekerclaw.xyz',
  storeLinks: {
    web: 'https://seekerclaw.xyz',
    github: 'https://github.com/sepivip/SeekerClaw',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.seekerclaw.app',
  },
  installEffort: 'installer', // Google Play or signed APK from GitHub Releases
  installOn: ['android'],
  installEvidence: 'README "Install: Google Play, or the APK from GitHub Releases"; release v2.4.0 (2026-11-30) assets SeekerClaw-v2.4.0.apk and .aab; read 2026-12-25',
  tagline: {
    en: 'Open-source Android AI agent you chat with in Telegram or Discord, with your own model provider or server',
    de: 'Quelloffener KI-Agent für Android, den Sie per Telegram oder Discord steuern, mit eigenem Modellanbieter oder Server',
    fr: 'Agent IA open source pour Android, piloté par Telegram ou Discord, avec votre fournisseur de modèle ou votre serveur',
    ja: 'TelegramやDiscordから話しかけるオープンソースのAndroid向けAIエージェント。モデルの提供元や自分のサーバーを選べる',
    zh: '通过 Telegram 或 Discord 对话的开源 Android AI 智能体，模型提供商或服务器由你自选',
    es: 'Agente de IA de código abierto para Android que controlas por Telegram o Discord, con tu proveedor de modelos o tu servidor',
    pt: 'Agente de IA de código aberto para Android, comandado por Telegram ou Discord, com seu provedor de modelos ou servidor',
    ar: 'وكيل ذكاء اصطناعي مفتوح المصدر لأندرويد تحادثه عبر Telegram أو Discord، مع مزوّد نموذجك أو خادمك',
    ko: 'Telegram이나 Discord로 대화하는 오픈소스 안드로이드 AI 에이전트. 모델 제공업체나 자체 서버를 선택',
  },
  reviewSlug: 'seekerclaw-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.4.0',
    versionSourceUrl: 'https://github.com/sepivip/SeekerClaw/releases/tag/v2.4.0',
  },
  // Comparison attributes (assistant + autonomous-agent segments), from README, CHANGELOG and tool source on 2026-12-25.
  // sandbox unset on purpose: the README says the js_eval vm is not a security boundary.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, toolUse: true, voice: true },
  mcpSupport: true,
  verdict: 'Best for Android owners who want an MIT-licensed agent that acts on the phone from a chat app and who accept that the model answers from a provider or from a server they run themselves. Read the wallet and prompt-injection warnings before turning on the optional Solana features.',
  hqCountry: 'GE',
  hqCountrySource: 'https://play.google.com/store/apps/details?id=com.seekerclaw.app',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest commit on the default branch; latest release v2.4.0 is 2026-11-30
  lastUpstreamUpdateSource: 'https://github.com/sepivip/SeekerClaw',
}
