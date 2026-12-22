// Local AI App Directory — LobsterAI (layer: desktop AI agent for files, Office documents, browser/computer use and chat apps; local models via Ollama or LM Studio).
// Added 2026-12-22 on an owner request (lobsterai.youdao.com). Facts read 2026-12-22 from the netease-youdao/LobsterAI README and the GitHub API (MIT, release 2026.12.22
// published 2026-12-22 with mac-arm64 / mac-x64 dmg, win-x64 exe and SHA256SUMS assets, last push 2026-12-22): bundled DeepSeek Harness, macOS 13+ and Windows 10/11 x64,
// Office live editing, browser/computer use, multi-agent, MCP, plugins, scheduled tasks, IM channels, memory as local Markdown files, permission presets, built-in models after
// sign-in (credits / subscription) or own API keys / Ollama / LM Studio (local presets http://localhost:11434/v1 and http://localhost:1234/v1), telemetry off by default,
// phone connection enables cloud sync; website lobsterai.youdao.com (+ /en), /about (NetEase Beijing address) and the service agreement (c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html,
// effective 2026-03-24, NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd.). iOS / Android / HarmonyOS companion apps are listed for China stores only, so they are not tile platforms. Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lobsterai',
  name: 'LobsterAI',
  categories: ['personal-assistants', 'computer-browser-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local models via Ollama / LM Studio stay on the machine; built-in models need sign-in, web search, connectors and phone sync use the network
  platforms: ['mac', 'win'], // macOS 13+ (Apple silicon and Intel dmg), Windows 10/11 x64 exe
  worksWith: ['Ollama', 'LM Studio', 'OpenAI-compatible APIs'],
  engine: 'external', // inference is done by Ollama / LM Studio, the built-in service or an API the user adds
  license: 'MIT',
  price: 'freemium', // app is free; built-in models use credits / subscription after sign-in (new-user promotion 1,000 credits for 0.01 yuan CNY)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README gives OS versions only, no RAM/VRAM requirement
  stars: 6821, // github.com/netease-youdao/LobsterAI, GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'lobsterai.youdao.com',
  storeLinks: {
    web: 'https://lobsterai.youdao.com/en',
    github: 'https://github.com/netease-youdao/LobsterAI',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release 2026.12.22 (read 2026-12-22) lists LobsterAI--mac-arm64.dmg, LobsterAI--mac-x64.dmg and LobsterAI--win-x64.exe with SHA256SUMS; README names macOS 13+ and Windows 10/11 x64; a local model additionally needs Ollama or LM Studio',
  mcpSupport: true,
  tagline: {
    en: 'Open-source desktop AI agent from NetEase Youdao that edits Office files, controls the browser and computer and answers in chat apps, with Ollama and LM Studio model presets',
    de: 'Quelloffener Desktop-KI-Agent von NetEase Youdao, der Office-Dateien bearbeitet, Browser und Computer steuert und in Chat-Apps antwortet, mit Voreinstellungen für Ollama- und LM-Studio-Modelle',
    fr: 'Agent d\'IA de bureau open source de NetEase Youdao qui modifie des fichiers Office, pilote le navigateur et l\'ordinateur et répond dans des applis de chat, avec des préréglages de modèles Ollama et LM Studio',
    ja: 'NetEase Youdaoによるオープンソースのデスクトップ向けAIエージェント。Officeファイルの編集、ブラウザとパソコンの操作、チャットアプリでの応答に対応し、OllamaとLM Studioのモデルプリセットを備えます',
    zh: '网易有道推出的开源桌面 AI 智能体，可编辑 Office 文件、控制浏览器和电脑并在聊天应用中回复，内置 Ollama 和 LM Studio 模型预设',
    es: 'Agente de IA de escritorio de código abierto de NetEase Youdao que edita archivos de Office, controla el navegador y el ordenador y responde en apps de chat, con ajustes para modelos de Ollama y LM Studio',
    pt: 'Agente de IA de desktop de código aberto da NetEase Youdao que edita arquivos do Office, controla o navegador e o computador e responde em apps de chat, com predefinições para modelos do Ollama e do LM Studio',
    ar: 'وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب من NetEase Youdao يحرر ملفات Office ويتحكم في المتصفح والحاسوب ويرد في تطبيقات الدردشة، مع إعدادات جاهزة لنماذج Ollama وLM Studio',
    ko: 'NetEase Youdao의 오픈소스 데스크톱 AI 에이전트로, Office 파일 편집, 브라우저·컴퓨터 제어, 채팅 앱 응답을 지원하며 Ollama와 LM Studio 모델 프리셋을 제공합니다',
  },
  // Comparison attributes: each value read from the project README on 2026-12-22; a missing key = not stated there, never false.
  compare: { localLlm: true, memory: true, toolUse: true, ollama: true, webBrowsing: true, codeExecution: true },
  hqCountry: 'CN',
  hqCountrySource: 'https://lobsterai.youdao.com/about',
  reviewSlug: 'lobsterai-review',
  pqReview: {
    date: '2026-12-22',
    version: '2026.12.22',
    versionSourceUrl: 'https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22',
  },
  verdict: 'Best for people who want an open-source desktop agent that works on Office files and chat apps and can use Ollama or LM Studio models; built-in models need a sign-in, web search and sync use the network, the service agreement is in Chinese and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22', // GitHub release 2026.12.22
  lastUpstreamUpdateSource: 'https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22',
}
