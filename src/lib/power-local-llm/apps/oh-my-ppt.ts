// Local AI App Directory — Oh My PPT by arcsin1 (layer: desktop AI slide workbench with local Ollama text models)
// Added 2026-12-25. Facts verified 2026-12-25 against www.ohmyppt.xyz (Chinese; canonical tag points to ohmyppt.cc), github.com/arcsin1/oh-my-ppt
// (README, README_EN, LICENSE, CHANGELOG, releases, commits, GitHub API). Latest release v3.2.0 (2026-12-19; asset files are numbered 3.2.1).
// No privacy policy or imprint found, so no HQ flag. No compare block: presentation-generation has no comparison segment.
// No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'oh-my-ppt',
  name: 'Oh My PPT',
  categories: ['presentation-generation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // files stay on the computer; model calls go to the configured provider (local Ollama for text, or cloud)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs', 'Google Gemini', 'PowerPoint'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2903, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'ohmyppt.xyz',
  storeLinks: {
    web: 'https://www.ohmyppt.xyz',
    github: 'https://github.com/arcsin1/oh-my-ppt',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v3.2.0 (2026-12-19) checked 2026-12-25: win .exe, mac arm64 and x64 .dmg, Linux x86_64 and arm64 .AppImage; README says builds may be unsigned',
  tagline: {
    en: 'Free Apache-2.0 desktop app that turns a topic or document into editable slides with PPTX export, using local Ollama for text or a cloud model',
    de: 'Kostenlose Desktop-App (Apache 2.0), die aus Thema oder Dokument bearbeitbare Folien mit PPTX-Export macht, mit lokalem Ollama für Text oder Cloud-Modell',
    fr: 'Application de bureau gratuite (Apache 2.0) qui transforme un sujet ou un document en diapos modifiables avec export PPTX, avec Ollama local ou le cloud',
    ja: 'テーマや文書から編集できるスライドを作りPPTXに書き出す無料アプリ（Apache 2.0）。文章はローカルのOllamaかクラウドモデルを利用',
    zh: '免费的 Apache-2.0 桌面应用，把主题或文档做成可编辑幻灯片并导出 PPTX，文本可用本地 Ollama 或云端模型',
    es: 'App de escritorio gratuita (Apache 2.0) que convierte un tema o documento en diapositivas editables con exportación PPTX, con Ollama local o la nube',
    pt: 'App de desktop gratuito (Apache 2.0) que transforma tema ou documento em slides editáveis com exportação PPTX, com Ollama local ou nuvem',
    ar: 'تطبيق سطح مكتب مجاني (Apache 2.0) يحوّل موضوعًا أو مستندًا إلى شرائح قابلة للتعديل مع تصدير PPTX، عبر Ollama محلي أو نموذج سحابي',
    ko: '주제나 문서를 편집 가능한 슬라이드로 만들어 PPTX로 내보내는 무료 데스크톱 앱(Apache 2.0). 텍스트는 로컬 Ollama 또는 클라우드 모델',
  },
  reviewSlug: 'oh-my-ppt-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.2.0',
    versionSourceUrl: 'https://github.com/arcsin1/oh-my-ppt/releases',
  },
  verdict: 'Best for people who want AI slide generation on their own computer with a model they choose; limited by possibly unsigned installers, an Ollama setup that covers text only, and output quality PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19', // release v3.2.0 and newest default-branch commits
  lastUpstreamUpdateSource: 'https://github.com/arcsin1/oh-my-ppt/releases',
}
