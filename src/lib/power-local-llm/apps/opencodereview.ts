// Local AI App Directory — OpenCodeReview / Open Code Review (`ocr`) (layer: command-line AI code reviewer, maintainer Alibaba; repo alibaba/open-code-review)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: open-codereview.ai (JavaScript site; docs read from the site sources in pages/src/content/docs/en:
// installation, configuration, faq, telemetry, delegate, viewer), README, releases, open issues 1649 and 2370. The repo homepage field is
// open-codereview.ai. Not installed or tested.
// Last upstream update: commit on main 2026-12-25; latest release v1.15.1 on 2026-12-23 (GitHub API) -> NOT stale.
// HQ: the website has no privacy policy or impressum (both 404) and the sources read state no country -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opencodereview',
  name: 'OpenCodeReview',
  categories: ['code-review'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs locally; diffs go to whichever local or remote model endpoint the user configures
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // open source; the model provider you connect bills you
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 61083, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'open-codereview.ai',
  storeLinks: { web: 'https://open-codereview.ai', github: 'https://github.com/alibaba/open-code-review' },
  installEffort: 'one-command',
  installEvidence: 'open-codereview.ai installation docs, checked 2026-12-25: `npm install -g @alibaba-group/open-code-review`; install script and static binaries for darwin/linux/windows amd64 and arm64 on release v1.15.1.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, ciPipeline: true },
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/alibaba/open-code-review/commits/main',
  mcpSupport: true, // docs describe MCP servers as external tools; not tested
  pqReview: { date: '2026-12-25', version: '1.15.1', versionSourceUrl: 'https://github.com/alibaba/open-code-review/releases/tag/v1.15.1' },
  tagline: {
    en: 'Free, open-source (Apache-2.0) command-line AI code reviewer from Alibaba that can use a local model with tool calling',
    de: 'Kostenloser Open-Source-KI-Code-Reviewer (Apache-2.0) von Alibaba für die Kommandozeile, auch mit lokalem Modell mit Tool Calling',
    fr: 'Relecteur de code IA gratuit et open source (Apache-2.0) d’Alibaba en ligne de commande, compatible avec un modèle local gérant les outils',
    ja: 'Alibaba製の無料オープンソース（Apache-2.0）コマンドライン型AIコードレビューツール。ツール呼び出し対応のローカルモデルも利用可能',
    zh: '阿里巴巴推出的免费开源（Apache-2.0）命令行 AI 代码审查工具，可使用支持工具调用的本地模型',
    es: 'Revisor de código con IA gratuito y de código abierto (Apache-2.0) de Alibaba para terminal, con modelos locales que llamen herramientas',
    pt: 'Revisor de código com IA gratuito e de código aberto (Apache-2.0) da Alibaba para terminal, com modelos locais que chamem ferramentas',
    ar: 'أداة مجانية مفتوحة المصدر (Apache-2.0) من Alibaba لمراجعة الشيفرة بالذكاء الاصطناعي من سطر الأوامر، تعمل مع نموذج محلي يستدعي الأدوات',
    ko: '도구 호출을 지원하는 로컬 모델도 쓸 수 있는 Alibaba의 무료 오픈 소스(Apache-2.0) 명령줄 AI 코드 리뷰 도구',
  },
  reviewSlug: 'opencodereview-review',
  verdict: 'Best for developers who want review comments from their own model in a terminal or CI; local models need native tool calling, the npm install auto-updates unless disabled, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
