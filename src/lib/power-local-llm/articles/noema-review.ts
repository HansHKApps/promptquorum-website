// Noema Review: Multi-Format Local AI for iPhone, iPad, Mac, and Vision Pro
// Slug: noema-review
// Companion to: private-llm-review, pocketpal-ai-review, enclave-ai-review, locally-ai-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

const APP_STORE_URL = 'https://apps.apple.com/us/app/noema-local-ai-offline-llm/id6751169935'
const SITE_URL = 'https://noemaai.com/'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-en.webp',
    title: 'Noema Review: Multi-Format Local AI for iPhone, iPad, and Mac',
    seoTitle: 'Noema Review: Local AI App for iPhone & Mac',
    intro:
      'Noema, listed on the App Store as "Noema: Local AI & Offline LLM" (developer: [NoemaAI LLC](https://noemaai.com/ownership), founded by Armin Stamate), is a free app for iPhone, iPad, Mac (Apple Silicon), and Apple Vision Pro that runs open-source language models on-device. It is free to download from the [Apple App Store](' +
      APP_STORE_URL +
      '), with no subscription and no in-app purchases. The current version is 4.4, the app\'s latest update on November 16, 2026. The US App Store shows 4.4 out of 5 from 49 ratings. What sets Noema apart from many single-format mobile local AI apps is that it loads GGUF, MLX, ExecuTorch, and Core ML models and also uses Apple\'s on-device Foundation Models. It also supports document chat: importing PDFs and EPUBs and asking questions against indexed passages on the device. Recent releases add web search with sources, project work on the Mac, and sync across Apple devices.',
    metaDescription:
      'Noema review: free iPhone/iPad/Mac app supporting 5 model formats (GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models) plus on-device PDF/EPUB document chat. Pricing, privacy, and alternatives.',
    twitterDescription:
      'Noema review: a free app for iPhone, iPad, and Mac that runs local AI models in five formats — GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models — plus on-device document chat for PDFs and EPUBs.',
    audience:
      'iPhone, iPad, and Mac users evaluating a free, multi-format local-AI app with document chat against alternatives like Private LLM, PocketPal AI, and Enclave AI — covers supported formats, document Q&A, privacy, and the rating-sample-size caveat.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Silicon Mac (M1 or later)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema is a free iOS, iPadOS, macOS, and visionOS app from [NoemaAI LLC](https://noemaai.com/ownership) that runs open-source language models on-device in five ways: GGUF, MLX, ExecuTorch, Core ML, and Apple\'s own Foundation Models.** It costs nothing on the [Apple App Store](' +
      APP_STORE_URL +
      '), with no subscription or in-app purchases, and adds on-device document chat for PDFs and EPUBs. The US App Store shows 4.4 out of 5 from 49 ratings, a small sample that should not be read as equivalent to an app with thousands of reviews. Readers who want a longer public history should also compare it with [Private LLM](/power-local-llm/private-llm-review) or [Enclave AI](/power-local-llm/enclave-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Noema Is', anchor: 'what-is-noema' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Supported Model Formats', anchor: 'supported-model-formats' },
      { label: 'Document Chat: PDF and EPUB Q&A', anchor: 'document-chat' },
      { label: 'Web Search, Mac Projects, and Sync', anchor: 'web-search-mac-sync' },
      { label: 'Platforms and Requirements', anchor: 'platforms' },
      { label: 'Privacy: What Noema Does and Does Not Collect', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Noema vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Noema', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Noema', anchor: 'who-should-not-use' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema is a free iPhone, iPad, Mac, and Vision Pro app by NoemaAI LLC that runs local AI models in five formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs.',
          },
          {
            type: 'plain-terms',
            text: 'Most local-AI phone apps only run one type of model file. Noema can load several different types, plus Apple\'s own built-in AI model, so you are not stuck if your preferred model only ships in one format — and it can also read a PDF or EPUB you give it and answer questions grounded in that document, all without an internet connection.',
          },
        ],
        items: [
          'Price: free on the [Apple App Store](' + APP_STORE_URL + '); no subscription and no in-app purchases listed as of this review.',
          'Platforms: iPhone, iPad, Mac (Apple Silicon), and Apple Vision Pro — no official Android, Windows, or Linux app.',
          'Developer: [NoemaAI LLC](https://noemaai.com/ownership), founded by Armin Stamate ([press page](https://noemaai.com/press)).',
          'Model formats: GGUF, MLX, ExecuTorch, Core ML, and Apple\'s on-device Foundation Models — five formats in one app.',
          'Document chat: import PDFs and EPUBs; the app indexes passages for on-device, grounded question answering.',
          'Privacy: the developer states the app collects no data; no account is required to use it.',
          'Rating: 4.4 out of 5 from 49 ratings on the US App Store, still a small sample.',
          'Version 4.4, released November 16, 2026 (the app\'s latest update). Releases are frequent, so check the App Store for the current version.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'What Noema Is',
        content: [
          '**Noema is a native Apple app that downloads and runs open-source language models directly on an iPhone, iPad, Mac, or Vision Pro headset, with no server-side component required for local chat.** Once a model is downloaded, the app can generate a response without an internet connection.',
          'It is built by [NoemaAI LLC](https://noemaai.com/ownership), founded by Armin Stamate ([press page](https://noemaai.com/press)), which owns and operates both the app and the [noemaai.com](' +
          SITE_URL +
          ') site, per the site\'s own ownership page. The app is listed on the App Store under App Store ID 6751169935. This review checks the developer\'s claims (local chat without the cloud, no account for personal use, no data collection) against the App Store privacy label and the developer\'s privacy policy.',
          'The app updates often. Releases 4.0 to 4.4 shipped between September 21 and November 16, 2026, and the 4.4 notes list resumable multi-part downloads, an "Update All" option for models, LFM 3 on MLX, and crash fixes. That points to active maintenance.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Getting Noema running takes a few minutes and no account creation.**',
        ],
        numberedItems: [
          {
            title: 'Download the app',
            whyItMatters: 'Get [Noema from the Apple App Store](' + APP_STORE_URL + ') for free. There is no trial tier to worry about and no subscription to cancel later — the full app is free from the first launch.',
          },
          {
            title: 'Pick a model format and source',
            whyItMatters: 'Browse and download a GGUF model from Hugging Face directly inside the app, or use an MLX, ExecuTorch, or Core ML model, or fall back to Apple\'s built-in on-device Foundation Model if you would rather not download anything at all.',
          },
          {
            title: 'Import a document for document chat',
            whyItMatters: 'Add a PDF or EPUB from the Files app or iCloud Drive. Noema indexes the document\'s passages on-device so you can ask grounded questions about its content instead of only chatting from the model\'s general knowledge.',
          },
          {
            title: 'Chat, summarize, or generate flashcards',
            whyItMatters: 'Once a model and, optionally, a document are loaded, use the app entirely offline for chat, document summaries, notes, or flashcard generation.',
          },
          {
            title: 'Optional: enable web search or a remote provider',
            whyItMatters: 'By default Noema runs local-only. The developer\'s own site describes an "Off-grid Mode" that blocks external HTTP and HTTPS traffic; web search or a remote model provider is an explicit, separate opt-in rather than the default behavior.',
          },
        ],
        note: 'Exact download sizes, the current supported-model list, and minimum device requirements can change between App Store updates — confirm the current specifics inside the app or on [noemaai.com](' + SITE_URL + ') before committing to a large download on a limited data plan.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'Supported Model Formats',
        itemHeadings: true,
        content: [
          '**Noema\'s stated differentiator is loading models in five different formats rather than one.** Most mobile local-AI apps commit to a single runtime — llama.cpp and GGUF is the most common choice across this cluster of reviews. Noema instead supports GGUF, MLX, ExecuTorch, Core ML, and Apple\'s own on-device Foundation Models side by side, per the app\'s own App Store description and [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['Format', 'What it is', 'Why it matters here'],
        rows: [
          {
            'Format': 'GGUF',
            'What it is': 'The llama.cpp quantized model format used by most open-source local-AI apps and the majority of community-quantized models on Hugging Face.',
            'Why it matters here': 'Gives access to the largest pool of ready-to-use community model files without waiting for a format-specific conversion.',
          },
          {
            'Format': 'MLX',
            'What it is': 'Apple\'s own machine-learning array framework, built to use Apple Silicon\'s unified memory and Metal GPU acceleration directly.',
            'Why it matters here': 'Can run noticeably faster on Apple Silicon than a generic CPU-bound format, at the cost of only working well on Apple hardware.',
          },
          {
            'Format': 'ExecuTorch',
            'What it is': 'PyTorch\'s on-device inference runtime, designed for exporting PyTorch models to run efficiently on mobile and edge hardware.',
            'Why it matters here': 'Broadens the pool of models Noema can load beyond the GGUF/MLX ecosystem to models exported directly from PyTorch.',
          },
          {
            'Format': 'Core ML',
            'What it is': 'Apple\'s native machine-learning model format, optimized to run across the CPU, GPU, and Neural Engine on Apple devices.',
            'Why it matters here': 'Lets the app load models specifically optimized for Apple\'s Neural Engine rather than only general-purpose formats.',
          },
          {
            'Format': 'Apple Foundation Models',
            'What it is': 'Apple\'s built-in on-device language model, available to apps from iOS 26 on Apple Intelligence devices.',
            'Why it matters here': 'Lets a user try document chat or general chat immediately with zero model download, using the model already on the device.',
          },
        ],
        note: 'Format support and the exact model list can change between App Store updates. Confirm current format compatibility and hardware requirements for a specific model inside the app before relying on it.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'Document Chat: PDF and EPUB Q&A',
        content: [
          '**Noema imports PDFs and EPUBs, including textbooks, and indexes their passages on-device so a loaded model can answer questions about that specific document.** The developer says answers come with the source passages. This is retrieval-augmented generation (RAG) running on the device instead of against a cloud vector database.',
          'Beyond question answering, the app can generate summaries, notes, and flashcards from your material, and the developer also lists Markdown, text, and recordings as inputs. Vision-capable models handle images.',
          'This review has not independently benchmarked the retrieval accuracy of Noema\'s document indexing against dedicated desktop RAG tools — the description above reflects the developer\'s own stated feature set, not an independent accuracy test.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Web Search, Mac Projects, and Sync',
        content: [
          '**Noema now does more than local chat.** According to the developer, these features are part of current releases; PromptQuorum has not tested them.',
        ],
        items: [
          '**Web search and Deep Research.** Noema Search returns answers with sources you can check. Search queries leave your device and are passed to search engines.',
          '**Projects and Agent on Mac.** Keep a folder, instructions, and sources in one project; the agent proposes file edits and commands that you approve.',
          '**Constellation.** Chats and projects sync through your private iCloud, and iPhone, iPad, or Vision Pro can use models on your awake Mac.',
          '**Mac Direct edition.** A signed and notarized download from [NoemaAI](https://noemaai.com/mac) that adds terminal commands, Git review, and local MCP servers. It was at version 4.3 when the App Store app was at 4.4.',
          '**Own models.** NoemaAI publishes its Noema 1.5 4B and 2B models as open weights (post-trained from Qwen3.5); the developer says open weights are not the same as open source.',
          '**Teams.** NoemaAI also describes Noema Teams for organizations; the site shows no price.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Platforms and Requirements',
        itemHeadings: true,
        columns: ['Platform', 'What to expect', 'Important note'],
        rows: [
          {
            'Platform': 'iPhone / iPad',
            'What to expect': 'Requires iOS or iPadOS 18 or later; the developer lists A12 Bionic as the oldest supported chip.',
            'Important note': 'Larger models and larger imported documents need more free storage and RAM; smaller quantized models are the safer starting point on older devices.',
          },
          {
            'Platform': 'Mac',
            'What to expect': 'Apple Silicon Mac (M1 or later) with macOS 26 or later.',
            'Important note': 'Apple Silicon\'s unified memory generally allows larger models than an equivalent iPhone or iPad.',
          },
          {
            'Platform': 'Apple Vision Pro',
            'What to expect': 'Listed on the App Store; requires visionOS 26 or later.',
            'Important note': 'This review did not independently test the Vision Pro experience; treat it as App Store-listed compatibility rather than a hands-on verified feature.',
          },
          {
            'Platform': 'Android, Windows, Linux',
            'What to expect': 'No official app on Google Play, the Microsoft Store, or any Linux package repository, per the developer\'s own site.',
            'Important note': 'Readers on these platforms should look at [PocketPal AI](/power-local-llm/pocketpal-ai-review) (Android/iOS) or another cross-platform option instead.',
          },
        ],
        note: 'App size is about 489 MB on the App Store, and it offers 11 interface languages: English, German, French, Spanish, Japanese, Korean, Simplified Chinese, Arabic, Hindi, Romanian, and Turkish. The App Store lists a 13+ age rating.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy: What Noema Does and Does Not Collect',
        content: [
          '**Noema\'s App Store privacy label states the developer does not collect any data from the app**, and the app requires no account, login, or sign-up to use.',
          'The developer\'s site describes an "Off-grid Mode" that blocks external HTTP and HTTPS traffic made through Noema, and says local chat needs no cloud connection. Network features are optional. The privacy policy, last updated November 2, 2026, says Noema asks permission before it first sends your content to a third-party AI service, web search service, or remote transcription server.',
        ],
        items: [
          '**No account required.** Download and use the app without creating a profile or signing in.',
          '**No data collection, per the App Store label.** Apple\'s privacy nutrition label for this listing shows no data collected from the app.',
          '**Off-grid Mode.** The developer describes a mode that blocks external HTTP and HTTPS traffic made through Noema, for readers who want to stay offline.',
          '**Optional network features are opt-in.** Web search and remote-provider connections are described as features the user must explicitly enable, not the default state.',
          '**Local API and Constellation.** The developer describes a Local API for connecting other apps to models running in Noema on a Mac, and Constellation for using your Mac\'s models from iPhone, iPad, or Vision Pro. PromptQuorum has not audited either feature.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Free, no subscription',
            'What it means in real use': 'Every feature, including document chat, is available at no cost from the first launch.',
            'Limitation / caveat': 'A free app from a young company has a shorter track record than a paid app from a longer-established team.',
          },
          {
            'Benefit': 'Five supported model formats',
            'What it means in real use': 'GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models cover a wider slice of the model ecosystem than a single-format competitor.',
            'Limitation / caveat': 'More formats can mean more edge cases; recent release notes list fixes for crashes, downloads, and model handling.',
          },
          {
            'Benefit': 'On-device document chat',
            'What it means in real use': 'Ask questions, summarize, or build flashcards; with a local model the document stays on your device.',
            'Limitation / caveat': 'Retrieval accuracy on long or complex documents has not been independently benchmarked by PromptQuorum against dedicated desktop RAG tools.',
          },
          {
            'Benefit': 'No account, no data collection',
            'What it means in real use': 'Use the app immediately with nothing to sign up for; the App Store privacy label shows no data collected.',
            'Limitation / caveat': 'This review did not independently source-audit the app\'s code; it relies on the App Store privacy label and the developer\'s own claims.',
          },
          {
            'Benefit': 'Very active update cadence',
            'What it means in real use': 'Frequent releases suggest an actively maintained app rather than an abandoned one.',
            'Limitation / caveat': 'A high release frequency also means specific version numbers, feature details, and bug states in this review can go stale faster than for a slower-moving app — verify current behavior in the app.',
          },
          {
            'Benefit': 'Rated 4.4 out of 5',
            'What it means in real use': 'The average rating is strong.',
            'Limitation / caveat': 'That average rests on 49 US App Store ratings, a small sample that is not equivalent to a large, established rating base.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema vs. Alternatives',
        columns: ['App', 'Platforms', 'Price', 'Model flexibility', 'Key difference'],
        rows: [
          {
            'App': 'Noema',
            'Platforms': 'iPhone/iPad/Mac/Vision Pro (Apple only)',
            'Price': 'Free',
            'Model flexibility': 'Five formats: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Key difference': 'Multi-format loading plus on-device document chat; small rating sample so far',
          },
          {
            'App': '[Private LLM](/power-local-llm/private-llm-review)',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Price': '$4.99 one-time purchase',
            'Model flexibility': '140+ curated models; OmniQuant/GPTQ quantization',
            'Key difference': 'Paid, closed-source, curated library; on the App Store since June 2023',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iPhone, iPad, and Android',
            'Price': 'Free, open source',
            'Model flexibility': 'Any GGUF file the user sources from Hugging Face or elsewhere',
            'Key difference': 'Free and open-source; GGUF only, no document chat listed',
          },
          {
            'App': '[Enclave AI](/power-local-llm/enclave-ai-review)',
            'Platforms': 'iPhone/iPad/Mac (iOS 27 or later)',
            'Price': 'Free local use; Pro $9.99/month',
            'Model flexibility': 'Downloadable open models; cloud models with Pro',
            'Key difference': 'Voice chat and document chat; optional paid cloud access',
          },
          {
            'App': '[Locally AI](/power-local-llm/locally-ai-review)',
            'Platforms': 'iPhone/iPad/Mac',
            'Price': 'Free',
            'Model flexibility': 'Built on Apple MLX only; access to Apple\'s on-device foundation model',
            'Key difference': 'Free MLX-only alternative, versus Noema\'s five-format support',
          },
        ],
        note: 'Private LLM price: Apple App Store, December 13, 2026. Enclave Pro price: enclaveai.app (USD). Features of third-party apps change often.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Noema',
        items: [
          '**Apple users who want format flexibility.** Readers who already have model files in different formats — or who want to try GGUF, MLX, ExecuTorch, and Core ML models without switching apps — get all four plus Apple\'s built-in Foundation Model in one place.',
          '**Readers who want on-device document Q&A.** Importing a PDF or EPUB and asking grounded questions locally is a distinct feature not every mobile local-AI app offers.',
          '**Budget-conscious users.** The app is free with no subscription, which matters for readers who want to try local AI without committing money up front.',
          '**Early adopters comfortable with a young rating history.** Readers who accept that the 4.4-star average rests on 49 ratings and who value a frequently updated app over one with a longer public track record.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Noema',
        items: [
          '**Android, Windows, or Linux users.** Noema has no official app on any of these platforms. Choose [PocketPal AI](/power-local-llm/pocketpal-ai-review) (iPhone, iPad, and Android) or another cross-platform option instead.',
          '**Readers who want a long rating history before trusting an app.** With 49 US App Store ratings, readers who prioritize social proof should also weigh [Private LLM](/power-local-llm/private-llm-review), on the App Store since June 2023.',
          '**Readers who want the largest possible curated model library.** Noema\'s format flexibility is broad, but it does not ship a 140+ model curated library the way [Private LLM](/power-local-llm/private-llm-review) does.',
          '**Readers who require a fully open-source app.** NoemaAI publishes a limited community source edition under Apache 2.0, not the full source of the App Store app. [PocketPal AI](/power-local-llm/pocketpal-ai-review) is MIT-licensed.',
          '**Readers who need independent, third-party benchmarks of document-retrieval accuracy.** This review relies on the developer\'s own description of the document-chat feature, not an independent accuracy benchmark against dedicated RAG tools.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much does Noema cost?',
            a: 'Noema is [free on the Apple App Store](' + APP_STORE_URL + '), with no subscription and no in-app purchases listed (as listed on December 13, 2026). The developer\'s download page also offers the Mac Direct edition without stating a price. Confirm the current price before downloading.',
          },
          {
            q: 'What model formats does Noema support?',
            a: 'Noema loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple\'s own on-device Foundation Models, per the app\'s App Store description and [noemaai.com](' + SITE_URL + '). This multi-format support is broader than most single-format competing apps, which typically commit to only GGUF or only MLX.',
          },
          {
            q: 'Is Noema available on Android or Windows?',
            a: 'No official version exists on Google Play, the Microsoft Store, or any Linux package repository. Noema is built specifically for iPhone, iPad, Mac, and Apple Vision Pro.',
          },
          {
            q: 'Who develops Noema?',
            a: 'Noema is developed by NoemaAI LLC, founded by its CEO Armin Stamate, per the company\'s [press page](https://noemaai.com/press). The same company owns the app and website, per its [ownership page](https://noemaai.com/ownership).',
          },
          {
            q: 'What is document chat in Noema?',
            a: 'Document chat lets you import a PDF or EPUB, including textbooks, and ask questions grounded in that specific document. Noema indexes the document\'s passages on-device, a retrieval-style workflow similar in spirit to server-side RAG but running locally. The app can also generate summaries, notes, and flashcards from an imported document.',
          },
          {
            q: 'Does Noema work completely offline?',
            a: 'Yes, for local chat and document chat once a model and any document are loaded. The developer\'s own site describes an "Off-grid Mode" that blocks external HTTP and HTTPS traffic; optional features like web search or a remote model provider are separate, explicit opt-ins rather than the default.',
          },
          {
            q: 'Does Noema collect any personal data?',
            a: 'Apple\'s App Store privacy nutrition label for this listing states the developer does not collect any data from the app, and no account or sign-in is required. This review relies on the App Store\'s privacy label and the developer\'s own claims, not an independent source-code audit.',
          },
          {
            q: 'How reliable is Noema\'s 4.4-star rating?',
            a: 'The 4.4-out-of-5 average on the US App Store rests on 49 ratings, a small sample compared with apps that have thousands of reviews. Treat it as an early positive signal and check the current count on the App Store.',
          },
          {
            q: 'How does Noema compare to Private LLM?',
            a: 'Noema is free, loads five model types, and includes on-device document chat, with 49 US App Store ratings. [Private LLM](/power-local-llm/private-llm-review) costs $4.99 once, ships a curated library of 140+ models and has been on the App Store since June 2023. Choose Noema for format flexibility at no cost; choose Private LLM for a longer-established, curated app.',
          },
          {
            q: 'Is Noema open source?',
            a: 'Only in part. NoemaAI publishes a community source edition of the Apple client on [GitHub](https://github.com/noemaai-labs/noema) under Apache 2.0, and says it is deliberately limited: it is not the full App Store source code.',
          },
          {
            q: 'What do I need to run Noema?',
            a: 'An iPhone or iPad with iOS or iPadOS 18 or later and at least an A12 Bionic chip, an Apple Silicon Mac with macOS 26 or later, or Apple Vision Pro with visionOS 26 or later. You also need free storage for the models you download.',
          },
          {
            q: 'Does Noema send my chats to a cloud service?',
            a: 'Local models run on your device. Content reaches a third-party AI service only if you connect one, and the privacy policy says Noema asks permission first. Web search sends search queries to search engines.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Noema stands out for one verifiable reason: it loads GGUF, MLX, ExecuTorch, and Core ML models and also uses Apple\'s Foundation Models, where many competing apps commit to one format. It pairs that with on-device document chat for PDFs and EPUBs, free with no subscription, and recent releases add web search, Mac project work, and sync across Apple devices. The caveat is its small rating base: 4.4 stars from 49 US ratings is a positive early signal, not the track record a long-established app such as [Private LLM](/power-local-llm/private-llm-review) offers. Readers who want format flexibility and document chat at no cost should try it; readers who weight a longer public history should start with Private LLM or PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Noema on the App Store](' + APP_STORE_URL + ') — price, platform compatibility, privacy label, rating, version, and size.',
          '[Noema official site (noemaai.com)](' + SITE_URL + ') — product overview, supported model formats, document chat and privacy claims.',
          '[Noema ownership page](https://noemaai.com/ownership) — legal entity (NoemaAI LLC) behind the app and site.',
          '[NoemaAI press page](https://noemaai.com/press) — company and founder.',
          '[Noema changelog](https://noemaai.com/changelog) — release dates and version notes.',
          '[Noema privacy policy](https://noemaai.com/privacy) — optional network features and permissions.',
          '[Noema for Mac](https://noemaai.com/mac) and [installation requirements](https://noemaai.com/docs/installation) — Direct edition and system requirements.',
          '[Noema community source on GitHub](https://github.com/noemaai-labs/noema) — license and scope.',
          '[Private LLM on the App Store](https://apps.apple.com/us/app/private-llm-local-ai-chat/id6448106860) and [Enclave AI pricing](https://enclaveai.app/pricing) — comparison prices.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid, curated-library alternative with a longer release history.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source, GGUF-only alternative.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — another on-device AI app for comparison.',
          '[Locally AI Review](/power-local-llm/locally-ai-review) — a free, Apple MLX-only alternative.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-de.webp',
    title: 'Noema-Rezension: Multi-Format-KI lokal für iPhone, iPad und Mac',
    seoTitle: 'Noema-Rezension: Lokale KI-App für iPhone & Mac',
    intro:
      'Noema, im App Store als "Noema: Local AI & Offline LLM" gelistet (Entwickler: [NoemaAI LLC](https://noemaai.com/ownership), gegründet von Armin Stamate), ist eine kostenlose App für iPhone, iPad, Mac (Apple Silicon) und Apple Vision Pro, die Open-Source-Sprachmodelle auf dem Gerät ausführt. Sie ist kostenlos im [Apple App Store](' +
      APP_STORE_URL +
      ') erhältlich, ohne Abonnement und ohne In-App-Käufe. Die aktuelle Version ist 4.4, das letzte Update der App vom 16. November 2026. Der US-App-Store zeigt 4,4 von 5 Sternen aus 49 Bewertungen. Anders als viele lokale KI-Apps mit nur einem Format lädt Noema GGUF-, MLX-, ExecuTorch- und Core-ML-Modelle und nutzt außerdem Apples On-Device-Foundation-Models. Dazu kommt Dokument-Chat: PDFs und EPUBs importieren und Fragen zu indexierten Textstellen auf dem Gerät stellen. Neuere Versionen ergänzen Websuche mit Quellen, Projektarbeit auf dem Mac und Synchronisierung zwischen Apple-Geräten.',
    metaDescription:
      'Noema-Rezension: kostenlose iPhone/iPad/Mac-App mit 5 Modellformaten (GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models) plus PDF/EPUB-Dokument-Chat auf dem Gerät. Preis, Datenschutz und Alternativen.',
    twitterDescription:
      'Noema-Rezension: eine kostenlose App für iPhone, iPad und Mac, die lokale KI-Modelle in fünf Formaten ausführt — GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models — plus Dokument-Chat auf dem Gerät für PDFs und EPUBs.',
    audience:
      'iPhone-, iPad- und Mac-Nutzer, die eine kostenlose Multi-Format-App für lokale KI mit Dokument-Chat gegenüber Alternativen wie Private LLM, PocketPal AI und Enclave AI bewerten — behandelt unterstützte Formate, Dokument-Q&A, Datenschutz und die Einschränkung durch die kleine Bewertungsstichprobe.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Silicon Mac (M1 oder neuer)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema ist eine kostenlose iOS-, iPadOS-, macOS- und visionOS-App von [NoemaAI LLC](https://noemaai.com/ownership), die Open-Source-Sprachmodelle auf dem Gerät auf fünf Arten ausführt: GGUF, MLX, ExecuTorch, Core ML und Apples eigene Foundation Models.** Sie kostet nichts im [Apple App Store](' +
      APP_STORE_URL +
      '), ohne Abonnement oder In-App-Käufe, und bietet Dokument-Chat auf dem Gerät für PDFs und EPUBs. Der US-App-Store zeigt 4,4 von 5 aus 49 Bewertungen, eine kleine Stichprobe, die nicht mit Tausenden Bewertungen gleichzusetzen ist. Wer eine längere öffentliche Historie wünscht, sollte auch [Private LLM](/de/power-local-llm/private-llm-review) oder [Enclave AI](/de/power-local-llm/enclave-ai-review) vergleichen.',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was Noema ist', anchor: 'what-is-noema' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Unterstützte Modellformate', anchor: 'supported-model-formats' },
      { label: 'Dokument-Chat: PDF- und EPUB-Q&A', anchor: 'document-chat' },
      { label: 'Websuche, Mac-Projekte und Sync', anchor: 'web-search-mac-sync' },
      { label: 'Plattformen und Voraussetzungen', anchor: 'platforms' },
      { label: 'Datenschutz: Was Noema sammelt und was nicht', anchor: 'privacy' },
      { label: 'Kompromisse: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Noema vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer Noema nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer Noema nicht nutzen sollte', anchor: 'who-should-not-use' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Lektüre', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema ist eine kostenlose iPhone-, iPad-, Mac- und Vision-Pro-App der NoemaAI LLC, die lokale KI-Modelle in fünf Formaten ausführt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet.',
          },
          {
            type: 'plain-terms',
            text: 'Die meisten lokalen KI-Apps fürs Handy führen nur einen einzigen Modelltyp aus. Noema kann mehrere verschiedene Typen laden, dazu Apples eigenes integriertes KI-Modell, sodass Sie nicht feststecken, wenn Ihr bevorzugtes Modell nur in einem Format erscheint — und sie kann auch ein PDF oder EPUB lesen, das Sie ihr geben, und darauf gestützte Fragen beantworten, alles ohne Internetverbindung.',
          },
        ],
        items: [
          'Preis: kostenlos im [Apple App Store](' + APP_STORE_URL + '); kein Abonnement und keine In-App-Käufe zum Zeitpunkt dieser Rezension gelistet.',
          'Plattformen: iPhone, iPad, Mac (Apple Silicon) und Apple Vision Pro — keine offizielle Android-, Windows- oder Linux-App.',
          'Entwickler: [NoemaAI LLC](https://noemaai.com/ownership), gegründet von Armin Stamate ([Presseseite](https://noemaai.com/press)).',
          'Modellformate: GGUF, MLX, ExecuTorch, Core ML und Apples On-Device-Foundation-Models — fünf Formate in einer App.',
          'Dokument-Chat: PDFs und EPUBs importieren; die App indexiert Textstellen für fundierte Fragen und Antworten auf dem Gerät.',
          'Datenschutz: Der Entwickler gibt an, dass die App keine Daten sammelt; für die Nutzung ist kein Konto erforderlich.',
          'Bewertung: 4,4 von 5 aus 49 Bewertungen im US-App-Store, weiterhin eine kleine Stichprobe.',
          'Version 4.4 vom 16. November 2026 (das letzte Update der App). Neue Versionen erscheinen häufig, prüfen Sie den aktuellen Stand im App Store.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Was Noema ist',
        content: [
          '**Noema ist eine native Apple-App, die Open-Source-Sprachmodelle direkt auf einem iPhone, iPad, Mac oder Vision-Pro-Headset herunterlädt und ausführt, ohne dass eine serverseitige Komponente für lokalen Chat erforderlich ist.** Sobald ein Modell heruntergeladen ist, kann die App eine Antwort ohne Internetverbindung generieren.',
          'Entwickelt wird sie von [NoemaAI LLC](https://noemaai.com/ownership), gegründet von Armin Stamate ([Presseseite](https://noemaai.com/press)); das Unternehmen besitzt und betreibt die App und die Website [noemaai.com](' +
          SITE_URL +
          '), so die Ownership-Seite der Website. Die App ist im App Store unter der ID 6751169935 gelistet. Diese Rezension prüft die Angaben des Entwicklers (lokaler Chat ohne Cloud, kein Konto für die private Nutzung, keine Datensammlung) anhand des App-Store-Datenschutzlabels und der Datenschutzerklärung.',
          'Die App wird häufig aktualisiert. Die Versionen 4.0 bis 4.4 erschienen zwischen dem 21. September und dem 16. November 2026; die Hinweise zu 4.4 nennen fortsetzbare Downloads in Teilen, "Update All" für Modelle, LFM 3 auf MLX und Absturzkorrekturen. Das spricht für aktive Pflege.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Noema zum Laufen zu bringen dauert wenige Minuten und erfordert keine Kontoerstellung.**',
        ],
        numberedItems: [
          {
            title: 'App herunterladen',
            whyItMatters: 'Laden Sie [Noema aus dem Apple App Store](' + APP_STORE_URL + ') kostenlos herunter. Es gibt keine Testversion, um die man sich sorgen müsste, und kein Abonnement, das später gekündigt werden muss — die vollständige App ist ab dem ersten Start kostenlos.',
          },
          {
            title: 'Modellformat und -quelle wählen',
            whyItMatters: 'Durchsuchen und laden Sie ein GGUF-Modell direkt in der App von Hugging Face herunter, oder verwenden Sie ein MLX-, ExecuTorch- oder Core-ML-Modell, oder greifen Sie auf Apples integriertes On-Device-Foundation-Model zurück, wenn Sie lieber gar nichts herunterladen möchten.',
          },
          {
            title: 'Ein Dokument für Dokument-Chat importieren',
            whyItMatters: 'Fügen Sie ein PDF oder EPUB aus der Dateien-App oder iCloud Drive hinzu. Noema indexiert die Textstellen des Dokuments auf dem Gerät, sodass Sie fundierte Fragen zu dessen Inhalt stellen können, statt nur aus dem allgemeinen Wissen des Modells zu chatten.',
          },
          {
            title: 'Chatten, zusammenfassen oder Karteikarten erstellen',
            whyItMatters: 'Sobald ein Modell und optional ein Dokument geladen sind, nutzen Sie die App vollständig offline für Chat, Dokumentzusammenfassungen, Notizen oder die Erstellung von Karteikarten.',
          },
          {
            title: 'Optional: Websuche oder einen entfernten Anbieter aktivieren',
            whyItMatters: 'Standardmäßig läuft Noema ausschließlich lokal. Die eigene Website des Entwicklers beschreibt einen "Off-grid-Modus", der externen HTTP- und HTTPS-Verkehr blockiert; Websuche oder eine Verbindung zu einem entfernten Modellanbieter ist ein ausdrückliches, separates Opt-in und nicht das Standardverhalten.',
          },
        ],
        note: 'Genaue Downloadgrößen, die aktuelle Liste unterstützter Modelle und Mindestanforderungen an das Gerät können sich zwischen App-Store-Updates ändern — bestätigen Sie die aktuellen Angaben in der App oder auf [noemaai.com](' + SITE_URL + '), bevor Sie sich bei einem begrenzten Datentarif auf einen großen Download festlegen.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'Unterstützte Modellformate',
        itemHeadings: true,
        content: [
          '**Noemas erklärtes Unterscheidungsmerkmal ist das Laden von Modellen in fünf verschiedenen Formaten statt nur einem.** Die meisten mobilen KI-Apps für lokale Inferenz legen sich auf eine einzige Laufzeit fest — llama.cpp und GGUF ist die häufigste Wahl in diesem Cluster von Reviews. Noema unterstützt stattdessen GGUF, MLX, ExecuTorch, Core ML und Apples eigene On-Device-Foundation-Models nebeneinander, laut der eigenen App-Store-Beschreibung der App und [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['Format', 'Was es ist', 'Warum es hier wichtig ist'],
        rows: [
          {
            'Format': 'GGUF',
            'Was es ist': 'Das von llama.cpp genutzte quantisierte Modellformat, das von den meisten Open-Source-Apps für lokale KI und der Mehrheit der von der Community quantisierten Modelle auf Hugging Face verwendet wird.',
            'Warum es hier wichtig ist': 'Bietet Zugang zum größten Pool an einsatzbereiten Community-Modelldateien, ohne auf eine formatspezifische Konvertierung warten zu müssen.',
          },
          {
            'Format': 'MLX',
            'Was es ist': 'Apples eigenes Framework für maschinelles Lernen mit Arrays, entwickelt, um den Unified Memory und die Metal-GPU-Beschleunigung von Apple Silicon direkt zu nutzen.',
            'Warum es hier wichtig ist': 'Kann auf Apple Silicon spürbar schneller laufen als ein generisches, CPU-gebundenes Format, allerdings nur mit guter Leistung auf Apple-Hardware.',
          },
          {
            'Format': 'ExecuTorch',
            'Was es ist': 'PyTorchs Laufzeitumgebung für Inferenz auf dem Gerät, entwickelt, um PyTorch-Modelle für mobile und Edge-Hardware zu exportieren und effizient auszuführen.',
            'Warum es hier wichtig ist': 'Erweitert den Pool an Modellen, die Noema laden kann, über das GGUF/MLX-Ökosystem hinaus auf Modelle, die direkt aus PyTorch exportiert wurden.',
          },
          {
            'Format': 'Core ML',
            'Was es ist': 'Apples natives Format für maschinelles Lernen, optimiert, um auf CPU, GPU und Neural Engine von Apple-Geräten zu laufen.',
            'Warum es hier wichtig ist': 'Ermöglicht der App, Modelle zu laden, die speziell für Apples Neural Engine optimiert sind, statt nur allgemeine Formate.',
          },
          {
            'Format': 'Apple Foundation Models',
            'Was es ist': 'Apples integriertes On-Device-Sprachmodell, für Apps ab iOS 26 auf Geräten mit Apple Intelligence verfügbar.',
            'Warum es hier wichtig ist': 'Ermöglicht es, Dokument-Chat oder allgemeinen Chat sofort ohne jeglichen Modell-Download auszuprobieren, mit dem bereits auf dem Gerät vorhandenen Modell.',
          },
        ],
        note: 'Die Formatunterstützung und die genaue Modellliste können sich zwischen App-Store-Updates ändern. Bestätigen Sie die aktuelle Formatkompatibilität und die Hardwareanforderungen für ein bestimmtes Modell in der App, bevor Sie sich darauf verlassen.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'Dokument-Chat: PDF- und EPUB-Q&A',
        content: [
          '**Noema importiert PDFs und EPUBs, auch Lehrbücher, und indexiert ihre Textstellen auf dem Gerät, sodass ein geladenes Modell Fragen zu genau diesem Dokument beantworten kann.** Laut Entwickler werden die Quellstellen mit angezeigt. Das ist Retrieval-Augmented Generation (RAG) auf dem Gerät statt gegen eine Cloud-Vektordatenbank.',
          'Außerdem erstellt die App Zusammenfassungen, Notizen und Karteikarten aus Ihrem Material; der Entwickler nennt auch Markdown, Text und Aufnahmen als Eingaben. Vision-fähige Modelle verarbeiten Bilder.',
          'Diese Rezension hat die Retrieval-Genauigkeit von Noemas Dokumentindexierung nicht unabhängig gegenüber dedizierten Desktop-RAG-Tools benchmarkt — die obige Beschreibung gibt die vom Entwickler selbst angegebenen Funktionen wieder, keinen unabhängigen Genauigkeitstest.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Websuche, Mac-Projekte und Synchronisierung',
        content: [
          '**Noema kann inzwischen mehr als lokalen Chat.** Laut Entwickler gehören diese Funktionen zu den aktuellen Versionen; PromptQuorum hat sie nicht getestet.',
        ],
        items: [
          '**Websuche und Deep Research.** Noema Search liefert Antworten mit prüfbaren Quellen. Suchanfragen verlassen Ihr Gerät und gehen an Suchmaschinen.',
          '**Projekte und Agent auf dem Mac.** Ordner, Anweisungen und Quellen liegen in einem Projekt; der Agent schlägt Dateiänderungen und Befehle vor, die Sie freigeben.',
          '**Constellation.** Chats und Projekte werden über Ihre private iCloud synchronisiert, und iPhone, iPad oder Vision Pro können Modelle Ihres eingeschalteten Mac nutzen.',
          '**Mac-Direct-Edition.** Ein signierter, notarisierter Download von [NoemaAI](https://noemaai.com/mac) mit Terminalbefehlen, Git-Review und lokalen MCP-Servern. Er stand bei Version 4.3, als die App-Store-Version 4.4 war.',
          '**Eigene Modelle.** NoemaAI veröffentlicht Noema 1.5 4B und 2B als Open Weights (auf Qwen3.5 nachtrainiert); laut Entwickler ist das nicht dasselbe wie Open Source.',
          '**Teams.** NoemaAI beschreibt außerdem Noema Teams für Organisationen; ein Preis steht nicht auf der Website.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plattformen und Voraussetzungen',
        itemHeadings: true,
        columns: ['Plattform', 'Was Sie erwartet', 'Wichtiger Hinweis'],
        rows: [
          {
            'Plattform': 'iPhone / iPad',
            'Was Sie erwartet': 'Erfordert iOS oder iPadOS 18 oder neuer; ältester unterstützter Chip laut Entwickler: A12 Bionic.',
            'Wichtiger Hinweis': 'Größere Modelle und größere importierte Dokumente benötigen mehr freien Speicher und RAM; kleinere quantisierte Modelle sind auf älteren Geräten der sicherere Einstieg.',
          },
          {
            'Plattform': 'Mac',
            'Was Sie erwartet': 'Mac mit Apple Silicon (M1 oder neuer) und macOS 26 oder neuer.',
            'Wichtiger Hinweis': 'Der Unified Memory von Apple Silicon erlaubt generell größere Modelle als ein vergleichbares iPhone oder iPad.',
          },
          {
            'Plattform': 'Apple Vision Pro',
            'Was Sie erwartet': 'Im App Store gelistet; erfordert visionOS 26 oder neuer.',
            'Wichtiger Hinweis': 'Diese Rezension hat die Vision-Pro-Erfahrung nicht unabhängig getestet; behandeln Sie dies als im App Store gelistete Kompatibilität, nicht als praktisch verifiziertes Feature.',
          },
          {
            'Plattform': 'Android, Windows, Linux',
            'Was Sie erwartet': 'Laut eigener Website des Entwicklers keine offizielle App bei Google Play, im Microsoft Store oder in einem Linux-Paketverzeichnis.',
            'Wichtiger Hinweis': 'Leser auf diesen Plattformen sollten stattdessen [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) (Android/iOS) oder eine andere plattformübergreifende Option in Betracht ziehen.',
          },
        ],
        note: 'Die App ist laut App Store etwa 489 MB groß; die Oberfläche gibt es in Englisch plus zehn weiteren Sprachen (Arabisch, Französisch, Deutsch, Hindi, Japanisch, Koreanisch, Rumänisch, vereinfachtes Chinesisch, Spanisch, Türkisch). Der App Store weist eine Altersfreigabe ab 13 Jahren aus.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz: Was Noema sammelt und was nicht',
        content: [
          '**Noemas App-Store-Datenschutzlabel gibt an, dass der Entwickler keine Daten aus der App sammelt**, und die App erfordert kein Konto, kein Login und keine Registrierung zur Nutzung.',
          'Die Website des Entwicklers beschreibt einen "Off-grid-Modus", der externen HTTP- und HTTPS-Verkehr über Noema blockiert, und gibt an, dass lokaler Chat keine Cloud braucht. Netzwerkfunktionen sind optional. Laut Datenschutzerklärung (zuletzt geändert am 2. November 2026) fragt Noema um Erlaubnis, bevor Inhalte erstmals an einen KI-Dienst eines Dritten, eine Websuche oder einen entfernten Transkriptionsserver gehen.',
        ],
        items: [
          '**Kein Konto erforderlich.** Laden Sie die App herunter und nutzen Sie sie, ohne ein Profil zu erstellen oder sich anzumelden.',
          '**Keine Datensammlung laut App-Store-Label.** Apples Datenschutz-Nährwertkennzeichnung für diesen Eintrag zeigt keine gesammelten Daten aus der App.',
          '**Off-grid-Modus.** Laut Entwickler blockiert er externen HTTP- und HTTPS-Verkehr über Noema, für alle, die offline bleiben wollen.',
          '**Optionale Netzwerkfunktionen sind Opt-in.** Websuche und Verbindungen zu entfernten Anbietern werden als Funktionen beschrieben, die Nutzer ausdrücklich aktivieren müssen, nicht als Standardzustand.',
          '**Lokale API und Constellation.** Der Entwickler beschreibt eine lokale API, über die andere Apps Modelle in Noema auf dem Mac nutzen, und Constellation, um Mac-Modelle von iPhone, iPad oder Vision Pro aus zu verwenden. PromptQuorum hat beides nicht geprüft.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Kompromisse: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Vorbehalt'],
        rows: [
          {
            'Vorteil': 'Kostenlos, kein Abonnement',
            'Was das in der Praxis bedeutet': 'Jede Funktion, einschließlich Dokument-Chat, ist ab dem ersten Start kostenlos verfügbar.',
            'Einschränkung / Vorbehalt': 'Eine kostenlose App eines jungen Unternehmens hat eine kürzere Erfolgsbilanz als eine Bezahl-App eines länger etablierten Teams.',
          },
          {
            'Vorteil': 'Fünf unterstützte Modellformate',
            'Was das in der Praxis bedeutet': 'GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models decken einen breiteren Teil des Modell-Ökosystems ab als ein Konkurrent mit nur einem Format.',
            'Einschränkung / Vorbehalt': 'Mehr Formate können mehr Randfälle bedeuten; neuere Release Notes nennen Korrekturen bei Abstürzen, Downloads und Modellen.',
          },
          {
            'Vorteil': 'Dokument-Chat auf dem Gerät',
            'Was das in der Praxis bedeutet': 'Fragen, Zusammenfassungen, Karteikarten; mit lokalem Modell bleibt das Dokument auf Ihrem Gerät.',
            'Einschränkung / Vorbehalt': 'Die Retrieval-Genauigkeit bei langen oder komplexen Dokumenten wurde von PromptQuorum nicht unabhängig gegenüber dedizierten Desktop-RAG-Tools benchmarkt.',
          },
          {
            'Vorteil': 'Kein Konto, keine Datensammlung',
            'Was das in der Praxis bedeutet': 'Nutzen Sie die App sofort, ohne sich für irgendetwas anmelden zu müssen; das App-Store-Datenschutzlabel zeigt keine gesammelten Daten.',
            'Einschränkung / Vorbehalt': 'Diese Rezension hat den Quellcode der App nicht unabhängig geprüft; er stützt sich auf das App-Store-Datenschutzlabel und die eigenen Angaben des Entwicklers.',
          },
          {
            'Vorteil': 'Sehr aktive Update-Frequenz',
            'Was das in der Praxis bedeutet': 'Häufige Releases deuten auf eine aktiv gepflegte App hin statt auf ein aufgegebenes Projekt.',
            'Einschränkung / Vorbehalt': 'Eine hohe Release-Frequenz bedeutet auch, dass bestimmte Versionsnummern, Feature-Details und Fehlerzustände in dieser Rezension schneller veralten können als bei einer langsamer entwickelten App — prüfen Sie das aktuelle Verhalten in der App.',
          },
          {
            'Vorteil': 'Bewertet mit 4,4 von 5',
            'Was das in der Praxis bedeutet': 'Die durchschnittliche Bewertung ist stark.',
            'Einschränkung / Vorbehalt': 'Der Schnitt beruht auf 49 Bewertungen im US-App-Store, eine kleine Stichprobe ohne breite, etablierte Bewertungsbasis.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema vs. Alternativen',
        columns: ['App', 'Plattformen', 'Preis', 'Modellflexibilität', 'Wichtiger Unterschied'],
        rows: [
          {
            'App': 'Noema',
            'Plattformen': 'iPhone/iPad/Mac/Vision Pro (nur Apple)',
            'Preis': 'Kostenlos',
            'Modellflexibilität': 'Fünf Formate: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Wichtiger Unterschied': 'Multi-Format-Laden plus Dokument-Chat auf dem Gerät; bisher kleine Bewertungsstichprobe',
          },
          {
            'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Preis': '5,99 € Einmalkauf',
            'Modellflexibilität': '140+ kuratierte Modelle; OmniQuant/GPTQ-Quantisierung',
            'Wichtiger Unterschied': 'Kostenpflichtig, closed-source, kuratierte Bibliothek; seit Juni 2023 im App Store',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iPhone, iPad und Android',
            'Preis': 'Kostenlos, Open Source',
            'Modellflexibilität': 'Jede GGUF-Datei, die der Nutzer von Hugging Face oder anderswo bezieht',
            'Wichtiger Unterschied': 'Kostenlos und Open Source; nur GGUF, kein Dokument-Chat aufgeführt',
          },
          {
            'App': '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            'Plattformen': 'iPhone/iPad/Mac (ab iOS 27)',
            'Preis': 'Lokal kostenlos; Pro 9,99 $/Monat',
            'Modellflexibilität': 'Offene Modelle zum Download; Cloud-Modelle mit Pro',
            'Wichtiger Unterschied': 'Sprach- und Dokument-Chat; optionaler kostenpflichtiger Cloud-Zugang',
          },
          {
            'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
            'Plattformen': 'iPhone/iPad/Mac',
            'Preis': 'Kostenlos',
            'Modellflexibilität': 'Basiert ausschließlich auf Apple MLX; Zugang zu Apples On-Device-Foundation-Model',
            'Wichtiger Unterschied': 'Kostenlose, nur-MLX-Alternative, gegenüber Noemas Unterstützung für fünf Formate',
          },
        ],
        note: 'Preis von Private LLM: Apple App Store Deutschland, 13. Dezember 2026. Enclave Pro: US-Preis laut enclaveai.app. Funktionen von Drittanbieter-Apps ändern sich häufig.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer Noema nutzen sollte',
        items: [
          '**Apple-Nutzer, die Formatflexibilität wollen.** Leser, die bereits Modelldateien in unterschiedlichen Formaten haben — oder die GGUF-, MLX-, ExecuTorch- und Core-ML-Modelle ausprobieren möchten, ohne die App zu wechseln — bekommen alle vier plus Apples integriertes Foundation Model an einem Ort.',
          '**Leser, die On-Device-Dokument-Q&A wollen.** Ein PDF oder EPUB zu importieren und fundierte Fragen lokal zu stellen, ist ein eigenständiges Feature, das nicht jede mobile App für lokale KI bietet.',
          '**Budgetbewusste Nutzer.** Die App ist kostenlos, ohne Abonnement — wichtig für Leser, die lokale KI ohne Vorabkosten ausprobieren möchten.',
          '**Early Adopter, die mit einer jungen Bewertungshistorie leben können.** Wer akzeptiert, dass der 4,4-Sterne-Schnitt auf 49 Bewertungen beruht, und eine häufig aktualisierte App einer länger bekannten vorzieht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer Noema nicht nutzen sollte',
        items: [
          '**Android-, Windows- oder Linux-Nutzer.** Noema hat für diese Plattformen keine offizielle App. Wählen Sie [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) (iPhone, iPad und Android) oder eine andere plattformübergreifende Option.',
          '**Leser, die vor dem Vertrauen eine lange Bewertungshistorie wollen.** Bei 49 Bewertungen im US-App-Store lohnt der Blick auf [Private LLM](/de/power-local-llm/private-llm-review), seit Juni 2023 im App Store.',
          '**Leser, die die größtmögliche kuratierte Modellbibliothek wollen.** Noemas Formatflexibilität ist groß, aber sie liefert nicht die 140+ Modelle umfassende kuratierte Bibliothek, wie es [Private LLM](/de/power-local-llm/private-llm-review) tut.',
          '**Leser, die eine vollständig quelloffene App verlangen.** NoemaAI veröffentlicht nur eine begrenzte Community-Quellcodeausgabe unter Apache 2.0, nicht den vollständigen Code der App-Store-App. [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) steht unter MIT-Lizenz.',
          '**Leser, die unabhängige Drittbenchmarks der Dokument-Retrieval-Genauigkeit benötigen.** Diese Rezension stützt sich auf die eigene Beschreibung des Dokument-Chat-Features durch den Entwickler, nicht auf einen unabhängigen Genauigkeitsbenchmark gegenüber dedizierten RAG-Tools.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel kostet Noema?',
            a: 'Noema ist [kostenlos im Apple App Store](' + APP_STORE_URL + '), ohne Abonnement und ohne gelistete In-App-Käufe (Stand des Eintrags: 13. Dezember 2026). Die Download-Seite des Entwicklers bietet zudem die Mac-Direct-Edition ohne Preisangabe an. Prüfen Sie den aktuellen Preis vor dem Herunterladen.',
          },
          {
            q: 'Welche Modellformate unterstützt Noema?',
            a: 'Noema lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apples eigene On-Device-Foundation-Models, laut der eigenen App-Store-Beschreibung der App und [noemaai.com](' + SITE_URL + '). Diese Multi-Format-Unterstützung ist breiter als bei den meisten konkurrierenden Apps mit nur einem Format, die sich typischerweise nur auf GGUF oder nur auf MLX festlegen.',
          },
          {
            q: 'Ist Noema unter Android oder Windows verfügbar?',
            a: 'Es existiert keine offizielle Version bei Google Play, im Microsoft Store oder in einem Linux-Paketverzeichnis. Noema ist speziell für iPhone, iPad, Mac und Apple Vision Pro gebaut.',
          },
          {
            q: 'Wer entwickelt Noema?',
            a: 'Noema wird von der NoemaAI LLC entwickelt, die laut [Presseseite](https://noemaai.com/press) von CEO Armin Stamate gegründet wurde. Laut [Ownership-Seite](https://noemaai.com/ownership) gehören ihr App und Website.',
          },
          {
            q: 'Was ist Dokument-Chat in Noema?',
            a: 'Dokument-Chat lässt Sie ein PDF oder EPUB, einschließlich Lehrbücher, importieren und fundierte Fragen zu diesem spezifischen Dokument stellen. Noema indexiert die Textstellen des Dokuments auf dem Gerät — ein Retrieval-ähnlicher Ablauf, im Geiste ähnlich der serverseitigen RAG, aber lokal ausgeführt. Die App kann außerdem Zusammenfassungen, Notizen und Karteikarten aus einem importierten Dokument erstellen.',
          },
          {
            q: 'Funktioniert Noema vollständig offline?',
            a: 'Ja, für lokalen Chat und Dokument-Chat, sobald ein Modell und ein etwaiges Dokument geladen sind. Die eigene Website des Entwicklers beschreibt einen "Off-grid-Modus", der externen HTTP- und HTTPS-Verkehr blockiert; optionale Funktionen wie Websuche oder ein entfernter Modellanbieter sind separate, ausdrückliche Opt-ins und nicht der Standard.',
          },
          {
            q: 'Sammelt Noema persönliche Daten?',
            a: 'Apples App-Store-Datenschutz-Nährwertkennzeichnung für diesen Eintrag gibt an, dass der Entwickler keine Daten aus der App sammelt, und es ist kein Konto oder Login erforderlich. Diese Rezension stützt sich auf das App-Store-Datenschutzlabel und die eigenen Angaben des Entwicklers, nicht auf eine unabhängige Quellcode-Prüfung.',
          },
          {
            q: 'Wie verlässlich ist Noemas 4,4-Sterne-Bewertung?',
            a: 'Der Schnitt von 4,4 von 5 im US-App-Store beruht auf 49 Bewertungen, eine kleine Stichprobe im Vergleich zu Apps mit Tausenden Bewertungen. Werten Sie ihn als frühes positives Signal und prüfen Sie die aktuelle Anzahl im App Store.',
          },
          {
            q: 'Wie schneidet Noema im Vergleich zu Private LLM ab?',
            a: 'Noema ist kostenlos, lädt fünf Modelltypen und bietet Dokument-Chat auf dem Gerät, bei 49 Bewertungen im US-App-Store. [Private LLM](/de/power-local-llm/private-llm-review) kostet 5,99 € als Einmalkauf, hat eine kuratierte Bibliothek mit 140+ Modellen und ist seit Juni 2023 im App Store. Wählen Sie Noema für Formatflexibilität ohne Kosten, Private LLM für eine länger etablierte, kuratierte App.',
          },
          {
            q: 'Ist Noema Open Source?',
            a: 'Nur teilweise. NoemaAI veröffentlicht eine Community-Quellcodeausgabe des Apple-Clients auf [GitHub](https://github.com/noemaai-labs/noema) unter Apache 2.0 und bezeichnet sie als bewusst begrenzt: Sie ist nicht der vollständige Code der App-Store-App.',
          },
          {
            q: 'Was brauche ich, um Noema zu nutzen?',
            a: 'Ein iPhone oder iPad mit iOS bzw. iPadOS 18 oder neuer und mindestens A12 Bionic, einen Mac mit Apple Silicon und macOS 26 oder neuer oder eine Apple Vision Pro mit visionOS 26 oder neuer. Außerdem freien Speicher für die Modelle.',
          },
          {
            q: 'Sendet Noema meine Chats an einen Cloud-Dienst?',
            a: 'Lokale Modelle laufen auf Ihrem Gerät. Inhalte erreichen einen KI-Dienst eines Dritten nur, wenn Sie einen verbinden, und laut Datenschutzerklärung fragt Noema vorher um Erlaubnis. Die Websuche sendet Suchanfragen an Suchmaschinen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Noema sticht aus einem überprüfbaren Grund hervor: Die App lädt GGUF-, MLX-, ExecuTorch- und Core-ML-Modelle und nutzt zusätzlich Apples Foundation Models, während viele Konkurrenten auf ein Format setzen. Dazu kommt Dokument-Chat auf dem Gerät für PDFs und EPUBs, kostenlos ohne Abonnement, und neuere Versionen bringen Websuche, Projektarbeit auf dem Mac und Synchronisierung. Der Vorbehalt ist die kleine Bewertungsbasis: 4,4 Sterne aus 49 US-Bewertungen sind ein positives frühes Signal, nicht die Erfolgsbilanz einer lange etablierten App wie [Private LLM](/de/power-local-llm/private-llm-review). Wer Formatflexibilität und Dokument-Chat ohne Kosten sucht, sollte sie ausprobieren; wer eine längere Historie höher gewichtet, beginnt mit Private LLM oder PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Noema im App Store](' + APP_STORE_URL + ') — Preis, Plattformkompatibilität, Datenschutzlabel, Bewertung, Version und Größe.',
          '[Offizielle Noema-Website (noemaai.com)](' + SITE_URL + ') — Produktübersicht, unterstützte Modellformate, Dokument-Chat- und Datenschutzangaben.',
          '[Noema-Ownership-Seite](https://noemaai.com/ownership) — juristische Person (NoemaAI LLC) hinter der App und der Website.',
          '[NoemaAI-Presseseite](https://noemaai.com/press) — Unternehmen und Gründer.',
          '[Noema-Changelog](https://noemaai.com/changelog) — Veröffentlichungsdaten und Versionshinweise.',
          '[Noema-Datenschutzerklärung](https://noemaai.com/privacy) — optionale Netzwerkfunktionen und Berechtigungen.',
          '[Noema für Mac](https://noemaai.com/mac) und [Systemanforderungen](https://noemaai.com/docs/installation) — Direct-Edition und Voraussetzungen.',
          '[Noema-Community-Quellcode auf GitHub](https://github.com/noemaai-labs/noema) — Lizenz und Umfang.',
          '[Private LLM im App Store](https://apps.apple.com/de/app/private-llm-local-ai-chat/id6448106860) und [Preise von Enclave AI](https://enclaveai.app/pricing) — Vergleichspreise.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige Alternative mit kuratierter Bibliothek und längerer Release-Historie.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, Open-Source-Alternative nur für GGUF.',
          '[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — eine weitere On-Device-KI-App zum Vergleich.',
          '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose, nur-Apple-MLX-Alternative.',
          '[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — ein umfassenderes Verzeichnis von Tools für lokale LLMs auf allen Plattformen.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-fr.webp',
    title: 'Noema: notre avis — IA multi-format en local pour iPhone, iPad et Mac',
    seoTitle: 'Noema: avis — IA locale pour iPhone et Mac',
    intro:
      'Noema, référencée sur l\'App Store sous le nom "Noema: Local AI & Offline LLM" (développeur : [NoemaAI LLC](https://noemaai.com/ownership), fondée par Armin Stamate), est une application gratuite pour iPhone, iPad, Mac (Apple Silicon) et Apple Vision Pro qui exécute des modèles de langage open source sur l\'appareil. Elle se télécharge gratuitement sur l\'[App Store d\'Apple](' +
      APP_STORE_URL +
      '), sans abonnement ni achat intégré. La version actuelle est la 4.4, dernière mise à jour de l\'application le 16 novembre 2026. L\'App Store américain affiche 4,4 sur 5 pour 49 avis. Contrairement à de nombreuses applications d\'IA locale à format unique, Noema charge des modèles GGUF, MLX, ExecuTorch et Core ML et utilise aussi les Foundation Models d\'Apple. Elle propose un chat de documents : importez des PDF et EPUB et interrogez des passages indexés sur l\'appareil. Les versions récentes ajoutent la recherche web avec sources, des projets sur Mac et la synchronisation entre appareils Apple.',
    metaDescription:
      'Avis Noema : application gratuite iPhone/iPad/Mac prenant en charge 5 formats de modèles (GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models) et le chat de documents PDF/EPUB en local. Prix, confidentialité et alternatives.',
    twitterDescription:
      'Avis Noema : une application gratuite pour iPhone, iPad et Mac qui exécute des modèles d\'IA locale dans cinq formats — GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models — plus un chat de documents en local pour les PDF et EPUB.',
    audience:
      'Utilisateurs d\'iPhone, iPad et Mac évaluant une application gratuite multi-format d\'IA locale avec chat de documents face à des alternatives comme Private LLM, PocketPal AI et Enclave AI — couvre les formats pris en charge, les questions-réponses documentaires, la confidentialité et la réserve liée au petit échantillon d\'avis.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac Apple Silicon (M1 ou ultérieur)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema est une application gratuite iOS, iPadOS, macOS et visionOS de [NoemaAI LLC](https://noemaai.com/ownership), qui exécute des modèles open source sur l\'appareil de cinq façons : GGUF, MLX, ExecuTorch, Core ML et les Foundation Models d\'Apple.** Elle est gratuite sur l\'[App Store](' +
      APP_STORE_URL +
      '), sans abonnement ni achat intégré, avec un chat de documents PDF et EPUB sur l\'appareil. L\'App Store américain affiche 4,4 sur 5 pour 49 avis, un échantillon restreint. Pour un historique public plus long, comparez aussi [Private LLM](/fr/power-local-llm/private-llm-review) ou [Enclave AI](/fr/power-local-llm/enclave-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Ce qu\'est Noema', anchor: 'what-is-noema' },
      { label: 'Comment démarrer', anchor: 'how-to-get-started' },
      { label: 'Formats de modèles pris en charge', anchor: 'supported-model-formats' },
      { label: 'Chat de documents : questions-réponses PDF et EPUB', anchor: 'document-chat' },
      { label: 'Recherche web, projets Mac et sync', anchor: 'web-search-mac-sync' },
      { label: 'Plateformes et prérequis', anchor: 'platforms' },
      { label: 'Confidentialité : ce que Noema collecte ou non', anchor: 'privacy' },
      { label: 'Compromis : avantages et limites', anchor: 'tradeoffs' },
      { label: 'Noema face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'À qui Noema est destinée', anchor: 'who-should-use' },
      { label: 'À qui Noema n\'est pas destinée', anchor: 'who-should-not-use' },
      { label: 'Questions fréquemment posées', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'En bref',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema est une application gratuite pour iPhone, iPad, Mac et Vision Pro de NoemaAI LLC, qui exécute des modèles d\'IA locaux dans cinq formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil.',
          },
          {
            type: 'plain-terms',
            text: 'La plupart des applications d\'IA locale pour téléphone ne font tourner qu\'un seul type de fichier de modèle. Noema peut en charger plusieurs types différents, plus le modèle intégré d\'Apple, afin que vous ne soyez pas bloqué si votre modèle préféré n\'existe que dans un seul format — et elle peut aussi lire un PDF ou un EPUB que vous lui fournissez et répondre à des questions fondées sur ce document, le tout sans connexion internet.',
          },
        ],
        items: [
          'Prix : gratuite sur l\'[App Store d\'Apple](' + APP_STORE_URL + ') ; ni abonnement ni achat intégré répertorié au moment de cet avis.',
          'Plateformes : iPhone, iPad, Mac (Apple Silicon) et Apple Vision Pro — aucune application Android, Windows ou Linux officielle.',
          'Développeur : [NoemaAI LLC](https://noemaai.com/ownership), fondée par Armin Stamate ([page presse](https://noemaai.com/press)).',
          'Formats de modèles : GGUF, MLX, ExecuTorch, Core ML et les Foundation Models d\'Apple sur l\'appareil — cinq formats dans une seule application.',
          'Chat de documents : importez des PDF et EPUB ; l\'application indexe les passages pour des questions-réponses fondées, en local.',
          'Confidentialité : le développeur déclare que l\'application ne collecte aucune donnée ; aucun compte n\'est requis pour l\'utiliser.',
          'Note : 4,4 sur 5 pour 49 avis sur l\'App Store américain, un échantillon encore restreint.',
          'Version 4.4 du 16 novembre 2026 (dernière mise à jour de l\'application). Les versions se succèdent vite, vérifiez la version actuelle sur l\'App Store.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Ce qu\'est Noema',
        content: [
          '**Noema est une application Apple native qui télécharge et exécute des modèles de langage open source directement sur un iPhone, un iPad, un Mac ou un casque Vision Pro, sans aucun composant serveur requis pour le chat local.** Une fois un modèle téléchargé, l\'application peut générer une réponse sans connexion internet.',
          'Elle est développée par [NoemaAI LLC](https://noemaai.com/ownership), fondée par Armin Stamate ([page presse](https://noemaai.com/press)), qui possède et exploite l\'application et le site [noemaai.com](' +
          SITE_URL +
          '), selon la page de propriété du site. L\'application porte l\'identifiant App Store 6751169935. Cet avis confronte les affirmations du développeur (chat local sans cloud, pas de compte pour un usage personnel, aucune collecte de données) à l\'étiquette de confidentialité de l\'App Store et à la politique de confidentialité.',
          'L\'application est souvent mise à jour. Les versions 4.0 à 4.4 sont sorties entre le 21 septembre et le 16 novembre 2026 ; les notes de la 4.4 citent les téléchargements reprenables en plusieurs parties, "Update All" pour les modèles, LFM 3 sur MLX et des correctifs de plantages. Cela indique une maintenance active.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Comment démarrer',
        content: [
          '**Mettre Noema en route prend quelques minutes et ne nécessite aucune création de compte.**',
        ],
        numberedItems: [
          {
            title: 'Télécharger l\'application',
            whyItMatters: 'Récupérez [Noema sur l\'App Store d\'Apple](' + APP_STORE_URL + ') gratuitement. Il n\'y a pas de palier d\'essai à surveiller ni d\'abonnement à résilier plus tard — l\'application complète est gratuite dès le premier lancement.',
          },
          {
            title: 'Choisir un format et une source de modèle',
            whyItMatters: 'Parcourez et téléchargez un modèle GGUF depuis Hugging Face directement dans l\'application, ou utilisez un modèle MLX, ExecuTorch ou Core ML, ou repliez-vous sur le Foundation Model intégré d\'Apple si vous préférez ne rien télécharger du tout.',
          },
          {
            title: 'Importer un document pour le chat de documents',
            whyItMatters: 'Ajoutez un PDF ou un EPUB depuis l\'application Fichiers ou iCloud Drive. Noema indexe les passages du document en local afin que vous puissiez poser des questions fondées sur son contenu plutôt que de discuter uniquement à partir des connaissances générales du modèle.',
          },
          {
            title: 'Discuter, résumer ou générer des fiches de révision',
            whyItMatters: 'Une fois un modèle et, éventuellement, un document chargés, utilisez l\'application entièrement hors ligne pour le chat, les résumés de documents, les notes ou la génération de fiches de révision.',
          },
          {
            title: 'Optionnel : activer la recherche web ou un fournisseur distant',
            whyItMatters: 'Par défaut, Noema fonctionne uniquement en local. Le site du développeur décrit un « mode hors réseau » qui bloque le trafic HTTP et HTTPS externe ; la recherche web ou un fournisseur de modèle distant est une option explicite et distincte, et non le comportement par défaut.',
          },
        ],
        note: 'Les tailles de téléchargement exactes, la liste actuelle des modèles pris en charge et les prérequis matériels minimums peuvent changer d\'une mise à jour de l\'App Store à l\'autre — vérifiez les informations actuelles dans l\'application ou sur [noemaai.com](' + SITE_URL + ') avant de vous engager dans un gros téléchargement avec un forfait de données limité.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'Formats de modèles pris en charge',
        itemHeadings: true,
        content: [
          '**Le principal argument de différenciation de Noema est de charger les modèles dans cinq formats différents plutôt qu\'un seul.** La plupart des applications mobiles d\'IA locale s\'engagent sur un seul environnement d\'exécution — llama.cpp et GGUF est le choix le plus courant dans ce groupe d\'avis. Noema prend au contraire en charge GGUF, MLX, ExecuTorch, Core ML et les Foundation Models d\'Apple côte à côte, selon la propre description App Store de l\'application et [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['Format', 'Ce que c\'est', 'Pourquoi c\'est important ici'],
        rows: [
          {
            'Format': 'GGUF',
            'Ce que c\'est': 'Le format de modèle quantifié de llama.cpp, utilisé par la plupart des applications d\'IA locale open source et la majorité des modèles quantifiés par la communauté sur Hugging Face.',
            'Pourquoi c\'est important ici': 'Donne accès au plus grand réservoir de fichiers de modèles communautaires prêts à l\'emploi sans attendre une conversion spécifique au format.',
          },
          {
            'Format': 'MLX',
            'Ce que c\'est': 'Le framework de tableaux pour l\'apprentissage automatique propre à Apple, conçu pour exploiter directement la mémoire unifiée et l\'accélération GPU Metal d\'Apple Silicon.',
            'Pourquoi c\'est important ici': 'Peut fonctionner nettement plus vite sur Apple Silicon qu\'un format générique reposant sur le CPU, au prix de ne bien fonctionner que sur le matériel Apple.',
          },
          {
            'Format': 'ExecuTorch',
            'Ce que c\'est': 'L\'environnement d\'exécution d\'inférence sur l\'appareil de PyTorch, conçu pour exporter des modèles PyTorch et les exécuter efficacement sur du matériel mobile et embarqué.',
            'Pourquoi c\'est important ici': 'Élargit le réservoir de modèles que Noema peut charger au-delà de l\'écosystème GGUF/MLX, vers des modèles exportés directement depuis PyTorch.',
          },
          {
            'Format': 'Core ML',
            'Ce que c\'est': 'Le format natif d\'apprentissage automatique d\'Apple, optimisé pour fonctionner sur le CPU, le GPU et le moteur neuronal des appareils Apple.',
            'Pourquoi c\'est important ici': 'Permet à l\'application de charger des modèles spécifiquement optimisés pour le moteur neuronal d\'Apple plutôt que seulement des formats génériques.',
          },
          {
            'Format': 'Apple Foundation Models',
            'Ce que c\'est': 'Le modèle de langage intégré d\'Apple, accessible aux applications dès iOS 26 sur les appareils Apple Intelligence.',
            'Pourquoi c\'est important ici': 'Permet d\'essayer immédiatement le chat de documents ou le chat général sans aucun téléchargement de modèle, en utilisant celui déjà présent sur l\'appareil.',
          },
        ],
        note: 'La prise en charge des formats et la liste exacte des modèles peuvent changer d\'une mise à jour de l\'App Store à l\'autre. Vérifiez la compatibilité de format actuelle et les prérequis matériels pour un modèle donné dans l\'application avant de vous y fier.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'Chat de documents : questions-réponses PDF et EPUB',
        content: [
          '**Noema importe des PDF et EPUB, y compris des manuels, et indexe leurs passages sur l\'appareil pour qu\'un modèle chargé réponde à des questions sur ce document.** Selon le développeur, les réponses affichent les passages sources. C\'est une génération augmentée par recherche (RAG) exécutée sur l\'appareil, sans base vectorielle cloud.',
          'L\'application crée aussi des résumés, notes et fiches à partir de vos documents ; le développeur cite également Markdown, texte et enregistrements. Les modèles vision traitent les images.',
          'Cet avis n\'a pas testé de manière indépendante la précision de récupération de l\'indexation documentaire de Noema face à des outils RAG de bureau dédiés — la description ci-dessus reflète les fonctionnalités déclarées par le développeur lui-même, pas un test de précision indépendant.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Recherche web, projets sur Mac et synchronisation',
        content: [
          '**Noema ne se limite plus au chat local.** Selon le développeur, ces fonctions font partie des versions actuelles ; PromptQuorum ne les a pas testées.',
        ],
        items: [
          '**Recherche web et Deep Research.** Noema Search répond avec des sources vérifiables. Les requêtes quittent votre appareil et sont transmises à des moteurs de recherche.',
          '**Projets et agent sur Mac.** Dossier, consignes et sources réunis dans un projet ; l\'agent propose des modifications et des commandes que vous approuvez.',
          '**Constellation.** Chats et projets se synchronisent via votre iCloud privé, et iPhone, iPad ou Vision Pro peuvent utiliser les modèles de votre Mac allumé.',
          '**Édition Direct pour Mac.** Téléchargement signé et notarisé chez [NoemaAI](https://noemaai.com/mac), avec commandes terminal, revue Git et serveurs MCP locaux. Elle était en 4.3 quand la version App Store était en 4.4.',
          '**Modèles maison.** NoemaAI publie Noema 1.5 4B et 2B en open weights (post-entraînés sur Qwen3.5) ; le développeur précise que ce n\'est pas de l\'open source.',
          '**Teams.** NoemaAI décrit aussi Noema Teams pour les organisations ; le site n\'affiche pas de prix.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plateformes et prérequis',
        itemHeadings: true,
        columns: ['Plateforme', 'À quoi s\'attendre', 'Remarque importante'],
        rows: [
          {
            'Plateforme': 'iPhone / iPad',
            'À quoi s\'attendre': 'Nécessite iOS ou iPadOS 18 ou plus ; puce la plus ancienne prise en charge selon le développeur : A12 Bionic.',
            'Remarque importante': 'Les modèles plus volumineux et les documents importés plus volumineux nécessitent plus d\'espace libre et de RAM ; les modèles quantifiés plus petits constituent le point de départ le plus sûr sur les appareils plus anciens.',
          },
          {
            'Plateforme': 'Mac',
            'À quoi s\'attendre': 'Mac Apple Silicon (M1 ou plus) avec macOS 26 ou version ultérieure.',
            'Remarque importante': 'La mémoire unifiée d\'Apple Silicon permet généralement des modèles plus volumineux qu\'un iPhone ou iPad équivalent.',
          },
          {
            'Plateforme': 'Apple Vision Pro',
            'À quoi s\'attendre': 'Référencé sur l\'App Store ; nécessite visionOS 26 ou plus.',
            'Remarque importante': 'Cet avis n\'a pas testé l\'expérience Vision Pro de manière indépendante ; considérez cela comme une compatibilité répertoriée sur l\'App Store plutôt qu\'une fonctionnalité vérifiée en pratique.',
          },
          {
            'Plateforme': 'Android, Windows, Linux',
            'À quoi s\'attendre': 'Aucune application officielle sur Google Play, le Microsoft Store ou un dépôt de paquets Linux, selon le site du développeur.',
            'Remarque importante': 'Les lecteurs sur ces plateformes devraient plutôt regarder [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) (Android/iOS) ou une autre option multiplateforme.',
          },
        ],
        note: 'L\'application pèse environ 489 Mo sur l\'App Store ; l\'interface est disponible en anglais et dans dix autres langues (arabe, français, allemand, hindi, japonais, coréen, roumain, chinois simplifié, espagnol, turc). L\'App Store indique une classification 13+.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité : ce que Noema collecte ou non',
        content: [
          '**L\'étiquette de confidentialité App Store de Noema indique que le développeur ne collecte aucune donnée depuis l\'application**, et l\'application ne nécessite ni compte, ni connexion, ni inscription pour être utilisée.',
          'Le site du développeur décrit un « Off-grid Mode » qui bloque le trafic HTTP et HTTPS externe passant par Noema et indique que le chat local n\'a pas besoin du cloud. Les fonctions réseau sont facultatives. La politique de confidentialité (mise à jour le 2 novembre 2026) précise que Noema demande l\'autorisation avant d\'envoyer pour la première fois vos contenus à un service d\'IA tiers, à une recherche web ou à un serveur de transcription distant.',
        ],
        items: [
          '**Aucun compte requis.** Téléchargez et utilisez l\'application sans créer de profil ni vous connecter.',
          '**Aucune collecte de données, selon l\'étiquette App Store.** L\'étiquette nutritionnelle de confidentialité d\'Apple pour cette fiche montre qu\'aucune donnée n\'est collectée par l\'application.',
          '**Off-grid Mode.** Selon le développeur, il bloque le trafic HTTP et HTTPS externe passant par Noema, pour rester hors ligne.',
          '**Les fonctionnalités réseau optionnelles sont facultatives.** La recherche web et les connexions à des fournisseurs distants sont décrites comme des fonctionnalités que l\'utilisateur doit activer explicitement, pas l\'état par défaut.',
          '**API locale et Constellation.** Le développeur décrit une API locale permettant à d\'autres applications d\'utiliser les modèles de Noema sur Mac, et Constellation pour employer les modèles du Mac depuis iPhone, iPad ou Vision Pro. PromptQuorum n\'a audité aucune des deux.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: ['Avantage', 'Ce que cela signifie en pratique', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Gratuite, sans abonnement',
            'Ce que cela signifie en pratique': 'Chaque fonctionnalité, y compris le chat de documents, est disponible gratuitement dès le premier lancement.',
            'Limite / réserve': 'Une application gratuite d\'une jeune entreprise a un historique plus court qu\'une application payante d\'une équipe plus établie.',
          },
          {
            'Avantage': 'Cinq formats de modèles pris en charge',
            'Ce que cela signifie en pratique': 'GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models couvrent une part plus large de l\'écosystème de modèles qu\'un concurrent limité à un seul format.',
            'Limite / réserve': 'Plus de formats peut signifier plus de cas limites ; les notes récentes citent des correctifs de plantages, téléchargements et modèles.',
          },
          {
            'Avantage': 'Chat de documents en local',
            'Ce que cela signifie en pratique': 'Questions, résumés, fiches ; avec un modèle local, le document reste sur votre appareil.',
            'Limite / réserve': 'La précision de récupération sur des documents longs ou complexes n\'a pas été testée de manière indépendante par PromptQuorum face à des outils RAG de bureau dédiés.',
          },
          {
            'Avantage': 'Aucun compte, aucune collecte de données',
            'Ce que cela signifie en pratique': 'Utilisez l\'application immédiatement sans rien à créer ; l\'étiquette de confidentialité App Store montre qu\'aucune donnée n\'est collectée.',
            'Limite / réserve': 'Cet avis n\'a pas audité le code source de l\'application de manière indépendante ; il s\'appuie sur l\'étiquette de confidentialité App Store et les affirmations du développeur lui-même.',
          },
          {
            'Avantage': 'Rythme de mise à jour très actif',
            'Ce que cela signifie en pratique': 'Des publications fréquentes suggèrent une application activement maintenue plutôt qu\'abandonnée.',
            'Limite / réserve': 'Une fréquence de publication élevée signifie aussi que les numéros de version précis, les détails des fonctionnalités et l\'état des bugs de cet avis peuvent devenir obsolètes plus vite que pour une application évoluant plus lentement — vérifiez le comportement actuel dans l\'application.',
          },
          {
            'Avantage': 'Notée 4,4 sur 5',
            'Ce que cela signifie en pratique': 'La note moyenne est élevée.',
            'Limite / réserve': 'Cette moyenne repose sur 49 avis de l\'App Store américain, un échantillon restreint.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema face aux alternatives',
        columns: ['Application', 'Plateformes', 'Prix', 'Flexibilité des modèles', 'Différence clé'],
        rows: [
          {
            'Application': 'Noema',
            'Plateformes': 'iPhone/iPad/Mac/Vision Pro (Apple uniquement)',
            'Prix': 'Gratuite',
            'Flexibilité des modèles': 'Cinq formats : GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Différence clé': 'Chargement multi-format plus chat de documents en local ; échantillon d\'avis encore restreint',
          },
          {
            'Application': '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Prix': '5,99 € à l\'achat unique',
            'Flexibilité des modèles': '140+ modèles sélectionnés ; quantification OmniQuant/GPTQ',
            'Différence clé': 'Payante, code fermé, bibliothèque organisée ; sur l\'App Store depuis juin 2023',
          },
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iPhone, iPad et Android',
            'Prix': 'Gratuite, open source',
            'Flexibilité des modèles': 'N\'importe quel fichier GGUF que l\'utilisateur récupère sur Hugging Face ou ailleurs',
            'Différence clé': 'Gratuite et open source ; GGUF uniquement, pas de chat de documents mentionné',
          },
          {
            'Application': '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            'Plateformes': 'iPhone/iPad/Mac (iOS 27 ou plus)',
            'Prix': 'Usage local gratuit ; Pro 9,99 $/mois',
            'Flexibilité des modèles': 'Modèles ouverts à télécharger ; modèles cloud avec Pro',
            'Différence clé': 'Chat vocal et de documents ; accès cloud payant facultatif',
          },
          {
            'Application': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            'Plateformes': 'iPhone/iPad/Mac',
            'Prix': 'Gratuite',
            'Flexibilité des modèles': 'Construite uniquement sur Apple MLX ; accès au modèle Foundation intégré d\'Apple',
            'Différence clé': 'Alternative gratuite exclusivement MLX, contre les cinq formats pris en charge par Noema',
          },
        ],
        note: 'Prix de Private LLM : App Store français, 13 décembre 2026. Enclave Pro : prix en dollars selon enclaveai.app. Les fonctions des applications tierces changent souvent.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui Noema est destinée',
        items: [
          '**Les utilisateurs Apple qui veulent de la flexibilité de format.** Les lecteurs qui possèdent déjà des fichiers de modèles dans différents formats — ou qui veulent essayer des modèles GGUF, MLX, ExecuTorch et Core ML sans changer d\'application — obtiennent les quatre plus le Foundation Model intégré d\'Apple au même endroit.',
          '**Les lecteurs qui veulent des questions-réponses documentaires en local.** Importer un PDF ou un EPUB et poser des questions fondées localement est une fonctionnalité distincte que toutes les applications mobiles d\'IA locale n\'offrent pas.',
          '**Les utilisateurs soucieux de leur budget.** L\'application est gratuite, sans abonnement, ce qui compte pour les lecteurs qui veulent essayer l\'IA locale sans engager d\'argent au préalable.',
          '**Les adeptes précoces qui acceptent un historique d\'avis récent.** Ceux qui admettent que la moyenne de 4,4 repose sur 49 avis et préfèrent une application souvent mise à jour à une plus ancienne.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'À qui Noema n\'est pas destinée',
        items: [
          '**Utilisateurs d\'Android, Windows ou Linux.** Noema n\'a pas d\'application officielle sur ces plateformes. Choisissez [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) (iPhone, iPad et Android) ou une autre option multiplateforme.',
          '**Lecteurs voulant un long historique d\'avis.** Avec 49 avis sur l\'App Store américain, regardez aussi [Private LLM](/fr/power-local-llm/private-llm-review), présente sur l\'App Store depuis juin 2023.',
          '**Les lecteurs qui veulent la plus grande bibliothèque de modèles sélectionnés possible.** La flexibilité de format de Noema est large, mais elle ne propose pas une bibliothèque sélectionnée de 140+ modèles comme le fait [Private LLM](/fr/power-local-llm/private-llm-review).',
          '**Lecteurs exigeant une application entièrement open source.** NoemaAI publie une édition communautaire limitée sous Apache 2.0, pas le code complet de l\'application de l\'App Store. [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) est sous licence MIT.',
          '**Les lecteurs qui ont besoin de benchmarks indépendants et tiers sur la précision de récupération documentaire.** Cet avis s\'appuie sur la description du développeur lui-même de la fonctionnalité de chat de documents, pas sur un benchmark de précision indépendant face à des outils RAG dédiés.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Combien coûte Noema ?',
            a: 'Noema est [gratuite sur l\'App Store d\'Apple](' + APP_STORE_URL + '), sans abonnement ni achat intégré répertorié (fiche au 13 décembre 2026). La page de téléchargement du développeur propose aussi l\'édition Direct pour Mac sans indiquer de prix. Vérifiez le prix actuel avant de télécharger.',
          },
          {
            q: 'Quels formats de modèles Noema prend-elle en charge ?',
            a: 'Noema charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et les Foundation Models d\'Apple sur l\'appareil, selon la description App Store de l\'application et [noemaai.com](' + SITE_URL + '). Cette prise en charge multi-format est plus large que la plupart des applications concurrentes limitées à un seul format, qui se limitent généralement à GGUF ou à MLX uniquement.',
          },
          {
            q: 'Noema est-elle disponible sur Android ou Windows ?',
            a: 'Aucune version officielle n\'existe sur Google Play, le Microsoft Store ou un dépôt de paquets Linux. Noema est conçue spécifiquement pour iPhone, iPad, Mac et Apple Vision Pro.',
          },
          {
            q: 'Qui développe Noema ?',
            a: 'Noema est développée par NoemaAI LLC, fondée par son PDG Armin Stamate selon la [page presse](https://noemaai.com/press). L\'entreprise possède l\'application et le site, selon sa [page de propriété](https://noemaai.com/ownership).',
          },
          {
            q: 'Qu\'est-ce que le chat de documents dans Noema ?',
            a: 'Le chat de documents permet d\'importer un PDF ou un EPUB, y compris des manuels scolaires, et de poser des questions fondées sur ce document précis. Noema indexe les passages du document en local, un fonctionnement de type recherche documentaire proche dans l\'esprit de la RAG côté serveur, mais exécuté en local. L\'application peut aussi générer des résumés, des notes et des fiches de révision à partir d\'un document importé.',
          },
          {
            q: 'Noema fonctionne-t-elle entièrement hors ligne ?',
            a: 'Oui, pour le chat local et le chat de documents une fois qu\'un modèle et un éventuel document sont chargés. Le site du développeur décrit un « mode hors réseau » qui bloque le trafic HTTP et HTTPS externe ; les fonctionnalités optionnelles comme la recherche web ou un fournisseur de modèle distant sont des options explicites et distinctes, pas le comportement par défaut.',
          },
          {
            q: 'Noema collecte-t-elle des données personnelles ?',
            a: 'L\'étiquette nutritionnelle de confidentialité App Store d\'Apple pour cette fiche indique que le développeur ne collecte aucune donnée depuis l\'application, et aucun compte ni connexion n\'est requis. Cet avis s\'appuie sur l\'étiquette de confidentialité de l\'App Store et les affirmations du développeur lui-même, pas sur un audit indépendant du code source.',
          },
          {
            q: 'Quelle est la fiabilité de la note de 4,4 étoiles de Noema ?',
            a: 'La moyenne de 4,4 sur 5 sur l\'App Store américain repose sur 49 avis, un échantillon restreint face aux applications en comptant des milliers. Voyez-y un signal positif précoce et vérifiez le nombre actuel sur l\'App Store.',
          },
          {
            q: 'Comment Noema se compare-t-elle à Private LLM ?',
            a: 'Noema est gratuite, charge cinq types de modèles et propose un chat de documents sur l\'appareil, avec 49 avis sur l\'App Store américain. [Private LLM](/fr/power-local-llm/private-llm-review) coûte 5,99 € à l\'achat unique, propose plus de 140 modèles sélectionnés et est sur l\'App Store depuis juin 2023. Choisissez Noema pour la souplesse des formats sans frais, Private LLM pour une application plus établie.',
          },
          {
            q: 'Noema est-elle open source ?',
            a: 'En partie seulement. NoemaAI publie une édition communautaire du client Apple sur [GitHub](https://github.com/noemaai-labs/noema) sous Apache 2.0 et la dit volontairement limitée : ce n\'est pas le code complet de l\'application de l\'App Store.',
          },
          {
            q: 'De quoi ai-je besoin pour utiliser Noema ?',
            a: 'Un iPhone ou iPad sous iOS ou iPadOS 18 ou plus avec au moins une puce A12 Bionic, un Mac Apple Silicon sous macOS 26 ou plus, ou un Apple Vision Pro sous visionOS 26 ou plus. Prévoyez aussi de l\'espace libre pour les modèles.',
          },
          {
            q: 'Noema envoie-t-elle mes chats vers un service cloud ?',
            a: 'Les modèles locaux tournent sur votre appareil. Vos contenus n\'atteignent un service d\'IA tiers que si vous en connectez un, et la politique de confidentialité indique que Noema demande d\'abord l\'autorisation. La recherche web envoie des requêtes à des moteurs de recherche.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Noema se distingue pour une raison vérifiable : elle charge des modèles GGUF, MLX, ExecuTorch et Core ML et utilise aussi les Foundation Models d\'Apple, là où beaucoup de concurrents se limitent à un format. Elle y ajoute le chat de documents PDF et EPUB sur l\'appareil, gratuitement et sans abonnement, et les versions récentes apportent recherche web, projets sur Mac et synchronisation. La réserve est le petit nombre d\'avis : 4,4 étoiles sur 49 avis américains sont un signal positif précoce, pas l\'historique d\'une application établie comme [Private LLM](/fr/power-local-llm/private-llm-review). Essayez-la pour la souplesse des formats et le chat de documents sans frais ; si l\'ancienneté compte davantage, commencez par Private LLM ou PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Noema sur l\'App Store](' + APP_STORE_URL + ') — prix, compatibilité de plateforme, étiquette de confidentialité, note, version et taille.',
          '[Site officiel de Noema (noemaai.com)](' + SITE_URL + ') — présentation du produit, formats de modèles pris en charge, chat de documents et déclarations de confidentialité.',
          '[Page de propriété de Noema](https://noemaai.com/ownership) — entité juridique (NoemaAI LLC) derrière l\'application et le site.',
          '[Page presse de NoemaAI](https://noemaai.com/press) — entreprise et fondateur.',
          '[Journal des versions de Noema](https://noemaai.com/changelog) — dates et notes de version.',
          '[Politique de confidentialité de Noema](https://noemaai.com/privacy) — fonctions réseau facultatives et autorisations.',
          '[Noema pour Mac](https://noemaai.com/mac) et [configuration requise](https://noemaai.com/docs/installation) — édition Direct et prérequis.',
          '[Code communautaire de Noema sur GitHub](https://github.com/noemaai-labs/noema) — licence et périmètre.',
          '[Private LLM sur l\'App Store](https://apps.apple.com/fr/app/private-llm-local-ai-chat/id6448106860) et [tarifs d\'Enclave AI](https://enclaveai.app/pricing) — prix comparés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une alternative payante à bibliothèque sélectionnée, avec un historique de publication plus long.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une alternative gratuite et open source, GGUF uniquement.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — une autre application d\'IA en local pour comparaison.',
          '[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une alternative gratuite exclusivement Apple MLX.',
          '[Le répertoire complet des logiciels de LLM local](/fr/directory) — un répertoire plus large d\'outils de LLM local sur toutes les plateformes.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-es.webp',
    title: 'Noema: reseña — IA local multiformato para iPhone, iPad y Mac',
    seoTitle: 'Noema: reseña — IA local para iPhone y Mac',
    intro:
      'Noema, listada en la App Store como "Noema: Local AI & Offline LLM" (desarrollador: [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate), es una app gratuita para iPhone, iPad, Mac (Apple Silicon) y Apple Vision Pro que ejecuta modelos de lenguaje de código abierto en el dispositivo. Se descarga gratis desde la [App Store de Apple](' +
      APP_STORE_URL +
      '), sin suscripción ni compras dentro de la app. La versión actual es la 4.4, la última actualización de la app, del 16 de noviembre de 2026. La App Store de EE. UU. muestra 4.4 de 5 con 49 valoraciones. A diferencia de muchas apps de IA local con un solo formato, Noema carga modelos GGUF, MLX, ExecuTorch y Core ML y usa además los Foundation Models de Apple. También ofrece chat de documentos: importa PDF y EPUB y pregunta sobre pasajes indexados en el dispositivo. Las versiones recientes añaden búsqueda web con fuentes, proyectos en Mac y sincronización entre dispositivos Apple.',
    metaDescription:
      'Reseña de Noema: app gratuita para iPhone/iPad/Mac con 5 formatos de modelo (GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models) y chat de documentos PDF/EPUB en el dispositivo. Precio, privacidad y alternativas.',
    twitterDescription:
      'Reseña de Noema: una app gratuita para iPhone, iPad y Mac que ejecuta modelos de IA local en cinco formatos — GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models — más chat de documentos en el dispositivo para PDF y EPUB.',
    audience:
      'Usuarios de iPhone, iPad y Mac que evalúan una app gratuita multiformato de IA local con chat de documentos frente a alternativas como Private LLM, PocketPal AI y Enclave AI — cubre formatos compatibles, preguntas y respuestas documentales, privacidad y la salvedad del tamaño de muestra de valoraciones.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac Apple Silicon (M1 o posterior)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema es una app gratuita para iOS, iPadOS, macOS y visionOS de [NoemaAI LLC](https://noemaai.com/ownership) que ejecuta modelos abiertos en el dispositivo de cinco formas: GGUF, MLX, ExecuTorch, Core ML y los Foundation Models de Apple.** Es gratis en la [App Store](' +
      APP_STORE_URL +
      '), sin suscripción ni compras, con chat de documentos PDF y EPUB en el dispositivo. La App Store de EE. UU. muestra 4.4 de 5 con 49 valoraciones, una muestra pequeña. Para un historial público más largo, compárala con [Private LLM](/es/power-local-llm/private-llm-review) o [Enclave AI](/es/power-local-llm/enclave-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es Noema', anchor: 'what-is-noema' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'Formatos de modelo compatibles', anchor: 'supported-model-formats' },
      { label: 'Chat de documentos: preguntas y respuestas de PDF y EPUB', anchor: 'document-chat' },
      { label: 'Búsqueda web, proyectos en Mac y sync', anchor: 'web-search-mac-sync' },
      { label: 'Plataformas y requisitos', anchor: 'platforms' },
      { label: 'Privacidad: qué recopila Noema y qué no', anchor: 'privacy' },
      { label: 'Ventajas y desventajas', anchor: 'tradeoffs' },
      { label: 'Noema frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'A quién le conviene Noema', anchor: 'who-should-use' },
      { label: 'A quién no le conviene Noema', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema es una app gratuita para iPhone, iPad, Mac y Vision Pro de NoemaAI LLC que ejecuta modelos de IA local en cinco formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'La mayoría de las apps de IA local para el teléfono solo ejecutan un tipo de archivo de modelo. Noema puede cargar varios tipos distintos, además del propio modelo integrado de Apple, para que no te quedes atascado si tu modelo preferido solo viene en un formato — y también puede leer un PDF o EPUB que le des y responder preguntas fundamentadas en ese documento, todo sin conexión a internet.',
          },
        ],
        items: [
          'Precio: gratis en la [App Store de Apple](' + APP_STORE_URL + '); sin suscripción ni compras dentro de la app al momento de esta reseña.',
          'Plataformas: iPhone, iPad, Mac (Apple Silicon) y Apple Vision Pro — sin app oficial de Android, Windows o Linux.',
          'Desarrollador: [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate ([página de prensa](https://noemaai.com/press)).',
          'Formatos de modelo: GGUF, MLX, ExecuTorch, Core ML y los Foundation Models de Apple en el dispositivo — cinco formatos en una sola app.',
          'Chat de documentos: importa PDF y EPUB; la app indexa pasajes para preguntas y respuestas fundamentadas en el dispositivo.',
          'Privacidad: el desarrollador declara que la app no recopila datos; no se necesita cuenta para usarla.',
          'Calificación: 4.4 de 5 con 49 valoraciones en la App Store de EE. UU., todavía una muestra pequeña.',
          'Versión 4.4, del 16 de noviembre de 2026 (la última actualización de la app). Hay versiones frecuentes, así que comprueba la actual en la App Store.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Qué es Noema',
        content: [
          '**Noema es una app nativa de Apple que descarga y ejecuta modelos de lenguaje de código abierto directamente en un iPhone, iPad, Mac o visor Vision Pro, sin ningún componente del lado del servidor necesario para el chat local.** Una vez descargado un modelo, la app puede generar una respuesta sin conexión a internet.',
          'La desarrolla [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate ([página de prensa](https://noemaai.com/press)), propietaria y operadora de la app y del sitio [noemaai.com](' +
          SITE_URL +
          '), según la página de titularidad del sitio. La app tiene el ID 6751169935 en la App Store. Esta reseña contrasta las afirmaciones del desarrollador (chat local sin nube, sin cuenta para uso personal, sin recogida de datos) con la etiqueta de privacidad de la App Store y la política de privacidad.',
          'La app se actualiza a menudo. Las versiones 4.0 a 4.4 salieron entre el 21 de septiembre y el 16 de noviembre de 2026; las notas de la 4.4 citan descargas por partes reanudables, "Update All" para modelos, LFM 3 en MLX y correcciones de cierres. Indica un mantenimiento activo.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Poner Noema en marcha toma unos minutos y no requiere crear una cuenta.**',
        ],
        numberedItems: [
          {
            title: 'Descarga la app',
            whyItMatters: 'Consigue [Noema en la App Store de Apple](' + APP_STORE_URL + ') gratis. No hay un nivel de prueba de qué preocuparse ni una suscripción que cancelar después — la app completa es gratis desde el primer lanzamiento.',
          },
          {
            title: 'Elige un formato y una fuente de modelo',
            whyItMatters: 'Explora y descarga un modelo GGUF de Hugging Face directamente dentro de la app, o usa un modelo MLX, ExecuTorch o Core ML, o recurre al Foundation Model integrado de Apple si prefieres no descargar nada en absoluto.',
          },
          {
            title: 'Importa un documento para el chat de documentos',
            whyItMatters: 'Añade un PDF o EPUB desde la app Archivos o iCloud Drive. Noema indexa los pasajes del documento en el dispositivo para que puedas hacer preguntas fundamentadas sobre su contenido en lugar de solo conversar a partir del conocimiento general del modelo.',
          },
          {
            title: 'Chatea, resume o genera tarjetas de estudio',
            whyItMatters: 'Una vez cargados un modelo y, opcionalmente, un documento, usa la app completamente sin conexión para chatear, resumir documentos, tomar notas o generar tarjetas de estudio.',
          },
          {
            title: 'Opcional: activa la búsqueda web o un proveedor remoto',
            whyItMatters: 'Por defecto, Noema funciona solo en local. El propio sitio del desarrollador describe un "modo sin conexión externa" que bloquea el tráfico HTTP y HTTPS externo; la búsqueda web o un proveedor de modelo remoto es una opción explícita y separada, no el comportamiento predeterminado.',
          },
        ],
        note: 'Los tamaños de descarga exactos, la lista actual de modelos compatibles y los requisitos mínimos del dispositivo pueden cambiar entre actualizaciones de la App Store — confirma las especificaciones actuales dentro de la app o en [noemaai.com](' + SITE_URL + ') antes de comprometerte con una descarga grande con un plan de datos limitado.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'Formatos de modelo compatibles',
        itemHeadings: true,
        content: [
          '**El principal diferenciador declarado de Noema es cargar modelos en cinco formatos distintos en lugar de uno solo.** La mayoría de las apps móviles de IA local se comprometen con un solo motor de ejecución — llama.cpp y GGUF es la elección más común en este grupo de reseñas. Noema, en cambio, admite GGUF, MLX, ExecuTorch, Core ML y los propios Foundation Models de Apple en el dispositivo, según la propia descripción en la App Store de la app y [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['Formato', 'Qué es', 'Por qué importa aquí'],
        rows: [
          {
            'Formato': 'GGUF',
            'Qué es': 'El formato de modelo cuantizado de llama.cpp, usado por la mayoría de las apps de IA local de código abierto y la mayoría de los modelos cuantizados por la comunidad en Hugging Face.',
            'Por qué importa aquí': 'Da acceso al mayor conjunto de archivos de modelo comunitarios listos para usar sin esperar una conversión específica de formato.',
          },
          {
            'Formato': 'MLX',
            'Qué es': 'El propio framework de arreglos de aprendizaje automático de Apple, diseñado para usar directamente la memoria unificada y la aceleración GPU Metal de Apple Silicon.',
            'Por qué importa aquí': 'Puede funcionar notablemente más rápido en Apple Silicon que un formato genérico basado en CPU, a costa de funcionar bien solo en hardware de Apple.',
          },
          {
            'Formato': 'ExecuTorch',
            'Qué es': 'El motor de inferencia en el dispositivo de PyTorch, diseñado para exportar modelos de PyTorch y ejecutarlos eficientemente en hardware móvil y de borde.',
            'Por qué importa aquí': 'Amplía el conjunto de modelos que Noema puede cargar más allá del ecosistema GGUF/MLX, hacia modelos exportados directamente desde PyTorch.',
          },
          {
            'Formato': 'Core ML',
            'Qué es': 'El formato nativo de aprendizaje automático de Apple, optimizado para ejecutarse en la CPU, GPU y Neural Engine de los dispositivos de Apple.',
            'Por qué importa aquí': 'Permite a la app cargar modelos específicamente optimizados para el Neural Engine de Apple en lugar de solo formatos de propósito general.',
          },
          {
            'Formato': 'Apple Foundation Models',
            'Qué es': 'El modelo de lenguaje integrado de Apple, disponible para apps desde iOS 26 en dispositivos con Apple Intelligence.',
            'Por qué importa aquí': 'Permite probar de inmediato el chat de documentos o el chat general sin ninguna descarga de modelo, usando el que ya está en el dispositivo.',
          },
        ],
        note: 'La compatibilidad de formatos y la lista exacta de modelos pueden cambiar entre actualizaciones de la App Store. Confirma la compatibilidad de formato actual y los requisitos de hardware para un modelo específico dentro de la app antes de depender de ello.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'Chat de documentos: preguntas y respuestas de PDF y EPUB',
        content: [
          '**Noema importa PDF y EPUB, incluidos libros de texto, e indexa sus pasajes en el dispositivo para que un modelo cargado responda sobre ese documento.** Según el desarrollador, las respuestas muestran los pasajes de origen. Es generación aumentada por recuperación (RAG) en el dispositivo, sin base de datos vectorial en la nube.',
          'Además, crea resúmenes, notas y tarjetas a partir de tu material; el desarrollador menciona también Markdown, texto y grabaciones. Los modelos con visión procesan imágenes.',
          'Esta reseña no ha comparado de forma independiente la precisión de recuperación de la indexación de documentos de Noema frente a herramientas de RAG de escritorio dedicadas — la descripción anterior refleja las funciones declaradas por el propio desarrollador, no una prueba de precisión independiente.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Búsqueda web, proyectos en Mac y sincronización',
        content: [
          '**Noema ya hace más que chat local.** Según el desarrollador, estas funciones forman parte de las versiones actuales; PromptQuorum no las ha probado.',
        ],
        items: [
          '**Búsqueda web y Deep Research.** Noema Search responde con fuentes comprobables. Las consultas salen de tu dispositivo y se envían a buscadores.',
          '**Proyectos y agente en Mac.** Carpeta, instrucciones y fuentes en un proyecto; el agente propone cambios y comandos que tú apruebas.',
          '**Constellation.** Chats y proyectos se sincronizan por tu iCloud privado, y iPhone, iPad o Vision Pro pueden usar los modelos de tu Mac encendido.',
          '**Edición Direct para Mac.** Descarga firmada y notarizada de [NoemaAI](https://noemaai.com/mac) con comandos de terminal, revisión Git y servidores MCP locales. Iba en la 4.3 cuando la versión de la App Store era la 4.4.',
          '**Modelos propios.** NoemaAI publica Noema 1.5 4B y 2B con pesos abiertos (entrenados sobre Qwen3.5); el desarrollador aclara que no es lo mismo que código abierto.',
          '**Teams.** NoemaAI describe también Noema Teams para organizaciones; el sitio no muestra precio.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plataformas y requisitos',
        itemHeadings: true,
        columns: ['Plataforma', 'Qué esperar', 'Nota importante'],
        rows: [
          {
            'Plataforma': 'iPhone / iPad',
            'Qué esperar': 'Requiere iOS o iPadOS 18 o posterior; el chip más antiguo admitido según el desarrollador es el A12 Bionic.',
            'Nota importante': 'Los modelos más grandes y los documentos importados más grandes necesitan más almacenamiento libre y RAM; los modelos cuantizados más pequeños son el punto de partida más seguro en dispositivos más antiguos.',
          },
          {
            'Plataforma': 'Mac',
            'Qué esperar': 'Mac con Apple Silicon (M1 o posterior) y macOS 26 o posterior.',
            'Nota importante': 'La memoria unificada de Apple Silicon generalmente permite modelos más grandes que un iPhone o iPad equivalente.',
          },
          {
            'Plataforma': 'Apple Vision Pro',
            'Qué esperar': 'Figura en la App Store; requiere visionOS 26 o posterior.',
            'Nota importante': 'Esta reseña no probó de forma independiente la experiencia en Vision Pro; trátalo como compatibilidad listada en la App Store, no como una función verificada de primera mano.',
          },
          {
            'Plataforma': 'Android, Windows, Linux',
            'Qué esperar': 'Sin app oficial en Google Play, la Microsoft Store ni ningún repositorio de paquetes de Linux, según el propio sitio del desarrollador.',
            'Nota importante': 'Los lectores en estas plataformas deberían considerar [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) (Android/iOS) u otra opción multiplataforma.',
          },
        ],
        note: 'La app ocupa unos 489 MB en la App Store; la interfaz está en inglés y diez idiomas más (árabe, francés, alemán, hindi, japonés, coreano, rumano, chino simplificado, español, turco). La App Store indica clasificación 13+.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad: qué recopila Noema y qué no',
        content: [
          '**La etiqueta de privacidad de la App Store de Noema indica que el desarrollador no recopila ningún dato de la app**, y la app no requiere cuenta, inicio de sesión ni registro para usarla.',
          'El sitio del desarrollador describe un "Off-grid Mode" que bloquea el tráfico HTTP y HTTPS externo a través de Noema y afirma que el chat local no necesita la nube. Las funciones de red son opcionales. La política de privacidad (actualizada el 2 de noviembre de 2026) indica que Noema pide permiso antes de enviar por primera vez tu contenido a un servicio de IA de terceros, a una búsqueda web o a un servidor de transcripción remoto.',
        ],
        items: [
          '**No se requiere cuenta.** Descarga y usa la app sin crear un perfil ni iniciar sesión.',
          '**Sin recopilación de datos, según la etiqueta de la App Store.** La etiqueta nutricional de privacidad de Apple para esta ficha muestra que no se recopilan datos de la app.',
          '**Off-grid Mode.** Según el desarrollador, bloquea el tráfico HTTP y HTTPS externo a través de Noema, para quien quiera estar sin conexión.',
          '**Las funciones de red opcionales son de activación voluntaria.** La búsqueda web y las conexiones a proveedores remotos se describen como funciones que el usuario debe activar explícitamente, no el estado predeterminado.',
          '**API local y Constellation.** El desarrollador describe una API local para que otras apps usen los modelos de Noema en Mac, y Constellation para usar los modelos del Mac desde iPhone, iPad o Vision Pro. PromptQuorum no ha auditado ninguna.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y desventajas',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / salvedad'],
        rows: [
          {
            'Ventaja': 'Gratis, sin suscripción',
            'Qué significa en el uso real': 'Cada función, incluido el chat de documentos, está disponible sin costo desde el primer lanzamiento.',
            'Limitación / salvedad': 'Una app gratuita de una empresa joven tiene un historial más corto que una app de pago de un equipo más consolidado.',
          },
          {
            'Ventaja': 'Cinco formatos de modelo compatibles',
            'Qué significa en el uso real': 'GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models cubren una porción más amplia del ecosistema de modelos que un competidor de un solo formato.',
            'Limitación / salvedad': 'Más formatos pueden implicar más casos límite; las notas recientes citan correcciones de cierres, descargas y modelos.',
          },
          {
            'Ventaja': 'Chat de documentos en el dispositivo',
            'Qué significa en el uso real': 'Preguntas, resúmenes y tarjetas; con un modelo local, el documento queda en tu dispositivo.',
            'Limitación / salvedad': 'La precisión de recuperación en documentos largos o complejos no ha sido comparada de forma independiente por PromptQuorum frente a herramientas de RAG de escritorio dedicadas.',
          },
          {
            'Ventaja': 'Sin cuenta, sin recopilación de datos',
            'Qué significa en el uso real': 'Usa la app de inmediato sin nada que registrar; la etiqueta de privacidad de la App Store muestra que no se recopilan datos.',
            'Limitación / salvedad': 'Esta reseña no auditó de forma independiente el código fuente de la app; se basa en la etiqueta de privacidad de la App Store y en las propias afirmaciones del desarrollador.',
          },
          {
            'Ventaja': 'Ritmo de actualización muy activo',
            'Qué significa en el uso real': 'Los lanzamientos frecuentes sugieren una app mantenida activamente en lugar de abandonada.',
            'Limitación / salvedad': 'Una alta frecuencia de lanzamientos también significa que los números de versión específicos, los detalles de funciones y los estados de errores de esta reseña pueden quedar obsoletos más rápido que en una app de evolución más lenta — verifica el comportamiento actual en la app.',
          },
          {
            'Ventaja': 'Calificada con 4.4 de 5',
            'Qué significa en el uso real': 'La calificación promedio es alta.',
            'Limitación / salvedad': 'Ese promedio se basa en 49 valoraciones de la App Store de EE. UU., una muestra pequeña.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio', 'Flexibilidad de modelos', 'Diferencia clave'],
        rows: [
          {
            'App': 'Noema',
            'Plataformas': 'iPhone/iPad/Mac/Vision Pro (solo Apple)',
            'Precio': 'Gratis',
            'Flexibilidad de modelos': 'Cinco formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Diferencia clave': 'Carga multiformato más chat de documentos en el dispositivo; muestra de valoraciones aún pequeña',
          },
          {
            'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Precio': '5,99 € pago único',
            'Flexibilidad de modelos': '140+ modelos seleccionados; cuantización OmniQuant/GPTQ',
            'Diferencia clave': 'De pago, código cerrado, biblioteca seleccionada; en la App Store desde junio de 2023',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad y Android',
            'Precio': 'Gratis, código abierto',
            'Flexibilidad de modelos': 'Cualquier archivo GGUF que el usuario obtenga de Hugging Face o de otro lugar',
            'Diferencia clave': 'Gratis y de código abierto; solo GGUF, sin chat de documentos anunciado',
          },
          {
            'App': '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac (iOS 27 o posterior)',
            'Precio': 'Uso local gratis; Pro 9,99 $/mes',
            'Flexibilidad de modelos': 'Modelos abiertos descargables; modelos en la nube con Pro',
            'Diferencia clave': 'Chat de voz y de documentos; acceso a la nube de pago opcional',
          },
          {
            'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Precio': 'Gratis',
            'Flexibilidad de modelos': 'Construida solo sobre Apple MLX; acceso al modelo de fundación integrado de Apple',
            'Diferencia clave': 'Alternativa gratuita solo de MLX, frente a la compatibilidad de cinco formatos de Noema',
          },
        ],
        note: 'Precio de Private LLM: App Store de España, 13 de diciembre de 2026. Enclave Pro: precio en dólares según enclaveai.app. Las funciones de apps de terceros cambian a menudo.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene Noema',
        items: [
          '**Usuarios de Apple que quieren flexibilidad de formato.** Los lectores que ya tienen archivos de modelo en distintos formatos — o que quieren probar modelos GGUF, MLX, ExecuTorch y Core ML sin cambiar de app — obtienen los cuatro más el Foundation Model integrado de Apple en un solo lugar.',
          '**Lectores que quieren preguntas y respuestas de documentos en el dispositivo.** Importar un PDF o EPUB y hacer preguntas fundamentadas de forma local es una función distintiva que no todas las apps móviles de IA local ofrecen.',
          '**Usuarios con presupuesto limitado.** La app es gratis y sin suscripción, algo importante para lectores que quieren probar la IA local sin comprometer dinero por adelantado.',
          '**Usuarios pioneros que aceptan un historial de valoraciones joven.** Quienes aceptan que el promedio de 4.4 se base en 49 valoraciones y prefieren una app actualizada a menudo frente a una más veterana.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'A quién no le conviene Noema',
        items: [
          '**Usuarios de Android, Windows o Linux.** Noema no tiene app oficial en esas plataformas. Elige [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) (iPhone, iPad y Android) u otra opción multiplataforma.',
          '**Quienes quieren un largo historial de valoraciones.** Con 49 valoraciones en la App Store de EE. UU., conviene mirar también [Private LLM](/es/power-local-llm/private-llm-review), en la App Store desde junio de 2023.',
          '**Lectores que quieren la mayor biblioteca de modelos seleccionados posible.** La flexibilidad de formato de Noema es amplia, pero no ofrece una biblioteca seleccionada de 140+ modelos como sí lo hace [Private LLM](/es/power-local-llm/private-llm-review).',
          '**Quienes exigen una app totalmente de código abierto.** NoemaAI publica una edición comunitaria limitada bajo Apache 2.0, no el código completo de la app de la App Store. [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) tiene licencia MIT.',
          '**Lectores que necesitan benchmarks independientes de terceros sobre la precisión de recuperación de documentos.** Esta reseña se basa en la descripción propia del desarrollador de la función de chat de documentos, no en un benchmark de precisión independiente frente a herramientas de RAG dedicadas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto cuesta Noema?',
            a: 'Noema es [gratis en la App Store de Apple](' + APP_STORE_URL + '), sin suscripción ni compras dentro de la app listadas (ficha a 13 de diciembre de 2026). La página de descargas del desarrollador ofrece además la edición Direct para Mac sin indicar precio. Confirma el precio actual antes de descargar.',
          },
          {
            q: '¿Qué formatos de modelo admite Noema?',
            a: 'Noema carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y los propios Foundation Models de Apple en el dispositivo, según la descripción en la App Store de la app y [noemaai.com](' + SITE_URL + '). Esta compatibilidad multiformato es más amplia que la de la mayoría de las apps competidoras de un solo formato, que suelen limitarse solo a GGUF o solo a MLX.',
          },
          {
            q: '¿Está Noema disponible en Android o Windows?',
            a: 'No existe una versión oficial en Google Play, la Microsoft Store ni ningún repositorio de paquetes de Linux. Noema está construida específicamente para iPhone, iPad, Mac y Apple Vision Pro.',
          },
          {
            q: '¿Quién desarrolla Noema?',
            a: 'Noema la desarrolla NoemaAI LLC, fundada por su CEO Armin Stamate según la [página de prensa](https://noemaai.com/press). La empresa es dueña de la app y del sitio, según su [página de titularidad](https://noemaai.com/ownership).',
          },
          {
            q: '¿Qué es el chat de documentos en Noema?',
            a: 'El chat de documentos te permite importar un PDF o EPUB, incluidos libros de texto, y hacer preguntas fundamentadas en ese documento específico. Noema indexa los pasajes del documento en el dispositivo, un flujo de tipo recuperación similar en espíritu a la RAG del lado del servidor, pero ejecutado localmente. La app también puede generar resúmenes, notas y tarjetas de estudio a partir de un documento importado.',
          },
          {
            q: '¿Funciona Noema completamente sin conexión?',
            a: 'Sí, para el chat local y el chat de documentos una vez que un modelo y cualquier documento están cargados. El propio sitio del desarrollador describe un "modo sin conexión externa" que bloquea el tráfico HTTP y HTTPS externo; las funciones opcionales como la búsqueda web o un proveedor de modelo remoto son opciones explícitas y separadas, no el comportamiento predeterminado.',
          },
          {
            q: '¿Recopila Noema algún dato personal?',
            a: 'La etiqueta nutricional de privacidad de la App Store de Apple para esta ficha indica que el desarrollador no recopila ningún dato de la app, y no se requiere cuenta ni inicio de sesión. Esta reseña se basa en la etiqueta de privacidad de la App Store y en las propias afirmaciones del desarrollador, no en una auditoría independiente del código fuente.',
          },
          {
            q: '¿Qué tan confiable es la calificación de 4.4 estrellas de Noema?',
            a: 'El promedio de 4.4 sobre 5 en la App Store de EE. UU. se basa en 49 valoraciones, una muestra pequeña frente a apps con miles. Tómalo como una señal positiva temprana y revisa la cifra actual en la App Store.',
          },
          {
            q: '¿Cómo se compara Noema con Private LLM?',
            a: 'Noema es gratis, carga cinco tipos de modelos y ofrece chat de documentos en el dispositivo, con 49 valoraciones en la App Store de EE. UU. [Private LLM](/es/power-local-llm/private-llm-review) cuesta 5,99 € en pago único, tiene más de 140 modelos seleccionados y está en la App Store desde junio de 2023. Elige Noema por la flexibilidad de formatos sin coste y Private LLM por una app más consolidada.',
          },
          {
            q: '¿Es Noema de código abierto?',
            a: 'Solo en parte. NoemaAI publica una edición comunitaria del cliente Apple en [GitHub](https://github.com/noemaai-labs/noema) bajo Apache 2.0 y la describe como deliberadamente limitada: no es el código completo de la app de la App Store.',
          },
          {
            q: '¿Qué necesito para usar Noema?',
            a: 'Un iPhone o iPad con iOS o iPadOS 18 o posterior y al menos un chip A12 Bionic, un Mac con Apple Silicon y macOS 26 o posterior, o un Apple Vision Pro con visionOS 26 o posterior. También espacio libre para los modelos.',
          },
          {
            q: '¿Noema envía mis chats a un servicio en la nube?',
            a: 'Los modelos locales se ejecutan en tu dispositivo. Tu contenido solo llega a un servicio de IA de terceros si conectas uno, y la política de privacidad indica que Noema pide permiso antes. La búsqueda web envía consultas a buscadores.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Noema destaca por una razón verificable: carga modelos GGUF, MLX, ExecuTorch y Core ML y además usa los Foundation Models de Apple, mientras muchas rivales se quedan en un formato. Suma chat de documentos PDF y EPUB en el dispositivo, gratis y sin suscripción, y las versiones recientes añaden búsqueda web, proyectos en Mac y sincronización. La salvedad es la pequeña base de valoraciones: 4.4 estrellas con 49 valoraciones en EE. UU. son una señal temprana positiva, no el historial de una app consolidada como [Private LLM](/es/power-local-llm/private-llm-review). Pruébala si buscas flexibilidad de formatos y chat de documentos sin coste; si pesa más la trayectoria, empieza por Private LLM o PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Noema en la App Store](' + APP_STORE_URL + ') — precio, compatibilidad de plataformas, etiqueta de privacidad, calificación, versión y tamaño.',
          '[Sitio oficial de Noema (noemaai.com)](' + SITE_URL + ') — descripción del producto, formatos de modelo compatibles, afirmaciones sobre chat de documentos y privacidad.',
          '[Página de titularidad de Noema](https://noemaai.com/ownership) — entidad legal (NoemaAI LLC) detrás de la app y el sitio.',
          '[Página de prensa de NoemaAI](https://noemaai.com/press) — empresa y fundador.',
          '[Historial de cambios de Noema](https://noemaai.com/changelog) — fechas y notas de versión.',
          '[Política de privacidad de Noema](https://noemaai.com/privacy) — funciones de red opcionales y permisos.',
          '[Noema para Mac](https://noemaai.com/mac) y [requisitos de instalación](https://noemaai.com/docs/installation) — edición Direct y requisitos.',
          '[Código comunitario de Noema en GitHub](https://github.com/noemaai-labs/noema) — licencia y alcance.',
          '[Private LLM en la App Store](https://apps.apple.com/es/app/private-llm-local-ai-chat/id6448106860) y [precios de Enclave AI](https://enclaveai.app/pricing) — precios comparados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una alternativa de pago con biblioteca seleccionada y un historial de lanzamientos más largo.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una alternativa gratuita, de código abierto, solo GGUF.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — otra app de IA en el dispositivo para comparar.',
          '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una alternativa gratuita solo de Apple MLX.',
          '[El directorio completo de software de LLM local](/es/directory) — un directorio más amplio de herramientas de LLM local en todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-pt.webp',
    title: 'Noema: análise — IA local multiformato para iPhone, iPad e Mac',
    seoTitle: 'Noema: análise — IA local para iPhone e Mac',
    intro:
      'O Noema, listado na App Store como "Noema: Local AI & Offline LLM" (desenvolvedor: [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate), é um aplicativo gratuito para iPhone, iPad, Mac (Apple Silicon) e Apple Vision Pro que roda modelos de linguagem de código aberto no dispositivo. Ele é gratuito na [App Store da Apple](' +
      APP_STORE_URL +
      '), sem assinatura e sem compras no aplicativo. A versão atual é a 4.4, a última atualização do app, de 16 de novembro de 2026. A App Store dos EUA mostra 4,4 de 5 com 49 avaliações. Diferente de muitos apps de IA local com um único formato, o Noema carrega modelos GGUF, MLX, ExecuTorch e Core ML e também usa os Foundation Models da Apple. Ele oferece chat de documentos: importe PDFs e EPUBs e pergunte sobre trechos indexados no dispositivo. Versões recentes acrescentam busca na web com fontes, projetos no Mac e sincronização entre dispositivos Apple.',
    metaDescription:
      'Análise do Noema: app gratuito para iPhone/iPad/Mac com 5 formatos de modelo (GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models) e chat de documentos PDF/EPUB no dispositivo. Preço, privacidade e alternativas.',
    twitterDescription:
      'Análise do Noema: um app gratuito para iPhone, iPad e Mac que executa modelos de IA local em cinco formatos — GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models — mais chat de documentos no dispositivo para PDFs e EPUBs.',
    audience:
      'Usuários de iPhone, iPad e Mac avaliando um app gratuito multiformato de IA local com chat de documentos frente a alternativas como Private LLM, PocketPal AI e Enclave AI — cobre formatos suportados, perguntas e respostas de documentos, privacidade e a ressalva do tamanho amostral de avaliações.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac Apple Silicon (M1 ou posterior)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema é um app gratuito para iOS, iPadOS, macOS e visionOS da [NoemaAI LLC](https://noemaai.com/ownership) que roda modelos abertos no dispositivo de cinco formas: GGUF, MLX, ExecuTorch, Core ML e os Foundation Models da Apple.** Ele é gratuito na [App Store](' +
      APP_STORE_URL +
      '), sem assinatura nem compras, com chat de documentos PDF e EPUB no dispositivo. A App Store dos EUA mostra 4,4 de 5 com 49 avaliações, uma amostra pequena. Para um histórico público mais longo, compare com o [Private LLM](/pt/power-local-llm/private-llm-review) ou o [Enclave AI](/pt/power-local-llm/enclave-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Noema', anchor: 'what-is-noema' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'Formatos de modelo suportados', anchor: 'supported-model-formats' },
      { label: 'Chat de documentos: perguntas e respostas de PDF e EPUB', anchor: 'document-chat' },
      { label: 'Busca na web, projetos no Mac e sync', anchor: 'web-search-mac-sync' },
      { label: 'Plataformas e requisitos', anchor: 'platforms' },
      { label: 'Privacidade: o que o Noema coleta e o que não coleta', anchor: 'privacy' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'Noema vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quem o Noema é indicado', anchor: 'who-should-use' },
      { label: 'Para quem o Noema não é indicado', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Noema é um app gratuito para iPhone, iPad, Mac e Vision Pro da NoemaAI LLC que roda modelos de IA local em cinco formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'A maioria dos apps de IA local para celular só executa um único tipo de arquivo de modelo. O Noema pode carregar vários tipos diferentes, além do próprio modelo integrado da Apple, para que você não fique travado se o seu modelo preferido só vier em um formato — e ele também pode ler um PDF ou EPUB que você fornecer e responder perguntas fundamentadas nesse documento, tudo sem conexão com a internet.',
          },
        ],
        items: [
          'Preço: gratuito na [App Store da Apple](' + APP_STORE_URL + '); sem assinatura e sem compras no aplicativo listadas no momento desta análise.',
          'Plataformas: iPhone, iPad, Mac (Apple Silicon) e Apple Vision Pro — sem app oficial para Android, Windows ou Linux.',
          'Desenvolvedor: [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate ([página de imprensa](https://noemaai.com/press)).',
          'Formatos de modelo: GGUF, MLX, ExecuTorch, Core ML e os Foundation Models da Apple no dispositivo — cinco formatos em um só app.',
          'Chat de documentos: importe PDFs e EPUBs; o app indexa trechos para perguntas e respostas fundamentadas no dispositivo.',
          'Privacidade: o desenvolvedor declara que o app não coleta dados; nenhuma conta é necessária para usá-lo.',
          'Avaliação: 4,4 de 5 com 49 avaliações na App Store dos EUA, ainda uma amostra pequena.',
          'Versão 4.4, de 16 de novembro de 2026 (a última atualização do app). Há versões frequentes, então confira a atual na App Store.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'O que é o Noema',
        content: [
          '**O Noema é um app nativo da Apple que baixa e executa modelos de linguagem de código aberto diretamente em um iPhone, iPad, Mac ou visor Vision Pro, sem nenhum componente do lado do servidor necessário para o chat local.** Depois de baixar um modelo, o app pode gerar uma resposta sem conexão com a internet.',
          'Ele é desenvolvido pela [NoemaAI LLC](https://noemaai.com/ownership), fundada por Armin Stamate ([página de imprensa](https://noemaai.com/press)), que detém e opera o app e o site [noemaai.com](' +
          SITE_URL +
          '), segundo a página de titularidade do site. O app tem o ID 6751169935 na App Store. Esta análise confronta as declarações do desenvolvedor (chat local sem nuvem, sem conta para uso pessoal, sem coleta de dados) com o rótulo de privacidade da App Store e a política de privacidade.',
          'O app é atualizado com frequência. As versões 4.0 a 4.4 saíram entre 21 de setembro e 16 de novembro de 2026; as notas da 4.4 citam downloads em partes retomáveis, "Update All" para modelos, LFM 3 no MLX e correções de travamentos. Isso indica manutenção ativa.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Colocar o Noema para funcionar leva poucos minutos e não exige criação de conta.**',
        ],
        numberedItems: [
          {
            title: 'Baixe o aplicativo',
            whyItMatters: 'Baixe o [Noema na App Store da Apple](' + APP_STORE_URL + ') gratuitamente. Não há período de teste com o qual se preocupar nem assinatura para cancelar depois — o app completo é gratuito desde o primeiro uso.',
          },
          {
            title: 'Escolha um formato e uma fonte de modelo',
            whyItMatters: 'Navegue e baixe um modelo GGUF do Hugging Face diretamente dentro do app, ou use um modelo MLX, ExecuTorch ou Core ML, ou recorra ao Foundation Model integrado da Apple se preferir não baixar nada.',
          },
          {
            title: 'Importe um documento para o chat de documentos',
            whyItMatters: 'Adicione um PDF ou EPUB pelo app Arquivos ou pelo iCloud Drive. O Noema indexa os trechos do documento no dispositivo para que você possa fazer perguntas fundamentadas sobre o conteúdo, em vez de conversar apenas com base no conhecimento geral do modelo.',
          },
          {
            title: 'Converse, resuma ou gere flashcards',
            whyItMatters: 'Depois de carregar um modelo e, opcionalmente, um documento, use o app totalmente offline para conversar, resumir documentos, tomar notas ou gerar flashcards.',
          },
          {
            title: 'Opcional: ative a busca na web ou um provedor remoto',
            whyItMatters: 'Por padrão, o Noema roda apenas localmente. O próprio site do desenvolvedor descreve um "modo off-grid" que bloqueia tráfego HTTP e HTTPS externo; a busca na web ou uma conexão com um provedor de modelo remoto é uma opção explícita e separada, não o comportamento padrão.',
          },
        ],
        note: 'Os tamanhos exatos de download, a lista atual de modelos suportados e os requisitos mínimos de dispositivo podem mudar entre atualizações da App Store — confirme as especificações atuais dentro do app ou em [noemaai.com](' + SITE_URL + ') antes de se comprometer com um download grande em um plano de dados limitado.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'Formatos de modelo suportados',
        itemHeadings: true,
        content: [
          '**O principal diferencial declarado do Noema é carregar modelos em cinco formatos diferentes, em vez de apenas um.** A maioria dos apps móveis de IA local se compromete com um único ambiente de execução — llama.cpp e GGUF é a escolha mais comum neste grupo de análises. O Noema, em vez disso, suporta GGUF, MLX, ExecuTorch, Core ML e os próprios Foundation Models da Apple lado a lado, segundo a própria descrição do app na App Store e [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['Formato', 'O que é', 'Por que importa aqui'],
        rows: [
          {
            'Formato': 'GGUF',
            'O que é': 'O formato de modelo quantizado do llama.cpp, usado pela maioria dos apps de IA local de código aberto e pela maioria dos modelos quantizados pela comunidade no Hugging Face.',
            'Por que importa aqui': 'Dá acesso ao maior conjunto de arquivos de modelo prontos da comunidade sem esperar uma conversão específica de formato.',
          },
          {
            'Formato': 'MLX',
            'O que é': 'O próprio framework de arrays de aprendizado de máquina da Apple, criado para usar diretamente a memória unificada e a aceleração de GPU Metal do Apple Silicon.',
            'Por que importa aqui': 'Pode rodar consideravelmente mais rápido no Apple Silicon do que um formato genérico ligado à CPU, ao custo de funcionar bem apenas em hardware Apple.',
          },
          {
            'Formato': 'ExecuTorch',
            'O que é': 'O ambiente de execução de inferência no dispositivo do PyTorch, projetado para exportar modelos PyTorch e executá-los com eficiência em hardware móvel e de borda.',
            'Por que importa aqui': 'Amplia o conjunto de modelos que o Noema pode carregar para além do ecossistema GGUF/MLX, incluindo modelos exportados diretamente do PyTorch.',
          },
          {
            'Formato': 'Core ML',
            'O que é': 'O formato nativo de aprendizado de máquina da Apple, otimizado para rodar na CPU, GPU e Neural Engine de dispositivos Apple.',
            'Por que importa aqui': 'Permite que o app carregue modelos especificamente otimizados para o Neural Engine da Apple, e não apenas formatos genéricos.',
          },
          {
            'Formato': 'Apple Foundation Models',
            'O que é': 'O modelo de linguagem integrado da Apple, disponível para apps a partir do iOS 26 em aparelhos com Apple Intelligence.',
            'Por que importa aqui': 'Permite experimentar o chat de documentos ou o chat geral imediatamente, sem nenhum download de modelo, usando o que já está no dispositivo.',
          },
        ],
        note: 'O suporte a formatos e a lista exata de modelos podem mudar entre atualizações da App Store. Confirme a compatibilidade de formato atual e os requisitos de hardware para um modelo específico dentro do app antes de depender disso.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'Chat de documentos: perguntas e respostas de PDF e EPUB',
        content: [
          '**O Noema importa PDFs e EPUBs, inclusive livros didáticos, e indexa os trechos no dispositivo para que um modelo carregado responda sobre esse documento.** Segundo o desenvolvedor, as respostas mostram os trechos de origem. É geração aumentada por recuperação (RAG) no dispositivo, sem banco vetorial na nuvem.',
          'Ele também cria resumos, anotações e flashcards a partir do seu material; o desenvolvedor cita ainda Markdown, texto e gravações. Modelos com visão processam imagens.',
          'Esta análise não comparou de forma independente a precisão de recuperação da indexação de documentos do Noema com ferramentas de RAG de desktop dedicadas — a descrição acima reflete os recursos declarados pelo próprio desenvolvedor, não um teste de precisão independente.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Busca na web, projetos no Mac e sincronização',
        content: [
          '**O Noema já faz mais do que chat local.** Segundo o desenvolvedor, estes recursos fazem parte das versões atuais; a PromptQuorum não os testou.',
        ],
        items: [
          '**Busca na web e Deep Research.** O Noema Search responde com fontes verificáveis. As consultas saem do seu dispositivo e vão para buscadores.',
          '**Projetos e agente no Mac.** Pasta, instruções e fontes em um projeto; o agente propõe edições e comandos que você aprova.',
          '**Constellation.** Chats e projetos sincronizam pelo seu iCloud privado, e iPhone, iPad ou Vision Pro podem usar os modelos do seu Mac ligado.',
          '**Edição Direct para Mac.** Download assinado e notarizado da [NoemaAI](https://noemaai.com/mac) com comandos de terminal, revisão Git e servidores MCP locais. Estava na 4.3 quando a versão da App Store era 4.4.',
          '**Modelos próprios.** A NoemaAI publica o Noema 1.5 4B e 2B com pesos abertos (pós-treinados a partir do Qwen3.5); o desenvolvedor diz que isso não é código aberto.',
          '**Teams.** A NoemaAI também descreve o Noema Teams para organizações; o site não mostra preço.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'Plataformas e requisitos',
        itemHeadings: true,
        columns: ['Plataforma', 'O que esperar', 'Nota importante'],
        rows: [
          {
            'Plataforma': 'iPhone / iPad',
            'O que esperar': 'Exige iOS ou iPadOS 18 ou posterior; o chip mais antigo suportado, segundo o desenvolvedor, é o A12 Bionic.',
            'Nota importante': 'Modelos maiores e documentos importados maiores exigem mais armazenamento livre e RAM; modelos quantizados menores são o ponto de partida mais seguro em dispositivos mais antigos.',
          },
          {
            'Plataforma': 'Mac',
            'O que esperar': 'Mac com Apple Silicon (M1 ou posterior) e macOS 26 ou posterior.',
            'Nota importante': 'A memória unificada do Apple Silicon geralmente permite modelos maiores do que um iPhone ou iPad equivalente.',
          },
          {
            'Plataforma': 'Apple Vision Pro',
            'O que esperar': 'Listado na App Store; exige visionOS 26 ou posterior.',
            'Nota importante': 'Esta análise não testou a experiência no Vision Pro de forma independente; trate isso como compatibilidade listada na App Store, não como um recurso verificado na prática.',
          },
          {
            'Plataforma': 'Android, Windows, Linux',
            'O que esperar': 'Sem app oficial no Google Play, na Microsoft Store ou em qualquer repositório de pacotes Linux, segundo o próprio site do desenvolvedor.',
            'Nota importante': 'Leitores nessas plataformas devem considerar o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) (Android/iOS) ou outra opção multiplataforma.',
          },
        ],
        note: 'O app tem cerca de 489 MB na App Store; a interface está em inglês e mais dez idiomas (árabe, francês, alemão, híndi, japonês, coreano, romeno, chinês simplificado, espanhol, turco). A App Store indica classificação 13+.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade: o que o Noema coleta e o que não coleta',
        content: [
          '**O rótulo de privacidade da App Store do Noema indica que o desenvolvedor não coleta nenhum dado do app**, e o app não exige conta, login ou cadastro para ser usado.',
          'O site do desenvolvedor descreve um "Off-grid Mode" que bloqueia o tráfego HTTP e HTTPS externo feito pelo Noema e afirma que o chat local não precisa de nuvem. Os recursos de rede são opcionais. A política de privacidade (atualizada em 2 de novembro de 2026) diz que o Noema pede permissão antes de enviar pela primeira vez seu conteúdo a um serviço de IA de terceiros, a uma busca na web ou a um servidor de transcrição remoto.',
        ],
        items: [
          '**Nenhuma conta necessária.** Baixe e use o app sem criar um perfil ou fazer login.',
          '**Nenhuma coleta de dados, segundo o rótulo da App Store.** O rótulo de nutrição de privacidade da Apple para esta ficha mostra que nenhum dado é coletado pelo app.',
          '**Off-grid Mode.** Segundo o desenvolvedor, bloqueia o tráfego HTTP e HTTPS externo feito pelo Noema, para quem quer ficar offline.',
          '**Recursos de rede opcionais são opt-in.** A busca na web e as conexões a provedores remotos são descritas como recursos que o usuário precisa ativar explicitamente, não o estado padrão.',
          '**API local e Constellation.** O desenvolvedor descreve uma API local para outros apps usarem os modelos do Noema no Mac, e o Constellation para usar os modelos do Mac no iPhone, iPad ou Vision Pro. A PromptQuorum não auditou nenhum dos dois.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Vantagem', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Vantagem': 'Gratuito, sem assinatura',
            'O que significa no uso real': 'Todo recurso, incluindo o chat de documentos, está disponível sem custo desde o primeiro uso.',
            'Limitação / ressalva': 'Um app gratuito de uma empresa jovem tem histórico mais curto que um app pago de uma equipe mais consolidada.',
          },
          {
            'Vantagem': 'Cinco formatos de modelo suportados',
            'O que significa no uso real': 'GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models cobrem uma fatia mais ampla do ecossistema de modelos do que um concorrente de formato único.',
            'Limitação / ressalva': 'Mais formatos podem significar mais casos extremos; notas recentes citam correções de travamentos, downloads e modelos.',
          },
          {
            'Vantagem': 'Chat de documentos no dispositivo',
            'O que significa no uso real': 'Perguntas, resumos e flashcards; com um modelo local, o documento fica no seu dispositivo.',
            'Limitação / ressalva': 'A precisão de recuperação em documentos longos ou complexos não foi comparada de forma independente pela PromptQuorum com ferramentas de RAG de desktop dedicadas.',
          },
          {
            'Vantagem': 'Sem conta, sem coleta de dados',
            'O que significa no uso real': 'Use o app imediatamente, sem nada para cadastrar; o rótulo de privacidade da App Store mostra que nenhum dado é coletado.',
            'Limitação / ressalva': 'Esta análise não auditou de forma independente o código-fonte do app; ela se baseia no rótulo de privacidade da App Store e nas próprias declarações do desenvolvedor.',
          },
          {
            'Vantagem': 'Ritmo de atualização muito ativo',
            'O que significa no uso real': 'Lançamentos frequentes sugerem um app mantido ativamente, e não abandonado.',
            'Limitação / ressalva': 'Uma frequência alta de lançamentos também significa que números de versão específicos, detalhes de recursos e estados de bugs nesta análise podem ficar desatualizados mais rápido do que em um app de evolução mais lenta — verifique o comportamento atual no app.',
          },
          {
            'Vantagem': 'Avaliado com 4,4 de 5',
            'O que significa no uso real': 'A avaliação média é alta.',
            'Limitação / ressalva': 'Essa média se baseia em 49 avaliações da App Store dos EUA, uma amostra pequena.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema vs. alternativas',
        columns: ['App', 'Plataformas', 'Preço', 'Flexibilidade de modelos', 'Diferença principal'],
        rows: [
          {
            'App': 'Noema',
            'Plataformas': 'iPhone/iPad/Mac/Vision Pro (somente Apple)',
            'Preço': 'Gratuito',
            'Flexibilidade de modelos': 'Cinco formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Diferença principal': 'Carregamento multiformato mais chat de documentos no dispositivo; amostra de avaliações ainda pequena',
          },
          {
            'App': '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (somente Apple)',
            'Preço': 'R$ 29,90 compra única',
            'Flexibilidade de modelos': '140+ modelos selecionados; quantização OmniQuant/GPTQ',
            'Diferença principal': 'Pago, código fechado, biblioteca selecionada; na App Store desde junho de 2023',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad e Android',
            'Preço': 'Gratuito, código aberto',
            'Flexibilidade de modelos': 'Qualquer arquivo GGUF que o usuário obtenha no Hugging Face ou em outro lugar',
            'Diferença principal': 'Grátis e de código aberto; só GGUF, sem chat de documentos anunciado',
          },
          {
            'App': '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac (iOS 27 ou posterior)',
            'Preço': 'Uso local grátis; Pro US$ 9,99/mês',
            'Flexibilidade de modelos': 'Modelos abertos para baixar; modelos na nuvem com Pro',
            'Diferença principal': 'Chat por voz e de documentos; acesso pago à nuvem opcional',
          },
          {
            'App': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            'Plataformas': 'iPhone/iPad/Mac',
            'Preço': 'Gratuito',
            'Flexibilidade de modelos': 'Construído somente sobre o Apple MLX; acesso ao modelo de fundação integrado da Apple',
            'Diferença principal': 'Alternativa gratuita, somente MLX, contra o suporte a cinco formatos do Noema',
          },
        ],
        note: 'Preço do Private LLM: App Store do Brasil, 13 de dezembro de 2026. Enclave Pro: preço em dólares segundo enclaveai.app. Recursos de apps de terceiros mudam com frequência.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o Noema é indicado',
        items: [
          '**Usuários da Apple que querem flexibilidade de formato.** Leitores que já têm arquivos de modelo em formatos diferentes — ou que querem experimentar modelos GGUF, MLX, ExecuTorch e Core ML sem trocar de app — obtêm os quatro mais o Foundation Model integrado da Apple em um só lugar.',
          '**Leitores que querem perguntas e respostas de documentos no dispositivo.** Importar um PDF ou EPUB e fazer perguntas fundamentadas localmente é um recurso distinto que nem todo app móvel de IA local oferece.',
          '**Usuários com orçamento limitado.** O app é gratuito, sem assinatura, o que importa para leitores que querem experimentar IA local sem comprometer dinheiro antecipadamente.',
          '**Pioneiros que aceitam um histórico de avaliações recente.** Quem aceita que a média de 4,4 se baseie em 49 avaliações e prefere um app atualizado com frequência a um mais antigo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o Noema não é indicado',
        items: [
          '**Usuários de Android, Windows ou Linux.** O Noema não tem app oficial nessas plataformas. Escolha o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) (iPhone, iPad e Android) ou outra opção multiplataforma.',
          '**Quem quer um longo histórico de avaliações.** Com 49 avaliações na App Store dos EUA, vale olhar também o [Private LLM](/pt/power-local-llm/private-llm-review), na App Store desde junho de 2023.',
          '**Leitores que querem a maior biblioteca de modelos selecionados possível.** A flexibilidade de formato do Noema é ampla, mas ele não oferece uma biblioteca selecionada de 140+ modelos como o [Private LLM](/pt/power-local-llm/private-llm-review) oferece.',
          '**Quem exige um app totalmente de código aberto.** A NoemaAI publica uma edição comunitária limitada sob Apache 2.0, não o código completo do app da App Store. O [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) usa licença MIT.',
          '**Leitores que precisam de benchmarks independentes de terceiros sobre a precisão de recuperação de documentos.** Esta análise se baseia na própria descrição do desenvolvedor sobre o recurso de chat de documentos, não em um benchmark de precisão independente frente a ferramentas de RAG dedicadas.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto custa o Noema?',
            a: 'O Noema é [gratuito na App Store da Apple](' + APP_STORE_URL + '), sem assinatura e sem compras no aplicativo listadas (ficha em 13 de dezembro de 2026). A página de download do desenvolvedor também oferece a edição Direct para Mac sem informar preço. Confirme o preço atual antes de baixar.',
          },
          {
            q: 'Quais formatos de modelo o Noema suporta?',
            a: 'O Noema carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e os próprios Foundation Models da Apple no dispositivo, segundo a descrição do app na App Store e [noemaai.com](' + SITE_URL + '). Esse suporte multiformato é mais amplo do que a maioria dos apps concorrentes de formato único, que geralmente se limitam a GGUF ou a MLX apenas.',
          },
          {
            q: 'O Noema está disponível no Android ou no Windows?',
            a: 'Não existe versão oficial no Google Play, na Microsoft Store ou em qualquer repositório de pacotes Linux. O Noema é construído especificamente para iPhone, iPad, Mac e Apple Vision Pro.',
          },
          {
            q: 'Quem desenvolve o Noema?',
            a: 'O Noema é desenvolvido pela NoemaAI LLC, fundada por seu CEO Armin Stamate segundo a [página de imprensa](https://noemaai.com/press). A empresa é dona do app e do site, segundo sua [página de titularidade](https://noemaai.com/ownership).',
          },
          {
            q: 'O que é o chat de documentos no Noema?',
            a: 'O chat de documentos permite importar um PDF ou EPUB, incluindo livros didáticos, e fazer perguntas fundamentadas nesse documento específico. O Noema indexa os trechos do documento no dispositivo, um fluxo do tipo recuperação semelhante em espírito à RAG do lado do servidor, mas executado localmente. O app também pode gerar resumos, notas e flashcards a partir de um documento importado.',
          },
          {
            q: 'O Noema funciona totalmente offline?',
            a: 'Sim, para o chat local e o chat de documentos assim que um modelo e um eventual documento estiverem carregados. O próprio site do desenvolvedor descreve um "modo off-grid" que bloqueia tráfego HTTP e HTTPS externo; recursos opcionais como busca na web ou um provedor de modelo remoto são opções explícitas e separadas, não o padrão.',
          },
          {
            q: 'O Noema coleta algum dado pessoal?',
            a: 'O rótulo de nutrição de privacidade da App Store da Apple para esta ficha indica que o desenvolvedor não coleta nenhum dado do app, e nenhuma conta ou login é exigido. Esta análise se baseia no rótulo de privacidade da App Store e nas próprias declarações do desenvolvedor, não em uma auditoria independente do código-fonte.',
          },
          {
            q: 'Quão confiável é a avaliação de 4,4 estrelas do Noema?',
            a: 'A média de 4,4 de 5 na App Store dos EUA se baseia em 49 avaliações, uma amostra pequena diante de apps com milhares. Trate como um sinal positivo inicial e confira o número atual na App Store.',
          },
          {
            q: 'Como o Noema se compara ao Private LLM?',
            a: 'O Noema é gratuito, carrega cinco tipos de modelos e tem chat de documentos no dispositivo, com 49 avaliações na App Store dos EUA. O [Private LLM](/pt/power-local-llm/private-llm-review) custa R$ 29,90 em compra única, tem mais de 140 modelos selecionados e está na App Store desde junho de 2023. Escolha o Noema pela flexibilidade de formatos sem custo e o Private LLM por um app mais consolidado.',
          },
          {
            q: 'O Noema é de código aberto?',
            a: 'Só em parte. A NoemaAI publica uma edição comunitária do cliente Apple no [GitHub](https://github.com/noemaai-labs/noema) sob Apache 2.0 e a descreve como propositalmente limitada: não é o código completo do app da App Store.',
          },
          {
            q: 'Do que preciso para usar o Noema?',
            a: 'Um iPhone ou iPad com iOS ou iPadOS 18 ou posterior e pelo menos um chip A12 Bionic, um Mac com Apple Silicon e macOS 26 ou posterior, ou um Apple Vision Pro com visionOS 26 ou posterior. Também espaço livre para os modelos.',
          },
          {
            q: 'O Noema envia meus chats para um serviço na nuvem?',
            a: 'Os modelos locais rodam no seu dispositivo. Seu conteúdo só chega a um serviço de IA de terceiros se você conectar um, e a política de privacidade diz que o Noema pede permissão antes. A busca na web envia consultas a buscadores.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Noema se destaca por um motivo verificável: carrega modelos GGUF, MLX, ExecuTorch e Core ML e ainda usa os Foundation Models da Apple, enquanto muitos concorrentes ficam em um formato. Ele soma chat de documentos PDF e EPUB no dispositivo, de graça e sem assinatura, e versões recentes trazem busca na web, projetos no Mac e sincronização. A ressalva é a pequena base de avaliações: 4,4 estrelas com 49 avaliações nos EUA são um sinal inicial positivo, não o histórico de um app consolidado como o [Private LLM](/pt/power-local-llm/private-llm-review). Experimente se quer flexibilidade de formatos e chat de documentos sem custo; se o histórico pesa mais, comece pelo Private LLM ou PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Noema na App Store](' + APP_STORE_URL + ') — preço, compatibilidade de plataforma, rótulo de privacidade, avaliação, versão e tamanho.',
          '[Site oficial do Noema (noemaai.com)](' + SITE_URL + ') — visão geral do produto, formatos de modelo suportados, chat de documentos e declarações de privacidade.',
          '[Página de titularidade do Noema](https://noemaai.com/ownership) — entidade jurídica (NoemaAI LLC) por trás do app e do site.',
          '[Página de imprensa da NoemaAI](https://noemaai.com/press) — empresa e fundador.',
          '[Changelog do Noema](https://noemaai.com/changelog) — datas e notas de versão.',
          '[Política de privacidade do Noema](https://noemaai.com/privacy) — recursos de rede opcionais e permissões.',
          '[Noema para Mac](https://noemaai.com/mac) e [requisitos de instalação](https://noemaai.com/docs/installation) — edição Direct e requisitos.',
          '[Código comunitário do Noema no GitHub](https://github.com/noemaai-labs/noema) — licença e escopo.',
          '[Private LLM na App Store](https://apps.apple.com/br/app/private-llm-local-ai-chat/id6448106860) e [preços do Enclave AI](https://enclaveai.app/pricing) — preços comparados.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — uma alternativa paga com biblioteca selecionada e histórico de lançamentos mais longo.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — uma alternativa gratuita e de código aberto, somente GGUF.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — outro app de IA no dispositivo para comparação.',
          '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — uma alternativa gratuita, somente Apple MLX.',
          '[O diretório completo de software de LLM local](/pt/directory) — um diretório mais amplo de ferramentas de LLM local em todas as plataformas.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-ja.webp',
    title: 'Noemaレビュー:iPhone・iPad・Mac向けマルチフォーマットのローカルAI',
    seoTitle: 'Noemaレビュー:iPhone・Mac向けローカルAIアプリ',
    intro:
      'NoemaはApp Storeで「Noema: Local AI & Offline LLM」として掲載されているアプリです(開発元: [NoemaAI LLC](https://noemaai.com/ownership)、創業者はArmin Stamate氏)。iPhone、iPad、Mac(Apple Silicon)、Apple Vision Pro向けの無料アプリで、オープンソースの言語モデルを端末上で実行します。[Apple App Store](' +
      APP_STORE_URL +
      ')から無料でダウンロードでき、サブスクリプションもアプリ内課金もありません。最新版は4.4で、アプリの最終更新は2026年11月16日です。米国のApp Storeでは49件の評価で5点中4.4です。1形式だけに対応する多くのローカルAIアプリと違い、NoemaはGGUF、MLX、ExecuTorch、Core MLのモデルを読み込み、AppleのFoundation Modelsも利用します。PDFやEPUBを読み込んで端末上の索引に質問する文書チャットにも対応します。最近の版では出典付きのWeb検索、Macでのプロジェクト作業、Apple端末間の同期が追加されました。',
    metaDescription:
      'Noemaレビュー:iPhone/iPad/Mac向け無料アプリ。5つのモデル形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)とオンデバイスのPDF/EPUB文書チャットに対応。価格、プライバシー、代替アプリを解説。',
    twitterDescription:
      'Noemaレビュー:iPhone、iPad、Mac向けの無料アプリで、GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Modelsという5つの形式でローカルAIモデルを実行。PDFとEPUB向けのオンデバイス文書チャットも搭載。',
    audience:
      'Private LLM、PocketPal AI、Enclave AIなどの代替アプリと比較しながら、文書チャット機能を備えた無料のマルチフォーマット・ローカルAIアプリを検討しているiPhone・iPad・Macユーザー向け。対応形式、文書Q&A、プライバシー、評価件数の少なさに関する注意点を解説。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple SiliconMac(M1以降)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noemaは[NoemaAI LLC](https://noemaai.com/ownership)の無料iOS・iPadOS・macOS・visionOSアプリで、GGUF、MLX、ExecuTorch、Core ML、Apple独自のFoundation Modelsという5つの方法でモデルを端末上で実行します。**[Apple App Store](' +
      APP_STORE_URL +
      ')で無料、サブスクリプションもアプリ内課金もなく、PDFとEPUBの文書チャットも端末上で使えます。米国のApp Storeでは49件の評価で5点中4.4で、サンプルは小さめです。より長い公開実績を重視するなら[Private LLM](/ja/power-local-llm/private-llm-review)や[Enclave AI](/ja/power-local-llm/enclave-ai-review)も比較してください。',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Noemaとは', anchor: 'what-is-noema' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: '対応モデル形式', anchor: 'supported-model-formats' },
      { label: '文書チャット:PDF・EPUBのQ&A', anchor: 'document-chat' },
      { label: 'Web検索・Macプロジェクト・同期', anchor: 'web-search-mac-sync' },
      { label: 'プラットフォームと動作要件', anchor: 'platforms' },
      { label: 'プライバシー:Noemaが収集するもの・しないもの', anchor: 'privacy' },
      { label: 'トレードオフ:メリットとデメリット', anchor: 'tradeoffs' },
      { label: 'Noemaと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'Noemaが向いている人', anchor: 'who-should-use' },
      { label: 'Noemaが向いていない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'まとめ',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoemaはNoemaAI LLCのiPhone、iPad、Mac、Vision Pro向け無料アプリで、5つの形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)でローカルAIモデルを実行し、PDFとEPUBの端末上文書チャットも備えます。',
          },
          {
            type: 'plain-terms',
            text: 'ほとんどのスマホ向けローカルAIアプリは、1種類のモデルファイルしか実行できません。Noemaは複数の異なる種類を読み込めるうえ、Apple独自の内蔵AIモデルも使えるため、お気に入りのモデルが特定の形式でしか提供されていなくても困りません。さらに、渡したPDFやEPUBを読んで、その内容に基づいた質問に答えることもでき、すべてインターネット接続なしで行えます。',
          },
        ],
        items: [
          '価格:[Apple App Store](' + APP_STORE_URL + ')で無料。本レビュー時点でサブスクリプションもアプリ内課金も掲載なし。',
          'プラットフォーム:iPhone、iPad、Mac(Apple Silicon)、Apple Vision Pro — 公式のAndroid、Windows、Linux版なし。',
          '開発元: [NoemaAI LLC](https://noemaai.com/ownership)。創業者はArmin Stamate氏です([プレスページ](https://noemaai.com/press))。',
          'モデル形式:GGUF、MLX、ExecuTorch、Core ML、Apple のオンデバイスFoundation Models — 1つのアプリで5形式に対応。',
          '文書チャット:PDFとEPUBをインポート。アプリが文章をオンデバイスでインデックス化し、根拠のある質問応答が可能。',
          'プライバシー:開発者はアプリがデータを収集しないと明言。利用にアカウントは不要。',
          '評価: 米国のApp Storeで49件の評価、5点中4.4。まだ小さなサンプルです。',
          'バージョン4.4、2026年11月16日公開(アプリの最終更新)。更新が頻繁なため、現行版はApp Storeで確認してください。',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Noemaとは',
        content: [
          '**Noemaは、iPhone、iPad、Mac、Vision Proヘッドセット上で直接オープンソースの言語モデルをダウンロードして実行するネイティブAppleアプリで、ローカルチャットにサーバー側のコンポーネントは一切必要ありません。** モデルをダウンロードすれば、インターネット接続なしで応答を生成できます。',
          '開発元はArmin Stamate氏が創業した[NoemaAI LLC](https://noemaai.com/ownership)([プレスページ](https://noemaai.com/press))で、アプリと[noemaai.com](' +
          SITE_URL +
          ')サイトを所有・運営しています(サイトの所有者ページによる)。App Store IDは6751169935です。本レビューは開発者の説明(クラウドなしのローカルチャット、個人利用はアカウント不要、データ収集なし)を、App Storeのプライバシーラベルとプライバシーポリシーに照らして確認しています。',
          '更新は頻繁です。4.0から4.4までは2026年9月21日から11月16日の間に公開され、4.4のリリースノートには分割ダウンロードの再開、モデルの「Update All」、MLXでのLFM 3、クラッシュ修正が挙げられています。活発に保守されている様子がうかがえます。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**Noemaを使い始めるのに数分しかかからず、アカウント作成も不要です。**',
        ],
        numberedItems: [
          {
            title: 'アプリをダウンロードする',
            whyItMatters: '[Apple App StoreからNoema](' + APP_STORE_URL + ')を無料でダウンロードする。心配すべき試用ティアや後でキャンセルするサブスクリプションはなく、初回起動から完全なアプリが無料で利用できる。',
          },
          {
            title: 'モデルの形式と入手元を選ぶ',
            whyItMatters: 'アプリ内でHugging FaceからGGUFモデルを直接閲覧・ダウンロードするか、MLX、ExecuTorch、Core MLのモデルを使うか、あるいは何もダウンロードしたくない場合はApple内蔵のFoundation Modelにフォールバックする。',
          },
          {
            title: '文書チャット用の文書をインポートする',
            whyItMatters: 'ファイルアプリまたはiCloud DriveからPDFまたはEPUBを追加する。Noemaは文書の文章をオンデバイスでインデックス化するので、モデルの一般知識だけに頼るのではなく、その内容に基づいた質問ができる。',
          },
          {
            title: 'チャット、要約、フラッシュカード生成を行う',
            whyItMatters: 'モデル(および任意で文書)を読み込んだら、チャット、文書の要約、メモ、フラッシュカード生成のために完全にオフラインでアプリを使う。',
          },
          {
            title: 'オプション:ウェブ検索やリモートプロバイダーを有効にする',
            whyItMatters: 'デフォルトでNoemaはローカルのみで動作する。開発者自身のサイトは、外部HTTP・HTTPS通信をブロックする「Off-gridモード」を説明している。ウェブ検索やリモートモデルプロバイダーへの接続は、デフォルトの動作ではなく、明示的で別個のオプトインである。',
          },
        ],
        note: '正確なダウンロードサイズ、現在対応しているモデルの一覧、最小デバイス要件は、App Storeの更新のたびに変わる可能性がある — データ容量に制限のあるプランで大きなダウンロードを行う前に、アプリ内または[noemaai.com](' + SITE_URL + ')で現在の詳細を確認すること。',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: '対応モデル形式',
        itemHeadings: true,
        content: [
          '**Noemaが掲げる差別化ポイントは、単一形式ではなく5つの異なる形式でモデルを読み込める点である。** ほとんどのモバイル向けローカルAIアプリは単一のランタイムに絞っており、このレビュー群では llama.cpp とGGUFが最も一般的な選択肢である。Noemaはそれに対し、GGUF、MLX、ExecuTorch、Core ML、Apple独自のオンデバイスFoundation Modelsを併せて対応する。これはアプリ自身のApp Store説明文と[noemaai.com](' + SITE_URL + ')に基づく。',
        ],
        columns: ['形式', '内容', 'ここでの重要性'],
        rows: [
          {
            '形式': 'GGUF',
            '内容': 'llama.cppの量子化モデル形式で、ほとんどのオープンソース・ローカルAIアプリと、Hugging Face上のコミュニティ量子化モデルの大多数で使われる。',
            'ここでの重要性': '形式固有の変換を待たずに、すぐ使えるコミュニティ製モデルファイルの最大のプールにアクセスできる。',
          },
          {
            '形式': 'MLX',
            '内容': 'Apple独自の機械学習配列フレームワークで、Apple Siliconのユニファイドメモリとメタル(Metal)GPUアクセラレーションを直接活用するよう設計されている。',
            'ここでの重要性': 'Apple Silicon上では汎用的なCPU依存の形式より目に見えて高速に動作しうるが、Appleのハードウェアでしか十分に機能しない。',
          },
          {
            '形式': 'ExecuTorch',
            '内容': 'PyTorchのオンデバイス推論ランタイムで、PyTorchモデルをエクスポートしてモバイル・エッジ向けハードウェア上で効率的に実行するために設計されている。',
            'ここでの重要性': 'Noemaが読み込めるモデルの範囲を、GGUF/MLXのエコシステムを超えて、PyTorchから直接エクスポートされたモデルにまで広げる。',
          },
          {
            '形式': 'Core ML',
            '内容': 'Apple独自の機械学習向けネイティブ形式で、Appleデバイスの CPU、GPU、Neural Engine上で動作するよう最適化されている。',
            'ここでの重要性': '汎用形式だけでなく、Apple の Neural Engine 向けに特別に最適化されたモデルをアプリが読み込めるようになる。',
          },
          {
            '形式': 'Apple Foundation Models',
            '内容': 'Appleの端末内蔵言語モデル。Apple Intelligence対応端末のiOS 26以降でアプリから利用できます。',
            'ここでの重要性': 'モデルのダウンロードなしに、デバイスに既にあるモデルを使ってすぐに文書チャットや一般チャットを試せる。',
          },
        ],
        note: '形式対応と正確なモデルリストは、App Storeの更新のたびに変わる可能性がある。特定のモデルの現在の形式互換性とハードウェア要件は、依存する前にアプリ内で確認すること。',
      },
      documentChat: {
        id: 'document-chat',
        title: '文書チャット:PDF・EPUBのQ&A',
        content: [
          '**NoemaはPDFやEPUB(教科書を含む)を読み込み、本文を端末上で索引化して、その文書についてモデルが回答できるようにします。**開発者によると、回答には出典の該当箇所が表示されます。クラウドのベクトルDBを使わず端末上で行うRAGです。',
          '資料から要約、ノート、フラッシュカードも作成できます。開発者はMarkdown、テキスト、録音も入力形式に挙げています。画像はビジョン対応モデルが扱います。',
          '本レビューは、Noemaの文書インデックス化の検索精度を専用のデスクトップ向けRAGツールと独立して比較検証していない — 上記の説明は開発者自身が明言する機能を反映したものであり、独立した精度テストではない。',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'Web検索、Macプロジェクト、同期',
        content: [
          '**Noemaはローカルチャット以外の機能も増えています。**開発者によると現行版の機能です。PromptQuorumはテストしていません。',
        ],
        items: [
          '**Web検索とDeep Research。**Noema Searchは確認できる出典付きで回答します。検索語は端末の外へ送られ、検索エンジンに渡されます。',
          '**MacのプロジェクトとAgent。**フォルダ、指示、資料を1つのプロジェクトにまとめ、Agentが提案する編集やコマンドをユーザーが承認します。',
          '**Constellation。**チャットとプロジェクトは自分のiCloudで同期し、iPhone、iPad、Vision Proから起動中のMacのモデルを使えます。',
          '**Mac用Direct版。**[NoemaAI](https://noemaai.com/mac)から配布される署名・公証済みの版で、ターミナル実行、Gitレビュー、ローカルMCPサーバーに対応します。App Store版が4.4の時点で4.3でした。',
          '**独自モデル。**NoemaAIはNoema 1.5 4Bと2B(Qwen3.5ベース)をオープンウェイトで公開しています。開発者は、オープンウェイトはオープンソースとは異なるとしています。',
          '**Teams。**組織向けのNoema Teamsも案内されていますが、サイトに価格はありません。',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'プラットフォームと動作要件',
        itemHeadings: true,
        columns: ['プラットフォーム', '想定される内容', '重要な注意点'],
        rows: [
          {
            'プラットフォーム': 'iPhone / iPad',
            '想定される内容': 'iOSまたはiPadOS 18以降が必要。開発者によると対応する最も古いチップはA12 Bionicです。',
            '重要な注意点': 'より大きなモデルやより大きなインポート文書には、より多くの空き容量とRAMが必要。古い端末では、より小さい量子化モデルの方が安全な出発点となる。',
          },
          {
            'プラットフォーム': 'Mac',
            '想定される内容': 'Apple Silicon Mac(M1以降)とmacOS 26以降。',
            '重要な注意点': 'Apple Siliconのユニファイドメモリにより、一般的に同等のiPhoneやiPadよりも大きなモデルが動作する。',
          },
          {
            'プラットフォーム': 'Apple Vision Pro',
            '想定される内容': 'App Storeに掲載。visionOS 26以降が必要。',
            '重要な注意点': '本レビューではVision Proでの体験を独自にテストしていない。実際に検証済みの機能としてではなく、App Storeに掲載された互換性として扱うこと。',
          },
          {
            'プラットフォーム': 'Android、Windows、Linux',
            '想定される内容': '開発者自身のサイトによれば、Google Play、Microsoft Store、いかなるLinuxパッケージリポジトリにも公式アプリはない。',
            '重要な注意点': 'これらのプラットフォームの読者は、代わりに[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)(Android/iOS)または他のクロスプラットフォームの選択肢を検討すべきである。',
          },
        ],
        note: 'アプリのサイズはApp Storeで約489 MBです。表示言語は英語と他の10言語(アラビア語、フランス語、ドイツ語、ヒンディー語、日本語、韓国語、ルーマニア語、簡体字中国語、スペイン語、トルコ語)。App Storeの年齢区分は13+です。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー:Noemaが収集するもの・しないもの',
        content: [
          '**NoemaのApp Storeプライバシーラベルは、開発者がアプリからいかなるデータも収集しないと明示しており**、アプリの利用にアカウント、ログイン、登録は一切不要である。',
          '開発者のサイトは、Noema経由の外部HTTP/HTTPS通信を遮断する「Off-grid Mode」を説明し、ローカルチャットにクラウドは不要としています。ネットワーク機能は任意です。プライバシーポリシー(2026年11月2日更新)によると、第三者のAIサービス、Web検索、遠隔の文字起こしサーバーへ内容を初めて送る前に、Noemaは許可を求めます。',
        ],
        items: [
          '**アカウント不要。** プロフィール作成やログインなしでアプリをダウンロードして利用できる。',
          '**App Storeラベルによればデータ収集なし。** この掲載に対するAppleのプライバシー栄養ラベルは、アプリからのデータ収集がないことを示している。',
          '**Off-grid Mode。**開発者によると、Noema経由の外部HTTP/HTTPS通信を遮断します。オフラインで使いたい人向けです。',
          '**オプションのネットワーク機能はオプトイン。** ウェブ検索とリモートプロバイダーへの接続は、デフォルトの状態ではなく、ユーザーが明示的に有効化する必要のある機能として記述されている。',
          '**ローカルAPIとConstellation。**開発者は、Mac上のNoemaのモデルを他のアプリから使うローカルAPIと、iPhone、iPad、Vision ProからMacのモデルを使うConstellationを説明しています。PromptQuorumはどちらも監査していません。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:メリットとデメリット',
        columns: ['メリット', '実際の利用での意味', '制限・注意点'],
        rows: [
          {
            'メリット': '無料、サブスクリプションなし',
            '実際の利用での意味': '文書チャットを含むすべての機能が、初回起動から無料で利用できる。',
            '制限・注意点': '若い会社の無料アプリは、定着したチームの有料アプリより実績が短くなります。',
          },
          {
            'メリット': '5つの対応モデル形式',
            '実際の利用での意味': 'GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Modelsは、単一形式の競合アプリよりも広いモデルエコシステムをカバーする。',
            '制限・注意点': '形式が多いほど例外的な不具合も増え得ます。最近のリリースノートにはクラッシュ、ダウンロード、モデル関連の修正があります。',
          },
          {
            'メリット': 'オンデバイス文書チャット',
            '実際の利用での意味': '質問、要約、カード作成が可能。ローカルモデルなら文書は端末内にとどまります。',
            '制限・注意点': '長い、あるいは複雑な文書での検索精度は、PromptQuorumによって専用のデスクトップ向けRAGツールと独立して比較検証されていない。',
          },
          {
            'メリット': 'アカウント不要、データ収集なし',
            '実際の利用での意味': '何かに登録する必要なくすぐにアプリを使える。App Storeのプライバシーラベルはデータ収集がないことを示す。',
            '制限・注意点': '本レビューはアプリのソースコードを独立して監査していない。App Storeのプライバシーラベルと開発者自身の主張に依拠している。',
          },
          {
            'メリット': '非常に活発な更新頻度',
            '実際の利用での意味': '頻繁なリリースは、放棄されたのではなく活発にメンテナンスされているアプリを示唆する。',
            '制限・注意点': 'リリース頻度が高いことは、より緩やかに進化するアプリよりも、本レビューの特定のバージョン番号、機能の詳細、バグの状態が早く陳腐化しうることも意味する — アプリ内で現在の動作を確認すること。',
          },
          {
            'メリット': '5点中4.4の評価',
            '実際の利用での意味': '平均評価は高い。',
            '制限・注意点': '平均は米国App Storeの49件の評価に基づく小さなサンプルです。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noemaと代替アプリの比較',
        columns: ['アプリ', 'プラットフォーム', '価格', 'モデルの柔軟性', '主な違い'],
        rows: [
          {
            'アプリ': 'Noema',
            'プラットフォーム': 'iPhone/iPad/Mac/Vision Pro(Appleのみ)',
            '価格': '無料',
            'モデルの柔軟性': '5形式:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models',
            '主な違い': 'マルチフォーマット読み込みとオンデバイス文書チャット;評価件数はまだ少ない',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            'プラットフォーム': 'iPhone/iPad/Mac(Appleのみ)',
            '価格': '¥800の買い切り',
            'モデルの柔軟性': '140以上の厳選モデル;OmniQuant/GPTQ量子化',
            '主な違い': '有料・非公開ソースの厳選ライブラリ。2023年6月からApp Storeで公開',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iPhone、iPad、Android',
            '価格': '無料・オープンソース',
            'モデルの柔軟性': 'Hugging Faceなどからユーザーが入手する任意のGGUFファイル',
            '主な違い': '無料のオープンソース。GGUFのみで、文書チャットの記載はありません',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            'プラットフォーム': 'iPhone/iPad/Mac(iOS 27以降)',
            '価格': 'ローカル利用は無料。Proは月額$9.99',
            'モデルの柔軟性': 'ダウンロード式のオープンモデル。Proでクラウドモデル',
            '主な違い': '音声チャットと文書チャット。任意の有料クラウド利用',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            'プラットフォーム': 'iPhone/iPad/Mac',
            '価格': '無料',
            'モデルの柔軟性': 'Apple MLXのみを基盤に構築;Apple のオンデバイスFoundation Modelにアクセス可能',
            '主な違い': 'Noemaの5形式対応に対し、MLXのみの無料代替アプリ',
          },
        ],
        note: 'Private LLMの価格は日本のApple App Store(2026年12月13日)。Enclave Proはenclaveai.appの米ドル価格。他社アプリの機能は頻繁に変わります。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Noemaが向いている人',
        items: [
          '**形式の柔軟性を求めるAppleユーザー。** すでに異なる形式のモデルファイルを持っている、またはアプリを切り替えずにGGUF、MLX、ExecuTorch、Core MLのモデルを試したい読者は、この4つに加えてAppleの内蔵Foundation Modelを一つの場所で利用できる。',
          '**オンデバイス文書Q&Aを求める読者。** PDFやEPUBをインポートしてローカルで根拠のある質問をすることは、すべてのモバイル向けローカルAIアプリが提供しているわけではない独自の機能である。',
          '**予算を意識するユーザー。** アプリは無料でサブスクリプションもなく、事前にお金をかけずにローカルAIを試したい読者にとって重要である。',
          '**評価履歴の浅さを許容できる早期利用者。**4.4の平均が49件の評価に基づくことを理解したうえで、実績の長さより頻繁な更新を重視する人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Noemaが向いていない人',
        items: [
          '**Android、Windows、Linuxの利用者。**Noemaはこれらに公式アプリがありません。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)(iPhone、iPad、Android)などを選んでください。',
          '**長い評価実績を重視する人。**米国App Storeの評価は49件です。2023年6月から公開されている[Private LLM](/ja/power-local-llm/private-llm-review)も検討してください。',
          '**可能な限り最大の厳選モデルライブラリを求める読者。** Noemaの形式柔軟性は広いが、[Private LLM](/ja/power-local-llm/private-llm-review)のような140以上のモデルからなる厳選ライブラリは提供していない。',
          '**完全なオープンソースを求める人。**NoemaAIが公開するのはApache 2.0の限定的なコミュニティ版ソースで、App Store版の全コードではありません。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)はMITライセンスです。',
          '**文書検索精度の独立した第三者ベンチマークを必要とする読者。** 本レビューは、専用のRAGツールとの独立した精度ベンチマークではなく、文書チャット機能に関する開発者自身の説明に依拠している。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Noemaの料金はいくらですか?',
            a: 'Noemaは[Apple App Storeで無料](' + APP_STORE_URL + ')です。サブスクリプションもアプリ内課金も掲載されていません(2026年12月13日時点の掲載内容)。開発者のダウンロードページではMac用Direct版も価格表示なしで提供されています。ダウンロード前に最新の価格を確認してください。',
          },
          {
            q: 'Noemaはどのモデル形式に対応していますか?',
            a: 'Noemaは、アプリ自身のApp Store説明文と[noemaai.com](' + SITE_URL + ')によれば、GGUF、MLX、ExecuTorch、Core ML、Apple独自のオンデバイスFoundation Modelsという5つの形式でモデルを読み込む。このマルチフォーマット対応は、GGUFのみまたはMLXのみに絞ることが多い、大半の単一形式の競合アプリよりも幅広い。',
          },
          {
            q: 'NoemaはAndroidやWindowsで利用できますか?',
            a: 'Google Play、Microsoft Store、いかなるLinuxパッケージリポジトリにも公式バージョンは存在しない。Noemaは特にiPhone、iPad、Mac、Apple Vision Pro向けに構築されている。',
          },
          {
            q: '誰がNoemaを開発していますか?',
            a: 'Noemaを開発するのはNoemaAI LLCで、[プレスページ](https://noemaai.com/press)によるとCEOのArmin Stamate氏が創業しました。アプリとサイトは同社が所有しています([所有者ページ](https://noemaai.com/ownership))。',
          },
          {
            q: 'Noemaの文書チャットとは何ですか?',
            a: '文書チャットでは、教科書を含むPDFやEPUBをインポートし、その特定の文書に基づいた質問ができる。Noemaは文書の文章をオンデバイスでインデックス化する。これはサーバー側のRAGに近いが、ローカルで実行される検索型のワークフローである。アプリはインポートした文書から要約、メモ、フラッシュカードも生成できる。',
          },
          {
            q: 'Noemaは完全にオフラインで動作しますか?',
            a: 'はい、モデルおよび任意の文書が読み込まれれば、ローカルチャットと文書チャットの両方で動作する。開発者自身のサイトは、外部HTTP・HTTPS通信をブロックする「Off-gridモード」を説明している。ウェブ検索やリモートモデルプロバイダーなどのオプション機能は、デフォルトではなく明示的で別個のオプトインである。',
          },
          {
            q: 'Noemaは個人データを収集しますか?',
            a: 'この掲載に対するAppleのApp Storeプライバシー栄養ラベルは、開発者がアプリからいかなるデータも収集しないと示しており、アカウントやログインは不要である。本レビューは、独立したソースコード監査ではなく、App Storeのプライバシーラベルと開発者自身の主張に依拠している。',
          },
          {
            q: 'Noemaの4.4の評価はどの程度信頼できますか?',
            a: '米国App Storeの5点中4.4は49件の評価に基づくもので、数千件あるアプリと比べると小さなサンプルです。初期の好材料と捉え、現在の件数をApp Storeで確認してください。',
          },
          {
            q: 'NoemaはPrivate LLMと比べてどうですか?',
            a: 'Noemaは無料で5種類のモデルに対応し、端末上の文書チャットを備え、米国App Storeの評価は49件です。[Private LLM](/ja/power-local-llm/private-llm-review)は¥800の買い切りで140以上の厳選モデルを持ち、2023年6月からApp Storeで公開されています。無料で形式の柔軟性を求めるならNoema、より定着した厳選型を求めるならPrivate LLMです。',
          },
          {
            q: 'Noemaはオープンソースですか?',
            a: '一部のみです。NoemaAIはAppleクライアントのコミュニティ版ソースを[GitHub](https://github.com/noemaai-labs/noema)でApache 2.0として公開していますが、意図的に限定した内容で、App Store版の全コードではないと説明しています。',
          },
          {
            q: 'Noemaを使うには何が必要ですか?',
            a: 'iOS/iPadOS 18以降でA12 Bionic以上のiPhoneかiPad、macOS 26以降のApple Silicon Mac、またはvisionOS 26以降のApple Vision Proです。モデル用の空き容量も必要です。',
          },
          {
            q: 'Noemaはチャットをクラウドに送りますか?',
            a: 'ローカルモデルは端末上で動きます。第三者のAIサービスに内容が届くのは自分で接続した場合だけで、プライバシーポリシーによると事前に許可を求めます。Web検索では検索語が検索エンジンに送られます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Noemaの確認できる特長は、GGUF、MLX、ExecuTorch、Core MLのモデルを読み込み、AppleのFoundation Modelsも使える点です。多くの競合は1形式に絞っています。端末上のPDF・EPUB文書チャットも無料でサブスクリプションなしに使え、最近の版ではWeb検索、Macのプロジェクト機能、同期が加わりました。注意点は評価件数の少なさです。米国の49件で4.4は好調な初期シグナルですが、[Private LLM](/ja/power-local-llm/private-llm-review)のような定着したアプリの実績とは異なります。無料で形式の柔軟性と文書チャットを求めるなら試す価値があり、実績を重視するならPrivate LLMやPocketPal AIから始めてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのNoema](' + APP_STORE_URL + ') — 価格、プラットフォーム互換性、プライバシーラベル、評価、バージョン、サイズ。',
          '[Noema公式サイト(noemaai.com)](' + SITE_URL + ') — 製品概要、対応モデル形式、文書チャットおよびプライバシーに関する記述。',
          '[Noemaの所有者情報ページ](https://noemaai.com/ownership) — アプリとサイトの背後にある法人(NoemaAI LLC)。',
          '[NoemaAIのプレスページ](https://noemaai.com/press) — 会社と創業者。',
          '[Noemaの更新履歴](https://noemaai.com/changelog) — 公開日とリリースノート。',
          '[Noemaのプライバシーポリシー](https://noemaai.com/privacy) — 任意のネットワーク機能と許可。',
          '[Noema for Mac](https://noemaai.com/mac)と[インストール要件](https://noemaai.com/docs/installation) — Direct版とシステム要件。',
          '[GitHubのNoemaコミュニティ版ソース](https://github.com/noemaai-labs/noema) — ライセンスと範囲。',
          '[App StoreのPrivate LLM](https://apps.apple.com/jp/app/private-llm-local-ai-chat/id6448106860)と[Enclave AIの料金](https://enclaveai.app/pricing) — 比較価格。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — より長いリリース実績を持つ厳選ライブラリの有料代替アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 無料でオープンソース、GGUF専用の代替アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — 比較対象となる別のオンデバイスAIアプリ。',
          '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — 無料でApple MLX専用の代替アプリ。',
          '[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — 全プラットフォームにわたるローカルLLMツールのより広範なディレクトリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-zh.webp',
    title: 'Noema 评测:适用于 iPhone、iPad 和 Mac 的多格式本地 AI',
    seoTitle: 'Noema 评测:iPhone 和 Mac 本地 AI 应用',
    intro:
      'Noema 在 App Store 上的名称是 "Noema: Local AI & Offline LLM"(开发者:[NoemaAI LLC](https://noemaai.com/ownership),创始人为 Armin Stamate),是一款面向 iPhone、iPad、Mac(Apple Silicon)和 Apple Vision Pro 的免费应用,可在设备端运行开源语言模型。可在 [Apple App Store](' +
      APP_STORE_URL +
      ') 免费下载,无订阅,无应用内购买。当前版本为 4.4,应用最近一次更新是 2026 年 11 月 16 日。美国区 App Store 显示 49 条评价,评分 4.4(满分 5)。与许多只支持单一格式的本地 AI 应用不同,Noema 可加载 GGUF、MLX、ExecuTorch 和 Core ML 模型,并可使用 Apple 的 Foundation Models。它还支持文档聊天:导入 PDF 和 EPUB,针对设备端索引的段落提问。近期版本加入了带来源的网页搜索、Mac 项目功能和 Apple 设备间同步。',
    metaDescription:
      'Noema 评测:适用于 iPhone/iPad/Mac 的免费应用,支持 5 种模型格式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models),并提供设备端 PDF/EPUB 文档聊天。价格、隐私与替代方案解析。',
    twitterDescription:
      'Noema 评测:一款适用于 iPhone、iPad 和 Mac 的免费应用,以五种格式运行本地 AI 模型——GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models——并为 PDF 和 EPUB 提供设备端文档聊天。',
    audience:
      '面向正在评估一款支持文档聊天的免费多格式本地 AI 应用、并将其与 Private LLM、PocketPal AI 和 Enclave AI 等替代方案进行比较的 iPhone、iPad 和 Mac 用户——涵盖支持的格式、文档问答、隐私,以及评价样本量偏小的注意事项。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Silicon Mac(M1 或更新)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema 是 [NoemaAI LLC](https://noemaai.com/ownership) 推出的免费 iOS、iPadOS、macOS 和 visionOS 应用,以五种方式在设备端运行开源模型:GGUF、MLX、ExecuTorch、Core ML 以及 Apple 自家的 Foundation Models。**它在 [Apple App Store](' +
      APP_STORE_URL +
      ') 上免费,无订阅和应用内购买,并支持 PDF 和 EPUB 的设备端文档聊天。美国区 App Store 显示 49 条评价、4.4 分,样本较小。看重更长公开记录的读者,也可以比较 [Private LLM](/zh/power-local-llm/private-llm-review) 或 [Enclave AI](/zh/power-local-llm/enclave-ai-review)。',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'Noema 是什么', anchor: 'what-is-noema' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: '支持的模型格式', anchor: 'supported-model-formats' },
      { label: '文档聊天:PDF 与 EPUB 问答', anchor: 'document-chat' },
      { label: '网页搜索、Mac 项目与同步', anchor: 'web-search-mac-sync' },
      { label: '平台与系统要求', anchor: 'platforms' },
      { label: '隐私:Noema 收集什么、不收集什么', anchor: 'privacy' },
      { label: '权衡取舍:优势与局限', anchor: 'tradeoffs' },
      { label: 'Noema 与替代方案对比', anchor: 'vs-alternatives' },
      { label: '谁适合使用 Noema', anchor: 'who-should-use' },
      { label: '谁不适合使用 Noema', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema 是 NoemaAI LLC 推出的免费 iPhone、iPad、Mac 和 Vision Pro 应用,以五种格式(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)运行本地 AI 模型,并支持 PDF 和 EPUB 的设备端文档聊天。',
          },
          {
            type: 'plain-terms',
            text: '大多数手机端本地 AI 应用只能运行一种模型文件类型。Noema 可以加载多种不同类型,再加上 Apple 自带的内置 AI 模型,这样即使你偏好的模型只有一种格式,你也不会被卡住——而且它还能读取你提供的 PDF 或 EPUB,并回答基于该文档内容的问题,整个过程无需联网。',
          },
        ],
        items: [
          '价格:在 [Apple App Store](' + APP_STORE_URL + ') 免费提供;截至本评测,未列出订阅或应用内购买。',
          '平台:iPhone、iPad、Mac(Apple Silicon)和 Apple Vision Pro——没有官方的 Android、Windows 或 Linux 应用。',
          '开发者:[NoemaAI LLC](https://noemaai.com/ownership),由 Armin Stamate 创立([媒体资料页](https://noemaai.com/press))。',
          '模型格式:GGUF、MLX、ExecuTorch、Core ML 和 Apple 的设备端 Foundation Models——一款应用支持五种格式。',
          '文档聊天:导入 PDF 和 EPUB;应用会在设备端对文本段落进行索引,以实现有据可查的问答。',
          '隐私:开发者声明该应用不收集任何数据;使用无需账户。',
          '评分:美国区 App Store 49 条评价,4.4 分(满分 5),样本仍然较小。',
          '版本 4.4,发布于 2026 年 11 月 16 日(应用最近一次更新)。更新频繁,请在 App Store 查看当前版本。',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Noema 是什么',
        content: [
          '**Noema 是一款原生 Apple 应用,可直接在 iPhone、iPad、Mac 或 Vision Pro 头显上下载并运行开源语言模型,本地聊天无需任何服务器端组件。** 模型下载完成后,应用无需联网即可生成回复。',
          '应用由 Armin Stamate 创立的 [NoemaAI LLC](https://noemaai.com/ownership) 开发([媒体资料页](https://noemaai.com/press)),该公司拥有并运营应用和 [noemaai.com](' +
          SITE_URL +
          ') 网站(见网站的所有权页面)。应用的 App Store ID 为 6751169935。本评测将开发者的说法(本地聊天无需云端、个人使用无需账户、不收集数据)与 App Store 隐私标签和隐私政策进行对照。',
          '应用更新频繁。4.0 至 4.4 版本发布于 2026 年 9 月 21 日至 11 月 16 日之间;4.4 的更新说明列出分段下载可续传、模型"Update All"、MLX 上的 LFM 3 和崩溃修复。这说明应用在持续维护。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**让 Noema 运行起来只需几分钟,且无需创建账户。**',
        ],
        numberedItems: [
          {
            title: '下载应用',
            whyItMatters: '免费在 [Apple App Store 下载 Noema](' + APP_STORE_URL + ')。没有需要留意的试用等级,也没有以后需要取消的订阅——从首次启动起,完整应用就是免费的。',
          },
          {
            title: '选择模型格式和来源',
            whyItMatters: '直接在应用内浏览并从 Hugging Face 下载 GGUF 模型,或使用 MLX、ExecuTorch 或 Core ML 模型;如果你完全不想下载任何东西,也可以退而使用 Apple 内置的 Foundation Model。',
          },
          {
            title: '导入文档以使用文档聊天',
            whyItMatters: '从"文件"应用或 iCloud Drive 添加 PDF 或 EPUB。Noema 会在设备端对文档的文本段落进行索引,这样你就可以针对其内容提出有据可查的问题,而不只是依赖模型的通用知识进行对话。',
          },
          {
            title: '聊天、总结或生成记忆卡',
            whyItMatters: '加载模型(以及可选的文档)后,可以完全离线使用该应用进行聊天、文档总结、笔记记录或生成记忆卡。',
          },
          {
            title: '可选:启用网络搜索或远程提供商',
            whyItMatters: '默认情况下,Noema 仅在本地运行。开发者自己的网站描述了一种"离网模式"(Off-grid Mode),可阻止外部 HTTP 和 HTTPS 流量;网络搜索或连接远程模型提供商是明确、独立的可选开启项,而不是默认行为。',
          },
        ],
        note: '确切的下载体积、当前支持的模型列表以及最低设备要求可能会随 App Store 更新而变化——在有限流量套餐下进行较大下载前,请在应用内或 [noemaai.com](' + SITE_URL + ') 上确认当前的具体信息。',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: '支持的模型格式',
        itemHeadings: true,
        content: [
          '**Noema 所宣称的差异化优势在于,它可以以五种不同格式加载模型,而不是只支持一种。** 大多数移动端本地 AI 应用只专注于单一运行环境——在这类评测中,llama.cpp 和 GGUF 是最常见的选择。而 Noema 同时支持 GGUF、MLX、ExecuTorch、Core ML 以及 Apple 自家的设备端 Foundation Models,这一点来自该应用自身的 App Store 说明以及 [noemaai.com](' + SITE_URL + ')。',
        ],
        columns: ['格式', '是什么', '为何在此重要'],
        rows: [
          {
            '格式': 'GGUF',
            '是什么': 'llama.cpp 使用的量化模型格式,被大多数开源本地 AI 应用以及 Hugging Face 上大多数社区量化模型所采用。',
            '为何在此重要': '无需等待特定格式转换,即可获得目前最大规模、可直接使用的社区模型文件库。',
          },
          {
            '格式': 'MLX',
            '是什么': 'Apple 自家的机器学习数组框架,专为直接利用 Apple Silicon 的统一内存和 Metal GPU 加速而设计。',
            '为何在此重要': '在 Apple Silicon 上运行速度可能明显快于通用的 CPU 依赖格式,但代价是仅在 Apple 硬件上才能良好运行。',
          },
          {
            '格式': 'ExecuTorch',
            '是什么': 'PyTorch 的设备端推理运行时,专为导出 PyTorch 模型并在移动和边缘硬件上高效运行而设计。',
            '为何在此重要': '将 Noema 可加载的模型范围从 GGUF/MLX 生态系统进一步扩展到直接从 PyTorch 导出的模型。',
          },
          {
            '格式': 'Core ML',
            '是什么': 'Apple 原生的机器学习格式,针对在 Apple 设备的 CPU、GPU 和神经网络引擎上运行进行了优化。',
            '为何在此重要': '让应用能够加载专为 Apple 神经网络引擎优化的模型,而不仅限于通用格式。',
          },
          {
            '格式': 'Apple Foundation Models',
            '是什么': 'Apple 内置的设备端语言模型,在支持 Apple Intelligence 的设备上自 iOS 26 起供应用调用。',
            '为何在此重要': '无需任何模型下载,即可利用设备上已有的模型立即体验文档聊天或通用聊天功能。',
          },
        ],
        note: '格式支持情况和确切的模型列表可能会随 App Store 更新而变化。在依赖某个特定模型之前,请在应用内确认当前的格式兼容性和硬件要求。',
      },
      documentChat: {
        id: 'document-chat',
        title: '文档聊天:PDF 与 EPUB 问答',
        content: [
          '**Noema 可导入 PDF 和 EPUB(包括教科书),在设备端为段落建立索引,让已加载的模型回答与该文档有关的问题。**开发者称回答会附带来源段落。这是在设备上运行的检索增强生成(RAG),不依赖云端向量数据库。',
          '应用还能根据你的资料生成摘要、笔记和抽认卡;开发者还列出 Markdown、文本和录音作为输入。视觉模型可处理图片。',
          '本评测并未就 Noema 文档索引的检索准确性,与专用桌面端 RAG 工具进行独立对比测试——以上描述反映的是开发者自身声明的功能,而非独立的准确性测试。',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: '网页搜索、Mac 项目与同步',
        content: [
          '**Noema 如今不只是本地聊天。**开发者称以下功能属于当前版本;PromptQuorum 未做测试。',
        ],
        items: [
          '**网页搜索与 Deep Research。**Noema Search 给出可核查来源的回答。搜索词会离开你的设备并交给搜索引擎。',
          '**Mac 上的项目与 Agent。**文件夹、指令和资料集中在一个项目中;Agent 提出的修改和命令由你批准。',
          '**Constellation。**聊天和项目通过你的私人 iCloud 同步,iPhone、iPad 或 Vision Pro 可使用处于唤醒状态的 Mac 上的模型。',
          '**Mac Direct 版。**从 [NoemaAI](https://noemaai.com/mac) 下载的签名并公证版本,增加终端命令、Git 审查和本地 MCP 服务器。App Store 版为 4.4 时它为 4.3。',
          '**自研模型。**NoemaAI 以开放权重发布 Noema 1.5 4B 和 2B(基于 Qwen3.5 后训练);开发者说明开放权重不等于开源。',
          '**Teams。**NoemaAI 还介绍了面向组织的 Noema Teams;网站未标价。',
        ],
      },
      platforms: {
        id: 'platforms',
        title: '平台与系统要求',
        itemHeadings: true,
        columns: ['平台', '预期表现', '重要说明'],
        rows: [
          {
            '平台': 'iPhone / iPad',
            '预期表现': '需要 iOS 或 iPadOS 18 及以上;开发者称最早支持的芯片为 A12 Bionic。',
            '重要说明': '较大的模型和较大的导入文档需要更多的可用存储空间和 RAM;在较旧设备上,较小的量化模型是更安全的起点。',
          },
          {
            '平台': 'Mac',
            '预期表现': '搭载 Apple Silicon(M1 及以上)、运行 macOS 26 及以上的 Mac。',
            '重要说明': 'Apple Silicon 的统一内存通常可以支持比同等 iPhone 或 iPad 更大的模型。',
          },
          {
            '平台': 'Apple Vision Pro',
            '预期表现': 'App Store 已列出;需要 visionOS 26 及以上。',
            '重要说明': '本评测未对 Vision Pro 体验进行独立测试;请将其视为 App Store 所列的兼容性,而非经过实机验证的功能。',
          },
          {
            '平台': 'Android、Windows、Linux',
            '预期表现': '根据开发者自己的网站,Google Play、Microsoft Store 或任何 Linux 软件仓库中均无官方应用。',
            '重要说明': '这些平台上的读者应改为考虑 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)(Android/iOS)或其他跨平台选择。',
          },
        ],
        note: '应用在 App Store 上约 489 MB,界面支持英语及另外十种语言(阿拉伯语、法语、德语、印地语、日语、韩语、罗马尼亚语、简体中文、西班牙语、土耳其语)。App Store 年龄分级为 13+。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私:Noema 收集什么、不收集什么',
        content: [
          '**Noema 的 App Store 隐私标签显示,开发者不从该应用中收集任何数据**,且该应用无需账户、登录或注册即可使用。',
          '开发者网站介绍了阻止经由 Noema 的外部 HTTP/HTTPS 流量的"Off-grid Mode",并称本地聊天无需云端。联网功能均为可选。隐私政策(2026 年 11 月 2 日更新)称,首次把你的内容发送给第三方 AI 服务、网页搜索或远程转写服务器之前,Noema 会请求许可。',
        ],
        items: [
          '**无需账户。** 无需创建个人资料或登录即可下载并使用该应用。',
          '**根据 App Store 标签,不收集数据。** Apple 针对该应用页面的隐私标签显示未从该应用收集任何数据。',
          '**Off-grid Mode。**开发者称它会阻止经由 Noema 的外部 HTTP/HTTPS 流量,适合想保持离线的用户。',
          '**可选的网络功能均为可选开启。** 网络搜索和连接远程提供商被描述为用户必须明确启用的功能,而非默认状态。',
          '**本地 API 和 Constellation。**开发者介绍了让其他应用调用 Mac 上 Noema 模型的本地 API,以及从 iPhone、iPad 或 Vision Pro 使用 Mac 模型的 Constellation。PromptQuorum 未对二者做过审计。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡取舍:优势与局限',
        columns: ['优势', '实际使用中的意义', '局限 / 注意事项'],
        rows: [
          {
            '优势': '免费,无订阅',
            '实际使用中的意义': '包括文档聊天在内的每一项功能,从首次启动起即可免费使用。',
            '局限 / 注意事项': '年轻公司的免费应用,记录比成熟团队的付费应用更短。',
          },
          {
            '优势': '支持五种模型格式',
            '实际使用中的意义': 'GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models 覆盖了比单一格式竞品更广泛的模型生态系统。',
            '局限 / 注意事项': '格式越多,边缘问题可能越多;近期更新说明列出了崩溃、下载和模型方面的修复。',
          },
          {
            '优势': '设备端文档聊天',
            '实际使用中的意义': '可提问、摘要、制作抽认卡;使用本地模型时,文档保留在设备上。',
            '局限 / 注意事项': 'PromptQuorum 尚未就长文档或复杂文档的检索准确性,与专用桌面端 RAG 工具进行独立对比测试。',
          },
          {
            '优势': '无需账户,不收集数据',
            '实际使用中的意义': '无需注册任何内容即可立即使用该应用;App Store 隐私标签显示未收集数据。',
            '局限 / 注意事项': '本评测未对该应用的源代码进行独立审计;而是依据 App Store 隐私标签和开发者自身的声明。',
          },
          {
            '优势': '更新节奏非常活跃',
            '实际使用中的意义': '频繁的发布表明该应用得到积极维护,而非被放弃。',
            '局限 / 注意事项': '发布频率高也意味着,与更新节奏较慢的应用相比,本评测中具体的版本号、功能细节和 bug 状态可能更快过时——请在应用内确认当前行为。',
          },
          {
            '优势': '评分 4.4(满分 5)',
            '实际使用中的意义': '平均评分较高。',
            '局限 / 注意事项': '该均分基于美国区 App Store 的 49 条评价,样本较小。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema 与替代方案对比',
        columns: ['应用', '平台', '价格', '模型灵活性', '主要区别'],
        rows: [
          {
            '应用': 'Noema',
            '平台': 'iPhone/iPad/Mac/Vision Pro(仅限 Apple)',
            '价格': '免费',
            '模型灵活性': '五种格式:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models',
            '主要区别': '多格式加载加上设备端文档聊天;目前评价样本量仍较小',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone/iPad/Mac(仅限 Apple)',
            '价格': '$4.99 一次性购买',
            '模型灵活性': '140 多个精选模型;OmniQuant/GPTQ 量化',
            '主要区别': '付费闭源,精选模型库;自 2023 年 6 月起在 App Store 上架',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、iPad 和 Android',
            '价格': '免费,开源',
            '模型灵活性': '用户可从 Hugging Face 或其他来源获取任意 GGUF 文件',
            '主要区别': '免费开源;仅支持 GGUF,未列出文档聊天功能',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone/iPad/Mac(iOS 27 及以上)',
            '价格': '本地使用免费;Pro 每月 $9.99',
            '模型灵活性': '可下载开放模型;Pro 提供云端模型',
            '主要区别': '语音聊天和文档聊天;可选付费云端访问',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '平台': 'iPhone/iPad/Mac',
            '价格': '免费',
            '模型灵活性': '仅基于 Apple MLX 构建;可访问 Apple 的设备端 Foundation Model',
            '主要区别': '相对于 Noema 支持五种格式,这是一款仅支持 MLX 的免费替代方案',
          },
        ],
        note: 'Private LLM 价格:Apple App Store(美国区),2026 年 12 月 13 日。Enclave Pro 价格见 enclaveai.app(美元)。第三方应用功能经常变化。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用 Noema',
        items: [
          '**希望获得格式灵活性的 Apple 用户。** 已经拥有不同格式模型文件的读者,或想在不切换应用的情况下尝试 GGUF、MLX、ExecuTorch 和 Core ML 模型的读者,可以在同一个地方获得这四种格式,再加上 Apple 内置的 Foundation Model。',
          '**希望获得设备端文档问答的读者。** 导入 PDF 或 EPUB 并在本地提出有据可查的问题,是一项并非所有移动端本地 AI 应用都提供的独特功能。',
          '**预算有限的用户。** 该应用免费且无需订阅,这对希望在不预先投入资金的情况下尝试本地 AI 的读者很重要。',
          '**能接受评价历史较短的早期用户。**理解 4.4 分基于 49 条评价,并且更看重频繁更新而非长期记录的读者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不适合使用 Noema',
        items: [
          '**Android、Windows 或 Linux 用户。**Noema 在这些平台没有官方应用。可选择 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)(支持 iPhone、iPad 和 Android)或其他跨平台方案。',
          '**看重长期评价记录的读者。**美国区 App Store 仅 49 条评价,也可考虑自 2023 年 6 月起上架的 [Private LLM](/zh/power-local-llm/private-llm-review)。',
          '**希望获得尽可能大的精选模型库的读者。** Noema 的格式灵活性很广,但它并未提供像 [Private LLM](/zh/power-local-llm/private-llm-review) 那样拥有 140 多个模型的精选库。',
          '**要求完全开源的读者。**NoemaAI 仅以 Apache 2.0 发布了范围有限的社区版源码,并非 App Store 应用的完整代码。[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 采用 MIT 许可。',
          '**需要独立第三方基准测试文档检索准确性的读者。** 本评测依据的是开发者自己对文档聊天功能的描述,而非针对专用 RAG 工具的独立准确性基准测试。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Noema 的价格是多少?',
            a: 'Noema [在 Apple App Store 免费提供](' + APP_STORE_URL + '),未列出订阅或应用内购买(以 2026 年 12 月 13 日的商店页面为准)。开发者下载页还提供 Mac Direct 版,未标注价格。下载前请确认当前价格。',
          },
          {
            q: 'Noema 支持哪些模型格式?',
            a: '根据该应用自身的 App Store 说明以及 [noemaai.com](' + SITE_URL + '),Noema 以五种格式加载模型:GGUF、MLX、ExecuTorch、Core ML 以及 Apple 自家的设备端 Foundation Models。这种多格式支持比大多数仅支持单一格式的竞品应用更广泛,后者通常只专注于 GGUF 或仅支持 MLX。',
          },
          {
            q: 'Noema 是否支持 Android 或 Windows?',
            a: 'Google Play、Microsoft Store 或任何 Linux 软件仓库中均不存在官方版本。Noema 是专为 iPhone、iPad、Mac 和 Apple Vision Pro 打造的。',
          },
          {
            q: '谁开发了 Noema?',
            a: 'Noema 由 NoemaAI LLC 开发;据其[媒体资料页](https://noemaai.com/press),公司由首席执行官 Armin Stamate 创立。据[所有权页面](https://noemaai.com/ownership),应用和网站归该公司所有。',
          },
          {
            q: 'Noema 中的文档聊天是什么?',
            a: '文档聊天让你可以导入包括教科书在内的 PDF 或 EPUB,并针对该特定文档提出有据可查的问题。Noema 会在设备端对文档的文本段落建立索引,这是一种从原理上类似服务器端 RAG、但在本地运行的检索式工作流程。该应用还可以根据导入的文档生成摘要、笔记和记忆卡。',
          },
          {
            q: 'Noema 是否可以完全离线使用?',
            a: '是的,一旦模型和任何文档加载完成,本地聊天和文档聊天都可以离线使用。开发者自己的网站描述了一种可阻止外部 HTTP 和 HTTPS 流量的"离网模式";网络搜索或远程模型提供商等可选功能,是明确、独立的可选开启项,而非默认行为。',
          },
          {
            q: 'Noema 是否收集任何个人数据?',
            a: 'Apple 针对该应用页面的 App Store 隐私标签显示,开发者不从该应用中收集任何数据,且无需账户或登录。本评测依据的是 App Store 隐私标签和开发者自身的声明,而非对源代码的独立审计。',
          },
          {
            q: 'Noema 的 4.4 星评分有多可靠?',
            a: '美国区 App Store 的 4.4 分基于 49 条评价,与拥有数千条评价的应用相比样本很小。可视为早期的积极信号,请在 App Store 查看当前数量。',
          },
          {
            q: 'Noema 与 Private LLM 相比如何?',
            a: 'Noema 免费,支持五类模型并提供设备端文档聊天,美国区 App Store 有 49 条评价。[Private LLM](/zh/power-local-llm/private-llm-review) 为 $4.99 一次性购买,精选 140 多个模型,自 2023 年 6 月起上架。想免费获得多格式灵活性选 Noema;想要更成熟的精选应用选 Private LLM。',
          },
          {
            q: 'Noema 是开源的吗?',
            a: '仅部分开源。NoemaAI 在 [GitHub](https://github.com/noemaai-labs/noema) 以 Apache 2.0 发布 Apple 客户端的社区版源码,并说明其范围是刻意限定的,并非 App Store 应用的完整代码。',
          },
          {
            q: '运行 Noema 需要什么?',
            a: '运行 iOS/iPadOS 18 及以上且至少为 A12 Bionic 的 iPhone 或 iPad、运行 macOS 26 及以上的 Apple Silicon Mac,或运行 visionOS 26 及以上的 Apple Vision Pro,并需要存放模型的空闲空间。',
          },
          {
            q: 'Noema 会把我的聊天发到云服务吗?',
            a: '本地模型在设备上运行。只有你自己连接第三方 AI 服务时内容才会到达它,隐私政策称 Noema 会事先请求许可。网页搜索会把搜索词发送给搜索引擎。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Noema 的可核实优势在于:可加载 GGUF、MLX、ExecuTorch 和 Core ML 模型,还能使用 Apple 的 Foundation Models,而许多竞品只支持一种格式。它还免费提供 PDF 和 EPUB 的设备端文档聊天,无需订阅;近期版本加入了网页搜索、Mac 项目功能和同步。需要注意评价基数小:美国区 49 条评价的 4.4 分是积极的早期信号,但不同于 [Private LLM](/zh/power-local-llm/private-llm-review) 这类成熟应用的记录。想免费获得多格式灵活性和文档聊天可以一试;更看重历史记录则先试 Private LLM 或 PocketPal AI。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[App Store 上的 Noema](' + APP_STORE_URL + ') —— 价格、平台兼容性、隐私标签、评分、版本和体积。',
          '[Noema 官方网站(noemaai.com)](' + SITE_URL + ') —— 产品概览、支持的模型格式、文档聊天与隐私声明。',
          '[Noema 所有权说明页面](https://noemaai.com/ownership) —— 该应用和网站背后的法人实体(NoemaAI LLC)。',
          '[NoemaAI 媒体资料页](https://noemaai.com/press) — 公司与创始人。',
          '[Noema 更新日志](https://noemaai.com/changelog) — 发布日期和版本说明。',
          '[Noema 隐私政策](https://noemaai.com/privacy) — 可选联网功能和授权。',
          '[Noema for Mac](https://noemaai.com/mac) 和[安装要求](https://noemaai.com/docs/installation) — Direct 版与系统要求。',
          '[GitHub 上的 Noema 社区版源码](https://github.com/noemaai-labs/noema) — 许可和范围。',
          '[App Store 上的 Private LLM](https://apps.apple.com/us/app/private-llm-local-ai-chat/id6448106860) 和 [Enclave AI 价格](https://enclaveai.app/pricing) — 比较价格。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private LLM 评测](/zh/power-local-llm/private-llm-review) —— 一款拥有精选模型库和更长发布历史的付费替代方案。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) —— 一款免费、开源、仅支持 GGUF 的替代方案。',
          '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) —— 另一款可供比较的设备端 AI 应用。',
          '[Locally AI 评测](/zh/power-local-llm/locally-ai-review) —— 一款免费、仅支持 Apple MLX 的替代方案。',
          '[本地 LLM 软件完整目录](/zh/directory) —— 涵盖各平台本地 LLM 工具的更广泛目录。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-ar.webp',
    title: 'مراجعة Noema: ذكاء اصطناعي محلي متعدد الصيغ لأجهزة iPhone وiPad وMac',
    seoTitle: 'مراجعة Noema: تطبيق ذكاء اصطناعي محلي لـ iPhone وMac',
    intro:
      'Noema، المُدرج في متجر التطبيقات باسم "Noema: Local AI & Offline LLM" (المطوّر: [NoemaAI LLC](https://noemaai.com/ownership)، ومؤسسها Armin Stamate)، تطبيق مجاني لأجهزة iPhone وiPad وMac (Apple Silicon) وApple Vision Pro يشغّل نماذج لغوية مفتوحة المصدر على الجهاز. يمكن تنزيله مجانًا من [متجر تطبيقات Apple](' +
      APP_STORE_URL +
      ')، دون اشتراك أو مشتريات داخل التطبيق. الإصدار الحالي هو 4.4، وآخر تحديث للتطبيق في 16 نوفمبر 2026. يعرض المتجر الأمريكي تقييم 4.4 من 5 من 49 تقييمًا. وبخلاف كثير من تطبيقات الذكاء الاصطناعي المحلي ذات الصيغة الواحدة، يحمّل Noema نماذج GGUF وMLX وExecuTorch وCore ML ويستخدم أيضًا نماذج Apple Foundation. كما يدعم محادثة المستندات: استيراد ملفات PDF وEPUB وطرح أسئلة على فقرات مفهرسة على الجهاز. وتضيف الإصدارات الأخيرة البحث في الويب مع المصادر، ومشاريع على Mac، والمزامنة بين أجهزة Apple.',
    metaDescription:
      'مراجعة Noema: تطبيق مجاني لأجهزة iPhone/iPad/Mac يدعم 5 صيغ نماذج (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) بالإضافة إلى محادثة مستندات PDF/EPUB على الجهاز. السعر والخصوصية والبدائل.',
    twitterDescription:
      'مراجعة Noema: تطبيق مجاني لأجهزة iPhone وiPad وMac يشغّل نماذج ذكاء اصطناعي محلية بخمس صيغ — GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation — بالإضافة إلى محادثة مستندات على الجهاز لملفات PDF وEPUB.',
    audience:
      'مستخدمو iPhone وiPad وMac الذين يقيّمون تطبيقًا مجانيًا متعدد الصيغ للذكاء الاصطناعي المحلي مع محادثة مستندات مقابل بدائل مثل Private LLM وPocketPal AI وEnclave AI — يغطي الصيغ المدعومة وأسئلة وأجوبة المستندات والخصوصية وتنبيه حجم عينة التقييمات الصغير.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac بمعالج Apple Silicon (M1 أو أحدث)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema تطبيق مجاني لأنظمة iOS وiPadOS وmacOS وvisionOS من [NoemaAI LLC](https://noemaai.com/ownership) يشغّل النماذج المفتوحة على الجهاز بخمس طرق: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.** وهو مجاني على [متجر التطبيقات](' +
      APP_STORE_URL +
      ')، دون اشتراك أو مشتريات، مع محادثة ملفات PDF وEPUB على الجهاز. يعرض المتجر الأمريكي 4.4 من 5 من 49 تقييمًا، وهي عينة صغيرة. ولمن يريد تاريخًا عامًا أطول، قارنه بـ [Private LLM](/ar/power-local-llm/private-llm-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review).',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'ما هو Noema', anchor: 'what-is-noema' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'صيغ النماذج المدعومة', anchor: 'supported-model-formats' },
      { label: 'محادثة المستندات: أسئلة وأجوبة PDF وEPUB', anchor: 'document-chat' },
      { label: 'البحث في الويب ومشاريع Mac والمزامنة', anchor: 'web-search-mac-sync' },
      { label: 'المنصات والمتطلبات', anchor: 'platforms' },
      { label: 'الخصوصية: ما يجمعه Noema وما لا يجمعه', anchor: 'privacy' },
      { label: 'المقايضات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'Noema مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم Noema', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم Noema', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'خلاصة سريعة',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema تطبيق مجاني لـ iPhone وiPad وMac وVision Pro من NoemaAI LLC يشغّل نماذج ذكاء اصطناعي محلية بخمس صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'معظم تطبيقات الذكاء الاصطناعي المحلي للهواتف لا تشغّل سوى نوع واحد من ملفات النماذج. أما Noema فيمكنه تحميل عدة أنواع مختلفة، إضافة إلى نموذج Apple المدمج الخاص بها، حتى لا تكون عالقًا إذا كان النموذج المفضل لديك متاحًا بصيغة واحدة فقط — ويمكنه أيضًا قراءة ملف PDF أو EPUB تزوده به والإجابة عن أسئلة مبنية على ذلك المستند، كل ذلك دون اتصال بالإنترنت.',
          },
        ],
        items: [
          'السعر: مجاني على [متجر تطبيقات Apple](' + APP_STORE_URL + ')؛ لا اشتراك ولا مشتريات داخل التطبيق مذكورة وقت هذه المراجعة.',
          'المنصات: iPhone وiPad وMac (Apple Silicon) وApple Vision Pro — لا يوجد تطبيق رسمي لـ Android أو Windows أو Linux.',
          'المطوّر: [NoemaAI LLC](https://noemaai.com/ownership)، ومؤسسها Armin Stamate ([صفحة الصحافة](https://noemaai.com/press)).',
          'صيغ النماذج: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation على الجهاز — خمس صيغ في تطبيق واحد.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB؛ يفهرس التطبيق المقاطع للحصول على أسئلة وأجوبة مبنية على أساس على الجهاز.',
          'الخصوصية: يصرّح المطور بأن التطبيق لا يجمع أي بيانات؛ لا حاجة إلى حساب لاستخدامه.',
          'التقييم: 4.4 من 5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة لا تزال صغيرة.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026 (آخر تحديث للتطبيق). الإصدارات متكررة، فتحقق من الإصدار الحالي في متجر التطبيقات.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'ما هو Noema',
        content: [
          '**Noema تطبيق Apple أصلي يقوم بتنزيل وتشغيل نماذج لغوية مفتوحة المصدر مباشرة على جهاز iPhone أو iPad أو Mac أو سماعة Vision Pro، دون الحاجة إلى أي مكوّن خادم للمحادثة المحلية.** بمجرد تنزيل النموذج، يمكن للتطبيق توليد إجابة دون اتصال بالإنترنت.',
          'تطوّره [NoemaAI LLC](https://noemaai.com/ownership) التي أسسها Armin Stamate ([صفحة الصحافة](https://noemaai.com/press))، وهي تملك وتشغّل التطبيق وموقع [noemaai.com](' +
          SITE_URL +
          ') وفقًا لصفحة الملكية في الموقع. معرّف التطبيق في المتجر 6751169935. تقارن هذه المراجعة ادعاءات المطوّر (محادثة محلية دون سحابة، لا حساب للاستخدام الشخصي، لا جمع بيانات) بملصق الخصوصية في المتجر وبسياسة الخصوصية.',
          'يُحدَّث التطبيق كثيرًا. صدرت الإصدارات من 4.0 إلى 4.4 بين 21 سبتمبر و16 نوفمبر 2026، وتذكر ملاحظات 4.4 تنزيلات مجزأة قابلة للاستئناف، و"Update All" للنماذج، وLFM 3 على MLX، وإصلاح أعطال. وهذا يشير إلى صيانة نشطة.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**تشغيل Noema يستغرق بضع دقائق ولا يتطلب إنشاء حساب.**',
        ],
        numberedItems: [
          {
            title: 'تنزيل التطبيق',
            whyItMatters: 'احصل على [Noema من متجر تطبيقات Apple](' + APP_STORE_URL + ') مجانًا. لا توجد فئة تجريبية للقلق بشأنها ولا اشتراك يلزم إلغاؤه لاحقًا — التطبيق الكامل مجاني منذ أول تشغيل.',
          },
          {
            title: 'اختيار صيغة ومصدر النموذج',
            whyItMatters: 'تصفح ونزّل نموذج GGUF من Hugging Face مباشرة داخل التطبيق، أو استخدم نموذج MLX أو ExecuTorch أو Core ML، أو استخدم نموذج Apple Foundation المدمج إذا كنت تفضل عدم تنزيل أي شيء على الإطلاق.',
          },
          {
            title: 'استيراد مستند لمحادثة المستندات',
            whyItMatters: 'أضف ملف PDF أو EPUB من تطبيق الملفات أو iCloud Drive. يفهرس Noema مقاطع المستند على الجهاز حتى تتمكن من طرح أسئلة مبنية على محتواه بدلاً من الاعتماد فقط على المعرفة العامة للنموذج.',
          },
          {
            title: 'المحادثة أو التلخيص أو توليد بطاقات المراجعة',
            whyItMatters: 'بمجرد تحميل نموذج، ومستند اختياريًا، استخدم التطبيق بالكامل دون اتصال للمحادثة وتلخيص المستندات وتدوين الملاحظات أو توليد بطاقات المراجعة.',
          },
          {
            title: 'اختياري: تفعيل بحث الويب أو مزود بعيد',
            whyItMatters: 'بشكل افتراضي، يعمل Noema محليًا فقط. يصف موقع المطور نفسه "وضع خارج الشبكة" يحظر حركة HTTP وHTTPS الخارجية؛ بحث الويب أو الاتصال بمزود نموذج بعيد هو خيار صريح ومنفصل، وليس السلوك الافتراضي.',
          },
        ],
        note: 'قد تتغير أحجام التنزيل الدقيقة، وقائمة النماذج المدعومة حاليًا، والحد الأدنى من متطلبات الجهاز بين تحديثات متجر التطبيقات — تأكد من التفاصيل الحالية داخل التطبيق أو على [noemaai.com](' + SITE_URL + ') قبل الالتزام بتنزيل كبير على باقة بيانات محدودة.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: 'صيغ النماذج المدعومة',
        itemHeadings: true,
        content: [
          '**الميزة المميّزة المعلنة لـ Noema هي تحميل النماذج بخمس صيغ مختلفة بدلاً من صيغة واحدة.** تلتزم معظم تطبيقات الذكاء الاصطناعي المحلي للهواتف ببيئة تشغيل واحدة — وllama.cpp وGGUF هما الخيار الأكثر شيوعًا في هذه المجموعة من المراجعات. يدعم Noema بدلاً من ذلك GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation الخاصة بها جنبًا إلى جنب، وفقًا لوصف التطبيق نفسه على متجر التطبيقات وموقع [noemaai.com](' + SITE_URL + ').',
        ],
        columns: ['الصيغة', 'ما هي', 'لماذا تهم هنا'],
        rows: [
          {
            'الصيغة': 'GGUF',
            'ما هي': 'صيغة النموذج المكمّم التي يستخدمها llama.cpp، ويستخدمها معظم تطبيقات الذكاء الاصطناعي المحلي مفتوحة المصدر وغالبية النماذج المكمّمة من قِبل المجتمع على Hugging Face.',
            'لماذا تهم هنا': 'يمنح الوصول إلى أكبر مجموعة من ملفات نماذج المجتمع الجاهزة للاستخدام دون انتظار تحويل خاص بالصيغة.',
          },
          {
            'الصيغة': 'MLX',
            'ما هي': 'إطار عمل Apple الخاص بمصفوفات التعلم الآلي، مصمم لاستخدام الذاكرة الموحدة وتسريع GPU من نوع Metal الخاصين بـ Apple Silicon مباشرة.',
            'لماذا تهم هنا': 'يمكن أن يعمل بسرعة أكبر بشكل ملحوظ على Apple Silicon مقارنة بصيغة عامة تعتمد على المعالج، على حساب العمل جيدًا فقط على أجهزة Apple.',
          },
          {
            'الصيغة': 'ExecuTorch',
            'ما هي': 'بيئة تشغيل الاستدلال على الجهاز الخاصة بـ PyTorch، مصممة لتصدير نماذج PyTorch وتشغيلها بكفاءة على أجهزة الهواتف والحوسبة الطرفية.',
            'لماذا تهم هنا': 'يوسّع مجموعة النماذج التي يمكن لـ Noema تحميلها إلى ما وراء نظام GGUF/MLX، لتشمل نماذج مُصدَّرة مباشرة من PyTorch.',
          },
          {
            'الصيغة': 'Core ML',
            'ما هي': 'صيغة التعلم الآلي الأصلية من Apple، مُحسَّنة للعمل عبر المعالج والـ GPU ومحرك Neural Engine في أجهزة Apple.',
            'لماذا تهم هنا': 'يتيح للتطبيق تحميل نماذج محسّنة خصيصًا لمحرك Neural Engine من Apple بدلاً من الصيغ العامة فقط.',
          },
          {
            'الصيغة': 'Apple Foundation Models',
            'ما هي': 'نموذج Apple اللغوي المدمج على الجهاز، متاح للتطبيقات ابتداءً من iOS 26 على أجهزة Apple Intelligence.',
            'لماذا تهم هنا': 'يتيح تجربة محادثة المستندات أو المحادثة العامة فورًا دون أي تنزيل للنموذج، باستخدام النموذج الموجود بالفعل على الجهاز.',
          },
        ],
        note: 'قد يتغير دعم الصيغ والقائمة الدقيقة للنماذج بين تحديثات متجر التطبيقات. تأكد من توافق الصيغة الحالية ومتطلبات الأجهزة لنموذج معين داخل التطبيق قبل الاعتماد عليه.',
      },
      documentChat: {
        id: 'document-chat',
        title: 'محادثة المستندات: أسئلة وأجوبة PDF وEPUB',
        content: [
          '**يستورد Noema ملفات PDF وEPUB، بما فيها الكتب الدراسية، ويفهرس فقراتها على الجهاز ليجيب النموذج المحمّل عن أسئلة حول ذلك المستند.** يقول المطوّر إن الإجابات تعرض الفقرات المصدرية. إنه توليد معزز بالاسترجاع (RAG) على الجهاز دون قاعدة بيانات متجهات سحابية.',
          'ينشئ التطبيق أيضًا ملخصات وملاحظات وبطاقات مراجعة من موادك، ويذكر المطوّر كذلك Markdown والنصوص والتسجيلات. وتعالج نماذج الرؤية الصور.',
          'لم تختبر هذه المراجعة بشكل مستقل دقة استرجاع فهرسة المستندات في Noema مقابل أدوات RAG مخصصة لسطح المكتب — الوصف أعلاه يعكس الميزات التي يصرّح بها المطور نفسه، وليس اختبار دقة مستقل.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: 'البحث في الويب ومشاريع Mac والمزامنة',
        content: [
          '**أصبح Noema يقدم أكثر من المحادثة المحلية.** بحسب المطوّر هذه ميزات الإصدارات الحالية؛ ولم تختبرها PromptQuorum.',
        ],
        items: [
          '**البحث في الويب وDeep Research.** يقدم Noema Search إجابات بمصادر يمكن التحقق منها. تغادر استعلامات البحث جهازك وتُمرَّر إلى محركات البحث.',
          '**المشاريع والوكيل على Mac.** مجلد وتعليمات ومصادر في مشروع واحد؛ يقترح الوكيل تعديلات وأوامر توافق عليها أنت.',
          '**Constellation.** تتزامن المحادثات والمشاريع عبر iCloud الخاص بك، ويمكن لـ iPhone أو iPad أو Vision Pro استخدام نماذج جهاز Mac المستيقظ.',
          '**نسخة Direct لـ Mac.** تنزيل موقّع وموثّق من [NoemaAI](https://noemaai.com/mac) يضيف أوامر الطرفية ومراجعة Git وخوادم MCP المحلية. كانت بالإصدار 4.3 حين كانت نسخة المتجر 4.4.',
          '**نماذج خاصة.** تنشر NoemaAI نموذجي Noema 1.5 4B و2B بأوزان مفتوحة (مدرّبين لاحقًا على Qwen3.5)؛ ويقول المطوّر إن الأوزان المفتوحة ليست مصدرًا مفتوحًا.',
          '**Teams.** تعرض NoemaAI أيضًا Noema Teams للمؤسسات؛ ولا يذكر الموقع سعرًا.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: 'المنصات والمتطلبات',
        itemHeadings: true,
        columns: ['المنصة', 'ما يمكن توقعه', 'ملاحظة مهمة'],
        rows: [
          {
            'المنصة': 'iPhone / iPad',
            'ما يمكن توقعه': 'يتطلب iOS أو iPadOS 18 أو أحدث؛ وأقدم شريحة مدعومة بحسب المطوّر هي A12 Bionic.',
            'ملاحظة مهمة': 'تحتاج النماذج الأكبر والمستندات المستوردة الأكبر إلى مساحة تخزين وذاكرة RAM متاحة أكبر؛ النماذج المكمّمة الأصغر هي نقطة البداية الأكثر أمانًا على الأجهزة الأقدم.',
          },
          {
            'المنصة': 'Mac',
            'ما يمكن توقعه': 'جهاز Mac بمعالج Apple Silicon (M1 أو أحدث) ونظام macOS 26 أو أحدث.',
            'ملاحظة مهمة': 'تسمح الذاكرة الموحدة في Apple Silicon عمومًا بنماذج أكبر مقارنة بجهاز iPhone أو iPad مماثل.',
          },
          {
            'المنصة': 'Apple Vision Pro',
            'ما يمكن توقعه': 'مُدرج في المتجر؛ يتطلب visionOS 26 أو أحدث.',
            'ملاحظة مهمة': 'لم تختبر هذه المراجعة تجربة Vision Pro بشكل مستقل؛ تعامل معها كتوافق مُدرَج على متجر التطبيقات وليس كميزة تم التحقق منها عمليًا.',
          },
          {
            'المنصة': 'Android وWindows وLinux',
            'ما يمكن توقعه': 'لا يوجد تطبيق رسمي على Google Play أو Microsoft Store أو أي مستودع حزم Linux، وفقًا لموقع المطور نفسه.',
            'ملاحظة مهمة': 'ينبغي على القراء على هذه المنصات النظر بدلاً من ذلك إلى [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) (Android/iOS) أو خيار آخر متعدد المنصات.',
          },
        ],
        note: 'حجم التطبيق نحو 489 MB في المتجر، وواجهته بالإنجليزية وعشر لغات أخرى (العربية والفرنسية والألمانية والهندية واليابانية والكورية والرومانية والصينية المبسطة والإسبانية والتركية). وتصنيفه العمري 13+.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية: ما يجمعه Noema وما لا يجمعه',
        content: [
          '**يشير ملصق الخصوصية على متجر تطبيقات Noema إلى أن المطور لا يجمع أي بيانات من التطبيق**، ولا يتطلب التطبيق حسابًا أو تسجيل دخول أو اشتراكًا لاستخدامه.',
          'يصف موقع المطوّر وضع "Off-grid Mode" الذي يحجب حركة HTTP وHTTPS الخارجية عبر Noema، ويقول إن المحادثة المحلية لا تحتاج إلى السحابة. ميزات الشبكة اختيارية. وتنص سياسة الخصوصية (المحدّثة في 2 نوفمبر 2026) على أن Noema يطلب الإذن قبل إرسال محتواك لأول مرة إلى خدمة ذكاء اصطناعي تابعة لطرف ثالث أو بحث ويب أو خادم تفريغ صوتي بعيد.',
        ],
        items: [
          '**لا حاجة إلى حساب.** نزّل التطبيق واستخدمه دون إنشاء ملف شخصي أو تسجيل الدخول.',
          '**لا جمع للبيانات، وفقًا لملصق متجر التطبيقات.** يُظهر ملصق التغذية الخاص بالخصوصية من Apple لهذه الصفحة عدم جمع أي بيانات من التطبيق.',
          '**Off-grid Mode.** بحسب المطوّر، يحجب حركة HTTP وHTTPS الخارجية عبر Noema لمن يريد البقاء دون اتصال.',
          '**ميزات الشبكة الاختيارية اختيارية التفعيل.** تُوصف ميزتا بحث الويب والاتصال بمزودين بعيدين بأنهما ميزتان يجب على المستخدم تفعيلهما صراحة، وليستا الحالة الافتراضية.',
          '**واجهة محلية وConstellation.** يصف المطوّر واجهة برمجية محلية تتيح لتطبيقات أخرى استخدام نماذج Noema على Mac، وConstellation لاستخدام نماذج Mac من iPhone أو iPad أو Vision Pro. لم تدقق PromptQuorum أيًّا منهما.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا مقابل القيود',
        columns: ['الميزة', 'ماذا تعني في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'مجاني، دون اشتراك',
            'ماذا تعني في الاستخدام الفعلي': 'كل ميزة، بما فيها محادثة المستندات، متاحة مجانًا منذ أول تشغيل.',
            'القيد / التحفظ': 'التطبيق المجاني من شركة حديثة سجله أقصر من تطبيق مدفوع من فريق أكثر رسوخًا.',
          },
          {
            'الميزة': 'خمس صيغ نماذج مدعومة',
            'ماذا تعني في الاستخدام الفعلي': 'تغطي GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation جزءًا أوسع من نظام النماذج مقارنة بمنافس محصور بصيغة واحدة.',
            'القيد / التحفظ': 'تعدد الصيغ قد يعني حالات استثنائية أكثر؛ تذكر ملاحظات الإصدارات الأخيرة إصلاحات للأعطال والتنزيلات والنماذج.',
          },
          {
            'الميزة': 'محادثة مستندات على الجهاز',
            'ماذا تعني في الاستخدام الفعلي': 'أسئلة وملخصات وبطاقات؛ ومع نموذج محلي يبقى المستند على جهازك.',
            'القيد / التحفظ': 'لم تختبر PromptQuorum بشكل مستقل دقة الاسترجاع في المستندات الطويلة أو المعقدة مقابل أدوات RAG مخصصة لسطح المكتب.',
          },
          {
            'الميزة': 'لا حساب، لا جمع للبيانات',
            'ماذا تعني في الاستخدام الفعلي': 'استخدم التطبيق فورًا دون التسجيل في أي شيء؛ يُظهر ملصق الخصوصية على متجر التطبيقات عدم جمع أي بيانات.',
            'القيد / التحفظ': 'لم تدقق هذه المراجعة الشيفرة المصدرية للتطبيق بشكل مستقل؛ فهي تعتمد على ملصق الخصوصية في متجر التطبيقات وادعاءات المطور نفسه.',
          },
          {
            'الميزة': 'وتيرة تحديث نشطة جدًا',
            'ماذا تعني في الاستخدام الفعلي': 'تشير الإصدارات المتكررة إلى تطبيق يُصان بنشاط بدلاً من كونه مهجورًا.',
            'القيد / التحفظ': 'يعني تكرار الإصدارات العالي أيضًا أن أرقام الإصدارات المحددة وتفاصيل الميزات وحالات الأخطاء في هذه المراجعة قد تصبح قديمة أسرع من تطبيق يتطور بوتيرة أبطأ — تحقق من السلوك الحالي داخل التطبيق.',
          },
          {
            'الميزة': 'تقييم 4.4 من 5',
            'ماذا تعني في الاستخدام الفعلي': 'متوسط التقييم مرتفع.',
            'القيد / التحفظ': 'يستند المتوسط إلى 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر', 'مرونة النماذج', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': 'Noema',
            'المنصات': 'iPhone/iPad/Mac/Vision Pro (Apple فقط)',
            'السعر': 'مجاني',
            'مرونة النماذج': 'خمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation',
            'الفرق الأساسي': 'تحميل متعدد الصيغ مع محادثة مستندات على الجهاز؛ عينة تقييمات لا تزال صغيرة',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone/iPad/Mac (Apple فقط)',
            'السعر': '$4.99 شراء لمرة واحدة',
            'مرونة النماذج': 'أكثر من 140 نموذجًا منتقًى؛ تكميم OmniQuant/GPTQ',
            'الفرق الأساسي': 'مدفوع ومغلق المصدر بمكتبة منتقاة؛ على المتجر منذ يونيو 2023',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر': 'مجاني، مفتوح المصدر',
            'مرونة النماذج': 'أي ملف GGUF يحصل عليه المستخدم من Hugging Face أو مصدر آخر',
            'الفرق الأساسي': 'مجاني ومفتوح المصدر؛ GGUF فقط، ولا تُذكر محادثة المستندات',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone/iPad/Mac (iOS 27 أو أحدث)',
            'السعر': 'الاستخدام المحلي مجاني؛ Pro بسعر $9.99 شهريًا',
            'مرونة النماذج': 'نماذج مفتوحة للتنزيل؛ نماذج سحابية مع Pro',
            'الفرق الأساسي': 'محادثة صوتية ومحادثة مستندات؛ وصول سحابي مدفوع اختياري',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'المنصات': 'iPhone/iPad/Mac',
            'السعر': 'مجاني',
            'مرونة النماذج': 'مبني حصريًا على Apple MLX؛ وصول إلى نموذج Apple Foundation المدمج على الجهاز',
            'الفرق الأساسي': 'بديل مجاني يعتمد على MLX فقط، مقابل دعم Noema لخمس صيغ',
          },
        ],
        note: 'سعر Private LLM: متجر Apple الأمريكي، 13 ديسمبر 2026. سعر Enclave Pro بالدولار من enclaveai.app. تتغير ميزات تطبيقات الجهات الخارجية كثيرًا.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم Noema',
        items: [
          '**مستخدمو Apple الذين يريدون مرونة في الصيغ.** القراء الذين لديهم بالفعل ملفات نماذج بصيغ مختلفة — أو الذين يريدون تجربة نماذج GGUF وMLX وExecuTorch وCore ML دون تبديل التطبيق — يحصلون على الأربعة جميعًا بالإضافة إلى نموذج Apple Foundation المدمج في مكان واحد.',
          '**القراء الذين يريدون أسئلة وأجوبة مستندات على الجهاز.** استيراد ملف PDF أو EPUB وطرح أسئلة مبنية على أساس محليًا هو ميزة مستقلة لا يقدمها كل تطبيق ذكاء اصطناعي محلي للهواتف.',
          '**المستخدمون المهتمون بالميزانية.** التطبيق مجاني ودون اشتراك، وهو أمر مهم للقراء الذين يريدون تجربة الذكاء الاصطناعي المحلي دون التزام مالي مسبق.',
          '**المبكرون الذين يقبلون تاريخ تقييمات حديثًا.** من يدرك أن متوسط 4.4 يستند إلى 49 تقييمًا ويفضّل تطبيقًا يُحدَّث كثيرًا على تطبيق أقدم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم Noema',
        items: [
          '**مستخدمو Android أو Windows أو Linux.** لا يوجد تطبيق رسمي لـ Noema على هذه المنصات. اختر [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) (iPhone وiPad وAndroid) أو خيارًا آخر متعدد المنصات.',
          '**من يريد تاريخ تقييمات طويلًا.** مع 49 تقييمًا على المتجر الأمريكي، انظر أيضًا إلى [Private LLM](/ar/power-local-llm/private-llm-review) المتاح على المتجر منذ يونيو 2023.',
          '**القراء الذين يريدون أكبر مكتبة نماذج منتقاة ممكنة.** مرونة الصيغ في Noema واسعة، لكنه لا يقدّم مكتبة منتقاة من أكثر من 140 نموذجًا كما يفعل [Private LLM](/ar/power-local-llm/private-llm-review).',
          '**من يشترط تطبيقًا مفتوح المصدر بالكامل.** تنشر NoemaAI نسخة مجتمعية محدودة من المصدر بترخيص Apache 2.0، وليس كامل شفرة تطبيق المتجر. أما [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) فبترخيص MIT.',
          '**القراء الذين يحتاجون إلى معايير قياس مستقلة من طرف ثالث لدقة استرجاع المستندات.** تعتمد هذه المراجعة على وصف المطور نفسه لميزة محادثة المستندات، وليس على معيار قياس دقة مستقل مقابل أدوات RAG مخصصة.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم تكلفة Noema؟',
            a: 'Noema [مجاني على متجر تطبيقات Apple](' + APP_STORE_URL + ')، دون اشتراك أو مشتريات داخل التطبيق مذكورة (بحسب صفحة المتجر في 13 ديسمبر 2026). وتتيح صفحة التنزيل لدى المطوّر أيضًا نسخة Direct لـ Mac دون ذكر سعر. تأكد من السعر الحالي قبل التنزيل.',
          },
          {
            q: 'ما صيغ النماذج التي يدعمها Noema؟',
            a: 'يحمّل Noema النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation الخاصة بها على الجهاز، وفقًا لوصف التطبيق نفسه على متجر التطبيقات وموقع [noemaai.com](' + SITE_URL + '). هذا الدعم متعدد الصيغ أوسع من معظم التطبيقات المنافسة المحصورة بصيغة واحدة، والتي عادة ما تقتصر فقط على GGUF أو فقط على MLX.',
          },
          {
            q: 'هل Noema متاح على Android أو Windows؟',
            a: 'لا يوجد إصدار رسمي على Google Play أو Microsoft Store أو أي مستودع حزم Linux. تم بناء Noema خصيصًا لأجهزة iPhone وiPad وMac وApple Vision Pro.',
          },
          {
            q: 'من يطوّر Noema؟',
            a: 'تطوّر Noema شركة NoemaAI LLC التي أسسها رئيسها التنفيذي Armin Stamate بحسب [صفحة الصحافة](https://noemaai.com/press)، وهي تملك التطبيق والموقع بحسب [صفحة الملكية](https://noemaai.com/ownership).',
          },
          {
            q: 'ما محادثة المستندات في Noema؟',
            a: 'تتيح لك محادثة المستندات استيراد ملف PDF أو EPUB، بما في ذلك الكتب الدراسية، وطرح أسئلة مبنية على أساس على ذلك المستند تحديدًا. يفهرس Noema مقاطع المستند على الجهاز، وهو مسار عمل شبيه بالاسترجاع يشبه من حيث الجوهر RAG من جانب الخادم لكنه يعمل محليًا. يمكن للتطبيق أيضًا توليد ملخصات وملاحظات وبطاقات مراجعة من مستند مستورد.',
          },
          {
            q: 'هل يعمل Noema دون اتصال بالكامل؟',
            a: 'نعم، للمحادثة المحلية ومحادثة المستندات بمجرد تحميل نموذج وأي مستند. يصف موقع المطور نفسه "وضع خارج الشبكة" يحظر حركة HTTP وHTTPS الخارجية؛ الميزات الاختيارية مثل بحث الويب أو مزود نموذج بعيد هي خيارات صريحة ومنفصلة، وليست السلوك الافتراضي.',
          },
          {
            q: 'هل يجمع Noema أي بيانات شخصية؟',
            a: 'يشير ملصق التغذية الخاص بالخصوصية من Apple على متجر التطبيقات لهذه الصفحة إلى أن المطور لا يجمع أي بيانات من التطبيق، ولا يُطلب حساب أو تسجيل دخول. تعتمد هذه المراجعة على ملصق الخصوصية في متجر التطبيقات وادعاءات المطور نفسه، وليس على تدقيق مستقل للشيفرة المصدرية.',
          },
          {
            q: 'ما مدى موثوقية تقييم Noema البالغ 4.4 نجوم؟',
            a: 'يستند متوسط 4.4 من 5 على المتجر الأمريكي إلى 49 تقييمًا، وهي عينة صغيرة مقارنة بتطبيقات لديها آلاف التقييمات. اعتبره إشارة إيجابية مبكرة وتحقق من العدد الحالي في المتجر.',
          },
          {
            q: 'كيف يقارَن Noema بـ Private LLM؟',
            a: 'Noema مجاني، ويحمّل خمسة أنواع من النماذج ويوفر محادثة المستندات على الجهاز، وله 49 تقييمًا على المتجر الأمريكي. أما [Private LLM](/ar/power-local-llm/private-llm-review) فثمنه $4.99 لمرة واحدة، ويضم أكثر من 140 نموذجًا منتقى، ومتاح على المتجر منذ يونيو 2023. اختر Noema لمرونة الصيغ دون تكلفة، وPrivate LLM لتطبيق أكثر رسوخًا.',
          },
          {
            q: 'هل Noema مفتوح المصدر؟',
            a: 'جزئيًا فقط. تنشر NoemaAI نسخة مجتمعية من مصدر عميل Apple على [GitHub](https://github.com/noemaai-labs/noema) بترخيص Apache 2.0، وتقول إنها محدودة عمدًا وليست كامل شفرة تطبيق المتجر.',
          },
          {
            q: 'ما الذي أحتاجه لتشغيل Noema؟',
            a: 'هاتف iPhone أو جهاز iPad بنظام iOS أو iPadOS 18 أو أحدث وشريحة A12 Bionic على الأقل، أو Mac بمعالج Apple Silicon ونظام macOS 26 أو أحدث، أو Apple Vision Pro بنظام visionOS 26 أو أحدث، مع مساحة خالية للنماذج.',
          },
          {
            q: 'هل يرسل Noema محادثاتي إلى خدمة سحابية؟',
            a: 'تعمل النماذج المحلية على جهازك. ولا يصل محتواك إلى خدمة ذكاء اصطناعي تابعة لطرف ثالث إلا إذا ربطتها أنت، وتنص سياسة الخصوصية على طلب الإذن أولًا. أما البحث في الويب فيرسل استعلامات إلى محركات البحث.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'يتميز Noema بسبب يمكن التحقق منه: يحمّل نماذج GGUF وMLX وExecuTorch وCore ML ويستخدم أيضًا نماذج Apple Foundation، بينما يكتفي كثير من المنافسين بصيغة واحدة. ويضيف محادثة ملفات PDF وEPUB على الجهاز مجانًا ودون اشتراك، وتضيف الإصدارات الأخيرة البحث في الويب ومشاريع Mac والمزامنة. التحفظ هو قلة التقييمات: 4.4 نجوم من 49 تقييمًا أمريكيًا إشارة مبكرة إيجابية، لكنها ليست سجل تطبيق راسخ مثل [Private LLM](/ar/power-local-llm/private-llm-review). جرّبه إن أردت مرونة الصيغ ومحادثة المستندات دون تكلفة؛ وإن كان التاريخ أهم لديك فابدأ بـ Private LLM أو PocketPal AI.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Noema على متجر التطبيقات](' + APP_STORE_URL + ') — السعر وتوافق المنصات وملصق الخصوصية والتقييم والإصدار والحجم.',
          '[موقع Noema الرسمي (noemaai.com)](' + SITE_URL + ') — نظرة عامة على المنتج، وصيغ النماذج المدعومة، ومحادثة المستندات، وادعاءات الخصوصية.',
          '[صفحة ملكية Noema](https://noemaai.com/ownership) — الكيان القانوني (NoemaAI LLC) وراء التطبيق والموقع.',
          '[صفحة الصحافة لـ NoemaAI](https://noemaai.com/press) — الشركة والمؤسس.',
          '[سجل تغييرات Noema](https://noemaai.com/changelog) — تواريخ الإصدارات وملاحظاتها.',
          '[سياسة خصوصية Noema](https://noemaai.com/privacy) — ميزات الشبكة الاختيارية والأذونات.',
          '[Noema لـ Mac](https://noemaai.com/mac) و[متطلبات التثبيت](https://noemaai.com/docs/installation) — نسخة Direct ومتطلبات النظام.',
          '[المصدر المجتمعي لـ Noema على GitHub](https://github.com/noemaai-labs/noema) — الترخيص والنطاق.',
          '[Private LLM على متجر التطبيقات](https://apps.apple.com/us/app/private-llm-local-ai-chat/id6448106860) و[أسعار Enclave AI](https://enclaveai.app/pricing) — أسعار المقارنة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — بديل مدفوع بمكتبة منتقاة وسجل إصدارات أطول.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — بديل مجاني ومفتوح المصدر يقتصر على GGUF فقط.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — تطبيق آخر للذكاء الاصطناعي على الجهاز للمقارنة.',
          '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — بديل مجاني يقتصر على Apple MLX فقط.',
          '[دليل برمجيات LLM المحلية الكامل](/ar/directory) — دليل أوسع لأدوات LLM المحلية عبر جميع المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/noema-review-hero-ko.webp',
    title: 'Noema 리뷰: iPhone·iPad·Mac용 멀티 포맷 로컬 AI',
    seoTitle: 'Noema 리뷰: iPhone·Mac용 로컬 AI 앱',
    intro:
      'Noema는 App Store에 "Noema: Local AI & Offline LLM"으로 등록된 앱입니다(개발사: [NoemaAI LLC](https://noemaai.com/ownership), 창업자 Armin Stamate). iPhone, iPad, Mac(Apple Silicon), Apple Vision Pro용 무료 앱으로, 오픈소스 언어 모델을 기기에서 실행합니다. [Apple App Store](' +
      APP_STORE_URL +
      ')에서 무료로 내려받을 수 있으며 구독과 인앱 구매가 없습니다. 현재 버전은 4.4이며, 앱의 마지막 업데이트는 2026년 11월 16일입니다. 미국 App Store에는 평가 49개, 5점 만점에 4.4점으로 표시됩니다. 한 가지 형식만 지원하는 많은 로컬 AI 앱과 달리 Noema는 GGUF, MLX, ExecuTorch, Core ML 모델을 불러오고 Apple Foundation Models도 사용합니다. PDF와 EPUB를 가져와 기기에서 색인한 문단에 질문하는 문서 채팅도 지원합니다. 최근 버전에는 출처가 있는 웹 검색, Mac 프로젝트 작업, Apple 기기 간 동기화가 추가되었습니다.',
    metaDescription:
      'Noema 리뷰: iPhone/iPad/Mac용 무료 앱으로 5가지 모델 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)과 온디바이스 PDF/EPUB 문서 채팅을 지원합니다. 가격, 개인정보 보호, 대안 앱을 다룹니다.',
    twitterDescription:
      'Noema 리뷰: iPhone, iPad, Mac용 무료 앱으로 GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models라는 다섯 가지 형식으로 로컬 AI 모델을 실행하며, PDF와 EPUB를 위한 온디바이스 문서 채팅도 제공합니다.',
    audience:
      'Private LLM, PocketPal AI, Enclave AI 등의 대안과 비교하며 문서 채팅 기능을 갖춘 무료 멀티 포맷 로컬 AI 앱을 검토하는 iPhone·iPad·Mac 사용자 대상. 지원 형식, 문서 질의응답, 개인정보 보호, 그리고 평가 표본 크기가 작다는 점에 대한 유의사항을 다룹니다.',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Noema review',
    targetKeywords: [
      'noema review',
      'noema app iphone',
      'noema local ai',
      'noema ios app',
      'noema vs private llm',
      'on-device ai document chat',
      'gguf mlx executorch core ml app',
      'best free local llm app for iphone',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Apple Silicon Mac(M1 이상)', 'Apple Vision Pro'],
    leadAnswerBlock:
      '**Noema는 [NoemaAI LLC](https://noemaai.com/ownership)의 무료 iOS, iPadOS, macOS, visionOS 앱으로, GGUF, MLX, ExecuTorch, Core ML, Apple 자체 Foundation Models의 다섯 가지 방식으로 모델을 기기에서 실행합니다.** [Apple App Store](' +
      APP_STORE_URL +
      ')에서 무료이고 구독이나 인앱 구매가 없으며, PDF와 EPUB 문서 채팅도 기기에서 가능합니다. 미국 App Store에는 평가 49개, 4.4점으로 표본이 작습니다. 더 긴 공개 이력을 원하면 [Private LLM](/ko/power-local-llm/private-llm-review)이나 [Enclave AI](/ko/power-local-llm/enclave-ai-review)도 비교해 보십시오.',
    quickAnswerTop: {
      en: {
        question: 'Is Noema a good free local AI app for iPhone and Mac?',
        answer:
          'Yes, if you want a free, actively maintained app that loads models in multiple formats (GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models) and adds on-device document chat for PDFs and EPUBs. Its 4.4-star rating rests on 49 US App Store ratings, so treat it as an early signal; apps like Private LLM and Enclave AI have longer public histories.',
        bullets: [
          'Free on the Apple App Store, no subscription and no in-app purchases listed.',
          'iPhone and iPad (iOS/iPadOS 18 or later), Apple Silicon Mac (macOS 26 or later), and Apple Vision Pro (visionOS 26 or later).',
          'Loads models in five formats: GGUF, MLX, ExecuTorch, Core ML, and Apple Foundation Models.',
          'Document chat: import PDFs and EPUBs for on-device, indexed, grounded Q&A.',
          'Version 4.4, released November 16, 2026; check the App Store for the current version.',
          '4.4/5 from 49 ratings on the US App Store, a small sample.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Ist Noema eine gute kostenlose lokale KI-App für iPhone und Mac?',
        answer:
          'Ja, wenn Sie eine kostenlose, aktiv gepflegte App wollen, die Modelle in mehreren Formaten lädt (GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models) und Dokument-Chat auf dem Gerät für PDFs und EPUBs bietet. Die 4,4 Sterne beruhen auf 49 Bewertungen im US-App-Store, also ein frühes Signal; Apps wie Private LLM und Enclave AI haben eine längere öffentliche Historie.',
        bullets: [
          'Kostenlos im Apple App Store, kein Abonnement und keine In-App-Käufe gelistet.',
          'iPhone und iPad (ab iOS/iPadOS 18), Mac mit Apple Silicon (ab macOS 26) und Apple Vision Pro (ab visionOS 26).',
          'Lädt Modelle in fünf Formaten: GGUF, MLX, ExecuTorch, Core ML und Apple Foundation Models.',
          'Dokument-Chat: PDFs und EPUBs importieren für indexierte, fundierte Fragen und Antworten auf dem Gerät.',
          'Version 4.4 vom 16. November 2026; aktuelle Version im App Store prüfen.',
          '4,4/5 aus 49 Bewertungen im US-App-Store, eine kleine Stichprobe.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'Noema est-elle une bonne application d\'IA locale gratuite pour iPhone et Mac ?',
        answer:
          'Oui, si vous voulez une application gratuite et activement maintenue qui charge des modèles dans plusieurs formats (GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models) avec chat de documents PDF et EPUB sur l\'appareil. La note de 4,4 repose sur 49 avis de l\'App Store américain : un signal précoce ; Private LLM et Enclave AI ont un historique public plus long.',
        bullets: [
          'Gratuite sur l\'App Store d\'Apple, sans abonnement ni achat intégré répertorié.',
          'iPhone et iPad (iOS/iPadOS 18 ou plus), Mac Apple Silicon (macOS 26 ou plus) et Apple Vision Pro (visionOS 26 ou plus).',
          'Charge les modèles dans cinq formats : GGUF, MLX, ExecuTorch, Core ML et Apple Foundation Models.',
          'Chat de documents : importez des PDF et EPUB pour des questions-réponses indexées et fondées, sur l\'appareil.',
          'Version 4.4 du 16 novembre 2026 ; vérifiez la version actuelle sur l\'App Store.',
          '4,4/5 pour 49 avis sur l\'App Store américain, un échantillon restreint.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Es Noema una buena app de IA local gratuita para iPhone y Mac?',
        answer:
          'Sí, si buscas una app gratuita y mantenida activamente que carga modelos en varios formatos (GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models) con chat de documentos PDF y EPUB en el dispositivo. La nota de 4.4 se basa en 49 valoraciones de la App Store de EE. UU., una señal temprana; Private LLM y Enclave AI tienen un historial público más largo.',
        bullets: [
          'Gratis en la App Store de Apple, sin suscripción ni compras dentro de la app.',
          'iPhone y iPad (iOS/iPadOS 18 o posterior), Mac con Apple Silicon (macOS 26 o posterior) y Apple Vision Pro (visionOS 26 o posterior).',
          'Carga modelos en cinco formatos: GGUF, MLX, ExecuTorch, Core ML y Apple Foundation Models.',
          'Chat de documentos: importa PDF y EPUB para preguntas y respuestas indexadas y fundamentadas en el dispositivo.',
          'Versión 4.4, del 16 de noviembre de 2026; comprueba la versión actual en la App Store.',
          '4.4/5 con 49 valoraciones en la App Store de EE. UU., una muestra pequeña.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O Noema é um bom aplicativo gratuito de IA local para iPhone e Mac?',
        answer:
          'Sim, se você quer um app gratuito e mantido ativamente que carrega modelos em vários formatos (GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models) com chat de documentos PDF e EPUB no dispositivo. A nota 4,4 se baseia em 49 avaliações da App Store dos EUA, um sinal inicial; Private LLM e Enclave AI têm histórico público mais longo.',
        bullets: [
          'Gratuito na App Store da Apple, sem assinatura e sem compras no aplicativo listadas.',
          'iPhone e iPad (iOS/iPadOS 18 ou posterior), Mac com Apple Silicon (macOS 26 ou posterior) e Apple Vision Pro (visionOS 26 ou posterior).',
          'Carrega modelos em cinco formatos: GGUF, MLX, ExecuTorch, Core ML e Apple Foundation Models.',
          'Chat de documentos: importe PDFs e EPUBs para perguntas e respostas indexadas e fundamentadas no dispositivo.',
          'Versão 4.4, de 16 de novembro de 2026; confira a versão atual na App Store.',
          '4,4/5 com 49 avaliações na App Store dos EUA, uma amostra pequena.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'Noemaは iPhone と Mac 向けの優れた無料ローカルAIアプリですか?',
        answer:
          '複数の形式(GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models)を読み込めて、端末上でPDFやEPUBの文書チャットができる、無料で活発に保守されるアプリを探すならおすすめです。4.4の評価は米国App Storeの49件に基づく初期のシグナルで、Private LLMやEnclave AIのほうが公開実績は長いです。',
        bullets: [
          'Apple App Storeで無料。サブスクリプションやアプリ内課金は掲載されていません。',
          'iPhoneとiPad(iOS/iPadOS 18以降)、Apple Silicon Mac(macOS 26以降)、Apple Vision Pro(visionOS 26以降)。',
          '5つの形式でモデルを読み込み: GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models。',
          '文書チャット: PDFやEPUBをインポートし、オンデバイスでインデックス化された根拠のある質問応答が可能。',
          'バージョン4.4、2026年11月16日公開。現行版はApp Storeで確認してください。',
          '米国App Storeで49件、5点中4.4。小さなサンプルです。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: 'Noema 是适合 iPhone 和 Mac 的优质免费本地 AI 应用吗?',
        answer:
          '如果你想要一款免费、持续维护、可加载多种格式模型(GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models)并支持 PDF、EPUB 设备端文档聊天的应用,答案是肯定的。4.4 分来自美国区 App Store 的 49 条评价,属早期信号;Private LLM 和 Enclave AI 的公开历史更长。',
        bullets: [
          '在 Apple App Store 免费提供,未列出订阅或应用内购买。',
          'iPhone 和 iPad(iOS/iPadOS 18 及以上)、Apple Silicon Mac(macOS 26 及以上)和 Apple Vision Pro(visionOS 26 及以上)。',
          '支持五种模型格式加载: GGUF、MLX、ExecuTorch、Core ML 和 Apple Foundation Models。',
          '文档聊天: 导入 PDF 和 EPUB,进行设备端索引、有据可查的问答。',
          '版本 4.4,发布于 2026 年 11 月 16 日;请在 App Store 查看当前版本。',
          '美国区 App Store 49 条评价,4.4/5,样本较小。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل Noema تطبيق ذكاء اصطناعي محلي مجاني جيد لأجهزة iPhone و Mac؟',
        answer:
          'نعم، إذا أردت تطبيقًا مجانيًا تتم صيانته بنشاط يحمّل النماذج بعدة صيغ (GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation) مع محادثة ملفات PDF وEPUB على الجهاز. يستند تقييم 4.4 إلى 49 تقييمًا على المتجر الأمريكي فهو إشارة مبكرة؛ ولـ Private LLM وEnclave AI تاريخ عام أطول.',
        bullets: [
          'مجاني على متجر تطبيقات Apple؛ لا يوجد اشتراك ولا مشتريات داخل التطبيق مذكورة.',
          'iPhone وiPad (iOS/iPadOS 18 أو أحدث)، وMac بمعالج Apple Silicon (macOS 26 أو أحدث)، وApple Vision Pro (visionOS 26 أو أحدث).',
          'يُحمّل النماذج بخمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation.',
          'محادثة المستندات: استيراد ملفات PDF وEPUB للحصول على إجابات مفهرسة ومبنية على الجهاز.',
          'الإصدار 4.4 بتاريخ 16 نوفمبر 2026؛ تحقق من الإصدار الحالي في المتجر.',
          '4.4/5 من 49 تقييمًا على المتجر الأمريكي، وهي عينة صغيرة.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'Noema는 iPhone과 Mac에 적합한 우수한 무료 로컬 AI 앱입니까?',
        answer:
          '여러 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 모델을 불러오고 PDF와 EPUB 문서 채팅을 기기에서 지원하는, 활발히 관리되는 무료 앱을 원한다면 그렇습니다. 4.4점은 미국 App Store 평가 49개에 근거한 초기 신호이며, Private LLM과 Enclave AI는 공개 이력이 더 깁니다.',
        bullets: [
          'Apple App Store에서 무료로 제공되며, 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          'iPhone과 iPad(iOS/iPadOS 18 이상), Apple Silicon Mac(macOS 26 이상), Apple Vision Pro(visionOS 26 이상).',
          '다섯 가지 형식으로 모델을 불러옵니다: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models.',
          '문서 채팅: PDF와 EPUB를 가져와 온디바이스에서 색인화되고 근거에 기반한 질의응답이 가능합니다.',
          '버전 4.4, 2026년 11월 16일 출시. 현재 버전은 App Store에서 확인하십시오.',
          '미국 App Store 평가 49개, 4.4/5점. 작은 표본입니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Noema란 무엇인가', anchor: 'what-is-noema' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: '지원되는 모델 형식', anchor: 'supported-model-formats' },
      { label: '문서 채팅: PDF·EPUB 질의응답', anchor: 'document-chat' },
      { label: '웹 검색, Mac 프로젝트, 동기화', anchor: 'web-search-mac-sync' },
      { label: '플랫폼 및 요구 사항', anchor: 'platforms' },
      { label: '개인정보 보호: Noema가 수집하는 것과 하지 않는 것', anchor: 'privacy' },
      { label: '장단점: 장점과 한계', anchor: 'tradeoffs' },
      { label: 'Noema와 대안 비교', anchor: 'vs-alternatives' },
      { label: 'Noema를 사용해야 하는 사람', anchor: 'who-should-use' },
      { label: 'Noema를 사용하지 말아야 하는 사람', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Noema는 NoemaAI LLC의 무료 iPhone, iPad, Mac, Vision Pro 앱으로, 다섯 가지 형식(GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models)의 로컬 AI 모델을 실행하고 PDF와 EPUB의 기기 내 문서 채팅을 지원합니다.',
          },
          {
            type: 'plain-terms',
            text: '대부분의 모바일 로컬 AI 앱은 한 가지 모델 파일 유형만 실행할 수 있습니다. Noema는 여러 다른 유형을 불러올 수 있는 데다 Apple 자체의 내장 AI 모델까지 사용할 수 있어, 선호하는 모델이 특정 형식으로만 제공되더라도 막히지 않습니다. 또한 제공한 PDF나 EPUB를 읽고 해당 문서에 근거한 질문에 답할 수 있으며, 이 모든 과정이 인터넷 연결 없이 이루어집니다.',
          },
        ],
        items: [
          '가격: [Apple App Store](' + APP_STORE_URL + ')에서 무료. 이 리뷰 작성 시점에는 구독이나 인앱 구매가 게재되어 있지 않습니다.',
          '플랫폼: iPhone, iPad, Mac(Apple Silicon), Apple Vision Pro — 공식 Android, Windows, Linux 앱은 없습니다.',
          '개발사: [NoemaAI LLC](https://noemaai.com/ownership), 창업자는 Armin Stamate입니다([보도 자료 페이지](https://noemaai.com/press)).',
          '모델 형식: GGUF, MLX, ExecuTorch, Core ML, 그리고 Apple의 온디바이스 Foundation Models — 하나의 앱에서 5가지 형식을 지원합니다.',
          '문서 채팅: PDF와 EPUB를 가져옵니다. 앱이 구절을 온디바이스에서 색인화하여 근거에 기반한 질의응답이 가능합니다.',
          '개인정보 보호: 개발자는 앱이 데이터를 수집하지 않는다고 명시하며, 이용에 계정이 필요하지 않습니다.',
          '평점: 미국 App Store 평가 49개, 5점 만점에 4.4점으로 여전히 작은 표본입니다.',
          '버전 4.4, 2026년 11월 16일 출시(앱의 마지막 업데이트). 업데이트가 잦으므로 현재 버전은 App Store에서 확인하십시오.',
        ],
      },
      whatIsNoema: {
        id: 'what-is-noema',
        title: 'Noema란 무엇인가',
        content: [
          '**Noema는 iPhone, iPad, Mac, Vision Pro 헤드셋에서 오픈소스 언어 모델을 직접 다운로드하여 실행하는 네이티브 Apple 앱으로, 로컬 채팅에는 서버 측 구성 요소가 전혀 필요하지 않습니다.** 모델을 다운로드하면 앱은 인터넷 연결 없이 응답을 생성할 수 있습니다.',
          'Armin Stamate가 창업한 [NoemaAI LLC](https://noemaai.com/ownership)가 개발하며([보도 자료 페이지](https://noemaai.com/press)), 앱과 [noemaai.com](' +
          SITE_URL +
          ') 사이트를 소유·운영합니다(사이트의 소유권 페이지 기준). App Store ID는 6751169935입니다. 이 리뷰는 개발자의 설명(클라우드 없는 로컬 채팅, 개인 사용 시 계정 불필요, 데이터 미수집)을 App Store 개인정보 라벨 및 개인정보처리방침과 대조합니다.',
          '업데이트가 잦습니다. 4.0부터 4.4까지는 2026년 9월 21일에서 11월 16일 사이에 출시되었고, 4.4 릴리스 노트에는 이어받기 가능한 분할 다운로드, 모델 "Update All", MLX의 LFM 3, 충돌 수정이 포함됩니다. 활발한 유지 관리를 보여 줍니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**Noema를 실행하는 데는 몇 분이면 충분하며 계정 생성도 필요하지 않습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 다운로드',
            whyItMatters: '[Apple App Store에서 Noema](' + APP_STORE_URL + ')를 무료로 받으십시오. 신경 써야 할 체험판 등급도 없고 나중에 해지해야 할 구독도 없습니다 — 첫 실행부터 전체 앱이 무료입니다.',
          },
          {
            title: '모델 형식과 소스 선택',
            whyItMatters: '앱 내에서 Hugging Face의 GGUF 모델을 직접 탐색하고 다운로드하거나, MLX, ExecuTorch, Core ML 모델을 사용하거나, 아무것도 다운로드하고 싶지 않다면 Apple 내장 Foundation Model을 사용하십시오.',
          },
          {
            title: '문서 채팅용 문서 가져오기',
            whyItMatters: '파일 앱이나 iCloud Drive에서 PDF나 EPUB를 추가하십시오. Noema는 문서의 구절을 온디바이스에서 색인화하여, 모델의 일반 지식에만 의존하는 대화가 아니라 해당 내용에 근거한 질문을 할 수 있게 합니다.',
          },
          {
            title: '채팅, 요약, 또는 학습 카드 생성',
            whyItMatters: '모델을 불러오고 선택적으로 문서까지 불러온 후에는, 완전히 오프라인 상태에서 채팅, 문서 요약, 메모, 학습 카드 생성에 앱을 활용하십시오.',
          },
          {
            title: '선택 사항: 웹 검색 또는 원격 제공자 활성화',
            whyItMatters: '기본적으로 Noema는 로컬에서만 작동합니다. 개발자 자체 사이트는 외부 HTTP·HTTPS 트래픽을 차단하는 "오프그리드 모드"를 설명하고 있습니다. 웹 검색이나 원격 모델 제공자 연결은 기본 동작이 아니라 명시적이고 별도의 옵트인 사항입니다.',
          },
        ],
        note: '정확한 다운로드 용량, 현재 지원되는 모델 목록, 최소 기기 요구 사항은 App Store 업데이트마다 달라질 수 있습니다 — 데이터 요금제가 제한된 상태에서 대용량 다운로드를 하기 전에 앱 내 또는 [noemaai.com](' + SITE_URL + ')에서 현재 세부 사항을 확인하십시오.',
      },
      supportedModelFormats: {
        id: 'supported-model-formats',
        title: '지원되는 모델 형식',
        itemHeadings: true,
        content: [
          '**Noema가 내세우는 차별점은 단일 형식이 아니라 다섯 가지 다른 형식으로 모델을 불러올 수 있다는 점입니다.** 대부분의 모바일 로컬 AI 앱은 단일 런타임에 국한되며, 이 리뷰 그룹에서는 llama.cpp와 GGUF가 가장 흔한 선택입니다. 이와 달리 Noema는 앱 자체의 App Store 설명과 [noemaai.com](' + SITE_URL + ')에 따르면 GGUF, MLX, ExecuTorch, Core ML, 그리고 Apple 자체의 온디바이스 Foundation Models를 나란히 지원합니다.',
        ],
        columns: ['형식', '설명', '중요한 이유'],
        rows: [
          {
            '형식': 'GGUF',
            '설명': '대부분의 오픈소스 로컬 AI 앱과 Hugging Face 상 커뮤니티 양자화 모델의 대다수가 사용하는, llama.cpp의 양자화 모델 형식입니다.',
            '중요한 이유': '형식별 변환을 기다릴 필요 없이, 바로 사용할 수 있는 가장 큰 커뮤니티 모델 파일 풀에 접근할 수 있습니다.',
          },
          {
            '형식': 'MLX',
            '설명': 'Apple Silicon의 통합 메모리와 Metal GPU 가속을 직접 활용하도록 설계된, Apple 자체의 머신러닝 배열 프레임워크입니다.',
            '중요한 이유': 'Apple Silicon에서는 CPU에 의존하는 범용 형식보다 눈에 띄게 빠르게 작동할 수 있지만, Apple 하드웨어에서만 잘 작동합니다.',
          },
          {
            '형식': 'ExecuTorch',
            '설명': 'PyTorch 모델을 내보내 모바일·엣지 하드웨어에서 효율적으로 실행하도록 설계된, PyTorch의 온디바이스 추론 런타임입니다.',
            '중요한 이유': 'Noema가 불러올 수 있는 모델 범위를 GGUF/MLX 생태계 너머로, PyTorch에서 직접 내보낸 모델까지 넓혀 줍니다.',
          },
          {
            '형식': 'Core ML',
            '설명': 'Apple 기기의 CPU, GPU, Neural Engine에서 실행되도록 최적화된 Apple의 네이티브 머신러닝 형식입니다.',
            '중요한 이유': '범용 형식뿐 아니라 Apple의 Neural Engine에 특화되어 최적화된 모델을 앱이 불러올 수 있게 해 줍니다.',
          },
          {
            '형식': 'Apple Foundation Models',
            '설명': 'Apple의 기기 내장 언어 모델로, Apple Intelligence 지원 기기의 iOS 26부터 앱에서 사용할 수 있습니다.',
            '중요한 이유': '모델을 전혀 다운로드하지 않고도 기기에 이미 있는 모델을 사용해 문서 채팅이나 일반 채팅을 즉시 시도해 볼 수 있습니다.',
          },
        ],
        note: '형식 지원 여부와 정확한 모델 목록은 App Store 업데이트마다 달라질 수 있습니다. 특정 모델에 의존하기 전에 앱 내에서 현재의 형식 호환성과 하드웨어 요구 사항을 확인하십시오.',
      },
      documentChat: {
        id: 'document-chat',
        title: '문서 채팅: PDF·EPUB 질의응답',
        content: [
          '**Noema는 교과서를 포함한 PDF와 EPUB를 가져와 문단을 기기에서 색인하고, 불러온 모델이 해당 문서에 대한 질문에 답하도록 합니다.** 개발자에 따르면 답변에 출처 문단이 표시됩니다. 클라우드 벡터 데이터베이스 없이 기기에서 수행하는 RAG입니다.',
          '자료에서 요약, 노트, 플래시카드도 만들며, 개발자는 Markdown, 텍스트, 녹음 파일도 입력으로 안내합니다. 이미지는 비전 모델이 처리합니다.',
          '본 리뷰는 Noema의 문서 색인화 검색 정확도를 전용 데스크톱 RAG 도구와 독립적으로 벤치마크하지 않았습니다 — 위 설명은 개발자가 직접 명시한 기능을 반영한 것이며, 독립적인 정확도 테스트가 아닙니다.',
        ],
      },
      beyondChat: {
        id: 'web-search-mac-sync',
        title: '웹 검색, Mac 프로젝트, 동기화',
        content: [
          '**Noema는 이제 로컬 채팅 이상의 기능을 제공합니다.** 개발자에 따르면 현재 버전의 기능이며, PromptQuorum은 테스트하지 않았습니다.',
        ],
        items: [
          '**웹 검색과 Deep Research.** Noema Search는 확인 가능한 출처와 함께 답합니다. 검색어는 기기를 벗어나 검색 엔진에 전달됩니다.',
          '**Mac의 프로젝트와 Agent.** 폴더, 지침, 자료를 한 프로젝트에 모으고, Agent가 제안한 수정과 명령은 사용자가 승인합니다.',
          '**Constellation.** 채팅과 프로젝트가 개인 iCloud로 동기화되며, iPhone, iPad, Vision Pro에서 켜져 있는 Mac의 모델을 쓸 수 있습니다.',
          '**Mac Direct 버전.** [NoemaAI](https://noemaai.com/mac)에서 받는 서명·공증된 버전으로 터미널 명령, Git 검토, 로컬 MCP 서버를 지원합니다. App Store 버전이 4.4일 때 4.3이었습니다.',
          '**자체 모델.** NoemaAI는 Noema 1.5 4B와 2B(Qwen3.5 기반 후속 학습)를 오픈 웨이트로 공개하며, 오픈 웨이트는 오픈소스와 다르다고 밝힙니다.',
          '**Teams.** 조직용 Noema Teams도 안내하지만 사이트에 가격은 없습니다.',
        ],
      },
      platforms: {
        id: 'platforms',
        title: '플랫폼 및 요구 사항',
        itemHeadings: true,
        columns: ['플랫폼', '예상되는 사항', '중요 참고사항'],
        rows: [
          {
            '플랫폼': 'iPhone / iPad',
            '예상되는 사항': 'iOS 또는 iPadOS 18 이상이 필요하며, 개발자 기준 지원되는 가장 오래된 칩은 A12 Bionic입니다.',
            '중요 참고사항': '더 큰 모델과 더 큰 가져온 문서는 더 많은 여유 저장 공간과 RAM이 필요합니다. 오래된 기기에서는 더 작은 양자화 모델이 더 안전한 시작점입니다.',
          },
          {
            '플랫폼': 'Mac',
            '예상되는 사항': 'Apple Silicon Mac(M1 이상)과 macOS 26 이상.',
            '중요 참고사항': 'Apple Silicon의 통합 메모리는 일반적으로 동급의 iPhone이나 iPad보다 더 큰 모델을 허용합니다.',
          },
          {
            '플랫폼': 'Apple Vision Pro',
            '예상되는 사항': 'App Store에 등록되어 있으며 visionOS 26 이상이 필요합니다.',
            '중요 참고사항': '본 리뷰는 Vision Pro 경험을 독립적으로 테스트하지 않았습니다. 실제로 검증된 기능이 아니라 App Store에 등재된 호환성으로 취급하십시오.',
          },
          {
            '플랫폼': 'Android, Windows, Linux',
            '예상되는 사항': '개발자 자체 사이트에 따르면 Google Play, Microsoft Store, 어떤 Linux 패키지 저장소에도 공식 앱이 없습니다.',
            '중요 참고사항': '이러한 플랫폼의 독자는 대신 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)(Android/iOS)나 다른 크로스 플랫폼 옵션을 고려해야 합니다.',
          },
        ],
        note: 'App Store 기준 앱 크기는 약 489 MB이며, 인터페이스는 영어와 10개 언어(아랍어, 프랑스어, 독일어, 힌디어, 일본어, 한국어, 루마니아어, 중국어 간체, 스페인어, 터키어)를 지원합니다. 연령 등급은 13+입니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호: Noema가 수집하는 것과 하지 않는 것',
        content: [
          '**Noema의 App Store 개인정보 보호 라벨은 개발자가 앱에서 어떠한 데이터도 수집하지 않는다고 명시하며**, 앱 이용에 계정, 로그인, 가입이 전혀 필요하지 않습니다.',
          '개발자 사이트는 Noema를 통한 외부 HTTP/HTTPS 트래픽을 차단하는 "Off-grid Mode"를 설명하며 로컬 채팅에는 클라우드가 필요 없다고 밝힙니다. 네트워크 기능은 선택 사항입니다. 개인정보처리방침(2026년 11월 2일 갱신)에 따르면 콘텐츠를 제3자 AI 서비스, 웹 검색, 원격 전사 서버에 처음 보내기 전에 Noema가 허락을 구합니다.',
        ],
        items: [
          '**계정 불필요.** 프로필을 만들거나 로그인하지 않고도 앱을 다운로드하여 사용할 수 있습니다.',
          '**App Store 라벨에 따르면 데이터 수집 없음.** 이 페이지에 대한 Apple의 개인정보 보호 영양 라벨은 앱에서 수집되는 데이터가 없음을 보여줍니다.',
          '**Off-grid Mode.** 개발자에 따르면 Noema를 통한 외부 HTTP/HTTPS 트래픽을 차단하며, 오프라인을 원하는 사용자를 위한 기능입니다.',
          '**선택적 네트워크 기능은 옵트인입니다.** 웹 검색과 원격 제공자 연결은 사용자가 명시적으로 활성화해야 하는 기능으로 설명되며, 기본 상태가 아닙니다.',
          '**로컬 API와 Constellation.** 개발자는 Mac의 Noema 모델을 다른 앱에서 쓰는 로컬 API와, iPhone, iPad, Vision Pro에서 Mac 모델을 쓰는 Constellation을 설명합니다. PromptQuorum은 둘 다 감사하지 않았습니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 장점과 한계',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 유의사항'],
        rows: [
          {
            '장점': '무료, 구독 없음',
            '실제 사용에서의 의미': '문서 채팅을 포함한 모든 기능이 첫 실행부터 무료로 제공됩니다.',
            '한계 / 유의사항': '신생 회사의 무료 앱은 자리 잡은 팀의 유료 앱보다 이력이 짧습니다.',
          },
          {
            '장점': '5가지 지원 모델 형식',
            '실제 사용에서의 의미': 'GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models는 단일 형식 경쟁 앱보다 더 넓은 모델 생태계를 아우릅니다.',
            '한계 / 유의사항': '형식이 많을수록 예외 상황이 늘 수 있으며, 최근 릴리스 노트에는 충돌, 다운로드, 모델 관련 수정이 있습니다.',
          },
          {
            '장점': '온디바이스 문서 채팅',
            '실제 사용에서의 의미': '질문, 요약, 플래시카드 생성; 로컬 모델이면 문서는 기기에 남습니다.',
            '한계 / 유의사항': '길거나 복잡한 문서에서의 검색 정확도는 PromptQuorum이 전용 데스크톱 RAG 도구와 독립적으로 벤치마크한 바 없습니다.',
          },
          {
            '장점': '계정 불필요, 데이터 수집 없음',
            '실제 사용에서의 의미': '가입할 필요 없이 즉시 앱을 사용할 수 있습니다. App Store 개인정보 보호 라벨은 데이터 수집이 없음을 보여줍니다.',
            '한계 / 유의사항': '본 리뷰는 앱의 소스 코드를 독립적으로 감사하지 않았습니다. App Store 개인정보 보호 라벨과 개발자 자체의 주장에 의존합니다.',
          },
          {
            '장점': '매우 활발한 업데이트 빈도',
            '실제 사용에서의 의미': '잦은 릴리스는 방치된 것이 아니라 활발히 유지 관리되는 앱임을 시사합니다.',
            '한계 / 유의사항': '릴리스 빈도가 높다는 것은 더 천천히 발전하는 앱보다, 본 리뷰의 특정 버전 번호, 기능 세부 사항, 버그 상태가 더 빨리 낡아질 수 있다는 의미이기도 합니다 — 앱 내에서 현재 동작을 확인하십시오.',
          },
          {
            '장점': '5점 만점에 4.4점',
            '실제 사용에서의 의미': '평균 평점이 높습니다.',
            '한계 / 유의사항': '평균은 미국 App Store 평가 49개에 근거한 작은 표본입니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Noema와 대안 비교',
        columns: ['앱', '플랫폼', '가격', '모델 유연성', '핵심 차이점'],
        rows: [
          {
            '앱': 'Noema',
            '플랫폼': 'iPhone/iPad/Mac/Vision Pro(Apple 전용)',
            '가격': '무료',
            '모델 유연성': '5가지 형식: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            '핵심 차이점': '멀티 포맷 로딩과 온디바이스 문서 채팅; 아직 평가 표본은 적음',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone/iPad/Mac(Apple 전용)',
            '가격': '₩7,700 일회성 구매',
            '모델 유연성': '140개 이상의 엄선된 모델; OmniQuant/GPTQ 양자화',
            '핵심 차이점': '유료 비공개 소스, 선별된 라이브러리; 2023년 6월부터 App Store 제공',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격': '무료, 오픈소스',
            '모델 유연성': 'Hugging Face 등에서 사용자가 확보한 임의의 GGUF 파일',
            '핵심 차이점': '무료 오픈소스; GGUF 전용, 문서 채팅 안내 없음',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone/iPad/Mac(iOS 27 이상)',
            '가격': '로컬 사용 무료; Pro 월 $9.99',
            '모델 유연성': '내려받는 오픈 모델; Pro는 클라우드 모델',
            '핵심 차이점': '음성 채팅과 문서 채팅; 선택적 유료 클라우드',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '플랫폼': 'iPhone/iPad/Mac',
            '가격': '무료',
            '모델 유연성': 'Apple MLX만을 기반으로 구축; Apple의 온디바이스 Foundation Model 접근 가능',
            '핵심 차이점': 'Noema의 5가지 형식 지원과 달리 MLX만 지원하는 무료 대안',
          },
        ],
        note: 'Private LLM 가격: 한국 Apple App Store, 2026년 12월 13일. Enclave Pro는 enclaveai.app의 미국 달러 가격. 타사 앱 기능은 자주 바뀝니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Noema를 사용해야 하는 사람',
        items: [
          '**형식 유연성을 원하는 Apple 사용자.** 이미 서로 다른 형식의 모델 파일을 가지고 있거나, 앱을 바꾸지 않고 GGUF, MLX, ExecuTorch, Core ML 모델을 시도해 보고 싶은 독자는 이 네 가지에 더해 Apple 내장 Foundation Model까지 한곳에서 얻을 수 있습니다.',
          '**온디바이스 문서 질의응답을 원하는 독자.** PDF나 EPUB를 가져와 로컬에서 근거에 기반한 질문을 하는 것은 모든 모바일 로컬 AI 앱이 제공하지는 않는 독자적인 기능입니다.',
          '**예산을 의식하는 사용자.** 이 앱은 무료이며 구독이 없어, 사전에 돈을 쓰지 않고 로컬 AI를 시도해 보고 싶은 독자에게 중요합니다.',
          '**짧은 평가 이력을 감수할 수 있는 얼리 어답터.** 4.4점이 평가 49개에 근거함을 알고, 긴 이력보다 잦은 업데이트를 중시하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Noema를 사용하지 말아야 하는 사람',
        items: [
          '**Android, Windows, Linux 사용자.** Noema는 이 플랫폼용 공식 앱이 없습니다. [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)(iPhone, iPad, Android)나 다른 크로스 플랫폼 앱을 선택하십시오.',
          '**긴 평가 이력을 원하는 분.** 미국 App Store 평가가 49개이므로, 2023년 6월부터 제공된 [Private LLM](/ko/power-local-llm/private-llm-review)도 검토하십시오.',
          '**가능한 한 가장 큰 엄선된 모델 라이브러리를 원하는 독자.** Noema의 형식 유연성은 넓지만, [Private LLM](/ko/power-local-llm/private-llm-review)처럼 140개 이상의 엄선된 라이브러리를 제공하지는 않습니다.',
          '**완전한 오픈소스 앱을 원하는 분.** NoemaAI는 Apache 2.0의 제한된 커뮤니티 소스만 공개하며 App Store 앱의 전체 코드는 아닙니다. [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 MIT 라이선스입니다.',
          '**문서 검색 정확도에 대한 독립적인 제3자 벤치마크가 필요한 독자.** 본 리뷰는 전용 RAG 도구에 대한 독립적인 정확도 벤치마크가 아니라, 문서 채팅 기능에 대한 개발자 자체의 설명에 의존합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Noema의 가격은 얼마입니까?',
            a: 'Noema는 [Apple App Store에서 무료](' + APP_STORE_URL + ')이며, 구독이나 인앱 구매가 등록되어 있지 않습니다(2026년 12월 13일 스토어 기준). 개발자의 다운로드 페이지에서는 가격 표기 없이 Mac Direct 버전도 제공합니다. 내려받기 전에 현재 가격을 확인하십시오.',
          },
          {
            q: 'Noema는 어떤 모델 형식을 지원합니까?',
            a: '앱 자체의 App Store 설명과 [noemaai.com](' + SITE_URL + ')에 따르면, Noema는 GGUF, MLX, ExecuTorch, Core ML, 그리고 Apple 자체의 온디바이스 Foundation Models라는 다섯 가지 형식으로 모델을 불러옵니다. 이러한 멀티 포맷 지원은 보통 GGUF나 MLX 중 하나에만 국한되는 대부분의 단일 형식 경쟁 앱보다 더 폭넓습니다.',
          },
          {
            q: 'Noema는 Android나 Windows에서 사용할 수 있습니까?',
            a: 'Google Play, Microsoft Store, 어떤 Linux 패키지 저장소에도 공식 버전은 존재하지 않습니다. Noema는 iPhone, iPad, Mac, Apple Vision Pro를 위해 특별히 제작되었습니다.',
          },
          {
            q: 'Noema는 누가 개발합니까?',
            a: 'Noema는 NoemaAI LLC가 개발하며, [보도 자료 페이지](https://noemaai.com/press)에 따르면 CEO Armin Stamate가 창업했습니다. [소유권 페이지](https://noemaai.com/ownership) 기준으로 앱과 웹사이트는 이 회사 소유입니다.',
          },
          {
            q: 'Noema의 문서 채팅이란 무엇입니까?',
            a: '문서 채팅을 사용하면 교과서를 포함한 PDF나 EPUB를 가져와 그 특정 문서에 근거한 질문을 할 수 있습니다. Noema는 문서의 구절을 온디바이스에서 색인화하는데, 이는 원리상 서버 측 RAG와 유사하지만 로컬에서 실행되는 검색 방식의 워크플로입니다. 이 앱은 또한 가져온 문서로부터 요약, 메모, 학습 카드를 생성할 수 있습니다.',
          },
          {
            q: 'Noema는 완전히 오프라인으로 작동합니까?',
            a: '네, 모델과 문서(있는 경우)가 불러와진 후에는 로컬 채팅과 문서 채팅 모두 오프라인으로 작동합니다. 개발자 자체 사이트는 외부 HTTP·HTTPS 트래픽을 차단하는 "오프그리드 모드"를 설명합니다. 웹 검색이나 원격 모델 제공자 같은 선택적 기능은 기본 동작이 아니라 명시적이고 별도의 옵트인 사항입니다.',
          },
          {
            q: 'Noema는 개인 데이터를 수집합니까?',
            a: '이 페이지에 대한 Apple의 App Store 개인정보 보호 영양 라벨은 개발자가 앱에서 어떠한 데이터도 수집하지 않는다고 명시하며, 계정이나 로그인이 필요하지 않습니다. 본 리뷰는 독립적인 소스 코드 감사가 아니라 App Store 개인정보 보호 라벨과 개발자 자체의 주장에 의존합니다.',
          },
          {
            q: 'Noema의 4.4점 평가는 얼마나 신뢰할 수 있습니까?',
            a: '미국 App Store의 4.4점은 평가 49개에 근거하며, 수천 개의 평가를 가진 앱에 비해 작은 표본입니다. 초기의 긍정적 신호로 보고 현재 개수를 App Store에서 확인하십시오.',
          },
          {
            q: 'Noema는 Private LLM과 비교하면 어떻습니까?',
            a: 'Noema는 무료이며 다섯 유형의 모델과 기기 내 문서 채팅을 지원하고, 미국 App Store 평가는 49개입니다. [Private LLM](/ko/power-local-llm/private-llm-review)은 ₩7,700 일회성 구매로 140개 이상의 선별 모델을 제공하며 2023년 6월부터 App Store에 있습니다. 비용 없이 형식 유연성을 원하면 Noema, 더 자리 잡은 선별형 앱을 원하면 Private LLM을 선택하십시오.',
          },
          {
            q: 'Noema는 오픈소스입니까?',
            a: '일부만 그렇습니다. NoemaAI는 Apple 클라이언트의 커뮤니티 소스를 [GitHub](https://github.com/noemaai-labs/noema)에 Apache 2.0으로 공개하며, 의도적으로 제한된 범위이고 App Store 앱의 전체 코드가 아니라고 설명합니다.',
          },
          {
            q: 'Noema를 실행하려면 무엇이 필요합니까?',
            a: 'iOS/iPadOS 18 이상이고 A12 Bionic 이상인 iPhone이나 iPad, macOS 26 이상의 Apple Silicon Mac, 또는 visionOS 26 이상의 Apple Vision Pro가 필요합니다. 모델을 저장할 여유 공간도 필요합니다.',
          },
          {
            q: 'Noema는 채팅을 클라우드로 보냅니까?',
            a: '로컬 모델은 기기에서 실행됩니다. 콘텐츠는 사용자가 제3자 AI 서비스를 연결한 경우에만 전달되며, 개인정보처리방침에 따르면 먼저 허락을 구합니다. 웹 검색은 검색어를 검색 엔진에 보냅니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Noema의 검증 가능한 강점은 GGUF, MLX, ExecuTorch, Core ML 모델을 불러오고 Apple Foundation Models까지 사용한다는 점입니다. 많은 경쟁 앱은 한 가지 형식에 머뭅니다. PDF와 EPUB 문서 채팅도 구독 없이 무료로 기기에서 쓸 수 있고, 최근 버전에는 웹 검색, Mac 프로젝트, 동기화가 추가되었습니다. 주의할 점은 적은 평가 수입니다. 미국 평가 49개의 4.4점은 긍정적인 초기 신호이지만 [Private LLM](/ko/power-local-llm/private-llm-review) 같은 자리 잡은 앱의 이력과는 다릅니다. 비용 없이 형식 유연성과 문서 채팅을 원하면 사용해 보고, 이력을 더 중시하면 Private LLM이나 PocketPal AI부터 시작하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Noema](' + APP_STORE_URL + ') — 가격, 플랫폼 호환성, 개인정보 보호 라벨, 평가, 버전, 용량.',
          '[Noema 공식 사이트(noemaai.com)](' + SITE_URL + ') — 제품 개요, 지원되는 모델 형식, 문서 채팅 및 개인정보 보호 관련 주장.',
          '[Noema 소유권 페이지](https://noemaai.com/ownership) — 앱과 사이트 뒤에 있는 법인(NoemaAI LLC).',
          '[NoemaAI 보도 자료 페이지](https://noemaai.com/press) — 회사와 창업자.',
          '[Noema 변경 기록](https://noemaai.com/changelog) — 출시일과 릴리스 노트.',
          '[Noema 개인정보처리방침](https://noemaai.com/privacy) — 선택적 네트워크 기능과 권한.',
          '[Noema for Mac](https://noemaai.com/mac) 및 [설치 요구 사항](https://noemaai.com/docs/installation) — Direct 버전과 시스템 요구 사항.',
          '[GitHub의 Noema 커뮤니티 소스](https://github.com/noemaai-labs/noema) — 라이선스와 범위.',
          '[App Store의 Private LLM](https://apps.apple.com/kr/app/private-llm-local-ai-chat/id6448106860) 및 [Enclave AI 가격](https://enclaveai.app/pricing) — 비교 가격.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 더 긴 릴리스 실적을 가진 엄선된 라이브러리의 유료 대안.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 무료이자 오픈소스인 GGUF 전용 대안.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 비교를 위한 또 다른 온디바이스 AI 앱.',
          '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — 무료이자 Apple MLX 전용인 대안.',
          '[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 모든 플랫폼에 걸친 로컬 LLM 도구의 더 넓은 디렉터리.',
        ],
      },
    },
  },
}
