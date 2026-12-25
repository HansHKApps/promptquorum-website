// Local AI App Directory — Nosia by Dilolabs (open-source AI assistant that answers from your own notes and documents; Mac app plus Docker installs for Linux, Windows and teams)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: nosia.ai (home, /en/, /engagement/), github.com/dilolabs/nosia (README, docs/native-local.md, GitHub API: releases, commits, license), dilolabs.fr/about and /privacy.
// HQ: FR. The legal notice at dilolabs.fr/about names Dilolabs SARL, 9 rue du Renard, 76000 Rouen, France; the privacy policy at dilolabs.fr/privacy names the same address and the CNIL (it does not mention Nosia).
// Locality 'hybrid': the Mac workspace runs the AI on the Mac; servers, Nosia Cloud and external connections depend on the setup (per the website).
// Last upstream update: 2026-12-02 (release v0.7.1 and commits on main) -> NOT stale. The website's Mac download is the v0.7.0 disk image.
// Compare block filled: Nosia is in the Document & PDF chat segment (document-pdf-chat).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nosia',
  name: 'Nosia',
  categories: ['document-pdf-chat'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Docker', 'Model Context Protocol', 'OpenAI-compatible API', 'IBM Granite', 'BGE-M3'],
  engine: 'both',
  license: 'MIT', // GitHub license file and nosia.ai, 2026-12-25
  price: 'free', // free to install; the website says hosted services and support are not necessarily free and lists no prices
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null, variesByModel: true }, // Mac: Apple M1 or later, macOS 26.5, about 16 GB for the bundled AI (nosia.ai/en/)
  stars: 214, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'nosia.ai',
  storeLinks: {
    web: 'https://nosia.ai/en/',
    github: 'https://github.com/dilolabs/nosia',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: nosia.ai/en/ gives a five-step Mac install from a .dmg (Nosia-Native-arm64.dmg attached to release v0.7.0; first setup downloads about 6.94 GB); Linux and Windows use a one-line script from get.nosia.ai with Docker',
  tagline: {
    en: 'Open-source assistant that answers from your own notes and documents and shows its sources; the Mac app runs the AI on the Mac, and Docker installs cover Linux, Windows and teams',
    de: 'Open-Source-Assistent, der aus Ihren eigenen Notizen und Dokumenten antwortet und seine Quellen zeigt; die Mac-App führt die KI auf dem Mac aus, Docker-Installationen decken Linux, Windows und Teams ab',
    fr: "Assistant open source qui répond à partir de vos notes et documents et montre ses sources ; l'application Mac exécute l'IA sur le Mac, des installations Docker couvrent Linux, Windows et les équipes",
    es: 'Asistente de código abierto que responde a partir de tus notas y documentos y muestra sus fuentes; la app para Mac ejecuta la IA en el Mac, y las instalaciones con Docker cubren Linux, Windows y equipos',
    pt: 'Assistente de código aberto que responde a partir das suas anotações e documentos e mostra as fontes; o app para Mac executa a IA no Mac, e instalações com Docker cobrem Linux, Windows e equipes',
    ja: '自分のノートや文書から回答し出典を示すオープンソースのアシスタント。MacアプリはAIをMac上で動かし、DockerでLinux・Windows・チームにも対応',
    zh: '根据你自己的笔记和文档作答并显示来源的开源助手；Mac 应用在 Mac 上运行 AI，Docker 安装覆盖 Linux、Windows 和团队',
    ar: 'مساعد مفتوح المصدر يجيب انطلاقاً من ملاحظاتك ومستنداتك ويعرض مصادره؛ يشغّل تطبيق Mac الذكاء الاصطناعي على الجهاز، وتغطي تثبيتات Docker أنظمة Linux وWindows والفرق',
    ko: '내 노트와 문서를 바탕으로 답하고 출처를 보여 주는 오픈소스 어시스턴트. Mac 앱은 AI를 Mac에서 실행하고 Docker 설치로 Linux·Windows·팀도 지원',
  },
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, dockerDeploy: true, apiServer: true },
  mcpSupport: true, // README: MCP integration
  hqCountry: 'FR',
  hqCountrySource: 'https://dilolabs.fr/about',
  reviewSlug: 'nosia-review',
  pqReview: { date: '2026-12-25', version: '0.7.1', versionSourceUrl: 'https://github.com/dilolabs/nosia/releases/tag/v0.7.1' },
  verdict: 'Best for Apple silicon Mac users on macOS 26.5 or later, or teams comfortable with Docker, who want to ask questions of their own notes and documents; the Mac setup downloads about 6.94 GB and nosia.ai links no privacy policy of its own.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-02',
  lastUpstreamUpdateSource: 'https://github.com/dilolabs/nosia/releases/tag/v0.7.1',
}
