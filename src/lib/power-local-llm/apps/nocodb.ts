// Local AI App Directory — NocoDB (layer: self-hostable no-code database; AI angle = NocoAI assistant, AI fields/buttons and workflow steps through an OpenAI-compatible model connection)
// Added 2026-12-23 from the owner's request (wave 4, misc group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: nocodb-review.
// Facts read 2026-12-23 from nocodb.com (home, platform AI page, OpenAI-compatible integration page, pricing, privacy policy, terms of service, docs: noco-ai, self-hosting, environment variables,
// incident report of 2026-12-16), the GitHub repo and API (nocodb/nocodb: Sustainable Use License, release 2026.12.0 published 2026-12-18, last push 2026-12-22, README) and the App Store listing id6845404260.
// Honest AI angle: a database tool first. AI features call a model the user connects; vendor says any OpenAI-API-compatible endpoint incl. self-hosted models works; Ollama/vLLM/LM Studio are not named;
//   docs: self-hosted deployments (Business plan and above) must configure their own AI integration. locality 'hybrid', engine 'external' (no model bundled).
// Telemetry: env docs say NC_DISABLE_TELE turns it off (on by default); NC_DISABLE_MANAGED_GATEWAY turns off NocoDB-hosted services. Stated in the review as the vendor's docs.
// HQ: US. Terms of service: governed by Delaware law, solely domiciled in Delaware; privacy policy operator NocoDB Inc with a Wilmington, Delaware mailing address.
// Last upstream update: 2026-12-22 (last push; release 2026.12.0 on 2026-12-18) -> NOT stale.
// Platforms: Docker (Linux/macOS/Windows hosts); prebuilt binaries no longer published; iOS app (NocoDB Cloud or self-hosted server); Android was listed as coming soon. 2027-01-01: docs and README list the Android app (8.0+).
// compare (workflow-builders segment): localLlm (vendor statement: OpenAI-compatible endpoints incl. self-hosted), dockerDeploy (docs), mcp (README built-in MCP server). visualBuilder/ollama omitted: not confirmed.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nocodb',
  name: 'NocoDB',
  categories: ['workflow-node-builders', 'chat-with-data'],
  interfaces: ['web', 'mobile'], // browser UI served by your own server; iOS and Android apps connect to Cloud or a self-hosted server
  locality: 'hybrid', // self-hosted database and records; AI features call whichever model endpoint you configure (hosted or self-hosted)
  platforms: ['selfhosted', 'linux', 'mac', 'win', 'web', 'ios', 'android'], // Docker on any host OS; web UI; iOS app
  worksWith: ['Docker', 'PostgreSQL', 'MySQL', 'SQLite', 'OpenAI API', 'Claude', 'Gemini', 'MCP'],
  engine: 'external', // no model bundled; models are connected by base URL + API key
  license: 'Sustainable Use License (fair-code)', // LICENSE.md in the repo; GitHub API reports NOASSERTION
  price: 'freemium', // Community edition free to self-host; paid self-hosted and cloud plans (pricing page)
  hardware: { ramGb: 2, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/self-hosting: minimum 2 vCPU, 2 GB RAM, 10 GB disk (without a model)
  stars: 65809, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'nocodb.com',
  storeLinks: { web: 'https://nocodb.com', github: 'https://github.com/nocodb/nocodb', appStore: 'https://apps.apple.com/app/id6845404260', googlePlay: 'https://play.google.com/store/apps/details?id=com.nocodb.app' },
  installEffort: 'one-command',
  installEvidence: 'README and docs/self-hosting: one `docker run -d --name noco -v "$(pwd)"/nocodb:/usr/app/data/ -p 8080:8080 nocodb/nocodb:latest` command starts it with SQLite; a one-line installer script sets up PostgreSQL + Redis; prebuilt binaries are no longer published. checked 2026-12-23',
  hqCountry: 'US',
  hqCountrySource: 'https://nocodb.com/terms-of-service',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/nocodb/nocodb',
  pqReview: { date: '2026-12-23', version: '2026.12.0', versionSourceUrl: 'https://github.com/nocodb/nocodb/releases/tag/2026.12.0' },
  compare: { localLlm: true, dockerDeploy: true, mcp: true, databases: true },
  tagline: {"en":"Self-hostable no-code database with an AI assistant, AI fields and workflow steps that call an OpenAI-compatible model you connect, run with Docker","de":"Selbst hostbare No-Code-Datenbank mit KI-Assistent, KI-Feldern und Workflow-Schritten, die ein von Ihnen angebundenes OpenAI-kompatibles Modell aufrufen, per Docker","fr":"Base de données sans code auto-hébergeable avec assistant d’IA, champs d’IA et étapes de workflow qui appellent un modèle compatible OpenAI que vous connectez, via Docker","ja":"セルフホストできるノーコードデータベース。AIアシスタント、AIフィールド、ワークフローのステップが、自分で接続したOpenAI互換モデルを呼び出す。Dockerで実行","zh":"可自托管的无代码数据库，AI 助手、AI 字段和工作流步骤会调用你接入的兼容 OpenAI 的模型，用 Docker 运行","es":"Base de datos sin código autoalojable con asistente de IA, campos de IA y pasos de flujo de trabajo que llaman a un modelo compatible con OpenAI que tú conectas, con Docker","pt":"Banco de dados no-code auto-hospedável com assistente de IA, campos de IA e etapas de fluxo de trabalho que chamam um modelo compatível com OpenAI que você conecta, com Docker","ar":"قاعدة بيانات بلا كود قابلة للاستضافة الذاتية مع مساعد ذكاء اصطناعي وحقول ذكاء اصطناعي وخطوات سير عمل تستدعي نموذجًا متوافقًا مع OpenAI تربطه بنفسك، بتشغيل Docker","ko":"AI 어시스턴트, AI 필드, 직접 연결한 OpenAI 호환 모델을 호출하는 워크플로 단계를 갖춘 자체 호스팅 노코드 데이터베이스. Docker로 실행"},
  reviewSlug: 'nocodb-review',
  lastVerifiedDate: '2026-12-23',
}
