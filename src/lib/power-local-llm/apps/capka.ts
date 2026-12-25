// Local AI App Directory — Capka (LyoSU/capka), self-hosted AI agent platform. Added 2026-12-25; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against: capka.app (+ llms.txt, docs/models), GitHub README, SECURITY.md, docker-compose.yml,
// src/lib/providers/registry.ts, release v0.47.1 (2026-11-10) and the commit list (last commit 2026-12-11). Not tested.
// No privacy policy or imprint found on capka.app (privacy/ is a 404). HQ: the maintainer's own GitHub profile states "Ukraine".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'capka',
  name: 'Capka',
  categories: ['autonomous-agents', 'general-chat-clients'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted server; models are cloud providers, OpenAI-compatible endpoints or local Ollama
  platforms: ['linux', 'web', 'selfhosted'], // README: Linux with Docker (x86_64/arm64), used in the browser and via Telegram
  worksWith: ['Ollama', 'OpenRouter', 'Anthropic', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'AGPL-3.0', // LICENSE; ee/ is reserved for a commercial edition and is empty
  price: 'free',
  hardware: { ramGb: 2, vramGb: null, cpuOnly: null }, // README minimum for the server; local model hardware is extra
  stars: 55, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs', 'chat', 'code'],
  url: 'capka.app',
  storeLinks: {
    web: 'https://capka.app',
    github: 'https://github.com/LyoSU/capka',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README "Deploy": `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh` installs Docker if needed and brings the stack up; releases carry no downloadable assets; checked 2026-12-25 (not run)',
  hqCountry: 'UA',
  hqCountrySource: 'https://github.com/LyoSU', // maintainer's own profile location
  tagline: {
    en: 'Self-hosted AI agent that works on your files in a Linux sandbox on your own server and hands back finished documents',
    de: 'Selbst gehosteter KI-Agent, der Ihre Dateien in einer Linux-Sandbox auf dem eigenen Server bearbeitet und fertige Dokumente liefert',
    fr: 'Agent IA auto-hébergé qui travaille sur vos fichiers dans une sandbox Linux sur votre serveur et rend des documents finis',
    ja: '自分のサーバー上のLinuxサンドボックスでファイルを処理し、完成した文書を返すセルフホスト型AIエージェント',
    zh: '自托管 AI 智能体，在你服务器的 Linux 沙箱中处理文件并交付成品文档',
    es: 'Agente de IA autoalojado que trabaja con tus archivos en un sandbox Linux en tu servidor y devuelve documentos terminados',
    pt: 'Agente de IA auto-hospedado que trabalha nos seus arquivos num sandbox Linux no seu servidor e devolve documentos prontos',
    ar: 'وكيل ذكاء اصطناعي ذاتي الاستضافة يعمل على ملفاتك في بيئة Linux معزولة على خادمك ويعيد مستندات منجزة',
    ko: '내 서버의 Linux 샌드박스에서 파일을 처리해 완성된 문서를 돌려주는 자체 호스팅 AI 에이전트',
  },
  reviewSlug: 'capka-review',
  pqReview: { date: '2026-12-25', version: '0.47.1', versionSourceUrl: 'https://github.com/LyoSU/capka/releases/tag/v0.47.1' },
  // Only explicitly stated attributes; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, sandbox: true, dockerDeploy: true, multiUser: true, customEndpoint: true, fileChat: true, mcp: true },
  verdict: 'Best for small teams or solo operators who want an agent that turns uploaded files into finished documents on their own Linux server; limited by a single maintainer, a server to run and a code sandbox that has no internet until an admin enables it. PromptQuorum did not test it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-11', // newer of release v0.47.1 (2026-11-10) and last substantive commit on master (GitHub API, read 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/LyoSU/capka',
}
