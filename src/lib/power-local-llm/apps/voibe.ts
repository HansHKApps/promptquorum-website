// Local AI App Directory — Voibe (Essence AI Ltd): dictation and meeting-notes app for Mac and Windows.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: voibe-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: getvoibe.com home (pricing + FAQ), /release-notes, /privacy, /terms (updated 2026-12-23), /cloud-ai-privacy.
// Local only on Apple Silicon Macs in on-device mode; Windows dictation and all meeting notes use the cloud -> hybrid.
// HQ: Essence AI Ltd, registered in England and Wales (privacy policy and terms) -> GB.
// Last upstream update: 2026-12-23 (Mac 3.3.2, Windows 2.3.1 release notes) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voibe',
  name: 'Voibe',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Cursor', 'VS Code', 'Windsurf', 'Claude', 'ChatGPT'], // Developer Mode and Meeting MCP
  engine: 'builtin', // ships on-device Whisper models on Apple Silicon
  license: 'Proprietary (closed source)',
  price: 'paid', // Dictation $99/yr or $199 lifetime; Work $149/yr; 30-day free trial (getvoibe.com 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // on-device mode needs an Apple Silicon Mac (M1+); no RAM figure stated
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'getvoibe.com',
  storeLinks: { web: 'https://www.getvoibe.com' },
  installEffort: 'installer',
  installEvidence: 'getvoibe.com links downloads.tryvoibe.com voibe.dmg (Mac) and VoibeSetup.exe (Windows); checked 2026-12-25 (files not downloaded)',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.getvoibe.com/privacy/',
  tagline: {
    en: 'Dictation and meeting-notes app for Mac and Windows; fully on-device dictation only on Apple Silicon Macs, cloud mode otherwise; paid with a 30-day trial',
    de: 'Diktat- und Meeting-Notizen-App für Mac und Windows; vollständig lokales Diktat nur auf Apple-Silicon-Macs, sonst Cloud-Modus; kostenpflichtig mit 30 Tagen Test',
    fr: 'Appli de dictée et de notes de réunion pour Mac et Windows ; dictée entièrement locale seulement sur Mac Apple Silicon, mode cloud sinon ; payante, essai de 30 jours',
    ja: 'Mac・Windows向けの音声入力と会議メモアプリ。完全なローカル音声入力はApple Silicon Macのみで、他はクラウドモード。有料、30日間の無料体験あり',
    zh: '适用于 Mac 和 Windows 的听写与会议纪要应用；完全本地听写仅限 Apple Silicon Mac，其他情况使用云端模式；付费，可免费试用 30 天',
    es: 'App de dictado y notas de reuniones para Mac y Windows; dictado totalmente local solo en Mac con Apple Silicon, en lo demás modo nube; de pago con 30 días de prueba',
    pt: 'App de ditado e notas de reunião para Mac e Windows; ditado totalmente local só em Macs com Apple Silicon, nos demais modo nuvem; paga, com teste de 30 dias',
    ar: 'تطبيق للإملاء وملاحظات الاجتماعات على Mac وWindows؛ الإملاء المحلي الكامل على أجهزة Mac بمعالج Apple Silicon فقط، وغير ذلك عبر السحابة؛ مدفوع مع تجربة 30 يومًا',
    ko: 'Mac·Windows용 받아쓰기 및 회의 노트 앱. 완전 로컬 받아쓰기는 Apple Silicon Mac에서만 되고 그 외에는 클라우드 모드. 유료, 30일 무료 체험',
  },
  reviewSlug: 'voibe-review',
  pqReview: { date: '2026-12-25', version: '3.3.2', versionSourceUrl: 'https://www.getvoibe.com/release-notes/' },
  compare: { languages: 100, realtime: true, speakerLabels: true }, // "100+ languages" (home); Live Dictation is Mac-only; speaker labels are part of cloud meeting notes
  verdict: 'Best for Apple Silicon Mac owners who want offline dictation in any app and accept a paid plan; limited by cloud-only dictation on Windows, cloud processing for meeting notes, closed source and accuracy that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://www.getvoibe.com/release-notes/',
}
