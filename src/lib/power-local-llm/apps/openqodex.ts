// Local AI App Directory — OpenQodex (layer: AI code review CLI + GitHub Action; no server of its own)
// Added 2026-12-22 (not hands-on tested). Facts read 2026-12-22 from github.com/openqodex/openqodex (README, docs/privacy.md, docs/telemetry.md,
// docs/config.md, docs/github-action.md, LICENSE; GitHub API; npm registry openqodex@0.31.0), openqodex.com (home, /faq, /pricing) and qodex.ai (/privacy, /terms).
// Made by Qodex (qodex.ai). NOT Qodo (qodo.ai): a different company. Qodex also sells a hosted pull-request review (separate from the free tool).
// hybrid: the review itself runs in a Claude Code or Codex process on your own login (sends the change to that model service); a keyed provider
// (OpenRouter, DeepSeek, a LiteLLM proxy or another https address; http only for localhost) can review instead. Scanners run locally and send no code.
// Anonymous usage telemetry is ON by default (PostHog EU, never code); opt out with openqodex_telemetry: 0, OPENQODEX_TELEMETRY=0 or DO_NOT_TRACK=1.
// Pre-1.0 ("on the way to 1.0": commands, flags and config can change between minor releases). macOS and Linux only; no Windows tests.
// Benchmark figures on the maker's site/README are self-run (planted bugs, 50 open-source PRs): not repeated in our text.
// HQ flag: US. Source https://qodex.ai/privacy (company address 548 Market St, San Francisco, CA) + https://qodex.ai/terms (governing law: California).
// Last upstream update 2026-12-22 (last push to main; latest release openqodex@0.31.0 on 2026-12-17). Stale warning OFF.
// Comparison: 'code-review' has no comparison segment yet, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openqodex',
  name: 'OpenQodex',
  categories: ['code-review'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Cline', 'Goose', 'OpenRouter', 'LiteLLM'],
  engine: 'external',
  license: 'Apache-2.0', // LICENSE, npm and GitHub API spdx_id
  price: 'free', // the tool is free and open source; the model login or key you connect bills you. Qodex sells a separate hosted review.
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // calls an external model; no hardware floor published (Node 22+ and git)
  stars: 1678, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['code'],
  url: 'openqodex.com',
  storeLinks: { github: 'https://github.com/openqodex/openqodex', web: 'https://openqodex.com' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-22: README install `npx openqodex init` (npm openqodex 0.31.0, Node 22 or newer, git); GitHub releases carry no binary assets. A full review also needs Claude Code or Codex installed and logged in, or a keyed provider.',
  tagline: {
    en: 'Open-source AI code review that runs scanners on your change, then lets a separate Claude Code or Codex process review it before you push or in your own CI; no server or account of its own',
    de: 'Quelloffenes KI-Code-Review: Scanner prüfen Ihre Änderung, danach reviewt ein separater Claude-Code- oder Codex-Prozess sie vor dem Push oder in Ihrer eigenen CI; kein eigener Server, kein eigenes Konto',
    fr: 'Revue de code IA libre : des scanners vérifient votre modification, puis un processus Claude Code ou Codex distinct la relit avant le push ou dans votre propre CI ; ni serveur ni compte propre',
    ja: 'オープンソースのAIコードレビュー。変更をスキャナーで調べたあと、別のClaude CodeまたはCodexプロセスがプッシュ前や自社CIでレビューします。専用のサーバーもアカウントも不要です',
    zh: '开源 AI 代码评审：先用扫描器检查你的改动，再由独立的 Claude Code 或 Codex 进程在推送前或你自己的 CI 中评审；自身没有服务器，也无需账号',
    es: 'Revisión de código con IA de código abierto: unos escáneres revisan tu cambio y después un proceso aparte de Claude Code o Codex lo revisa antes del push o en tu propia CI; sin servidor ni cuenta propios',
    pt: 'Revisão de código com IA de código aberto: scanners analisam sua alteração e, depois, um processo separado do Claude Code ou do Codex a revisa antes do push ou na sua própria CI; sem servidor nem conta próprios',
    ar: 'مراجعة كود بالذكاء الاصطناعي مفتوحة المصدر: تفحص الماسحات تغييرك ثم تراجعه عملية منفصلة من Claude Code أو Codex قبل الدفع أو في CI الخاص بك؛ بلا خادم أو حساب خاص بها',
    ko: '오픈소스 AI 코드 리뷰. 스캐너가 변경 사항을 검사한 뒤 별도의 Claude Code 또는 Codex 프로세스가 푸시 전이나 자체 CI에서 검토합니다. 자체 서버와 계정이 필요 없습니다',
  },
  reviewSlug: 'openqodex-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.31.0',
    versionSourceUrl: 'https://github.com/openqodex/openqodex/releases/tag/openqodex%400.31.0',
  },
  verdict: 'Best for developers who already use Claude Code or Codex and want a separate reviewer plus scanners on every change before a push, at no licence cost; limited by pre-1.0 changes, by the change still going to the reviewer\'s model service, and by PromptQuorum not having tested review quality.',
  hqCountry: 'US',
  hqCountrySource: 'https://qodex.ai/privacy',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { prReview: true, localDiffReview: true, ciPipeline: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22', // GitHub API pushed_at 2026-12-22T16:51Z; latest release openqodex@0.31.0 2026-12-17
  lastUpstreamUpdateSource: 'https://github.com/openqodex/openqodex/commits/main (last push 2026-12-22; latest release openqodex@0.31.0, 2026-12-17)',
}
