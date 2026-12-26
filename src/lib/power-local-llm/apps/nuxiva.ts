// Local AI App Directory — Nuxiva by NunzioTech (layer: personal-assistants — self-hosted voice, smart-home and agent assistant for Linux)
// Added 2026-12-25 in the app intake batch b21. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from nunziotech.com (home, terms), the AprileNunzio/Nuxiva README, the LICENSE file (read in full) and the Releases page
// (v5.8.30 published 2026-12-15).
// License: "Nuxiva Personal and Commercial License 1.0" — free for personal home use only; commercial use (running a business from home included)
// needs a separate written paid license, price unpublished; section 8 says source-available, not MIT and not OSI open source. The README says
// "open-source", so the tile and the review say source-available. Earlier MIT releases stay MIT (LICENSE-MIT-LEGACY).
// HQ: the privacy page names no country; nunziotech.com/terms applies Italian law and the courts of Rome (Foro di Roma), so IT with the terms as
// source. No imprint page was found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nuxiva',
  name: 'Nuxiva',
  categories: ['personal-assistants', 'smart-home-ai', 'voice-assistants'],
  interfaces: ['web', 'mobile', 'desktop'],
  locality: 'local', // README: Ollama local models on the host, offline wake word/STT/TTS; cloud providers optional (maker statement, not audited)
  platforms: ['linux', 'android', 'win'], // server: Debian 12 / Ubuntu 22.04+; Android APK and Windows desktop assistant are clients; Windows server via WSL2 or experimental install.ps1
  worksWith: ['Ollama', 'Home Assistant'],
  engine: 'external', // Ollama is installed and used as the model server (README)
  license: 'Source-available (Nuxiva Personal and Commercial License 1.0)', // LICENSE file read in full 2026-12-25: free for personal home use only, commercial use needs a paid license, section 8 "not an OSI-approved open-source license"; README says open-source
  price: 'freemium', // free for personal home use; commercial license paid, price unpublished
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // README installation requirements: min 4 cores, 8 GB RAM, 30 GB storage, GPU not required (quantised CPU models), NVIDIA 8 GB+ recommended
  stars: 43, // github.com/AprileNunzio/Nuxiva page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'audio', 'build'],
  url: 'nunziotech.com',
  storeLinks: {
    web: 'https://nunziotech.com/',
    github: 'https://github.com/AprileNunzio/Nuxiva',
  },
  installEffort: 'one-command', // see InstallEffortKey in ./types.ts
  installOn: ['linux'],
  installEvidence: 'Checked 2026-12-25: the README gives a one-line curl install.sh | sudo bash for Debian 12 or Ubuntu 22.04+ (the installer pins the commit and verifies the fingerprint; sudo bash install.sh --check only tests the system); Windows needs WSL2 or the experimental install.ps1, and the Android APK and Windows setup file on the release are clients, not the server.',
  tagline: {
    en: 'Self-hosted Linux assistant with local Ollama models, offline voice, Home Assistant and cameras; free for personal home use, business use needs a paid license',
    de: 'Selbst gehosteter Linux-Assistent mit lokalen Ollama-Modellen, Offline-Sprache, Home Assistant und Kameras; kostenlos für den privaten Gebrauch zu Hause, geschäftliche Nutzung braucht eine Bezahllizenz',
    fr: 'Assistant Linux auto-hébergé avec modèles Ollama locaux, voix hors ligne, Home Assistant et caméras ; gratuit pour un usage personnel à domicile, l’usage professionnel exige une licence payante',
    ja: 'ローカルのOllamaモデル、オフライン音声、Home Assistant、カメラを備えたLinux向けセルフホスト型アシスタント。自宅での個人利用は無料、業務利用は有料ライセンスが必要',
    zh: '带本地 Ollama 模型、离线语音、Home Assistant 和摄像头的 Linux 自托管助手；家中个人使用免费，商业使用需要付费许可',
    es: 'Asistente autoalojado para Linux con modelos locales de Ollama, voz sin conexión, Home Assistant y cámaras; gratis para uso personal en casa, el uso empresarial requiere licencia de pago',
    pt: 'Assistente Linux hospedado por conta própria com modelos locais do Ollama, voz offline, Home Assistant e câmeras; grátis para uso pessoal em casa, uso empresarial exige licença paga',
    ar: 'مساعد Linux ذاتي الاستضافة بنماذج Ollama محلية وصوت دون اتصال وHome Assistant وكاميرات؛ مجاني للاستخدام الشخصي في المنزل، واستخدام الأعمال يتطلب ترخيصًا مدفوعًا',
    ko: 'Ollama 로컬 모델, 오프라인 음성, Home Assistant, 카메라를 갖춘 Linux용 셀프 호스팅 어시스턴트. 집에서의 개인 사용은 무료이고 업무용은 유료 라이선스가 필요합니다',
  },
  hqCountry: 'IT',
  hqCountrySource: 'https://nunziotech.com/terms',
  compare: { localLlm: true, voice: true, toolUse: true, customLlm: true, },
  reviewSlug: 'nuxiva-review',
  // No compare block: no comparison segment in compare-schema.ts lists Nuxiva by name yet.
  pqReview: {
    date: '2026-12-25',
    version: '5.8.30',
    versionSourceUrl: 'https://github.com/AprileNunzio/Nuxiva/releases',
  },
  verdict: 'Best for home users with a spare Debian or Ubuntu machine who want a private voice and smart-home assistant on local Ollama models under the free personal license; limited by a license that makes business use a separate paid purchase with no published price, an open-source label in the README that the license text contradicts, and performance, local-only operation and security claims that PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // v5.8.30 release (assets Nuxiva.apk, Nuxiva_Setup.exe), GitHub Releases, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/AprileNunzio/Nuxiva/releases',
}
