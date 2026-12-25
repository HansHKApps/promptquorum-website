// Local AI App Directory — ZettaBrain RAG (layer: self-hosted document chat)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against zettabrain.io, github.com/olajide-zettabrain/zettabrain-rag (README, pyproject, server.py, trial.py,
// static/app.js, cli.py, auth.py; commit 6233001 of 2026-09-28; code read, not run) and PyPI zettabrain-rag 1.0.0 (2026-09-28).
// MIT declared but no LICENSE file in the repo. 1.0.0 web UI pre-selects a hosted trial model. HQ not stated on any page: no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zettabrain-rag',
  name: 'ZettaBrain RAG',
  categories: ['document-pdf-chat'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // Ollama locally; hosted trial proxy and optional cloud providers
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'NFS', 'SMB', 'S3', 'OneDrive'],
  engine: 'external',
  license: 'MIT', // declared in README, pyproject and PyPI; no LICENSE file in the repo
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'zettabrain.io',
  storeLinks: {
    github: 'https://github.com/olajide-zettabrain/zettabrain-rag',
    web: 'https://www.zettabrain.io',
  },
  installEffort: 'one-command',
  installEvidence: 'README read 2026-12-25: curl -fsSL https://zettabrain.app/install.sh | sudo bash (Linux), without sudo on macOS, install.ps1 on Windows; also pip install zettabrain-rag (PyPI 1.0.0)',
  tagline: {
    en: 'Self-hosted document chat with citations for folders and network storage, running on Ollama or cloud models',
    de: 'Selbst gehosteter Dokumentenchat mit Quellenangaben für Ordner und Netzwerkspeicher, mit Ollama oder Cloud-Modellen',
    fr: 'Discussion sur documents auto-hébergée avec citations, dossiers et stockage réseau, Ollama ou cloud',
    ja: 'フォルダーやネットワーク保存先の文書に引用付きで答える自己ホスト型チャット。Ollamaかクラウドを利用',
    zh: '自托管文档问答，支持本地与网络存储，回答带引用，可用 Ollama 或云端模型',
    es: 'Chat autoalojado con documentos y citas para carpetas y almacenamiento en red, con Ollama o modelos en la nube',
    pt: 'Chat auto-hospedado com documentos e citações para pastas e armazenamento em rede, com Ollama ou nuvem',
    ar: 'محادثة مع المستندات ذاتية الاستضافة بمصادر، لمجلدات وتخزين شبكي، عبر Ollama أو نماذج سحابية',
    ko: '폴더와 네트워크 저장소 문서에 출처를 달아 답하는 자체 호스팅 채팅, Ollama 또는 클라우드 모델',
  },
  reviewSlug: 'zettabrain-rag-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.0.0',
    versionSourceUrl: 'https://pypi.org/project/zettabrain-rag/',
  },
  // Comparison attributes from the README, read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, apiServer: true },
  verdict: 'Best for technical users who want cited answers from network storage and will check the settings first; limited by a cloud trial that the 1.0.0 web page selects first, a server that listens on all interfaces with login off by default, no LICENSE file and alpha status.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-09-28', // GitHub commit 6233001 and PyPI 1.0.0, read 2026-12-25
  lastUpstreamUpdateSource: 'https://pypi.org/project/zettabrain-rag/',
}
