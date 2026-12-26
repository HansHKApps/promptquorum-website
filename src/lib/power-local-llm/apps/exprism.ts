// Local AI App Directory — Exprism (layer: creator workspace for Mac and Windows: notes, transcription, video editing, publishing, local AI).
// Added 2026-12-15 at the owner's request (not hands-on tested). Review: exprism-review. Founder-reviewed 2026-12-16.
// 2026-12-16: developer confirmed the facts on the published page (no corrections) and reported a native MCP server (not on the public pages; owner asked to add it).
// Sources read 2026-12-15: exprism.app/en/ (home), /en/features/local-ai/, /en/about/exprism/, /en/changelog/, /mentions-legales.html (French legal notices + privacy).
// Locality 'hybrid': local AI through a local engine (Ollama named as an example) works offline for summaries, sorting, transcription;
// an external AI service is an explicit opt-in; publishing, licence check and updates need the network; anonymous usage counters can be switched off.
// No terms page, licence statement, download page or GitHub repo was found: closed source assumed from "French desktop application", stated as "no licence stated".
// Price: subscription, launch offer 19 EUR per month "locked for life" (About page). Early Access.
// Version: changelog lists only 0.1.39 (2026-09-01); changelog page "Last updated 2026-09-16". Upstream last update 2026-09-01 -> >90 days: stale warning ON.
// HQ: owner decision 2026-12-15 = FR (About page: "French desktop application", publisher Maxime Berthet, country France; legal notices name a French publisher; no governing-law clause found).

