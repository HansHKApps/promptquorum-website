// Local AI App Directory — DEEIX Chat (layer: open-source multi-user AI workspace / model gateway, self-hosted with Docker or as a desktop app with a bundled local server).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 3). No maker outreach; no founder-review badge; not hands-on tested. Review: deeix-chat-review.
// Several projects share the name; this is DEEIX-AI/DEEIX-Chat (website deeix.com), the self-hostable AI chat workspace.
// Facts read 2026-12-23 from the DEEIX-AI/DEEIX-Chat README, docs/platform-matrix.md, apps/desktop/README.md, backend config and geoip code (shallow clone, nothing executed), the GitHub API
// (Apache-2.0, v0.4.6 published 2026-10-22 with dmg/exe/msi/deb/AppImage assets, last push to dev 2026-11-17), deeix.com, deeix.com/download and the docs pages quickstart, desktop-app and admin-upstreams.
// locality 'hybrid': the platform and its data (SQLite or PostgreSQL, local files) run on the user's own machine or server, but models come from upstream providers the admin connects (OpenAI, Anthropic, Google, xAI,
//   OpenRouter or OpenAI-compatible endpoints). The docs do not describe local model runners; repo tests use a private-network Ollama endpoint as an admin-saved example, so a self-hosted OpenAI-compatible server is plausible but untested by us.
// HQ: not clear. deeix.com shows "© 2026 DEEIX" / "DEEIX AI" and support@deeix.com, no address, no privacy policy, no terms (deeix.com/privacy and /terms return 404; the repo has no privacy file). No flag.
// Last upstream update: 2026-11-17 (last push to the default branch dev; latest release v0.4.6 on 2026-10-22) -> 36 days, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deeix-chat',
  name: 'DEEIX Chat',
  categories: ['general-chat-clients', 'routers-gateways'],
  interfaces: ['desktop', 'web'], // desktop app (Tauri) with a bundled local server, or a browser UI served by your own DEEIX server
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web'], // v0.4.6 assets: macOS arm64/x64 dmg, Windows exe/msi/portable zip, Linux deb/AppImage; Docker Compose profiles in deploy/
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'SQLite', 'S3', 'MCP', 'OpenAI-compatible APIs', 'OIDC'],
  engine: 'external', // models come from the upstream providers an admin connects; DEEIX has no built-in inference engine
  license: 'Apache-2.0', // LICENSE + GitHub API
  price: 'free', // deeix.com/download: "free, open-source multi-user AI workspace"; billing features are for operators who charge their own users
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no hardware requirement stated; the docs name a lightweight SQLite profile for single-node use
  stars: 1673, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['chat', 'docs', 'image'],
  url: 'deeix.com',
  storeLinks: { web: 'https://deeix.com', github: 'https://github.com/DEEIX-AI/DEEIX-Chat' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.4.6 (read 2026-12-23) lists DEEIX-Chat-0.4.6-macos-arm64.dmg, macos-x64.dmg, windows-x64-setup.exe, windows-x64.msi, windows-x64-portable.zip, linux-x64.AppImage and linux-x64.deb; deeix.com/download offers the Apple silicon and Intel DMGs and says "install the desktop client for macOS, Windows or Linux — or self-host the server"; the Docker route (SQLite profile, docker compose) is a second, terminal-based path',
  mcpSupport: true,
  tagline: {
    en: 'Open-source multi-user AI workspace for desktop or Docker that routes chat, files and MCP tools across the model providers you connect',
    de: 'Quelloffener Multi-User-KI-Arbeitsbereich für Desktop oder Docker, der Chat, Dateien und MCP-Tools über die von Ihnen angebundenen Modellanbieter leitet',
    fr: 'Espace de travail IA open source multi-utilisateur, sur ordinateur ou avec Docker, qui route chat, fichiers et outils MCP vers les fournisseurs de modèles que vous connectez',
    ja: 'デスクトップまたはDockerで使える、オープンソースのマルチユーザー向けAIワークスペース。接続したモデルプロバイダーにチャット、ファイル、MCPツールを振り分けます',
    zh: '开源多用户 AI 工作区，可用桌面端或 Docker 部署，把聊天、文件和 MCP 工具路由到你接入的模型提供商',
    es: 'Espacio de trabajo de IA multiusuario de código abierto, en escritorio o con Docker, que enruta chat, archivos y herramientas MCP a los proveedores de modelos que conectes',
    pt: 'Espaço de trabalho de IA multiusuário de código aberto, no desktop ou com Docker, que encaminha chat, arquivos e ferramentas MCP aos provedores de modelos que você conectar',
    ar: 'مساحة عمل ذكاء اصطناعي مفتوحة المصدر متعددة المستخدمين لسطح المكتب أو Docker، توجّه الدردشة والملفات وأدوات MCP إلى مزوّدي النماذج الذين تربطهم',
    ko: '데스크톱 또는 Docker로 쓰는 오픈소스 다중 사용자 AI 워크스페이스로, 채팅·파일·MCP 도구를 연결한 모델 제공업체로 라우팅합니다',
  },
  // Comparison attributes (desktop-chat and web-chat segments): each value read from the README, docs or repo on 2026-12-23; a missing key = not stated there, never false.
  // customEndpoint <- README "OpenAI-compatible protocols" + admin docs (Custom compatibility, "Provider endpoint root"); mcp <- README "MCP servers"; fileChat <- README "File upload ... semantic retrieval";
  // dockerDeploy <- README Docker Deployment profiles; multiUser <- README/website "multi-user", accounts, roles, permission groups. Ollama, voice, builtInEngine not stated: omitted.
  compare: { customEndpoint: true, mcp: true, fileChat: true, dockerDeploy: true, multiUser: true },
  reviewSlug: 'deeix-chat-review',
  pqReview: {
    date: '2026-12-23',
    version: '0.4.6',
    versionSourceUrl: 'https://github.com/DEEIX-AI/DEEIX-Chat/releases/tag/v0.4.6',
  },
  verdict: 'Best for people or teams who want one self-hosted workspace with accounts, billing, SSO and MCP tools in front of several model providers; running models locally is not documented, no privacy policy was found and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-11-17', // GitHub API: last push to the default branch dev 2026-11-17; latest release v0.4.6 on 2026-10-22
  lastUpstreamUpdateSource: 'https://github.com/DEEIX-AI/DEEIX-Chat',
}
