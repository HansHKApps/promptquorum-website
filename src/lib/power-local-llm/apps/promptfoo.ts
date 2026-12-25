// Local AI App Directory — Promptfoo (layer: LLM evaluation and red-teaming CLI)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against promptfoo.dev (installation, red-team configuration, telemetry, sharing, self-hosting, Ollama docs,
// privacy notice, acquisition post, about page) and the promptfoo/promptfoo repository (README, SECURITY.md, release 0.128.0).
// Last upstream update: release 0.128.0 published 2026-12-13 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'promptfoo',
  name: 'Promptfoo',
  categories: ['evaluation-benchmarking', 'prompt-tooling-evals'],
  interfaces: ['cli', 'library', 'web'],
  locality: 'hybrid', // evals can target local models; red-team generation is remote by default and telemetry is on by default
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // installation docs (npm/npx, Homebrew, Windows uninstall steps) and self-hosting docs
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'OpenTelemetry', 'Docker'],
  engine: 'external', // no model is bundled
  license: 'MIT',
  price: 'freemium', // free community version; Enterprise product is paid (no price published on the pricing page)
  hardware: null, // no requirement stated
  stars: 28849, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'promptfoo.dev',
  storeLinks: {
    web: 'https://promptfoo.dev',
    github: 'https://github.com/promptfoo/promptfoo',
  },
  installEffort: 'one-command',
  installEvidence: 'promptfoo.dev installation docs and README: npm install -g promptfoo, npx promptfoo@latest or brew install promptfoo; checked 2026-12-25',
  hqCountry: 'US', // privacy notice: "We are headquartered in the United States"; terms: Promptfoo Inc., registered office in San Francisco
  hqCountrySource: 'https://www.promptfoo.dev/privacy/',
  tagline: {
    en: "MIT-licensed CLI for prompt tests and red teaming; works with Ollama, but attack generation is remote by default",
    de: "CLI unter MIT-Lizenz für Prompt-Tests und Red Teaming; läuft mit Ollama, Angriffe werden standardmäßig extern erzeugt",
    fr: "CLI sous licence MIT pour tester des prompts et le red teaming ; compatible Ollama, attaques générées à distance par défaut",
    es: "CLI con licencia MIT para probar prompts y red teaming; funciona con Ollama, pero los ataques se generan en remoto por defecto",
    pt: "CLI sob licença MIT para testar prompts e red teaming; funciona com Ollama, mas os ataques são gerados remotamente por padrão",
    ja: "プロンプトテストとレッドチーム用のMITライセンスCLI。Ollama対応だが攻撃文は既定で外部生成",
    zh: "用于提示词测试和红队测试的 MIT 许可命令行工具；支持 Ollama，但攻击语句默认远程生成",
    ar: "أداة سطر أوامر بترخيص MIT لاختبار الأوامر والهجمات؛ تعمل مع Ollama لكن توليد الهجمات بعيد افتراضيًا",
    ko: "프롬프트 테스트와 레드팀용 MIT 라이선스 CLI. Ollama를 지원하지만 공격 생성은 기본이 원격",
  },
  reviewSlug: 'promptfoo-review',
  pqReview: { date: '2026-12-25', version: '0.128.0', versionSourceUrl: 'https://github.com/promptfoo/promptfoo/releases/tag/0.128.0' },
  // Comparison attributes from promptfoo.dev docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, openTelemetry: true },
  verdict: 'Best for developers who keep prompt tests next to their code; for sensitive data use local models and switch off remote red-team generation, telemetry and sharing.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/promptfoo/promptfoo/releases/tag/0.128.0',
}
