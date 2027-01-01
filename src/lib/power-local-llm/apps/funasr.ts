// Local AI App Directory — FunASR (open-source speech recognition toolkit, ModelScope organization)
// Added 2026-12-25. No maker outreach; no founder badge. No pictures (owner rule 2026-12-25).
// Verified 2026-12-25 against funasr.com, the README, MODEL_LICENSE, examples/openai_api/SECURITY.md, model cards on Hugging Face,
// PyPI and GitHub releases/commits. Release 1.4.30 (2026-12-21); substantive commits 2026-12-23 -> NOT stale.
// hqCountry unset: no privacy policy or impressum found on funasr.com.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'funasr',
  name: 'FunASR',
  categories: ['speech-to-text'],
  interfaces: ['library', 'cli'],
  exposesApi: true, // OpenAI-compatible transcription server (funasr-server), README 2026-12-25
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // website schema data: Linux, macOS, Windows; Docker/Kubernetes deployment documented
  worksWith: null,
  engine: 'builtin',
  license: 'MIT (toolkit; model weights licensed separately)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 21400, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'serve'],
  url: 'funasr.com',
  storeLinks: {
    web: 'https://funasr.com',
    github: 'https://github.com/modelscope/FunASR',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: install PyTorch + torchaudio, then pip install funasr; prebuilt llama.cpp archives on GitHub releases need a model download script; no desktop installer (a portable Windows ZIP with FunASR.exe creates subtitles, release windows-subtitles-v1.0.0); checked 2027-01-01',
  tagline: {
    en: 'Open-source speech recognition toolkit for file and live transcription with speaker labels; model weights carry their own licences',
    de: 'Open-Source-Toolkit für Datei- und Live-Spracherkennung mit Sprecherlabels; die Modellgewichte haben eigene Lizenzen',
    es: 'Kit de reconocimiento de voz de código abierto para archivos y directo con hablantes; los pesos tienen licencias propias',
    fr: 'Boîte à outils open source de reconnaissance vocale, fichiers et direct, avec locuteurs ; les poids ont leurs propres licences',
    ja: 'ファイルと生音声の文字起こしと話者ラベルに対応するオープンソース音声認識ツールキット。重みは別ライセンス',
    pt: 'Kit de reconhecimento de fala de código aberto para arquivos e ao vivo com falantes; os pesos têm licenças próprias',
    ar: 'أدوات مفتوحة المصدر للتعرف على الكلام من الملفات والبث مع تمييز المتحدثين، وللأوزان تراخيصها الخاصة',
    zh: '支持文件与实时转写和说话人标签的开源语音识别工具包，模型权重另有各自许可',
    ko: '파일·실시간 전사와 화자 라벨을 지원하는 오픈소스 음성 인식 툴킷, 모델 가중치는 별도 라이선스',
  },
  reviewSlug: 'funasr-review',
  pqReview: { date: '2027-01-01', version: '1.5.0', versionSourceUrl: 'https://github.com/modelscope/FunASR/releases' },
  // Comparison attributes (speech-to-text segment) from README/model cards, 2026-12-25. languages = the 31-language MLT-Nano checkpoint;
  // realtime = streaming Paraformer (zh/en); speakerLabels = anonymous indices via CAM++.
  compare: { languages: 31, realtime: true, speakerLabels: true, cpuUsable: true, apiServer: true },
  verdict: 'Best for developers who want local speech recognition with a choice of models and runtimes; limited by per-model weight licences, a bundled server without authentication and a terminal-only setup; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // newest commit on main (release v1.5.0: 2026-12-27)
  lastUpstreamUpdateSource: 'https://github.com/modelscope/FunASR/commits/main',
}
