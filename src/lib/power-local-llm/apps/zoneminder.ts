// Local AI App Directory — ZoneMinder (layer: open-source camera recorder with an optional local detection add-on)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against zoneminder.readthedocs.io, zmeventnotificationng.readthedocs.io and github.com/ZoneMinder
// (README, releases 1.38.0/1.38.5/1.38.6, advisories, zmdockerfiles, zmeventnotificationNg). zoneminder.com answered with a bot
// challenge and was not read (website per the repo's homepage field). No HQ flag: privacy policy / impressum not readable.
// Local AI scope: not in the core; the same GitHub organization maintains the detection add-on and ships -es Docker images with it.
// Last upstream update: commits on master 2026-12-25; release 1.38.6 (2026-10-05) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zoneminder',
  name: 'ZoneMinder',
  categories: ['security-cameras-nvr'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['linux', 'selfhosted'],
  worksWith: null,
  engine: 'external',
  license: 'GPL-2.0',
  price: 'free',
  hardware: null,
  stars: 6008,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'zoneminder.com',
  storeLinks: { web: 'https://zoneminder.com', github: 'https://github.com/ZoneMinder/zoneminder' },
  installEffort: 'terminal-setup',
  installEvidence: 'readthedocs install guide: distribution packages or docker compose (git clone, edit .env, up); detection needs -es image plus pyzm-serve profile; checked 2026-12-25',
  tagline: {
    en: 'Open-source Linux camera recorder; local AI object detection comes from a separate add-on',
    de: 'Quelloffener Kamerarekorder für Linux; lokale KI-Objekterkennung kommt als separates Zusatzmodul',
    fr: 'Enregistreur de caméras open source pour Linux ; la détection par IA locale est un module à part',
    es: 'Grabador de cámaras de código abierto para Linux; la detección con IA local es un añadido aparte',
    pt: 'Gravador de câmeras de código aberto para Linux; a detecção com IA local é um complemento separado',
    ja: 'Linux向けオープンソースのカメラ録画ソフト。ローカルAIの物体検出は別途追加します',
    zh: 'Linux 开源摄像头录像软件；本地 AI 目标检测需另装附加组件',
    ar: 'مسجّل كاميرات مفتوح المصدر لـLinux؛ كشف الأجسام بالذكاء الاصطناعي المحلي إضافة منفصلة',
    ko: 'Linux용 오픈소스 카메라 녹화 소프트웨어. 로컬 AI 객체 감지는 별도 추가 구성입니다',
  },
  reviewSlug: 'zoneminder-review',
  pqReview: { date: '2026-12-25', version: '1.38.6', versionSourceUrl: 'https://github.com/ZoneMinder/zoneminder/releases/tag/1.38.6' },
  compare: { recording: true },
  verdict: 'Best for Linux users who want a long-running open-source camera recorder and can administer it; AI object detection is a separate add-on with its own setup, and the 1.38 Docker guide says authentication starts switched off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/ZoneMinder/zoneminder/commits/master',
}
