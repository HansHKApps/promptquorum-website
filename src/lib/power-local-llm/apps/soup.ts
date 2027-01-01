// Local AI App Directory — Soup (layer: LLM fine-tuning toolkit)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: trysoup.dev (home, privacy, terms, about), github.com/MakazhanAlpamys/Soup (README, docs, releases v0.78.x).
// HQ unset: terms give a US registered address (MePlay, Inc., Delaware), the about page says the team is based in Kazakhstan — owner to decide.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'soup',
  name: 'Soup',
  categories: ['fine-tuning-lora'],
  interfaces: ['cli', 'web', 'library'],
  exposesApi: true,
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Hugging Face', 'Ollama', 'llama.cpp', 'MLX'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: false },
  stars: 11365,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'trysoup.dev',
  storeLinks: { web: 'https://trysoup.dev', github: 'https://github.com/MakazhanAlpamys/Soup' },
  installEffort: 'one-command',
  installEvidence: 'README and trysoup.dev: pipx or pip install "soup-cli[train]" (Python 3.11–3.13), or Docker image; checked 2026-12-25',
  tagline: {
    en: 'Fine-tune open LLMs from one YAML file on your own GPU or Mac; the server’s chat routes take no token',
    de: 'Offene LLMs aus einer YAML-Datei auf eigener GPU oder dem Mac feinabstimmen; die Chat-Routen des Servers prüfen kein Token',
    fr: 'Affinez des LLM ouverts depuis un fichier YAML sur votre GPU ou Mac ; les routes de chat du serveur ne demandent aucun jeton',
    ja: 'YAML1つで自分のGPUやMacでオープンLLMを微調整。サーバーのチャット経路はトークンを確認しません',
    zh: '用一个 YAML 文件在自己的 GPU 或 Mac 上微调开源大模型；服务器聊天接口不验证令牌',
    es: 'Ajusta LLM abiertos desde un archivo YAML en tu GPU o Mac; las rutas de chat del servidor no piden token',
    pt: 'Ajuste LLMs abertos a partir de um arquivo YAML na sua GPU ou Mac; as rotas de chat do servidor não pedem token',
    ar: 'اضبط النماذج المفتوحة من ملف YAML على بطاقتك أو جهاز Mac، ومسارات الدردشة في الخادم لا تطلب رمزاً',
    ko: 'YAML 파일 하나로 내 GPU나 Mac에서 공개 LLM을 파인튜닝. 서버의 채팅 경로는 토큰을 확인하지 않습니다',
  },
  reviewSlug: 'soup-review',
  pqReview: { date: '2026-12-25', version: 'v0.78.1', versionSourceUrl: 'https://github.com/MakazhanAlpamys/Soup/releases/tag/v0.78.1' },
  compare: { loraQlora: true, webUi: true, multiGpu: true, lowVram: true, exportGguf: true },
  verdict: 'Best for developers who want many fine-tuning methods behind one YAML file on their own GPU or Mac; limited by fast-changing behaviour, beta layer streaming and server chat routes that take no token.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest commit on main (GitHub API, 2027-01-01); release v0.78.1 is 2026-11-25
  lastUpstreamUpdateSource: 'https://github.com/MakazhanAlpamys/Soup/commits/main',
}
