// Local AI App Directory — LettuceAI by the LettuceAI project (layer: roleplay and character-chat app, Tauri, BYOK providers or local llama.cpp)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against lettuceai.app (robots.txt allows all), www.lettuceai.app (privacy, terms, docs, docs/discovery) and github.com/LettuceAI/app
// (README, CONTRIBUTING, releases desktop/android 2.2.7 stable, dev-34 pre-release 2026-12-25, commits on main 2026-12-25).
// Content rules (owner check, reject if minors in sexual contexts): none found in the app's own rules or features; terms require 18+, user is responsible for
// sexual/explicit content, Pure Mode default Standard blocks NSFW; third-party Discovery cards (Character Tavern) not reviewed -> stated in the review.
// HQ: privacy policy and terms name no country (Gmail contact) -> no flag (not clear).
// Last upstream update: pre-release dev-34 and commits on main 2026-12-25; latest stable 2.2.7 on 2026-11-13 -> NOT stale (3-month rule).
// Compare block: none. The roleplay-companions segment in compare-schema.ts does not list LettuceAI by name.
// Android is an APK only (not on a store), so no store link; the iOS/Android roundup need is reported to the main session.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lettuceai',
  name: 'LettuceAI',
  categories: ['roleplay-companions'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // chats stored on device; messages go to the user's chosen provider (BYOK) or to a local model (built-in llama.cpp on desktop, Ollama/LM Studio)
  platforms: ['android', 'win', 'mac', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenRouter', 'SillyTavern cards'],
  engine: 'both', // built-in llama.cpp on desktop plus external Ollama / LM Studio / OpenAI-compatible APIs
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // CPU, Vulkan, Metal and CUDA builds; no RAM floor stated
  stars: 175,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'image', 'audio'],
  url: 'lettuceai.app',
  storeLinks: {
    web: 'https://lettuceai.app',
    github: 'https://github.com/LettuceAI/app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release desktop-release-2.2.7 lists lettuceai-windows-x64-cpu-setup.exe (about 30 MB), macos-arm64-cpu.dmg (about 52 MB) and Linux .deb files; android-release-2.2.7 lists android-universal-release.apk (about 380 MB); the app is not on the Play Store; files not downloaded',
  tagline: {
    en: 'Free AGPL-3.0 roleplay and character-chat app for Android, Windows, macOS and Linux with memory, lorebooks and group chats; local models or your own API key',
    de: 'Kostenlose Rollenspiel- und Charakter-Chat-App unter AGPL-3.0 für Android, Windows, macOS und Linux mit Gedächtnis, Lorebooks und Gruppenchats; lokale Modelle oder eigener API-Schlüssel',
    fr: "Application gratuite AGPL-3.0 de jeu de rôle et de chat avec personnages pour Android, Windows, macOS et Linux, avec mémoire, lorebooks et chats de groupe ; modèles locaux ou votre clé API",
    ja: '記憶、ロアブック、グループチャットを備えた、Android・Windows・macOS・Linux向けのAGPL-3.0無料ロールプレイ／キャラクターチャットアプリ。ローカルモデルか自分のAPIキーで動作',
    zh: '免费的 AGPL-3.0 角色扮演与角色聊天应用，支持 Android、Windows、macOS 和 Linux，带记忆、设定集和群聊；可用本地模型或自备 API 密钥',
    es: 'App gratuita AGPL-3.0 de rol y chat con personajes para Android, Windows, macOS y Linux con memoria, lorebooks y chats de grupo; modelos locales o tu propia clave de API',
    pt: 'App gratuito AGPL-3.0 de roleplay e chat com personagens para Android, Windows, macOS e Linux com memória, lorebooks e chats em grupo; modelos locais ou sua própria chave de API',
    ar: 'تطبيق مجاني بترخيص AGPL-3.0 للعب الأدوار والدردشة مع الشخصيات على أندرويد وويندوز وماك ولينكس مع ذاكرة وكتب معرفة ومحادثات جماعية؛ نماذج محلية أو مفتاح API الخاص بك',
    ko: '기억, 로어북, 그룹 채팅을 갖춘 Android·Windows·macOS·Linux용 AGPL-3.0 무료 롤플레이·캐릭터 채팅 앱으로 로컬 모델 또는 내 API 키로 사용',
  },
  compare: { lorebooks: true, groupChats: true, },
  reviewSlug: 'lettuceai-review',
  pqReview: { date: '2026-12-25', version: '2.2.7', versionSourceUrl: 'https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7' },
  verdict: 'Best for adults who want a free roleplay app with long-term memory and group chats, using their own API key or a local model and checking the Pure Mode setting first; limited by the gap between the site\'s "no filters" wording and the Standard Pure Mode default, optional analytics, an Android build that exists only as an APK and unreviewed third-party Discovery cards.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // pre-release dev-34 published 2026-12-25; commits on main 2026-12-25; latest stable 2.2.7 on 2026-11-13
  lastUpstreamUpdateSource: 'https://github.com/LettuceAI/app/releases/tag/dev-34-fd13bc0',
}
