// Local AI App Directory — napari Chat Assistant (layer: local-model assistant plugin for the napari image viewer)
// Added 2026-12-25. Facts read 2026-12-25 from github.com/wulinteousa2-hash/napari-chat-assistant (README, user-guide.md,
// system-design.md, tested_models.md, CHANGELOG.md, pyproject.toml, LICENSE), the PyPI JSON record and napari-hub.org.
// No maker outreach; no founder badge. No hands-on testing. HQ: no privacy policy or impressum found, so left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'napari-chat-assistant',
  name: 'napari Chat Assistant',
  categories: ['science-research'],
  interfaces: ['desktop'],
  locality: 'local', // documented servers are Ollama / llama.cpp on localhost
  platforms: ['mac', 'win', 'linux'], // pyproject.toml classifier: OS Independent
  worksWith: ['Ollama', 'llama.cpp', 'napari'],
  engine: 'external',
  license: 'MIT',
  hardware: null,
  price: 'free',
  stars: 5, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'code'],
  url: 'napari-hub.org/plugins/napari-chat-assistant',
  storeLinks: {
    github: 'https://github.com/wulinteousa2-hash/napari-chat-assistant',
    web: 'https://napari-hub.org/plugins/napari-chat-assistant',
  },
  installEffort: 'one-command',
  installEvidence: 'README: python -m pip install --upgrade napari-chat-assistant into the napari environment; Ollama or llama.cpp server run separately; checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed napari plugin that lets a local Ollama or llama.cpp model run image tools and draft Python for microscopy data',
    de: 'Kostenloses napari-Plugin unter MIT-Lizenz: Ein lokales Ollama- oder llama.cpp-Modell führt Bildwerkzeuge aus und entwirft Python für Mikroskopiedaten',
    fr: 'Plugin napari gratuit sous licence MIT : un modèle local Ollama ou llama.cpp lance des outils d’image et rédige du Python pour la microscopie',
    es: 'Plugin de napari gratuito y con licencia MIT: un modelo local de Ollama o llama.cpp ejecuta herramientas de imagen y redacta Python para microscopía',
    pt: 'Plugin do napari gratuito e sob licença MIT: um modelo local do Ollama ou llama.cpp executa ferramentas de imagem e rascunha Python para microscopia',
    ja: 'ローカルのOllamaまたはllama.cppモデルが画像ツールを実行し、顕微鏡データ向けのPythonを作るnapariプラグイン（無料、MITライセンス）',
    zh: '采用 MIT 许可证的免费 napari 插件：本地 Ollama 或 llama.cpp 模型运行图像工具，并为显微数据起草 Python',
    ar: 'إضافة napari مجانية برخصة MIT: نموذج محلي عبر Ollama أو llama.cpp يشغّل أدوات الصور ويصوغ Python لبيانات المجهر',
    ko: '로컬 Ollama 또는 llama.cpp 모델이 이미지 도구를 실행하고 현미경 데이터용 Python을 작성하는 MIT 라이선스 무료 napari 플러그인',
  },
  reviewSlug: 'napari-chat-assistant-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.0.0',
    versionSourceUrl: 'https://pypi.org/project/napari-chat-assistant/',
  },
  verdict: 'Best for napari users who want a local model to draft and run analysis steps they will check themselves; limited by its alpha status, a large default model, result verification that covers only small arrays, and accuracy and speed PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, desktopApp: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-02', // 3.0.0 upload on PyPI and release commit
  lastUpstreamUpdateSource: 'https://pypi.org/project/napari-chat-assistant/',
}
