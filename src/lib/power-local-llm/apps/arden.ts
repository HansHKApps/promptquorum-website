// Local AI App Directory — Arden (layer: open-source personal assistant for Apple silicon Macs; agent server, memory and files stay on the Mac; models via ChatGPT sign-in by default, local llama.cpp documented).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: arden-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/arden-hq/arden (README, SECURITY.md, apps/server/README.md and docs/providers.md, apps/ios/README.md, LICENSE, GitHub API, tags v2.8.2 to v2.8.0, commits),
// fromarden.com (home, /faq, /privacy effective 2026-09-25, /terms effective 2026-12-01), downloads.fromarden.com/mac/latest/latest-mac.yml (version 2.8.2, releaseDate 2026-12-15).
// Notes:
// - Licence: Apache-2.0 (GitHub API; terms section 3). Prebuilt app is free; the website says it uses the user's ChatGPT plan, "any plan works".
// - Locality 'hybrid': the agent server listens on 127.0.0.1 and chats, memory and files are stored on the Mac (privacy policy). Model requests go to OpenAI through the user's own ChatGPT account by default
//   (privacy policy, FAQ). The README lists "local llama.cpp, or any OpenAI-compatible endpoint" among connectable models and the server docs show a llama.cpp settings example
//   (provider kind chat-completions, baseUrl 127.0.0.1:8080), but the website FAQ says support for models on the user's own Mac "is on the way". Both statements are carried in the review.
// - No HQ flag: the privacy policy and terms name Timur Ganiev as provider and controller with an email address only; no address, registered office or governing law. The EU SCC and EDPB/ICO lines are generic.
//   Left unset for the owner to decide.
// - iPhone companion and self-hosted relay are in the repository (apps/ios, apps/relay); no store listing was found, so platforms lists Mac only.
// - Vendor benchmark table in the README (GAIA2-mini) is deliberately not repeated.
// Last upstream update: 2026-12-18 (newest commit on main; latest release feed 2.8.2 on 2026-12-15) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'arden',
  name: 'Arden',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['ChatGPT', 'OpenAI', 'Anthropic', 'Gemini', 'OpenRouter', 'llama.cpp', 'MCP', 'Google Workspace'],
  engine: 'external', // models come from a ChatGPT sign-in or any provider the user connects; local llama.cpp is a separate server
  license: 'Apache-2.0', // GitHub API and terms section 3, read 2026-12-22
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple silicon, macOS 14 or later; a local model needs at least a 32,768-token context (docs/providers.md)
  stars: 29, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent'],
  url: 'fromarden.com',
  storeLinks: {
    github: 'https://github.com/arden-hq/arden',
    web: 'https://fromarden.com',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'fromarden.com/download redirects to downloads.fromarden.com/mac/latest/Arden-latest-arm64.dmg (164,467,331 bytes, read 2026-12-22); latest-mac.yml lists Arden-2.8.2-arm64.dmg and .zip. The site says Apple silicon, macOS 14 or later. The repository also offers a build from source with Bun, just and Node.js.',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/arden-hq/arden/commits/main',
  pqReview: { date: '2026-12-22', version: '2.8.2', versionSourceUrl: 'https://downloads.fromarden.com/mac/latest/latest-mac.yml' },
  tagline: {
    en: 'Free Apache-2.0 open-source personal assistant for Apple silicon Macs that works in your files, apps and accounts; chats and memory stay on the Mac, models come from your ChatGPT plan, and local llama.cpp is documented, according to the project',
    de: 'Kostenloser Open-Source-Assistent unter Apache-2.0 für Macs mit Apple Silicon, der in Ihren Dateien, Apps und Konten arbeitet; Chats und Gedächtnis bleiben laut Projekt auf dem Mac, Modelle kommen aus Ihrem ChatGPT-Tarif, lokales llama.cpp ist dokumentiert',
    fr: 'Assistant personnel open source gratuit sous licence Apache-2.0 pour Mac Apple silicon qui travaille dans vos fichiers, applis et comptes ; discussions et mémoire restent sur le Mac selon le projet, les modèles viennent de votre offre ChatGPT, llama.cpp local est documenté',
    ja: 'Apple silicon搭載Mac向けの無料のApache-2.0オープンソースのパーソナルアシスタント。ファイル、アプリ、アカウントで作業します。プロジェクトによるとチャットとメモリはMacに残り、モデルはChatGPTプランから使われ、ローカルのllama.cppも文書化されています',
    zh: '面向 Apple silicon Mac 的免费 Apache-2.0 开源个人助理，可在你的文件、应用和账号中工作；据项目介绍对话和记忆保存在 Mac 上，模型默认来自你的 ChatGPT 套餐，并记载了本地 llama.cpp',
    es: 'Asistente personal de código abierto gratuito con licencia Apache-2.0 para Mac con Apple silicon que trabaja en tus archivos, apps y cuentas; según el proyecto, los chats y la memoria se quedan en el Mac, los modelos vienen de tu plan de ChatGPT y llama.cpp local está documentado',
    pt: 'Assistente pessoal open source gratuito com licença Apache-2.0 para Macs com Apple silicon que trabalha em seus arquivos, apps e contas; segundo o projeto, conversas e memória ficam no Mac, os modelos vêm do seu plano do ChatGPT e o llama.cpp local está documentado',
    ar: 'مساعد شخصي مفتوح المصدر ومجاني برخصة Apache-2.0 لأجهزة Mac بمعالج Apple silicon يعمل في ملفاتك وتطبيقاتك وحساباتك؛ بحسب المشروع تبقى المحادثات والذاكرة على الـ Mac، وتأتي النماذج من خطة ChatGPT الخاصة بك، وllama.cpp المحلي موثَّق',
    ko: 'Apple silicon Mac용 무료 Apache-2.0 오픈소스 개인 비서로, 파일, 앱, 계정에서 작업합니다. 프로젝트에 따르면 대화와 메모리는 Mac에 남고, 모델은 ChatGPT 요금제에서 오며, 로컬 llama.cpp가 문서화되어 있습니다',
  },
  compare: { localLlm: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true }, // README: local llama.cpp, local Markdown wiki memory, tools, live terminal and built-in browser; not tested
  mcpSupport: true, // README: works across "Google Workspace, and MCP"; not tested
  reviewSlug: 'arden-review',
  lastVerifiedDate: '2026-12-22',
}
