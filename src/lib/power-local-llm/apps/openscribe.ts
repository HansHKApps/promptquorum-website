// Local AI App Directory — OpenScribe (layer: open-source AI medical scribe: records patient encounters, transcribes them with Whisper and drafts structured clinical notes; mixed default, local-only desktop path)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: openscribe-review. No maker outreach; no founder-review badge.
// Identity check 2026-12-24: openscribe.org links to github.com/sammargolis/OpenScribe (JSON-LD codeRepository), the repo homepage field is openscribe.org, the README names the site as official.
// Several unrelated projects share the name (streichsbaer/openscribe macOS dictation, zTomz/OpenScribe editor, moinulmoin/openscriber, ...); this entry is sammargolis/OpenScribe only.
// Sources read 2026-12-24: openscribe.org (home, about, security, docs; /privacy, /terms, /contribute return 404), github.com/sammargolis/OpenScribe (API metadata, README, LICENSE, local-only/README.md,
// docs/DOWNLOAD_AND_USE.md, docs/NOTE_MODEL_PROVIDERS.md, releases v0.1.0 and v0.1.1, commits).
// Notes:
// - Locality 'hybrid' (maker statements): the README default web path is mixed (local Whisper transcription + Anthropic Claude note generation, transcript text leaves the device); the local-only desktop path
//   uses local Whisper + Ollama models and the README says "No cloud inference in this path"; optional OpenAI Whisper mode sends audio to OpenAI; desktop telemetry is off by default (local-only README).
// - Release v0.1.1 (2026-03-12, not a pre-release) ships OpenScribe-0.1.1-arm64.dmg and -arm64-mac.zip (macOS Apple Silicon) only; v0.1.0 (2026-01-08) was a developer preview with no assets.
//   README names macOS x64/arm64, Windows x64 and Linux x64/arm64 as GA support targets for packaged desktop releases and Docker/web self-hosting; platforms lists those, installOn only mac (the one verified installer).
// - License: MIT (LICENSE file, GitHub API and README agree). Price: free; hosted model providers bill separately (site FAQ). Portions derived from StenoAI (MIT, Skrape Limited).
// - Stars: 247 on 2026-12-24 (GitHub API; owner's list said about 100-499). Repo created 2025-11-26.
// - Maker: Sam Margolis, named on the site as founder and lead maintainer; individual maintainer, no company named.
// - HQ country: NOT SET (owner rule: no flag when unclear). The site has no privacy policy or terms page (404) and names no company address, governing law or country;
//   the maintainer page names Stanford and UCLA as affiliations, which is not a company-HQ statement.
// - Categories: meeting-notes first (voice-audio speech-to-text comparison), speech-to-text, health-wellness. Compare data left unset where the sources do not state it (languages count, real-time, speaker labels, CPU-only, API server).
// - Step 4b platform roundups: N/A (desktop/web scribe; no iOS or Android app).
// Last upstream update: 2026-10-29 (last push on main, GitHub API; latest release v0.1.1 2026-03-12). 56 days before 2026-12-24 → stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openscribe',
  name: 'OpenScribe',
  categories: ['meeting-notes', 'speech-to-text', 'health-wellness'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // README default is mixed (local Whisper + hosted Claude note); a documented local-only desktop path exists
  platforms: ['mac', 'win', 'linux'], // README GA targets for packaged desktop builds; the only installer on the latest release is macOS Apple Silicon
  worksWith: ['Whisper', 'Ollama', 'Llama 3.2', 'Gemma 3', 'Claude', 'OpenAI', 'OpenClaw', 'OpenEMR'], // README runtime modes, local-only README, OpenClaw demo
  engine: 'both', // ships local Whisper transcription; note models come from Ollama (local-only) or a hosted provider
  license: 'MIT', // LICENSE file, GitHub API
  price: 'free', // site FAQ + README: free, MIT; hosted model providers may charge for inference
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // README: recommended minimum 8 GB RAM, 20 GB free disk
  stars: 247,
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'openscribe.org',
  storeLinks: {
    github: 'https://github.com/sammargolis/OpenScribe',
    web: 'https://openscribe.org',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-24: GitHub release v0.1.1 (2026-03-12) lists OpenScribe-0.1.1-arm64.dmg and OpenScribe-0.1.1-arm64-mac.zip (macOS Apple Silicon); no Windows or Linux asset on the release; web and Docker setups need a terminal.',
  tagline: {
    en: 'Free MIT-licensed open-source AI medical scribe that records patient encounters and drafts structured clinical notes; default is mixed (local Whisper, hosted note model), with a local-only desktop path per the maker',
    de: 'Kostenloser quelloffener KI-Arztassistent unter MIT-Lizenz, der Patientengespräche aufnimmt und strukturierte klinische Notizen entwirft; standardmäßig gemischt (lokales Whisper, gehostetes Notizmodell), laut Hersteller mit rein lokalem Desktop-Pfad',
    fr: 'Scribe médical IA open source, gratuit et sous licence MIT, qui enregistre les consultations et rédige des notes cliniques structurées ; mixte par défaut (Whisper local, modèle de notes hébergé), avec un mode de bureau uniquement local selon le fabricant',
    ja: '診察を録音して構造化された臨床ノートの下書きを作る、MITライセンスの無料オープンソースAI診療スクライブ。標準は混在構成（ローカルWhisperとクラウドのノート用モデル）で、開発元によればローカル専用のデスクトップ構成もあります',
    zh: '免费、MIT 许可的开源 AI 医疗记录助手，可录制问诊并起草结构化临床笔记；默认为混合模式（本地 Whisper 加托管笔记模型），据厂商称另有纯本地桌面路径',
    es: 'Escriba médico con IA de código abierto, gratuito y con licencia MIT, que graba consultas y redacta notas clínicas estructuradas; mixto por defecto (Whisper local, modelo de notas alojado), con una vía de escritorio solo local según el fabricante',
    pt: 'Escriba médico com IA de código aberto, gratuito e com licença MIT, que grava consultas e redige notas clínicas estruturadas; misto por padrão (Whisper local, modelo de notas hospedado), com um caminho de desktop só local segundo o fabricante',
    ar: 'كاتب طبي بالذكاء الاصطناعي مفتوح المصدر ومجاني برخصة MIT يسجّل لقاءات المرضى ويصوغ ملاحظات سريرية منظّمة؛ الإعداد الافتراضي مختلط (Whisper محلي ونموذج ملاحظات مستضاف) مع مسار سطح مكتب محلي فقط بحسب المطوّر',
    ko: '진료를 녹음하고 구조화된 임상 노트 초안을 작성하는 무료 MIT 라이선스 오픈소스 AI 의료 스크라이브. 기본은 혼합 방식(로컬 Whisper와 호스팅 노트 모델)이며 개발사에 따르면 로컬 전용 데스크톱 경로도 있습니다',
  },
  reviewSlug: 'openscribe-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.1.1',
    versionSourceUrl: 'https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1',
  },
  compare: {  },
  verdict: 'Best for clinicians, developers and researchers who want an open-source, MIT-licensed AI medical scribe they can inspect and self-host, with a documented local-only desktop path; limited by its early version (0.1.1), a mixed default that sends transcript text to a hosted model, no HIPAA compliance per the maker, notes that are drafts needing human review, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-10-29',
  lastUpstreamUpdateSource: 'https://github.com/sammargolis/OpenScribe/commits/main',
}
