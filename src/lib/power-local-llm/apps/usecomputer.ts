// Local AI App Directory — usecomputer by Tommy D. Rossi (layer: desktop automation tool for AI agents)
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: github.com/remorses/usecomputer (README, LICENSE, CHANGELOG, skills/, zig/src, releases, issues),
// usecomputer.org and the npm registry. It ships no AI model: it executes screenshot and input commands for an agent.
// No privacy policy or impressum found, so no HQ flag. Latest release v0.3.0 (2026-12-14); last commit 2026-12-22 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'usecomputer',
  name: 'usecomputer',
  categories: ['computer-browser-agents'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // the tool runs on the computer; the model comes from the agent, and the README examples use hosted OpenAI and Anthropic APIs
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'OpenCode'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 362, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'usecomputer.org',
  storeLinks: {
    web: 'https://usecomputer.org',
    github: 'https://github.com/remorses/usecomputer',
  },
  installEffort: 'one-command',
  installEvidence: 'README "npm install -g usecomputer"; GitHub Releases v0.3.0 (2026-12-14) has tar.gz/zip binaries for darwin arm64/x64, linux arm64/x64 and win32 x64, no installer; checked 2026-12-25',
  tagline: {
    en: 'MIT-licensed command-line tool that lets an AI agent take screenshots, click, type and scroll on macOS, Linux and Windows; the model is not included',
    de: 'Kommandozeilenwerkzeug unter MIT-Lizenz, mit dem ein KI-Agent unter macOS, Linux und Windows Screenshots macht, klickt, tippt und scrollt; ohne eigenes Modell',
    fr: 'Outil en ligne de commande sous licence MIT qui permet à un agent IA de capturer l’écran, cliquer, saisir et faire défiler sur macOS, Linux et Windows, sans modèle inclus',
    es: 'Herramienta de línea de comandos con licencia MIT para que un agente de IA haga capturas, clics, escriba y se desplace en macOS, Linux y Windows; no incluye modelo',
    pt: 'Ferramenta de linha de comando com licença MIT para um agente de IA capturar a tela, clicar, digitar e rolar no macOS, Linux e Windows; não inclui modelo',
    ja: 'AIエージェントがmacOS・Linux・Windowsでスクリーンショット、クリック、入力、スクロールを行うためのMITライセンスのCLI（モデルは非同梱）',
    zh: '采用 MIT 许可证的命令行工具，让 AI 智能体在 macOS、Linux 和 Windows 上截图、点击、输入和滚动；不含模型',
    ar: 'أداة سطر أوامر بترخيص MIT تتيح لوكيل ذكاء اصطناعي التقاط الشاشة والنقر والكتابة والتمرير على macOS وLinux وWindows، دون نموذج مدمج',
    ko: 'AI 에이전트가 macOS, Linux, Windows에서 스크린샷, 클릭, 입력, 스크롤을 하도록 해 주는 MIT 라이선스 CLI 도구(모델 미포함)',
  },
  reviewSlug: 'usecomputer-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.3.0',
    versionSourceUrl: 'https://github.com/remorses/usecomputer/releases/latest',
  },
  verdict: 'Best for developers who already run an agent and want a small open-source layer for screenshots and input on their own desktop; limited by the absence of a bundled or documented local model and by broad system permissions.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // commit on main, read 2026-12-25; latest release v0.3.0 2026-12-14
  lastUpstreamUpdateSource: 'https://github.com/remorses/usecomputer/commits/main',
}
