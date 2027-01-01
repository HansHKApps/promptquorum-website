// Local AI App Directory — Promptfoo (layer: LLM evaluation and red-teaming CLI)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against promptfoo.dev (installation, red-team configuration, telemetry, sharing, self-hosting, Ollama docs,
// privacy notice, acquisition post, about page) and the promptfoo/promptfoo repository (README, SECURITY.md, release 0.128.0).
// Re-read 2027-01-01: red-team configuration, installation, Ollama, telemetry, self-hosting docs.
// Last upstream update: release 0.128.0 published 2026-12-13 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'promptfoo',
  name: 'Promptfoo',
  categories: ['evaluation-benchmarking', 'prompt-tooling-evals'],
  interfaces: ['cli', 'library', 'web'],
  locality: 'hybrid', // evals can target local models; red-team generation can use a Promptfoo-hosted service and telemetry is on by default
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
    en: "MIT-licensed CLI for prompt tests and red teaming; compares Ollama and hosted models side by side",
    de: "CLI unter MIT-Lizenz für Prompt-Tests und Red Teaming; vergleicht Ollama- und gehostete Modelle",
    fr: "CLI sous licence MIT pour tester des prompts et le red teaming ; compare Ollama et modèles hébergés",
    es: "CLI con licencia MIT para probar prompts y red teaming; compara Ollama y modelos alojados",
    pt: "CLI sob licença MIT para testar prompts e red teaming; compara Ollama e modelos hospedados",
    ja: "プロンプトテストとレッドチーム用のMITライセンスCLI。Ollamaとクラウドのモデルを並べて比較",
    zh: "用于提示词测试和红队测试的 MIT 许可命令行工具；并排比较 Ollama 与云端模型",
    ar: "أداة سطر أوامر بترخيص MIT لاختبار الأوامر والهجمات؛ تقارن Ollama والنماذج السحابية",
    ko: "프롬프트 테스트와 레드팀용 MIT 라이선스 CLI. Ollama와 클라우드 모델을 나란히 비교",
  },
  reviewSlug: 'promptfoo-review',
  pqReview: { date: '2027-01-01', version: '0.128.0', versionSourceUrl: 'https://github.com/promptfoo/promptfoo/releases/tag/0.128.0' },
  // Comparison attributes from promptfoo.dev docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, openTelemetry: true },
  verdict: 'Best for developers who keep prompt tests next to their code; for sensitive data use local models and switch off remote red-team generation, telemetry and sharing.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/promptfoo/promptfoo/releases/tag/0.128.0',
}
