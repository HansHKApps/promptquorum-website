// Local AI App Directory — Nowen Note (self-hosted notes workspace). Added 2026-12-25 (batch intake). Independent entry, no maker outreach, not tested.
// Sources: nowen.cn, GitHub cropflre/nowen-note (README zh/en, docs/PRIVACY.md = web clipper only, ai-setup tutorial, releases, commits), read 2026-12-25.
// HQ: nowen.cn footer carries the ICP filing 粤ICP备2026067978号-1 (Guangdong) -> CN.
// Commits after v1.6.6 are docs only, so last update = release 2026-12-19.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nowen-note',
  name: 'Nowen Note',
  categories: ['notes-integrations', 'mcp-servers-skills'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Cursor', 'VS Code'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 868,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'nowen.cn',
  storeLinks: {
    web: 'https://nowen.cn',
    github: 'https://github.com/cropflre/nowen-note',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.6.6 (2026-12-19) ships DMG, Windows setup and portable EXE, AppImage, DEB and Android APK; server via Docker Compose; macOS not notarized and Windows EXE unsigned per README; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free self-hosted notes workspace with Office files and AI Q&A over your notes using Ollama or LM Studio; change the default login',
    de: 'Kostenloser selbst gehosteter Notizbereich mit Office-Dateien und KI-Fragen zu Notizen über Ollama oder LM Studio; Standard-Login ändern',
    fr: 'Espace de notes auto-hébergé gratuit avec fichiers Office et questions à l’IA sur vos notes via Ollama ou LM Studio ; changez l’identifiant par défaut',
    ja: 'Officeファイル対応で、OllamaやLM Studioを使いノートに質問できる無料のセルフホスト型ノート環境。初期ログインは要変更',
    zh: '免费自托管笔记工作台，支持 Office 文件，可用 Ollama 或 LM Studio 就笔记提问；请修改默认账号密码',
    es: 'Espacio de notas autoalojado y gratuito con archivos Office y preguntas de IA sobre tus notas con Ollama o LM Studio; cambia el acceso por defecto',
    pt: 'Espaço de notas auto-hospedado gratuito com arquivos do Office e perguntas de IA sobre as notas via Ollama ou LM Studio; troque o login padrão',
    ar: 'مساحة ملاحظات مجانية تستضيفها بنفسك مع ملفات Office وأسئلة للذكاء الاصطناعي عن ملاحظاتك عبر Ollama أو LM Studio؛ غيّر الحساب الافتراضي',
    ko: 'Office 파일을 지원하고 Ollama나 LM Studio로 노트에 질문하는 무료 셀프 호스팅 노트 공간. 기본 로그인은 변경 필요',
  },
  mcpSupport: true,
  hqCountry: 'CN',
  hqCountrySource: 'https://nowen.cn/',
  reviewSlug: 'nowen-note-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.6.6',
    versionSourceUrl: 'https://github.com/cropflre/nowen-note/releases/tag/v1.6.6',
  },
  compare: { noteApp: 'Nowen Note', localLlm: true, chatNotes: true, ollama: true, webUi: true },
  verdict: 'Best for people who can run a server and want notes and Office files together with local AI; change the default login and note the unsigned desktop builds.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/cropflre/nowen-note/releases/tag/v1.6.6',
}
