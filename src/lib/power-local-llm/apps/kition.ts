// Local AI App Directory — Kition (layer: desktop app of 16 editors that you and an AI agent use on the same files)
// Added 2026-11-18, refreshed 2026-12-23. Independent PromptQuorum entry; no maker outreach, no founder-review badge.
// NOT hands-on tested. Every statement comes from pages read 2026-12-23:
// - github.com/KitionAI/kition (README, API, Releases): Apache-2.0; latest release v0.2.9 (2026-12-21) with
//   Kition-macos-arm64.dmg, Kition-macos-x64.dmg, Kition-windows-x64-setup.exe and a Linux x64 AppImage; last push 2026-12-23;
//   README calls the version beta and Linux builds experimental; 16 kits; "Kition is made by one developer".
// - kition.ai/download, kition.ai/docs/install-kition (vendor-dated 2026-12-22), kition.ai/docs/configure-provider,
//   kition.ai/pricing, kition.ai/privacy (2026-10-31), kition.ai/terms (2026-12-02), kition.ai/security,
//   developer.kition.ai, one.kition.ai.
// - No page names a company, address or country, so hqCountry/hqCountrySource stay unset.
// - Open item: the privacy policy says Desktop sends no usage analytics; the 0.2.5 changelog mentions a usage-statistics
//   switch under Privacy. Not reconciled; the review says so.
// - locality 'hybrid': files stay in a local folder (README); remote AI providers receive prompts and may receive content.
// - engine 'external': no bundled inference engine; an agent or provider is connected.
// - price 'freemium': desktop app has no paid feature tiers (kition.ai/pricing); hosted AI is billed in credits.
// Last upstream update: 2026-12-23 (GitHub API pushed_at; latest release 2026-12-21) -> NOT stale (3-month rule), read 2026-12-23.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kition',
  name: 'Kition',
  categories: ['mcp-servers-skills', 'sdks-libraries', 'creative-app-plugins'],
  interfaces: ['desktop', 'library'],
  locality: 'hybrid', // files stay local by default (kition.ai/privacy); AI compute depends on a connected local or cloud provider/agent
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['MCP', 'Claude Code', 'Codex', 'Cursor', 'OpenAI', 'DeepSeek'], // README (`kition agent add claude|codex|cursor`) and kition.ai/docs/configure-provider, read 2026-12-23
  engine: 'external', // workspace/SDK driven by an already-running AI agent; no bundled inference engine
  license: 'Apache-2.0', // GitHub repo LICENSE file; restated on developer.kition.ai for the SDK and Note kit
  price: 'freemium', // desktop app: no paid feature tiers per kition.ai/pricing; hosted AI billed in credits; Kition One free up to 10 concurrent connections per one.kition.ai
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // hardware floor depends on whichever AI provider/agent is connected, not a fixed Kition requirement
  stars: 933, // github.com/KitionAI/kition, read 2026-12-23
  addedDate: '2026-11-18',
  status: 'listed',
  uses: ['agent', 'docs', 'image'],
  url: 'kition.ai',
  storeLinks: {
    web: 'https://kition.ai',
    github: 'https://github.com/KitionAI/kition',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-23 GitHub release v0.2.9 (published 2026-12-21) listed Kition-0.2.9-macos-arm64.dmg, Kition-0.2.9-macos-x64.dmg, Kition-0.2.9-windows-x64-setup.exe and Kition-0.2.9-linux-x64.AppImage with signature files; kition.ai/download offered the same installers and calls the app a beta with experimental Linux support. PromptQuorum did not run the installers or check code signing.',
  mcpSupport: true,
  tagline: {
    en: 'Open-source (Apache-2.0) desktop app with 16 editors for documents, spreadsheets, slides, PDFs, images and video that you and an AI agent use on the same files',
    de: 'Quelloffene (Apache-2.0) Desktop-App mit 16 Editoren für Dokumente, Tabellen, Folien, PDFs, Bilder und Video, die Sie und ein KI-Agent an denselben Dateien nutzen',
    fr: 'Application de bureau open source (Apache-2.0) avec 16 éditeurs pour documents, tableurs, diapositives, PDF, images et vidéo, que vous et un agent IA utilisez sur les mêmes fichiers',
    ja: 'オープンソース（Apache-2.0）のデスクトップアプリ。文書・表計算・スライド・PDF・画像・動画向けの16のエディターを、あなたとAIエージェントが同じファイルで使います',
    zh: '开源（Apache-2.0）桌面应用，内置 16 个编辑器，涵盖文档、电子表格、幻灯片、PDF、图片和视频，您和 AI 智能体处理相同的文件',
    es: 'Aplicación de escritorio de código abierto (Apache-2.0) con 16 editores para documentos, hojas de cálculo, presentaciones, PDF, imágenes y vídeo que tú y un agente de IA usáis sobre los mismos archivos',
    pt: 'Aplicativo de desktop de código aberto (Apache-2.0) com 16 editores para documentos, planilhas, apresentações, PDFs, imagens e vídeo que você e um agente de IA usam nos mesmos arquivos',
    ar: 'تطبيق سطح مكتب مفتوح المصدر (Apache-2.0) يضم 16 محررًا للمستندات والجداول والعروض وملفات PDF والصور والفيديو، تعمل بها أنت ووكيل ذكاء اصطناعي على الملفات نفسها',
    ko: '문서, 스프레드시트, 슬라이드, PDF, 이미지, 영상용 편집기 16개를 갖춘 오픈소스(Apache-2.0) 데스크톱 앱으로, 사용자와 AI 에이전트가 같은 파일을 다룹니다',
  },
  reviewSlug: 'kition-review',
  // Comparison attributes: 'agents-automation' has no defined comparison segment yet (compare-schema.ts COMPARE_SEGMENTS), so left empty rather than guessed.
  compare: {  },
  pqReview: {
    date: '2026-12-23',
    version: '0.2.9',
    versionSourceUrl: 'https://github.com/KitionAI/kition/releases/tag/v0.2.9',
  },
  verdict: 'According to its README and kition.ai (read 2026-12-23), a free Apache-2.0 desktop app with 16 editors that you and an AI agent use on the same files; version 0.2.9 is a beta with macOS, Windows and Linux (experimental) installers. Not hands-on tested; no page names a company or country, keys are stored as plaintext files per the vendor security page, and the privacy policy and a changelog entry on usage statistics could not be reconciled.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // github.com/KitionAI/kition API pushed_at 2026-12-23T13:27Z; latest release v0.2.9 on 2026-12-21; read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/KitionAI/kition',
}
