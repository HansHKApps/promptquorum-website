// Local AI App Directory — Quobi (free hold-to-talk dictation app with local speech and cleanup models)
// Added 2026-12-25 (intake round 24; facts read 2026-12-26). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Sources read 2026-12-26: quobi.ai (home, /privacy; robots.txt read first), github.com/Quobi-AI/Quobi (README, releases v0.3.1 and v0.2.0, issues, commits).
// HQ: the website and privacy page name only "Quobi" (contact privacy@quobi.ai), no legal entity, address or country -> hqCountry unset.
// Last upstream update: v0.3.1 release 2026-12-24 (Linux only; the Windows installer is still v0.2.0, published 2026-10-01) -> NOT stale (3-month rule).
// Compare block filled: Speech-to-text segment (subs speech-to-text/dictation).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'quobi',
  name: 'Quobi',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  exposesApi: true, // v0.3.0 dictation API on Linux (README, docs/INTEGRATION.md)
  locality: 'local', // README + privacy page: speech and cleanup run on the device; optional cloud transcription is off by default
  platforms: ['linux', 'win'],
  worksWith: ['NVIDIA Parakeet', 'llama.cpp', 'sherpa-onnx'],
  engine: 'builtin',
  license: 'AGPL-3.0 (app); Apache-2.0 (Quill cleanup models)', // README, commercial license available for closed-source use
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: speech runs on CPU, cleanup via Vulkan on any GPU or CPU; no RAM figure published
  stars: 26, // GitHub API 2026-12-26 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'www.quobi.ai',
  storeLinks: {
    web: 'https://www.quobi.ai',
    github: 'https://github.com/Quobi-AI/Quobi',
  },
  installEffort: 'installer',
  installOn: ['linux', 'win'],
  installEvidence: 'Checked 2026-12-26: GitHub release v0.3.1 ships Quobi-x86_64.AppImage (Linux, glibc 2.44+ per release notes, chmod +x and run) and release v0.2.0 ships Quobi_0.2.0_x64-setup.exe (Windows); no terminal build step except on older Linux distributions',
  tagline: {
    en: 'Free dictation app for Linux and Windows that types cleaned-up text at your cursor using speech and cleanup models that run on your own computer; the newest build is Linux-only',
    de: 'Kostenlose Diktier-App für Linux und Windows, die bereinigten Text am Cursor tippt, mit Sprach- und Bereinigungsmodellen auf Ihrem eigenen Rechner; der neueste Build gilt nur für Linux',
    fr: "Appli de dictée gratuite pour Linux et Windows qui saisit un texte nettoyé au curseur avec des modèles de voix et de nettoyage exécutés sur votre propre ordinateur ; le build le plus récent est réservé à Linux",
    ja: '自分のパソコン上で動く音声認識・整形モデルで、整えたテキストをカーソル位置に入力するLinux・Windows向けの無料音声入力アプリ。最新ビルドはLinux専用',
    zh: '面向 Linux 和 Windows 的免费听写应用，用运行在你自己电脑上的语音和清理模型把整理好的文字输入到光标处；最新构建仅限 Linux',
    es: 'App de dictado gratuita para Linux y Windows que escribe texto depurado en el cursor con modelos de voz y de limpieza que se ejecutan en tu propio ordenador; el build más reciente es solo para Linux',
    pt: 'App de ditado gratuito para Linux e Windows que digita texto limpo no cursor com modelos de voz e de limpeza que rodam no seu próprio computador; o build mais recente é só para Linux',
    ar: 'تطبيق إملاء مجاني للينكس وويندوز يكتب نصًا منظَّفًا عند المؤشر بنماذج كلام وتنظيف تعمل على حاسوبك؛ أحدث بناء للينكس فقط',
    ko: '내 컴퓨터에서 도는 음성·정리 모델로 다듬은 텍스트를 커서 위치에 입력하는 Linux·Windows용 무료 받아쓰기 앱. 최신 빌드는 Linux 전용',
  },
  compare: { languages: 25, cpuUsable: true, apiServer: true },
  mcpSupport: false,
  reviewSlug: 'quobi-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.3.1',
    versionSourceUrl: 'https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1',
  },
  verdict: 'Best for Linux users on a current rolling-release distribution who want free hold-to-talk dictation with local speech and cleanup models; limited by a very recent glibc requirement, a Windows installer two releases behind, no Mac build and privacy and accuracy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-24', // v0.3.1 release published 2026-12-24, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/Quobi-AI/Quobi/releases/tag/v0.3.1',
}
