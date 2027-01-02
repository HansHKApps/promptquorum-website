// Local AI App Directory — OpenSRE (layer: open-source CI/CD and incident agent, command line)
// Added 2027-01-02 (owner's intake list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from opensre.com, the Tracer-Cloud/opensre README and docs (quickstart, install, llm-providers,
// interactive-shell-privacy) and release v0.1.2027.1.2. No public price list found (/pricing returns 404).
// Note: the interactive shell needs an OpenSRE account with GitHub connected; prompt/response analytics is on by default.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opensre',
  name: 'OpenSRE',
  categories: ['autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // hosted model by default after sign-in; own providers including Ollama selectable
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'GitHub'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // free code; the hosted model draws on OpenSRE credits
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 18469, // GitHub API 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'opensre.com',
  storeLinks: {
    web: 'https://opensre.com',
    github: 'https://github.com/Tracer-Cloud/opensre',
  },
  installEffort: 'one-command',
  installEvidence: 'README and install docs: one-line installer from install.opensre.com (macOS/Linux shell, Windows PowerShell); release v0.1.2027.1.2 has darwin, linux and windows-x64 archives; checked 2027-01-02 (not run).',
  tagline: {
    en: 'Open-source command-line agent that reads a failed CI run, traces the cause and pushes a fix for you to review',
    de: 'Quelloffener Kommandozeilen-Agent: liest einen fehlgeschlagenen CI-Lauf, sucht die Ursache und pusht einen Fix zur Prüfung',
    fr: 'Agent open source en ligne de commande : lit un run CI en échec, cherche la cause et pousse un correctif à relire',
    ja: '失敗したCIを読み、原因をたどって修正をプッシュする、レビュー前提のオープンソースCLIエージェント',
    zh: '开源命令行智能体：读取失败的 CI 运行，追查原因，并推送修复供你审阅',
    es: 'Agente de línea de comandos de código abierto: lee un CI fallido, busca la causa y sube un arreglo para que lo revises',
    pt: 'Agente de linha de comando de código aberto: lê uma falha de CI, rastreia a causa e envia uma correção para revisão',
    ar: 'وكيل مفتوح المصدر عبر سطر الأوامر: يقرأ تشغيل CI الفاشل ويتتبع السبب ويدفع إصلاحًا لتراجعه',
    ko: '실패한 CI 실행을 읽고 원인을 추적해 검토용 수정을 푸시하는 오픈소스 명령줄 에이전트',
  },
  reviewSlug: 'opensre-review',
  compare: {
    localLlm: true, // Ollama listed as a provider (docs/platform/llm-providers.mdx, read 2027-01-02)
    ollama: true,
    codeExecution: true, // per README, pushes fixes and can execute remediation actions
  },
  pqReview: { date: '2027-01-02', version: '0.1.2027.1.2', versionSourceUrl: 'https://github.com/Tracer-Cloud/opensre/releases/tag/v0.1.2027.1.2' },
  verdict: 'Fits teams on GitHub Actions who want an agent to investigate red builds; the shell needs an OpenSRE account, the project calls itself a public alpha, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'smallest-named', model: 'llama3.2', externalServers: ['Ollama'], sourceUrl: 'https://github.com/Tracer-Cloud/opensre/blob/main/docs/platform/llm-providers.mdx', readDate: '2027-01-02' },
  hqCountry: 'US',
  hqCountrySource: 'https://www.opensre.com/', // footer: The Forge Software Inc., a US Delaware corporation, New York
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-02', // release v0.1.2027.1.2
  lastUpstreamUpdateSource: 'https://github.com/Tracer-Cloud/opensre/releases/tag/v0.1.2027.1.2',
}
