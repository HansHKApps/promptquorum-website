// Local AI App Directory — Observer AI (layer: screen and camera watching micro-agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from observer-ai.com (home, privacy, terms, install.sh), github.com/Roy3838/Observer (README, releases, commits) and the App Store lookup id6758222050.
// HQ: US from the Terms of Service (governed by the laws of the United States).
// Last upstream update: 2026-12-23 (commit on main); release v3.4.2 (2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'observer-ai',
  name: 'Observer AI',
  categories: ['computer-browser-agents'],
  interfaces: ['desktop', 'web', 'mobile', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'web'],
  worksWith: ['Ollama', 'llama.cpp', 'vLLM'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1830,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'image', 'audio'],
  url: 'observer-ai.com',
  storeLinks: {
    web: 'https://observer-ai.com',
    github: 'https://github.com/Roy3838/Observer',
    appStore: 'https://apps.apple.com/us/app/observer-ai/id6758222050',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.observer.ai',
  },
  installEffort: 'installer',
  installEvidence: 'Release v3.4.2 assets: .dmg (aarch64, x64), x64-setup.exe, .msi, .AppImage, .deb, .rpm; App Store and Google Play listings linked; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://observer-ai.com/terms',
  tagline: {
    en: 'Small agents that watch your screen, camera or microphone and alert you, with local or hosted models',
    de: 'Kleine Agenten beobachten Bildschirm, Kamera oder Mikrofon und alarmieren Sie, mit lokalen oder gehosteten Modellen',
    fr: 'De petits agents observent écran, caméra ou micro et vous alertent, avec des modèles locaux ou hébergés',
    ja: '画面・カメラ・マイクを見張って通知する小型エージェント。ローカルかホスト型のモデルを利用',
    zh: '观察屏幕、摄像头或麦克风并发出提醒的小型智能体,可用本地或托管模型',
    es: 'Pequeños agentes que vigilan pantalla, cámara o micrófono y te avisan, con modelos locales o alojados',
    pt: 'Pequenos agentes que observam tela, câmera ou microfone e avisam você, com modelos locais ou hospedados',
    ar: 'وكلاء صغيرة تراقب الشاشة أو الكاميرا أو الميكروفون وتنبهك، بنماذج محلية أو مستضافة',
    ko: '화면·카메라·마이크를 지켜보다 알려 주는 작은 에이전트, 로컬 또는 호스팅 모델 사용',
  },
  reviewSlug: 'observer-ai-review',
  pqReview: { date: '2026-12-25', version: '3.4.2', versionSourceUrl: 'https://github.com/Roy3838/Observer/releases/tag/v3.4.2' },
  verdict: 'For people who want a watcher for screen or camera that can run a local model; plan around the free alert limits and read the privacy terms before using hosted models.',
  compare: { localLlm: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/Roy3838/Observer/commits/main',
}
