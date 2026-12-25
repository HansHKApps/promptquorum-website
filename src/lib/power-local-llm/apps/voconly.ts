// Local AI App Directory — Voconly: free MIT dictation for Windows and macOS (layer: desktop dictation app, local speech models, optional cloud LLM polish)
// Added 2026-12-25. Facts verified 2026-12-26 against www.voconly.com (home /en/, /en/faq/, /en/about/; robots.txt allows all) and the GitHub repo
// xinkyle/Voconly (README, MIT license, release v0.5.34 published 2026-12-21 with asset list and notes, open issues). No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voconly',
  name: 'Voconly',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // speech recognition runs locally; the optional AI polish step can use local Ollama or cloud providers (FAQ)
  platforms: ['win', 'mac'],
  worksWith: ['Whisper', 'Parakeet', 'SenseVoice', 'Qwen-ASR', 'Ollama'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 186, // GitHub API read 2026-12-26
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'www.voconly.com',
  storeLinks: {
    github: 'https://github.com/xinkyle/Voconly',
    web: 'https://www.voconly.com/en/',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: GitHub Releases v0.5.34 (2026-12-21) lists Voconly_0.5.34_x64-setup.exe for Windows and Voconly_0.5.34_aarch64.dmg for macOS on Apple Silicon; the README says macOS and Windows show unsigned-app warnings on first start',
  tagline: {
    en: 'Free MIT-licensed dictation app for Windows and Mac that transcribes with local Whisper, Parakeet or SenseVoice models and can polish text with local Ollama or cloud LLM providers',
    de: 'Kostenlose, MIT-lizenzierte Diktier-App für Windows und Mac, die mit lokalen Whisper-, Parakeet- oder SenseVoice-Modellen transkribiert und Text mit lokalem Ollama oder Cloud-LLM-Anbietern glätten kann',
    fr: 'Application de dictée gratuite sous licence MIT pour Windows et Mac, qui transcrit avec des modèles locaux Whisper, Parakeet ou SenseVoice et peut peaufiner le texte avec Ollama en local ou des fournisseurs LLM cloud',
    ja: 'ローカルのWhisper、Parakeet、SenseVoiceモデルで文字起こしし、ローカルのOllamaまたはクラウドLLMで文章を整えられる、WindowsとMac向けのMITライセンス無料音声入力アプリ',
    zh: '免费的 MIT 许可 Windows 和 Mac 听写应用，用本地 Whisper、Parakeet 或 SenseVoice 模型转写，并可用本地 Ollama 或云端大模型服务润色文字',
    es: 'App de dictado gratuita con licencia MIT para Windows y Mac que transcribe con modelos locales Whisper, Parakeet o SenseVoice y puede pulir el texto con Ollama local o proveedores LLM en la nube',
    pt: 'App de ditado gratuito, com licença MIT, para Windows e Mac que transcreve com modelos locais Whisper, Parakeet ou SenseVoice e pode refinar o texto com Ollama local ou provedores LLM na nuvem',
    ar: 'تطبيق إملاء مجاني بترخيص MIT لنظامي Windows وMac ينسخ الكلام بنماذج Whisper وParakeet وSenseVoice المحلية ويمكنه تنقيح النص بـOllama المحلي أو بمزوّدي نماذج لغوية سحابيين',
    ko: '로컬 Whisper, Parakeet, SenseVoice 모델로 받아쓰고 로컬 Ollama나 클라우드 LLM 제공업체로 문장을 다듬을 수 있는 Windows·Mac용 MIT 라이선스 무료 음성 입력 앱',
  },
  compare: { cpuUsable: true },
  reviewSlug: 'voconly-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.5.34',
    versionSourceUrl: 'https://github.com/xinkyle/Voconly/releases/latest',
  },
  verdict: 'Best for Windows and Apple Silicon Mac users who want free dictation with local speech models; its AI polish step can send text to cloud providers if you choose them, per its README the macOS app is not Apple-signed, and Intel Macs and Linux are not offered.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-21', // release v0.5.34
  lastUpstreamUpdateSource: 'https://github.com/xinkyle/Voconly/releases/tag/v0.5.34',
}
