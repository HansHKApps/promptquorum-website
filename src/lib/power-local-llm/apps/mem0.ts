// Local AI App Directory — Mem0 (layer: memory layer for AI agents)
// Added 2026-12-25. Facts read 2026-12-25 from github.com/mem0ai/mem0 (README, telemetry.py, server/, commits, releases),
// docs.mem0.ai and mem0.ai (pricing, privacy policy). Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mem0',
  name: 'Mem0',
  categories: ['agent-memory', 'sdks-libraries'],
  interfaces: ['library', 'web'],
  locality: 'hybrid', // library can run fully local when configured; defaults call OpenAI; hosted platform is separate
  platforms: ['mac', 'linux', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Qdrant', 'Docker'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // open-source code free; hosted platform free plan and custom plan (mem0.ai/pricing 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 70975, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'mem0.ai',
  storeLinks: {
    web: 'https://mem0.ai',
    github: 'https://github.com/mem0ai/mem0',
  },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-25): "pip install mem0ai" or "npm install mem0ai"; a language model has to be configured.',
  tagline: {
    en: 'Open-source memory layer for AI agents as a library or self-hosted server; runs with Ollama when configured, but defaults to OpenAI and sends telemetry',
    de: 'Quelloffene Gedächtnisschicht für KI-Agenten als Bibliothek oder eigener Server; läuft konfiguriert mit Ollama, nutzt aber standardmäßig OpenAI und sendet Telemetrie',
    fr: 'Couche de mémoire open source pour agents, en bibliothèque ou serveur auto-hébergé ; fonctionne avec Ollama une fois configurée, mais utilise OpenAI et la télémétrie par défaut',
    ja: 'AIエージェント向けのオープンソース記憶レイヤー。ライブラリ／自前サーバー。設定すればOllamaで動くが、初期値はOpenAIでテレメトリも送信',
    zh: '面向 AI 智能体的开源记忆层，可作为库或自托管服务；配置后可用 Ollama，但默认调用 OpenAI 并发送遥测',
    es: 'Capa de memoria de código abierto para agentes, como biblioteca o servidor propio; funciona con Ollama si se configura, pero por defecto usa OpenAI y envía telemetría',
    pt: 'Camada de memória de código aberto para agentes, como biblioteca ou servidor próprio; funciona com Ollama se configurada, mas por padrão usa a OpenAI e envia telemetria',
    ar: 'طبقة ذاكرة مفتوحة المصدر لوكلاء الذكاء الاصطناعي، كمكتبة أو خادم ذاتي؛ تعمل مع Ollama بعد الضبط لكنها تستخدم OpenAI وترسل القياس افتراضيًا',
    ko: 'AI 에이전트용 오픈소스 기억 계층. 라이브러리 또는 자체 서버로 제공하며 설정하면 Ollama로 동작하지만 기본값은 OpenAI와 원격 분석 전송',
  },
  reviewSlug: 'mem0-review',
  hqCountry: 'US', // privacy policy: Embedchain, Inc. (DBA Mem0), headquartered in the United States
  hqCountrySource: 'https://mem0.ai/privacy-policy',
  pqReview: { date: '2026-12-25', version: '2.2.1', versionSourceUrl: 'https://github.com/mem0ai/mem0/releases/tag/v2.2.1' },
  compare: { localLlm: true, ollama: true, memory: true }, // verified 2026-12-25
  verdict: 'Best for developers building their own agent who will configure models and storage; limited by OpenAI and telemetry defaults and by a self-hosted server without a bundled Ollama provider.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16', // last substantive commit on main; newer than release v2.2.1 (2026-09-25)
  lastUpstreamUpdateSource: 'https://github.com/mem0ai/mem0/commits/main',
}
