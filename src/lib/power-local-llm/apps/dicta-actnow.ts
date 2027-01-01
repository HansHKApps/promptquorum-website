// Local AI App Directory — Dicta by ActNow (layer: Mac meeting notes, recording and file transcription with on-device models; paid one-time licence, 15-day trial).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: dicta-actnow-review. 2026-12-28: maker corrections (York, ActNow, relayed by the owner) applied: Dicta Recorder for iPhone is no longer a TestFlight beta, it is free on the App Store (iOS 17+); founder-reviewed on the owner's instruction.
// Slug note: several unrelated products are called Dicta (e.g. a Hebrew NLP lab, other apps); this tile is only the ActNow app at actnow.dev/dicta.
// Sources read 2026-12-22: actnow.dev/dicta (product page), actnow.dev/changelog, actnow.dev/download/dicta, actnow.dev/legal/privacy, actnow.dev/legal/dicta-recorder, actnow.dev/legal/terms.
// Notes:
// - Product page: "Every model runs on the Mac with MLX"; internet only for model downloads, pasted links, update checks and licence/trial checks. Agents (MCP) are optional: what an agent reads goes to that agent's AI provider.
// - Version 0.1.1 (stable, 2026-12-21) per product page and changelog; beta 0.1.2-beta.1 (2026-12-24) is on the changelog and the download page (read 2026-12-28); the review describes stable 0.1.1 and names the beta.
// - Closed source (terms: "licensed, not sold"; no Dicta repository). Price: one-time licence code, $8.99 (2 Macs) / $11.99 (3 Macs), read 2027-01-01 on actnow.dev/pricing (the introductory price ended 2026-12-31, maker correction); 15-day free trial per Mac; billed in USD via Stripe.
// - HQ flag left unset: privacy policy, Dicta Recorder policy and terms name no country or address (terms mention "ActionNow, LLC", no jurisdiction); footer says only "© 2026 ActNow".
// - Meeting recording: the product page describes what Dicta tells the user; it does not say whether other participants are notified. Review adds a consent note.
// Last upstream update: 2026-12-24 (changelog 0.1.2-beta.1; stable 0.1.1 on 2026-12-21) -> NOT stale (3-month rule). Re-read 2026-12-29: prices ($5.99 / $7.99 early-bird, $8.99 regular), versions and dates unchanged; no newer Dicta entry on the changelog.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dicta-actnow',
  name: 'Dicta (ActNow)',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // product page + privacy policy: transcription, speakers, summaries, chat and translation run on the Mac with MLX; optional Agents (MCP) hand text to the user's own agent program
  platforms: ['mac'], // macOS 15+ on Apple silicon; companion Dicta Recorder iPhone app (iOS 17+, free on the App Store, apps.apple.com/app/id6833270634 as of 2026-12-28) records and syncs to the Mac; not added to storeLinks (the Mac app is not in the App Store)
  worksWith: ['Whisper', 'MLX', 'Claude', 'Codex', 'Cursor'], // Whisper named on the product page; agents named for the optional MCP feature
  engine: 'builtin',
  license: 'Proprietary (closed source)', // terms: "licensed, not sold"; no public Dicta repository
  price: 'paid', // one-time licence code, 15-day free trial per Mac; actnow.dev/pricing, read 2027-01-01 ($8.99 / $11.99, 15-day trial)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // product page: 16 GB recommended, 8 GB works with lighter models; about 8 GB disk (5.6 GB lighter models)
  stars: null, // no public repository
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'actnow.dev/dicta',
  storeLinks: {
    web: 'https://actnow.dev/dicta',
  },
  installEffort: 'installer',
  installEvidence: 'actnow.dev/download/dicta checked 2026-12-22: Mac app (macOS 15+, Apple silicon) behind a free ActNow account sign-in; file type not visible without signing in; privacy policy says the apps check actnow.dev daily for updates, so updates arrive in-app; models download after install.',
  compare: { languages: 99, realtime: true, speakerLabels: true }, // product page: multilingual transcription covers 99 languages; live captions; speaker identification (2026-12-22)
  lastUpstreamUpdate: '2026-12-24', // changelog 2026-12-28: 0.1.2-beta.1 on 2026-12-24; stable 0.1.1 on 2026-12-21
  lastUpstreamUpdateSource: 'https://actnow.dev/changelog',
  pqReview: { date: '2027-01-01', version: '0.1.1', versionSourceUrl: 'https://actnow.dev/changelog' },
  tagline: {
    en: 'Paid one-time Mac app that records meetings, transcribes files and links and writes summaries with on-device models; Apple silicon only',
    de: 'Einmalig bezahlte Mac-App, die Meetings aufnimmt, Dateien und Links transkribiert und Zusammenfassungen mit Modellen auf dem Gerät schreibt; nur Apple Silicon',
    fr: 'Appli Mac payante, achat unique, qui enregistre les réunions, transcrit fichiers et liens et rédige des résumés avec des modèles sur l’appareil ; Apple Silicon uniquement',
    ja: '会議の録音、ファイルやリンクの文字起こし、要約を端末上のモデルで行う買い切りのMacアプリ。Apple Silicon専用',
    zh: '一次性付费的 Mac 应用，用设备端模型录制会议、转写文件和链接并生成摘要；仅限 Apple 芯片',
    es: 'App de pago único para Mac que graba reuniones, transcribe archivos y enlaces y escribe resúmenes con modelos en el dispositivo; solo Apple Silicon',
    pt: 'App pago uma única vez para Mac que grava reuniões, transcreve arquivos e links e escreve resumos com modelos no dispositivo; somente Apple Silicon',
    ar: 'تطبيق ماك بدفعة واحدة يسجّل الاجتماعات وينسخ الملفات والروابط ويكتب الملخصات بنماذج على الجهاز؛ Apple Silicon فقط',
    ko: '회의 녹음, 파일·링크 변환, 요약을 기기 내 모델로 처리하는 일회성 결제 Mac 앱. Apple Silicon 전용',
  },
  reviewSlug: 'dicta-actnow-review',
  founderReviewedDate: '2027-01-01', // maker (York, ActNow): round 1 2026-12-28, price correction 2027-01-01 (current one-time prices; introductory price ended 2026-12-31)
  founderReviewDates: ['2026-12-28', '2027-01-01'],
  founder: {
    who: {
      en: "York, maker of Dicta (ActNow)",
      de: "York, Entwickler von Dicta (ActNow)",
      es: "York, desarrollador de Dicta (ActNow)",
      fr: "York, développeur de Dicta (ActNow)",
      ja: "York氏、Dicta開発者（ActNow）",
      zh: "York，Dicta 开发者（ActNow）",
      pt: "York, desenvolvedor do Dicta (ActNow)",
      ar: "York، مطوّر Dicta ‏(ActNow)",
      ko: "York, Dicta 개발자(ActNow)",
    },
    providedDate: '2026-12-29',
    why: {
      en: "Dicta is for people who want a written record of a meeting without inviting a bot to the call.",
      de: "Dicta ist für Menschen, die ein schriftliches Protokoll ihrer Besprechung wollen, ohne einen Bot in den Call einzuladen.",
      es: "Dicta es para quienes quieren un registro escrito de una reunión sin invitar a un bot a la llamada.",
      fr: "Dicta s’adresse à ceux qui veulent un compte rendu écrit d’une réunion sans inviter un bot à l’appel.",
      ja: "Dictaは、通話にボットを招かずに会議の文字記録を残したい人のためのアプリです。",
      zh: "Dicta 适合想要留下会议文字记录、又不想邀请机器人加入通话的人。",
      pt: "O Dicta é para quem quer um registro escrito de uma reunião sem convidar um bot para a chamada.",
      ar: "Dicta موجَّه لمن يريد سجلًا مكتوبًا للاجتماع دون دعوة روبوت إلى المكالمة.",
      ko: "Dicta는 통화에 봇을 초대하지 않고 회의 기록을 글로 남기고 싶은 분들을 위한 앱입니다.",
    },
    pullQuote: {
      en: "Dicta is for people who want a written record of a meeting without inviting a bot to the call.",
      de: "Dicta ist für Menschen, die ein schriftliches Protokoll ihrer Besprechung wollen, ohne einen Bot in den Call einzuladen.",
      es: "Dicta es para quienes quieren un registro escrito de una reunión sin invitar a un bot a la llamada.",
      fr: "Dicta s’adresse à ceux qui veulent un compte rendu écrit d’une réunion sans inviter un bot à l’appel.",
      ja: "Dictaは、通話にボットを招かずに会議の文字記録を残したい人のためのアプリです。",
      zh: "Dicta 适合想要留下会议文字记录、又不想邀请机器人加入通话的人。",
      pt: "O Dicta é para quem quer um registro escrito de uma reunião sem convidar um bot para a chamada.",
      ar: "Dicta موجَّه لمن يريد سجلًا مكتوبًا للاجتماع دون دعوة روبوت إلى المكالمة.",
      ko: "Dicta는 통화에 봇을 초대하지 않고 회의 기록을 글로 남기고 싶은 분들을 위한 앱입니다.",
    },
    fullQuote: {
      en: ["Dicta is for people who want a written record of a meeting without inviting a bot to the call. It transcribes, tells speakers apart and writes the summary with models that run on the Mac. You try it for 15 days, then buy it once; there is no subscription."],
      de: ["Dicta ist für Menschen, die ein schriftliches Protokoll ihrer Besprechung wollen, ohne einen Bot in den Call einzuladen. Die App transkribiert, unterscheidet die Sprechenden und schreibt die Zusammenfassung mit Modellen, die auf dem Mac laufen. Sie testen 15 Tage lang und kaufen dann einmalig; es gibt kein Abo."],
      es: ["Dicta es para quienes quieren un registro escrito de una reunión sin invitar a un bot a la llamada. Transcribe, distingue a los participantes y escribe el resumen con modelos que se ejecutan en el Mac. Lo pruebas durante 15 días y luego lo compras una sola vez; no hay suscripción."],
      fr: ["Dicta s’adresse à ceux qui veulent un compte rendu écrit d’une réunion sans inviter un bot à l’appel. Elle transcrit, distingue les intervenants et rédige le résumé avec des modèles qui tournent sur le Mac. Vous l’essayez pendant 15 jours, puis vous l’achetez une seule fois ; il n’y a pas d’abonnement."],
      ja: ["Dictaは、通話にボットを招かずに会議の文字記録を残したい人のためのアプリです。文字起こし、話者の区別、要約の作成を、Mac上で動作するモデルで行います。15日間お試しいただき、その後は買い切りで購入できます。サブスクリプションはありません。"],
      zh: ["Dicta 适合想要留下会议文字记录、又不想邀请机器人加入通话的人。它用在 Mac 上运行的模型完成转写、区分说话人并生成摘要。你可以先试用 15 天，之后一次性买断，没有订阅。"],
      pt: ["O Dicta é para quem quer um registro escrito de uma reunião sem convidar um bot para a chamada. Ele transcreve, distingue os falantes e escreve o resumo com modelos que rodam no Mac. Você testa por 15 dias e depois compra uma única vez; não há assinatura."],
      ar: ["Dicta موجَّه لمن يريد سجلًا مكتوبًا للاجتماع دون دعوة روبوت إلى المكالمة. يفرّغ الصوت نصًّا، ويميّز بين المتحدثين، ويكتب الملخص بنماذج تعمل على جهاز Mac. تجرّبه 15 يومًا ثم تشتريه مرة واحدة؛ ولا يوجد اشتراك."],
      ko: ["Dicta는 통화에 봇을 초대하지 않고 회의 기록을 글로 남기고 싶은 분들을 위한 앱입니다. Mac에서 실행되는 모델로 받아쓰기, 화자 구분, 요약 작성을 처리합니다. 15일 동안 사용해 본 뒤 한 번만 구매하시면 되며, 구독은 없습니다."],
    },
  },
  lastVerifiedDate: '2027-01-01',
}
