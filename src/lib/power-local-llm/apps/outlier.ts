// Local AI App Directory — Outlier: native Mac app (Apple silicon) for chat, coding agent and research with local MLX models (layer: desktop)
// Added 2026-12-10 after the maker's email; Windows version + maker comment added 2026-12-18. Facts verified 2026-12-10 against outlier.host (home, /privacy.html, /terms.html, /about/, /help/, /developers/) and github.com/Outlier-host/outlier-app-releases/releases.
// Inference runs on-device via MLX per the privacy page. Optional: web search, Research, and cloud models with the user's own API key -> locality 'hybrid'.
// The app also contacts servers for update checks, licence re-checks (licence key, install id) and model downloads from Hugging Face.
// Price: Free tier (Nano, Lite; 8K context); Pro 39 USD one-time, up to 3 Macs (homepage). Closed source ("the app's source is not public").
// HQ: privacy page and terms name Kerr & Company LLC, Grand Rapids, MI; terms governed by Michigan law -> US.
// 2026-12-18: maker (Matthew Kerr) confirmed the review is accurate and sent two updates. Windows: outlier.host homepage + /download/ + GitHub release v1.11.1022 (2026-12-14):
// Windows 10 22H2 or 11, 64-bit x86 with AVX2; homepage and maker: only Nano and Lite there, even with Pro. (The release notes say Pro adds Quick and Core when the PC passes a hardware check; not stated on the site, so the page follows the homepage/maker.)
// Pro sale per the maker (email 2026-12-22): 50% off ($19.50) through 2026-12-24 (US Eastern); 2026-12-25 to 2027-01-31 33% off with code NEWYEAR ($26.13); regular $39 once. Homepage still showed $19.50 on 2026-12-22. The homepage still says the licence covers up to 3 Macs.
// 2026-12-25 maker correction by email (replaces the sale line above): 27% off with code NEWYEAR27 ($28.47) until 2027-01-31, then $39.
// 2027-01-02 maker email (replaces the sale lines above): Pro $16.99 until 31 January, then $39, no code; confirmed on outlier.host/pricing/.
// Not checked: app binary, network traffic, speed. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'outlier',
  name: 'Outlier',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop'],
  exposesApi: true, // Pro: OpenAI-compatible API at 127.0.0.1:8766/v1 and /v1/messages — outlier.host/developers/, 2026-12-10
  locality: 'hybrid', // local MLX inference; web search and bring-your-own-key cloud models are opt-in
  platforms: ['mac', 'win'], // Mac: Apple silicon M1 or newer, macOS 15+; Windows 10 22H2/11 x64 with AVX2 (Nano and Lite only), release v1.11.1022 2026-12-14
  worksWith: [],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium',
  hardware: { ramGb: 6, vramGb: null, cpuOnly: false, variesByModel: true }, // smallest tier (Nano) lists 6 GB RAM
  stars: null, // releases-only repository, no public source
  addedDate: '2026-12-10',
  status: 'listed',
  uses: ['chat', 'code'],
  url: 'outlier.host',
  storeLinks: { web: 'https://outlier.host/' },
  installEffort: 'installer',
  installEvidence: 'outlier.host checked 2026-12-10: notarized Apple-silicon DMG (277 MB); Homebrew cask also documented on outlier.host/help/. Windows: signed x64 installer (Outlier_1.11.1022_x64-setup.exe) on GitHub releases, checked 2026-12-18',
  tagline: {
    en: 'Desktop app for Mac and Windows that runs open AI models on your own computer for chat, coding tasks and research; free tier, one-time Pro licence',
    de: 'Desktop-App für Mac und Windows, die offene KI-Modelle auf dem eigenen Rechner für Chat, Coding und Recherche ausführt; Gratis-Stufe, Pro als Einmalkauf',
    fr: 'Application de bureau pour Mac et Windows qui exécute des modèles d’IA ouverts sur votre ordinateur pour le chat, le code et la recherche ; offre gratuite, Pro en achat unique',
    ja: 'オープンなAIモデルを自分のMacやWindowsパソコンで動かし、チャット・コーディング・調査に使えるデスクトップアプリ。無料版あり、Proは買い切り',
    zh: '适用于 Mac 和 Windows 的桌面应用，在你自己的电脑上运行开放 AI 模型，用于聊天、编程和研究；提供免费版，Pro 版一次性购买',
    es: 'App de escritorio para Mac y Windows que ejecuta modelos de IA abiertos en tu equipo para chat, código e investigación; plan gratis y Pro de pago único',
    pt: 'App de desktop para Mac e Windows que roda modelos de IA abertos no seu computador para chat, código e pesquisa; plano grátis e Pro com pagamento único',
    ar: 'تطبيق سطح مكتب لأجهزة Mac وWindows يشغّل نماذج ذكاء اصطناعي مفتوحة على جهازك للمحادثة والبرمجة والبحث، مع خطة مجانية ونسخة Pro بدفعة واحدة',
    ko: '내 컴퓨터에서 공개 AI 모델을 실행해 채팅, 코딩, 리서치에 쓰는 Mac·Windows용 데스크톱 앱. 무료 버전과 1회 구매 Pro 제공',
  },
  reviewSlug: 'outlier-review',
  pqReview: {
    date: '2027-01-02',
    version: '1.11.1048',
    versionSourceUrl: 'https://github.com/Outlier-host/outlier-app-releases/releases',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://outlier.host/privacy.html',
  compare: { desktopApp: true, builtInEngine: true, openaiApi: true },
  verdict: 'Best for Apple-silicon Mac users who want local chat and a coding agent in one native app; limited by closed source, only the two free models on Windows, and larger models, long context and the local API being paid.',
  founderReviewDates: ['2026-12-18', '2026-12-25', '2027-01-02'], // third round: price correction ($16.99 until 31 January, no code)
  founderReviewedDate: '2027-01-02', // 12-18: maker confirmed the published review is accurate ("It's accurate") and sent two updates; owner instruction
  founder: {
    who: {
      en: "Matthew Kerr, maker of Outlier",
      de: "Matthew Kerr, Entwickler von Outlier",
      fr: "Matthew Kerr, créateur d’Outlier",
      es: "Matthew Kerr, creador de Outlier",
      pt: "Matthew Kerr, criador do Outlier",
      ja: "Matthew Kerr氏、Outlier開発者",
      zh: "Matthew Kerr，Outlier 开发者",
      ar: "Matthew Kerr، مطوّر Outlier",
      ko: "Matthew Kerr, Outlier 개발자",
    },
    providedDate: '2026-12-18',
    why: {
      en: "The idea behind Outlier is one Mac app where chat, your files and web research all stay on your own computer, paid for once instead of every month. The file agent asks before it changes anything, Research cites its sources, and Pro’s local API lets tools like Claude Code use the same models on your Mac.",
      de: "Die Idee hinter Outlier ist eine Mac-App, in der Chat, Ihre Dateien und die Websuche alle auf Ihrem eigenen Rechner bleiben und die Sie einmal bezahlen statt jeden Monat. Der Datei-Agent fragt nach, bevor er etwas ändert, Research nennt seine Quellen, und die lokale API von Pro lässt Werkzeuge wie Claude Code dieselben Modelle auf Ihrem Mac nutzen.",
      fr: "L’idée d’Outlier, c’est une seule application Mac où le chat, vos fichiers et la recherche web restent sur votre propre ordinateur, payée une fois plutôt que chaque mois. L’agent de fichiers demande avant de modifier quoi que ce soit, Research cite ses sources, et l’API locale de Pro permet à des outils comme Claude Code d’utiliser les mêmes modèles sur votre Mac.",
      es: "La idea de Outlier es una sola app para Mac donde el chat, tus archivos y la investigación en la web se quedan en tu propio equipo, y se paga una vez en lugar de cada mes. El agente de archivos pregunta antes de cambiar nada, Research cita sus fuentes y la API local de Pro permite que herramientas como Claude Code usen los mismos modelos en tu Mac.",
      pt: "A ideia do Outlier é um só app para Mac em que o chat, seus arquivos e a pesquisa na web ficam no seu próprio computador, com pagamento único em vez de mensal. O agente de arquivos pergunta antes de alterar qualquer coisa, o Research cita suas fontes e a API local do Pro permite que ferramentas como o Claude Code usem os mesmos modelos no seu Mac.",
      ja: "Outlierの発想は、チャット、ファイル、ウェブ調査のすべてを自分のコンピューター上にとどめ、毎月ではなく一度だけ支払って使える、Mac向けの1つのアプリです。ファイルエージェントは変更する前に確認し、Researchは出典を示し、ProのローカルAPIを使えばClaude Codeのようなツールが同じモデルをMac上で利用できます。",
      zh: "Outlier 的理念是一款 Mac 应用，让聊天、你的文件和网络研究都留在你自己的电脑上，一次付费，而不是按月订阅。文件代理在改动任何内容之前都会先询问，Research 会注明来源，Pro 的本地 API 则让 Claude Code 等工具可以在你的 Mac 上使用同样的模型。",
      ar: "فكرة Outlier هي تطبيق واحد لجهاز Mac تبقى فيه المحادثة وملفاتك والبحث على الويب كلها على حاسوبك، ويُدفع ثمنه مرة واحدة بدل دفعه كل شهر. وكيل الملفات يسأل قبل أن يغيّر أي شيء، وResearch يذكر مصادره، وواجهة API المحلية في Pro تتيح لأدوات مثل Claude Code استخدام النماذج نفسها على جهاز Mac لديك.",
      ko: "Outlier의 아이디어는 채팅, 내 파일, 웹 리서치가 모두 내 컴퓨터 안에 머물고, 매달이 아니라 한 번만 결제하는 하나의 Mac 앱입니다. 파일 에이전트는 무엇이든 바꾸기 전에 먼저 묻고, Research는 출처를 밝히며, Pro의 로컬 API를 쓰면 Claude Code 같은 도구가 Mac에서 같은 모델을 사용할 수 있습니다.",
    },
    fullQuote: {
      en: ["The idea behind Outlier is one Mac app where chat, your files and web research all stay on your own computer, paid for once instead of every month. The file agent asks before it changes anything, Research cites its sources, and Pro’s local API lets tools like Claude Code use the same models on your Mac."],
      de: ["Die Idee hinter Outlier ist eine Mac-App, in der Chat, Ihre Dateien und die Websuche alle auf Ihrem eigenen Rechner bleiben und die Sie einmal bezahlen statt jeden Monat. Der Datei-Agent fragt nach, bevor er etwas ändert, Research nennt seine Quellen, und die lokale API von Pro lässt Werkzeuge wie Claude Code dieselben Modelle auf Ihrem Mac nutzen."],
      fr: ["L’idée d’Outlier, c’est une seule application Mac où le chat, vos fichiers et la recherche web restent sur votre propre ordinateur, payée une fois plutôt que chaque mois. L’agent de fichiers demande avant de modifier quoi que ce soit, Research cite ses sources, et l’API locale de Pro permet à des outils comme Claude Code d’utiliser les mêmes modèles sur votre Mac."],
      es: ["La idea de Outlier es una sola app para Mac donde el chat, tus archivos y la investigación en la web se quedan en tu propio equipo, y se paga una vez en lugar de cada mes. El agente de archivos pregunta antes de cambiar nada, Research cita sus fuentes y la API local de Pro permite que herramientas como Claude Code usen los mismos modelos en tu Mac."],
      pt: ["A ideia do Outlier é um só app para Mac em que o chat, seus arquivos e a pesquisa na web ficam no seu próprio computador, com pagamento único em vez de mensal. O agente de arquivos pergunta antes de alterar qualquer coisa, o Research cita suas fontes e a API local do Pro permite que ferramentas como o Claude Code usem os mesmos modelos no seu Mac."],
      ja: ["Outlierの発想は、チャット、ファイル、ウェブ調査のすべてを自分のコンピューター上にとどめ、毎月ではなく一度だけ支払って使える、Mac向けの1つのアプリです。ファイルエージェントは変更する前に確認し、Researchは出典を示し、ProのローカルAPIを使えばClaude Codeのようなツールが同じモデルをMac上で利用できます。"],
      zh: ["Outlier 的理念是一款 Mac 应用，让聊天、你的文件和网络研究都留在你自己的电脑上，一次付费，而不是按月订阅。文件代理在改动任何内容之前都会先询问，Research 会注明来源，Pro 的本地 API 则让 Claude Code 等工具可以在你的 Mac 上使用同样的模型。"],
      ar: ["فكرة Outlier هي تطبيق واحد لجهاز Mac تبقى فيه المحادثة وملفاتك والبحث على الويب كلها على حاسوبك، ويُدفع ثمنه مرة واحدة بدل دفعه كل شهر. وكيل الملفات يسأل قبل أن يغيّر أي شيء، وResearch يذكر مصادره، وواجهة API المحلية في Pro تتيح لأدوات مثل Claude Code استخدام النماذج نفسها على جهاز Mac لديك."],
      ko: ["Outlier의 아이디어는 채팅, 내 파일, 웹 리서치가 모두 내 컴퓨터 안에 머물고, 매달이 아니라 한 번만 결제하는 하나의 Mac 앱입니다. 파일 에이전트는 무엇이든 바꾸기 전에 먼저 묻고, Research는 출처를 밝히며, Pro의 로컬 API를 쓰면 Claude Code 같은 도구가 Mac에서 같은 모델을 사용할 수 있습니다."],
    },
  },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01', // GitHub release v1.11.1048 (Mac and Windows)
  lastUpstreamUpdateSource: 'https://github.com/Outlier-host/outlier-app-releases/releases',
}
