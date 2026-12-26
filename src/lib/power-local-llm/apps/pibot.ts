// Local AI App Directory: PiBot (Pi Bot; layer: desktop app, team of named AI Bots with phone approvals)
// Added 2026-12-25. Facts read 2026-12-25 from pibot.space (home, download, releases, about, privacy policy updated 2026-11-19, terms),
// the raw README of github.com/pibotspace/PiBot (Apache-2.0) and GitHub Releases (v0.3.0 published 2026-12-18; commits to 2026-12-22).
// Runs no model itself: local Ollama, OpenRouter or the user's own provider keys. Maker unnamed, no imprint, policy and terms name no company/address/country.
// Site pages disagree on Windows command isolation (home: not isolated; 0.3.0 release notes: WSL2 or Windows sandbox). Free, no prices. No hands-on testing by PromptQuorum.
// HQ: not stated anywhere, no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pibot',
  name: 'PiBot',
  categories: ['personal-assistants', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // brain and data on the user's devices, Ollama possible; cloud models and relay need internet
  platforms: ['mac', 'win', 'linux', 'android', 'ios'],
  worksWith: ['Ollama', 'OpenRouter', 'Claude Code', 'Codex', 'Cursor', 'OpenCode'],
  engine: 'external', // runs no model itself
  license: 'Apache-2.0',
  price: 'free', // no price stated anywhere on site or README
  hardware: null, // sources state no minimum for PiBot itself
  stars: 1062, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'pibot.space',
  storeLinks: {
    github: 'https://github.com/pibotspace/PiBot',
    web: 'https://pibot.space',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.3.0 (2026-12-18) carries an Android APK, a .deb, an AppImage, macOS arm64 and x64 DMGs, a Windows exe, and Runner and Resident host archives; the download page says the desktop installers are notarized and the iPhone app is a TestFlight public beta',
  tagline: {
    en: 'Free open-source desktop app where several named AI Bots work on your computer and ask approval on a paired phone; works with Ollama; its pages disagree on Windows command isolation',
    de: 'Kostenlose, quelloffene Desktop-App, in der mehrere benannte KI-Bots auf Ihrem Rechner arbeiten und auf einem gekoppelten Handy um Freigabe bitten; funktioniert mit Ollama; die Seiten widersprechen sich bei der Befehlsisolierung unter Windows',
    fr: "Application de bureau gratuite et open source où plusieurs bots IA nommés travaillent sur votre ordinateur et demandent l'accord d'un téléphone jumelé ; fonctionne avec Ollama ; ses pages se contredisent sur l'isolation des commandes sous Windows",
    ja: '名前付きの複数のAIボットがパソコン上で働き、ペアリングしたスマホで承認を求める無料のオープンソースのデスクトップアプリ。Ollamaに対応し、Windowsでのコマンド隔離はページ間で記述が食い違います',
    zh: '免费开源的桌面应用，多个命名的 AI 机器人在你的电脑上工作，并在配对的手机上请求批准；支持 Ollama；关于 Windows 上的命令隔离，其各页面说法不一',
    es: 'App de escritorio gratuita y de código abierto donde varios bots de IA con nombre trabajan en tu equipo y piden aprobación en un móvil emparejado; funciona con Ollama; sus páginas se contradicen sobre el aislamiento de comandos en Windows',
    pt: 'App de desktop gratuito e de código aberto em que vários bots de IA nomeados trabalham no seu computador e pedem aprovação em um celular pareado; funciona com Ollama; suas páginas divergem sobre o isolamento de comandos no Windows',
    ar: 'تطبيق مكتبي مجاني ومفتوح المصدر تعمل فيه عدة بوتات ذكاء اصطناعي مسمّاة على حاسوبك وتطلب الموافقة على هاتف مقترن؛ يعمل مع Ollama؛ وتتعارض صفحاته بشأن عزل الأوامر على Windows',
    ko: '이름이 있는 여러 AI 봇이 내 컴퓨터에서 일하고 연결한 휴대폰에서 승인을 요청하는 무료 오픈소스 데스크톱 앱으로 Ollama를 지원하며, Windows 명령 격리에 대한 페이지 설명이 엇갈립니다',
  },
  reviewSlug: 'pibot-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.3.0',
    versionSourceUrl: 'https://github.com/pibotspace/PiBot/releases/tag/v0.3.0',
  },
  compare: { localLlm: true, memory: true, toolUse: true, ollama: true, desktopApp: true, approvals: true }, // site/README: Ollama local models, memories, tool permission engine, read 2026-12-25
  verdict: 'Best for technical users who want several AI Bots on their own computer with phone approvals and optional local Ollama models; limited by an unnamed maker, site pages that disagree on Windows command isolation, an iPhone beta, a release still marked in development and quality PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // last commit 2026-12-22; latest release v0.3.0 published 2026-12-18
  lastUpstreamUpdateSource: 'https://github.com/pibotspace/PiBot/commits/main',
}