// 2026-12-16: founder comment (Maxime Berthet) added, verbatim in EN, translated for the other 8 locales.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'exprism',
  name: 'Exprism',
  categories: ['notes-integrations', 'video-editing', 'speech-to-text', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'TikTok', 'Instagram', 'YouTube', 'LinkedIn', 'X', 'Facebook'],
  engine: 'external',
  license: 'Proprietary',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-15',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'exprism.app',
  tagline: {
    en: 'Creator workspace for Mac and Windows that joins notes, transcription, video editing and publishing; AI runs locally through an engine such as Ollama. Early Access, €19 a month. Native MCP server for agents.',
    de: 'Creator-Workspace für Mac und Windows mit Notizen, Transkription, Videoschnitt und Veröffentlichung; die KI läuft lokal über eine Engine wie Ollama. Early Access, 19 € im Monat. Nativer MCP-Server für Agenten.',
    fr: 'Espace de travail de créateur pour Mac et Windows : notes, transcription, montage vidéo et publication ; l’IA tourne en local via un moteur comme Ollama. Accès anticipé, 19 € par mois. Serveur MCP natif pour les agents.',
    ja: 'ノート、文字起こし、動画編集、公開をまとめたMac・Windows向けのクリエイター用ワークスペース。AIはOllamaなどのエンジンでローカル実行します。早期アクセス、月額19ユーロ。エージェント向けのネイティブMCPサーバー付き。',
    zh: '面向 Mac 和 Windows 的创作者工作台，整合笔记、转写、视频剪辑与发布；AI 通过 Ollama 等引擎在本地运行。抢先体验版，每月 19 欧元。内置面向智能体的原生 MCP 服务器。',
    es: 'Espacio de trabajo para creadores en Mac y Windows que une notas, transcripción, edición de vídeo y publicación; la IA se ejecuta en local con un motor como Ollama. Acceso anticipado, 19 € al mes. Servidor MCP nativo para agentes.',
    pt: 'Espaço de trabalho para criadores no Mac e no Windows que reúne notas, transcrição, edição de vídeo e publicação; a IA roda localmente por um motor como o Ollama. Acesso antecipado, 19 € por mês. Servidor MCP nativo para agentes.',
    ar: 'مساحة عمل للمبدعين على Mac وWindows تجمع الملاحظات والتفريغ النصي وتحرير الفيديو والنشر؛ يعمل الذكاء الاصطناعي محليًا عبر محرك مثل Ollama. وصول مبكر، 19 يورو شهريًا. خادم MCP مدمج للوكلاء.',
    ko: '노트, 전사, 영상 편집, 게시를 하나로 묶은 Mac·Windows용 크리에이터 워크스페이스입니다. AI는 Ollama 같은 엔진으로 로컬에서 실행됩니다. 얼리 액세스, 월 19유로. 에이전트용 네이티브 MCP 서버를 갖췄습니다.',
  },
  hqCountry: 'FR',
  hqCountrySource: 'https://exprism.app/en/about/exprism/', // "French desktop application"; publisher Maxime Berthet, country France (owner confirmed FR 2026-12-15)
  mcpSupport: true, // per the developer, 2026-12-16
  founderReviewedDate: '2026-12-16',
  founder: {
    "who": {
      "en": "Maxime Berthet, creator of Exprism",
      "de": "Maxime Berthet, Entwickler von Exprism",
      "fr": "Maxime Berthet, créateur d'Exprism",
      "ja": "Exprism開発者、Maxime Berthet",
      "zh": "Maxime Berthet，Exprism开发者",
      "es": "Maxime Berthet, creador de Exprism",
      "pt": "Maxime Berthet, criador do Exprism",
      "ar": "Maxime Berthet، مطوّر Exprism",
      "ko": "Exprism 개발자 Maxime Berthet"
    },
    "providedDate": "2026-12-16",
    "why": {
      "en": "Built Exprism because notes, videos and publishing tools never lived in the same place, and the AI options tried either sent everything to the cloud or charged by credit.",
      "de": "Hat Exprism gebaut, weil Notizen, Videos und Veröffentlichungswerkzeuge nie am selben Ort lagen und die ausprobierten KI-Angebote entweder alles in die Cloud schickten oder nach Credits abrechneten.",
      "fr": "A créé Exprism parce que ses notes, vidéos et outils de publication n'étaient jamais au même endroit, et que les solutions d'IA essayées envoyaient tout dans le cloud ou facturaient au crédit.",
      "ja": "ノート、動画、投稿ツールが同じ場所にまとまらず、試したAIはすべてをクラウドに送るかクレジット制だったため、Exprismを作りました。",
      "zh": "因为笔记、视频和发布工具从来不在一处，而试过的AI方案要么把一切发送到云端、要么按积分收费，于是开发了Exprism。",
      "es": "Creó Exprism porque sus notas, vídeos y herramientas de publicación nunca estaban en el mismo sitio, y las opciones de IA que probó o lo enviaban todo a la nube o cobraban por créditos.",
      "pt": "Criou o Exprism porque notas, vídeos e ferramentas de publicação nunca ficavam no mesmo lugar, e as opções de IA testadas ou enviavam tudo para a nuvem ou cobravam por créditos.",
      "ar": "بنى Exprism لأن الملاحظات ومقاطع الفيديو وأدوات النشر لم تجتمع قط في مكان واحد، ولأن خيارات الذكاء الاصطناعي التي جرّبها كانت إما ترسل كل شيء إلى السحابة أو تحاسب بالأرصدة.",
      "ko": "노트, 영상, 게시 도구가 한곳에 모이지 않았고, 써 본 AI는 모든 것을 클라우드로 보내거나 크레딧으로 과금했기에 Exprism을 만들었습니다."
    },
    "pullQuote": {
      "en": "I built Exprism because my notes, my videos and my publishing tools never lived in the same place, and the AI options I tried either sent everything to the cloud or charged by credit.",
      "de": "Ich habe Exprism gebaut, weil meine Notizen, meine Videos und meine Veröffentlichungswerkzeuge nie am selben Ort lagen und die KI-Angebote, die ich ausprobiert habe, entweder alles in die Cloud schickten oder nach Credits abrechneten.",
      "fr": "J'ai créé Exprism parce que mes notes, mes vidéos et mes outils de publication n'étaient jamais au même endroit, et que les solutions d'IA que j'ai essayées envoyaient tout dans le cloud ou facturaient au crédit.",
      "ja": "Exprismを作ったのは、ノートも動画も投稿ツールも同じ場所にまとまったことがなく、試したAIサービスはすべてをクラウドに送るか、クレジット制で課金するかのどちらかだったからです。",
      "zh": "我开发Exprism，是因为我的笔记、视频和发布工具从来不在同一个地方，而我试过的AI方案要么把所有内容发送到云端，要么按积分收费。",
      "es": "Creé Exprism porque mis notas, mis vídeos y mis herramientas de publicación nunca estaban en el mismo sitio, y las opciones de IA que probé o lo enviaban todo a la nube o cobraban por créditos.",
      "pt": "Criei o Exprism porque minhas notas, meus vídeos e minhas ferramentas de publicação nunca ficavam no mesmo lugar, e as opções de IA que testei ou enviavam tudo para a nuvem ou cobravam por créditos.",
      "ar": "بنيت Exprism لأن ملاحظاتي ومقاطع الفيديو وأدوات النشر لم تجتمع قط في مكان واحد، ولأن خيارات الذكاء الاصطناعي التي جرّبتها كانت إما ترسل كل شيء إلى السحابة أو تحاسب بالأرصدة.",
      "ko": "제가 Exprism을 만든 이유는 노트와 영상, 게시 도구가 한 번도 같은 곳에 있지 않았고, 제가 써 본 AI 서비스는 모든 것을 클라우드로 보내거나 크레딧 단위로 요금을 매겼기 때문입니다."
    },
    "fullQuote": {
      "en": [
        "I built Exprism because my notes, my videos and my publishing tools never lived in the same place, and the AI options I tried either sent everything to the cloud or charged by credit. Exprism keeps your notes as ordinary Markdown files on your own computer, runs its AI locally by default (transcription, sorting and linking, with no credits counted), and connects those notes in a visual constellation. It also has a built in video editor with automatic silence cutting, multi account publishing, and a native MCP server so your own agents can work with your notes. I build it alone in France, I use it every day for my own work, and it is in Early Access on Mac and Windows at 19 euros per month, launch price locked for life."
      ],
      "de": [
        "Ich habe Exprism gebaut, weil meine Notizen, meine Videos und meine Veröffentlichungswerkzeuge nie am selben Ort lagen und die KI-Angebote, die ich ausprobiert habe, entweder alles in die Cloud schickten oder nach Credits abrechneten. Exprism speichert Ihre Notizen als gewöhnliche Markdown-Dateien auf Ihrem eigenen Computer, führt seine KI standardmäßig lokal aus (Transkription, Sortierung und Verknüpfung, ohne Credit-Zählung) und verbindet diese Notizen in einer visuellen Konstellation. Außerdem gibt es einen integrierten Videoeditor mit automatischem Herausschneiden von Stille, Veröffentlichung über mehrere Konten und einen nativen MCP-Server, damit Ihre eigenen Agenten mit Ihren Notizen arbeiten können. Ich entwickle es allein in Frankreich, nutze es täglich für meine eigene Arbeit, und es ist im Early Access für Mac und Windows für 19 Euro im Monat erhältlich, wobei der Einführungspreis lebenslang gilt."
      ],
      "fr": [
        "J'ai créé Exprism parce que mes notes, mes vidéos et mes outils de publication n'étaient jamais au même endroit, et que les solutions d'IA que j'ai essayées envoyaient tout dans le cloud ou facturaient au crédit. Exprism conserve vos notes sous forme de fichiers Markdown ordinaires sur votre propre ordinateur, exécute son IA en local par défaut (transcription, tri et mise en relation, sans décompte de crédits) et relie ces notes dans une constellation visuelle. Il comporte aussi un éditeur vidéo intégré avec coupe automatique des silences, la publication sur plusieurs comptes et un serveur MCP natif pour que vos propres agents puissent travailler avec vos notes. Je le développe seul en France, je l'utilise chaque jour pour mon propre travail, et il est disponible en accès anticipé sur Mac et Windows à 19 euros par mois, tarif de lancement garanti à vie."
      ],
      "ja": [
        "Exprismを作ったのは、ノートも動画も投稿ツールも同じ場所にまとまったことがなく、試したAIサービスはすべてをクラウドに送るか、クレジット制で課金するかのどちらかだったからです。Exprismはノートを普通のMarkdownファイルとしてあなた自身のコンピューターに保存し、AIは標準でローカル実行し（文字起こし、整理、リンク付け。クレジットのカウントはありません）、ノート同士を視覚的な星座のようにつなぎます。無音部分を自動でカットする内蔵動画エディター、複数アカウントへの投稿、そしてあなた自身のエージェントがノートを扱えるネイティブMCPサーバーも備えています。私はフランスで一人で開発し、自分の仕事で毎日使っています。MacとWindows向けにアーリーアクセス中で、月額19ユーロ、リリース記念価格はずっと据え置きです。"
      ],
      "zh": [
        "我开发Exprism，是因为我的笔记、视频和发布工具从来不在同一个地方，而我试过的AI方案要么把所有内容发送到云端，要么按积分收费。Exprism把您的笔记以普通Markdown文件的形式保存在您自己的电脑上，默认在本地运行AI（转写、整理和关联，不计积分），并以可视化星座图把这些笔记连接起来。它还内置可自动剪掉静音的视频编辑器、多账号发布功能，以及原生MCP服务器，让您自己的智能体能够处理您的笔记。我在法国独自开发它，自己的工作每天都在用。目前Mac和Windows版处于抢先体验阶段，每月19欧元，首发价格终身锁定。"
      ],
      "es": [
        "Creé Exprism porque mis notas, mis vídeos y mis herramientas de publicación nunca estaban en el mismo sitio, y las opciones de IA que probé o lo enviaban todo a la nube o cobraban por créditos. Exprism guarda tus notas como archivos Markdown normales en tu propio ordenador, ejecuta su IA en local por defecto (transcripción, clasificación y enlaces, sin contar créditos) y conecta esas notas en una constelación visual. También tiene un editor de vídeo integrado con corte automático de silencios, publicación en varias cuentas y un servidor MCP nativo para que tus propios agentes puedan trabajar con tus notas. Lo desarrollo solo en Francia, lo uso cada día para mi propio trabajo y está en acceso anticipado en Mac y Windows por 19 euros al mes, con el precio de lanzamiento fijado de por vida."
      ],
      "pt": [
        "Criei o Exprism porque minhas notas, meus vídeos e minhas ferramentas de publicação nunca ficavam no mesmo lugar, e as opções de IA que testei ou enviavam tudo para a nuvem ou cobravam por créditos. O Exprism guarda suas notas como arquivos Markdown comuns no seu próprio computador, roda a IA localmente por padrão (transcrição, organização e vinculação, sem contagem de créditos) e conecta essas notas em uma constelação visual. Ele também tem um editor de vídeo integrado com corte automático de silêncios, publicação em várias contas e um servidor MCP nativo para que seus próprios agentes trabalhem com suas notas. Desenvolvo sozinho na França, uso todos os dias no meu próprio trabalho, e ele está em acesso antecipado no Mac e no Windows por 19 euros por mês, com o preço de lançamento garantido para sempre."
      ],
      "ar": [
        "بنيت Exprism لأن ملاحظاتي ومقاطع الفيديو وأدوات النشر لم تجتمع قط في مكان واحد، ولأن خيارات الذكاء الاصطناعي التي جرّبتها كانت إما ترسل كل شيء إلى السحابة أو تحاسب بالأرصدة. يحفظ Exprism ملاحظاتك كملفات Markdown عادية على حاسوبك الخاص، ويشغّل الذكاء الاصطناعي محليًا بشكل افتراضي (التفريغ النصي والفرز والربط، دون احتساب أرصدة)، ويصل بين هذه الملاحظات في كوكبة مرئية. وفيه أيضًا محرر فيديو مدمج يقص فترات الصمت تلقائيًا، ونشر على عدة حسابات، وخادم MCP أصلي لتتمكن وكلاؤك من العمل على ملاحظاتك. أطوّره وحدي في فرنسا، وأستخدمه يوميًا في عملي، وهو متاح في مرحلة الوصول المبكر على Mac وWindows بسعر 19 يورو شهريًا، وسعر الإطلاق مثبّت مدى الحياة."
      ],
      "ko": [
        "제가 Exprism을 만든 이유는 노트와 영상, 게시 도구가 한 번도 같은 곳에 있지 않았고, 제가 써 본 AI 서비스는 모든 것을 클라우드로 보내거나 크레딧 단위로 요금을 매겼기 때문입니다. Exprism은 노트를 평범한 Markdown 파일로 사용자의 컴퓨터에 보관하고, AI를 기본적으로 로컬에서 실행하며(전사, 분류, 연결을 크레딧 차감 없이 처리합니다), 노트들을 시각적인 별자리 형태로 연결합니다. 무음 구간을 자동으로 잘라 주는 내장 영상 편집기, 여러 계정 게시, 그리고 사용자의 에이전트가 노트를 다룰 수 있는 네이티브 MCP 서버도 갖추고 있습니다. 저는 프랑스에서 혼자 개발하고 있고 제 작업에 매일 사용합니다. Mac과 Windows에서 얼리 액세스 중이며 월 19유로이고, 출시 가격은 평생 고정됩니다."
      ]
    }
  },
  compare: { noteApp: 'Built-in notes (plain files)', localLlm: true, ollama: true }, // verified 2026-12-15: exprism.app/en/features/local-ai/
  verdict: 'A one-person creator workspace with local AI that works offline; closed source, Early Access, last update September 2026.',
  reviewSlug: 'exprism-review',
  pqReview: {
    date: '2026-12-15',
    version: '0.1.39',
    versionSourceUrl: 'https://exprism.app/en/changelog/',
  },
  lastVerifiedDate: '2026-12-16',
  staleWarningSnoozeUntil: '2027-03-15', // owner 2026-12-15: founder says it is alive and will update; no stale banner until then
  lastUpstreamUpdate: '2026-09-01',
  lastUpstreamUpdateSource: 'https://exprism.app/en/changelog/',
}
