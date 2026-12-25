// Local AI App Directory — OvertChat (layer: self-hosted chat server with clients)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against overtchat.com (downloads, setup, privacy, terms; robots.txt allows all) and
// github.com/yoloyash/overtchat (README, docs/deploy.md, releases, commits). No imprint; no page names a company country -> hqCountry left unset.
// Last upstream update: 2026-12-24 (commits on main); latest releases 2026-12-19 -> NOT stale.
// Desktop and mobile apps are clients only; the Windows installer is unsigned.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'overtchat',
  name: 'OvertChat',
  categories: ['general-chat-clients'],
  interfaces: ['web', 'desktop', 'mobile'],
  locality: 'hybrid', // self-hosted server; local model servers or hosted providers
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'web', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'SGLang', 'LM Studio', 'OpenAI', 'Anthropic', 'Google', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 231,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'audio'],
  url: 'overtchat.com',
  storeLinks: {
    web: 'https://overtchat.com/',
    github: 'https://github.com/yoloyash/overtchat',
    appStore: 'https://apps.apple.com/us/app/overtchat/id6812165221',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.overtchat.mobile',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'overtchat.com/setup: one install script (curl | sh, or PowerShell irm | iex) for the Docker-based server; Docker Desktop first on Mac/Windows; client apps download separately; checked 2026-12-25',
  tagline: {
    en: 'MIT self-hosted chat for local and hosted models with voice and search; the desktop and phone apps need your server',
    de: 'Selbst gehosteter MIT-Chat für lokale und Cloud-Modelle mit Sprache und Suche; die Apps brauchen Ihren Server',
    fr: 'Chat MIT auto-hébergé pour modèles locaux et hébergés, voix et recherche ; les applis exigent votre serveur',
    es: 'Chat MIT autoalojado para modelos locales y en la nube, con voz y búsqueda; las apps necesitan tu servidor',
    pt: 'Chat MIT auto-hospedado para modelos locais e em nuvem, com voz e busca; os apps exigem seu servidor',
    ja: '音声と検索を備えたMITのセルフホスト型チャット。デスクトップ・スマホアプリには自分のサーバーが必要',
    zh: 'MIT 许可的自托管聊天，支持本地与云端模型、语音和搜索；应用需连接自己的服务器',
    ar: 'محادثة برخصة MIT تستضيفها بنفسك بالصوت والبحث؛ تطبيقات الحاسوب والهاتف تحتاج إلى خادمك',
    ko: '음성과 검색을 갖춘 MIT 자체 호스팅 채팅. 데스크톱·휴대전화 앱은 내 서버가 필요',
  },
  reviewSlug: 'overtchat-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.40.0',
    versionSourceUrl: 'https://github.com/yoloyash/overtchat/releases/tag/v0.40.0',
  },
  compare: { dockerDeploy: true, multiUser: true, ollama: true, customEndpoint: true, fileChat: true, mcp: true, voice: true },
  verdict: 'Best for households and small teams that already run models and want one chat on every device; limited by needing your own Docker server and by an unsigned Windows installer.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/yoloyash/overtchat/commits/main',
}
