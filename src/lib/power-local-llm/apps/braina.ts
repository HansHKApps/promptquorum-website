// Local AI App Directory — Braina by Brainasoft (voice assistant, dictation and LLM client for Windows and macOS).
// Added 2027-01-01 (owner list). Not hands-on tested, no founder-review badge.
// Sources read 2027-01-01: brainasoft.com/braina (home, download/pricing, terms with privacy policy, local-model, LocalLibrary, transcription and memory pages), github.com/brainasoft/braina release assets, Brainasoft blog 2026-11-30.
// - Release assets (tag v3.4): Braina_3.46_Setup.exe uploaded 2026-09-08, Braina-3.471.dmg uploaded 2026-11-23.
// - Plans: Lite free (no dictation), Pro $99/1 year Windows only, Pro Plus $199/2 years, Pro Ultra $299/3 years (macOS support listed from Pro Plus). Terms: non-commercial use only unless a commercial licence is bought; purchases non-refundable.
// - locality hybrid: local models via bundled Ollama packages, plus many cloud models. Terms say Braina uses third-party voice recognition systems. Android/iOS apps are remote microphones, so not listed as platforms.
// - Vendor claims of "AGI" and "No.1" are not repeated.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'braina',
  name: 'Braina',
  categories: ['personal-assistants', 'dictation', 'speech-to-text', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['win', 'mac'],
  worksWith: ['Ollama', 'Hugging Face GGUF', 'OpenAI', 'Claude', 'Gemini', 'Grok'],
  engine: 'both',
  license: 'Proprietary',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['chat', 'audio', 'docs'],
  url: 'www.brainasoft.com/braina/',
  storeLinks: { web: 'https://www.brainasoft.com/braina/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: brainasoft.com/braina/download.html offers a desktop download for Windows and macOS (Apple Silicon); release assets Braina_3.46_Setup.exe and Braina-3.471.dmg.',
  hqCountry: 'IN',
  hqCountrySource: 'https://www.brainasoft.com/braina/terms.html',
  tagline: {
    en: "Windows and macOS voice assistant with dictation, file transcription, document chat and local or cloud language models",
    de: "Sprachassistent für Windows und macOS mit Diktat, Dateitranskription, Dokumentenchat und lokalen oder Cloud-Sprachmodellen",
    fr: "Assistant vocal pour Windows et macOS avec dictée, transcription de fichiers, chat sur documents et modèles locaux ou dans le cloud",
    es: "Asistente de voz para Windows y macOS con dictado, transcripción de archivos, chat con documentos y modelos locales o en la nube",
    pt: "Assistente de voz para Windows e macOS com ditado, transcrição de arquivos, chat com documentos e modelos locais ou em nuvem",
    ja: "音声入力、ファイルの文字起こし、文書チャット、ローカルまたはクラウドの言語モデルに対応するWindows/macOS向け音声アシスタント",
    zh: "Windows 与 macOS 语音助手，支持听写、文件转写、文档问答以及本地或云端语言模型",
    ko: "받아쓰기, 파일 전사, 문서 채팅, 로컬·클라우드 언어 모델을 지원하는 Windows·macOS 음성 비서",
    ar: "مساعد صوتي لويندوز وmacOS يجمع الإملاء وتفريغ الملفات والدردشة مع المستندات ونماذج لغوية محلية أو سحابية",
  },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, builtInEngine: true, fileChat: true, realtime: true, cpuUsable: true, languages: 90 },
  processingLanguages: [{ kind: 'speech', count: '90', sourceUrl: 'https://www.brainasoft.com/braina/download.html', readDate: '2027-01-01' }],
  smallestLlm: { basis: 'smallest-named', model: 'Qwen2 1.5B', paramSize: '1.5B', sourceUrl: 'https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html', readDate: '2027-01-01' },
  lastUpstreamUpdate: '2026-11-23',
  lastUpstreamUpdateSource: 'https://github.com/brainasoft/braina/releases',
  reviewSlug: 'braina-review',
  pqReview: { date: '2027-01-01', version: '3.46', versionSourceUrl: 'https://github.com/brainasoft/braina/releases' },
  verdict: 'Best for Windows users who want voice commands, dictation and local models in one paid desktop program; closed source, the free Lite plan has no dictation and is for non-commercial use, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
}
