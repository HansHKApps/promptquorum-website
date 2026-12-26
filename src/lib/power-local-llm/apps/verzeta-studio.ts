// Local AI App Directory — Verzeta Studio (layer: multi-agent desktop chat host)
// Added 2026-12-25 (intake round 24). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: verzeta.com (robots.txt, llms.txt, llms-full.txt documentation, /privacy/, /faq/, /download/),
// the Verzeta/Verzeta-Studio GitHub repository (release v1.0.1 published 2026-09-28 with notes and assets, LICENSING.md, README).
// HQ: FAQ names an individual developer only; no company address, imprint or country in privacy policy or FAQ -> no flag.
// Last upstream update: v1.0.1 release 2026-09-28 (latest commit the same day) -> NOT stale on 2026-12-26 (89 days); the >90-day warning starts 2026-12-29 unless a newer update appears.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'verzeta-studio',
  name: 'Verzeta Studio',
  categories: ['general-chat-clients', 'multi-agent-orchestration'],
  interfaces: ['desktop'],
  locality: 'hybrid', // data and runtime are local; models can be local (built-in llama.cpp in the Local AI edition, Ollama, llama.cpp server) or cloud providers with your own keys
  platforms: ['linux', 'win'],
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'vLLM', 'OpenAI API', 'Anthropic API'],
  engine: 'both', // built-in llama.cpp (Local AI edition) plus external local servers
  license: 'GPL-3.0+ / LGPL-3.0+ / commercial', // triple arrangement per file (LICENSING.md)
  price: 'free', // site and FAQ: free and open source, no paid plan listed, read 2026-12-26
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 21, // GitHub API 2026-12-26 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'docs'],
  url: 'verzeta.com',
  storeLinks: {
    web: 'https://verzeta.com',
    github: 'https://github.com/Verzeta/Verzeta-Studio',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: GitHub Releases v1.0.1 ships Verzeta-Studio-1.0.1-x86_64.AppImage, -localai-x86_64.AppImage, windows-x64.zip and windows-x64-localai.zip; macOS builds from source; no terminal step for the Linux and Windows downloads',
  installOn: ['linux', 'win'],
  tagline: {
    en: 'Open-source desktop chat where several AI agents work as a team; the separate Local AI edition runs models with a built-in llama.cpp engine that has no tool calling',
    de: 'Open-Source-Desktop-Chat, in dem mehrere KI-Agenten als Team arbeiten; die separate Edition Local AI führt Modelle mit einer integrierten llama.cpp-Engine ohne Tool-Aufrufe aus',
    fr: "Chat de bureau open source où plusieurs agents d'IA travaillent en équipe ; l'édition distincte Local AI exécute des modèles avec un moteur llama.cpp intégré sans appels d'outils",
    ja: '複数のAIエージェントがチームで働くオープンソースのデスクトップチャット。別配布のLocal AI版は、ツール呼び出し非対応の内蔵llama.cppエンジンでモデルを実行する',
    zh: '多个 AI 智能体组队协作的开源桌面聊天应用；单独的 Local AI 版用不支持工具调用的内置 llama.cpp 引擎运行模型',
    es: 'Chat de escritorio de código abierto donde varios agentes de IA trabajan en equipo; la edición aparte Local AI ejecuta modelos con un motor llama.cpp integrado sin llamadas a herramientas',
    pt: 'Chat de desktop de código aberto em que vários agentes de IA trabalham em equipe; a edição separada Local AI roda modelos com um motor llama.cpp integrado sem chamadas de ferramentas',
    ar: 'دردشة سطح مكتب مفتوحة المصدر يعمل فيها عدة وكلاء ذكاء اصطناعي كفريق؛ ويشغّل إصدار Local AI المنفصل النماذج بمحرك llama.cpp مدمج لا يدعم استدعاء الأدوات',
    ko: '여러 AI 에이전트가 팀으로 일하는 오픈소스 데스크톱 채팅으로, 별도 배포되는 Local AI 에디션은 도구 호출이 안 되는 내장 llama.cpp 엔진으로 모델을 실행함',
  },
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, desktopApp: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'verzeta-studio-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.1',
    versionSourceUrl: 'https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1',
  },
  verdict: 'Best for Linux and Windows users who want several differently configured agents in one chat on Ollama or a cloud key; limited by a built-in local engine without tool calling, no prebuilt Mac download, a young project with two releases and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-09-28', // v1.0.1 release published 2026-09-28, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/Verzeta/Verzeta-Studio/releases/tag/v1.0.1',
}
