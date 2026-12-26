// Local AI App Directory — Whispering by Epicenter (layer: dictation)
// Added 2026-12-25 (batch app intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against github.com/EpicenterHQ/epicenter (root README, apps/whispering/README.md on main and at tag v7.11.0, release v7.11.0,
// LICENSE, commits, issue #2439). Official page epicenter.so/whispering/ is linked from the root README; that site's robots.txt bars Anthropic agents,
// so no fact here is taken from it. No privacy policy or impressum read: no HQ flag.
// Last upstream update: 2026-12-24 (commits to apps/whispering on main). The newest desktop installer is older: v7.11.0, 2025-12-27.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whispering',
  name: 'Whispering',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local models or a user-chosen cloud transcription / cleanup service
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Parakeet', 'Whisper'],
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4866,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'epicenter.so/whispering',
  storeLinks: {
    web: 'https://epicenter.so/whispering/',
    github: 'https://github.com/EpicenterHQ/epicenter',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v7.11.0 assets: Whispering_7.11.0_aarch64.dmg, x64-setup.exe, x64_en-US.msi, amd64.AppImage, amd64.deb, x86_64.rpm; read 2026-12-25',
  tagline: {
    en: 'Free, AGPL-licensed dictation app that turns a shortcut and your voice into pasted text, with local models or a cloud service you choose',
    de: 'Kostenlose Diktier-App unter AGPL, die per Tastenkürzel Sprache in eingefügten Text verwandelt, mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl',
    fr: 'Application de dictée gratuite sous AGPL qui transforme un raccourci et votre voix en texte collé, avec des modèles locaux ou un service cloud au choix',
    es: 'App de dictado gratuita con licencia AGPL que convierte un atajo y tu voz en texto pegado, con modelos locales o el servicio en la nube que elijas',
    pt: 'App de ditado gratuito com licença AGPL que transforma um atalho e sua voz em texto colado, com modelos locais ou um serviço na nuvem à sua escolha',
    ja: 'ショートカットと声で文章を貼り付けるAGPLの無料音声入力アプリ。ローカルモデルか、選んだクラウドサービスを利用',
    zh: '按快捷键说话即可粘贴文字的 AGPL 免费听写应用，可用本地模型或自选云服务',
    ar: 'تطبيق إملاء مجاني برخصة AGPL يحوّل اختصارًا وصوتك إلى نص ملصق، بنماذج محلية أو خدمة سحابية تختارها',
    ko: '단축키와 목소리로 텍스트를 붙여 넣는 AGPL 무료 받아쓰기 앱. 로컬 모델이나 선택한 클라우드 서비스를 사용',
  },
  reviewSlug: 'whispering-review',
  pqReview: {
    date: '2026-12-25',
    version: '7.11.0',
    versionSourceUrl: 'https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0',
  },
  // Comparison attributes: only what the README states for the released line; a missing key = not established.
  compare: {  },
  verdict: 'Best for people who want free dictation with a choice between local and cloud transcription; limited by a desktop installer from December 2025 that lags the documentation and by an open Linux crash report.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // newest commit to apps/whispering on main (GitHub API)
  lastUpstreamUpdateSource: 'https://github.com/EpicenterHQ/epicenter/commits/main/apps/whispering',
}
