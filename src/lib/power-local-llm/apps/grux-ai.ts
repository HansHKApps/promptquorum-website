// Local AI App Directory — Grux AI (layer: native Mac AI agent; model step can run on Ollama, some features call cloud services)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from gruxai.com (home, download, privacy, terms, answers: local-ai-assistant-for-mac and grux-local-model) and the GitHub repository
// dotcomjack/grux (README, release v3.4.0 published 2026-12-16 with Grux.dmg, MIT, open issue 29). robots.txt of the site allows all. No hands-on test.
// HQ: privacy page names DotcomJack, 9011 Linwood St, Detroit, Michigan, United States. Imprint, impressum and about pages return 404.
// Last upstream update: 2026-12-16 (release v3.4.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'grux-ai',
  name: 'Grux AI',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // model step can run on Ollama without a key; Focus log sends a screen frame to Claude while on, Research needs a Brave Search key, Mailbox needs IMAP details
  platforms: ['mac'],
  worksWith: ['Ollama', 'Anthropic API', 'OpenAI-compatible endpoints', 'Brave Search', 'Homebrew', 'MCP servers', 'WhisperKit'],
  engine: 'external', // Grux does not install Ollama; the user installs it
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // maker: Grux Local 2B for 8 GB Macs, 4B for 16 GB, 9B for 24 GB or more
  stars: 34, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'gruxai.com',
  storeLinks: {
    web: 'https://gruxai.com/',
    github: 'https://github.com/dotcomjack/grux',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: GitHub release v3.4.0 ships Grux.dmg; the download page says to drag the app to Applications; a Homebrew cask is also offered (Apple silicon, macOS 14 or later)',
  hqCountry: 'US',
  hqCountrySource: 'https://gruxai.com/privacy',
  tagline: {
    en: 'Free, MIT-licensed Mac AI agent that can run on Ollama with an undoable shell and a plain-text log; per its site, Focus log sends a screen frame to Claude and some features need cloud keys',
    de: 'Kostenloser Mac-KI-Agent unter MIT-Lizenz, der mit Ollama laufen kann, mit rückgängig machbarer Shell und Klartext-Log; laut Website sendet Focus log ein Bildschirmbild an Claude, manche Funktionen brauchen Cloud-Schlüssel',
    fr: 'Agent d’IA gratuit pour Mac sous licence MIT, utilisable avec Ollama, avec shell annulable et journal en texte brut ; selon son site, Focus log envoie une image de l’écran à Claude et certaines fonctions exigent des clés cloud',
    ja: 'MITライセンスの無料Mac向けAIエージェント。Ollamaで動かせ、取り消し可能なシェルとテキストログを備えます。公式サイトによるとFocus logは画面のフレームをClaudeへ送り、一部機能はクラウドのキーが必要です',
    zh: '免费、MIT 许可的 Mac AI 智能体，可用 Ollama 运行，带可撤销的 shell 和纯文本日志；据官网，Focus log 会把屏幕画面发给 Claude，部分功能需要云端密钥',
    es: 'Agente de IA gratuito para Mac con licencia MIT que puede usar Ollama, con shell reversible y registro en texto plano; según su sitio, Focus log envía una captura a Claude y algunas funciones piden claves en la nube',
    pt: 'Agente de IA gratuito para Mac sob licença MIT que pode usar o Ollama, com shell reversível e registro em texto simples; segundo o site, o Focus log envia uma captura ao Claude e algumas funções pedem chaves na nuvem',
    ar: 'وكيل ذكاء اصطناعي مجاني بترخيص MIT لنظام Mac يمكنه العمل مع Ollama، مع shell قابل للتراجع وسجل نصي؛ بحسب موقعه يرسل Focus log لقطة من الشاشة إلى Claude وبعض الميزات تحتاج مفاتيح سحابية',
    ko: 'MIT 라이선스 무료 Mac AI 에이전트로 Ollama로 실행할 수 있고, 되돌릴 수 있는 셸과 텍스트 로그를 제공합니다. 공식 사이트에 따르면 Focus log는 화면 프레임을 Claude로 보내며 일부 기능은 클라우드 키가 필요합니다',
  },
  // Comparison attributes (personal-assistants segment): site, answers pages and README read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, toolUse: true },
  reviewSlug: 'grux-ai-review',
  pqReview: { date: '2026-12-25', version: '3.4.0', versionSourceUrl: 'https://github.com/dotcomjack/grux/releases/tag/v3.4.0' },
  verdict: 'For Mac users who want an open-source agent that can use a local model on Ollama with a readable log and undo for shell commands; apply "local" to the model step only, keep Focus log off if screen frames must not reach Claude, and test approvals and undo on your own cases first.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/dotcomjack/grux/releases/tag/v3.4.0',
}
