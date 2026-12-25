// Local AI App Directory — DevoxxGenie by Devoxx (layer: IntelliJ IDEA coding assistant plugin; MIT).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on testing.
// Facts read 2026-12-25 from genie.devoxx.com and github.com/devoxx/DevoxxGenieIDEAPlugin.
// Last upstream update: 2026-12-21 (commit on main; latest release v1.20.0 on 2026-12-01) -> NOT stale.
// HQ unset: no privacy policy or impressum naming a country was found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'devoxxgenie',
  name: 'DevoxxGenie',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'hybrid', // local providers (Ollama, LM Studio, ...) or cloud providers
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'Jan', 'GPT4All'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 697, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'genie.devoxx.com',
  storeLinks: { web: 'https://genie.devoxx.com', github: 'https://github.com/devoxx/DevoxxGenieIDEAPlugin' },
  installEffort: 'installer',
  installEvidence: 'Installation guide: Settings > Plugins > Marketplace > Install inside IntelliJ IDEA; ZIP alternative; checked 2026-12-25',
  tagline: {
    en: 'Open-source IntelliJ IDEA coding assistant for chat, completion and agent work with local or cloud models',
    de: 'Quelloffener Coding-Assistent für IntelliJ IDEA: Chat, Vervollständigung und Agent mit lokalen oder Cloud-Modellen',
    fr: 'Assistant de code open source pour IntelliJ IDEA : chat, complétion et agent avec modèles locaux ou cloud',
    ja: 'ローカルやクラウドのモデルでチャット、補完、エージェントを使えるIntelliJ IDEA向けオープンソースの支援ツール',
    zh: '面向 IntelliJ IDEA 的开源编程助手，用本地或云端模型进行对话、补全和代理操作',
    es: 'Asistente de código abierto para IntelliJ IDEA: chat, autocompletado y agente con modelos locales o en la nube',
    pt: 'Assistente de código aberto para IntelliJ IDEA: chat, autocompletar e agente com modelos locais ou em nuvem',
    ar: 'مساعد برمجة مفتوح المصدر لبيئة IntelliJ IDEA: محادثة وإكمال ووكيل بنماذج محلية أو سحابية',
    ko: '로컬 또는 클라우드 모델로 채팅, 자동 완성, 에이전트를 쓰는 IntelliJ IDEA용 오픈소스 코딩 도우미',
  },
  compare: { localLlm: true, ollama: true, jetbrains: true, agentMode: true, autocomplete: true, mcp: true },
  reviewSlug: 'devoxxgenie-review',
  pqReview: { date: '2026-12-25', version: '1.20.0', versionSourceUrl: 'https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases' },
  verdict: 'Best for IntelliJ IDEA users who want chat, completion and an agent with a local model; check the preset arguments before adding a CLI runner, since they skip permission prompts.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/devoxx/DevoxxGenieIDEAPlugin',
}
