// Local AI App Directory — Terax (layer: free, open-source (Apache-2.0) terminal-first desktop workspace — terminal, code editor,
// file explorer, Git and web preview — with an AI agent side panel that works with the user's own API keys or local models via LM Studio, MLX or Ollama)
// Added 2026-12-23 from the owner's request (wave 5, developer tools). No maker outreach; no founder-review badge; NOT hands-on tested. Review: terax-review.
// Facts read 2026-12-23 from terax.app (home, docs, privacy, terms, security, about, changelog), the GitHub README and API (crynta/terax-ai: Apache-2.0,
// created 2026-04-21, v0.9.0 published 2026-10-16, last commit on main 2026-12-21) and the v0.9.0 release notes.
// locality 'hybrid': AI requests go to the provider the user configures (cloud with own key) or to a local server (LM Studio / MLX / Ollama); Terax itself has no backend
//   (developer's privacy policy: "no accounts, no analytics, no backend"). The website footer still shows v0.8.6 "Preview"; GitHub releases are at v0.9.0.
// HQ: not clear — privacy policy, terms, about and security pages name no company, address or governing law (individual maintainer "crynta", info@terax.app) -> no flag.
// Last upstream update: 2026-12-21 (last commit on main; latest release v0.9.0 on 2026-10-16) -> NOT stale (3-month rule).
// installEffort 'installer': release v0.9.0 ships .dmg, setup .exe, .msi, .AppImage, .deb and .rpm assets (checked 2026-12-23).
// compare (coding-assistants segment): localLlm/ollama <- README "Local / offline: LM Studio, MLX, Ollama"; agentMode <- README "Agentic workflow: plans, sub-agents, ... file edit";
//   autocomplete <- README "Inline AI autocomplete with local model support". mcp, vscode, jetbrains omitted: not stated ("—", never "no").

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'terax',
  name: 'Terax',
  categories: ['ai-code-editors', 'terminal-coding-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // README + release assets
  worksWith: ['LM Studio', 'MLX', 'Ollama', 'OpenAI-compatible endpoints', 'Claude Code'], // README
  engine: 'external', // no model inside; connects to cloud providers (own key) or a local server
  license: 'Apache-2.0', // GitHub license field + README
  price: 'free', // about page: "It isn't a paid product. Apache-2.0, no upsell." (checked 2026-12-23)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // app is ~7 MB; requirement depends on the local model the user connects
  stars: 9535, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'terax.app',
  storeLinks: { web: 'https://terax.app', github: 'https://github.com/crynta/terax-ai' },
  installEffort: 'installer',
  installEvidence: 'github.com/crynta/terax-ai/releases/tag/v0.9.0, checked 2026-12-23: assets include Terax_0.9.0_aarch64.dmg and Terax_0.9.0_x64.dmg (macOS), Terax_0.9.0_x64-setup.exe and Terax_0.9.0_x64_en-US.msi (Windows), Terax_0.9.0_amd64.AppImage, Terax_0.9.0_amd64.deb and Terax-0.9.0-1.x86_64.rpm (Linux); README also names an AUR package and a Nix flake.',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/crynta/terax-ai',
  pqReview: { date: '2026-12-23', version: '0.9.0', versionSourceUrl: 'https://github.com/crynta/terax-ai/releases/tag/v0.9.0' },
  compare: { localLlm: true, ollama: true, agentMode: true, autocomplete: true },
  tagline: {
    en: 'Free, open-source (Apache-2.0) terminal-first desktop workspace with editor, Git and an AI agent panel that works with your own API keys or local models via LM Studio, MLX or Ollama',
    de: 'Kostenloser Open-Source-Desktop-Arbeitsplatz (Apache-2.0) mit Terminal, Editor, Git und KI-Agent-Panel, das mit eigenen API-Schlüsseln oder lokalen Modellen über LM Studio, MLX oder Ollama arbeitet',
    fr: 'Espace de travail de bureau gratuit et open source (Apache-2.0) centré sur le terminal, avec éditeur, Git et panneau d’agent IA fonctionnant avec vos clés d’API ou des modèles locaux via LM Studio, MLX ou Ollama',
    ja: '無料のオープンソース（Apache-2.0）ターミナル中心デスクトップワークスペース。エディター、Git、AIエージェントパネルを備え、自分のAPIキーまたはLM Studio・MLX・Ollama経由のローカルモデルで動作',
    zh: '免费开源（Apache-2.0）的终端优先桌面工作区，带编辑器、Git 和 AI 智能体面板，可使用你自己的 API 密钥，或通过 LM Studio、MLX、Ollama 使用本地模型',
    es: 'Espacio de trabajo de escritorio gratuito y de código abierto (Apache-2.0) centrado en la terminal, con editor, Git y panel de agente de IA que funciona con tus claves de API o modelos locales mediante LM Studio, MLX u Ollama',
    pt: 'Workspace de desktop gratuito e de código aberto (Apache-2.0) centrado no terminal, com editor, Git e painel de agente de IA que funciona com suas chaves de API ou modelos locais via LM Studio, MLX ou Ollama',
    ar: 'مساحة عمل مكتبية مجانية ومفتوحة المصدر (Apache-2.0) تتمحور حول الطرفية، مع محرر وGit ولوحة وكيل ذكاء اصطناعي تعمل بمفاتيح API الخاصة بك أو بنماذج محلية عبر LM Studio أو MLX أو Ollama',
    ko: '무료 오픈소스(Apache-2.0) 터미널 중심 데스크톱 워크스페이스. 편집기, Git, AI 에이전트 패널을 갖추고 본인 API 키 또는 LM Studio·MLX·Ollama의 로컬 모델로 동작',
  },
  reviewSlug: 'terax-review',
  lastVerifiedDate: '2026-12-23',
}
