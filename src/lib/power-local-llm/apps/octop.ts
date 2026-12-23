// Local AI App Directory — Octop (layer: self-hosted multi-user, multi-agent AI assistant with memory, knowledge base, MCP connectors and chat-app channels; local models through Ollama or cloud providers).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 3). No maker outreach; no founder-review badge; not hands-on tested. Review: octop-review.
// Facts read 2026-12-23 from the TencentCloud/Octop README, docs/user-guide.md (section 4.6 Ollama), desktop/README.md, source files cls_observability.py and self_update.py (shallow clone, nothing executed),
// the GitHub API (MIT, latest release v1.0.3b14 published 2026-12-21 with dmg/exe/deb/rpm/portable zip/fpk/whl assets, last push 2026-12-23) and the octop.cloud legal pages (terms and privacy policy, read in Chinese).
// locality 'hybrid': the platform and its data (SQLite by default, ~/.octop) run on the user's own machine or server; models come from Ollama (local, no API key) or cloud providers the user configures.
// Desktop installers are "unsigned and not notarized" per desktop/README.md. The privacy policy says the built-in web search sends query keywords to a public search endpoint unless replaced.
// HQ: CN. Terms of service section 15.4 (octop.cloud/legal/terms): "适用中华人民共和国大陆地区法律" (the laws of mainland China govern); the privacy policy names "the Octop project (Tencent)" as the operator of the website and release channels.
// Last upstream update: 2026-12-23 (last push to main; latest release v1.0.3b14 on 2026-12-21) -> 0 days, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'octop',
  name: 'Octop',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'web', 'cli'], // Electron desktop app, web dashboard on port 8088, `octop` CLI
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // v1.0.3b14 assets: macOS arm64/amd64 dmg, Windows amd64/arm64 exe, Linux amd64/arm64 deb and rpm, portable zips, FnOS fpk; Docker, Helm and pip
  worksWith: ['Ollama', 'Docker', 'MCP', 'OpenAI-compatible APIs', 'PostgreSQL'],
  engine: 'external', // inference is done by Ollama or the cloud provider the user configures; Octop has no built-in chat model runtime
  license: 'MIT', // LICENSE + GitHub API
  price: 'free', // MIT open source; cloud model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README: "a modern multi-core CPU with a few GB of RAM" plus model and embedding caches; no GPU requirement stated
  stars: 13840, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'octop.cloud',
  storeLinks: { web: 'https://octop.cloud', github: 'https://github.com/TencentCloud/Octop' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v1.0.3b14 (read 2026-12-23) lists Octop-desktop-darwin-arm64 and darwin-amd64 .dmg, Octop-desktop-windows-amd64 and windows-arm64 .exe, Octop-desktop-linux-amd64 and linux-arm64 .deb and .rpm (the desktop/README says the installers are unsigned and not notarized); the README also gives a one-line install script, pip install octop and Docker Compose as other routes',
  hqCountry: 'CN',
  hqCountrySource: 'https://octop.cloud/legal/terms',
  mcpSupport: true,
  tagline: {
    en: 'Open-source, self-hosted AI assistant that gives each user a team of agents with memory, a knowledge base and chat-app channels, and can use local models through Ollama',
    de: 'Quelloffener, selbst gehosteter KI-Assistent, der jedem Nutzer ein Agententeam mit Gedächtnis, Wissensdatenbank und Chat-App-Kanälen gibt und lokale Modelle über Ollama nutzen kann',
    fr: 'Assistant IA open source et auto-hébergé qui donne à chaque utilisateur une équipe d’agents avec mémoire, base de connaissances et canaux d’applis de chat, et peut utiliser des modèles locaux via Ollama',
    ja: 'ユーザーごとに、メモリ、ナレッジベース、チャットアプリ連携を備えたエージェントのチームを持てるオープンソースのセルフホスト型AIアシスタント。Ollama経由でローカルモデルも使えます',
    zh: '开源自托管 AI 助手，为每位用户提供一组带记忆、知识库和聊天应用渠道的智能体，并可通过 Ollama 使用本地模型',
    es: 'Asistente de IA de código abierto y autoalojado que da a cada usuario un equipo de agentes con memoria, base de conocimiento y canales de apps de chat, y puede usar modelos locales con Ollama',
    pt: 'Assistente de IA de código aberto e autohospedado que dá a cada usuário uma equipe de agentes com memória, base de conhecimento e canais de apps de chat, e pode usar modelos locais com o Ollama',
    ar: 'مساعد ذكاء اصطناعي مفتوح المصدر ومستضاف ذاتياً يمنح كل مستخدم فريقاً من الوكلاء مع ذاكرة وقاعدة معرفة وقنوات تطبيقات دردشة، ويمكنه استخدام نماذج محلية عبر Ollama',
    ko: '사용자마다 메모리, 지식 베이스, 채팅 앱 채널을 갖춘 에이전트 팀을 제공하는 오픈소스 자체 호스팅 AI 어시스턴트로, Ollama를 통해 로컬 모델도 쓸 수 있습니다',
  },
  // Comparison attributes (personal-assistants and autonomous-agents segments): each value read from the README, user guide or repo on 2026-12-23; a missing key = not stated there, never false.
  // localLlm and ollama <- docs/user-guide.md 4.6 (Ollama preset, no API key); memory <- README (Octop Memory, per-expert memory); toolUse <- README (browser, terminal, MCP connectors, ACP); webBrowsing <- README ("Browser AI+" headless Chromium).
  // Voice, code execution and sandbox are not stated clearly in the README: omitted.
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true, webBrowsing: true },
  reviewSlug: 'octop-review',
  pqReview: {
    date: '2026-12-23',
    version: '1.0.3b14',
    versionSourceUrl: 'https://github.com/TencentCloud/Octop/releases/tag/v1.0.3b14',
  },
  verdict: 'Best for households and small teams who want a self-hosted assistant with several agents per user, a web dashboard and chat-app channels, with an Ollama route to local models; the desktop installers are unsigned, the default web search sends query keywords to a public service per the privacy policy, and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: last push to the default branch main 2026-12-23; latest release v1.0.3b14 on 2026-12-21
  lastUpstreamUpdateSource: 'https://github.com/TencentCloud/Octop',
}
