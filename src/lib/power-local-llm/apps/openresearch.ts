// Local AI App Directory — OpenResearch by alphaXiv (layer: research agent harness with local model option via OpenCode)
// Added 2026-12-25. Facts verified 2026-12-25 against github.com/alphaXiv/OpenResearch (README, LICENSE, releases incl. v0.3.0 notes, commits,
// issues, GitHub API). Official site openresearch.sh; its privacy policy names alphaXiv Inc., 2261 Market Street, San Francisco, US.
// Latest release v0.3.0 (2026-12-22); newest default-branch commit 2026-12-25. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openresearch',
  name: 'OpenResearch',
  categories: ['science-research', 'search-deep-research'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // records stay local; inference depends on the chosen agent (local via OpenCode, or vendor models)
  platforms: ['mac', 'win', 'linux'], // macOS 11+; Windows beta (needs Git for Windows); Linux glibc 2.35+
  worksWith: ['OpenCode', 'Claude Code', 'Codex', 'Cursor', 'Google Antigravity', 'Ollama', 'LM Studio', 'oMLX', 'Rapid-MLX', 'Slurm', 'Kubernetes', 'Modal'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // app MIT; managed compute is a paid option
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 9105, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'openresearch.sh',
  storeLinks: {
    web: 'https://openresearch.sh',
    github: 'https://github.com/alphaXiv/OpenResearch',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.3.0 (2026-12-22) checked 2026-12-25: OpenResearch.dmg, OpenResearch-Setup.exe (Windows listed as beta), x86_64 and aarch64 AppImage; CLI installer script',
  tagline: {
    en: 'Open-source (MIT) research agent workspace from alphaXiv that runs literature search and experiments, with local models through OpenCode',
    de: 'Quelloffener (MIT) Forschungsagenten-Arbeitsplatz von alphaXiv für Literatursuche und Experimente, mit lokalen Modellen über OpenCode',
    fr: 'Espace de travail open source (MIT) d’alphaXiv pour agents de recherche (bibliographie, expériences), avec modèles locaux via OpenCode',
    ja: '文献調査と実験を行うalphaXivのオープンソース（MIT）研究エージェント環境。ローカルモデルはOpenCode経由',
    zh: 'alphaXiv 的开源（MIT）研究代理工作区，可检索文献和运行实验，本地模型经 OpenCode 接入',
    es: 'Entorno de agentes de investigación de alphaXiv, de código abierto (MIT), para literatura y experimentos, con modelos locales vía OpenCode',
    pt: 'Ambiente de agentes de pesquisa da alphaXiv, de código aberto (MIT), para literatura e experimentos, com modelos locais via OpenCode',
    ar: 'بيئة وكلاء بحث مفتوحة المصدر (MIT) من alphaXiv للبحث في الأدبيات وتنفيذ التجارب، مع نماذج محلية عبر OpenCode',
    ko: '문헌 검색과 실험을 수행하는 alphaXiv의 오픈소스(MIT) 연구 에이전트 작업 공간. 로컬 모델은 OpenCode 경유',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://openresearch.sh/privacy',
  reviewSlug: 'openresearch-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.3.0',
    versionSourceUrl: 'https://github.com/alphaXiv/OpenResearch/releases',
  },
  compare: { localLlm: true, webSearch: true, ollama: true, desktopApp: true }, // README: local models via OpenCode; literature search over alphaXiv, bioRxiv, PubMed; read 2026-12-25
  verdict: 'Best for researchers who want experiment tracking around a coding agent; local inference is documented through OpenCode, analytics are opt-out, Windows is beta and research quality was not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest default-branch commit; release v0.3.0 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/alphaXiv/OpenResearch/commits/main',
}
