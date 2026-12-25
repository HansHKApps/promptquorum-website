// Local AI App Directory — Nextcloud Assistant by Nextcloud GmbH (layer: AI interface inside a self-hosted Nextcloud server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: nextcloud.com/assistant, docs.nextcloud.com admin manual (ai/overview, app_assistant, app_llm2,
// app_context_agent, app_context_chat, app_stt_whisper2) and user manual, github.com/nextcloud/assistant (AGPL-3.0, info.xml, CHANGELOG),
// github.com/nextcloud-releases/assistant v4.3.0 (2026-12-15), nextcloud.com/pricing, /privacy, /impressum.
// Last upstream update: 2026-12-24 (merged fix commits on nextcloud/assistant) -> NOT stale (3-month rule).
// hardware = minimum of the local llm2 backend (the Assistant app itself states none): 12 GB RAM, GPU (8 GB VRAM) optional -> vramGb unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nextcloud-assistant',
  name: 'Nextcloud Assistant',
  categories: ['personal-assistants'],
  interfaces: ['web'],
  locality: 'hybrid', // admin picks a backend per task type: llm2 / self-hosted OpenAI-compatible stays on premises; external services receive the input
  platforms: ['web', 'selfhosted', 'linux'],
  worksWith: null,
  engine: 'external', // the app has no model; backend apps (llm2, OpenAI/LocalAI integration, watsonx) do the work
  license: 'AGPL-3.0',
  price: 'freemium', // app is open source and free to install; nextcloud.com/pricing lists it in the Enterprise Ultimate subscription (checked 2026-12-25)
  hardware: { ramGb: 12, vramGb: null, cpuOnly: true },
  stars: 98,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  url: 'nextcloud.com/assistant',
  storeLinks: {
    web: 'https://nextcloud.com/assistant',
    github: 'https://github.com/nextcloud/assistant',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Admin manual: install via the Apps page or `occ app:enable assistant` on an existing Nextcloud server, then add a backend app (llm2 is an External App that needs AppAPI and a deploy daemon); checked 2026-12-25',
  hqCountry: 'DE',
  hqCountrySource: 'https://nextcloud.com/impressum/',
  tagline: {
    en: 'AI panel for Nextcloud servers: chat and text, audio and image tasks, run by the local or external backend you install',
    de: 'KI-Bereich für Nextcloud-Server: Chat sowie Text-, Audio- und Bildaufgaben über das lokale oder externe Backend, das Sie installieren',
    fr: 'Panneau d’IA pour serveurs Nextcloud : chat et tâches de texte, d’audio et d’image via le moteur local ou externe que vous installez',
    es: 'Panel de IA para servidores Nextcloud: chat y tareas de texto, audio e imagen con el motor local o externo que instales',
    pt: 'Painel de IA para servidores Nextcloud: chat e tarefas de texto, áudio e imagem pelo motor local ou externo que você instalar',
    ja: 'Nextcloudサーバー向けAIパネル。チャットと文章・音声・画像の処理を、導入したローカルまたは外部のバックエンドが実行',
    zh: 'Nextcloud 服务器的 AI 面板：聊天及文本、音频、图像任务，由你安装的本地或外部后端执行',
    ar: 'لوحة ذكاء اصطناعي لخوادم Nextcloud: محادثة ومهام نص وصوت وصور ينفذها المحرك المحلي أو الخارجي الذي تثبّته',
    ko: 'Nextcloud 서버용 AI 패널: 설치한 로컬 또는 외부 백엔드가 채팅과 텍스트·음성·이미지 작업을 처리',
  },
  reviewSlug: 'nextcloud-assistant-review',
  pqReview: { version: '4.3.0', date: '2026-12-25', versionSourceUrl: 'https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0' },
  // Comparison attributes: user manual "Remember this" long-term memory; llm2 local backend (admin manual). Voice chat and agent actions
  // need extra apps, so they are left out here and covered in the review.
  compare: { localLlm: true, memory: true },
  verdict: 'Best for teams that already run Nextcloud and want AI next to their files with a fully local backend as an option; limited by needing a server, a separate backend app and capable hardware for comfortable local use.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // GitHub nextcloud/assistant: merged fix commits (release v4.3.0 of 2026-12-15 is older)
  lastUpstreamUpdateSource: 'https://github.com/nextcloud/assistant/commits/main',
}
