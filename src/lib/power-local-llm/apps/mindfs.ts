// Local AI App Directory — MindFS (categories: multi-agent-orchestration, terminal-coding-agents; layer: self-hosted web gateway for agent CLIs)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Sources read 2026-12-25: github.com/a9gent/mindfs (README, LICENSE, scripts/install.sh, server/internal/update/service.go, issue #74),
// GitHub API (not archived, AGPL-3.0, release v0.6.0 published 2026-12-09, latest commit 2026-12-09, assets are tar.gz/zip archives only),
// relay.a9gent.com (home, login; /privacy, /terms, /impressum return 404) and /mindfs-downloads/versions.json (Android APK v0.3.7).
// Notes: locality 'hybrid': the server and its history run on the user's computer, models come from whichever agent CLI is used; relay mode
// goes through a9gent.com. platforms: desktop release builds only; Android (old APK) and PWA are clients, so not listed (no phone roundup).
// hqCountry unset: no privacy policy, impressum or company named. Last upstream update: 2026-12-09 → NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mindfs',
  name: 'MindFS',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'Cursor', 'GitHub Copilot', 'Cline', 'OpenCode', 'Qwen', 'Kimi', 'OpenClaw'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free', // open source; the optional Token Station model API is paid top-ups, no price list found for the relay
  hardware: null, // no model runs through MindFS itself
  stars: 1884, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'relay.a9gent.com',
  storeLinks: {
    web: 'https://relay.a9gent.com',
    github: 'https://github.com/a9gent/mindfs',
  },
  installEffort: 'one-command',
  installEvidence: 'README install: one curl | bash line (macOS/Linux) or irm | iex (Windows); v0.6.0 release assets are .tar.gz/.zip archives, no double-click installer; checked 2026-12-25',
  tagline: {
    en: 'Free, open-source (AGPL-3.0) server that puts the coding agents on your computer into a browser, locally or through the maker’s relay; end-to-end encryption is off by default',
    de: 'Kostenloser, quelloffener Server (AGPL-3.0), der die Coding-Agenten Ihres Rechners in den Browser bringt, lokal oder über das Relay des Anbieters; Ende-zu-Ende-Verschlüsselung ist ab Werk aus',
    fr: 'Serveur gratuit et open source (AGPL-3.0) qui affiche dans un navigateur les agents de code de votre ordinateur, en local ou via le relais de l’éditeur ; chiffrement de bout en bout désactivé par défaut',
    ja: 'PC内のコーディングエージェントをブラウザで操作する無料のOSSサーバー（AGPL-3.0）。ローカルまたは開発元の中継経由で利用でき、エンドツーエンド暗号化は初期状態でオフ',
    zh: '免费开源（AGPL-3.0）的服务器，让你在浏览器中使用本机的编程代理，可本地访问或经开发者的中继访问；端到端加密默认关闭',
    es: 'Servidor gratuito y de código abierto (AGPL-3.0) que lleva al navegador los agentes de programación de tu equipo, en local o por el relay del desarrollador; el cifrado de extremo a extremo viene desactivado',
    pt: 'Servidor gratuito e de código aberto (AGPL-3.0) que leva ao navegador os agentes de programação do seu computador, localmente ou pelo relay do desenvolvedor; a criptografia de ponta a ponta vem desligada',
    ar: 'خادم مجاني مفتوح المصدر (AGPL-3.0) يتيح استخدام وكلاء البرمجة على حاسوبك من المتصفح، محليًا أو عبر خدمة ترحيل المطوّر؛ والتشفير من طرف إلى طرف معطّل افتراضيًا',
    ko: '내 컴퓨터의 코딩 에이전트를 브라우저에서 쓰게 해 주는 무료 오픈 소스(AGPL-3.0) 서버. 로컬 또는 개발자의 중계를 통해 접속하며 종단 간 암호화는 기본적으로 꺼져 있음',
  },
  reviewSlug: 'mindfs-review',
  // coding-assistants segment: the README documents multi-step agent sessions; no own local-model, IDE extension or completion support stated.
  compare: { agentMode: true, webUi: true, cliTool: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.6.0',
    versionSourceUrl: 'https://github.com/a9gent/mindfs/releases/tag/v0.6.0',
  },
  verdict: 'Best for developers who already run agent CLIs and want to follow and steer them from a browser or phone; turn on end-to-end encryption and weigh the missing relay privacy documentation before remote use, and pick another tool if you want a bundled model or a double-click installer.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-09',
  lastUpstreamUpdateSource: 'https://github.com/a9gent/mindfs/releases/tag/v0.6.0',
}
