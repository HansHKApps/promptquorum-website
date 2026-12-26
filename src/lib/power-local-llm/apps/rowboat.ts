// Local AI App Directory — Rowboat (layer: AI coworker with a local Markdown knowledge graph; desktop app, plus Spaces on web and iPhone).
// Added 2026-12-03 at the owner's request (not hands-on tested). Review: rowboat-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-03: github.com/rowboatlabs/rowboat (README, LICENSE, GitHub API, Releases v1.0.9 and v1.1.1), rowboatlabs.com (client-rendered:
// read the bundled JS), the Rowboat Labs privacy policy (iubenda copy linked from rowboatlabs.com/privacy-policy), App Store id6818016444 named in the README.
// Locality 'hybrid', local-first (owner's framing 2026-12-03): the desktop assistant and its knowledge graph (plain Markdown vault) are on the user's machine;
// models are local (Ollama, LM Studio, Rapid-MLX) or hosted with the user's own key; Spaces (team feature) runs on hosted servers (Harbor, open source, self-hostable).
// Releases: v1.0.9 (2026-11-11, "Latest", has .dmg/.exe/.deb/.rpm/.zip/.flatpak); v1.1.1 (2026-12-02) is a pre-release WITHOUT a Mac file -> pqReview.version is 1.0.9.
// Price: free, Apache-2.0; no pricing tiers found (the site pricing page is client-rendered and was not found in the bundle).
// HQ: the privacy policy names "Rowboat Labs Inc - 2261 Market Street STE 86036, San Francisco, CA, 94114, USA".
// Last upstream update: 2026-12-03 (last commit on main) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rowboat',
  name: 'Rowboat',
  categories: ['personal-assistants', 'agent-memory', 'writing-email'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'web'],
  worksWith: ['Ollama', 'LM Studio', 'Rapid-MLX', 'OpenAI-compatible APIs', 'Claude Code', 'Codex', 'MCP clients', 'Gmail'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 18343, // GitHub API 2026-12-03
  addedDate: '2026-12-03',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'rowboatlabs.com',
  storeLinks: {
    web: 'https://www.rowboatlabs.com',
    github: 'https://github.com/rowboatlabs/rowboat',
    appStore: 'https://apps.apple.com/us/app/rowboat-spaces/id6818016444',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'], // the iPhone app and the web app are Spaces clients only
  installEvidence: 'GitHub Releases checked 2026-12-03: v1.0.9 (2026-11-11, latest stable) attaches Rowboat-darwin-arm64/x64 .dmg, Rowboat-win32-x64 setup.exe, .deb, .rpm, .zip and .flatpak; the newer v1.1.1 pre-release (2026-12-02) lists no macOS file. No Homebrew or npm command in the README.',
  tagline: {
    en: 'Open-source AI coworker for email, meetings and projects that keeps a knowledge graph as plain Markdown on your computer; use a local model or a hosted one.',
    de: 'Quelloffener KI-Kollege für E-Mails, Meetings und Projekte, der einen Wissensgraphen als einfaches Markdown auf Ihrem Computer führt; mit lokalem oder gehostetem Modell nutzbar.',
    fr: 'Collègue IA open source pour e-mails, réunions et projets, qui tient un graphe de connaissances en Markdown simple sur votre ordinateur ; modèle local ou hébergé au choix.',
    ja: 'メール・会議・プロジェクトを支援し、ナレッジグラフをプレーンなMarkdownとして自分のコンピュータに保存するオープンソースのAI同僚。ローカルまたはホスト型モデルを選べます。',
    zh: '协助处理邮件、会议和项目的开源 AI 同事，把知识图谱以纯 Markdown 保存在你的电脑上；可用本地或托管模型。',
    es: 'Compañero de IA de código abierto para correos, reuniones y proyectos que guarda un grafo de conocimiento como Markdown sencillo en tu ordenador; con modelo local o alojado.',
    pt: 'Colega de IA de código aberto para e-mails, reuniões e projetos que guarda um grafo de conhecimento como Markdown simples no seu computador; com modelo local ou hospedado.',
    ar: 'زميل ذكاء اصطناعي مفتوح المصدر للبريد والاجتماعات والمشاريع يحفظ رسمًا معرفيًا بصيغة Markdown بسيطة على حاسوبك؛ بنموذج محلي أو مستضاف.',
    ko: '이메일·회의·프로젝트를 돕고 지식 그래프를 순수 Markdown으로 내 컴퓨터에 보관하는 오픈소스 AI 동료입니다. 로컬 또는 호스팅 모델을 쓸 수 있습니다.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.iubenda.com/privacy-policy/45855939', // Rowboat Labs Inc, San Francisco, CA, USA (policy linked from rowboatlabs.com/privacy-policy)
  mcpSupport: true,
  reviewSlug: 'rowboat-review',
  pqReview: {
    date: '2026-12-03',
    version: '1.0.9',
    versionSourceUrl: 'https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9',
  },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true },
  lastVerifiedDate: '2026-12-03',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://github.com/rowboatlabs/rowboat',
}
