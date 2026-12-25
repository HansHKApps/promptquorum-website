// Local AI App Directory — LearnHarness (amosblomqvist/learnharness): desktop AI tutor with a knowledge graph.
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: learnharness.ai (home, robots.txt; privacy/terms/imprint are 404, so no hqCountry), the GitHub README,
// LICENSE (AGPL-3.0), docs/getting-started.md, docs/custom-providers.md, releases (v0.9.3, 2026-12-21).
// Last upstream update: 2026-12-25 (commit on main) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'learnharness',
  name: 'LearnHarness',
  categories: ['tutors-learning', 'education'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['OpenAI-compatible servers', 'Ollama'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: null,
  stars: 19192,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'learnharness.ai',
  storeLinks: { web: 'https://learnharness.ai', github: 'https://github.com/amosblomqvist/learnharness' },
  installEffort: 'installer',
  installEvidence: 'README: signed macOS DMG (Apple Silicon), Windows x64 installer (unsigned), Linux x64 AppImage/.deb on GitHub Releases; checked 2026-12-25',
  tagline: {
    en: 'Free AGPL-3.0 desktop AI tutor with a knowledge graph; bring your own model, and note its broad file access',
    de: 'Kostenloser KI-Tutor unter AGPL-3.0 mit Wissensgraph; eigenes Modell nötig, der Dateizugriff ist weitreichend',
    fr: 'Tuteur d’IA de bureau gratuit sous AGPL-3.0 avec graphe de connaissances ; modèle à fournir, accès aux fichiers étendu',
    es: 'Tutor de IA de escritorio gratuito (AGPL-3.0) con grafo de conocimiento; pon tu modelo y ojo al acceso amplio a archivos',
    pt: 'Tutor de IA para desktop gratuito (AGPL-3.0) com grafo de conhecimento; use seu modelo e atenção ao amplo acesso a arquivos',
    ja: '知識グラフを持つAGPL-3.0の無料AI家庭教師アプリ。モデルは自分で用意。ファイルアクセスは広範です',
    zh: '带知识图谱的 AGPL-3.0 免费桌面 AI 导师；需自备模型，且文件访问范围较广',
    ar: 'معلّم ذكاء اصطناعي مكتبي مجاني برخصة AGPL-3.0 مع رسم معرفي؛ يلزم نموذجك الخاص، ووصوله إلى الملفات واسع',
    ko: '지식 그래프를 갖춘 AGPL-3.0 무료 데스크톱 AI 튜터. 모델은 직접 연결하며 파일 접근 범위가 넓음',
  },
  reviewSlug: 'learnharness-review',
  pqReview: { date: '2026-12-25', version: '0.9.3', versionSourceUrl: 'https://github.com/amosblomqvist/learnharness/releases/tag/v0.9.3' },
  verdict: 'Best for learners who want an AI tutor that keeps a knowledge graph and will connect their own model; its file tools are not limited to one folder.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/amosblomqvist/learnharness/commits/main',
}
