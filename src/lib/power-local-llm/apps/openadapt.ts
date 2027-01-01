// Local AI App Directory — OpenAdapt (categories: computer-browser-agents; layer: record-and-replay GUI automation with checks)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Sources read 2026-12-25: github.com/OpenAdaptAI/OpenAdapt (README, CODE_SIGNING_POLICY.md, releases, commits), GitHub API (MIT, not archived),
// docs.openadapt.ai (first workflow, desktop, limits, data handling, security), openadapt.ai (download, pricing, privacy-policy, terms, about),
// Hugging Face model card openadapt-veto-4b-r6.
// Notes: locality 'hybrid': engine and replay run locally, hosted cloud and remote model endpoints are optional. Desktop 0.35.6 installers are
// candidates: Windows without publisher signature, macOS ad hoc signed and not notarized. Last upstream update: 2026-12-22 commit → NOT stale.

// Re-read 2027-01-01: desktop app v0.45.1 (2026-12-31), pricing page adds Desktop Pro ($149/month).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openadapt',
  name: 'OpenAdapt',
  categories: ['computer-browser-agents'],
  interfaces: ['cli', 'desktop', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Playwright', 'Browser Use', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // local engine free (MIT); Desktop Pro $149/month, hosted cloud from $0.05 per run (pricing page 2027-01-01)
  hardware: null, // the optional Veto-4B verifier states 3.15 GB GPU memory; replay itself needs no model
  stars: 1954, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'openadapt.ai',
  storeLinks: {
    web: 'https://openadapt.ai',
    github: 'https://github.com/OpenAdaptAI/OpenAdapt',
  },
  installEffort: 'installer',
  installEvidence: 'Release openadapt-desktop-v0.35.6 ships .msi/.exe, .dmg, .AppImage/.deb installers (labelled candidates; Windows unsigned, macOS ad hoc); CLI also via pip, uvx, Homebrew; checked 2026-12-25',
  installOn: ['mac', 'win', 'linux'],
  tagline: {
    en: 'Open-source (MIT) tool that records a browser or desktop task once and replays it as a checked program; desktop installers are not publisher-signed',
    de: 'Quelloffenes Werkzeug (MIT), das eine Browser- oder Desktop-Aufgabe einmal aufzeichnet und als geprüftes Programm wiederholt; Desktop-Installer ohne Herausgebersignatur',
    fr: 'Outil open source (MIT) qui enregistre une tâche web ou bureau puis la rejoue sous forme de programme contrôlé ; installateurs sans signature d’éditeur',
    ja: 'ブラウザやデスクトップの作業を一度記録し、確認付きプログラムとして再実行するOSS（MIT）。デスクトップ版に発行元署名はない',
    zh: '开源（MIT）工具：录制一次浏览器或桌面任务，再以带校验的程序重放；桌面安装包没有发布者签名',
    es: 'Herramienta de código abierto (MIT) que graba una vez una tarea web o de escritorio y la repite como programa con comprobaciones; instaladores sin firma de editor',
    pt: 'Ferramenta de código aberto (MIT) que grava uma tarefa web ou de desktop e a repete como programa com verificações; instaladores sem assinatura de editor',
    ar: 'أداة مفتوحة المصدر (MIT) تسجّل مهمة في المتصفح أو سطح المكتب مرة وتعيدها كبرنامج يتحقق من خطواته؛ مثبّتاتها بلا توقيع ناشر',
    ko: '브라우저·데스크톱 작업을 한 번 녹화해 확인 절차가 있는 프로그램으로 다시 실행하는 오픈 소스(MIT) 도구. 데스크톱 설치 파일에는 게시자 서명이 없음',
  },
  reviewSlug: 'openadapt-review',
  // autonomous-agents segment: local model endpoint configurable and local Veto-4B verifier; drives browsers. Ollama, code execution, memory, sandbox not stated.
  compare: { localLlm: true, webBrowsing: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.28.0',
    versionSourceUrl: 'https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/v1.28.0',
  },
  verdict: 'Best for teams that repeat the same data entry in web or desktop apps and can test on a staging copy first; verify downloads by checksum because the Windows and macOS installers are not publisher-signed or notarized, and pick another tool if you want a ready-made chat agent.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/OpenAdaptAI/OpenAdapt/releases/tag/openadapt-desktop-v0.45.1',
  hqCountry: 'CA',
  hqCountrySource: 'https://openadapt.ai/privacy-policy',
}
