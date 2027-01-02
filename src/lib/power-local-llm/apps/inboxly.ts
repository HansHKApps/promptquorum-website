// Local AI App Directory — Inboxly by ActNow: Mac mail client (beta) that sorts, searches, summarises, translates and drafts with AI models that run on the Mac by default (layer: desktop mail client with on-device AI)
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: inboxly-review. 2026-12-28: the maker (York, ActNow, relayed by the owner) sent no corrections for Inboxly; founder-reviewed on the owner's instruction. Re-checked 2026-12-28: 0.1.0-beta.15 (Dec 20, 2026) is still the newest changelog entry.
// Sources read 2026-12-22 (actnow.dev, fetched directly): /inboxly (home, "0.1.0-beta.15", Dec 20, 2026), /inboxly/changelog (0.1.0-beta.1 Oct 23, 2026 to beta.15 Dec 20, 2026), /pricing, /download/inboxly,
//   /docs/inboxly + /accounts-and-mail + /local-ai-and-search + /shortcuts-and-faq, /docs/installation, /docs/privacy-and-models, /help/activation, /legal/privacy ("Last updated: December 18, 2026"),
//   /legal/terms ("Last updated: November 17, 2026"), /legal/refunds.
// Notes:
// - Locality 'hybrid' (local by default): the home page, docs and privacy policy say sorting, search by meaning, summaries, translation and drafts run on models on the Mac (Apple Intelligence, Apple's translation, or the shared ActNow models Qwen3 4B /
//   Qwen3.5 2B and EmbeddingGemma 2) and that by default mail goes only between the Mac and the mail servers. Optional remote model, off by default: the changelog for 0.1.0-beta.14 (Dec 20, 2026) says Settings > Intelligence "can use a remote model such as DeepSeek instead of on-device AI", only with explicit
//   consent, API keys only in the macOS Keychain, sign-in codes and links not sent, "switch back to local at any time". Re-read 2027-01-01: the home page, docs and privacy policy ("Last updated: January 1, 2027") now describe it too.
//   Developer mode (off by default): an AI agent the user connects reads mail over MCP and its content goes to that agent's provider (home FAQ, changelog 0.1.0-beta.5).
// - Mail access: app password or authorization code per provider over IMAP/SMTP, direct from the Mac to the mail servers; no OAuth, Outlook/Exchange "not supported yet". Docs: "Inboxly never routes your mail through ActNow servers."
//   Where the app passwords are stored is not stated on the pages read (the docs list Keychain items "under the app's name, plus ActNow for shared credentials"). Network traffic was not inspected by PromptQuorum.
// - Network besides mail servers (privacy policy + home, re-read 2027-01-01): model downloads (Hugging Face / hf-mirror.com), daily update check, trial and licence checks with actnow.dev (code, app version, Mac name, model identifier, macOS version, one-way hashed hardware ID, about weekly);
//   company logos from the companies' own sites and remote images in trusted mail (can be switched off); finding the servers of an unfamiliar provider; one-click unsubscribe. The policy says no usage statistics or crash reports by itself; Inboxly sends actnow.dev a hashed computer identifier for trial and licence; diagnostics only when sent by the user, with personal details removed.
// - Distribution: signed and Apple-notarized DMG ; /docs/installation and /download/inboxly (read 2027-01-01) both ask for a free ActNow account to download, the app itself has no sign-in. 0.1.0-beta.15, macOS 15 or later, Apple silicon only. English and Simplified Chinese interface.
// - Price: 15-day free trial per Mac (nothing to enter), then one-time licence, updates included, no subscription: $8.99 (2 Macs) or $11.99 (3 Macs), read 2027-01-01 on actnow.dev/pricing (introductory price ended 2026-12-31, maker correction); 14-day refund. USD as printed
//   ("in US dollars", terms). Seller named in terms/refunds: "ActionNow, LLC". Licence: proprietary ("licensed, not sold"); no public source repository (the open-source ActNow apps are AudioSmith and VoxtMini).
// - HQ: UNSET. Terms and refund policy name ActionNow, LLC but no country, address or governing law; privacy policy names no controller address; footer says only "© 2026 ActNow". Ask Hans.
// - Compare: privateDocs (searches the user's own mail), citations (Ask your mailbox cites the messages it read; Today's brief links each line to its mail). Other segment attributes not stated = left out.
// Last upstream update: 2026-12-20 (0.1.0-beta.15, changelog; re-checked 2026-12-28) -> 8 days before today, NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'inboxly',
  name: 'Inboxly',
  categories: ['writing-email', 'local-search', 'translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local by default per the maker (models on the Mac, mail never passes through ActNow servers); an optional remote model such as DeepSeek is off by default and needs explicit consent
  platforms: ['mac'], // macOS 15 or later, Apple silicon only
  worksWith: ['Apple Intelligence', 'Qwen3', 'EmbeddingGemma', 'Gmail', 'iCloud', 'IMAP', 'MCP'], // home/docs: Apple Intelligence or shared ActNow models (Qwen3, EmbeddingGemma 2); Gmail, iCloud, QQ Mail, 163 and any IMAP account; Developer mode lets agents use mail over MCP (changelog 0.1.0-beta.5)
  engine: 'builtin', // ships/downloads its own on-device models (shared ActNow model library) and can use Apple Intelligence; optional remote model, off by default
  license: 'Proprietary (closed source)', // terms: "These apps are licensed, not sold"; no public repository
  price: 'paid', // 15-day free trial, then one-time purchase ($8.99 for 2 Macs, $11.99 for 3 Macs), updates included
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // docs: Apple silicon, macOS 15+; 16 GB recommended for the writing model, "8 GB works with the lighter one"; about 1.3 GB for search by meaning plus 2.3 GB for the writing model
  stars: null, // no public source repository
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'actnow.dev/inboxly',
  storeLinks: {
    web: 'https://actnow.dev/inboxly',
  },
  installEffort: 'installer',
  installEvidence: 'actnow.dev/docs/installation (read 2026-12-22): "Open the downloaded .dmg and drag the app into Applications"; "All official ActNow builds are signed with our Apple Developer ID and notarized by Apple"; macOS 15 or later on Apple silicon (M1 or later); version 0.1.0-beta.15 on actnow.dev/inboxly. Read 2027-01-01: docs and download page ask for a free ActNow account to download; the app has no sign-in.',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://actnow.dev/inboxly/changelog',
  pqReview: { date: '2027-01-01', version: '0.1.0-beta.15', versionSourceUrl: 'https://actnow.dev/inboxly/changelog' },
  tagline: {
    en: 'Mac mail app (beta) that puts every account in one inbox and sorts, searches, summarises and drafts with AI models that, according to the maker, run on the Mac; an optional remote model is off by default',
    de: 'Mac-Mail-App (Beta), die alle Konten in einem Posteingang bündelt und mit KI-Modellen sortiert, durchsucht, zusammenfasst und Antworten entwirft; laut Hersteller laufen die Modelle auf dem Mac, ein optionales Remote-Modell ist standardmäßig ausgeschaltet',
    fr: 'Appli de messagerie Mac (bêta) qui réunit tous les comptes dans une boîte et trie, recherche, résume et rédige avec des modèles d\u2019IA qui, selon l\u2019éditeur, s\u2019exécutent sur le Mac ; un modèle distant facultatif est désactivé par défaut',
    ja: 'すべてのアカウントを1つの受信箱にまとめ、仕分け・検索・要約・返信下書きをAIモデルで行うMacメールアプリ（ベータ）。メーカーによるとモデルはMac上で動作し、任意のリモートモデルは標準でオフです',
    zh: '把所有账户集中到一个收件箱、用 AI 模型分类、搜索、总结并起草回复的 Mac 邮件应用（测试版）；据开发方介绍，模型在 Mac 上运行，可选的远程模型默认关闭',
    es: 'App de correo para Mac (beta) que reúne todas las cuentas en una bandeja y ordena, busca, resume y redacta con modelos de IA que, según el desarrollador, se ejecutan en el Mac; un modelo remoto opcional está desactivado por defecto',
    pt: 'App de e-mail para Mac (beta) que reúne todas as contas em uma caixa de entrada e organiza, busca, resume e redige com modelos de IA que, segundo o desenvolvedor, rodam no Mac; um modelo remoto opcional vem desativado por padrão',
    ar: 'تطبيق بريد لـ Mac (نسخة تجريبية) يجمع كل الحسابات في صندوق واحد ويرتّب ويبحث ويلخّص ويصيغ الردود بنماذج ذكاء اصطناعي تعمل على الـ Mac بحسب المطوّر؛ والنموذج البعيد الاختياري معطّل افتراضيًا',
    ko: '모든 계정을 하나의 받은편지함에 모아 AI 모델로 분류·검색·요약·답장 초안을 작성하는 Mac 메일 앱(베타)으로, 개발사에 따르면 모델은 Mac에서 실행되며 선택형 원격 모델은 기본적으로 꺼져 있습니다',
  },
  // Comparison attributes from the maker's pages on 2026-12-22: searches the user's own mail (privateDocs), cites the messages it read (citations); other segment attributes not stated = left out, never false.
  compare: { privateDocs: true, citations: true, emailTools: true, summarize: true, mcp: true },
  mcpSupport: true, // changelog 0.1.0-beta.5: Developer mode lets agents such as Codex or Claude work with your mail over MCP (off by default); not tested
  verdict: 'Best for Apple-silicon Mac users on macOS 15 or later who juggle several mail accounts (Gmail, iCloud, QQ Mail, 163 or any IMAP server) and want sorting, search by meaning, summaries and drafts from models that, per the maker, run on the Mac; limited by beta status, closed source, a one-time paid licence after a 15-day trial, app-password sign-in with no Outlook or Exchange yet, an initial model download of about 1.3 GB (2.3 GB more for the writing model), an optional remote model (off by default) that sends mail excerpts to the chosen provider, and no hands-on testing by PromptQuorum.',
  reviewSlug: 'inboxly-review',
  founderReviewedDate: '2027-01-01', // maker (York, ActNow): round 1 2026-12-28, price correction 2027-01-01 (current one-time prices; introductory price ended 2026-12-31)
  founderReviewDates: ['2026-12-28', '2027-01-01'],
  founder: {
    who: {
      en: "York, maker of Inboxly (ActNow)",
      de: "York, Entwickler von Inboxly (ActNow)",
      es: "York, desarrollador de Inboxly (ActNow)",
      fr: "York, développeur d’Inboxly (ActNow)",
      ja: "York氏、Inboxly開発者（ActNow）",
      zh: "York，Inboxly 开发者（ActNow）",
      pt: "York, desenvolvedor do Inboxly (ActNow)",
      ar: "York، مطوّر Inboxly ‏(ActNow)",
      ko: "York, Inboxly 개발자(ActNow)",
    },
    providedDate: '2026-12-29',
    why: {
      en: "Inboxly brings Gmail, iCloud and any IMAP account into one inbox and puts the mail that needs a reply first.",
      de: "Inboxly führt Gmail, iCloud und jedes IMAP-Konto in einem Posteingang zusammen und stellt die Mails, die eine Antwort brauchen, nach oben.",
      es: "Inboxly reúne Gmail, iCloud y cualquier cuenta IMAP en una sola bandeja y pone primero el correo que necesita respuesta.",
      fr: "Inboxly réunit Gmail, iCloud et tout compte IMAP dans une seule boîte de réception et place en tête les e-mails qui attendent une réponse.",
      ja: "Inboxlyは、Gmail、iCloud、そして任意のIMAPアカウントを1つの受信箱にまとめ、返信が必要なメールを先頭に表示します。",
      zh: "Inboxly 把 Gmail、iCloud 和任意 IMAP 账户汇集到一个收件箱，并把需要回复的邮件排在最前面。",
      pt: "O Inboxly reúne Gmail, iCloud e qualquer conta IMAP em uma única caixa de entrada e coloca em primeiro lugar os e-mails que precisam de resposta.",
      ar: "يجمع Inboxly حسابات Gmail وiCloud وأي حساب IMAP في صندوق وارد واحد، ويضع في المقدمة الرسائل التي تحتاج إلى ردّ.",
      ko: "Inboxly는 Gmail, iCloud 및 모든 IMAP 계정을 하나의 받은편지함에 모으고 답장이 필요한 메일을 맨 앞에 보여 줍니다.",
    },
    pullQuote: {
      en: "Inboxly brings Gmail, iCloud and any IMAP account into one inbox and puts the mail that needs a reply first.",
      de: "Inboxly führt Gmail, iCloud und jedes IMAP-Konto in einem Posteingang zusammen und stellt die Mails, die eine Antwort brauchen, nach oben.",
      es: "Inboxly reúne Gmail, iCloud y cualquier cuenta IMAP en una sola bandeja y pone primero el correo que necesita respuesta.",
      fr: "Inboxly réunit Gmail, iCloud et tout compte IMAP dans une seule boîte de réception et place en tête les e-mails qui attendent une réponse.",
      ja: "Inboxlyは、Gmail、iCloud、そして任意のIMAPアカウントを1つの受信箱にまとめ、返信が必要なメールを先頭に表示します。",
      zh: "Inboxly 把 Gmail、iCloud 和任意 IMAP 账户汇集到一个收件箱，并把需要回复的邮件排在最前面。",
      pt: "O Inboxly reúne Gmail, iCloud e qualquer conta IMAP em uma única caixa de entrada e coloca em primeiro lugar os e-mails que precisam de resposta.",
      ar: "يجمع Inboxly حسابات Gmail وiCloud وأي حساب IMAP في صندوق وارد واحد، ويضع في المقدمة الرسائل التي تحتاج إلى ردّ.",
      ko: "Inboxly는 Gmail, iCloud 및 모든 IMAP 계정을 하나의 받은편지함에 모으고 답장이 필요한 메일을 맨 앞에 보여 줍니다.",
    },
    fullQuote: {
      en: ["Inboxly brings Gmail, iCloud and any IMAP account into one inbox and puts the mail that needs a reply first. Its AI runs on your Mac by default. It is still in beta."],
      de: ["Inboxly führt Gmail, iCloud und jedes IMAP-Konto in einem Posteingang zusammen und stellt die Mails, die eine Antwort brauchen, nach oben. Die KI läuft standardmäßig auf Ihrem Mac. Die App befindet sich noch in der Beta."],
      es: ["Inboxly reúne Gmail, iCloud y cualquier cuenta IMAP en una sola bandeja y pone primero el correo que necesita respuesta. Su IA se ejecuta por defecto en tu Mac. Todavía está en beta."],
      fr: ["Inboxly réunit Gmail, iCloud et tout compte IMAP dans une seule boîte de réception et place en tête les e-mails qui attendent une réponse. Son IA s’exécute par défaut sur votre Mac. Elle est encore en bêta."],
      ja: ["Inboxlyは、Gmail、iCloud、そして任意のIMAPアカウントを1つの受信箱にまとめ、返信が必要なメールを先頭に表示します。AIは初期設定でMac上で動作します。現在はまだベータ版です。"],
      zh: ["Inboxly 把 Gmail、iCloud 和任意 IMAP 账户汇集到一个收件箱，并把需要回复的邮件排在最前面。它的 AI 默认在你的 Mac 上运行。目前仍处于测试阶段。"],
      pt: ["O Inboxly reúne Gmail, iCloud e qualquer conta IMAP em uma única caixa de entrada e coloca em primeiro lugar os e-mails que precisam de resposta. A IA roda por padrão no seu Mac. Ainda está em beta."],
      ar: ["يجمع Inboxly حسابات Gmail وiCloud وأي حساب IMAP في صندوق وارد واحد، ويضع في المقدمة الرسائل التي تحتاج إلى ردّ. ويعمل الذكاء الاصطناعي فيه على جهاز Mac لديك افتراضيًا. وما زال في مرحلة تجريبية."],
      ko: ["Inboxly는 Gmail, iCloud 및 모든 IMAP 계정을 하나의 받은편지함에 모으고 답장이 필요한 메일을 맨 앞에 보여 줍니다. AI는 기본적으로 사용자의 Mac에서 실행됩니다. 아직 베타 단계입니다."],
    },
  },
  lastVerifiedDate: '2027-01-01',
}
