// Local AI App Directory — Mercury Agent by Cosmic Stack (open-source personal AI agent; desktop app + CLI; local or cloud models).
// Added 2026-12-25. Not hands-on tested; no founder badge. Separate project from mercury-cli.
// Re-read 2027-01-01: release v1.5.8 (2026-12-30), issues 317 and 373-376 still open, fix PRs 377/382/388 unmerged.
// Sources read 2026-12-25: mercuryagent.sh (home, download, docs, privacy, cloud), github.com/cosmicstack-labs/mercury-agent (README, LICENSE MIT,
// release v1.5.7 of 2026-12-24, issues 317 and 373-376). Optional CAPTCHA plugin and ChatGPT sign-in provider exist; neither is the main function.
// HQ: unset (privacy policy names Cosmic Stack but no country; no impressum, /terms is 404).
// Last upstream update: 2026-12-30 (release v1.5.8) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mercury-agent',
  name: 'Mercury Agent',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Rapid-MLX', 'OpenAI', 'Anthropic', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4415, // GitHub API, 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'chat'],
  url: 'mercuryagent.sh',
  storeLinks: {
    web: 'https://mercuryagent.sh',
    github: 'https://github.com/cosmicstack-labs/mercury-agent',
  },
  installEffort: 'installer',
  installEvidence: 'mercuryagent.sh/download and release v1.5.7 assets (read 2026-12-25): Mercury_1.5.7 .dmg (Apple Silicon, Intel), x64-setup.exe, .msi, .AppImage, .deb, .rpm; page says builds are not code-signed yet',
  tagline: {
    en: 'Free MIT-licensed AI agent on your own computer, with a desktop app and CLI, local or cloud models, permission modes and persistent memory',
    de: 'Kostenloser KI-Agent unter MIT-Lizenz auf dem eigenen Rechner, mit Desktop-App und CLI, lokalen oder Cloud-Modellen, Berechtigungsmodi und Gedächtnis',
    fr: 'Agent d’IA gratuit sous licence MIT sur votre ordinateur : application de bureau et CLI, modèles locaux ou cloud, modes d’autorisation et mémoire persistante',
    es: 'Agente de IA gratuito con licencia MIT en tu ordenador, con app de escritorio y CLI, modelos locales o en la nube, modos de permisos y memoria persistente',
    pt: 'Agente de IA gratuito com licença MIT no seu computador, com app de desktop e CLI, modelos locais ou em nuvem, modos de permissão e memória persistente',
    ja: '自分のPCで動く無料のMITライセンス製AIエージェント。デスクトップアプリとCLI、ローカル／クラウドのモデル、権限モード、持続する記憶を備えます',
    zh: '运行在自己电脑上的免费 MIT 许可 AI 智能体，提供桌面应用和命令行，支持本地或云端模型、权限模式和长期记忆',
    ar: 'وكيل ذكاء اصطناعي مجاني برخصة MIT على حاسوبك، بتطبيق سطح مكتب وسطر أوامر، ونماذج محلية أو سحابية، وأوضاع أذونات وذاكرة دائمة',
    ko: '내 컴퓨터에서 실행되는 무료 MIT AI 에이전트. 데스크톱 앱과 CLI, 로컬 또는 클라우드 모델, 권한 모드, 지속 메모리를 제공합니다',
  },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true }, // README; missing key = not stated
  mcpSupport: true, // README: `mercury mcp add`; not tested
  reviewSlug: 'mercury-agent-review',
  pqReview: { date: '2027-01-01', version: '1.5.8', versionSourceUrl: 'https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8' },
  verdict: 'Best for users who want a self-run agent with a desktop app and local or cloud models; check the open chat-channel permission reports first. Desktop builds are unsigned and safety claims are untested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8',
}
