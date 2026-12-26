// Local AI App Directory — RWKV App (layer: local chat app for RWKV models on phones and computers; store name "RWKV Chat")
// Added 2026-12-25 (intake round b21). NOT hands-on tested. Review: rwkv-app-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: rwkv.halowang.cloud, GitHub README of RWKV-APP/RWKV_APP (branch dev), release 4.9.4+769 (2026-12-18, asset list with sizes), App Store listing id6740192639 (free, iOS 16.0+, version 4.9.4 released 2026-12-18).
// Local vs cloud (maker statements, attributed in the review): local-first, models downloaded from Hugging Face, chat then runs on the device -> local.
// Prices: free (Apache-2.0); no storefront prices. HQ: no privacy policy or impressum read; App Store seller line is not an accepted source -> no flag.
// Last upstream update: 2026-12-18 (GitHub release 4.9.4+769, App Store version date matches) -> NOT stale. Default-branch commits to 2026-12-13 not used as the date.
// Category compare: no compare block (compare-schema.ts does not list this app by name). Roundup step 4b: has iOS and Android builds and is a local chat app -> iPhone and Android roundups should add it (shared files, not edited by this writer).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rwkv-app',
  name: 'RWKV App',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // README and product page: local-first; models are downloaded from Hugging Face, then chat runs on the device
  platforms: ['android', 'ios', 'win', 'mac', 'linux'], // release 4.9.4+769 assets (APK, Windows x64 and ARM64, macOS DMG, Linux AppImage) and the App Store listing
  worksWith: null,
  engine: 'builtin', // RWKV models run inside the app
  license: 'Apache 2.0', // GitHub API (gh api), 2026-12-25
  price: 'free', // App Store listing: free
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README warns devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly; no RAM or disk figures stated
  stars: 142, // GitHub API (gh api), 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'rwkv.halowang.cloud',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/id6740192639',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.rwkvzone.chat',
    github: 'https://github.com/RWKV-APP/RWKV_APP',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the App Store and Google Play list the app (store name RWKV Chat), and the 4.9.4+769 release page lists an APK (287 MB), Windows x64 setup (512 MB), Windows ARM64 setup (69 MB), macOS DMG (64 MB) and Linux AppImage (57 MB); no terminal step; models are downloaded inside the app.',
  tagline: {
    en: 'Free Apache-2.0 local chat app for RWKV models on Android, iOS, Windows, Mac and Linux; the README calls it an early-stage experimental version',
    de: 'Kostenlose lokale Chat-App unter Apache-2.0 für RWKV-Modelle auf Android, iOS, Windows, Mac und Linux; laut README eine experimentelle Version im frühen Stadium',
    fr: "Appli de chat locale gratuite sous Apache-2.0 pour modèles RWKV sur Android, iOS, Windows, Mac et Linux ; le README la dit expérimentale et à un stade précoce",
    ja: 'Android、iOS、Windows、Mac、Linuxで RWKVモデルを動かす無料のApache-2.0ローカルチャットアプリ。READMEは初期段階の実験的バージョンと説明',
    zh: '在 Android、iOS、Windows、Mac 和 Linux 上运行 RWKV 模型的免费 Apache-2.0 本地聊天应用；README 称其为早期阶段的实验版本',
    es: 'App de chat local gratuita con licencia Apache-2.0 para modelos RWKV en Android, iOS, Windows, Mac y Linux; el README la llama versión experimental en fase inicial',
    pt: 'App de chat local gratuito com licença Apache-2.0 para modelos RWKV no Android, iOS, Windows, Mac e Linux; o README o chama de versão experimental em fase inicial',
    ar: 'تطبيق دردشة محلي مجاني بترخيص Apache-2.0 لنماذج RWKV على Android وiOS وWindows وMac وLinux؛ يصفه README بنسخة تجريبية في مرحلة مبكرة',
    ko: 'Android, iOS, Windows, Mac, Linux에서 RWKV 모델을 실행하는 무료 Apache-2.0 로컬 채팅 앱. README는 초기 단계의 실험적 버전이라고 설명',
  },
  reviewSlug: 'rwkv-app-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.9.4',
    versionSourceUrl: 'https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769',
  },
  verdict: 'Best for RWKV enthusiasts who want the project\'s own free app on a phone or computer and accept an early-stage release; limited by an experimental status, a device warning for larger models on older iPhones, no privacy policy read and speed, quality and privacy claims that were not tested.',
  compare: { builtInEngine: true, voice: true, offline: true, modelDownloads: true, visionInput: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // GitHub release 4.9.4+769, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769',
}
