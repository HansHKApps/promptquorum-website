// Local AI App Directory — Taskuary (layer: personal assistant; inbox-to-task agent app)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: taskuary.com and /docs (security, connections, faq), ldbumble/taskuary README,
// docs/PRIVACY.md, SECURITY.md, release v0.5.0.89 (2026-12-25). HQ: privacy page and site name no country -> flag unset.
// Last upstream update: 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'taskuary',
  name: 'Taskuary',
  categories: ['personal-assistants'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // app and database are local; the model may be local or hosted
  platforms: ['mac', 'win', 'linux'], // inbox and reports on all three; agents need Windows or macOS
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 159, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'taskuary.com',
  storeLinks: {
    web: 'https://taskuary.com',
    github: 'https://github.com/ldbumble/taskuary',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Release v0.5.0.89 assets include TaskuarySetup.exe (Windows); macOS/Linux install via pip or Docker; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Turns email, chats and tickets into a local task list where agents investigate and draft, and you approve what gets sent',
    de: 'Macht aus Mails, Chats und Tickets eine lokale Aufgabenliste; Agenten recherchieren und entwerfen, Sie geben den Versand frei',
    fr: 'Transforme e-mails, discussions et tickets en liste de tâches locale : des agents préparent, vous approuvez l’envoi',
    es: 'Convierte correo, chats y tickets en una lista de tareas local: los agentes preparan y tú apruebas lo que se envía',
    pt: 'Transforma e-mails, chats e chamados em uma lista de tarefas local: agentes preparam e você aprova o envio',
    ja: 'メール、チャット、チケットをローカルのタスク一覧にし、エージェントが下書き、送信は自分で承認',
    zh: '把邮件、聊天和工单变成本地任务清单，智能体调查起草，发送由你审批',
    ar: 'يحوّل البريد والمحادثات والتذاكر إلى قائمة مهام محلية: الوكلاء يعدّون وأنت توافق على الإرسال',
    ko: '이메일, 채팅, 티켓을 로컬 작업 목록으로 바꾸고 에이전트가 초안을 쓰며 발송은 직접 승인',
  },
  reviewSlug: 'taskuary-review',
  pqReview: { date: '2026-12-25', version: '0.5.0.89', versionSourceUrl: 'https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89' },
  // Comparison attributes: verified against the project's docs on 2026-12-25 (connections: local models and voice; how-it-works: LEARNED.md).
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  verdict: 'Best for Windows and Mac users who want requests from mail and chat in one local task list and will review what agents prepare; it is pre-1.0, the documentation says agents do not run on Linux, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/ldbumble/taskuary/releases/tag/v0.5.0.89',
}
