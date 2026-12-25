// Local AI App Directory — Mimvox by Taras Hevlich / tarpetos (layer: local voice cloning and text-to-speech desktop app)
// Added 2026-12-25. Not hands-on tested; no maker outreach; no founder badge. Review: mimvox-review.
// Sources read 2026-12-25: github.com/tarpetos/mimvox (README, DISCLAIMER, LICENSE, COMMERCIAL-LICENSE, THIRD_PARTY_NOTICES, docs/usage.md,
// releases, commits, issue 310), hevlich.com/mimvox, /mimvox/commercial, /mimvox/privacy, hevlich.com/privacy.
// Source is PolyForm Noncommercial (source-available); paid work needs a licence (USD 29 plus tax once).
// HQ: Czech Republic (privacy policy: responsible person at a Prague address). Last upstream update 2026-12-25 (commit on master) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mimvox',
  name: 'Mimvox',
  categories: ['voice-cloning', 'text-to-speech', 'subtitles-dubbing'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true,
  locality: 'local',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Claude Desktop', 'Claude Code', 'OpenAI client libraries', 'Docker'],
  engine: 'builtin',
  license: 'PolyForm Noncommercial 1.0.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 2756,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hevlich.com/mimvox',
  storeLinks: {
    web: 'https://hevlich.com/mimvox/',
    github: 'https://github.com/tarpetos/mimvox',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.13.3 (2026-12-20), read 2026-12-25: x64-setup.exe, aarch64.dmg, x86_64.AppImage, amd64.deb; docs/usage.md says setup runs in the app window with no terminal; installers are not signed with a paid certificate',
  mcpSupport: true,
  hqCountry: 'CZ',
  hqCountrySource: 'https://hevlich.com/mimvox/privacy',
  tagline: {
    en: 'Desktop app that clones your own voice locally for speech, audiobooks and video dubbing; free for personal use, paid licence for commercial work',
    de: 'Desktop-App, die Ihre eigene Stimme lokal klont, für Sprachausgabe, Hörbücher und Videovertonung; privat kostenlos, für kommerzielle Arbeit kostenpflichtige Lizenz',
    fr: 'Application de bureau qui clone votre propre voix en local pour la lecture, les livres audio et le doublage ; gratuite en usage personnel, licence payante pour un usage commercial',
    ja: '自分の声をローカルで複製して読み上げ、オーディオブック、動画の吹き替えに使うデスクトップアプリ。個人利用は無料、商用は有料ライセンス',
    zh: '在本地克隆你自己声音的桌面应用，可用于朗读、有声书和视频配音；个人使用免费，商业用途需付费许可',
    es: 'Aplicación de escritorio que clona tu propia voz en local para locución, audiolibros y doblaje; gratis para uso personal, con licencia de pago para trabajo comercial',
    pt: 'App de desktop que clona sua própria voz localmente para narração, audiolivros e dublagem; grátis para uso pessoal, com licença paga para trabalho comercial',
    ar: 'تطبيق مكتبي يستنسخ صوتك محليًا للقراءة والكتب الصوتية ودبلجة الفيديو؛ مجاني للاستخدام الشخصي وبترخيص مدفوع للعمل التجاري',
    ko: '내 목소리를 로컬에서 복제해 낭독, 오디오북, 영상 더빙에 쓰는 데스크톱 앱. 개인 사용은 무료, 상업 작업은 유료 라이선스',
  },
  reviewSlug: 'mimvox-review',
  pqReview: { date: '2026-12-25', version: '0.13.3', versionSourceUrl: 'https://github.com/tarpetos/mimvox/releases/tag/v0.13.3' },
  compare: { languages: 70, voiceCloning: true, streaming: true, cpuUsable: true, apiServer: true },
  verdict: 'Best for people who want to clone their own voice locally for personal narration, audiobooks or dubbing on a capable computer; limited by a commercial mode that excludes the 70-language voice model, marked output, unsigned installers and a project that is only weeks old.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/tarpetos/mimvox/commits/master',
}
