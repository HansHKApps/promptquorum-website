// Local AI App Directory — SpeakoFlow (layer: free open-source dictation + voice assistant + meeting notes desktop app for Windows/macOS/Linux, MIT, local speech models by default with optional cloud providers on the user's own API key).
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: speakoflow-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: www.speakoflow.com (home), www.speakoflow.com/docs/reference/privacy, github.com/AbhishekBarali/SpeakoFlow (README, LICENSE MIT "Copyright (c) 2026 Abhishek Barali / (c) 2025 CJ Pais",
// CHANGELOG, PRIVACY.md, GitHub API: Release v2.2.0 published 2026-10-21, newest commit on main 2026-10-31 (merge of PR #97), repository created 2026-06-17, other branches pushed up to 2026-12-02).
// Notes:
// - Official website = https://www.speakoflow.com (repo homepage field and README "Website" link). The repo is storeLinks.github.
// - Local/cloud (maker statements, attributed in the review): website + README "Local (default)": speech, cleanup and the assistant can run offline; "Cloud (optional)": OpenAI, Anthropic, Google Gemini, Groq and others are off until
//   the user adds their own API key; "no telemetry, no analytics, no account". README table: "Every job can run on your computer or with a provider you choose." -> hybrid (local-first, optional cloud), as the maker describes.
// - Dictation core comes from Handy (cjpais/Handy, MIT), credited in the README and LICENSE; assistant, conversations, meetings, screen vision, Generate with Flow, translation, spoken replies and memory are SpeakoFlow's own (README).
// - Install: release v2.2.0 assets: .dmg (aarch64, x64), x64-setup.exe, x64 .msi, AppImage and .deb (amd64, arm64); AUR package speakoflow-bin per README. README: Windows installer and macOS app are NOT signed
//   (SmartScreen notice; macOS "damaged" message, one-time `xattr -dr com.apple.quarantine` in Terminal); Intel Mac needs macOS 14+ and runs on the CPU only; Linux packages need glibc 2.39+; no .rpm yet.
// - Hardware: no RAM figure stated; SpeakoFlow Mini cleanup model is a 795 MB download (English only); models in the catalog: 69.
// - HQ: individual developer (GitHub user AbhishekBarali); website privacy page, PRIVACY.md, README name no company, address, country or governing law (the privacy page says so itself) -> flag left unset (not clear). Report it.
// - Star count (GitHub API 2026-12-24); the owner's list quoted a different number, the API value is used here and never typed in the review.
// Last upstream update: 2026-10-31 (newer of release v2.2.0 on 2026-10-21 and newest commit on the default branch main on 2026-10-31) -> NOT stale (54 days, 3-month rule). Pushes after that went only to non-default branches.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'speakoflow',
  name: 'SpeakoFlow',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local-first per the maker (speech, cleanup and assistant can run offline; no telemetry, analytics or account); cloud speech/assistant/voice/search providers are optional on the user's own API key
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Nemotron', 'Ollama', 'LM Studio', 'llama.cpp'],
  engine: 'both', // bundles its own engines (transcribe.cpp for speech, llama.cpp for the assistant) and also connects to Ollama, LM Studio or any OpenAI-compatible endpoint
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; runs on GPU or CPU, Intel Mac build on the CPU only
  stars: 431, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio', 'chat'],
  url: 'speakoflow.com',
  storeLinks: {
    web: 'https://www.speakoflow.com',
    github: 'https://github.com/AbhishekBarali/SpeakoFlow',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v2.2.0 (2026-10-21) ships macOS .dmg for Apple silicon and Intel, a Windows x64 setup.exe and .msi, and Linux AppImage and .deb packages (amd64, arm64); the website has per-OS download buttons and the README lists an AUR package. README: the Windows and macOS builds are not signed, macOS needs a one-time Terminal command. Checked 2026-12-24.',
  compare: { languages: 99, realtime: true, speakerLabels: true, cpuUsable: true }, // README/website 2026-12-24: Whisper models for "99" languages, live text in the recording pill and live meeting transcript, meeting transcript labels "Speaker 1, Speaker 2" and separates your voice from the other side, runs "on your graphics card or processor"; local API server not shipped (listed as roadmap idea) -> apiServer unset
  lastUpstreamUpdate: '2026-10-31',
  lastUpstreamUpdateSource: 'https://github.com/AbhishekBarali/SpeakoFlow/commits/main',
  pqReview: { date: '2026-12-24', version: '2.2.0', versionSourceUrl: 'https://github.com/AbhishekBarali/SpeakoFlow/releases' },
  tagline: {
    en: 'MIT-licensed desktop app for Windows, macOS and Linux that types your speech into any app, with a voice assistant and meeting notes; free and local by default, with optional cloud providers on your own key, according to the maker',
    de: 'Desktop-App unter MIT-Lizenz für Windows, macOS und Linux, die Ihre Sprache in jede App tippt, mit Sprachassistent und Meeting-Notizen; laut Hersteller kostenlos und standardmäßig lokal, mit optionalen Cloud-Anbietern über Ihren eigenen Schlüssel',
    fr: 'Appli de bureau sous licence MIT pour Windows, macOS et Linux qui saisit votre voix dans n’importe quelle appli, avec assistant vocal et notes de réunion ; gratuite et locale par défaut selon l’auteur, avec fournisseurs cloud optionnels via votre propre clé',
    ja: '話した内容を任意のアプリに入力する、音声アシスタントと会議メモ付きのMITライセンスのデスクトップアプリ（Windows・macOS・Linux）。開発者によれば無料で既定はローカル処理、自分のキーでクラウド事業者も任意で利用可能',
    zh: '适用于 Windows、macOS 和 Linux 的 MIT 许可桌面应用，把语音输入到任意应用，带语音助手和会议纪要；据开发者称免费且默认本地运行，可用自己的密钥选用云端服务商',
    es: 'App de escritorio con licencia MIT para Windows, macOS y Linux que escribe tu voz en cualquier aplicación, con asistente de voz y notas de reuniones; gratuita y local por defecto según el creador, con proveedores en la nube opcionales con tu propia clave',
    pt: 'App de desktop com licença MIT para Windows, macOS e Linux que digita sua fala em qualquer aplicativo, com assistente de voz e notas de reunião; gratuito e local por padrão segundo o criador, com provedores na nuvem opcionais usando sua própria chave',
    ar: 'تطبيق مكتبي بترخيص MIT لويندوز وmacOS ولينكس يكتب كلامك في أي تطبيق، مع مساعد صوتي وملاحظات اجتماعات؛ مجاني ومحلي افتراضيًا بحسب المطوّر، مع مزوّدين سحابيين اختياريين بمفتاحك الخاص',
    ko: '말한 내용을 어떤 앱에든 입력하는 음성 비서·회의 메모 포함 MIT 라이선스 데스크톱 앱(Windows·macOS·Linux). 개발자에 따르면 무료이며 기본은 로컬이고, 내 키로 클라우드 제공자도 선택 가능',
  },
  reviewSlug: 'speakoflow-review',
  verdict: 'Best for people who want open-source dictation, described by the maker as free, with an optional voice assistant and meeting notes on Windows, Mac or Linux, with the speech models running on their own computer by default according to the maker; limited by unsigned Windows and macOS installers, a young project led by an individual developer that names no company or country, optional cloud providers that receive your data, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
}
