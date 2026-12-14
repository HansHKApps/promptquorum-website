// Local AI App Directory — DreamServer (layer: runtime / stack manager)
// Added 2026-09-18 per the queued Friday batch from the 2026-09-14 cross-check.
// Current product name is ODS (Osmantic Deployment System); "Dream Server" /
// DreamServer is the former name (release titles up to v2.5.2) — README and
// releases read 2026-12-14. Listed once, not duplicated as a separate ODS entry.
// License: original code Apache-2.0, bundled Portal runtime under the Pixel
// License for ODS (ods/LICENSING.md). HQ: GitHub org profile says United States,
// privacy/imprint pages name no country, so no flag (owner to decide).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dreamserver',
  name: 'ODS (DreamServer)',
  categories: ['one-click-installers', 'runtimes-managers', 'agent-frameworks'],
  interfaces: ['cli', 'web'],
  locality: 'local',
  platforms: ['linux', 'win', 'mac'], // Linux (NVIDIA + AMD), Windows via WSL2, macOS Apple Silicon — verified 2026-09-18
  worksWith: ['Ollama', 'Open WebUI', 'n8n', 'ComfyUI'],
  engine: 'external',
  license: 'Apache-2.0 (bundled Portal runtime: ODS-only licence)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // installs and wires together Ollama/Open WebUI/ComfyUI etc. — hardware floor depends entirely on which components and models the user enables, verified 2026-09-18
  stars: 8278, // github.com/Osmantic/ODS, verified via GitHub API 2026-12-14
  addedDate: '2026-09-18',
  status: 'listed',
  uses: ['chat', 'agent', 'image', 'audio', 'build'],
  url: 'osmantic.com',
  storeLinks: { github: 'https://github.com/Osmantic/ODS' },
  installEffort: 'one-command',
  installEvidence: 'README: curl -fsSL https://install.osmantic.com/ods.sh | bash (Linux/macOS), PowerShell block (Windows); no release assets — 2026-12-14',
  tagline: {
    en: 'Self-hosted local AI server: one installer sets up local inference, a dashboard and chat, with voice, agents, RAG and image generation as optional add-ons',
    de: 'Selbst betriebener lokaler KI-Server: ein Installer richtet Inferenz, Dashboard und Chat ein; Sprache, Agenten, RAG und Bildgenerierung sind optional',
    fr: "Serveur d'IA locale auto-hébergé : un installateur met en place inférence, tableau de bord et chat ; voix, agents, RAG et images en option",
    ja: '自分で運用するローカルAIサーバー。推論・ダッシュボード・チャットを導入し、音声・エージェント・RAG・画像生成は任意で追加',
    zh: '自托管本地AI服务器：一个安装程序部署推理、控制面板和聊天，语音、智能体、RAG与图像生成为可选组件',
    es: 'Servidor de IA local autoalojado: un instalador monta inferencia, panel y chat; voz, agentes, RAG e imágenes son opcionales',
    pt: 'Servidor de IA local auto-hospedado: um instalador configura inferência, painel e chat; voz, agentes, RAG e imagens são opcionais',
    ar: 'خادم ذكاء اصطناعي محلي تستضيفه بنفسك: مثبّت واحد يُعدّ الاستدلال ولوحة التحكم والدردشة، مع الصوت والوكلاء وRAG وتوليد الصور كإضافات اختيارية',
    ko: '직접 운영하는 로컬 AI 서버: 설치 프로그램이 추론, 대시보드, 채팅을 구성하며 음성, 에이전트, RAG, 이미지 생성은 선택 추가 기능',
  },
  reviewSlug: 'dreamserver-review', // dedicated PromptQuorum review — added 2026-09-19
  pqReview: { date: '2026-12-14', version: 'v3.0.0', versionSourceUrl: 'https://github.com/Osmantic/ODS/releases/tag/v3.0.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { headless: true, toolCalling: true },
  lastVerifiedDate: '2026-12-14',
  lastUpstreamUpdate: '2026-12-10', // GitHub API pushed_at (latest release v3.0.0 is 2026-09-24), read 2026-12-14
  lastUpstreamUpdateSource: 'https://github.com/Osmantic/ODS',
}
