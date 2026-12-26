// Local AI App Directory — Sentient OS (layer: on-device personal AI for macOS; computer-use agent, reply drafting, local knowledge base).
// Added 2026-12-03 at the owner's request (not hands-on tested). Review: sentient-os-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-03: sentient-os.ai (home, /privacy, /privacy-core, /team), github.com/Sentient-OS-Labs/sentient-os (README, LICENSE, GitHub API,
// Releases), ycombinator.com/companies/sentient-os (YC F26 company page).
// Locality 'hybrid', local-first (owner's framing 2026-12-03): the built-in on-device model (Gemma 4 E4B via LiteRT-LM) does the high-volume reading of the
// sources the user enables; the heavier reasoning goes to the user's choice: ChatGPT/Claude account, OpenRouter/API endpoint, or a larger local model
// (LM Studio / Ollama). Magic Reply, Summarize, Proofread and dictation have their own routes (OpenAI relay, Supadata, ElevenLabs) per the README/privacy policy.
// Price: free; "next 1,000 users keep Sentient free for life" (launch offer); AI provider charges are separate. AGPL-3.0 with commercial licensing (LICENSING.md).
// HQ: the YC page lists San Francisco (no country word); privacy policy, terms and team page name no address or country. Set US from the YC listing.
// Last upstream update: 2026-12-02 (last push; latest release 3.2.3 on 2026-11-27) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sentient-os',
  name: 'Sentient OS',
  categories: ['personal-assistants', 'computer-browser-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['LM Studio', 'Ollama', 'ChatGPT', 'Claude', 'OpenRouter', 'MCP clients'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // 8 GB RAM covers the built-in model (README); a larger local model needs more
  stars: 806, // GitHub API 2026-12-03
  addedDate: '2026-12-03',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'sentient-os.ai',
  storeLinks: {
    web: 'https://sentient-os.ai',
    github: 'https://github.com/Sentient-OS-Labs/sentient-os',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases checked 2026-12-03: release 3.2.3 (2026-11-27) attaches SentientOS-3.2.3.dmg; sentient-os.ai/download redirects to it; README also lists brew install --cask sentient-os-labs/tap/sentient-os. Apple silicon (M1+), macOS 15.4+.',
  tagline: {
    en: 'Open-source Mac AI that reads your notes, mail and files with a built-in on-device model, then drafts replies and handles tasks; you choose a local or hosted model for the heavier work.',
    de: 'Quelloffene Mac-KI, die Notizen, Mails und Dateien mit einem eingebauten On-Device-Modell liest, Antworten entwirft und Aufgaben übernimmt; für die schwerere Arbeit wählen Sie ein lokales oder gehostetes Modell.',
    fr: 'IA open source pour Mac qui lit vos notes, e-mails et fichiers avec un modèle intégré sur l’appareil, rédige des réponses et prend en charge des tâches ; pour le travail plus lourd, vous choisissez un modèle local ou hébergé.',
    ja: '内蔵のオンデバイスモデルでメモ・メール・ファイルを読み取り、返信の下書きやタスクの代行を行う、オープンソースのMac向けAI。負荷の高い処理にはローカルまたはホスト型モデルを選べます。',
    zh: '开源 Mac AI：内置端侧模型读取你的笔记、邮件和文件，起草回复并代办任务；较重的工作可自选本地或托管模型。',
    es: 'IA de código abierto para Mac que lee tus notas, correos y archivos con un modelo integrado en el dispositivo, redacta respuestas y se encarga de tareas; para el trabajo más pesado eliges un modelo local o alojado.',
    pt: 'IA de código aberto para Mac que lê suas notas, e-mails e arquivos com um modelo integrado no dispositivo, redige respostas e cuida de tarefas; para o trabalho mais pesado você escolhe um modelo local ou hospedado.',
    ar: 'ذكاء اصطناعي مفتوح المصدر لنظام Mac يقرأ ملاحظاتك وبريدك وملفاتك بنموذج مدمج على الجهاز، ويصيغ الردود وينجز المهام؛ وللأعمال الأثقل تختار نموذجًا محليًا أو مستضافًا.',
    ko: '내장 온디바이스 모델로 메모·메일·파일을 읽고 답장 초안과 작업을 처리하는 오픈소스 Mac AI입니다. 더 무거운 작업에는 로컬 또는 호스팅 모델을 직접 선택합니다.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.ycombinator.com/companies/sentient-os', // YC listing says San Francisco; privacy policy, terms and team page name no country
  mcpSupport: true,
  reviewSlug: 'sentient-os-review',
  pqReview: {
    date: '2026-12-03',
    version: '3.2.3',
    versionSourceUrl: 'https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3',
  },
  compare: { localLlm: true, voice: true },
  lastVerifiedDate: '2026-12-03',
  lastUpstreamUpdate: '2026-12-02',
  lastUpstreamUpdateSource: 'https://github.com/Sentient-OS-Labs/sentient-os',
}
