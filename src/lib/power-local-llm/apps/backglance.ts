// Local AI App Directory — Backglance (layer: desktop screen-time tracker; local AI reports by default, optional cloud API and cloud sync)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from backglance.kyosweb.com (home, docs: ai-configuration, ai-summary-and-chat, privacy-setting, cloud-sync-and-device-management,
// data-management, resource-usage, activity-record, screen-memory-search) and the GitHub repository Tomotsugu-dev/Backglance (README, release v0.14.3
// published 2026-12-23 with Windows .exe, universal .dmg, .deb and .rpm assets, GPL-3.0, open issue 245). robots.txt of the site has no Disallow rule. No hands-on test.
// HQ: no privacy policy or imprint on the site (/privacy, /terms, /imprint return 404); footer says "Backglance contributors" -> no flag.
// Last upstream update: 2026-12-23 (release v0.14.3) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'backglance',
  name: 'Backglance',
  categories: ['personal-assistants', 'local-search'],
  interfaces: ['desktop'],
  locality: 'local', // docs: data stays on the computer by default and AI defaults to a local model; cloud API and cloud sync are optional and off by default
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['OpenAI-compatible APIs', 'OpenRouter', 'DeepSeek', 'Google Drive', 'WebDAV', 'Nextcloud', 'Hugging Face'], // cloud provider presets and sync targets per the AI configuration and cloud sync docs
  engine: 'builtin', // the app downloads and manages its own local AI engine (matched to Metal or CUDA) and loads GGUF models
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs give no model sizes; app-only footprint is the maker's own measurement (0.14.1)
  stars: 332, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'backglance.kyosweb.com',
  storeLinks: {
    web: 'https://backglance.kyosweb.com/',
    github: 'https://github.com/Tomotsugu-dev/Backglance',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v0.14.3 ships Backglance_0.14.3_x64-setup.exe, Backglance_0.14.3_universal.dmg, Backglance_0.14.3_amd64.deb and Backglance-0.14.3-1.x86_64.rpm; the website download buttons point to the same release (Windows installer not signed)',
  tagline: {
    en: 'Free, local-first screen-time tracker that records app use and writes daily and weekly reports with a local AI model; the optional cloud AI receives app names and window titles',
    de: 'Kostenloser Bildschirmzeit-Tracker, lokal zuerst: erfasst die App-Nutzung und schreibt Tages- und Wochenberichte mit einem lokalen KI-Modell; die optionale Cloud-KI erhält App-Namen und Fenstertitel',
    fr: 'Suivi gratuit du temps d’écran, local d’abord : enregistre l’usage des applications et rédige des rapports quotidiens et hebdomadaires avec un modèle d’IA local ; l’IA cloud optionnelle reçoit noms d’applications et titres de fenêtre',
    ja: 'ローカル優先の無料スクリーンタイム記録アプリ。アプリの使用を記録し、ローカルAIモデルで日報・週報を作成します。任意のクラウドAIにはアプリ名とウィンドウタイトルが送られます',
    zh: '本地优先的免费屏幕使用时间记录应用，记录应用使用情况，并用本地 AI 模型生成日报和周报；可选的云端 AI 会收到应用名称和窗口标题',
    es: 'Medidor gratuito de tiempo de pantalla, local primero: registra el uso de aplicaciones y redacta informes diarios y semanales con un modelo de IA local; la IA en la nube opcional recibe nombres de apps y títulos de ventana',
    pt: 'Medidor gratuito de tempo de tela, local primeiro: registra o uso de aplicativos e escreve relatórios diários e semanais com um modelo de IA local; a IA na nuvem opcional recebe nomes de apps e títulos de janela',
    ar: 'متتبّع مجاني لوقت الشاشة يعمل محليًا أولًا: يسجّل استخدام التطبيقات ويكتب تقارير يومية وأسبوعية بنموذج ذكاء اصطناعي محلي؛ ويتلقى الذكاء السحابي الاختياري أسماء التطبيقات وعناوين النوافذ',
    ko: '로컬 우선 무료 화면 사용 시간 기록 앱으로, 앱 사용을 기록하고 로컬 AI 모델로 일간·주간 보고서를 작성합니다. 선택형 클라우드 AI는 앱 이름과 창 제목을 받습니다',
  },
  // Comparison attributes (personal-assistants segment): README and AI configuration docs read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true },
  reviewSlug: 'backglance-review',
  pqReview: { date: '2026-12-25', version: '0.14.3', versionSourceUrl: 'https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3' },
  verdict: 'For people who want an automatic record of where their computer time goes and will download a local AI engine for reports; keep cloud AI and cloud sync off unless app names, window titles and the activity timeline may leave the machine, and expect an unsigned Windows installer.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/Tomotsugu-dev/Backglance/releases/tag/v0.14.3',
}
