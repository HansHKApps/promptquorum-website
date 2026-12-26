// Local AI App Directory — UniqueChat (layer: library + browser chat page)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against uniqueoss.com/docs/uniquechat, uniqueoss.com/policies.html, uniqueoss.com/company.html,
// github.com/uniqueopensource/uniquechat (README, MIT licence, releases v0.1.0 2026-11-26 and v0.1.1 2026-11-27, last commit 2026-12-15) and pypi.org/project/uniquechat (0.1.1, Python >=3.10,<3.14).
// Policies page covers the website only and names no country; no impressum: HQ not stated, no flag. Stars read from the repo page 2026-12-25 (1).
// No compare block: the desktop-chat segment is for desktop apps; this is a Python package with a browser page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'uniquechat',
  name: 'UniqueChat',
  categories: ['general-chat-clients'],
  interfaces: ['library', 'web'],
  locality: 'local', // README: prompts and attachments are processed on the computer; browser talks to a loopback server; internet only for the package and model downloads
  platforms: ['mac', 'win', 'linux'], // Python wheel (py3-none-any, Python 3.10 to 3.13); the docs name no operating system
  worksWith: ['Hugging Face', 'Transformers', 'Docker', 'Jupyter'],
  engine: 'builtin', // runs Transformers safetensors models itself; GGUF and external servers are not supported
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: CPU or an available CUDA GPU; starter models about 270 MB and 510 MB
  stars: 1, // GitHub repo page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'uniqueoss.com/docs/uniquechat',
  storeLinks: {
    github: 'https://github.com/uniqueopensource/uniquechat',
    web: 'https://uniqueoss.com/docs/uniquechat',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: docs say to create a Python 3.10 to 3.13 virtual environment, run `python -m pip install uniquechat` (PyPI 0.1.1, 2026-11-27), save a two-line script calling launch() and pick a Hugging Face model in the browser; no installer found on the site, GitHub release or PyPI',
  tagline: {
    en: 'Free Python package that opens a local chat page for Hugging Face models; works offline after one download, no GGUF files',
    de: 'Kostenloses Python-Paket, das eine lokale Chat-Seite für Hugging-Face-Modelle öffnet; offline nach einem Download, keine GGUF-Dateien',
    fr: 'Paquet Python gratuit qui ouvre une page de discussion locale pour les modèles Hugging Face ; hors ligne après un téléchargement, pas de GGUF',
    ja: 'Hugging Faceのモデル用ローカルチャット画面を開く無料のPythonパッケージ。一度の取得後はオフライン可、GGUFは非対応',
    zh: '免费Python包，为Hugging Face模型打开本地聊天页面；下载一次后可离线，不支持GGUF文件',
    es: 'Paquete de Python gratuito que abre una página de chat local para modelos de Hugging Face; sin conexión tras una descarga, sin GGUF',
    pt: 'Pacote Python gratuito que abre uma página de chat local para modelos do Hugging Face; offline após um download, sem GGUF',
    ar: 'حزمة Python مجانية تفتح صفحة دردشة محلية لنماذج Hugging Face؛ تعمل دون إنترنت بعد تنزيل واحد ولا تدعم GGUF',
    ko: 'Hugging Face 모델용 로컬 채팅 페이지를 여는 무료 Python 패키지. 한 번 내려받으면 오프라인 가능, GGUF 미지원',
  },
  compare: { dockerDeploy: true, fileChat: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'uniquechat-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.1.1',
    versionSourceUrl: 'https://github.com/uniqueopensource/uniquechat/releases/tag/v0.1.1',
  },
  verdict: 'Best for people comfortable with Python who want a minimal local chat page for Hugging Face models and accept one online download; limited by the missing installer, Python 3.10 to 3.13 only, no GGUF support, no named operating systems and a very young version 0.1.1.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // last commit on the default branch (GitHub commits page, read 2026-12-25); latest release v0.1.1 2026-11-27
  lastUpstreamUpdateSource: 'https://github.com/uniqueopensource/uniquechat/commits/main',
}
