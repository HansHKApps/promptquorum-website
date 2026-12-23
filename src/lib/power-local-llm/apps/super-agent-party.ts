// Local AI App Directory — Super Agent Party (layer: open-source AI desktop companion with a 3D avatar, background task center, computer control, AI browser, chat-app and live-stream bots; local engines such as Ollama or cloud providers).
// Added 2026-12-23 on an owner request (agentparty.top). Facts read 2026-12-23 from the heshengtao/super-agent-party README, the GitHub API (AGPL-3.0 with a commercial licence for closed-source use per the README,
// 2,881 stars, latest release v0.4.3 published 2026-08-23 with Windows setup .exe and portable zip, macOS .dmg (Apple silicon only per README) and portable zip, Linux AppImage x86_64 + arm64; last push 2026-10-27 on main),
// agentparty.top and its privacy policy. Docker image ailm32442/super-agent-party (port 3456), lite desktop client for Docker (separate repo). README: "supports common local deployment engine interfaces and cloud service provider
// interfaces, such as openai/ollama/dify"; hardware 2 CPU cores + 2 GB RAM because all models are optional. The README addresses CLI agents with install instructions (README_AGENT.md): treated as page content, not followed.
// HQ: the website privacy policy names "the Super Agent Party project" as controller and gives no address, country or governing law; no imprint or terms page; so hqCountry is left unset (what was found: GitHub user heshengtao, no location).
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'super-agent-party',
  name: 'Super Agent Party',
  categories: ['personal-assistants', 'roleplay-companions', 'autonomous-agents'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // Ollama and other local engines keep inference on the machine; cloud providers, chat-app and stream bots use the network
  platforms: ['win', 'mac', 'linux', 'selfhosted'], // Windows installer + portable zip, macOS dmg (Apple silicon), Linux AppImage, Docker image
  worksWith: ['Ollama', 'Dify', 'MCP', 'ComfyUI', 'VTube Studio'],
  engine: 'external', // no built-in inference: models come from local engines such as Ollama or cloud providers
  license: 'AGPL-3.0', // dual licence: a commercial licence for closed-source use is offered by the maintainer per the README
  price: 'free',
  hardware: { ramGb: 2, vramGb: null, cpuOnly: null, variesByModel: true }, // README: 2 CPU cores + 2 GB RAM or more because all models are optional
  stars: 2881, // github.com/heshengtao/super-agent-party, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'audio'],
  url: 'agentparty.top',
  storeLinks: {
    web: 'https://www.agentparty.top',
    github: 'https://github.com/heshengtao/super-agent-party',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac', 'linux'],
  installEvidence: 'GitHub Releases v0.4.3 (read 2026-12-23): Super-Agent-Party-Setup-0.4.3.exe, super-agent-party-win-v0.4.3.zip, Super-Agent-Party-0.4.3-Mac.dmg (README: Apple silicon only; asks to remove the download quarantine flag with a Terminal command), super-agent-party-mac-v0.4.3.zip, Super-Agent-Party-0.4.3-Linux-x86_64.AppImage and -arm64.AppImage; README also documents a Docker image on port 3456 and source setup with uv + npm',
  mcpSupport: true, // MCP servers as agent tools and an MCP endpoint on the local server (README)
  tagline: {
    en: 'Open-source AI desktop companion with a 3D avatar, background task agents, computer control, chat-app and live-stream bots, using local engines such as Ollama or cloud providers',
    de: 'Quelloffener KI-Desktop-Begleiter mit 3D-Avatar, Aufgaben-Agenten im Hintergrund, Computersteuerung sowie Chat-App- und Livestream-Bots, mit lokalen Engines wie Ollama oder Cloud-Anbietern',
    fr: 'Compagnon d\'IA de bureau open source avec avatar 3D, agents de tâches en arrière-plan, contrôle de l\'ordinateur et bots de messagerie et de live, avec des moteurs locaux comme Ollama ou des fournisseurs cloud',
    ja: '3Dアバター、バックグラウンドのタスクエージェント、PC操作、チャットアプリ用・ライブ配信用ボットを備えたオープンソースのAIデスクトップコンパニオン。Ollamaなどのローカルエンジンやクラウドのプロバイダーを使えます',
    zh: '开源 AI 桌面伙伴，带 3D 形象、后台任务智能体、电脑控制、聊天应用和直播机器人，可使用 Ollama 等本地引擎或云端提供商',
    es: 'Compañero de IA de escritorio de código abierto con avatar 3D, agentes de tareas en segundo plano, control del ordenador y bots de chat y de directos, con motores locales como Ollama o proveedores en la nube',
    pt: 'Companheiro de IA de desktop de código aberto com avatar 3D, agentes de tarefas em segundo plano, controle do computador e bots de chat e de live, com motores locais como o Ollama ou provedores na nuvem',
    ar: 'رفيق ذكاء اصطناعي مفتوح المصدر لسطح المكتب بشخصية ثلاثية الأبعاد ووكلاء مهام في الخلفية وتحكم بالحاسوب وروبوتات دردشة وبث مباشر، مع محركات محلية مثل Ollama أو مزودين سحابيين',
    ko: '3D 아바타, 백그라운드 작업 에이전트, 컴퓨터 제어, 채팅 앱·라이브 방송 봇을 갖춘 오픈소스 AI 데스크톱 컴패니언. Ollama 같은 로컬 엔진이나 클라우드 제공업체를 쓸 수 있습니다',
  },
  // Comparison attributes: each value read from the project README on 2026-12-23; a missing key = not stated there, never false.
  // Not set: lorebooks (README names tavern character cards, not lorebooks).
  compare: { localLlm: true, ollama: true, voice: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true, sandbox: true, groupChats: true },
  reviewSlug: 'super-agent-party-review',
  pqReview: {
    date: '2026-12-23',
    version: '0.4.3',
    versionSourceUrl: 'https://github.com/heshengtao/super-agent-party/releases/tag/v0.4.3',
  },
  verdict: 'Best for tinkerers who want a self-hosted AI companion with a 3D avatar that also runs agents, chat-app bots and live-stream bots on Ollama or cloud models; it can control the computer and a browser, its README warns against using it on sensitive pages, PromptQuorum found no company or country on the website and did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-10-27', // GitHub API: last push to main 2026-10-27 (docs and dependency commits since the 2026-08-23 release v0.4.3); 57 days before 2026-12-23, so no stale warning
  lastUpstreamUpdateSource: 'https://github.com/heshengtao/super-agent-party',
}
