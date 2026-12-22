// Local AI App Directory — Vow Ask Your Files: closed-source Windows document search with cited passages (XTO Pty Ltd, Sydney)
// Added 2026-12-21 after the maker (Danny, Vow Apps) emailed. Facts read 2026-12-21 from vowapps.com: product, download, privacy, terms, about.
// Version 1.0.0, released 2026-11-07. Free tier: one folder, 20 questions a day; Unlimited US$9.95 once, 2 PCs (adds email search, OCR, export,
// written answers through a user-installed Ollama). Bundled bge-small-en-v1.5 + MiniLM re-ranker on CPU. Privacy policy: may contact license.xto.au
// with an anonymous PC identifier. Not installed, not run, no network capture. The offered free key was not used.
// 2026-12-22: maker (Danny, Vow Apps) replied by mail: facts match, approved the text for the Founder-reviewed badge, added .msg/.eml email search and
// any number of folders in Unlimited, and sent maker comments (why/who/best). Plans for what comes next: he will check with the team and come back.
// Upstream rechecked 2026-12-22 on vowapps.com/ask-your-files: still v1.0.0, released 7 November 2026. Free Unlimited key received, not yet used.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vow-ask-your-files',
  name: 'Vow Ask Your Files',
  categories: ['document-pdf-chat', 'local-search'],
  interfaces: ['desktop'],
  locality: 'local', // vendor: documents never leave the PC, works offline; privacy policy: licence/allowance check may contact license.xto.au
  platforms: ['win'], // Windows 10 1809+ / 11, 64-bit
  worksWith: ['Ollama'], // optional written answers (Unlimited)
  engine: 'both', // bundled search models; written answers via external Ollama
  license: 'Proprietary (closed source)', // vowapps.com/terms; no public repository linked
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // search models run on the CPU
  stars: null,
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['docs'],
  url: 'vowapps.com/ask-your-files',
  storeLinks: { web: 'https://vowapps.com/ask-your-files' },
  installEffort: 'installer',
  installEvidence: 'vowapps.com/download/ask-your-files: VowAskYourFiles-1.0.0-Setup.exe (117 MB) and portable .zip (147 MB); checked 2026-12-21',
  tagline: {
    en: "Closed-source Windows app that searches a folder of documents on your PC and quotes the passage and file behind each answer; free tier, one-time Unlimited",
    de: "Closed-Source-App für Windows, die einen Dokumentenordner auf dem PC durchsucht und zu jeder Antwort Textstelle und Datei zitiert; Gratisstufe, Unlimited als Einmalkauf",
    fr: "Application Windows propriétaire qui cherche dans un dossier de documents sur le PC et cite le passage et le fichier de chaque réponse ; offre gratuite, Unlimited en achat unique",
    es: "App de Windows de código cerrado que busca en una carpeta de documentos en tu PC y cita el fragmento y archivo de cada respuesta; plan gratis y Unlimited de pago único",
    pt: "App para Windows de código fechado que pesquisa uma pasta de documentos no PC e cita o trecho e o arquivo de cada resposta; plano grátis e Unlimited de pagamento único",
    ja: "PC内の文書フォルダーを検索し、回答ごとに該当箇所とファイル名を引用するクローズドソースのWindowsアプリ。無料枠あり、Unlimitedは買い切り",
    zh: "闭源 Windows 应用，搜索电脑上的文档文件夹，并为每个回答引用原文段落和文件；有免费版，Unlimited 一次性购买",
    ar: "تطبيق Windows مغلق المصدر يبحث في مجلد مستندات على حاسوبك ويقتبس المقطع والملف خلف كل إجابة؛ خطة مجانية وUnlimited بدفعة واحدة",
    ko: "PC의 문서 폴더를 검색해 답변마다 원문 구절과 파일을 인용하는 비공개 소스 Windows 앱. 무료 버전 제공, Unlimited는 1회 구매",
  },
  hqCountry: 'AU',
  hqCountrySource: 'https://vowapps.com/privacy', // XTO Pty Ltd, 457 Elizabeth Street, Sydney NSW
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true }, // vendor product page, 2026-12-21
  reviewSlug: 'vow-ask-your-files-review',
  pqReview: { date: '2026-12-22', version: '1.0.0', versionSourceUrl: 'https://vowapps.com/ask-your-files' },
  founder: {
    who: {
      en: "Danny, maker of Vow Ask Your Files",
      de: "Danny, Entwickler von Vow Ask Your Files",
      fr: "Danny, créateur de Vow Ask Your Files",
      ja: "Vow Ask Your Files開発者のDanny氏",
      zh: "Vow Ask Your Files 开发者 Danny",
      es: "Danny, creador de Vow Ask Your Files",
      pt: "Danny, criador do Vow Ask Your Files",
      ar: "Danny، مطوّر Vow Ask Your Files",
      ko: "Vow Ask Your Files 개발자 Danny",
    },
    providedDate: '2026-12-22',
    why: {
      en: "Ordinary search tells you which files contain a word, and you still open twenty of them to find the one sentence you need. Cloud AI chat will answer, but only after your contracts and reports are uploaded to someone else’s servers. We wanted the answer and its page, with nothing leaving the PC and no multi-gigabyte model or graphics card needed.",
      de: "Die normale Suche sagt Ihnen, welche Dateien ein Wort enthalten, und Sie öffnen trotzdem zwanzig davon, um den einen Satz zu finden, den Sie brauchen. Ein Cloud-KI-Chat antwortet zwar, aber erst, nachdem Ihre Verträge und Berichte auf fremde Server hochgeladen wurden. Wir wollten die Antwort samt Seite, ohne dass etwas den PC verlässt und ohne ein mehrere Gigabyte großes Modell oder eine Grafikkarte.",
      fr: "La recherche classique vous dit quels fichiers contiennent un mot, et vous en ouvrez quand même vingt pour trouver la phrase dont vous avez besoin. Un chat IA dans le cloud répond, mais seulement après l’envoi de vos contrats et rapports sur les serveurs de quelqu’un d’autre. Nous voulions la réponse et sa page, sans que rien ne quitte le PC et sans modèle de plusieurs gigaoctets ni carte graphique.",
      ja: "通常の検索は、どのファイルにその言葉が含まれるかを教えてくれるだけで、必要な1文を探すのに結局20個のファイルを開くことになります。クラウドのAIチャットは答えてくれますが、契約書やレポートを他社のサーバーにアップロードしてからです。私たちは、何もPCの外に出さず、数GBものモデルもグラフィックスカードも必要とせずに、答えとそのページを得られるようにしたかったのです。",
      zh: "普通搜索只能告诉你哪些文件含有某个词，你还是得打开二十个文件才能找到需要的那一句话。云端 AI 聊天能回答，但前提是你的合同和报告已经上传到别人的服务器。我们想要的是答案和它所在的页码，不让任何内容离开电脑，也不需要几个 GB 的模型或显卡。",
      es: "La búsqueda normal te dice qué archivos contienen una palabra, y aun así abres veinte para encontrar la frase que necesitas. Un chat de IA en la nube responde, pero solo después de subir tus contratos e informes a servidores ajenos. Queríamos la respuesta y su página, sin que nada salga del PC y sin necesitar un modelo de varios gigabytes ni una tarjeta gráfica.",
      pt: "A busca comum diz quais arquivos contêm uma palavra, e você ainda abre vinte deles para achar a frase de que precisa. Um chat de IA na nuvem responde, mas só depois de seus contratos e relatórios serem enviados para servidores de terceiros. Queríamos a resposta e a sua página, sem que nada saia do PC e sem precisar de um modelo de vários gigabytes nem de placa de vídeo.",
      ar: "البحث العادي يخبرك بالملفات التي تحتوي على كلمة ما، ومع ذلك تفتح عشرين منها لتجد الجملة الواحدة التي تحتاجها. أما دردشة الذكاء الاصطناعي السحابية فتجيب، لكن بعد رفع عقودك وتقاريرك إلى خوادم جهة أخرى. أردنا الإجابة مع صفحتها، دون أن يغادر شيء الحاسوب ودون الحاجة إلى نموذج بحجم عدة غيغابايت أو إلى بطاقة رسومات.",
      ko: "일반 검색은 어떤 파일에 그 단어가 들어 있는지만 알려 주기 때문에, 필요한 한 문장을 찾으려면 결국 파일 스무 개를 열어 봐야 합니다. 클라우드 AI 채팅은 답해 주지만, 계약서와 보고서를 다른 회사의 서버에 올린 뒤에야 가능합니다. 저희는 아무것도 PC 밖으로 나가지 않고, 수 GB짜리 모델이나 그래픽 카드 없이도 답과 그 페이지를 얻을 수 있기를 바랐습니다.",
    },
    best: {
      en: "Every answer is a real sentence from your own files, with the file and page, and it says it isn’t sure rather than inventing something. It runs on an ordinary PC’s processor and only re-reads files that changed.",
      de: "Jede Antwort ist ein echter Satz aus Ihren eigenen Dateien, mit Datei und Seite, und die App sagt, wenn sie sich nicht sicher ist, statt etwas zu erfinden. Sie läuft auf dem Prozessor eines gewöhnlichen PCs und liest nur Dateien erneut ein, die sich geändert haben.",
      fr: "Chaque réponse est une vraie phrase tirée de vos propres fichiers, avec le fichier et la page, et l’application dit qu’elle n’est pas sûre plutôt que d’inventer. Elle fonctionne sur le processeur d’un PC ordinaire et ne relit que les fichiers modifiés.",
      ja: "すべての回答はご自身のファイルにある実際の1文で、ファイル名とページが付き、確信がないときは何かを作り出さず、その旨を伝えます。一般的なPCのプロセッサーで動作し、変更されたファイルだけを読み直します。",
      zh: "每个回答都是你自己文件里的一句真实原文，并附带文件和页码；不确定时它会直说，而不是编造内容。它运行在普通电脑的处理器上，只重新读取有变化的文件。",
      es: "Cada respuesta es una frase real de tus propios archivos, con el archivo y la página, y dice que no está segura en lugar de inventar algo. Funciona con el procesador de un PC normal y solo vuelve a leer los archivos que cambiaron.",
      pt: "Cada resposta é uma frase real dos seus próprios arquivos, com o arquivo e a página, e o app diz que não tem certeza em vez de inventar algo. Roda no processador de um PC comum e só relê os arquivos que mudaram.",
      ar: "كل إجابة جملة حقيقية من ملفاتك أنت، مع اسم الملف والصفحة، وهو يقول إنه غير متأكد بدل أن يختلق شيئًا. يعمل على معالج حاسوب عادي ولا يعيد قراءة سوى الملفات التي تغيّرت.",
      ko: "모든 답변은 사용자 자신의 파일에 있는 실제 문장이며 파일과 페이지가 함께 표시되고, 확신이 없을 때는 지어내지 않고 모른다고 말합니다. 일반 PC의 프로세서에서 실행되며 변경된 파일만 다시 읽습니다.",
    },
    fullQuote: {
      en: [
        "Why we built it: ordinary search tells you which files contain a word, and you still open twenty of them to find the one sentence you need. Cloud AI chat will answer, but only after your contracts and reports are uploaded to someone else’s servers. We wanted the answer and its page, with nothing leaving the PC and no multi-gigabyte model or graphics card needed.",
        "Who it’s for: anyone with a folder of documents they need answers from, such as leases, manuals, policies and reports. It suits people who can’t or won’t upload files, like lawyers, consultants, researchers and students.",
        "What it does best: every answer is a real sentence from your own files, with the file and page, and it says it isn’t sure rather than inventing something. It runs on an ordinary PC’s processor and only re-reads files that changed."
      ],
      de: [
        "Warum wir sie gebaut haben: Die normale Suche sagt Ihnen, welche Dateien ein Wort enthalten, und Sie öffnen trotzdem zwanzig davon, um den einen Satz zu finden, den Sie brauchen. Ein Cloud-KI-Chat antwortet zwar, aber erst, nachdem Ihre Verträge und Berichte auf fremde Server hochgeladen wurden. Wir wollten die Antwort samt Seite, ohne dass etwas den PC verlässt und ohne ein mehrere Gigabyte großes Modell oder eine Grafikkarte.",
        "Für wen sie ist: für alle mit einem Ordner voller Dokumente, aus dem sie Antworten brauchen, etwa Mietverträge, Handbücher, Richtlinien und Berichte. Sie eignet sich für Menschen, die Dateien nicht hochladen können oder wollen, wie Anwälte, Berater, Forschende und Studierende.",
        "Was sie am besten kann: Jede Antwort ist ein echter Satz aus Ihren eigenen Dateien, mit Datei und Seite, und die App sagt, wenn sie sich nicht sicher ist, statt etwas zu erfinden. Sie läuft auf dem Prozessor eines gewöhnlichen PCs und liest nur Dateien erneut ein, die sich geändert haben."
      ],
      fr: [
        "Pourquoi nous l’avons créée : la recherche classique vous dit quels fichiers contiennent un mot, et vous en ouvrez quand même vingt pour trouver la phrase dont vous avez besoin. Un chat IA dans le cloud répond, mais seulement après l’envoi de vos contrats et rapports sur les serveurs de quelqu’un d’autre. Nous voulions la réponse et sa page, sans que rien ne quitte le PC et sans modèle de plusieurs gigaoctets ni carte graphique.",
        "À qui elle s’adresse : à toute personne qui a un dossier de documents dont elle veut tirer des réponses, par exemple des baux, des notices, des politiques et des rapports. Elle convient à ceux qui ne peuvent ou ne veulent pas envoyer leurs fichiers, comme les avocats, consultants, chercheurs et étudiants.",
        "Ce qu’elle fait de mieux : chaque réponse est une vraie phrase tirée de vos propres fichiers, avec le fichier et la page, et l’application dit qu’elle n’est pas sûre plutôt que d’inventer. Elle fonctionne sur le processeur d’un PC ordinaire et ne relit que les fichiers modifiés."
      ],
      ja: [
        "作った理由：通常の検索は、どのファイルにその言葉が含まれるかを教えてくれるだけで、必要な1文を探すのに結局20個のファイルを開くことになります。クラウドのAIチャットは答えてくれますが、契約書やレポートを他社のサーバーにアップロードしてからです。私たちは、何もPCの外に出さず、数GBものモデルもグラフィックスカードも必要とせずに、答えとそのページを得られるようにしたかったのです。",
        "対象：リース契約書、マニュアル、規程、レポートなど、答えを引き出したい文書フォルダーを持つすべての方です。ファイルをアップロードできない、またはしたくない弁護士、コンサルタント、研究者、学生などに向いています。",
        "最も得意なこと：すべての回答はご自身のファイルにある実際の1文で、ファイル名とページが付き、確信がないときは何かを作り出さず、その旨を伝えます。一般的なPCのプロセッサーで動作し、変更されたファイルだけを読み直します。"
      ],
      zh: [
        "我们为什么做它：普通搜索只能告诉你哪些文件含有某个词，你还是得打开二十个文件才能找到需要的那一句话。云端 AI 聊天能回答，但前提是你的合同和报告已经上传到别人的服务器。我们想要的是答案和它所在的页码，不让任何内容离开电脑，也不需要几个 GB 的模型或显卡。",
        "适合谁：任何有一个文档文件夹、需要从中得到答案的人，比如租约、手册、制度和报告。它适合不能或不愿上传文件的人，比如律师、顾问、研究人员和学生。",
        "最擅长什么：每个回答都是你自己文件里的一句真实原文，并附带文件和页码；不确定时它会直说，而不是编造内容。它运行在普通电脑的处理器上，只重新读取有变化的文件。"
      ],
      es: [
        "Por qué la creamos: la búsqueda normal te dice qué archivos contienen una palabra, y aun así abres veinte para encontrar la frase que necesitas. Un chat de IA en la nube responde, pero solo después de subir tus contratos e informes a servidores ajenos. Queríamos la respuesta y su página, sin que nada salga del PC y sin necesitar un modelo de varios gigabytes ni una tarjeta gráfica.",
        "Para quién es: cualquiera con una carpeta de documentos de la que necesite respuestas, como contratos de alquiler, manuales, políticas e informes. Resulta adecuada para quienes no pueden o no quieren subir archivos, como abogados, consultores, investigadores y estudiantes.",
        "Lo que mejor hace: cada respuesta es una frase real de tus propios archivos, con el archivo y la página, y dice que no está segura en lugar de inventar algo. Funciona con el procesador de un PC normal y solo vuelve a leer los archivos que cambiaron."
      ],
      pt: [
        "Por que a criamos: a busca comum diz quais arquivos contêm uma palavra, e você ainda abre vinte deles para achar a frase de que precisa. Um chat de IA na nuvem responde, mas só depois de seus contratos e relatórios serem enviados para servidores de terceiros. Queríamos a resposta e a sua página, sem que nada saia do PC e sem precisar de um modelo de vários gigabytes nem de placa de vídeo.",
        "Para quem é: qualquer pessoa com uma pasta de documentos da qual precise tirar respostas, como contratos de aluguel, manuais, políticas e relatórios. Serve para quem não pode ou não quer enviar arquivos, como advogados, consultores, pesquisadores e estudantes.",
        "O que faz de melhor: cada resposta é uma frase real dos seus próprios arquivos, com o arquivo e a página, e o app diz que não tem certeza em vez de inventar algo. Roda no processador de um PC comum e só relê os arquivos que mudaram."
      ],
      ar: [
        "لماذا بنيناه: البحث العادي يخبرك بالملفات التي تحتوي على كلمة ما، ومع ذلك تفتح عشرين منها لتجد الجملة الواحدة التي تحتاجها. أما دردشة الذكاء الاصطناعي السحابية فتجيب، لكن بعد رفع عقودك وتقاريرك إلى خوادم جهة أخرى. أردنا الإجابة مع صفحتها، دون أن يغادر شيء الحاسوب ودون الحاجة إلى نموذج بحجم عدة غيغابايت أو إلى بطاقة رسومات.",
        "لمن هو: لكل من لديه مجلد مستندات يريد استخراج إجابات منه، مثل عقود الإيجار والأدلة والسياسات والتقارير. وهو مناسب لمن لا يستطيع رفع الملفات أو لا يريد ذلك، مثل المحامين والمستشارين والباحثين والطلاب.",
        "أفضل ما يقدمه: كل إجابة جملة حقيقية من ملفاتك أنت، مع اسم الملف والصفحة، وهو يقول إنه غير متأكد بدل أن يختلق شيئًا. يعمل على معالج حاسوب عادي ولا يعيد قراءة سوى الملفات التي تغيّرت."
      ],
      ko: [
        "만든 이유: 일반 검색은 어떤 파일에 그 단어가 들어 있는지만 알려 주기 때문에, 필요한 한 문장을 찾으려면 결국 파일 스무 개를 열어 봐야 합니다. 클라우드 AI 채팅은 답해 주지만, 계약서와 보고서를 다른 회사의 서버에 올린 뒤에야 가능합니다. 저희는 아무것도 PC 밖으로 나가지 않고, 수 GB짜리 모델이나 그래픽 카드 없이도 답과 그 페이지를 얻을 수 있기를 바랐습니다.",
        "대상: 임대차 계약서, 매뉴얼, 규정, 보고서처럼 답을 찾아야 하는 문서 폴더가 있는 모든 분입니다. 파일을 올릴 수 없거나 올리고 싶지 않은 변호사, 컨설턴트, 연구자, 학생에게 알맞습니다.",
        "가장 잘하는 일: 모든 답변은 사용자 자신의 파일에 있는 실제 문장이며 파일과 페이지가 함께 표시되고, 확신이 없을 때는 지어내지 않고 모른다고 말합니다. 일반 PC의 프로세서에서 실행되며 변경된 파일만 다시 읽습니다."
      ],
    },
  },
  founderReviewedDate: '2026-12-22', // maker (Danny, Vow Apps) approved the review text by mail 2026-12-22: facts match, two additions applied
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-11-07', // product page: version 1.0.0 released 7 November 2026
  lastUpstreamUpdateSource: 'https://vowapps.com/ask-your-files',
}
