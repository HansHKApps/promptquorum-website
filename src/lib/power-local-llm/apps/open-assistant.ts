// Local AI App Directory — Open Assistant by open-assistant-org (layer: self-hosted personal assistant / agent)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. Not the LAION "Open-Assistant".
// Facts verified 2026-12-25 against: github.com/open-assistant-org/open-assistant (README, LICENSE, install.sh,
// docker-compose.yml, pyproject.toml, docs, releases), docs.open-assistant.org and open-assistant.org (home, privacy-policy, tos).
// HQ: privacy policy and terms name no company or country; no imprint -> no flag.
// Last upstream update: v1.8.2, 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-assistant',
  name: 'Open Assistant',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted; cloud providers or local Ollama / vLLM
  platforms: ['mac', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'OpenRouter', 'Anthropic', 'Groq', 'Mistral'],
  engine: 'external',
  license: 'BUSL-1.1',
  price: 'free', // free for personal non-commercial use; commercial use needs a separate agreement
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 21,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'open-assistant.org',
  storeLinks: {
    web: 'https://open-assistant.org',
    github: 'https://github.com/open-assistant-org/open-assistant',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: `bash <(curl -fsSL .../install.sh)` pulls ghcr.io/open-assistant-org/open-assistant and needs Docker; releases carry no desktop assets; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Self-hosted single-user agent for email, calendar and files in one Docker container, with cloud or local models',
    de: 'Selbst gehosteter Ein-Personen-Agent für E-Mail, Kalender und Dateien im Docker-Container, mit Cloud- oder lokalen Modellen',
    fr: 'Agent auto-hébergé mono-utilisateur pour e-mails, agenda et fichiers dans un conteneur Docker, modèles cloud ou locaux',
    es: 'Agente autoalojado para una persona: correo, calendario y archivos en un contenedor Docker, con modelos en la nube o locales',
    pt: 'Agente auto-hospedado de um usuário para e-mail, agenda e arquivos em um contêiner Docker, com modelos em nuvem ou locais',
    ja: 'メール・予定・ファイルを扱う1人用セルフホスト型エージェント。Dockerコンテナ1つでクラウドまたはローカルモデルに対応',
    zh: '单用户自托管代理：在一个 Docker 容器中处理邮件、日历和文件，可用云端或本地模型',
    ar: 'وكيل ذاتي الاستضافة لمستخدم واحد للبريد والتقويم والملفات في حاوية Docker، بنماذج سحابية أو محلية',
    ko: '이메일·캘린더·파일을 다루는 1인용 자체 호스팅 에이전트. Docker 컨테이너 하나, 클라우드 또는 로컬 모델',
  },
  reviewSlug: 'open-assistant-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.8.2',
    versionSourceUrl: 'https://github.com/open-assistant-org/open-assistant/releases',
  },
  compare: { localLlm: true, memory: true, toolUse: true, voice: true }, // README + LLM guide (Ollama/vLLM); whisper.md for voice messages
  verdict: 'Best for one technically confident person who wants a self-hosted assistant with mail and calendar access and will add their own sign-in layer; limited by no authentication on the settings and browser APIs, a non-commercial BUSL-1.1 licence and terminal-based setup; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // GitHub release v1.8.2
  lastUpstreamUpdateSource: 'https://github.com/open-assistant-org/open-assistant/releases',
}
