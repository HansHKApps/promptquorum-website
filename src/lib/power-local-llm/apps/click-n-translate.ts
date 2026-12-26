// Local AI App Directory — Click'n'Translate (layer: screen translator and OCR for games and apps; on-device OCR, online engines by default, offline Argos Translate and Hy-MT models after a download, so hybrid)
// Added 2026-12-25 (intake round b21). NOT hands-on tested. Review: click-n-translate-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: translate.clickn.dev (/en/ and /en/how-it-works/), GitHub README of jabrailkhalil/clickntranslate, release page v1.8.3 (1 December 2026, asset list with sizes),
// docs/PRIVACY.md (effective 2026-10-24; publisher "Jabrail Digital"; no address or country), clickn.dev/en/privacy (website analytics only, copyright line "Jabrail Khalilov"; no country).
// Local vs cloud (maker statements, attributed in the review): OCR runs on the device (Windows OCR, Apple Vision, Tesseract); online engines (Google Translate without a key, MyMemory, Lingva, LibreTranslate instances, own API keys)
// receive the text; with image input on a vision API the selected image is sent; Argos Translate and Hy-MT translate on the device after their packages are downloaded. -> hybrid.
// Prices: free; no storefront prices. HQ: none stated in the policy or website privacy page, so no flag.
// Last upstream update: 2026-12-01 (GitHub release v1.8.3) -> NOT stale (3-month rule). Default-branch commits continue to 2026-12-22 (README and community-ranking work), not used as the date.
// Category compare: the translation segment in compare-schema.ts does not list this app by name, so no compare block. Roundup step 4b: Android build exists but it is a screen translator, not an LLM chat app, so no roundup entry needed.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'click-n-translate',
  name: "Click'n'Translate",
  categories: ['translation', 'ocr-document-parsing'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // OCR on the device; text goes to the online engine you pick (Google Translate works without a key); offline Argos Translate and Hy-MT after a model download
  platforms: ['win', 'mac', 'linux', 'android'], // Windows 10/11 x64, macOS 13.4+ (Apple Silicon and Intel), Linux x86_64, Android 8.0+ ARM64 (README, product page)
  worksWith: ['Argos Translate', 'Hy-MT', 'Google Translate', 'LibreTranslate', 'OpenAI', 'Gemini', 'Anthropic', 'DeepL'], // desktop privacy policy: engines and user-configured API connections
  engine: 'both', // offline Argos Translate and Hy-MT models are downloaded inside the app; external engines and API keys are optional
  license: 'GPL-3.0', // LICENSE file and GitHub API (gh api, 2026-12-25)
  price: 'free', // product page: free, no account, no ads; external API providers may charge
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no CPU, RAM or disk requirement stated for the desktop builds
  stars: 148, // GitHub API (gh api), 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'phone'],
  url: 'translate.clickn.dev',
  storeLinks: {
    web: 'https://translate.clickn.dev/en/',
    github: 'https://github.com/jabrailkhalil/clickntranslate',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the v1.8.3 release page lists Click-n-Translate-1.8.3-windows-x64-installer.exe (220 MB), macos-arm64.dmg (217 MB), macos-x86_64.dmg (268 MB), linux-x86_64.AppImage (343 MB) and ClicknTranslate-1.8.3-arm64.apk (64 MB); no terminal step; Windows and Mac builds are self-signed and the Mac app is not notarized.',
  tagline: {
    en: 'Free GPL-3.0 screen translator and OCR for games and apps on Windows, Mac, Linux and Android; OCR runs on your device, offline translation needs a downloaded Argos Translate or Hy-MT model',
    de: 'Kostenloser GPL-3.0-Bildschirmübersetzer mit OCR für Spiele und Apps unter Windows, Mac, Linux und Android; die OCR läuft auf dem Gerät, Offline-Übersetzung braucht ein heruntergeladenes Argos-Translate- oder Hy-MT-Modell',
    fr: "Traducteur d'écran gratuit sous GPL-3.0 avec OCR pour jeux et applis sous Windows, Mac, Linux et Android ; l'OCR s'exécute sur l'appareil, la traduction hors ligne exige un modèle Argos Translate ou Hy-MT téléchargé",
    ja: 'ゲームやアプリ向けの無料GPL-3.0画面翻訳・OCRツール（Windows、Mac、Linux、Android）。OCRは端末上で動作し、オフライン翻訳にはArgos TranslateまたはHy-MTモデルのダウンロードが必要',
    zh: '适用于 Windows、Mac、Linux 和 Android 的免费 GPL-3.0 游戏与应用屏幕翻译及 OCR 工具；OCR 在设备上运行，离线翻译需下载 Argos Translate 或 Hy-MT 模型',
    es: 'Traductor de pantalla gratuito con OCR (GPL-3.0) para juegos y apps en Windows, Mac, Linux y Android; el OCR se ejecuta en tu dispositivo y la traducción sin conexión exige descargar un modelo de Argos Translate o Hy-MT',
    pt: 'Tradutor de tela gratuito com OCR (GPL-3.0) para jogos e apps no Windows, Mac, Linux e Android; o OCR roda no seu dispositivo e a tradução offline exige baixar um modelo Argos Translate ou Hy-MT',
    ar: 'مترجم شاشة مجاني مع OCR بترخيص GPL-3.0 للألعاب والتطبيقات على Windows وMac وLinux وAndroid؛ يعمل OCR على جهازك، والترجمة دون اتصال تتطلب تنزيل نموذج Argos Translate أو Hy-MT',
    ko: 'Windows, Mac, Linux, Android에서 게임과 앱을 번역하는 무료 GPL-3.0 화면 번역·OCR 도구. OCR은 기기에서 실행되며 오프라인 번역에는 Argos Translate 또는 Hy-MT 모델 다운로드가 필요',
  },
  reviewSlug: 'click-n-translate-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.8.3',
    versionSourceUrl: 'https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3',
  },
  verdict: "Best for people who want a free on-screen translator for games, images and apps and will check the engine setting before translating private text; limited by offline engines that need a separate download of unstated size, self-signed Windows and Mac builds and accuracy, offline and game-compatibility claims PromptQuorum could not check.",
  compare: { localEngine: true, games: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-01', // GitHub release v1.8.3, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/jabrailkhalil/clickntranslate/releases/tag/v1.8.3',
}
