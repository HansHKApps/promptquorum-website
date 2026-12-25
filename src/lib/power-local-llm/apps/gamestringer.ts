// Local AI App Directory — GameStringer (gamestringer.ai): desktop app that translates video games with AI (layer: desktop app, translation; hybrid: Ollama / LM Studio on the user's PC or cloud providers)
// Added 2026-12-24 at the owner's request (list entry gamestringer.ai). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-24:
// - gamestringer.ai (home page, Italian default; footer links GitHub, Releases, Discussions, docs/LEGAL.md, DMCA page, Ko-fi): "translate video games with AI", global choice of translating with AI on
//   your computer or in the cloud with per-game override, Ollama row "Privacy totale, zero costi API", FAQ "the first 500 strings of each project are free", honor-based donation system planned for larger
//   projects, SmartScreen warning at first launch called a known false positive, Windows, Linux and macOS, 12 engines with a dedicated parser and over 20 recognized, Patch Hub backend on Supabase.
//   No localized site paths exist (gamestringer.ai/de, /fr, ... all 404; the language switch is in-page), so every locale links to the general page.
// - github.com/rouges78/GameStringer (API: created 2025-06-23, default branch main, 149 stars, homepage gamestringer.ai, licence field "Other"/NOASSERTION; latest commit on main 2026-12-19T19:49:27Z,
//   merge of PR #300; pushed_at 2026-12-21; README v1.17.0: download table, requirements "Windows 10+, macOS 10.15+, or Linux (Ubuntu 22.04+, Fedora 38+). 4 GB RAM (8 GB+ for local AI), 500 MB disk",
//   "Windows-only for now: runtime translation (in-game hook, OCR overlay, screen capture) and the injector", 20+ AI providers incl. Ollama and LM Studio, note from the developer: built by one person,
//   "free and source-available", Ko-fi and GitHub Sponsors; LICENSE = GameStringer Source Available License v1.1 (January 2026): personal and non-commercial use permitted, commercial use and SaaS need
//   written permission, governing law Italy; docs/LEGAL.md (not legal advice; users must own a legal copy; single-player/offline use; anti-cheat safety gate), docs/ANTI_PIRACY.md, docs/ANTIVIRUS.md
//   (DLL injection via BepInEx and gs-hook can trigger heuristic scanners; installer Authenticode signing "being set up"; updates verified against a bundled Tauri public key),
//   docs/COMPAT_TELEMETRY.md and docs/CRASH_REPORTING.md (both opt-in, default OFF), docs/USER_GUIDE_EN.md ("Offline Translator ... fully local translation with Ollama ... data never leaves your PC")).
// - GitHub Releases: v1.17.0 published 2026-08-17T19:41:07Z (assets: x64-setup.exe, x64-portable.zip, x64_en-US.msi, x64.dmg, aarch64.dmg, amd64.AppImage, amd64.deb, x86_64.rpm, signature files, latest.json);
//   v1.16.0 2026-08-06, v1.15.0 2026-07-24, v1.14.0 2026-07-13.
// Notes:
// - Locality = hybrid: the maker documents Ollama and LM Studio on the user's own PC (Offline Translator, "data never leaves your PC") AND 20+ cloud providers (OpenAI, Claude, Gemini, DeepSeek, DeepL, ...);
//   a global Local/Online setting with per-game override is described. Which provider is the first-run default was not found. Cloud providers receive the text and need API keys the user supplies.
//   The app also has online parts independent of the AI choice: community chat and Patch Hub (Supabase), news feeds, update checks, optional opt-in telemetry and crash reports.
// - Licence: source-available, NOT OSI open source (the README says so); personal / non-commercial use only without written permission.
// - Price: README "free and source-available", donations never expected; website says the first 500 strings of each project are free and describes an honor-based donation system for larger projects; the two are
//   not reconciled in the sources read and PromptQuorum did not check whether the app applies a limit.
// - Install effort: installer (Windows .exe/.msi/portable zip, macOS .dmg, Linux AppImage/.deb/.rpm on GitHub Releases).
// - hqCountry IT from the LICENSE governing-law clause ("laws of Italy"); the project has no company, imprint or privacy-policy page (maker: one person, GitHub rouges78).
// Last upstream update: 2026-12-19 (newest commit on the default branch; latest release v1.17.0 on 2026-08-17) -> NOT stale (5 days before this 2026-12-24 reading).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gamestringer',
  name: 'GameStringer',
  categories: ['translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // maker documents Ollama / LM Studio on the user's PC and 20+ cloud providers; global Local/Online setting with per-game override
  platforms: ['win', 'mac', 'linux'], // README: Windows 10+, macOS 10.15+, Linux (Ubuntu 22.04+, Fedora 38+); runtime translation and the injector are Windows-only
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Claude', 'Gemini', 'DeepL', 'Unity', 'Unreal Engine', 'Steam'], // README AI provider table and engine list
  engine: 'external', // translation runs through Ollama / LM Studio or cloud providers the user connects; no model is bundled
  license: 'Source-available (GameStringer Source Available License v1.1, personal and non-commercial use)', // LICENSE file, read 2026-12-24
  price: 'free', // per the maker: README "free and source-available"; website: first 500 strings of each project free, honor-based donations; commercial use needs written permission
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // README: 4 GB RAM (8 GB+ for local AI), 500 MB disk; local model needs depend on the Ollama model chosen
  stars: 149, // GitHub API, read 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs'],
  url: 'gamestringer.ai',
  storeLinks: {
    web: 'https://gamestringer.ai',
    github: 'https://github.com/rouges78/GameStringer',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v1.17.0 (2026-08-17), read 2026-12-24: GameStringer_1.17.0_x64-setup.exe, _x64-portable.zip, _x64_en-US.msi, _x64.dmg, _aarch64.dmg, _amd64.AppImage, _amd64.deb and GameStringer-1.17.0-1.x86_64.rpm; the README download table lists the same files',
  hqCountry: 'IT',
  hqCountrySource: 'https://github.com/rouges78/GameStringer/blob/main/LICENSE',
  tagline: {
    en: 'Desktop app that translates video games with AI: it detects the game engine, extracts the text, translates it with Ollama or LM Studio on your PC or with cloud providers, and patches it back; source-available, which the maker calls free for personal use',
    de: 'Desktop-App, die Videospiele mit KI übersetzt: Sie erkennt die Spiel-Engine, extrahiert den Text, übersetzt ihn mit Ollama oder LM Studio auf Ihrem PC oder mit Cloud-Anbietern und spielt ihn als Patch zurück; Source-available, laut Entwickler kostenlos für den privaten Gebrauch',
    fr: 'Application de bureau qui traduit les jeux vidéo avec l\'IA : elle détecte le moteur du jeu, extrait le texte, le traduit avec Ollama ou LM Studio sur votre PC ou avec des fournisseurs cloud, puis réapplique le patch ; code consultable (source-available), gratuit pour un usage personnel selon son développeur',
    ja: 'ビデオゲームをAIで翻訳するデスクトップアプリ。ゲームエンジンを検出してテキストを抽出し、PC上のOllamaやLM Studio、またはクラウドの提供元で翻訳してパッチとして戻します。ソース公開型（source-available）で、開発者は個人利用なら無料としています',
    zh: '用 AI 翻译电子游戏的桌面应用：检测游戏引擎、提取文本，用你电脑上的 Ollama 或 LM Studio 或云端服务商翻译，再以补丁写回游戏；源码可见（source-available），开发者称个人使用免费',
    es: 'Aplicación de escritorio que traduce videojuegos con IA: detecta el motor del juego, extrae el texto, lo traduce con Ollama o LM Studio en tu PC o con proveedores en la nube y lo aplica de nuevo como parche; código disponible (source-available), gratuita para uso personal según su desarrollador',
    pt: 'Aplicativo de desktop que traduz videogames com IA: detecta o motor do jogo, extrai o texto, traduz com Ollama ou LM Studio no seu PC ou com provedores na nuvem e aplica o patch de volta; código disponível (source-available), gratuito para uso pessoal segundo o desenvolvedor',
    ar: 'تطبيق سطح مكتب يترجم ألعاب الفيديو بالذكاء الاصطناعي: يكتشف محرك اللعبة ويستخرج النص ويترجمه عبر Ollama أو LM Studio على جهازك أو عبر مزودي السحابة ثم يعيده إلى اللعبة كتحديث؛ الشيفرة متاحة للاطلاع (source-available) ومجاني للاستخدام الشخصي بحسب مطوّره',
    ko: '비디오 게임을 AI로 번역하는 데스크톱 앱으로, 게임 엔진을 감지해 텍스트를 추출하고 PC의 Ollama·LM Studio 또는 클라우드 제공업체로 번역한 뒤 패치로 다시 적용합니다. 소스 공개(source-available) 방식이며 개발자는 개인 사용에 한해 무료라고 밝힙니다',
  },
  // Comparison attributes: the translation segment has no comparison attributes yet, so none are set.
  reviewSlug: 'gamestringer-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.17.0',
    versionSourceUrl: 'https://github.com/rouges78/GameStringer/releases',
  },
  verdict: 'Best for players who want to translate a single-player game they own into their own language and are willing to connect their own Ollama, LM Studio or cloud API provider, and who accept a source-available licence limited to personal use, antivirus warnings that the maker calls false positives, and Windows-only runtime features; PromptQuorum did not test translation quality, game compatibility or network traffic.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { localEngine: true, subtitles: true, games: true, ollama: true, apiServer: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-19', // GitHub API: newest commit on main (merge of PR #300); latest release v1.17.0 2026-08-17; read 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/rouges78/GameStringer',
}
