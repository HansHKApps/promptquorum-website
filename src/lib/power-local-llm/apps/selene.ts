// Local AI App Directory — Selene (layer: desktop AI agent app with chat, coding, browser control, messaging channels; hybrid, Ollama or cloud providers; macOS, Windows)
// Added 2026-12-24 from the owner's list (the list is only a pointer; the name is generic, so site and repo were matched first). NOT hands-on tested; the maker was not contacted. Review: selene-review.
// Identity check 2026-12-24: selene.engineer (redirects to www.selene.engineer) links to github.com/tercumantanumut/selene; GitHub redirects that name to github.com/ogkai11/selene, whose `homepage` field is https://selene.engineer
//   and whose description matches the site; the LICENSE file names tercumantanumut (renamed account). Repo created 2026-01-03, 441+ merged PRs, releases since 2026-03-09.
// Sources read 2026-12-24: selene.engineer (home), GitHub API (repo, releases, commits, branches), README.md, LICENSE, RELEASE_NOTES_v0.3.5.md, package.json (version 0.3.5).
// Local vs cloud (maker statements, attributed in the review): README "Your data stays on your device. Every part of Selene — chat, embeddings, voice, images — lets you pick between local and cloud. Run fully offline or bring your own API keys." -> hybrid.
//   Providers listed: Anthropic, OpenAI, OpenRouter, Ollama ("any local model"), vLLM ("self-hosted inference"), Kimi, Minimax, Antigravity.
// Price / licence: MIT (LICENSE file, GitHub API); the website lists no price; cloud providers bill separately with the user's own key.
// Release facts: v0.3.5 published 2026-04-25 has NO assets attached; installers (Selene-0.3.4-arm64.dmg, Selene-0.3.4-x64.dmg, Selene-Setup-0.3.4.exe) are on v0.3.4 (2026-04-16), which the website download buttons point to.
// Maintenance: README (commit 2026-11-13) says "Selene is no longer maintained unless anyone wants to update it" -> upstreamStatus 'unmaintained' since 2026-11-13. Last commit on main: 2026-11-13 -> NOT stale by the 3-month rule (newer of release 2026-04-25 and last commit).
// HQ flag unset: the website and README have no privacy policy, terms, imprint or company address (privacy/terms paths return 404); no country named anywhere.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'selene',
  name: 'Selene',
  categories: ['general-chat-clients', 'personal-assistants', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid', // README: each part (chat, embeddings, voice, images) lets you pick local or cloud; can run fully offline or with the user's own API keys
  platforms: ['mac', 'win'], // README badge and download section: macOS and Windows; no Linux, iOS or Android build found
  worksWith: ['Ollama', 'vLLM', 'Anthropic API', 'OpenAI', 'OpenRouter', 'Kimi', 'MCP', 'WhatsApp', 'Telegram', 'Slack', 'Discord'],
  engine: 'external', // chat models come from the provider or Ollama/vLLM the user picks
  license: 'MIT',
  price: 'free', // MIT source; website lists no price; providers billed separately with the user's own key
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 175, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'code', 'agent'],
  mcpSupport: true, // README feature table: "MCP: connect external services as agent tools"
  url: 'selene.engineer',
  storeLinks: {
    web: 'https://selene.engineer',
    github: 'https://github.com/ogkai11/selene',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.3.4 (2026-04-16) has Selene-0.3.4-arm64.dmg, Selene-0.3.4-x64.dmg and Selene-Setup-0.3.4.exe; the website download buttons link to them; the newer release v0.3.5 (2026-04-25) has no files attached. Checked 2026-12-24.',
  lastUpstreamUpdate: '2026-11-13',
  lastUpstreamUpdateSource: 'https://github.com/ogkai11/selene/commits/main',
  upstreamStatus: { state: 'unmaintained', since: '2026-11-13' }, // README: "Selene is no longer maintained unless anyone wants to update it" (README commit 2026-11-13, read 2026-12-24)
  pqReview: { date: '2026-12-24', version: '0.3.5', versionSourceUrl: 'https://github.com/ogkai11/selene/releases/tag/v0.3.5' },
  tagline: {
    en: 'MIT-licensed open-source desktop AI agent app for macOS and Windows with Ollama and cloud providers, messaging channels and a built-in browser; its README says it is no longer maintained',
    de: 'Open-Source-Desktop-KI-Agenten-App unter MIT-Lizenz für macOS und Windows mit Ollama und Cloud-Anbietern, Messaging-Kanälen und integriertem Browser; laut README nicht mehr gepflegt',
    fr: 'Application d’agents IA de bureau open source sous licence MIT pour macOS et Windows, avec Ollama et fournisseurs cloud, canaux de messagerie et navigateur intégré ; son README indique qu’elle n’est plus maintenue',
    ja: 'macOSとWindows向けのMITライセンスのオープンソース・デスクトップAIエージェントアプリです。Ollamaとクラウドのプロバイダー、メッセージングチャネル、内蔵ブラウザに対応します。READMEによると、メンテナンスは終了しています',
    zh: '适用于 macOS 和 Windows 的 MIT 许可开源桌面 AI 智能体应用，支持 Ollama 和云端服务商、消息渠道及内置浏览器；其 README 称项目已不再维护',
    es: 'App de agentes de IA de escritorio de código abierto con licencia MIT para macOS y Windows, con Ollama y proveedores en la nube, canales de mensajería y navegador integrado; su README indica que ya no se mantiene',
    pt: 'App de agentes de IA de desktop de código aberto sob licença MIT para macOS e Windows, com Ollama e provedores na nuvem, canais de mensagens e navegador integrado; o README diz que não é mais mantido',
    ar: 'تطبيق وكلاء ذكاء اصطناعي مفتوح المصدر لسطح المكتب بترخيص MIT لنظامي macOS وWindows، يدعم Ollama ومزودين سحابيين وقنوات مراسلة ومتصفحًا مدمجًا؛ ويذكر ملف README أنه لم تعد تتم صيانته',
    ko: 'macOS와 Windows용 MIT 라이선스 오픈소스 데스크톱 AI 에이전트 앱으로, Ollama와 클라우드 제공업체, 메시징 채널, 내장 브라우저를 지원합니다. README에 따르면 더 이상 유지보수되지 않습니다',
  },
  // Comparison attributes (README feature and provider tables, read 2026-12-24): ollama true (Ollama listed: "any local model"); mcp true; fileChat true (Folder Sync / local vector storage per website and README);
  // voice true (voice input, STT cloud or local, TTS); localLlm true (Ollama, vLLM); memory true (README: "Memory ... you approve what sticks"); toolUse true (MCP, skills, hooks, browser tools).
  // builtInEngine, customEndpoint: not stated clearly -> left unset (never false).
  compare: { ollama: true, mcp: true, fileChat: true, voice: true, localLlm: true, memory: true, toolUse: true },
  reviewSlug: 'selene-review',
  verdict: 'Best for developers and tinkerers who want to read or fork an MIT-licensed desktop agent app with Ollama support and messaging-channel connectors; limited by the maker\'s statement that it is no longer maintained, no privacy policy or company named on its pages, and behaviour that PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-24',
}
