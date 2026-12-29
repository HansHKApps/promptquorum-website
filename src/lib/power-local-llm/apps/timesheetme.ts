// Local AI App Directory — TimesheetMe: automatic timesheet app for Mac and Windows with a built-in fine-tuned 1.2B model that runs on the user's own computer (layer: desktop, personal assistants)
// Added 2026-12-29 after an email from the maker to hello@promptquorum.com (sent from the product address). Founder badge + maker note added 2026-12-29 (maker approved the review by email). Fact file: docs/name-search-facts/timesheetme.md. No hands-on test.
// Facts read 2026-12-29 from timesheetme.com (home, /download, /pricing, /local-ai-timesheet, /security, /about, /privacy-policy updated 2026-12-17, /terms updated 2026-11-11,
// /timesheetme-works-seamlessly-on-pc-mac, /timesheet-app-mac, /dayflow-alternative) and the Hugging Face model repo TimesheetMe/timesheetme-lfm2.5-1.2b-release (README, LICENSE, file tree; repo last modified 2026-12-08).
// Locality: site, security page, privacy policy and terms all say screenshots, activity data and timesheets are processed and stored on the user's computer by a model that runs there, with nothing sent to a cloud AI provider;
// the model file is downloaded once on first launch from Hugging Face. Data leaves only for update checks, an optional calendar and optional Pro sync of timesheet entries (never screenshots). Engine 'builtin': the model ships inside the app
// and its licence allows use only inside the app (not Ollama, LM Studio, llama.cpp or other software), so `worksWith` lists only the integrations the maker names.
// Model: fine-tune of LiquidAI LFM2.5-1.2B-Instruct, GGUF Q4_K_M, 730,898,464 bytes (731 MB); the maker's own accuracy figures on held-out synthetic personas are in the review (not tested here).
// Price (USD, pricing page, excl. taxes): Free $0 for 1 customer; Pro $9.95/month; Enterprise on request. Closed source per the maker's email and the terms (no reverse engineering, no extraction of AI models).
// Install: Windows TimesheetMe.msix (259,852,668 bytes) and Mac TimesheetMe.zip (248,311,660 bytes), both linked from /download and both Last-Modified 2026-12-23 on the maker's update host (HTTP HEAD 2026-12-29).
// Version: the maker publishes no version number anywhere (download page, blog, update host). So pqReview is left unset and the review says so (same as remynd).
// Last upstream update: 2026-12-23 = Last-Modified of the current Mac and Windows installers behind timesheetme.com/download (HTTP HEAD 2026-12-29); the HF model repo was updated 2026-12-08. -> NOT stale (3-month rule).
// HQ CA: the terms (updated 2026-11-11, section 12) say they are governed by the laws of the Province of Quebec and the federal laws of Canada, with the courts of the judicial district of Montreal; no imprint, company name or address found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'timesheetme',
  name: 'TimesheetMe',
  categories: ['personal-assistants'],
  interfaces: ['desktop'],
  locality: 'local', // site, security page, policy and terms: capture, OCR, the model and the timesheets stay on the computer; downloads, update checks, an optional calendar and optional Pro sync (entries only) are the data paths that leave it
  platforms: ['mac', 'win'], // macOS (optimized for Apple Silicon) and Windows; "Is there a Linux version? Not yet" (maker FAQ)
  worksWith: ['Clockify', 'Toggl Track', 'Harvest', 'FreshBooks', 'Todoist', 'Google Calendar', 'Microsoft 365'], // integrations named on the pricing page and in the privacy policy; the model itself runs only inside the app
  engine: 'builtin', // the fine-tuned model is downloaded by the app on first launch and run by it; its licence rules out other software
  license: 'Proprietary (closed source)', // maker email: closed source; terms bar reverse engineering and extracting the AI models
  price: 'freemium', // Free $0 for 1 customer; Pro $9.95/month; Enterprise on request (pricing page, 2026-12-29)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // "Runs on CPU only, entry-level GPUs or base MacBook Air models" (download page); no RAM figure stated; a GPU adds speed and, from 12 GB of video memory, software detection
  stars: null, // closed source, no public repository
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['docs'],
  url: 'timesheetme.com',
  storeLinks: {
    web: 'https://timesheetme.com',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-29 timesheetme.com/download linked a Windows TimesheetMe.msix (260 MB, Last-Modified 2026-12-23) and a Mac TimesheetMe.zip (248 MB, Last-Modified 2026-12-23) on the maker\'s update host; the page says to open the .zip and move TimesheetMe to Applications (Mac) or open the .msix and click Install (Windows), then allow Screen Recording on a Mac. The model downloads on first launch.',
  tagline: {
    en: 'Closed-source Mac and Windows app that drafts client and project timesheet entries from periodic screenshots with a built-in 1.2B model that runs on your own computer, on the CPU alone if needed',
    de: 'Closed-Source-App für Mac und Windows, die aus regelmäßigen Bildschirmfotos Zeiteinträge nach Kunde und Projekt entwirft, mit einem eingebauten 1.2B-Modell, das auf Ihrem eigenen Computer läuft, bei Bedarf allein auf der CPU',
    fr: 'Application propriétaire pour Mac et Windows qui prépare des entrées de feuille de temps par client et par projet à partir de captures d’écran périodiques, avec un modèle 1.2B intégré qui s’exécute sur votre propre ordinateur, au besoin sur le seul processeur',
    ja: 'MacとWindows向けのクローズドソースのアプリ。定期的なスクリーンショットから顧客・プロジェクト別のタイムシート項目の下書きを、お使いのコンピューター上で動く内蔵の1.2Bモデルで作成し、必要ならCPUだけでも動作します',
    zh: '适用于 Mac 和 Windows 的闭源应用，根据定期截屏，用内置的、在你自己电脑上运行的 1.2B 模型起草按客户和项目划分的工时条目，必要时仅用 CPU 即可运行',
    es: 'App de código cerrado para Mac y Windows que redacta entradas de hoja de horas por cliente y proyecto a partir de capturas de pantalla periódicas, con un modelo 1.2B integrado que se ejecuta en tu propio equipo, solo con la CPU si hace falta',
    pt: 'App de código fechado para Mac e Windows que redige lançamentos de planilha de horas por cliente e projeto a partir de capturas de tela periódicas, com um modelo 1.2B integrado que roda no seu próprio computador, apenas na CPU se for preciso',
    ar: 'تطبيق مغلق المصدر لنظامي Mac وWindows يُعدّ مسودات إدخالات سجل الساعات حسب العميل والمشروع من لقطات شاشة دورية، بنموذج 1.2B مدمج يعمل على حاسوبك الخاص، وعلى المعالج وحده عند الحاجة',
    ko: 'Mac과 Windows용 비공개 소스 앱으로, 주기적인 스크린샷에서 고객·프로젝트별 근무 시간 기록 초안을 내 컴퓨터에서 실행되는 내장 1.2B 모델로 작성하며, 필요하면 CPU만으로도 동작합니다',
  },
  hqCountry: 'CA',
  hqCountrySource: 'https://timesheetme.com/terms/', // section 12: governed by the laws of the Province of Quebec, courts of the judicial district of Montreal
  // Comparison attributes (personal-assistants segment): from the site and the model card on 2026-12-29; a missing key = not stated, never false.
  compare: { localLlm: true },
  reviewSlug: 'timesheetme-review',
  verdict: 'Best for Mac or Windows users who bill by the hour and want timesheet entries drafted by a model built into the app, with one customer free; limited by closed source, a model licensed only for use inside the app, a paid Pro plan for more customers, and accuracy figures the maker measured itself on synthetic data that PromptQuorum did not test.',
  founderReviewedDate: '2026-12-29', // maker wrote back the same day that the review is fair and clear and asked for the badge (first round, explicit approval)
  founder: {
    who: {
      en: "Chris Ellwood, maker of TimesheetMe",
      de: "Chris Ellwood, Entwickler von TimesheetMe",
      fr: "Chris Ellwood, développeur de TimesheetMe",
      es: "Chris Ellwood, desarrollador de TimesheetMe",
      pt: "Chris Ellwood, desenvolvedor do TimesheetMe",
      ja: "Chris Ellwood氏、TimesheetMe開発者",
      zh: "Chris Ellwood，TimesheetMe 开发者",
      ar: "Chris Ellwood، مطوّر TimesheetMe",
      ko: "Chris Ellwood, TimesheetMe 개발자",
    },
    providedDate: '2026-12-29',
    why: {
      en: "I bill by the hour and I always forget to start timers. So I made an app with no timer. It looks at my screen and writes the timesheet, and nothing goes to a cloud.",
      de: "Ich rechne nach Stunden ab und vergesse immer, den Timer zu starten. Also habe ich eine App ohne Timer gebaut. Sie sieht auf meinen Bildschirm und schreibt den Stundenzettel, und nichts geht in eine Cloud.",
      fr: "Je facture à l’heure et j’oublie toujours de lancer un chronomètre. J’ai donc créé une application sans chronomètre. Elle regarde mon écran et rédige la feuille de temps, et rien ne part dans un cloud.",
      es: "Facturo por horas y siempre me olvido de poner en marcha el temporizador. Así que hice una app sin temporizador. Mira mi pantalla y redacta la hoja de horas, y nada va a ninguna nube.",
      pt: "Eu cobro por hora e sempre esqueço de iniciar o cronômetro. Então criei um app sem cronômetro. Ele olha para a minha tela e redige a planilha de horas, e nada vai para a nuvem.",
      ja: "私は時間単位で請求していますが、タイマーを 開始するのをいつも忘れてしまいます。そこでタイマーのないアプリを作りました。画面を見てタイムシートを書いてくれて、クラウドには何も送られません。",
      zh: "我按小时计费，却总是忘记启动计时器。所以我做了一款没有计时器的应用。它会查看我的屏幕并写出工时表，没有任何内容会上传到云端。",
      ar: "أحاسب عملائي بالساعة وأنسى دائمًا تشغيل المؤقّت. لذلك صنعتُ تطبيقًا بلا مؤقّت. يراقب شاشتي ويكتب سجل الساعات، ولا يذهب شيء إلى أي سحابة.",
      ko: "저는 시간 단위로 청구하는데 타이머 켜는 것을 늘 잊어버립니다. 그래서 타이머 없는 앱을 만들었습니다. 화면을 보고 근무 시간 기록을 작성해 주며, 클라우드로 나가는 것은 아무것도 없습니다.",
    },
    pullQuote: {
      en: "I bill by the hour and I always forget to start timers. So I made an app with no timer. It looks at my screen and writes the timesheet, and nothing goes to a cloud.",
      de: "Ich rechne nach Stunden ab und vergesse immer, den Timer zu starten. Also habe ich eine App ohne Timer gebaut. Sie sieht auf meinen Bildschirm und schreibt den Stundenzettel, und nichts geht in eine Cloud.",
      fr: "Je facture à l’heure et j’oublie toujours de lancer un chronomètre. J’ai donc créé une application sans chronomètre. Elle regarde mon écran et rédige la feuille de temps, et rien ne part dans un cloud.",
      es: "Facturo por horas y siempre me olvido de poner en marcha el temporizador. Así que hice una app sin temporizador. Mira mi pantalla y redacta la hoja de horas, y nada va a ninguna nube.",
      pt: "Eu cobro por hora e sempre esqueço de iniciar o cronômetro. Então criei um app sem cronômetro. Ele olha para a minha tela e redige a planilha de horas, e nada vai para a nuvem.",
      ja: "私は時間単位で請求していますが、タイマーを 開始するのをいつも忘れてしまいます。そこでタイマーのないアプリを作りました。画面を見てタイムシートを書いてくれて、クラウドには何も送られません。",
      zh: "我按小时计费，却总是忘记启动计时器。所以我做了一款没有计时器的应用。它会查看我的屏幕并写出工时表，没有任何内容会上传到云端。",
      ar: "أحاسب عملائي بالساعة وأنسى دائمًا تشغيل المؤقّت. لذلك صنعتُ تطبيقًا بلا مؤقّت. يراقب شاشتي ويكتب سجل الساعات، ولا يذهب شيء إلى أي سحابة.",
      ko: "저는 시간 단위로 청구하는데 타이머 켜는 것을 늘 잊어버립니다. 그래서 타이머 없는 앱을 만들었습니다. 화면을 보고 근무 시간 기록을 작성해 주며, 클라우드로 나가는 것은 아무것도 없습니다.",
    },
    fullQuote: {
      en: ["I bill by the hour and I always forget to start timers. So I made an app with no timer. It looks at my screen and writes the timesheet, and nothing goes to a cloud."],
      de: ["Ich rechne nach Stunden ab und vergesse immer, den Timer zu starten. Also habe ich eine App ohne Timer gebaut. Sie sieht auf meinen Bildschirm und schreibt den Stundenzettel, und nichts geht in eine Cloud."],
      fr: ["Je facture à l’heure et j’oublie toujours de lancer un chronomètre. J’ai donc créé une application sans chronomètre. Elle regarde mon écran et rédige la feuille de temps, et rien ne part dans un cloud."],
      es: ["Facturo por horas y siempre me olvido de poner en marcha el temporizador. Así que hice una app sin temporizador. Mira mi pantalla y redacta la hoja de horas, y nada va a ninguna nube."],
      pt: ["Eu cobro por hora e sempre esqueço de iniciar o cronômetro. Então criei um app sem cronômetro. Ele olha para a minha tela e redige a planilha de horas, e nada vai para a nuvem."],
      ja: ["私は時間単位で請求していますが、タイマーを 開始するのをいつも忘れてしまいます。そこでタイマーのないアプリを作りました。画面を見てタイムシートを書いてくれて、クラウドには何も送られません。"],
      zh: ["我按小时计费，却总是忘记启动计时器。所以我做了一款没有计时器的应用。它会查看我的屏幕并写出工时表，没有任何内容会上传到云端。"],
      ar: ["أحاسب عملائي بالساعة وأنسى دائمًا تشغيل المؤقّت. لذلك صنعتُ تطبيقًا بلا مؤقّت. يراقب شاشتي ويكتب سجل الساعات، ولا يذهب شيء إلى أي سحابة."],
      ko: ["저는 시간 단위로 청구하는데 타이머 켜는 것을 늘 잊어버립니다. 그래서 타이머 없는 앱을 만들었습니다. 화면을 보고 근무 시간 기록을 작성해 주며, 클라우드로 나가는 것은 아무것도 없습니다."],
    },
  },
  lastVerifiedDate: '2026-12-29',
  lastUpstreamUpdate: '2026-12-23', // Last-Modified of TimesheetMe.msix and TimesheetMe.zip (HTTP HEAD 2026-12-29); no version number published
  lastUpstreamUpdateSource: 'https://timesheetme.com/download/ (TimesheetMe.msix and TimesheetMe.zip, Last-Modified 2026-12-23)',
}
