// Local AI App Directory — Stella (open-source legal workspace by stella labs, s.r.o.; category: contract-review).
// Not the Atari 2600 emulator of the same name (stella-emu). Added 2026-12-25 from the owner's list; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against github.com/stella/stella (README, LICENSE, docs/self-hosting.md, apps/desktop/README.md,
// source at tag v0.9.140), the GitHub releases API and stll.app (privacy, terms, imprint).
// Last upstream update: 2026-12-25 (substantive commits; latest release v0.9.140 on 2026-12-24) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stella',
  name: 'Stella',
  categories: ['contract-review', 'document-pdf-chat'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'hybrid', // self-hostable with your own OpenAI-compatible model server; hosted service and cloud AI providers also offered
  platforms: ['web', 'mac', 'win', 'linux', 'selfhosted'], // self-host via Docker Compose; desktop companion for macOS and Windows
  worksWith: ['OpenAI-compatible API', 'Ollama'], // docs/self-hosting.md; Ollama appears as example origin in deploy/selfhost/.env.example
  engine: 'external',
  exposesApi: true,
  license: 'Apache-2.0',
  price: 'freemium', // free to self-host; hosted service: terms say parts may be free, usage-based or paid; no price list published
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // guide: 2 GB RAM minimum for the server, model memory extra
  stars: 300,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat', 'agent'],
  url: 'stll.app',
  storeLinks: {
    web: 'https://stll.app',
    github: 'https://github.com/stella/stella',
  },
  installEffort: 'terminal-setup',
  installEvidence:
    'docs/self-hosting.md checked 2026-12-25: Docker Compose plus own PostgreSQL, Redis/Valkey and RustFS, web app built from source. Release v0.9.140 also ships .dmg and Windows setup.exe, but the desktop app is a companion to a running Stella server or the hosted service.',
  pqReview: { date: '2026-12-25', version: '0.9.140', versionSourceUrl: 'https://github.com/stella/stella/releases/tag/v0.9.140' },
  hqCountry: 'CZ',
  hqCountrySource: 'https://stll.app/imprint/',
  tagline: {
    en: 'Open-source, self-hostable legal workspace: matters, documents, tabular review and an AI agent that can use your own model server',
    de: 'Quelloffener, selbst hostbarer Arbeitsplatz für Juristen: Mandate, Dokumente, Tabellenprüfung und KI-Agent, der Ihren eigenen Modellserver nutzen kann',
    fr: 'Espace juridique open source et auto-hébergeable : dossiers, documents, revue en tableau et agent IA capable d’utiliser votre serveur de modèles',
    ja: '自分でホスティングできるオープンソースの法務ワークスペース。案件、文書、表形式レビュー、自前のモデルサーバーを使えるAIエージェント',
    zh: '开源、可自托管的法律工作区：事项、文档、表格审阅，以及可使用自有模型服务器的 AI 代理',
    es: 'Espacio jurídico de código abierto y autoalojable: asuntos, documentos, revisión en tabla y un agente de IA que puede usar tu servidor de modelos',
    pt: 'Espaço jurídico de código aberto e auto-hospedável: casos, documentos, revisão em tabela e um agente de IA que pode usar seu servidor de modelos',
    ar: 'مساحة عمل قانونية مفتوحة المصدر وقابلة للاستضافة الذاتية: قضايا ومستندات ومراجعة جدولية ووكيل ذكاء اصطناعي يستخدم خادم نماذجك',
    ko: '직접 호스팅하는 오픈소스 법률 워크스페이스: 사건, 문서, 표 형식 검토, 자체 모델 서버를 쓸 수 있는 AI 에이전트',
  },
  reviewSlug: 'stella-review',
  // Document & PDF chat segment. Values from the README and self-hosting guide on 2026-12-25; a missing key = not stated, never false.
  // localLlm = OpenAI-compatible server setting; note: a PDF attached to a chat is refused on that route in v0.9.140 (other documents are converted to text).
  compare: { localLlm: true, multiFormat: true, citations: true, dockerDeploy: true, apiServer: true },
  verdict:
    'Best for legal teams that can run a server stack and want an open-source workspace with their own model behind the agent; limited by beta status, several required services and, in v0.9.140, refused PDF chat attachments on an own model server.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // substantive commits on main 2026-12-25; release v0.9.140 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/stella/stella/commits/main',
}
