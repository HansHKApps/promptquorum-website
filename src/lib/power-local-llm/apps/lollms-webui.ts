// Local AI App Directory — LoLLMs, successor of Lollms WebUI (layer: self-hosted multi-user web chat server), by ParisNeo.
// Added 2026-12-25 from the owner's request (not hands-on tested). Review: lollms-webui-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: lollms.com + /download, github.com/ParisNeo/lollms (README, LICENSE, releases, commits, advisories, issues, config, scripts, help pages),
// github.com/ParisNeo/lollms-webui (README, releases, commits, advisories), lollms_client OpenAI binding description.
// Current product: the Lollms WebUI README says "A new lollms project can be found at github.com/ParisNeo/lollms" and that the WebUI "will eventually be
// completely replaced"; lollms.com links to that repo. The old WebUI alone would fail the freshness gate (latest feature commit 2026-09-04; a 2026-09-29
// commit only edits an author header; last release v14, 2024-11-11), so the tile follows the successor. Slug kept as lollms-webui (name people search).
// HQ: no flag. lollms.com shows no privacy policy, impressum or company address (author "ParisNeo" only).
// Last upstream update: 2026-12-31 (commit on main, commits feed read 2027-01-01; latest release v2.3.1 on 2026-11-23) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lollms-webui',
  name: 'LoLLMs (Lollms WebUI)',
  categories: ['general-chat-clients'],
  interfaces: ['web'],
  exposesApi: true, // in-repo help "API keys": own API plus OpenAI- and Ollama-compatible endpoints, enabled by an administrator
  locality: 'hybrid', // local engines (llama.cpp, Ollama, vLLM, LM Studio) or cloud bindings
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'vLLM', 'LM Studio', 'OpenAI API', 'MCP'],
  engine: 'external', // no model or engine installed by default; bindings are configured by the admin
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published; depends on the connected model
  stars: 110, // github.com/ParisNeo/lollms, GitHub API 2026-12-25 (the old lollms-webui repo had 4790)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'serve'],
  url: 'lollms.com',
  storeLinks: { web: 'https://lollms.com', github: 'https://github.com/ParisNeo/lollms' },
  installEffort: 'one-command',
  installEvidence: 'lollms.com/download (read 2026-12-25): download the release bundle, unzip, run run.bat (Windows) or ./run.sh (Linux/macOS); README documents git clone + the same script. The script fetches uv, Python 3.11 and dependencies. Release v2.3.1 carries no assets (source archives only). Not installed by PromptQuorum.',
  mcpSupport: true,
  compare: { multiUser: true, ollama: true, customEndpoint: true, fileChat: true, mcp: true }, // README + help pages + OpenAI binding description, 2026-12-25; dockerDeploy not set (no Dockerfile found)
  verdict: 'Best for self-hosters who want one configurable multi-user chat server and will change the default network and key settings; limited by script-based setup, open security reports and no published hardware figures. The older Lollms WebUI has advisories with no listed patched version.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/ParisNeo/lollms/commits/main',
  pqReview: { date: '2026-12-25', version: '2.3.1', versionSourceUrl: 'https://github.com/ParisNeo/lollms/releases/tag/v2.3.1' },
  tagline: {
    en: 'Successor of Lollms WebUI: a self-hosted multi-user chat server with documents and tools that connects to local engines or cloud APIs',
    de: 'Nachfolger von Lollms WebUI: selbst gehosteter Chat-Server für mehrere Nutzer mit Dokumenten und Werkzeugen, für lokale Engines oder Cloud-APIs',
    fr: 'Successeur de Lollms WebUI : serveur de discussion multi-utilisateur auto-hébergé, avec documents et outils, pour moteurs locaux ou API cloud',
    ja: 'Lollms WebUIの後継。文書とツールを備えた複数ユーザー向けの自前チャットサーバーで、ローカルエンジンやクラウドAPIに接続',
    zh: 'Lollms WebUI 的后继项目：自托管的多用户聊天服务器，支持文档和工具，可连接本地引擎或云 API',
    es: 'Sucesor de Lollms WebUI: servidor de chat multiusuario autoalojado, con documentos y herramientas, para motores locales o APIs en la nube',
    pt: 'Sucessor do Lollms WebUI: servidor de chat multiusuário auto-hospedado, com documentos e ferramentas, para motores locais ou APIs na nuvem',
    ar: 'خلف Lollms WebUI: خادم محادثة متعدد المستخدمين ذاتي الاستضافة مع المستندات والأدوات، يتصل بمحركات محلية أو واجهات سحابية',
    ko: 'Lollms WebUI의 후속작. 문서와 도구를 갖춘 직접 호스팅형 다중 사용자 채팅 서버로 로컬 엔진이나 클라우드 API에 연결',
  },
  reviewSlug: 'lollms-webui-review',
}
