// Local AI App Directory — DeepChat (layer: desktop chat and agent client)
// Added 2026-12-20. Facts from github.com/ThinkInAIXYZ/deepchat (README, GitHub API, Releases), read 2026-12-20, and the official site deepchat.thinkinai.xyz; no hands-on testing.
// hybrid: connects local engines (Ollama with in-app management, LM Studio) and many cloud providers; which one runs is the user's choice.
// HQ: no flag. The site has no privacy policy, imprint, terms or about page (/privacy, /terms, /about return 404); the GitHub org page states no location. Not clear -> unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deepchat',
  name: 'DeepChat',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'free', // no paid plan found on the repository or site, 2026-12-20
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum hardware stated in the README; depends on the local model used
  stars: 6457, // GitHub API, 2026-12-20
  addedDate: '2026-12-20',
  status: 'listed',
  uses: ['chat', 'agent'],
  mcpSupport: true,
  url: 'deepchat.thinkinai.xyz',
  storeLinks: { web: 'https://deepchat.thinkinai.xyz', github: 'https://github.com/ThinkInAIXYZ/deepchat' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v1.2.0 (stable, 2026-12-18) assets: DeepChat-1.2.0-windows-x64.exe, -windows-arm64.exe, -mac-arm64.dmg, -mac-x64.dmg, -linux-x86_64.AppImage, -linux-amd64.deb; README also lists brew install --cask deepchat. checked 2026-12-20',
  // Comparison attributes: each value verified against the README on 2026-12-20; a missing key = not stated there, never false.
  // ollama: "Integrated Ollama with comprehensive management capabilities"; customEndpoint: "Any service that speaks the OpenAI, Gemini, or Anthropic API format can be added as a custom provider"; mcp: "Strong MCP (Model Context Protocol) Support".
  compare: { ollama: true, customEndpoint: true, mcp: true },
  lastUpstreamUpdate: '2027-01-01', // last push, GitHub API 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/ThinkInAIXYZ/deepchat',
  pqReview: { date: '2027-01-01', version: '1.2.1', versionSourceUrl: 'https://github.com/ThinkInAIXYZ/deepchat/releases' },
  tagline: {"en":"Desktop chat and agent client for local AI with Ollama and LM Studio, plus cloud models, MCP and Skills","de":"Desktop-Chat- und Agenten-Client für lokale KI mit Ollama und LM Studio sowie Cloud-Modelle, MCP und Skills","fr":"Client de bureau de chat et d'agents pour l'IA locale avec Ollama et LM Studio, plus modèles cloud, MCP et Skills","ja":"OllamaやLM StudioでローカルAIを使えるデスクトップのチャット／エージェントクライアント。クラウドモデル、MCP、Skillsにも対応","zh":"面向本地 AI 的桌面聊天与智能体客户端，支持 Ollama 和 LM Studio，也支持云端模型、MCP 与 Skills","es":"Cliente de escritorio de chat y agentes para IA local con Ollama y LM Studio, además de modelos en la nube, MCP y Skills","pt":"Cliente desktop de chat e agentes para IA local com Ollama e LM Studio, além de modelos na nuvem, MCP e Skills","ar":"عميل سطح مكتب للدردشة والوكلاء للذكاء الاصطناعي المحلي مع Ollama وLM Studio، إضافة إلى نماذج سحابية وMCP وSkills","ko":"Ollama·LM Studio로 로컬 AI를 쓰는 데스크톱 채팅·에이전트 클라이언트. 클라우드 모델, MCP, Skills도 지원"},
  reviewSlug: 'deepchat-review',
  lastVerifiedDate: '2026-12-20',
}
