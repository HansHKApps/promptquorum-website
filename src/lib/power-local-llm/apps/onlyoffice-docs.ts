// Local AI App Directory — ONLYOFFICE Docs (layer: self-hosted office editor server for documents, spreadsheets, presentations and PDFs; listed only through its AI plugin connection to Ollama / LM Studio / LocalAI).
// Added 2026-12-23 on an owner request. Docs is an office editor server, NOT an AI product: it qualifies for the directory only through the AI plugin that the help center documents for local providers. Not hands-on tested.
// Facts read 2026-12-23 from the ONLYOFFICE/DocumentServer README, the ONLYOFFICE help center (Docker install, AI local deployment guides for Ollama / LM Studio / LocalAI, AI licensing and pricing), onlyoffice.com (AI assistants page, about page, privacy policy) and the GitHub API
// (AGPL-3.0; 7,229 stars; latest release v10.0.0 published 2026-10-12; last push 2026-11-13).
// Editions (README): Community (AGPL-3.0, free, "up to 20" users recommended, forum/GitHub support, no SLA), Enterprise and Developer (commercial). The README edition table lists "AI tools in the editors", "Central AI settings" and "Local and offline AI models" for Enterprise/Developer only, while its "What's new in 10.0" says "Connect any model, including local ones. In the open-source version, AI tools are installed separately." PromptQuorum could not reconcile the two and says so in the review and the verdict.
// Install: README Docker one-liner `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` (JWT on by default in 10.0); help center lists dual-core 2 GHz CPU, 4 GB RAM, 40 GB disk, 4 GB swap for Docker. DEB/RPM and Windows guides exist; PromptQuorum did not run any installer.
// Privacy: the ONLYOFFICE AI page says you can deploy "entirely inside your own infrastructure — no data has to leave your network" (attributed in the review, not verified). The privacy policy (Ascensio System SIA) covers the website and related services, not what a self-hosted Docs server does with documents.
// HQ: the about page says ONLYOFFICE is built by Ascensio System SIA, "a company registered in Riga, Latvia" (holding company registered in Singapore) -> hqCountry LV.
// Category compare: no COMPARE_SEGMENTS segment fits an office editor server, so no `compare` block. The Desktop Editors (separate repo, free) are a different product and are not this tile.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'onlyoffice-docs',
  name: 'ONLYOFFICE Docs',
  categories: ['writing-email', 'presentation-generation'],
  interfaces: ['web'],
  locality: 'hybrid', // the editor server runs on your own machine; AI calls go to the provider you configure in the plugin (local Ollama / LM Studio / LocalAI or a cloud provider)
  platforms: ['linux', 'win', 'selfhosted'], // Docker, DEB/RPM and Windows installs per the help center
  worksWith: ['Ollama', 'LM Studio', 'LocalAI', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
  engine: 'external', // no bundled model: AI plugin connects to a provider you choose
  license: 'AGPL-3.0 (Community); commercial (Enterprise, Developer)',
  price: 'freemium', // Community free; Enterprise and Developer commercial (prices not read)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // help center: Docker version 4 GB RAM; local AI models need their own hardware
  stars: 7229, // github.com/ONLYOFFICE/DocumentServer, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['docs'],
  url: 'onlyoffice.com',
  hqCountry: 'LV',
  hqCountrySource: 'https://www.onlyoffice.com/about',
  storeLinks: {
    web: 'https://www.onlyoffice.com/docs',
    github: 'https://github.com/ONLYOFFICE/DocumentServer',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README (read 2026-12-23): Community runs with `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` (JWT on by default in 10.0; set your own JWT_SECRET and use the same value in your integration). The editors then still need to be connected to a platform (ONLYOFFICE Workspace or one of the 50+ connectors), and the AI plugin and a model provider are set up separately, so it is not a self-contained single command. The help center also documents DEB/RPM and Windows installs. PromptQuorum did not run any installer.',
  tagline: {
    en: 'Self-hosted office editor server for documents, spreadsheets, presentations and PDFs; its AI plugin can connect the editors to local models through Ollama, LM Studio or LocalAI',
    de: 'Selbst gehosteter Office-Editor-Server für Dokumente, Tabellen, Präsentationen und PDFs; das KI-Plugin kann die Editoren über Ollama, LM Studio oder LocalAI mit lokalen Modellen verbinden',
    fr: 'Serveur d\'éditeurs bureautiques auto-hébergé pour documents, feuilles de calcul, présentations et PDF ; son module d\'IA peut relier les éditeurs à des modèles locaux via Ollama, LM Studio ou LocalAI',
    ja: '文書・表計算・プレゼン・PDF用のセルフホスト型オフィスエディタサーバー。AIプラグインでOllama、LM Studio、LocalAI経由のローカルモデルにエディタを接続できます',
    zh: '用于文档、表格、演示文稿和 PDF 的自托管办公编辑器服务器；其 AI 插件可通过 Ollama、LM Studio 或 LocalAI 把编辑器连接到本地模型',
    es: 'Servidor de editores de oficina autoalojado para documentos, hojas de cálculo, presentaciones y PDF; su complemento de IA puede conectar los editores con modelos locales mediante Ollama, LM Studio o LocalAI',
    pt: 'Servidor de editores de escritório auto-hospedado para documentos, planilhas, apresentações e PDFs; seu plugin de IA pode conectar os editores a modelos locais via Ollama, LM Studio ou LocalAI',
    ar: 'خادم محررات مكتبية مستضاف ذاتياً للمستندات وجداول البيانات والعروض التقديمية وملفات PDF؛ وتستطيع إضافة الذكاء الاصطناعي فيه ربط المحررات بنماذج محلية عبر Ollama أو LM Studio أو LocalAI',
    ko: '문서, 스프레드시트, 프레젠테이션, PDF용 셀프 호스팅 오피스 편집기 서버. AI 플러그인으로 Ollama, LM Studio, LocalAI를 통해 편집기를 로컬 모델에 연결할 수 있습니다',
  },
  reviewSlug: 'onlyoffice-docs-review',
  pqReview: {
    date: '2026-12-23',
    version: 'v10.0.0',
    versionSourceUrl: 'https://github.com/ONLYOFFICE/DocumentServer/releases/tag/v10.0.0',
  },
  verdict: 'Best for admins and small teams who already want to host their own office editors and would like to try pointing the editors\' AI tools at Ollama, LM Studio or LocalAI; Docs is an office server, not an AI product, the sources disagree on which edition includes the AI tools (README edition table vs its What\'s new text), Community has no guaranteed support, and PromptQuorum did not test it hands-on.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { documentEditor: true, summarize: true, ollama: true, customEndpoint: true, mcp: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-11-13', // GitHub API: DocumentServer last push 2026-11-13; latest release v10.0.0 on 2026-10-12 (40 days, not stale)
  lastUpstreamUpdateSource: 'https://github.com/ONLYOFFICE/DocumentServer',
}
