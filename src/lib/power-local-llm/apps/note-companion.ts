// Local AI App Directory — Note Companion (layer: notes / Obsidian plugin; formerly File Organizer 2000).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: note-companion-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/Nexus-JPF/note-companion (README, LICENSE MIT, manifest.json, GitHub API, Releases 3.6.51-3.6.55),
// notecompanion.ai (home incl. pricing and FAQ, /privacy), Obsidian community-plugins.json (id fileorganizer2000).
// Notes:
// - Obsidian plugin, desktop only (manifest isDesktopOnly true). Default mode is Note Companion Cloud (subscription, OpenAI processing, data
//   stored mainly in the US per the FAQ); a self-hosted backend with the user's own provider keys is free; Ollama for chat is "experimental".
//   -> locality 'hybrid'; `compare.localLlm` left unset because the README qualifies local models as experimental.
// - HQ: privacy policy and home page name "JPF Nexus Inc." but no country, address or governing law -> hqCountry left UNSET (ask the owner).
// Last upstream update: 2026-12-20 (release 3.6.55 and latest commit on master) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'note-companion',
  name: 'Note Companion',
  categories: ['notes-integrations'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Obsidian', 'Ollama', 'OpenAI', 'Claude', 'Gemini', 'Groq'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // self-hosting free; Note Companion Cloud Subscription $15/month with a 7-day trial (notecompanion.ai home page, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: 879, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'notecompanion.ai',
  storeLinks: {
    web: 'https://www.notecompanion.ai',
    github: 'https://github.com/Nexus-JPF/note-companion',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Listed in the Obsidian community plugins directory (id fileorganizer2000) and installed from Settings > Community plugins; GitHub Releases 3.6.55 (2026-12-20) ships main.js, manifest.json and styles.css only. Plugin manifest isDesktopOnly: true. Checked 2026-12-22.',
  compare: { noteApp: 'Obsidian', chatNotes: true },
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/Nexus-JPF/note-companion/releases',
  pqReview: { date: '2026-12-22', version: '3.6.55', versionSourceUrl: 'https://github.com/Nexus-JPF/note-companion/releases/tag/3.6.55' },
  tagline: {
    en: 'Obsidian plugin that organizes notes, chats with your vault and transcribes audio and YouTube; cloud subscription or self-hosted backend with your own AI keys or Ollama',
    de: 'Obsidian-Plugin, das Notizen organisiert, mit Ihrem Vault chattet und Audio sowie YouTube transkribiert; Cloud-Abo oder selbst gehostetes Backend mit eigenen KI-Schlüsseln oder Ollama',
    fr: 'Plugin Obsidian qui organise les notes, dialogue avec votre coffre et transcrit audio et YouTube ; abonnement cloud ou serveur auto-hébergé avec vos propres clés d’IA ou Ollama',
    ja: 'ノートの整理、Vault とのチャット、音声・YouTube の文字起こしを行う Obsidian プラグイン。クラウド課金プランか、自分の AI キーや Ollama を使うセルフホスト版を選べます',
    zh: '用于整理笔记、与笔记库对话并转录音频和 YouTube 的 Obsidian 插件；可选云订阅，或自托管后端并使用自己的 AI 密钥或 Ollama',
    es: 'Plugin de Obsidian que organiza notas, conversa con tu bóveda y transcribe audio y YouTube; suscripción en la nube o backend autoalojado con tus propias claves de IA u Ollama',
    pt: 'Plugin do Obsidian que organiza notas, conversa com seu cofre e transcreve áudio e YouTube; assinatura na nuvem ou backend autohospedado com suas próprias chaves de IA ou Ollama',
    ar: 'إضافة Obsidian تنظّم الملاحظات وتتحدث مع خزنتك وتنسخ الصوت ويوتيوب نصيًا؛ اشتراك سحابي أو خادم مستضاف ذاتيًا بمفاتيح الذكاء الاصطناعي الخاصة بك أو Ollama',
    ko: '노트를 정리하고 보관함과 대화하며 오디오와 YouTube를 전사하는 Obsidian 플러그인. 클라우드 구독 또는 자체 AI 키나 Ollama를 쓰는 셀프 호스팅 백엔드를 선택할 수 있습니다',
  },
  reviewSlug: 'note-companion-review',
  lastVerifiedDate: '2026-12-22',
}
