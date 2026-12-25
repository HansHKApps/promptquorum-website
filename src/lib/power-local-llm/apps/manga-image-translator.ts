// Local AI App Directory — manga-image-translator (layer: image and comic translation pipeline)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from github.com/zyddnys/manga-image-translator (README, config reference, server/main.py, server/args.py,
// translators/keys.py, requirements, commits). Project homepage cotrans.touhou.ai renders client-side; its content was not read.
// HQ: unset — no privacy page or impressum found.
// Last upstream update: 2026-12-23 (commits on main); no tagged release since beta-0.3 (2022-04-23) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'manga-image-translator',
  name: 'manga-image-translator',
  categories: ['translation', 'editing-upscaling'],
  interfaces: ['web', 'cli'],
  locality: 'local', // offline translators built in; cloud translator APIs optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 10824,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'cotrans.touhou.ai',
  storeLinks: { web: 'https://cotrans.touhou.ai', github: 'https://github.com/zyddnys/manga-image-translator' },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README: Python 3.12+ venv with pip install -r requirements.txt, or Docker image zyddnys/manga-image-translator:main (about 15 GB); checked 2026-12-25',
  tagline: {
    en: 'Translates the text inside manga pages and images: detects it, reads it, removes it and writes the translation, with offline models',
    de: 'Übersetzt Text in Manga-Seiten und Bildern: erkennen, lesen, entfernen und die Übersetzung einsetzen, auch mit Offline-Modellen',
    fr: 'Traduit le texte des planches et des images : détection, lecture, effacement puis insertion, avec des modèles hors ligne',
    ja: '漫画や画像内の文字を検出・読み取り・消去して訳文を書き込む翻訳ツール。オフラインモデル対応',
    zh: '翻译漫画和图片中的文字：检测、识别、去字并嵌入译文，支持离线模型',
    es: 'Traduce el texto de páginas de manga e imágenes: lo detecta, lee, borra y escribe la traducción, con modelos sin conexión',
    pt: 'Traduz o texto de páginas de mangá e imagens: detecta, lê, apaga e escreve a tradução, com modelos offline',
    ar: 'يترجم النص داخل صفحات المانغا والصور: يكشفه ويقرؤه ويمسحه ويكتب الترجمة، بنماذج تعمل دون اتصال',
    ko: '만화와 이미지 속 글자를 찾아 읽고 지운 뒤 번역을 넣는 도구. 오프라인 모델 지원',
  },
  reviewSlug: 'manga-image-translator-review',
  pqReview: { date: '2026-12-25', version: 'main 35bb0de', versionSourceUrl: 'https://github.com/zyddnys/manga-image-translator/commit/35bb0de' },
  compare: { localEngine: true, ollama: true, apiServer: true },
  verdict: 'For people comfortable with Python or Docker who want a configurable, offline-capable pipeline for text in images; set the target language yourself and keep the web server local.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/zyddnys/manga-image-translator/commits/main',
}
