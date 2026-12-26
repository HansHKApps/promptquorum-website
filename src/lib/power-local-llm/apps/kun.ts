// Local AI App Directory — Kun (layer: desktop AI workbench / agent runtime)
// Added 2026-12-25 (intake round 23). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against: kun-agent.com (home, privacy policy /privacy/en updated 2026-10-17), the KunAgent/Kun GitHub README,
// LICENSE (PolyForm Noncommercial 1.0.0), release v0.4.11 (published 2026-12-19, assets and notes) and docs/local-model-gateway.md.
// HQ: the privacy policy names only "Kun project maintainers" as operator, no address, imprint or country -> no flag.
// Last upstream update: v0.4.11 release 2026-12-19 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kun',
  name: 'Kun',
  categories: ['autonomous-agents', 'code-assistants-ide-plugins'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // local model gateway gives other clients (Codex, Claude Code, OpenCode, Pi) a stable endpoint, per docs/local-model-gateway.md
  locality: 'hybrid', // runtime, threads and notes are local; models can be local (Ollama, LM Studio) or cloud providers with your own keys; optional Colab, Gmail, remote relay
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex', 'OpenCode'], // README: providers and first-class engines
  engine: 'both', // own runtime plus external local servers and agents
  license: 'PolyForm Noncommercial 1.0.0', // source-available; commercial use needs written permission (LICENSE)
  price: 'free', // no paid plan listed on the site or README, read 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6396, // GitHub API 2026-12-25 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'docs', 'chat'],
  mcpSupport: true, // README: project- or user-scoped MCP servers and Skills
  url: 'www.kun-agent.com',
  storeLinks: {
    web: 'https://www.kun-agent.com',
    github: 'https://github.com/KunAgent/Kun',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.4.11 ships Kun-0.4.11-mac-arm64.dmg, mac-x64.dmg, win-x64.exe, linux-x86_64.AppImage, linux-arm64.AppImage and .deb packages; README lists the same platforms; no terminal step',
  tagline: {
    en: 'Desktop AI workbench for code, documents and agent chats that can use local models through Ollama or LM Studio; its license allows noncommercial use only',
    de: 'Desktop-KI-Arbeitsplatz für Code, Dokumente und Agenten-Chats, der lokale Modelle über Ollama oder LM Studio nutzen kann; die Lizenz erlaubt nur nichtkommerzielle Nutzung',
    fr: "Espace de travail IA de bureau pour le code, les documents et les discussions d'agents, compatible avec les modèles locaux via Ollama ou LM Studio ; sa licence n'autorise que l'usage non commercial",
    ja: 'コード・文書・エージェントとの会話に使えるデスクトップ向けAIワークベンチ。OllamaやLM Studio経由でローカルモデルを使え、ライセンスは非商用利用のみを認める',
    zh: '面向代码、文档和智能体对话的桌面 AI 工作台，可通过 Ollama 或 LM Studio 使用本地模型；许可证仅允许非商业使用',
    es: 'Espacio de trabajo de IA de escritorio para código, documentos y chats con agentes que puede usar modelos locales con Ollama o LM Studio; su licencia solo permite uso no comercial',
    pt: 'Espaço de trabalho de IA para desktop com código, documentos e chats com agentes, que pode usar modelos locais pelo Ollama ou LM Studio; a licença permite apenas uso não comercial',
    ar: 'مساحة عمل ذكاء اصطناعي لسطح المكتب للبرمجة والمستندات ومحادثات الوكلاء، تستطيع استخدام النماذج المحلية عبر Ollama أو LM Studio، وترخيصها يسمح بالاستخدام غير التجاري فقط',
    ko: '코드, 문서, 에이전트 대화를 위한 데스크톱 AI 워크벤치로, Ollama나 LM Studio를 통해 로컬 모델을 쓸 수 있으며 라이선스는 비상업적 이용만 허용함',
  },
  reviewSlug: 'kun-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.11',
    versionSourceUrl: 'https://github.com/KunAgent/Kun/releases/tag/v0.4.11',
  },
  verdict: 'Best for individuals who want one desktop workbench for code, documents and agent chats that can use Ollama or LM Studio and who accept a noncommercial license; limited by written-permission rules for commercial use, a Chinese-first website, no published hardware requirements and privacy and speed claims PromptQuorum could not check.',
  compare: { localLlm: true, ollama: true, agentMode: true, memory: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19', // v0.4.11 release published 2026-12-19, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/KunAgent/Kun/releases/tag/v0.4.11',
}
