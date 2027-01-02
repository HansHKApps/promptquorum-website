// Local AI App Directory — OpenChatCut (layer: agent-driven video editor, desktop; open-source edition AGPL + separate proprietary Pro edition).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: openchatcut-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/0xsline/OpenChatCut (API metadata, README, LICENSE, Releases v0.2.18, commit history), openchatcut.com (home, /pricing, /download,
// /pro, /about, /features/local-ai-video-editing, /changelog, /docs/editions, /docs/open-source, /docs/pro-local-models, privacy policy, terms of service, refund policy).
// Notes:
// - Newness check: no tile for OpenChatCut / 0xsline existed. The project is "not affiliated with ChatCut, Inc." (README and site footer).
// - Two editions: open source (AGPL-3.0-or-later, Electron, win/mac/linux, v0.2.18 published 2026-12-13, built-in agent with cloud models via the user's keys, local Whisper transcription by default on new installs per the 0.2.18 release notes; /docs/editions
//   still lists cloud transcription) and OpenChatCut Pro (proprietary, Tauri, macOS + Windows only, v6.5.1 published 2026-12-30 per /download, 22 offline local models, 7-day trial then $199 lifetime / $99 per year / $9.9 per month).
//   The tile covers both; the license field says so. Prices in USD from /pricing, read 2026-12-22.
// - Locality 'hybrid': projects and media are stored locally by default; the agent and generation use the user's cloud model keys (or a signed-in Claude Code/Codex); Pro adds offline local models.
// - Privacy: the privacy policy covers the website, accounts and community submissions and says AI requests made from the desktop editor are handled by the provider the user selects and may include
//   prompts, project context or media; it also says the Pro product page is not a promise of identical data flows. Pro needs an online first launch and an OpenChatCut account.
// - HQ: privacy policy, terms, refund policy, acceptable use policy and about page name no company, address, governing law or country; the GitHub account 0xsline lists no location -> hqCountry UNSET, ask the owner.
// - Compare: none (video-editing has no comparison segment; verified in category-compare validation).
// Last upstream update: 2026-12-30 (latest commits on main; Pro 6.5.1 published the same day per /download) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openchatcut',
  name: 'OpenChatCut',
  categories: ['video-editing', 'subtitles-dubbing', 'mcp-servers-skills'],
  interfaces: ['desktop', 'web'], // Electron desktop builds; the same editor also runs from source or Docker at localhost
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'], // open-source edition; Pro is macOS and Windows only
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Remotion', 'FFmpeg', 'Whisper', 'OpenAI', 'Anthropic', 'Gemini', 'DeepSeek', 'Ollama'], // named in the README, docs and site
  engine: 'both', // cloud models by API key in the open-source edition; Pro adds 22 downloadable local models
  license: 'AGPL-3.0-or-later (open-source edition); Pro is proprietary',
  price: 'freemium', // open-source edition free; Pro 7-day trial, then $199 lifetime, $99/year or $9.9/month (openchatcut.com/pricing, read 2026-12-22); model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published; the Pro docs say local models use the GPU and CPU
  stars: 3725, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'audio', 'build'],
  url: 'openchatcut.com',
  storeLinks: {
    web: 'https://openchatcut.com',
    github: 'https://github.com/0xsline/OpenChatCut',
  },
  mcpSupport: true, // local MCP endpoint lets Codex or Claude Code drive projects (README, /docs/open-source)
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.2.18 (2026-12-13) lists OpenChatCut-0.2.18-arm64.dmg, -x64.dmg, -x64.exe and -x86_64.AppImage; openchatcut.com/download also offers the Pro installers for macOS and Windows (checked 2026-12-22). The macOS open-source packages are not signed or notarized per the README.',
  tagline: {
    en: 'AGPL-licensed AI video editor with a real multitrack timeline that an agent edits by chat or over MCP; a separate paid Pro edition adds 22 offline local models',
    de: 'AGPL-lizenzierter KI-Videoeditor mit echter Mehrspur-Timeline, die ein Agent per Chat oder über MCP bearbeitet; eine separate Bezahl-Edition Pro bringt 22 lokale Offline-Modelle mit',
    fr: 'Éditeur vidéo IA sous licence AGPL avec une vraie timeline multipiste qu’un agent modifie par chat ou via MCP ; une édition Pro payante distincte ajoute 22 modèles locaux hors ligne',
    ja: 'エージェントがチャットまたはMCPで編集できる本物のマルチトラックタイムラインを備えた、AGPLライセンスのAI動画エディター。別の有料Pro版にはオフラインで動くローカルモデルが22個付属',
    zh: '采用 AGPL 许可的 AI 视频编辑器，拥有真实的多轨时间线，智能体可通过聊天或 MCP 编辑；独立的付费 Pro 版另带 22 个离线本地模型',
    es: 'Editor de vídeo con IA con licencia AGPL y una línea de tiempo multipista real que un agente edita por chat o por MCP; una edición Pro de pago, aparte, añade 22 modelos locales sin conexión',
    pt: 'Editor de vídeo com IA sob licença AGPL, com linha do tempo multipista real que um agente edita por chat ou via MCP; uma edição Pro paga, separada, inclui 22 modelos locais offline',
    ar: 'محرر فيديو بالذكاء الاصطناعي برخصة AGPL بخط زمني حقيقي متعدد المسارات يحرره وكيل عبر الدردشة أو MCP؛ وتضيف نسخة Pro المدفوعة المنفصلة 22 نموذجًا محليًا يعمل دون اتصال',
    ko: '에이전트가 채팅이나 MCP로 편집하는 실제 멀티트랙 타임라인을 갖춘 AGPL 라이선스 AI 영상 편집기로, 별도의 유료 Pro 에디션은 오프라인 로컬 모델 22개를 추가합니다',
  },
  reviewSlug: 'openchatcut-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.2.18',
    versionSourceUrl: 'https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18',
  },
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { timeline: true, captions: true, voiceover: true, autoClips: true, upscaling: true, mcp: true, ollama: true, webUi: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-30', // GitHub: latest commits on main 2026-12-30; Pro 6.5.1 published 2026-12-30 (openchatcut.com/download), read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/0xsline/OpenChatCut/commits/main',
}
