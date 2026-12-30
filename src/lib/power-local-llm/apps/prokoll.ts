// Local AI App Directory — Prokoll by Loheden AI Solutions AB (Sweden): meeting notes written on the Mac, no bot, no account.
// Added 2026-12-29 after a maker email (Sinecan, Loheden AI Solutions) asking to be added to the Mac meeting-notes list. Founder-reviewed 2026-12-30: maker sent corrections and a note (owner order).
// Facts read 2026-12-29 from prokoll.com/en (home, how-it-works, privacy, privacy-policy, pricing, help, languages, about, download, compare)
// and the download redirect prokoll.com/download/latest -> download.prokoll.com/releases/Prokoll-0.6.6.dmg (Last-Modified 2026-12-03).
// Not hands-on tested. No source code or open-source licence is published on the pages read; the terms bar reverse engineering.
// Last upstream update: 0.6.6, installer file dated 2026-12-03 (HTTP Last-Modified of the official download) -> NOT stale.
// Price: first meeting free, then a licence per Mac and per year, less per Mac for more Macs; not a subscription. Maker asks to show no figures (they differ by country); link prokoll.com/en/pricing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'prokoll',
  name: 'Prokoll',
  categories: ['meeting-notes'],
  interfaces: ['desktop'],
  locality: 'local', // maker: sound, transcript and notes never leave the Mac; works offline after the one-time model download (huggingface.co)
  platforms: ['mac'],
  worksWith: ['Microsoft Teams', 'Zoom', 'Google Meet', 'Webex'], // any app that plays the call on the Mac; nothing is installed in the meeting app
  engine: 'both', // built-in speech models and a built-in notes model, both run on the Mac; names not published
  license: 'Proprietary (closed source)', // no source or open-source licence published on the pages read; terms bar reverse engineering (2026-12-29)
  price: 'paid', // first meeting free, then a yearly licence per Mac (prokoll.com/en/pricing)
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null }, // download page: Apple silicon (M1 or later), 16 GB memory, macOS 15 or later, 10 GB free space (maker 2026-12-30: about 10 GB for one language, 13 GB for all nine)
  stars: null,
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'prokoll.com',
  storeLinks: { web: 'https://prokoll.com/en/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-29: prokoll.com/download/latest redirects to download.prokoll.com/releases/Prokoll-0.6.6.dmg (about 21 MB, Last-Modified 2026-12-03); the download page says to drag Prokoll onto Applications, then pick languages and download 8 to 11 GB of models once; file not downloaded',
  hqCountry: 'SE',
  hqCountrySource: 'https://prokoll.com/en/privacy-policy/',
  tagline: {
    en: 'Meeting notes written on your Mac in nine languages, Nordic ones included: no bot joins the call, no account, and the first meeting is free',
    de: 'Meeting-Notizen, die auf dem Mac entstehen, in neun Sprachen, auch nordischen: kein Bot im Call, kein Konto, das erste Meeting ist kostenlos',
    fr: 'Notes de réunion rédigées sur votre Mac en neuf langues, dont les langues nordiques : aucun robot dans l’appel, aucun compte, première réunion gratuite',
    es: 'Notas de reuniones escritas en tu Mac en nueve idiomas, también nórdicos: sin bot en la llamada, sin cuenta y la primera reunión es gratis',
    pt: 'Notas de reuniões escritas no seu Mac em nove idiomas, inclusive nórdicos: sem bot na chamada, sem conta e a primeira reunião é grátis',
    ja: 'Mac 上で作成される会議ノート。北欧の言語を含む 9 言語に対応し、通話にボットは参加せず、アカウントも不要で、最初の会議は無料',
    zh: '在 Mac 上生成的会议笔记，支持包括北欧语言在内的九种语言：无机器人加入通话，无需账户，首次会议免费',
    ar: 'ملاحظات اجتماعات تُكتب على جهاز Mac بتسع لغات منها اللغات الإسكندنافية: لا يدخل روبوت المكالمة، ولا حساب، والاجتماع الأول مجاني',
    ko: 'Mac에서 작성되는 회의 노트. 북유럽 언어를 포함한 9개 언어를 지원하며, 통화에 봇이 들어오지 않고 계정이 필요 없으며 첫 회의는 무료',
  },
  reviewSlug: 'prokoll-review',
  pqReview: { date: '2026-12-29', version: '0.6.6', versionSourceUrl: 'https://prokoll.com/download/latest?lang=en' },
  // Comparison attributes from prokoll.com on 2026-12-29; a missing key = not stated there, never false.
  // realtime: how-it-works says the transcript appears as people talk; the notes themselves are written after the meeting ends.
  compare: { languages: 9, realtime: true, speakerLabels: true },
  verdict: 'Best for Apple silicon Mac users on macOS 15 or later who want private meeting notes in English, Swedish, Norwegian, Danish, Finnish, German, French, Dutch or Spanish; limited by one language per meeting, notes written only after the meeting ends, a 16 GB memory minimum, a yearly licence after the first free meeting and closed source.',
  founderReviewedDate: '2026-12-30',
  founder: {
    who: {
      en: "Therese Anhammer, co-founder of Loheden AI Solutions",
      de: "Therese Anhammer, Mitgründerin von Loheden AI Solutions",
      fr: "Therese Anhammer, cofondatrice de Loheden AI Solutions",
      es: "Therese Anhammer, cofundadora de Loheden AI Solutions",
      pt: "Therese Anhammer, cofundadora da Loheden AI Solutions",
      ja: "Therese Anhammer氏、Loheden AI Solutions共同創業者",
      zh: "Therese Anhammer，Loheden AI Solutions 联合创始人",
      ar: "Therese Anhammer، الشريكة المؤسِّسة لشركة Loheden AI Solutions",
      ko: "Therese Anhammer, Loheden AI Solutions 공동 창업자",
    },
    providedDate: '2026-12-30',
    why: {
      en: "My days are full of online meetings with clients and partners. I did not want my clients' plans, figures and ideas sent to a cloud service to be transcribed, however trusted the provider. So we built Prokoll for my meetings first. It records on the Mac, writes down who said what, and drafts the summary, the decisions and the action points. No part of the meeting leaves the Mac. It is a draft, so read it before you share it.",
      de: "Meine Tage sind voller Online-Meetings mit Kunden und Partnern. Ich wollte nicht, dass die Pläne, Zahlen und Ideen meiner Kunden zum Transkribieren an einen Cloud-Dienst geschickt werden, so vertrauenswürdig der Anbieter auch sein mag. Also haben wir Prokoll zuerst für meine Meetings gebaut. Es nimmt auf dem Mac auf, hält fest, wer was gesagt hat, und entwirft die Zusammenfassung, die Beschlüsse und die Aufgaben. Kein Teil des Meetings verlässt den Mac. Es ist ein Entwurf, also lesen Sie ihn, bevor Sie ihn teilen.",
      fr: "Mes journées sont remplies de réunions en ligne avec des clients et des partenaires. Je ne voulais pas que les projets, les chiffres et les idées de mes clients soient envoyés à un service cloud pour être transcrits, aussi fiable que soit le fournisseur. Nous avons donc d’abord créé Prokoll pour mes réunions. Il enregistre sur le Mac, note qui a dit quoi et prépare le résumé, les décisions et les actions à mener. Aucune partie de la réunion ne quitte le Mac. C’est un brouillon : relisez-le avant de le partager.",
      es: "Mis días están llenos de reuniones en línea con clientes y socios. No quería que los planes, las cifras y las ideas de mis clientes se enviaran a un servicio en la nube para transcribirlos, por muy de confianza que fuera el proveedor. Así que creamos Prokoll primero para mis reuniones. Graba en el Mac, anota quién dijo qué y redacta el resumen, las decisiones y las tareas pendientes. Ninguna parte de la reunión sale del Mac. Es un borrador, así que léelo antes de compartirlo.",
      pt: "Meus dias são cheios de reuniões on-line com clientes e parceiros. Eu não queria que os planos, números e ideias dos meus clientes fossem enviados a um serviço na nuvem para serem transcritos, por mais confiável que fosse o provedor. Por isso criamos o Prokoll primeiro para as minhas reuniões. Ele grava no Mac, anota quem disse o quê e redige o resumo, as decisões e as tarefas. Nenhuma parte da reunião sai do Mac. É um rascunho, então leia antes de compartilhar.",
      ja: "私の毎日は、クライアントやパートナーとのオンライン会議でいっぱいです。どれほど信頼できる事業者でも、クライアントの計画や数字やアイデアが文字起こしのためにクラウドサービスへ送られるのは避けたいと思いました。そこで私たちは、まず私の会議のためにProkollを作りました。Mac上で録音し、誰が何を話したかを書き起こし、要約、決定事項、対応項目の下書きを作ります。会議のどの部分もMacの外には出ません。これは下書きですので、共有する前に目を通してください。",
      zh: "我的每一天都排满了与客户和合作伙伴的线上会议。无论服务商多么可信，我都不希望客户的计划、数字和想法被发送到云服务去转写。所以我们首先为我的会议做了 Prokoll。它在 Mac 上录音，记下谁说了什么，并起草摘要、决定和待办事项。会议的任何部分都不会离开 Mac。这只是草稿，所以分享之前请先读一遍。",
      ar: "أيامي مليئة باجتماعات عبر الإنترنت مع العملاء والشركاء. لم أرد أن تُرسل خطط عملائي وأرقامهم وأفكارهم إلى خدمة سحابية لتفريغها، مهما كان المزوّد موثوقًا. لذلك بنينا Prokoll لاجتماعاتي أولًا. يسجّل على جهاز Mac، ويدوّن من قال ماذا، ويصوغ الملخص والقرارات وبنود العمل. لا يغادر أي جزء من الاجتماع جهاز Mac. إنها مسودة، فاقرأها قبل أن تشاركها.",
      ko: "제 하루는 고객과 파트너와의 온라인 회의로 가득합니다. 제공업체가 아무리 믿을 만해도, 고객의 계획과 수치와 아이디어가 받아쓰기를 위해 클라우드 서비스로 보내지는 것은 원하지 않았습니다. 그래서 먼저 제 회의를 위해 Prokoll을 만들었습니다. Mac에서 녹음하고 누가 무엇을 말했는지 적은 뒤 요약, 결정 사항, 할 일의 초안을 작성합니다. 회의의 어떤 부분도 Mac 밖으로 나가지 않습니다. 초안이므로 공유하기 전에 읽어 보십시오.",
    },
    pullQuote: {
      en: "My days are full of online meetings with clients and partners. I did not want my clients' plans, figures and ideas sent to a cloud service to be transcribed, however trusted the provider. So we built Prokoll for my meetings first. It records on the Mac, writes down who said what, and drafts the summary, the decisions and the action points. No part of the meeting leaves the Mac. It is a draft, so read it before you share it.",
      de: "Meine Tage sind voller Online-Meetings mit Kunden und Partnern. Ich wollte nicht, dass die Pläne, Zahlen und Ideen meiner Kunden zum Transkribieren an einen Cloud-Dienst geschickt werden, so vertrauenswürdig der Anbieter auch sein mag. Also haben wir Prokoll zuerst für meine Meetings gebaut. Es nimmt auf dem Mac auf, hält fest, wer was gesagt hat, und entwirft die Zusammenfassung, die Beschlüsse und die Aufgaben. Kein Teil des Meetings verlässt den Mac. Es ist ein Entwurf, also lesen Sie ihn, bevor Sie ihn teilen.",
      fr: "Mes journées sont remplies de réunions en ligne avec des clients et des partenaires. Je ne voulais pas que les projets, les chiffres et les idées de mes clients soient envoyés à un service cloud pour être transcrits, aussi fiable que soit le fournisseur. Nous avons donc d’abord créé Prokoll pour mes réunions. Il enregistre sur le Mac, note qui a dit quoi et prépare le résumé, les décisions et les actions à mener. Aucune partie de la réunion ne quitte le Mac. C’est un brouillon : relisez-le avant de le partager.",
      es: "Mis días están llenos de reuniones en línea con clientes y socios. No quería que los planes, las cifras y las ideas de mis clientes se enviaran a un servicio en la nube para transcribirlos, por muy de confianza que fuera el proveedor. Así que creamos Prokoll primero para mis reuniones. Graba en el Mac, anota quién dijo qué y redacta el resumen, las decisiones y las tareas pendientes. Ninguna parte de la reunión sale del Mac. Es un borrador, así que léelo antes de compartirlo.",
      pt: "Meus dias são cheios de reuniões on-line com clientes e parceiros. Eu não queria que os planos, números e ideias dos meus clientes fossem enviados a um serviço na nuvem para serem transcritos, por mais confiável que fosse o provedor. Por isso criamos o Prokoll primeiro para as minhas reuniões. Ele grava no Mac, anota quem disse o quê e redige o resumo, as decisões e as tarefas. Nenhuma parte da reunião sai do Mac. É um rascunho, então leia antes de compartilhar.",
      ja: "私の毎日は、クライアントやパートナーとのオンライン会議でいっぱいです。どれほど信頼できる事業者でも、クライアントの計画や数字やアイデアが文字起こしのためにクラウドサービスへ送られるのは避けたいと思いました。そこで私たちは、まず私の会議のためにProkollを作りました。Mac上で録音し、誰が何を話したかを書き起こし、要約、決定事項、対応項目の下書きを作ります。会議のどの部分もMacの外には出ません。これは下書きですので、共有する前に目を通してください。",
      zh: "我的每一天都排满了与客户和合作伙伴的线上会议。无论服务商多么可信，我都不希望客户的计划、数字和想法被发送到云服务去转写。所以我们首先为我的会议做了 Prokoll。它在 Mac 上录音，记下谁说了什么，并起草摘要、决定和待办事项。会议的任何部分都不会离开 Mac。这只是草稿，所以分享之前请先读一遍。",
      ar: "أيامي مليئة باجتماعات عبر الإنترنت مع العملاء والشركاء. لم أرد أن تُرسل خطط عملائي وأرقامهم وأفكارهم إلى خدمة سحابية لتفريغها، مهما كان المزوّد موثوقًا. لذلك بنينا Prokoll لاجتماعاتي أولًا. يسجّل على جهاز Mac، ويدوّن من قال ماذا، ويصوغ الملخص والقرارات وبنود العمل. لا يغادر أي جزء من الاجتماع جهاز Mac. إنها مسودة، فاقرأها قبل أن تشاركها.",
      ko: "제 하루는 고객과 파트너와의 온라인 회의로 가득합니다. 제공업체가 아무리 믿을 만해도, 고객의 계획과 수치와 아이디어가 받아쓰기를 위해 클라우드 서비스로 보내지는 것은 원하지 않았습니다. 그래서 먼저 제 회의를 위해 Prokoll을 만들었습니다. Mac에서 녹음하고 누가 무엇을 말했는지 적은 뒤 요약, 결정 사항, 할 일의 초안을 작성합니다. 회의의 어떤 부분도 Mac 밖으로 나가지 않습니다. 초안이므로 공유하기 전에 읽어 보십시오.",
    },
    fullQuote: {
      en: ["My days are full of online meetings with clients and partners. I did not want my clients' plans, figures and ideas sent to a cloud service to be transcribed, however trusted the provider. So we built Prokoll for my meetings first. It records on the Mac, writes down who said what, and drafts the summary, the decisions and the action points. No part of the meeting leaves the Mac. It is a draft, so read it before you share it."],
      de: ["Meine Tage sind voller Online-Meetings mit Kunden und Partnern. Ich wollte nicht, dass die Pläne, Zahlen und Ideen meiner Kunden zum Transkribieren an einen Cloud-Dienst geschickt werden, so vertrauenswürdig der Anbieter auch sein mag. Also haben wir Prokoll zuerst für meine Meetings gebaut. Es nimmt auf dem Mac auf, hält fest, wer was gesagt hat, und entwirft die Zusammenfassung, die Beschlüsse und die Aufgaben. Kein Teil des Meetings verlässt den Mac. Es ist ein Entwurf, also lesen Sie ihn, bevor Sie ihn teilen."],
      fr: ["Mes journées sont remplies de réunions en ligne avec des clients et des partenaires. Je ne voulais pas que les projets, les chiffres et les idées de mes clients soient envoyés à un service cloud pour être transcrits, aussi fiable que soit le fournisseur. Nous avons donc d’abord créé Prokoll pour mes réunions. Il enregistre sur le Mac, note qui a dit quoi et prépare le résumé, les décisions et les actions à mener. Aucune partie de la réunion ne quitte le Mac. C’est un brouillon : relisez-le avant de le partager."],
      es: ["Mis días están llenos de reuniones en línea con clientes y socios. No quería que los planes, las cifras y las ideas de mis clientes se enviaran a un servicio en la nube para transcribirlos, por muy de confianza que fuera el proveedor. Así que creamos Prokoll primero para mis reuniones. Graba en el Mac, anota quién dijo qué y redacta el resumen, las decisiones y las tareas pendientes. Ninguna parte de la reunión sale del Mac. Es un borrador, así que léelo antes de compartirlo."],
      pt: ["Meus dias são cheios de reuniões on-line com clientes e parceiros. Eu não queria que os planos, números e ideias dos meus clientes fossem enviados a um serviço na nuvem para serem transcritos, por mais confiável que fosse o provedor. Por isso criamos o Prokoll primeiro para as minhas reuniões. Ele grava no Mac, anota quem disse o quê e redige o resumo, as decisões e as tarefas. Nenhuma parte da reunião sai do Mac. É um rascunho, então leia antes de compartilhar."],
      ja: ["私の毎日は、クライアントやパートナーとのオンライン会議でいっぱいです。どれほど信頼できる事業者でも、クライアントの計画や数字やアイデアが文字起こしのためにクラウドサービスへ送られるのは避けたいと思いました。そこで私たちは、まず私の会議のためにProkollを作りました。Mac上で録音し、誰が何を話したかを書き起こし、要約、決定事項、対応項目の下書きを作ります。会議のどの部分もMacの外には出ません。これは下書きですので、共有する前に目を通してください。"],
      zh: ["我的每一天都排满了与客户和合作伙伴的线上会议。无论服务商多么可信，我都不希望客户的计划、数字和想法被发送到云服务去转写。所以我们首先为我的会议做了 Prokoll。它在 Mac 上录音，记下谁说了什么，并起草摘要、决定和待办事项。会议的任何部分都不会离开 Mac。这只是草稿，所以分享之前请先读一遍。"],
      ar: ["أيامي مليئة باجتماعات عبر الإنترنت مع العملاء والشركاء. لم أرد أن تُرسل خطط عملائي وأرقامهم وأفكارهم إلى خدمة سحابية لتفريغها، مهما كان المزوّد موثوقًا. لذلك بنينا Prokoll لاجتماعاتي أولًا. يسجّل على جهاز Mac، ويدوّن من قال ماذا، ويصوغ الملخص والقرارات وبنود العمل. لا يغادر أي جزء من الاجتماع جهاز Mac. إنها مسودة، فاقرأها قبل أن تشاركها."],
      ko: ["제 하루는 고객과 파트너와의 온라인 회의로 가득합니다. 제공업체가 아무리 믿을 만해도, 고객의 계획과 수치와 아이디어가 받아쓰기를 위해 클라우드 서비스로 보내지는 것은 원하지 않았습니다. 그래서 먼저 제 회의를 위해 Prokoll을 만들었습니다. Mac에서 녹음하고 누가 무엇을 말했는지 적은 뒤 요약, 결정 사항, 할 일의 초안을 작성합니다. 회의의 어떤 부분도 Mac 밖으로 나가지 않습니다. 초안이므로 공유하기 전에 읽어 보십시오."],
    },
  },
  lastVerifiedDate: '2026-12-30',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://prokoll.com/download/latest?lang=en',
}
