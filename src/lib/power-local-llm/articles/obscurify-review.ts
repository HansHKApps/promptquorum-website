// Obscurify.ai Review: Anonymous AI Chat with an Optional Local Mode
// Slug: obscurify-review
// Companion to: librechat-review, lobechat-review, open-webui-review, big-agi-review, local-llm-chat-assistants-compared
// Sources: obscurify.ai (home, about, pricing, privacy, terms, android, changelog, Encrypted Mode page, Local Mode tutorial),
// github.com/Obscurify-ai and the Google Play listing (ai.obscurify.play), all checked 2026-12-18 — no hands-on use.
// Maker feedback received 2026-10-23 (name "Obscurify.ai", history CryptoTalks 2023 -> Obscurify.ai 2025, founder quote by
// Tony Davis): fromTheMaker section + founder badge. That review covered the October text only.
// Last upstream update 2026-12-16 (Android v0.8.78) => no stale warning (owner rule 2026-10-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-en.webp',
    title: 'Obscurify.ai Review: Anonymous AI Chat With an Optional Local Mode',
    seoTitle: 'Obscurify.ai Review: Anonymous AI Chat With a Local Mode',
    intro: 'Obscurify.ai is an AI chat service at [obscurify.ai](https://obscurify.ai) that calls itself "your VPN for AI": an account is a random 20-character code instead of an email address, and the site lists more than 300 cloud models. A Local Mode runs small open models inside the browser. This review reflects the website, its legal pages, the public GitHub code and the Google Play listing; PromptQuorum did not test the service hands-on.',
    metaDescription: 'Is Obscurify.ai safe? It asks for no email, but model providers see cloud prompts. Review of free chat, paid plans, Android app and local mode.',
    twitterDescription: 'Obscurify.ai review: anonymous AI chat on the web and Android. Who runs it, what it costs, what the privacy policy says is logged, and what stays unverified.',
    audience: 'People who want to use cloud AI models without an email or phone number, and who need to know what the sources confirm, what is only the operator\'s claim and what is unknown.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Obscurify.ai review',
    targetKeywords: [
      'obscurify review',
      'obscurify ai',
      'anonymous ai chat',
      'private ai chat no email',
      'run gguf models in browser',
      'ai chat paid with bitcoin monero',
      'obscurify vs librechat',
      'is obscurify safe',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai is an anonymous AI chat for the web and Android, run by the US company CryptoTalks LLC, that asks for no email or phone number.** Guests chat free, but cloud prompts still reach model providers, and some of those may keep them.',
    quickAnswerTop: {
      en: {
        question: 'Is Obscurify.ai safe to use, and is it free?',
        answer: 'Guest chat is free with limits. According to the privacy policy, readable prompts and replies are not stored, but the model provider receives the text. Neither was independently tested.',
        bullets: [
          'Guests get one model, DeepSeek V4 Flash, and 30 messages an hour.',
          'Do not send health or similarly sensitive data to a cloud model (the policy says so); for private text, Local Mode keeps the prompt on your device.',
          'The terms exclude the United Kingdom and users under 18.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Obscurify.ai?', anchor: 'what-is-obscurify' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Plans and Pricing', anchor: 'plans-and-pricing' },
      { label: 'Features and Local Mode', anchor: 'key-features' },
      { label: 'Safety, Privacy and Data Flow', anchor: 'privacy' },
      { label: 'From the Maker', anchor: 'from-the-maker' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai is a hosted AI chat that sells access to cloud models without asking who you are, with a browser mode that runs small open models on your own device.',
          },
          {
            type: 'plain-terms',
            text: 'You chat as a guest or create a 20-character code, add prepaid credit and pick a model. The model still has to read your prompt, so the route you choose matters.',
          },
        ],
        items: [
          'Reach: the site lists more than 300 models, including frontier and uncensored ones, behind one account.',
          'Operator: CryptoTalks LLC, a US company named in the privacy policy and terms.',
          'Privacy limit: web server logs keep IP address and browser details for 30 days; private sessions are logged without them.',
          'Code: the web client, Android app and voucher library are public; the code running the live server is not.',
          'Platforms: any browser, a Tor onion service, a Google Play app and a GitHub APK (0.8.78, updated 16 December 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the official website, its privacy policy and terms, the public GitHub repositories and the Google Play listing. It involved no hands-on use, traffic analysis or benchmarking.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'What Is Obscurify.ai?',
        content: [
          '**According to its website, Obscurify.ai sits between you and the model providers, removes identifying details such as your IP address from each request and forwards it under its own credentials.** You need no email, phone number, username or password. The account is a random 20-character code that you must save, because the service keeps only a scrambled copy and cannot recover it (older accounts have a 16-digit number).',
          'Local Mode runs small open GGUF models in the browser through llama.cpp compiled to WebAssembly, on the CPU. The site\'s tutorial puts the ceiling at about 3 billion parameters, text only, and reports about 4 tokens per second with Qwen 2.5 0.5B and about 1 with Llama 3.2 3B; these are the operator\'s figures. The tutorial says no network request leaves the tab while you chat.',
          '**The site says it is operated by CryptoTalks LLC in the United States and launched as CryptoTalks in November 2023.** The maker told PromptQuorum it was renamed Obscurify.ai in July 2025 and has been listed on Monerica since March 2024; PromptQuorum did not verify those two dates or check the company in a register. The GitHub repositories are newer: the first dates from 21 October 2026. Plain "Obscurify" is also an unrelated Spotify statistics app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The web version needs no installation: open the website and chat as a guest.** For Android there is a Google Play app and an APK on GitHub, for Android 7 or newer.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'Web (any browser)',
            'Where to get it': '[obscurify.ai](https://obscurify.ai) (guest chat)',
          },
          {
            'Platform': 'Android (Google Play)',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (no in-app payments)',
          },
          {
            'Platform': 'Android (APK)',
            'Where to get it': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (sideload)',
          },
          {
            'Platform': 'Source code',
            'Where to get it': '[Obscurify-ai on GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[obscurify.ai](https://obscurify.ai) (also on Tor)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'Version reviewed: Android 0.8.78, released on GitHub on 16 December 2026; Google Play shows an update the same day. The web app carries no version number. The GitHub APK does not update itself and needs permission to install from your browser. The Google Play version has no uncensored models.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Plans and Pricing',
        content: [
          '**Guest chat is free; paid use runs on a prepaid balance, billed per token or through a monthly plan.** Prices are in US dollars.',
        ],
        columns: ['Plan', 'Price', 'What it includes'],
        rows: [
          {
            'Plan': 'Guest',
            'Price': 'Free',
            'What it includes': 'DeepSeek V4 Flash, 30 messages an hour',
          },
          {
            'Plan': 'Pay As You Go',
            'Price': '$0 a month',
            'What it includes': 'Per token; no frontier or uncensored models',
          },
          {
            'Plan': 'Basic',
            'Price': '$29 a month',
            'What it includes': 'Frontier models, $29 credits, up to $7 a week',
          },
          {
            'Plan': 'Pro',
            'Price': '$39 a month',
            'What it includes': 'Uncensored too, $50 credits, up to $12 a week',
          },
          {
            'Plan': 'Dev',
            'Price': '$349 a month',
            'What it includes': 'Coding agents, $390 credits, up to $90 a week',
          },
          {
            'Plan': 'Max',
            'Price': '$649 a month',
            'What it includes': '$720 credits, up to $170 a week',
          },
        ],
        note: 'Pro also costs $390 a year. According to the pricing page and terms, plans renew monthly from your balance, deposits are non-refundable, and credit does not expire while the account is used; an account with no sign-in and no spending for five years may be closed and its credit forfeited. Pay by card, Monero, Bitcoin, Lightning, USDT, USDC or ETH.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Mode',
        content: [
          '**Cloud chat is the main product.** The items below come from the website, its changelog and the GitHub READMEs.',
        ],
        items: [
          '**Chat.** Streaming answers, web search, collapsible reasoning and attachments; documents are read on your device and sent as text.',
          '**Chat history.** Stored in your browser or on your phone. The site also offers encrypted sync between devices, but its own pages differ on which accounts or plans get it. The privacy policy says that with an account code, saved chats sync automatically once you sign in, and that you can turn this off.',
          '**Private sessions.** In signed-in web and Android chat, each conversation is paid with blind-signed vouchers (RFC 9474), which the site says stops it from linking chats to an account. API requests are tied to your account unless you run the open-source proxy.',
          '**Encrypted Mode.** For 18 open models running in Intel TDX hardware enclaves, prompts are encrypted on your device so that the Obscurify.ai server cannot read them, according to the site. Images are not supported.',
          '**API.** OpenAI- and Anthropic-compatible; the pricing page says it works on every plan. The site also offers image generation.',
          '**Tor.** The site offers an onion service. The GitHub version of the Android app has Tor built in; the Google Play version does not.',
        ],
        note: 'Model counts, benchmarks and tutorials on the site are the operator\'s own; none were tested here.',
      },
      privacy: {
        id: 'privacy',
        title: 'Safety, Privacy and Data Flow',
        content: [
          '**According to the privacy policy (updated 11 December 2026), readable chat prompts and replies are not saved on its servers.** Conversations are held in memory for up to 1 hour and then deleted. Synced copies are encrypted with a key the operator says it never receives.',
          '**The biggest limit is the model provider.** Obscurify.ai says it removes metadata such as your IP address before forwarding, but the provider still gets the text. For models without the ZDR label, its policy may allow it to keep or train on what it receives, and the label itself rests on providers\' published policies, not on separately negotiated agreements. The policy says there are no third-party analytics or advertising trackers, and asks you not to put health or other sensitive data in a prompt. Uncensored models are offered; what you generate with them is your responsibility.',
          '**Signed-in use leaves records.** The policy lists billing records (user ID, cost, token count, model name and time) and a login cookie that lasts 30 days. It also describes ad-click reporting to Google or Meta, which it says is switched off today.',
        ],
        columns: ['Question', 'What the sources say'],
        rows: [
          {
            'Question': 'Are chats stored?',
            'What the sources say': 'Not readable; 1 h in memory, synced copies encrypted',
          },
          {
            'Question': 'What is logged?',
            'What the sources say': 'IP, browser, page and time, for 30 days',
          },
          {
            'Question': 'Who reads the prompt?',
            'What the sources say': 'The model provider behind the route',
          },
          {
            'Question': 'Can a payment be traced?',
            'What the sources say': 'Top-up: yes; voucher: not to account (Stripe sees card)',
          },
          {
            'Question': 'Who may use it?',
            'What the sources say': 'Adults; not offered in the United Kingdom',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'The code running the live server is not published and PromptQuorum has not audited any traffic, so statements about storage and logging are the operator\'s claims. For a serious threat model, verify them or use a model on your own hardware.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Obscurify.ai\'s media relations team reviewed the October 2026 version of this article and corrected the service name and its history. The article has been rewritten since then, and that review does not cover the new text.',
          'Tony Davis, founder of Obscurify.ai, shared the following in October 2026. It is presented as his own words, not as PromptQuorum\'s independent editorial assessment; the statements about storage and payments are the operator\'s claims, which PromptQuorum has not verified:',
          '“Most AI chat services know exactly who you are: your email, your phone number, your card, and every question you have asked. Obscurify.ai started in 2023 as a way to pay for AI with Monero, and grew into a rule we design everything around: we would rather not have data than promise to protect it. That is why accounts are just a random number, chats are not stored on our servers, and payments go through blind-signed vouchers, so we cannot link a payment to an account. Next we want to move more of the work onto the user\'s device: faster and larger local models, more open-source code, and ways for users to verify our claims rather than trust them.”',
          'The current privacy policy adds a limit to the payment statement: by default a top-up is recorded against your account, and only the blind voucher option cannot be traced to its payment. New accounts use a 20-character code.',
        ],
        note: '— Tony Davis, founder of Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who will not give an email or phone number to an AI service.** A saved code is enough.',
          '**Users who want cloud models, encrypted open models and a small local option in one tool.**',
          '**Developers who want one endpoint for many models.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**The live server.** The clients and the voucher library are public; the code that handles requests on obscurify.ai is not.',
          '**Privacy in practice.** The no-storage, unlinkability and encryption claims were not tested; timing, your network address and what you type can still identify you.',
          '**The address.** The privacy policy and terms give a Baltimore, Maryland address, while the About page gives a Washington, DC one.',
          '**The model count.** The figure of more than 300 comes from the site.',
          '**Hands-on quality.** Speed, answer quality, Local Mode and the apps were not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[LibreChat](/power-local-llm/librechat-review)',
            'Platforms': 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source multi-model chat with team features that you host yourself',
          },
          {
            'App': '[LobeChat](/local-llms/lobechat-review)',
            'Platforms': 'Web, desktop',
            'Price / license': 'Freemium / LobeHub licence',
            'Key difference': 'Polished chat interface with a plugin marketplace',
          },
          {
            'App': '[Open WebUI](/local-llms/open-webui-review)',
            'Platforms': 'Web, desktop',
            'Price / license': 'Free / Open WebUI License',
            'Key difference': 'Self-hosted ChatGPT-like interface with built-in RAG, typically run with local models',
          },
          {
            'App': '[Big-AGI](/local-llms/big-agi-review)',
            'Platforms': 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Multi-provider front end with personas; you bring your own API keys',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own page. Unlike these, Obscurify.ai is a hosted service that sells model access itself.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Obscurify.ai safe to use?',
            a: 'It asks for no identity and says it stores no readable chats, but the model provider receives your prompt and the live server code is not public. Do not send health or similarly sensitive data to a cloud model (the policy says so); for private text, Local Mode keeps the prompt on your device.',
          },
          {
            q: 'Is Obscurify.ai free or limited?',
            a: 'Both: guest chat is free but limited to one model and an hourly message cap; other models are paid from a prepaid balance. Frontier models need Basic or higher, uncensored ones Pro or higher.',
          },
          {
            q: 'How do I pay without linking the payment to my account?',
            a: 'Choose the blind voucher option when adding credit. The policy also recommends Tor or a VPN and letting the voucher wait before redeeming it.',
          },
          {
            q: 'Is Obscurify.ai open source?',
            a: 'Partly. The web client and Android app are GPL-3.0 and the unlinkable-inference library is MIT or Apache 2.0, but the code running the obscurify.ai server is not published.',
          },
          {
            q: 'Does Obscurify.ai work offline?',
            a: 'Only Local Mode, after the model file has downloaded from Hugging Face, which sees your IP address and the file you chose. Cloud chat needs a connection.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Obscurify.ai is a hosted AI chat built around not knowing who you are. It names its operator and publishes its client code, but the live server code is unpublished, web server logs keep IP addresses for 30 days and the model provider still reads cloud prompts. It suits readers who want cloud models without an email and accept that trust; anyone who needs a verifiable setup should compare self-hosted options such as [LibreChat](/power-local-llm/librechat-review) or [Open WebUI](/local-llms/open-webui-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Obscurify.ai website](https://obscurify.ai) and [About page](https://obscurify.ai/about) — product description, operator and launch date, guest limits.',
          '[Obscurify.ai pricing](https://obscurify.ai/pricing) — plans and billing.',
          '[Privacy policy](https://obscurify.ai/privacy) and [Terms of Service](https://obscurify.ai/terms) — data, retention, providers, payments and eligibility; both updated 11 December 2026.',
          '[Encrypted Mode page](https://obscurify.ai/end-to-end-encrypted-ai-chat) and [Local Mode tutorial](https://obscurify.ai/tutorials/local_mode) — how the two modes work and their limits.',
          '[Obscurify-ai on GitHub](https://github.com/Obscurify-ai) — source code, licences, releases and READMEs.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=ai.obscurify.play) and [Android page](https://obscurify.ai/android) — app availability and update date.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LibreChat Review](/power-local-llm/librechat-review) — an open-source multi-model chat interface you host yourself.',
          '[Open WebUI Review](/local-llms/open-webui-review) — a self-hosted interface for local models with built-in RAG.',
          '[LobeChat Review](/local-llms/lobechat-review) — a polished chat interface with a plugin marketplace.',
          '[Big-AGI Review](/local-llms/big-agi-review) — a multi-provider chat front end with personas.',
          '[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — the category comparison.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-de.webp',
    title: 'Obscurify.ai-Rezension: Anonymer KI-Chat mit optionalem lokalem Modus',
    seoTitle: 'Obscurify.ai-Rezension: Anonymer KI-Chat mit lokalem Modus',
    intro: 'Obscurify.ai ist ein KI-Chat-Dienst unter [obscurify.ai](https://obscurify.ai), der sich selbst als „VPN für KI“ bezeichnet: Als Konto dient ein zufälliger Code aus 20 Zeichen statt einer E-Mail-Adresse, und die Website nennt mehr als 300 Cloud-Modelle. Ein lokaler Modus führt kleine offene Modelle im Browser aus. Diese Rezension gibt die Website, ihre Rechtstexte, den öffentlichen GitHub-Code und den Google-Play-Eintrag wieder; PromptQuorum hat den Dienst nicht praktisch getestet.',
    metaDescription: 'Ist Obscurify.ai sicher? Rezension zu kostenlosem Gast-Chat, Bezahltarifen, Android-App, lokalem Modus und dem, was laut Datenschutz protokolliert wird.',
    twitterDescription: 'Obscurify.ai-Rezension: anonymer KI-Chat im Web und auf Android. Wer ihn betreibt, was er kostet, was laut Datenschutzerklärung protokolliert wird und was ungeprüft bleibt.',
    audience: 'Menschen, die Cloud-KI-Modelle ohne E-Mail-Adresse oder Telefonnummer nutzen möchten und wissen müssen, was die Quellen bestätigen, was nur der Betreiber behauptet und was unbekannt ist.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Obscurify.ai Rezension',
    targetKeywords: [
      'obscurify rezension',
      'obscurify ai',
      'anonymer ki chat',
      'privater ki chat ohne e-mail',
      'gguf modelle im browser ausführen',
      'ki chat mit bitcoin monero bezahlen',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai ist ein anonymer KI-Chat für Web und Android, betrieben von der US-Firma CryptoTalks LLC, der weder E-Mail noch Telefonnummer verlangt.** Gäste chatten kostenlos, doch Cloud-Eingaben erreichen die Modellanbieter, und manche davon dürfen sie speichern.',
    quickAnswerTop: {
      de: {
        question: 'Ist Obscurify.ai sicher, und ist es kostenlos?',
        answer: 'Der Gast-Chat ist kostenlos, aber begrenzt. Laut Datenschutzerklärung werden lesbare Eingaben und Antworten nicht gespeichert, doch der Modellanbieter erhält den Text. Beides wurde nicht unabhängig getestet.',
        bullets: [
          'Gäste erhalten ein Modell, DeepSeek V4 Flash, und 30 Nachrichten pro Stunde.',
          'Geben Sie keine Gesundheits- oder ähnlich sensiblen Daten in ein Cloud-Modell ein (so die Erklärung); im lokalen Modus bleibt die Eingabe auf Ihrem Gerät.',
          'Die Nutzungsbedingungen schließen das Vereinigte Königreich und Personen unter 18 Jahren aus.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Obscurify.ai?', anchor: 'what-is-obscurify' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Tarife und Preise', anchor: 'plans-and-pricing' },
      { label: 'Funktionen und lokaler Modus', anchor: 'key-features' },
      { label: 'Sicherheit, Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Vom Gründer', anchor: 'from-the-maker' },
      { label: 'Für wen sich der Dienst eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai ist ein gehosteter KI-Chat, der Zugang zu Cloud-Modellen verkauft, ohne zu fragen, wer Sie sind, und per Browser-Modus kleine offene Modelle auf Ihrem eigenen Gerät ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie chatten als Gast oder erzeugen einen Code aus 20 Zeichen, laden Guthaben auf und wählen ein Modell. Das Modell muss Ihre Eingabe trotzdem lesen, deshalb kommt es auf den gewählten Weg an.',
          },
        ],
        items: [
          'Reichweite: Die Website nennt mehr als 300 Modelle, darunter Frontier- und unzensierte Modelle, hinter einem Konto.',
          'Betreiber: CryptoTalks LLC, eine US-Firma, die in Datenschutzerklärung und Nutzungsbedingungen genannt wird.',
          'Datenschutzgrenze: Webserver-Logs speichern IP-Adresse und Browserangaben 30 Tage; private Sitzungen werden ohne sie protokolliert.',
          'Code: Web-Client, Android-App und die Gutschein-Bibliothek sind öffentlich; der Code des laufenden Servers nicht.',
          'Plattformen: jeder Browser, ein Tor-Onion-Dienst, eine App bei Google Play und eine APK auf GitHub (0.8.78, aktualisiert am 16. Dezember 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf der offiziellen Website, der Datenschutzerklärung und den Nutzungsbedingungen, den öffentlichen GitHub-Repositories und dem Google-Play-Eintrag. Sie umfasste keine praktische Nutzung, Datenverkehrsanalyse oder Benchmarks.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'Was ist Obscurify.ai?',
        content: [
          '**Laut seiner Website sitzt Obscurify.ai zwischen Ihnen und den Modellanbietern, entfernt identifizierende Angaben wie Ihre IP-Adresse aus jeder Anfrage und leitet sie unter eigenen Zugangsdaten weiter.** Sie brauchen keine E-Mail-Adresse, Telefonnummer, keinen Benutzernamen und kein Passwort. Das Konto ist ein zufälliger Code aus 20 Zeichen, den Sie sichern müssen, weil der Dienst nur eine unkenntlich gemachte Kopie (Hash) speichert und ihn nicht wiederherstellen kann (ältere Konten haben eine 16-stellige Nummer).',
          'Der lokale Modus führt kleine offene GGUF-Modelle über llama.cpp, kompiliert zu WebAssembly, auf der CPU im Browser aus. Die Anleitung der Website nennt als Obergrenze etwa 3 Milliarden Parameter, nur Text, und etwa 4 Token pro Sekunde mit Qwen 2.5 0.5B sowie etwa 1 mit Llama 3.2 3B; das sind Angaben des Betreibers. Laut Anleitung verlässt während des Chats keine Netzwerkanfrage den Tab.',
          '**Die Website gibt an, von der CryptoTalks LLC in den USA betrieben zu werden und im November 2023 als CryptoTalks gestartet zu sein.** Laut Anbieter wurde der Dienst im Juli 2025 in Obscurify.ai umbenannt und ist seit März 2024 auf Monerica gelistet; diese beiden Daten hat PromptQuorum nicht überprüft, auch nicht die Firma in einem Register. Die GitHub-Repositories sind jünger: Das erste stammt vom 21. Oktober 2026. „Obscurify“ ohne Zusatz ist zudem eine nicht verwandte Spotify-Statistik-App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Für die Webversion ist nichts zu installieren: Öffnen Sie die Website und chatten Sie als Gast.** Für Android gibt es eine App bei Google Play und eine APK auf GitHub, ab Android 7.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'Web (jeder Browser)',
            'Bezugsquelle': '[obscurify.ai](https://obscurify.ai) (Gast-Chat)',
          },
          {
            'Plattform': 'Android (Google Play)',
            'Bezugsquelle': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (keine In-App-Zahlung)',
          },
          {
            'Plattform': 'Android (APK)',
            'Bezugsquelle': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (Sideloading)',
          },
          {
            'Plattform': 'Quellcode',
            'Bezugsquelle': '[Obscurify-ai auf GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[obscurify.ai](https://obscurify.ai) (auch über Tor)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'Geprüfte Version: Android 0.8.78, am 16. Dezember 2026 auf GitHub veröffentlicht; Google Play zeigt eine Aktualisierung am selben Tag. Die Web-App trägt keine Versionsnummer. Die APK von GitHub aktualisiert sich nicht selbst und braucht die Erlaubnis, aus Ihrem Browser zu installieren. Die Google-Play-Version hat keine unzensierten Modelle.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Tarife und Preise',
        content: [
          '**Der Gast-Chat ist kostenlos; bezahlte Nutzung läuft über ein Prepaid-Guthaben, abgerechnet pro Token oder über einen Monatstarif.** Die Preise gelten in US-Dollar.',
        ],
        columns: ['Tarif', 'Preis', 'Enthalten'],
        rows: [
          {
            'Tarif': 'Gast',
            'Preis': 'Kostenlos',
            'Enthalten': 'DeepSeek V4 Flash, 30 Nachrichten pro Stunde',
          },
          {
            'Tarif': 'Pay As You Go',
            'Preis': '0 $ im Monat',
            'Enthalten': 'Pro Token; keine Frontier- oder unzensierten Modelle',
          },
          {
            'Tarif': 'Basic',
            'Preis': '29 $ im Monat',
            'Enthalten': 'Frontier, 29 $ Guthaben, bis 7 $ pro Woche',
          },
          {
            'Tarif': 'Pro',
            'Preis': '39 $ im Monat',
            'Enthalten': 'Auch unzensiert, 50 $, bis 12 $ pro Woche',
          },
          {
            'Tarif': 'Dev',
            'Preis': '349 $ im Monat',
            'Enthalten': 'Coding-Agenten, 390 $, bis 90 $ pro Woche',
          },
          {
            'Tarif': 'Max',
            'Preis': '649 $ im Monat',
            'Enthalten': '720 $ Guthaben, bis 170 $ pro Woche',
          },
        ],
        note: 'Pro kostet auch 390 $ im Jahr. Laut Preisseite und Nutzungsbedingungen verlängern sich Tarife monatlich aus Ihrem Guthaben, Einzahlungen sind nicht erstattungsfähig, und Guthaben verfällt nicht, solange das Konto genutzt wird; ein Konto ohne Anmeldung und Ausgaben über fünf Jahre kann geschlossen werden, das Guthaben verfällt dann. Zahlung per Karte, Monero, Bitcoin, Lightning, USDT, USDC oder ETH.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokaler Modus',
        content: [
          '**Der Cloud-Chat ist das Hauptprodukt.** Die folgenden Punkte stammen von der Website, ihrem Änderungsprotokoll und den GitHub-READMEs.',
        ],
        items: [
          '**Chat.** Streaming-Antworten, Websuche, einklappbare Denkschritte und Anhänge; Dokumente werden auf Ihrem Gerät gelesen und als Text gesendet.',
          '**Chatverlauf.** Er liegt in Ihrem Browser oder auf Ihrem Telefon. Die Website bietet auch eine verschlüsselte Synchronisierung zwischen Geräten an, doch ihre Seiten widersprechen sich, welche Konten oder Tarife sie erhalten. Laut Datenschutzerklärung werden mit einem Kontocode gespeicherte Chats nach der Anmeldung automatisch synchronisiert; das lässt sich abschalten.',
          '**Private Sitzungen.** Im angemeldeten Web- und Android-Chat wird jede Unterhaltung mit blind signierten Gutscheinen (RFC 9474) bezahlt; laut Website kann sie Chats so keinem Konto zuordnen. API-Anfragen sind an Ihr Konto gebunden, solange Sie nicht den quelloffenen Proxy nutzen.',
          '**Verschlüsselter Modus.** Bei 18 offenen Modellen in Intel-TDX-Hardware-Enklaven werden Eingaben auf Ihrem Gerät verschlüsselt, sodass der Server von Obscurify.ai sie laut Website nicht lesen kann. Bilder werden nicht unterstützt.',
          '**API.** OpenAI- und Anthropic-kompatibel; laut Preisseite in jedem Tarif nutzbar. Die Website bietet auch Bildgenerierung an.',
          '**Tor.** Die Website bietet einen Onion-Dienst. Die GitHub-Version der Android-App hat Tor eingebaut, die Google-Play-Version nicht.',
        ],
        note: 'Modellzahlen, Benchmarks und Anleitungen auf der Website stammen vom Betreiber; keine davon wurde hier getestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Sicherheit, Datenschutz und Datenfluss',
        content: [
          '**Laut Datenschutzerklärung (Stand 11. Dezember 2026) werden lesbare Chat-Eingaben und Antworten nicht auf den Servern gespeichert.** Unterhaltungen bleiben bis zu 1 Stunde im Arbeitsspeicher und werden dann gelöscht. Synchronisierte Kopien sind mit einem Schlüssel verschlüsselt, den der Betreiber nach eigener Angabe nie erhält.',
          '**Die größte Grenze ist der Modellanbieter.** Obscurify.ai entfernt laut eigener Angabe vor der Weiterleitung Metadaten wie Ihre IP-Adresse, doch den Text erhält der Anbieter trotzdem. Bei Modellen ohne ZDR-Label darf er ihn laut seiner Richtlinie womöglich speichern oder zum Training nutzen, und das Label selbst beruht auf veröffentlichten Richtlinien der Anbieter, nicht auf gesondert ausgehandelten Verträgen. Laut Erklärung gibt es keine Analyse- oder Werbe-Tracker von Dritten, und Sie sollen keine Gesundheits- oder anderen sensiblen Daten eingeben. Unzensierte Modelle werden angeboten; für die damit erzeugten Inhalte sind Sie selbst verantwortlich.',
          '**Angemeldete Nutzung hinterlässt Datensätze.** Die Erklärung nennt Abrechnungsdaten (Nutzer-ID, Kosten, Tokenzahl, Modellname und Zeitpunkt) sowie ein Login-Cookie mit 30 Tagen Laufzeit. Sie beschreibt außerdem eine Meldung von Anzeigenklicks an Google oder Meta, die laut Erklärung derzeit abgeschaltet ist.',
        ],
        columns: ['Frage', 'Was die Quellen sagen'],
        rows: [
          {
            'Frage': 'Werden Chats gespeichert?',
            'Was die Quellen sagen': 'Nicht lesbar; 1 Std. im RAM, Sync-Kopien verschlüsselt',
          },
          {
            'Frage': 'Was wird protokolliert?',
            'Was die Quellen sagen': 'IP, Browser, Seite und Zeit, 30 Tage',
          },
          {
            'Frage': 'Wer liest die Eingabe?',
            'Was die Quellen sagen': 'Der Modellanbieter hinter der Route',
          },
          {
            'Frage': 'Ist eine Zahlung nachverfolgbar?',
            'Was die Quellen sagen': 'Aufladung ja; Gutschein: nicht zum Konto (Stripe sieht Karte)',
          },
          {
            'Frage': 'Wer darf es nutzen?',
            'Was die Quellen sagen': 'Erwachsene; nicht im Vereinigten Königreich',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Code des laufenden Servers ist nicht veröffentlicht, und PromptQuorum hat keinen Datenverkehr geprüft; Aussagen zu Speicherung und Protokollierung sind daher Angaben des Betreibers. Bei einem ernsthaften Bedrohungsmodell sollten Sie sie überprüfen oder ein Modell auf eigener Hardware nutzen.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Gründer',
        content: [
          'Das Medienteam von Obscurify.ai hat die Fassung dieses Artikels vom Oktober 2026 geprüft und den Dienstnamen sowie die Historie korrigiert. Der Artikel wurde seitdem neu geschrieben; diese Prüfung umfasst den neuen Text nicht.',
          'Tony Davis, Gründer von Obscurify.ai, hat im Oktober 2026 Folgendes mitgeteilt. Es wird als seine eigenen Worte wiedergegeben, nicht als unabhängige redaktionelle Einschätzung von PromptQuorum; die Aussagen zu Speicherung und Zahlungen sind Angaben des Betreibers, die PromptQuorum nicht überprüft hat:',
          '„Die meisten KI-Chatdienste wissen genau, wer Sie sind: Ihre E-Mail-Adresse, Ihre Telefonnummer, Ihre Karte und jede Frage, die Sie gestellt haben. Obscurify.ai ist 2023 als Möglichkeit entstanden, KI mit Monero zu bezahlen, und daraus wurde eine Regel, an der wir alles ausrichten: Wir haben lieber keine Daten, als zu versprechen, sie zu schützen. Deshalb sind Konten nur eine Zufallszahl, Chats werden nicht auf unseren Servern gespeichert und Zahlungen laufen über blind signierte Gutscheine, sodass wir keine Zahlung einem Konto zuordnen können. Als Nächstes wollen wir mehr Arbeit auf das Gerät der Nutzer verlagern: schnellere und größere lokale Modelle, mehr Open-Source-Code und Wege, wie Nutzer unsere Aussagen überprüfen können, statt uns zu vertrauen.“',
          'Die aktuelle Datenschutzerklärung schränkt die Aussage zu Zahlungen ein: Standardmäßig wird eine Aufladung Ihrem Konto zugeordnet, und nur die Option mit Blind-Gutschein lässt sich nicht zur Zahlung zurückverfolgen. Neue Konten verwenden einen Code aus 20 Zeichen.',
        ],
        note: '— Tony Davis, Gründer von Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich der Dienst eignet',
        items: [
          '**Menschen, die KI-Diensten weder E-Mail-Adresse noch Telefonnummer geben wollen.** Ein gesicherter Code genügt.',
          '**Nutzer, die Cloud-Modelle, verschlüsselte offene Modelle und eine kleine lokale Option in einem Werkzeug wollen.**',
          '**Entwickler, die einen Endpunkt für viele Modelle wünschen.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Den laufenden Server.** Die Clients und die Gutschein-Bibliothek sind öffentlich; der Code, der Anfragen auf obscurify.ai verarbeitet, ist es nicht.',
          '**Datenschutz in der Praxis.** Die Angaben zu Nichtspeicherung, Unverknüpfbarkeit und Verschlüsselung wurden nicht getestet; Zeitmuster, Ihre Netzwerkadresse und Ihre Eingaben können Sie weiterhin identifizieren.',
          '**Die Adresse.** Datenschutzerklärung und Nutzungsbedingungen nennen eine Anschrift in Baltimore, Maryland, die About-Seite eine in Washington, DC.',
          '**Die Modellzahl.** Die Angabe von mehr als 300 stammt von der Website.',
          '**Qualität in der Praxis.** Geschwindigkeit, Antwortqualität, lokaler Modus und die Apps wurden nicht getestet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[LibreChat](/de/power-local-llm/librechat-review)',
            'Plattformen': 'Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Multimodell-Chat mit Teamfunktionen, den Sie selbst hosten',
          },
          {
            'App': '[LobeChat](/de/local-llms/lobechat-review)',
            'Plattformen': 'Web, Desktop',
            'Preis / Lizenz': 'Freemium / LobeHub-Lizenz',
            'Wesentlicher Unterschied': 'Ausgereifte Chat-Oberfläche mit Plugin-Marktplatz',
          },
          {
            'App': '[Open WebUI](/de/local-llms/open-webui-review)',
            'Plattformen': 'Web, Desktop',
            'Preis / Lizenz': 'Kostenlos / Open WebUI License',
            'Wesentlicher Unterschied': 'Selbst gehostete ChatGPT-ähnliche Oberfläche mit integriertem RAG, meist mit lokalen Modellen betrieben',
          },
          {
            'App': '[Big-AGI](/de/local-llms/big-agi-review)',
            'Plattformen': 'Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Multi-Provider-Frontend mit Personas; Sie bringen eigene API-Schlüssel mit',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite. Anders als diese ist Obscurify.ai ein gehosteter Dienst, der den Modellzugang selbst verkauft.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Obscurify.ai sicher?',
            a: 'Der Dienst verlangt keine Identität und speichert laut eigener Angabe keine lesbaren Chats, aber der Modellanbieter erhält Ihre Eingabe, und der Code des Servers ist nicht öffentlich. Geben Sie keine Gesundheits- oder ähnlich sensiblen Daten in ein Cloud-Modell ein (so die Erklärung); im lokalen Modus bleibt die Eingabe auf Ihrem Gerät.',
          },
          {
            q: 'Ist Obscurify.ai kostenlos oder eingeschränkt?',
            a: 'Beides: Der Gast-Chat ist kostenlos, aber auf ein Modell und eine stündliche Nachrichtenzahl begrenzt; andere Modelle werden aus einem Prepaid-Guthaben bezahlt. Frontier-Modelle gibt es ab Basic, unzensierte ab Pro.',
          },
          {
            q: 'Wie bezahle ich, ohne die Zahlung mit meinem Konto zu verknüpfen?',
            a: 'Wählen Sie beim Aufladen die Option Blind-Gutschein. Die Erklärung empfiehlt außerdem Tor oder ein VPN und den Gutschein vor dem Einlösen warten zu lassen.',
          },
          {
            q: 'Ist Obscurify.ai Open Source?',
            a: 'Teilweise. Web-Client und Android-App stehen unter GPL-3.0 und die Bibliothek unlinkable-inference unter MIT oder Apache 2.0, der Code des Servers von obscurify.ai ist aber nicht veröffentlicht.',
          },
          {
            q: 'Funktioniert Obscurify.ai offline?',
            a: 'Nur der lokale Modus, nachdem die Modelldatei von Hugging Face geladen wurde; Hugging Face sieht dabei Ihre IP-Adresse und die gewählte Datei. Der Cloud-Chat braucht eine Verbindung.',
          },
          {
            q: 'Gibt es Obscurify.ai auf Deutsch?',
            a: 'Die Bedienoberfläche ist englisch. Laut dem deutschen Google-Play-Eintrag ist die Android-App auf Englisch, die KI-Modelle antworten aber auf Deutsch, wenn Sie auf Deutsch schreiben; auch die Weboberfläche ist englisch. PromptQuorum hat die Qualität deutscher Antworten nicht getestet, sie kann je nach Modell unterschiedlich ausfallen.',
          },
          {
            q: 'Was gilt bei Obscurify.ai für die DSGVO?',
            a: 'Betreiber ist die US-Firma CryptoTalks LLC. Laut Datenschutzerklärung hat sie weder im EWR noch im Vereinigten Königreich eine Niederlassung. Soweit EU-Datenschutzrecht gilt, verarbeitet sie Daten nach eigener Angabe zur Vertragserfüllung und aufgrund berechtigter Interessen und nennt Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit sowie das Beschwerderecht bei Ihrer Aufsichtsbehörde. Um Ihre Daten zu finden, braucht sie Ihren Kontocode. Die Nutzungsbedingungen nennen das Recht des US-Bundesstaats Maryland und dortige Gerichte. Ob der Dienst für personenbezogene Daten im Unternehmen zulässig ist, hat PromptQuorum nicht geprüft; dies ist keine Rechtsberatung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Obscurify.ai ist ein gehosteter KI-Chat, der darauf ausgelegt ist, nicht zu wissen, wer Sie sind. Er nennt seinen Betreiber und veröffentlicht den Client-Code, doch der Code des laufenden Servers ist nicht veröffentlicht, Webserver-Logs speichern IP-Adressen 30 Tage, und der Modellanbieter liest Cloud-Eingaben weiterhin. Er eignet sich für Leser, die Cloud-Modelle ohne E-Mail wollen und dieses Vertrauen aufbringen; wer ein überprüfbares Setup braucht, sollte selbst gehostete Optionen wie [LibreChat](/de/power-local-llm/librechat-review) oder [Open WebUI](/de/local-llms/open-webui-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Obscurify.ai-Website](https://obscurify.ai) und [Seite „About“](https://obscurify.ai/about) — Produktbeschreibung, Betreiber und Startdatum, Gast-Limits.',
          '[Obscurify.ai-Preise](https://obscurify.ai/pricing) — Tarife und Abrechnung.',
          '[Datenschutzerklärung](https://obscurify.ai/privacy) und [Nutzungsbedingungen](https://obscurify.ai/terms) — Daten, Speicherdauer, Anbieter, Zahlungen und Zulassung; beide aktualisiert am 11. Dezember 2026.',
          '[Seite zum verschlüsselten Modus](https://obscurify.ai/end-to-end-encrypted-ai-chat) und [Anleitung zum lokalen Modus](https://obscurify.ai/tutorials/local_mode) — Funktionsweise und Grenzen beider Modi.',
          '[Obscurify-ai auf GitHub](https://github.com/Obscurify-ai) — Quellcode, Lizenzen, Releases und READMEs.',
          '[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=ai.obscurify.play) und [Android-Seite](https://obscurify.ai/android) — Verfügbarkeit der App und Aktualisierungsdatum.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LibreChat-Rezension](/de/power-local-llm/librechat-review) — eine quelloffene Multimodell-Chat-Oberfläche zum Selbsthosten.',
          '[Open-WebUI-Rezension](/de/local-llms/open-webui-review) — eine selbst gehostete Oberfläche für lokale Modelle mit integriertem RAG.',
          '[LobeChat-Rezension](/de/local-llms/lobechat-review) — eine ausgereifte Chat-Oberfläche mit Plugin-Marktplatz.',
          '[Big-AGI-Rezension](/de/local-llms/big-agi-review) — ein Multi-Provider-Chat-Frontend mit Personas.',
          '[Lokale LLM-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — der Kategorievergleich.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-es.webp',
    title: 'Reseña de Obscurify.ai: chat de IA anónimo con modo local opcional',
    seoTitle: 'Reseña de Obscurify.ai: chat de IA anónimo con modo local',
    intro: 'Obscurify.ai es un servicio de chat con IA en [obscurify.ai](https://obscurify.ai) que se define como «tu VPN para la IA»: la cuenta es un código aleatorio de 20 caracteres en lugar de un correo electrónico, y el sitio enumera más de 300 modelos en la nube. Un modo local ejecuta modelos abiertos pequeños dentro del navegador. Esta reseña recoge el sitio web, sus textos legales, el código público en GitHub y la ficha de Google Play, revisados el 18 de diciembre de 2026; PromptQuorum no probó el servicio.',
    metaDescription: '¿Es seguro Obscurify.ai? Reseña del chat de invitado gratis, los planes de pago, la app Android, el modo local y lo que se registra según su política.',
    twitterDescription: 'Reseña de Obscurify.ai: chat de IA anónimo en la web y Android. Quién lo opera, cuánto cuesta, qué dice registrar la política de privacidad y qué queda sin verificar.',
    audience: 'Personas que quieren usar modelos de IA en la nube sin correo ni teléfono y necesitan saber qué confirman las fuentes, qué es solo afirmación del operador y qué se desconoce.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Obscurify.ai',
    targetKeywords: [
      'reseña obscurify',
      'obscurify ai',
      'chat de ia anónimo',
      'chat de ia privado sin correo',
      'ejecutar modelos gguf en el navegador',
      'chat de ia pagado con bitcoin monero',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai es un chat de IA anónimo para web y Android, operado por la empresa estadounidense CryptoTalks LLC, que no pide correo ni teléfono.** Los invitados chatean gratis, pero las consultas en la nube llegan a los proveedores de modelos, y algunos pueden conservarlas.',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro Obscurify.ai y es gratis?',
        answer: 'El chat de invitado es gratuito pero limitado. Según la política de privacidad, las consultas y respuestas legibles no se guardan, pero el proveedor del modelo recibe el texto. Ninguna de las dos cosas se probó de forma independiente.',
        bullets: [
          'Los invitados tienen un solo modelo, DeepSeek V4 Flash, y 30 mensajes por hora.',
          'No envíes datos de salud u otros igual de sensibles a un modelo en la nube (lo dice la política); en el modo local la consulta no sale de tu dispositivo.',
          'Los términos excluyen el Reino Unido y a los menores de 18 años.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Obscurify.ai?', anchor: 'what-is-obscurify' },
      { label: 'Cómo obtenerlo', anchor: 'get-it' },
      { label: 'Planes y precios', anchor: 'plans-and-pricing' },
      { label: 'Funciones y modo local', anchor: 'key-features' },
      { label: 'Seguridad, privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'La voz del fundador', anchor: 'from-the-maker' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai es un chat de IA alojado que vende acceso a modelos en la nube sin preguntar quién eres, con un modo de navegador que ejecuta modelos abiertos pequeños en tu propio dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Chateas como invitado o creas un código de 20 caracteres, añades saldo prepago y eliges un modelo. El modelo igualmente tiene que leer tu consulta, así que importa la vía que elijas.',
          },
        ],
        items: [
          'Alcance: el sitio enumera más de 300 modelos, incluidos modelos punteros y sin censura, tras una sola cuenta.',
          'Operador: CryptoTalks LLC, una empresa estadounidense nombrada en la política de privacidad y los términos.',
          'Límite de privacidad: los registros del servidor web guardan la IP y datos del navegador 30 días; las sesiones privadas se registran sin ellos.',
          'Código: el cliente web, la app Android y la biblioteca de vales son públicos; el código del servidor en producción no.',
          'Plataformas: cualquier navegador, un servicio onion de Tor, una app en Google Play y un APK en GitHub (0.8.78, actualizado el 16 de diciembre de 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio oficial, su política de privacidad y términos, los repositorios públicos de GitHub y la ficha de Google Play. No incluyó uso práctico, análisis de tráfico ni pruebas de rendimiento.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: '¿Qué es Obscurify.ai?',
        content: [
          '**Según su sitio web, Obscurify.ai se sitúa entre tú y los proveedores de modelos, elimina de cada petición datos identificativos como tu dirección IP y la reenvía con sus propias credenciales.** No necesitas correo, teléfono, nombre de usuario ni contraseña. La cuenta es un código aleatorio de 20 caracteres que debes guardar, porque el servicio solo conserva una copia codificada (hash) y no puede recuperarlo (las cuentas antiguas tienen un número de 16 dígitos).',
          'El modo local ejecuta modelos GGUF abiertos pequeños en el navegador mediante llama.cpp compilado a WebAssembly, en la CPU. El tutorial del sitio sitúa el techo en unos 3000 millones de parámetros, solo texto, e indica unos 4 tokens por segundo con Qwen 2.5 0.5B y alrededor de 1 con Llama 3.2 3B; son cifras del operador. Según el tutorial, ninguna petición de red sale de la pestaña mientras chateas.',
          '**El sitio afirma que lo opera CryptoTalks LLC en Estados Unidos y que se lanzó como CryptoTalks en noviembre de 2023.** El creador indicó a PromptQuorum que pasó a llamarse Obscurify.ai en julio de 2025 y figura en Monerica desde marzo de 2024; PromptQuorum no verificó esas dos fechas ni la empresa en un registro. Los repositorios de GitHub son más recientes: el primero es del 21 de octubre de 2026. «Obscurify» a secas es además una app de estadísticas de Spotify sin relación.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**La versión web no requiere instalación: abre el sitio y chatea como invitado.** Para Android hay una app en Google Play y un APK en GitHub, desde Android 7.',
        ],
        columns: ['Plataforma', 'Dónde obtenerlo'],
        rows: [
          {
            'Plataforma': 'Web (cualquier navegador)',
            'Dónde obtenerlo': '[obscurify.ai](https://obscurify.ai) (chat de invitado)',
          },
          {
            'Plataforma': 'Android (Google Play)',
            'Dónde obtenerlo': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (sin pagos en la app)',
          },
          {
            'Plataforma': 'Android (APK)',
            'Dónde obtenerlo': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (instalación manual)',
          },
          {
            'Plataforma': 'Código fuente',
            'Dónde obtenerlo': '[Obscurify-ai en GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerlo': '[obscurify.ai](https://obscurify.ai) (también en Tor)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerlo': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'Versión revisada: Android 0.8.78, publicada en GitHub el 16 de diciembre de 2026; Google Play muestra una actualización ese mismo día. La app web no tiene número de versión. El APK de GitHub no se actualiza solo y requiere permitir la instalación desde tu navegador. La versión de Google Play no tiene modelos sin censura.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Planes y precios',
        content: [
          '**El chat de invitado es gratis; el uso de pago funciona con saldo prepago, facturado por token o mediante un plan mensual.** Los precios están en dólares estadounidenses.',
        ],
        columns: ['Plan', 'Precio', 'Qué incluye'],
        rows: [
          {
            'Plan': 'Invitado',
            'Precio': 'Gratis',
            'Qué incluye': 'DeepSeek V4 Flash, 30 mensajes por hora',
          },
          {
            'Plan': 'Pay As You Go',
            'Precio': '0 $ al mes',
            'Qué incluye': 'Por token; sin modelos punteros ni sin censura',
          },
          {
            'Plan': 'Basic',
            'Precio': '29 $ al mes',
            'Qué incluye': 'Modelos punteros, 29 $, máx. 7 $/semana',
          },
          {
            'Plan': 'Pro',
            'Precio': '39 $ al mes',
            'Qué incluye': 'También sin censura, 50 $, máx. 12 $/semana',
          },
          {
            'Plan': 'Dev',
            'Precio': '349 $ al mes',
            'Qué incluye': 'Agentes de código, 390 $, máx. 90 $/semana',
          },
          {
            'Plan': 'Max',
            'Precio': '649 $ al mes',
            'Qué incluye': '720 $ de saldo, máx. 170 $/semana',
          },
        ],
        note: 'Pro cuesta también 390 $ al año. Según la página de precios y los términos, los planes se renuevan cada mes con tu saldo, los depósitos no son reembolsables y el saldo no caduca mientras la cuenta se use; una cuenta sin inicios de sesión ni gasto durante cinco años puede cerrarse y perderse el saldo. Se paga con tarjeta, Monero, Bitcoin, Lightning, USDT, USDC o ETH.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modo local',
        content: [
          '**El chat en la nube es el producto principal.** Los puntos siguientes proceden del sitio, su registro de cambios y los README de GitHub.',
        ],
        items: [
          '**Chat.** Respuestas en streaming, búsqueda web, razonamiento plegable y adjuntos; los documentos se leen en tu dispositivo y se envían como texto.',
          '**Historial.** Se guarda en tu navegador o en tu teléfono. El sitio ofrece además sincronización cifrada entre dispositivos, pero sus propias páginas difieren sobre qué cuentas o planes la incluyen. Según la política de privacidad, con un código de cuenta los chats guardados se sincronizan automáticamente al iniciar sesión, y puedes desactivarlo.',
          '**Sesiones privadas.** En el chat web y Android con sesión iniciada, cada conversación se paga con vales de firma ciega (RFC 9474), lo que según el sitio le impide vincular los chats a una cuenta. Las peticiones por API quedan ligadas a tu cuenta salvo que uses el proxy de código abierto.',
          '**Modo cifrado.** Para 18 modelos abiertos que se ejecutan en enclaves de hardware Intel TDX, las consultas se cifran en tu dispositivo para que el servidor de Obscurify.ai no pueda leerlas, según el sitio. No admite imágenes.',
          '**API.** Compatible con OpenAI y Anthropic; la página de precios dice que funciona en todos los planes. El sitio ofrece además generación de imágenes.',
          '**Tor.** El sitio ofrece un servicio onion. La versión de GitHub de la app Android lleva Tor integrado; la de Google Play, no.',
        ],
        note: 'Las cifras de modelos, las pruebas y los tutoriales del sitio son del operador; aquí no se comprobó ninguno.',
      },
      privacy: {
        id: 'privacy',
        title: 'Seguridad, privacidad y flujo de datos',
        content: [
          '**Según la política de privacidad (actualizada el 11 de diciembre de 2026), las consultas y respuestas de chat legibles no se guardan en sus servidores.** Las conversaciones se mantienen en memoria hasta 1 hora y luego se eliminan. Las copias sincronizadas se cifran con una clave que el operador dice no recibir nunca.',
          '**El mayor límite es el proveedor del modelo.** Obscurify.ai afirma eliminar metadatos como tu dirección IP antes de reenviar, pero el proveedor recibe igualmente el texto. En los modelos sin etiqueta ZDR, su política puede permitirle conservarlo o usarlo para entrenar, y la propia etiqueta se basa en las políticas publicadas de los proveedores, no en acuerdos negociados aparte. La política indica que no hay rastreadores de analítica ni publicidad de terceros y pide no introducir datos de salud u otros datos sensibles. Se ofrecen modelos sin censura; lo que generes con ellos es responsabilidad tuya.',
          '**El uso con sesión iniciada deja registros.** La política enumera datos de facturación (ID de usuario, coste, número de tokens, nombre del modelo y fecha) y una cookie de inicio de sesión que dura 30 días. También describe el envío de clics en anuncios a Google o Meta, que según dice está desactivado hoy.',
        ],
        columns: ['Pregunta', 'Qué dicen las fuentes'],
        rows: [
          {
            'Pregunta': '¿Se guardan los chats?',
            'Qué dicen las fuentes': 'No legibles; 1 h en memoria, copias sync cifradas',
          },
          {
            'Pregunta': '¿Qué se registra?',
            'Qué dicen las fuentes': 'IP, navegador, página y hora, 30 días',
          },
          {
            'Pregunta': '¿Quién lee la consulta?',
            'Qué dicen las fuentes': 'El proveedor del modelo elegido',
          },
          {
            'Pregunta': '¿Se puede rastrear un pago?',
            'Qué dicen las fuentes': 'Recarga sí; vale: no a la cuenta (Stripe ve la tarjeta)',
          },
          {
            'Pregunta': '¿Quién puede usarlo?',
            'Qué dicen las fuentes': 'Adultos; no se ofrece en el Reino Unido',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código del servidor en producción no está publicado y PromptQuorum no auditó ningún tráfico, así que lo dicho sobre almacenamiento y registros son afirmaciones del operador. Con un modelo de amenazas serio, verifícalas o usa un modelo en tu propio hardware.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La voz del fundador',
        content: [
          'El equipo de relaciones con los medios de Obscurify.ai revisó la versión de octubre de 2026 de este artículo y corrigió el nombre del servicio y su historia. El artículo se ha reescrito desde entonces y esa revisión no cubre el texto nuevo.',
          'Tony Davis, fundador de Obscurify.ai, compartió lo siguiente en octubre de 2026. Se presenta como sus propias palabras, no como una valoración editorial independiente de PromptQuorum; las afirmaciones sobre almacenamiento y pagos son del operador y PromptQuorum no las ha verificado:',
          '“La mayoría de los servicios de chat con IA saben exactamente quién eres: tu correo electrónico, tu número de teléfono, tu tarjeta y cada pregunta que has hecho. Obscurify.ai nació en 2023 como una forma de pagar la IA con Monero y se convirtió en una regla en torno a la cual diseñamos todo: preferimos no tener datos a prometer protegerlos. Por eso las cuentas son solo un número aleatorio, los chats no se almacenan en nuestros servidores y los pagos pasan por vales firmados a ciegas, de modo que no podemos vincular un pago a una cuenta. A continuación queremos trasladar más trabajo al dispositivo del usuario: modelos locales más rápidos y más grandes, más código abierto y formas de que los usuarios verifiquen nuestras afirmaciones en lugar de confiar en ellas.”',
          'La política de privacidad actual pone un límite a la afirmación sobre pagos: por defecto, una recarga queda registrada en tu cuenta, y solo la opción de vale ciego no puede rastrearse hasta su pago. Las cuentas nuevas usan un código de 20 caracteres.',
        ],
        note: '— Tony Davis, fundador de Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que no quieren dar un correo o un teléfono a un servicio de IA.** Basta con un código bien guardado.',
          '**Usuarios que quieren modelos en la nube, modelos abiertos cifrados y una pequeña opción local en una sola herramienta.**',
          '**Desarrolladores que quieren un punto de acceso para muchos modelos.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**El servidor en producción.** Los clientes y la biblioteca de vales son públicos; el código que gestiona las peticiones en obscurify.ai no lo es.',
          '**La privacidad en la práctica.** No se probaron las afirmaciones de no almacenamiento, no vinculación y cifrado; los tiempos, tu dirección de red y lo que escribes aún pueden identificarte.',
          '**La dirección.** La política de privacidad y los términos dan una dirección en Baltimore (Maryland), mientras que la página About da una en Washington, DC.',
          '**El número de modelos.** La cifra de más de 300 procede del sitio.',
          '**La calidad de uso.** No se probaron la velocidad, la calidad de las respuestas, el modo local ni las apps.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[LibreChat](/es/power-local-llm/librechat-review)',
            'Plataformas': 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat multimodelo de código abierto con funciones de equipo que alojas tú mismo',
          },
          {
            'App': '[LobeChat](/es/local-llms/lobechat-review)',
            'Plataformas': 'Web, escritorio',
            'Precio / licencia': 'Freemium / licencia LobeHub',
            'Diferencia clave': 'Interfaz de chat pulida con mercado de plugins',
          },
          {
            'App': '[Open WebUI](/es/local-llms/open-webui-review)',
            'Plataformas': 'Web, escritorio',
            'Precio / licencia': 'Gratis / Open WebUI License',
            'Diferencia clave': 'Interfaz autoalojada tipo ChatGPT con RAG integrado, normalmente usada con modelos locales',
          },
          {
            'App': '[Big-AGI](/es/local-llms/big-agi-review)',
            'Plataformas': 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Interfaz multiproveedor con personas; traes tus propias claves de API',
          },
        ],
        note: 'Los detalles de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la página de cada app. A diferencia de ellas, Obscurify.ai es un servicio alojado que vende el acceso a los modelos por sí mismo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es seguro usar Obscurify.ai?',
            a: 'No pide identidad y afirma no guardar chats legibles, pero el proveedor del modelo recibe tu consulta y el código del servidor no es público. No envíes datos de salud u otros igual de sensibles a un modelo en la nube (lo dice la política); en el modo local la consulta no sale de tu dispositivo.',
          },
          {
            q: '¿Obscurify.ai es gratis o limitado?',
            a: 'Las dos cosas: el chat de invitado es gratis pero se limita a un modelo y a un tope de mensajes por hora; los demás modelos se pagan con saldo prepago. Los modelos punteros requieren Basic o superior; los sin censura, Pro o superior.',
          },
          {
            q: '¿Cómo pago sin vincular el pago a mi cuenta?',
            a: 'Elige la opción de vale ciego al añadir saldo. La política recomienda además Tor o una VPN y dejar que el vale espere antes de canjearlo.',
          },
          {
            q: '¿Obscurify.ai es de código abierto?',
            a: 'En parte. El cliente web y la app Android son GPL-3.0 y la biblioteca unlinkable-inference es MIT o Apache 2.0, pero el código del servidor de obscurify.ai no está publicado.',
          },
          {
            q: '¿Obscurify.ai funciona sin conexión?',
            a: 'Solo el modo local, tras descargar el archivo del modelo desde Hugging Face, que ve tu dirección IP y el archivo elegido. El chat en la nube necesita conexión.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Obscurify.ai es un chat de IA alojado diseñado para no saber quién eres. Nombra a su operador y publica el código de sus clientes, pero el código del servidor en producción no está publicado, los registros web guardan las IP 30 días y el proveedor del modelo sigue leyendo las consultas en la nube. Encaja con quien quiere modelos en la nube sin correo y acepta esa confianza; quien necesite un montaje verificable debería comparar opciones autoalojadas como [LibreChat](/es/power-local-llm/librechat-review) u [Open WebUI](/es/local-llms/open-webui-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Obscurify.ai](https://obscurify.ai) y [página About](https://obscurify.ai/about) — descripción del producto, operador y fecha de lanzamiento, límites de invitado.',
          '[Precios de Obscurify.ai](https://obscurify.ai/pricing) — planes y facturación.',
          '[Política de privacidad](https://obscurify.ai/privacy) y [términos del servicio](https://obscurify.ai/terms) — datos, retención, proveedores, pagos y requisitos; ambos actualizados el 11 de diciembre de 2026.',
          '[Página del modo cifrado](https://obscurify.ai/end-to-end-encrypted-ai-chat) y [tutorial del modo local](https://obscurify.ai/tutorials/local_mode) — funcionamiento y límites de ambos modos.',
          '[Obscurify-ai en GitHub](https://github.com/Obscurify-ai) — código fuente, licencias, versiones y README.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) y [página de Android](https://obscurify.ai/android) — disponibilidad de la app y fecha de actualización.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de LibreChat](/es/power-local-llm/librechat-review) — una interfaz de chat multimodelo de código abierto que alojas tú mismo.',
          '[Reseña de Open WebUI](/es/local-llms/open-webui-review) — una interfaz autoalojada para modelos locales con RAG integrado.',
          '[Reseña de LobeChat](/es/local-llms/lobechat-review) — una interfaz de chat pulida con mercado de plugins.',
          '[Reseña de Big-AGI](/es/local-llms/big-agi-review) — una interfaz de chat multiproveedor con personas.',
          '[Asistentes de chat con LLM locales: comparativa](/es/power-local-llm/local-llm-chat-assistants-compared) — la comparativa de la categoría.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-fr.webp',
    title: 'Test d\'Obscurify.ai : chat IA anonyme avec mode local optionnel',
    seoTitle: 'Test d\'Obscurify.ai : chat IA anonyme avec mode local',
    intro: 'Obscurify.ai est un service de chat IA sur [obscurify.ai](https://obscurify.ai) qui se présente comme « votre VPN pour l\'IA » : le compte est un code aléatoire de 20 caractères au lieu d\'une adresse e-mail, et le site recense plus de 300 modèles cloud. Un mode local exécute de petits modèles ouverts dans le navigateur. Cet avis reprend le site, ses textes juridiques, le code public sur GitHub et la fiche Google Play ; PromptQuorum n\'a pas testé le service.',
    metaDescription: 'Obscurify.ai est-il sûr ? Avis sur le chat invité gratuit, les offres payantes, l\'application Android, le mode local et les données journalisées.',
    twitterDescription: 'Avis sur Obscurify.ai : chat IA anonyme sur le web et Android. Qui l\'exploite, son coût, ce que la politique de confidentialité dit journaliser et ce qui reste non vérifié.',
    audience: 'Les personnes qui veulent utiliser des modèles d\'IA cloud sans e-mail ni numéro de téléphone et qui doivent savoir ce que les sources confirment, ce que seul l\'exploitant affirme et ce qui reste inconnu.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Obscurify.ai',
    targetKeywords: [
      'test obscurify',
      'obscurify ai',
      'chat ia anonyme',
      'chat ia privé sans e-mail',
      'exécuter des modèles gguf dans le navigateur',
      'chat ia payé en bitcoin monero',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai est un chat IA anonyme pour le web et Android, exploité par la société américaine CryptoTalks LLC, qui ne demande ni e-mail ni téléphone.** Les invités discutent gratuitement, mais les requêtes cloud parviennent aux fournisseurs de modèles, et certains peuvent les conserver.',
    quickAnswerTop: {
      fr: {
        question: 'Obscurify.ai est-il sûr, et est-il gratuit ?',
        answer: 'Le chat invité est gratuit mais limité. Selon la politique de confidentialité, les requêtes et réponses lisibles ne sont pas stockées, mais le fournisseur du modèle reçoit le texte. Ni l\'un ni l\'autre n\'a été testé de manière indépendante.',
        bullets: [
          'Les invités disposent d\'un seul modèle, DeepSeek V4 Flash, et de 30 messages par heure.',
          'N\'envoyez pas de données de santé ou aussi sensibles à un modèle cloud (la politique le demande) ; en mode local, la requête reste sur votre appareil.',
          'Les conditions excluent le Royaume-Uni et les moins de 18 ans.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce qu\'Obscurify.ai ?', anchor: 'what-is-obscurify' },
      { label: 'Où le trouver', anchor: 'get-it' },
      { label: 'Offres et tarifs', anchor: 'plans-and-pricing' },
      { label: 'Fonctions et mode local', anchor: 'key-features' },
      { label: 'Sécurité, confidentialité et flux de données', anchor: 'privacy' },
      { label: 'Le mot du fondateur', anchor: 'from-the-maker' },
      { label: 'À qui il convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai est un chat IA hébergé qui vend l\'accès à des modèles cloud sans demander qui vous êtes, avec un mode navigateur qui exécute de petits modèles ouverts sur votre propre appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous discutez en invité ou créez un code de 20 caractères, ajoutez un crédit prépayé et choisissez un modèle. Le modèle doit quand même lire votre requête : le parcours choisi compte donc.',
          },
        ],
        items: [
          'Portée : le site recense plus de 300 modèles, dont des modèles de pointe et non censurés, derrière un seul compte.',
          'Exploitant : CryptoTalks LLC, société américaine nommée dans la politique de confidentialité et les conditions.',
          'Limite de confidentialité : les journaux du serveur web conservent l\'adresse IP et les informations du navigateur 30 jours ; les sessions privées sont journalisées sans elles.',
          'Code : le client web, l\'application Android et la bibliothèque de bons sont publics ; le code du serveur en production ne l\'est pas.',
          'Plateformes : tout navigateur, un service onion Tor, une application sur Google Play et un APK sur GitHub (0.8.78, mis à jour le 16 décembre 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur le site officiel, sa politique de confidentialité et ses conditions, les dépôts GitHub publics et la fiche Google Play. Il n\'implique aucun usage pratique, analyse de trafic ni benchmark.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'Qu\'est-ce qu\'Obscurify.ai ?',
        content: [
          '**Selon son site, Obscurify.ai s\'intercale entre vous et les fournisseurs de modèles, retire de chaque requête les éléments identifiants comme votre adresse IP et la transmet avec ses propres identifiants.** Vous n\'avez besoin ni d\'e-mail, ni de numéro de téléphone, ni de nom d\'utilisateur, ni de mot de passe. Le compte est un code aléatoire de 20 caractères à conserver, car le service n\'en garde qu\'une copie brouillée et ne peut pas le récupérer (les anciens comptes ont un numéro à 16 chiffres).',
          'Le mode local exécute de petits modèles GGUF ouverts dans le navigateur via llama.cpp compilé en WebAssembly, sur le processeur. Le tutoriel du site fixe le plafond à environ 3 milliards de paramètres, en texte seul, et annonce environ 4 tokens par seconde avec Qwen 2.5 0.5B et environ 1 avec Llama 3.2 3B ; ce sont les chiffres de l\'exploitant. Selon le tutoriel, aucune requête réseau ne quitte l\'onglet pendant la conversation.',
          '**Le site indique être exploité par CryptoTalks LLC aux États-Unis et avoir été lancé sous le nom CryptoTalks en novembre 2023.** Le créateur a indiqué à PromptQuorum qu\'il a été renommé Obscurify.ai en juillet 2025 et qu\'il figure sur Monerica depuis mars 2024 ; PromptQuorum n\'a pas vérifié ces deux dates ni la société dans un registre. Les dépôts GitHub sont plus récents : le premier date du 21 octobre 2026. « Obscurify » tout court désigne aussi une application de statistiques Spotify sans lien.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**La version web ne nécessite aucune installation : ouvrez le site et discutez en invité.** Pour Android, il existe une application sur Google Play et un APK sur GitHub, à partir d\'Android 7.',
        ],
        columns: ['Plateforme', 'Où le trouver'],
        rows: [
          {
            'Plateforme': 'Web (tout navigateur)',
            'Où le trouver': '[obscurify.ai](https://obscurify.ai) (chat invité)',
          },
          {
            'Plateforme': 'Android (Google Play)',
            'Où le trouver': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (sans paiement intégré)',
          },
          {
            'Plateforme': 'Android (APK)',
            'Où le trouver': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (installation manuelle)',
          },
          {
            'Plateforme': 'Code source',
            'Où le trouver': '[Obscurify-ai sur GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'Plateforme': 'Site web',
            'Où le trouver': '[obscurify.ai](https://obscurify.ai) (aussi via Tor)',
          },
          {
            'Plateforme': 'Confidentialité',
            'Où le trouver': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'Version examinée : Android 0.8.78, publiée sur GitHub le 16 décembre 2026 ; Google Play affiche une mise à jour le même jour. L\'application web n\'a pas de numéro de version. L\'APK de GitHub ne se met pas à jour seul et exige d\'autoriser l\'installation depuis votre navigateur. La version Google Play n\'a pas de modèles non censurés.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Offres et tarifs',
        content: [
          '**Le chat invité est gratuit ; l\'usage payant repose sur un solde prépayé, facturé au token ou par abonnement mensuel.** Les prix sont en dollars américains.',
        ],
        columns: ['Offre', 'Prix', 'Contenu'],
        rows: [
          {
            'Offre': 'Invité',
            'Prix': 'Gratuit',
            'Contenu': 'DeepSeek V4 Flash, 30 messages par heure',
          },
          {
            'Offre': 'Pay As You Go',
            'Prix': '0 $ par mois',
            'Contenu': 'Au token ; ni modèles de pointe ni non censurés',
          },
          {
            'Offre': 'Basic',
            'Prix': '29 $ par mois',
            'Contenu': 'Modèles de pointe, 29 $, max. 7 $/semaine',
          },
          {
            'Offre': 'Pro',
            'Prix': '39 $ par mois',
            'Contenu': 'Non censurés aussi, 50 $, max. 12 $/semaine',
          },
          {
            'Offre': 'Dev',
            'Prix': '349 $ par mois',
            'Contenu': 'Agents de code, 390 $, max. 90 $/semaine',
          },
          {
            'Offre': 'Max',
            'Prix': '649 $ par mois',
            'Contenu': '720 $ de crédit, max. 170 $/semaine',
          },
        ],
        note: 'Pro coûte aussi 390 $ par an. Selon la page des tarifs et les conditions, les offres se renouvellent chaque mois sur votre solde, les dépôts ne sont pas remboursables et le crédit n\'expire pas tant que le compte est utilisé ; un compte sans connexion ni dépense pendant cinq ans peut être fermé et son crédit perdu. Paiement par carte, Monero, Bitcoin, Lightning, USDT, USDC ou ETH.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et mode local',
        content: [
          '**Le chat cloud est le produit principal.** Les éléments suivants proviennent du site, de son journal des modifications et des README GitHub.',
        ],
        items: [
          '**Chat.** Réponses en continu, recherche web, raisonnement repliable et pièces jointes ; les documents sont lus sur votre appareil et envoyés sous forme de texte.',
          '**Historique.** Il est conservé dans votre navigateur ou sur votre téléphone. Le site propose aussi une synchronisation chiffrée entre appareils, mais ses propres pages divergent sur les comptes ou offres qui en bénéficient. Selon la politique de confidentialité, avec un code de compte, les chats enregistrés se synchronisent automatiquement après connexion ; vous pouvez désactiver cette option.',
          '**Sessions privées.** Dans le chat web et Android avec un compte connecté, chaque conversation est payée avec des bons à signature aveugle (RFC 9474), ce qui, selon le site, l\'empêche de relier les chats à un compte. Les requêtes API sont rattachées à votre compte, sauf avec le proxy open source.',
          '**Mode chiffré.** Pour 18 modèles ouverts exécutés dans des enclaves matérielles Intel TDX, les requêtes sont chiffrées sur votre appareil afin que le serveur d\'Obscurify.ai ne puisse pas les lire, selon le site. Les images ne sont pas prises en charge.',
          '**API.** Compatible OpenAI et Anthropic ; la page des tarifs indique qu\'elle fonctionne avec toutes les offres. Le site propose aussi la génération d\'images.',
          '**Tor.** Le site propose un service onion. La version GitHub de l\'application Android intègre Tor, pas la version Google Play.',
        ],
        note: 'Les nombres de modèles, benchmarks et tutoriels du site sont ceux de l\'exploitant ; aucun n\'a été testé ici.',
      },
      privacy: {
        id: 'privacy',
        title: 'Sécurité, confidentialité et flux de données',
        content: [
          '**Selon la politique de confidentialité (mise à jour le 11 décembre 2026), les requêtes et réponses de chat lisibles ne sont pas enregistrées sur ses serveurs.** Les conversations sont gardées en mémoire jusqu\'à 1 heure, puis supprimées. Les copies synchronisées sont chiffrées avec une clé que l\'exploitant dit ne jamais recevoir.',
          '**La principale limite est le fournisseur du modèle.** Obscurify.ai dit retirer les métadonnées comme votre adresse IP avant la transmission, mais le fournisseur reçoit quand même le texte. Pour les modèles sans étiquette ZDR, sa politique peut lui permettre de le conserver ou de l\'utiliser pour l\'entraînement, et l\'étiquette elle-même repose sur les politiques publiées des fournisseurs, pas sur des accords négociés séparément. La politique indique qu\'il n\'y a aucun traceur d\'analyse ou de publicité tiers et demande de ne pas saisir de données de santé ou d\'autres données sensibles. Des modèles non censurés sont proposés ; ce que vous générez avec eux relève de votre responsabilité.',
          '**L\'usage avec un compte connecté laisse des traces.** La politique mentionne des données de facturation (identifiant utilisateur, coût, nombre de tokens, nom du modèle et horodatage) et un cookie de connexion de 30 jours. Elle décrit aussi un signalement des clics publicitaires à Google ou Meta, désactivé à ce jour selon elle.',
        ],
        columns: ['Question', 'Ce que disent les sources'],
        rows: [
          {
            'Question': 'Les chats sont-ils stockés ?',
            'Ce que disent les sources': 'Pas en clair ; 1 h en mémoire, copies sync chiffrées',
          },
          {
            'Question': 'Que journalise-t-on ?',
            'Ce que disent les sources': 'IP, navigateur, page et heure, 30 jours',
          },
          {
            'Question': 'Qui lit la requête ?',
            'Ce que disent les sources': 'Le fournisseur du modèle utilisé',
          },
          {
            'Question': 'Un paiement est-il traçable ?',
            'Ce que disent les sources': 'Recharge oui ; bon : pas au compte (Stripe voit la carte)',
          },
          {
            'Question': 'Qui peut l\'utiliser ?',
            'Ce que disent les sources': 'Les adultes ; pas au Royaume-Uni',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le code du serveur en production n\'est pas publié et PromptQuorum n\'a audité aucun trafic : les déclarations sur le stockage et la journalisation sont donc celles de l\'exploitant. Pour un modèle de menace sérieux, vérifiez-les ou utilisez un modèle sur votre propre matériel.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du fondateur',
        content: [
          'L\'équipe relations médias d\'Obscurify.ai a relu la version d\'octobre 2026 de cet article et a corrigé le nom du service et son historique. L\'article a été réécrit depuis, et cette relecture ne couvre pas le nouveau texte.',
          'Tony Davis, fondateur d\'Obscurify.ai, a communiqué ce qui suit en octobre 2026. Ce sont ses propres mots, et non une évaluation éditoriale indépendante de PromptQuorum ; les affirmations sur le stockage et les paiements sont celles de l\'exploitant, que PromptQuorum n\'a pas vérifiées :',
          '« La plupart des services de chat IA savent exactement qui vous êtes : votre e-mail, votre numéro de téléphone, votre carte et chaque question que vous avez posée. Obscurify.ai est né en 2023 comme un moyen de payer l\'IA avec Monero, puis est devenu une règle autour de laquelle nous concevons tout : nous préférons ne pas avoir de données plutôt que de promettre de les protéger. C\'est pourquoi les comptes ne sont qu\'un numéro aléatoire, les conversations ne sont pas stockées sur nos serveurs et les paiements passent par des bons signés à l\'aveugle, de sorte que nous ne pouvons pas relier un paiement à un compte. Ensuite, nous voulons déplacer davantage de travail vers l\'appareil de l\'utilisateur : des modèles locaux plus rapides et plus grands, davantage de code open source et des moyens pour que les utilisateurs vérifient nos affirmations plutôt que de nous croire sur parole. »',
          'La politique de confidentialité actuelle limite l\'affirmation sur les paiements : par défaut, une recharge est enregistrée sur votre compte, et seule l\'option du bon aveugle ne peut pas être reliée à son paiement. Les nouveaux comptes utilisent un code de 20 caractères.',
        ],
        note: '— Tony Davis, fondateur d\'Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les personnes qui refusent de donner un e-mail ou un numéro de téléphone à un service d\'IA.** Un code bien conservé suffit.',
          '**Les utilisateurs qui veulent des modèles cloud, des modèles ouverts chiffrés et une petite option locale dans un seul outil.**',
          '**Les développeurs qui veulent un point d\'accès pour de nombreux modèles.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Le serveur en production.** Les clients et la bibliothèque de bons sont publics ; le code qui traite les requêtes sur obscurify.ai ne l\'est pas.',
          '**La confidentialité en pratique.** Les affirmations de non-stockage, de non-corrélation et de chiffrement n\'ont pas été testées ; le moment des envois, votre adresse réseau et ce que vous tapez peuvent encore vous identifier.',
          '**L\'adresse.** La politique de confidentialité et les conditions indiquent une adresse à Baltimore (Maryland), la page About une adresse à Washington, DC.',
          '**Le nombre de modèles.** Le chiffre de plus de 300 vient du site.',
          '**La qualité à l\'usage.** La vitesse, la qualité des réponses, le mode local et les applications n\'ont pas été testés.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[LibreChat](/fr/power-local-llm/librechat-review)',
            'Plateformes': 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat multimodèle open source avec fonctions d\'équipe, que vous hébergez vous-même',
          },
          {
            'Application': '[LobeChat](/fr/local-llms/lobechat-review)',
            'Plateformes': 'Web, bureau',
            'Prix / licence': 'Freemium / licence LobeHub',
            'Différence clé': 'Interface de chat soignée avec une place de marché de plugins',
          },
          {
            'Application': '[Open WebUI](/fr/local-llms/open-webui-review)',
            'Plateformes': 'Web, bureau',
            'Prix / licence': 'Gratuit / Open WebUI License',
            'Différence clé': 'Interface auto-hébergée de type ChatGPT avec RAG intégré, généralement utilisée avec des modèles locaux',
          },
          {
            'Application': '[Big-AGI](/fr/local-llms/big-agi-review)',
            'Plateformes': 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Interface multifournisseur avec personas ; vous apportez vos propres clés d\'API',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la page de chaque application. Contrairement à elles, Obscurify.ai est un service hébergé qui vend lui-même l\'accès aux modèles.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Obscurify.ai est-il sûr ?',
            a: 'Il ne demande aucune identité et dit ne stocker aucun chat lisible, mais le fournisseur du modèle reçoit votre requête et le code du serveur n\'est pas public. N\'envoyez pas de données de santé ou aussi sensibles à un modèle cloud (la politique le demande) ; en mode local, la requête reste sur votre appareil.',
          },
          {
            q: 'Obscurify.ai est-il gratuit ou limité ?',
            a: 'Les deux : le chat invité est gratuit mais limité à un modèle et à un nombre de messages par heure ; les autres modèles sont payés sur un solde prépayé. Les modèles de pointe exigent au moins Basic, les non censurés au moins Pro.',
          },
          {
            q: 'Comment payer sans relier le paiement à mon compte ?',
            a: 'Choisissez l\'option du bon aveugle au moment de recharger. La politique recommande aussi Tor ou un VPN et de laisser le bon attendre avant de l\'utiliser.',
          },
          {
            q: 'Obscurify.ai est-il open source ?',
            a: 'En partie. Le client web et l\'application Android sont sous GPL-3.0 et la bibliothèque unlinkable-inference sous MIT ou Apache 2.0, mais le code du serveur d\'obscurify.ai n\'est pas publié.',
          },
          {
            q: 'Obscurify.ai fonctionne-t-il hors ligne ?',
            a: 'Seul le mode local, après le téléchargement du fichier du modèle depuis Hugging Face, qui voit alors votre adresse IP et le fichier choisi. Le chat cloud exige une connexion.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Obscurify.ai est un chat IA hébergé conçu pour ne pas savoir qui vous êtes. Il nomme son exploitant et publie le code de ses clients, mais le code du serveur en production n\'est pas publié, les journaux web conservent les adresses IP 30 jours et le fournisseur du modèle lit toujours les requêtes cloud. Il convient à ceux qui veulent des modèles cloud sans e-mail et acceptent cette confiance ; pour un dispositif vérifiable, comparez des solutions auto-hébergées comme [LibreChat](/fr/power-local-llm/librechat-review) ou [Open WebUI](/fr/local-llms/open-webui-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d\'Obscurify.ai](https://obscurify.ai) et [page About](https://obscurify.ai/about) — description du produit, exploitant et date de lancement, limites invité.',
          '[Tarifs d\'Obscurify.ai](https://obscurify.ai/pricing) — offres et facturation.',
          '[Politique de confidentialité](https://obscurify.ai/privacy) et [conditions d\'utilisation](https://obscurify.ai/terms) — données, conservation, fournisseurs, paiements et éligibilité ; mises à jour le 11 décembre 2026.',
          '[Page du mode chiffré](https://obscurify.ai/end-to-end-encrypted-ai-chat) et [tutoriel du mode local](https://obscurify.ai/tutorials/local_mode) — fonctionnement et limites des deux modes.',
          '[Obscurify-ai sur GitHub](https://github.com/Obscurify-ai) — code source, licences, versions et README.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) et [page Android](https://obscurify.ai/android) — disponibilité de l\'application et date de mise à jour.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de LibreChat](/fr/power-local-llm/librechat-review) — une interface de chat multimodèle open source à héberger soi-même.',
          '[Test d\'Open WebUI](/fr/local-llms/open-webui-review) — une interface auto-hébergée pour modèles locaux avec RAG intégré.',
          '[Test de LobeChat](/fr/local-llms/lobechat-review) — une interface de chat soignée avec une place de marché de plugins.',
          '[Test de Big-AGI](/fr/local-llms/big-agi-review) — une interface de chat multifournisseur avec personas.',
          '[Assistants de chat LLM locaux comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — la comparaison de la catégorie.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-ja.webp',
    title: 'Obscurify.aiレビュー：ローカルモードも使える匿名AIチャット',
    seoTitle: 'Obscurify.aiレビュー：匿名AIチャットの安全性',
    intro: 'Obscurify.aiは[obscurify.ai](https://obscurify.ai)で提供されているAIチャットサービスで、自らを「AIのためのVPN」と称しています。アカウントはメールアドレスではなくランダムな20文字のコードで、サイトには300以上のクラウドモデルが掲載されています。ローカルモードでは、小型のオープンモデルをブラウザ内で実行します。本レビューは、ウェブサイト、法的文書、GitHubの公開コード、Google Playの掲載情報を確認した内容です。PromptQuorumは実際の使用テストを行っていません。',
    metaDescription: 'Obscurify.aiは安全か。無料のゲストチャット、有料プラン、Androidアプリ、ローカルモード、プライバシーポリシーが記録すると述べる内容を解説します。',
    twitterDescription: 'Obscurify.aiレビュー：ウェブとAndroidで使える匿名AIチャット。運営者、料金、ポリシーが記録すると述べる内容、未検証の点をまとめました。',
    audience: 'メールアドレスや電話番号を使わずにクラウドのAIモデルを利用したい方で、情報源で確認できること、運営者の主張にすぎないこと、不明なことを知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Obscurify.ai レビュー',
    targetKeywords: [
      'obscurify レビュー',
      'obscurify ai',
      '匿名 ai チャット',
      'メール不要 ai チャット',
      'ブラウザで gguf モデルを実行',
      'ビットコイン モネロ で支払う ai チャット',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.aiは、米国のCryptoTalks LLCが運営するウェブとAndroid向けの匿名AIチャットで、メールも電話番号も求めません。** ゲストは無料で使えますが、クラウドへの入力はモデル提供元に届き、保存できる提供元もあります。',
    quickAnswerTop: {
      ja: {
        question: 'Obscurify.aiは安全ですか。無料で使えますか。',
        answer: 'ゲストチャットは無料ですが制限があります。プライバシーポリシーによれば、読める形の入力と回答は保存されませんが、モデル提供元はテキストを受け取ります。いずれも独立した検証はされていません。',
        bullets: [
          'ゲストが使えるモデルはDeepSeek V4 Flashのみで、1時間に30メッセージまでです。',
          '健康情報などの機密データはクラウドモデルに送らないでください（ポリシーの要請）。ローカルモードでは入力は端末内にとどまります。',
          '利用規約は英国と18歳未満を対象外としています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Obscurify.aiとは?', anchor: 'what-is-obscurify' },
      { label: '入手方法', anchor: 'get-it' },
      { label: 'プランと料金', anchor: 'plans-and-pricing' },
      { label: '機能とローカルモード', anchor: 'key-features' },
      { label: '安全性、プライバシー、データの流れ', anchor: 'privacy' },
      { label: '創業者から', anchor: 'from-the-maker' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.aiは、身元を尋ねずにクラウドモデルの利用権を販売するホスト型AIチャットで、小型のオープンモデルを自分の端末で動かすブラウザモードも備えています。',
          },
          {
            type: 'plain-terms',
            text: 'ゲストとして使うか20文字のコードを作り、前払い残高を入れてモデルを選びます。モデルは入力内容を読む必要があるため、どの経路を選ぶかが重要です。',
          },
        ],
        items: [
          '対応範囲：サイトには、最先端モデルや検閲なしモデルを含む300以上のモデルが、1つのアカウントで使えると記載されています。',
          '運営者：プライバシーポリシーと利用規約に記載されている米国企業CryptoTalks LLCです。',
          'プライバシーの限界：ウェブサーバーのログはIPアドレスとブラウザ情報を30日間保持します。プライベートセッションはこれらを除いて記録されます。',
          'コード：ウェブクライアント、Androidアプリ、バウチャーライブラリは公開されていますが、稼働中のサーバーのコードは非公開です。',
          '対応環境：任意のブラウザ、TorのOnionサービス、Google Playのアプリ、GitHubのAPK（0.8.78、2026年12月16日更新）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは公式サイト、プライバシーポリシーと利用規約、GitHubの公開リポジトリ、Google Playの掲載情報を確認した内容に基づきます。実際の使用、通信解析、ベンチマークは行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'Obscurify.aiとは?',
        content: [
          '**公式サイトによると、Obscurify.aiは利用者とモデル提供元の間に入り、各リクエストからIPアドレスなどの識別情報を取り除いて、自社の認証情報で転送します。** メールアドレス、電話番号、ユーザー名、パスワードは不要です。アカウントはランダムな20文字のコードで、サービス側はスクランブル化したコピーしか持たず復元できないため、利用者自身が保管する必要があります（以前のアカウントは16桁の番号です）。',
          'ローカルモードは、WebAssemblyにコンパイルしたllama.cppを使い、小型のオープンGGUFモデルをブラウザ内のCPUで実行します。サイトのチュートリアルでは上限は約30億パラメータ、テキストのみで、Qwen 2.5 0.5Bで毎秒約4トークン、Llama 3.2 3Bで毎秒約1トークンとされています。これらは運営者の数値です。チュートリアルによると、チャット中にタブから外へ出るネットワークリクエストはありません。',
          '**サイトによると、米国のCryptoTalks LLCが運営しており、2023年11月にCryptoTalksとして開始しました。** 開発元はPromptQuorumに、2025年7月にObscurify.aiへ改称し、2024年3月からMonericaに掲載されていると伝えています。この2つの日付と会社の登記はPromptQuorumでは確認していません。GitHubのリポジトリはより新しく、最初のものは2026年10月21日付です。なお「Obscurify」だけでは、無関係のSpotify統計アプリも存在します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ウェブ版はインストール不要で、サイトを開けばゲストとしてチャットできます。** Android向けにはGoogle Playのアプリと、GitHubのAPKがあり、Android 7以降に対応します。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'ウェブ（任意のブラウザ）',
            '入手先': '[obscurify.ai](https://obscurify.ai)（ゲストチャット）',
          },
          {
            'プラットフォーム': 'Android（Google Play）',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play)（アプリ内決済なし）',
          },
          {
            'プラットフォーム': 'Android（APK）',
            '入手先': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases)（手動インストール）',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHubのObscurify-ai](https://github.com/Obscurify-ai)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[obscurify.ai](https://obscurify.ai)（Torにも対応）',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: '確認したバージョン：Android版0.8.78、2026年12月16日にGitHubで公開。Google Playでも同日の更新が表示されています。ウェブ版にはバージョン番号がありません。GitHubのAPKは自動更新されず、ブラウザからのインストールを許可する必要があります。Google Play版には検閲なしモデルがありません。',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'プランと料金',
        content: [
          '**ゲストチャットは無料で、有料利用は前払い残高からトークン単位、または月額プランで支払います。** 価格は米ドルです。',
        ],
        columns: ['プラン', '価格', '含まれる内容'],
        rows: [
          {
            'プラン': 'ゲスト',
            '価格': '無料',
            '含まれる内容': 'DeepSeek V4 Flash、1時間30メッセージ',
          },
          {
            'プラン': 'Pay As You Go',
            '価格': '月$0',
            '含まれる内容': 'トークン課金。最先端・検閲なしモデルは対象外',
          },
          {
            'プラン': 'Basic',
            '価格': '月$29',
            '含まれる内容': '最先端モデル、$29分、週$7まで',
          },
          {
            'プラン': 'Pro',
            '価格': '月$39',
            '含まれる内容': '検閲なしも可、$50分、週$12まで',
          },
          {
            'プラン': 'Dev',
            '価格': '月$349',
            '含まれる内容': 'コーディング向け、$390分、週$90まで',
          },
          {
            'プラン': 'Max',
            '価格': '月$649',
            '含まれる内容': '$720分、週$170まで',
          },
        ],
        note: 'Proは年額$390でも利用できます。料金ページと利用規約によると、プランは残高から毎月更新され、入金は返金されず、アカウントを利用している限り残高は失効しません。5年間サインインも支出もないアカウントは閉鎖され、残高が失われる場合があります。支払いはカード、Monero、Bitcoin、Lightning、USDT、USDC、ETHに対応します。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモード',
        content: [
          '**中心となる製品はクラウドチャットです。** 以下の項目は公式サイト、変更履歴、GitHubのREADMEによるものです。',
        ],
        items: [
          '**チャット。** ストリーミング回答、ウェブ検索、折りたためる推論表示、添付ファイル。文書は端末上で読み取り、テキストとして送信します。',
          '**チャット履歴。** ブラウザまたはスマートフォンに保存されます。サイトは端末間の暗号化同期も提供していますが、どのアカウントやプランが対象かはページによって異なります。プライバシーポリシーによると、アカウントコードではサインインすると保存したチャットが自動で同期され、この機能はオフにできます。',
          '**プライベートセッション。** サインインしたウェブ版とAndroid版のチャットでは、会話ごとにブラインド署名バウチャー（RFC 9474）で支払います。サイトによると、これによりチャットをアカウントに結び付けられなくなります。APIリクエストは、オープンソースのプロキシを使わない限りアカウントに紐付きます。',
          '**暗号化モード。** Intel TDXのハードウェアエンクレーブで動く18のオープンモデルでは、入力が端末上で暗号化され、サイトによるとObscurify.aiのサーバーは内容を読めません。画像には対応していません。',
          '**API。** OpenAIとAnthropicの両形式に対応し、料金ページではすべてのプランで使えるとされています。サイトは画像生成も提供しています。',
          '**Tor。** サイトはOnionサービスを提供しています。AndroidアプリのGitHub版にはTorが内蔵されていますが、Google Play版にはありません。',
        ],
        note: 'サイトに掲載されているモデル数、ベンチマーク、チュートリアルは運営者によるもので、本レビューでは検証していません。',
      },
      privacy: {
        id: 'privacy',
        title: '安全性、プライバシー、データの流れ',
        content: [
          '**プライバシーポリシー（2026年12月11日更新）によると、読める形のチャットの入力と回答はサーバーに保存されません。** 会話は最大1時間メモリに保持された後、削除されます。同期されたコピーは、運営者が受け取ることはないとする鍵で暗号化されます。',
          '**最大の限界はモデル提供元です。** Obscurify.aiは転送前にIPアドレスなどのメタデータを取り除くとしていますが、提供元はテキストを受け取ります。ZDRラベルのないモデルでは、提供元の方針により保存や学習への利用が認められる場合があります。ラベル自体も、個別に交渉した契約ではなく、提供元の公開方針に基づくものです。ポリシーでは第三者の解析や広告のトラッカーはないとし、健康情報などの機密データを入力しないよう求めています。無検閲モデルも提供されており、それらで生成した内容の責任は利用者にあります。',
          '**サインインして使うと記録が残ります。** ポリシーには、請求記録（ユーザーID、料金、トークン数、モデル名、日時）と30日間有効のログインCookieが記載されています。GoogleやMetaへの広告クリックの報告についても説明していますが、現在は停止しているとしています。',
        ],
        columns: ['質問', '情報源の記載'],
        rows: [
          {
            '質問': 'チャットは保存される？',
            '情報源の記載': '読める形では不保存。メモリ1時間、同期分は暗号化保存',
          },
          {
            '質問': '何が記録される？',
            '情報源の記載': 'IP、ブラウザ、ページ、時刻を30日間',
          },
          {
            '質問': '入力を読むのは誰？',
            '情報源の記載': '経路の先のモデル提供元',
          },
          {
            '質問': '支払いは追跡できる？',
            '情報源の記載': '通常の入金は追跡可。バウチャーはアカウントと非連結（Stripeはカードを把握）',
          },
          {
            '質問': '利用できる人は？',
            '情報源の記載': '成人のみ。英国では提供なし',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '稼働中のサーバーのコードは公開されておらず、PromptQuorumは通信の監査もしていません。保存や記録に関する記述は運営者の主張です。深刻な脅威を想定する場合は、ご自身で検証するか、手元のハードウェアでモデルを動かしてください。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '創業者から',
        content: [
          'Obscurify.aiのメディア担当チームは、本記事の2026年10月版を確認し、サービス名と沿革を訂正しました。その後、記事は書き直されており、この確認は新しい本文を対象としていません。',
          'Obscurify.ai創業者のTony Davis氏は2026年10月に次のように述べました。これは同氏自身の言葉であり、PromptQuorumの独立した編集評価ではありません。保存と支払いに関する記述は運営者の主張で、PromptQuorumは検証していません。',
          '「ほとんどのAIチャットサービスは、あなたが誰なのかを正確に把握しています。メールアドレス、電話番号、カード、そしてこれまでにした質問のすべてです。Obscurify.aiは2023年に、Moneroを使ってAIの料金を支払う手段として始まり、やがてすべての設計の軸となるルールへと育ちました。データを守ると約束するより、そもそもデータを持たないほうがよい、というルールです。そのため、アカウントはランダムな番号にすぎず、チャットは当社のサーバーに保存されず、支払いはブラインド署名されたバウチャーを通じて行われるので、支払いとアカウントを結び付けることができません。次の目標は、より多くの処理をユーザーのデバイス側に移すことです。より高速で大規模なローカルモデル、より多くのオープンソースコード、そして利用者が私たちの主張を信じるのではなく自分で検証できる手段を目指します。」',
          '現在のプライバシーポリシーは、支払いに関する発言に条件を加えています。標準では入金はアカウントに記録され、支払いと結び付けられないのはブラインドバウチャーを選んだ場合のみです。新しいアカウントは20文字のコードを使います。',
        ],
        note: '— Tony Davis氏、Obscurify.ai創業者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**AIサービスにメールアドレスや電話番号を渡したくない人。** 保管したコードだけで使えます。',
          '**クラウドモデル、暗号化されたオープンモデル、小規模なローカル実行を1つのツールで使いたい人。**',
          '**多数のモデルを1つのエンドポイントで使いたい開発者。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**稼働中のサーバー。** クライアントとバウチャーライブラリは公開されていますが、obscurify.aiでリクエストを処理するコードは非公開です。',
          '**実際のプライバシー保護。** 不保存、非連結、暗号化の主張は検証していません。送信のタイミング、ネットワークアドレス、入力内容から身元が特定される可能性は残ります。',
          '**所在地。** プライバシーポリシーと利用規約はメリーランド州ボルチモアの住所を、AboutページはワシントンDCの住所を記載しています。',
          '**モデル数。** 300以上という数字はサイトによるものです。',
          '**実際の使い心地。** 速度、回答品質、ローカルモード、アプリは検証していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[LibreChat](/ja/power-local-llm/librechat-review)',
            'プラットフォーム': 'ウェブ',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'チーム機能を備えた、自分でホストするオープンソースのマルチモデルチャット',
          },
          {
            'アプリ': '[LobeChat](/ja/local-llms/lobechat-review)',
            'プラットフォーム': 'ウェブ、デスクトップ',
            '価格 / ライセンス': 'フリーミアム / LobeHubライセンス',
            '主な違い': 'プラグインマーケットプレイスを備えた洗練されたチャット画面',
          },
          {
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            'プラットフォーム': 'ウェブ、デスクトップ',
            '価格 / ライセンス': '無料 / Open WebUI License',
            '主な違い': 'RAG内蔵のセルフホスト型ChatGPT風画面で、通常はローカルモデルと併用',
          },
          {
            'アプリ': '[Big-AGI](/ja/local-llms/big-agi-review)',
            'プラットフォーム': 'ウェブ',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ペルソナ付きのマルチプロバイダー対応フロントエンドで、自分のAPIキーを使用',
          },
        ],
        note: '競合の詳細は変わりやすいため、各アプリのページで最新の価格・ライセンス・対応プラットフォームを確認してください。これらと異なり、Obscurify.aiはモデルへのアクセス自体を販売するホスト型サービスです。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Obscurify.aiは安全ですか。',
            a: '身元を求めず、読める形のチャットは保存しないとしていますが、モデル提供元は入力を受け取り、サーバーのコードは非公開です。健康情報などの機密データはクラウドモデルに送らないでください（ポリシーの要請）。ローカルモードでは入力は端末内にとどまります。',
          },
          {
            q: 'Obscurify.aiは無料ですか、制限がありますか。',
            a: '両方です。ゲストチャットは無料ですが、モデルは1つで1時間あたりの上限があります。ほかのモデルは前払い残高から支払います。最先端モデルはBasic以上、検閲なしモデルはPro以上が必要です。',
          },
          {
            q: '支払いをアカウントに結び付けないようにするには。',
            a: '残高を追加するときにブラインドバウチャーを選んでください。ポリシーはTorやVPNの利用と、バウチャーを時間を置いてから適用することも推奨しています。',
          },
          {
            q: 'Obscurify.aiはオープンソースですか。',
            a: '一部がオープンソースです。ウェブクライアントとAndroidアプリはGPL-3.0、unlinkable-inferenceライブラリはMITまたはApache 2.0ですが、obscurify.aiのサーバーのコードは公開されていません。',
          },
          {
            q: 'Obscurify.aiはオフラインで使えますか。',
            a: '使えるのはローカルモードのみで、Hugging Faceからモデルファイルをダウンロードした後です。その際Hugging FaceにはIPアドレスと選んだファイルが分かります。クラウドチャットには接続が必要です。',
          },
          {
            q: 'Obscurify.aiは日本語に対応していますか。',
            a: '画面表示は英語です。日本語版のGoogle Playの掲載情報によると、Androidアプリの画面は英語ですが、日本語で話しかけるとAIモデルは日本語で答えます。ウェブ版の画面も英語です。PromptQuorumは日本語の回答品質を検証しておらず、品質は選ぶモデルによって変わる可能性があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Obscurify.aiは、利用者が誰かを知らないことを前提にしたホスト型AIチャットです。運営者を明示し、クライアントのコードを公開していますが、稼働中のサーバーのコードは非公開で、ウェブサーバーのログはIPアドレスを30日間保持し、クラウドへの入力はモデル提供元が読みます。メールなしでクラウドモデルを使い、その信頼を受け入れられる人に向いています。検証できる構成が必要な場合は、[LibreChat](/ja/power-local-llm/librechat-review)や[Open WebUI](/ja/local-llms/open-webui-review)などのセルフホスト型と比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Obscurify.ai公式サイト](https://obscurify.ai)と[Aboutページ](https://obscurify.ai/about) — 製品説明、運営者、開始時期、ゲストの制限。',
          '[Obscurify.aiの料金](https://obscurify.ai/pricing) — プラン、請求。',
          '[プライバシーポリシー](https://obscurify.ai/privacy)と[利用規約](https://obscurify.ai/terms) — データ、保存期間、提供元、支払い、利用資格。いずれも2026年12月11日更新。',
          '[暗号化モードのページ](https://obscurify.ai/end-to-end-encrypted-ai-chat)と[ローカルモードのチュートリアル](https://obscurify.ai/tutorials/local_mode) — 両モードの仕組みと制限。',
          '[GitHubのObscurify-ai](https://github.com/Obscurify-ai) — ソースコード、ライセンス、リリース、README。',
          '[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=ai.obscurify.play)と[Androidのページ](https://obscurify.ai/android) — アプリの提供状況と更新日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LibreChatレビュー](/ja/power-local-llm/librechat-review) — 自分でホストするオープンソースのマルチモデルチャット画面。',
          '[Open WebUIレビュー](/ja/local-llms/open-webui-review) — RAG内蔵のローカルモデル向けセルフホスト画面。',
          '[LobeChatレビュー](/ja/local-llms/lobechat-review) — プラグインマーケットプレイスを備えた洗練されたチャット画面。',
          '[Big-AGIレビュー](/ja/local-llms/big-agi-review) — ペルソナ付きのマルチプロバイダー対応チャットフロントエンド。',
          '[ローカルLLMチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — カテゴリ比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-pt.webp',
    title: 'Análise do Obscurify.ai: chat de IA anônimo com modo local opcional',
    seoTitle: 'Análise do Obscurify.ai: chat de IA anônimo com modo local',
    intro: 'O Obscurify.ai é um serviço de chat com IA em [obscurify.ai](https://obscurify.ai) que se apresenta como "sua VPN para IA": a conta é um código aleatório de 20 caracteres em vez de um e-mail, e o site lista mais de 300 modelos na nuvem. Um modo local roda pequenos modelos abertos dentro do navegador. Esta análise reflete o site, os textos legais, o código público no GitHub e a página no Google Play, conferidos em 18 de dezembro de 2026; o PromptQuorum não testou o serviço na prática.',
    metaDescription: 'O Obscurify.ai é seguro? Análise do chat grátis para visitantes, planos pagos, app Android, modo local e o que a política de privacidade diz registrar.',
    twitterDescription: 'Análise do Obscurify.ai: chat de IA anônimo na web e no Android. Quem opera, quanto custa, o que a política de privacidade diz registrar e o que continua sem verificação.',
    audience: 'Pessoas que querem usar modelos de IA na nuvem sem e-mail nem telefone e precisam saber o que as fontes confirmam, o que é só afirmação da operadora e o que é desconhecido.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Obscurify.ai',
    targetKeywords: [
      'análise obscurify',
      'obscurify ai',
      'chat de ia anônimo',
      'chat de ia privado sem e-mail',
      'executar modelos gguf no navegador',
      'chat de ia pago com bitcoin monero',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**O Obscurify.ai é um chat de IA anônimo para web e Android, operado pela empresa americana CryptoTalks LLC, que não pede e-mail nem telefone.** Visitantes conversam de graça, mas os prompts na nuvem chegam aos provedores de modelos, e alguns podem guardá-los.',
    quickAnswerTop: {
      pt: {
        question: 'O Obscurify.ai é seguro e é grátis?',
        answer: 'O chat de visitante é gratuito, mas limitado. Segundo a política de privacidade, prompts e respostas legíveis não são armazenados, porém o provedor do modelo recebe o texto. Nada disso foi testado de forma independente.',
        bullets: [
          'Visitantes têm um único modelo, o DeepSeek V4 Flash, e 30 mensagens por hora.',
          'Não envie dados de saúde ou igualmente sensíveis a um modelo na nuvem (a política pede isso); no modo local o prompt fica no seu aparelho.',
          'Os termos excluem o Reino Unido e menores de 18 anos.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Obscurify.ai?', anchor: 'what-is-obscurify' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Planos e preços', anchor: 'plans-and-pricing' },
      { label: 'Recursos e modo local', anchor: 'key-features' },
      { label: 'Segurança, privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'A palavra do fundador', anchor: 'from-the-maker' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Obscurify.ai é um chat de IA hospedado que vende acesso a modelos na nuvem sem perguntar quem você é, com um modo no navegador que roda pequenos modelos abertos no seu próprio aparelho.',
          },
          {
            type: 'plain-terms',
            text: 'Você conversa como visitante ou cria um código de 20 caracteres, coloca saldo pré-pago e escolhe um modelo. O modelo ainda precisa ler o seu prompt, então o caminho escolhido importa.',
          },
        ],
        items: [
          'Alcance: o site lista mais de 300 modelos, incluindo modelos de ponta e sem censura, em uma só conta.',
          'Operadora: CryptoTalks LLC, empresa americana citada na política de privacidade e nos termos.',
          'Limite de privacidade: os logs do servidor web guardam IP e dados do navegador por 30 dias; sessões privadas são registradas sem eles.',
          'Código: o cliente web, o app Android e a biblioteca de vouchers são públicos; o código do servidor em produção não.',
          'Plataformas: qualquer navegador, um serviço onion no Tor, um app no Google Play e um APK no GitHub (0.8.78, atualizado em 16 de dezembro de 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site oficial, na política de privacidade e nos termos, nos repositórios públicos do GitHub e na página do Google Play. Não houve uso prático, análise de tráfego nem benchmarks.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'O que é o Obscurify.ai?',
        content: [
          '**Segundo o site, o Obscurify.ai fica entre você e os provedores de modelos, remove de cada requisição dados identificadores como o seu endereço IP e a encaminha com as próprias credenciais.** Você não precisa de e-mail, telefone, nome de usuário nem senha. A conta é um código aleatório de 20 caracteres que você precisa guardar, porque o serviço mantém apenas uma cópia embaralhada e não consegue recuperá-lo (contas antigas têm um número de 16 dígitos).',
          'O modo local roda pequenos modelos GGUF abertos no navegador com o llama.cpp compilado para WebAssembly, na CPU. O tutorial do site coloca o teto em cerca de 3 bilhões de parâmetros, só texto, e informa cerca de 4 tokens por segundo com o Qwen 2.5 0.5B e cerca de 1 com o Llama 3.2 3B; são números da operadora. Segundo o tutorial, nenhuma requisição de rede sai da aba enquanto você conversa.',
          '**O site afirma ser operado pela CryptoTalks LLC nos Estados Unidos e ter sido lançado como CryptoTalks em novembro de 2023.** O criador informou ao PromptQuorum que o nome mudou para Obscurify.ai em julho de 2025 e que o serviço está listado no Monerica desde março de 2024; o PromptQuorum não verificou essas duas datas nem a empresa em um registro. Os repositórios no GitHub são mais novos: o primeiro é de 21 de outubro de 2026. "Obscurify" sozinho é também um app de estatísticas do Spotify sem relação.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A versão web não exige instalação: abra o site e converse como visitante.** Para Android há um app no Google Play e um APK no GitHub, a partir do Android 7.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'Web (qualquer navegador)',
            'Onde obter': '[obscurify.ai](https://obscurify.ai) (chat de visitante)',
          },
          {
            'Plataforma': 'Android (Google Play)',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (sem pagamento no app)',
          },
          {
            'Plataforma': 'Android (APK)',
            'Onde obter': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (instalação manual)',
          },
          {
            'Plataforma': 'Código-fonte',
            'Onde obter': '[Obscurify-ai no GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[obscurify.ai](https://obscurify.ai) (também no Tor)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'Versão analisada: Android 0.8.78, publicada no GitHub em 16 de dezembro de 2026; o Google Play mostra uma atualização no mesmo dia. O app web não tem número de versão. O APK do GitHub não se atualiza sozinho e exige permitir a instalação pelo navegador. A versão do Google Play não tem modelos sem censura.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Planos e preços',
        content: [
          '**O chat de visitante é grátis; o uso pago funciona com saldo pré-pago, cobrado por token ou por plano mensal.** Os preços são em dólares americanos.',
        ],
        columns: ['Plano', 'Preço', 'O que inclui'],
        rows: [
          {
            'Plano': 'Visitante',
            'Preço': 'Grátis',
            'O que inclui': 'DeepSeek V4 Flash, 30 mensagens por hora',
          },
          {
            'Plano': 'Pay As You Go',
            'Preço': 'US$ 0 por mês',
            'O que inclui': 'Por token; sem modelos de ponta nem sem censura',
          },
          {
            'Plano': 'Basic',
            'Preço': 'US$ 29 por mês',
            'O que inclui': 'Modelos de ponta, US$ 29, até US$ 7/semana',
          },
          {
            'Plano': 'Pro',
            'Preço': 'US$ 39 por mês',
            'O que inclui': 'Também sem censura, US$ 50, até US$ 12/semana',
          },
          {
            'Plano': 'Dev',
            'Preço': 'US$ 349 por mês',
            'O que inclui': 'Agentes de código, US$ 390, até US$ 90/semana',
          },
          {
            'Plano': 'Max',
            'Preço': 'US$ 649 por mês',
            'O que inclui': 'US$ 720 de saldo, até US$ 170/semana',
          },
        ],
        note: 'O Pro também custa US$ 390 por ano. Segundo a página de preços e os termos, os planos se renovam todo mês a partir do saldo, depósitos não são reembolsáveis e o saldo não expira enquanto a conta for usada; uma conta sem login e sem gasto por cinco anos pode ser encerrada e perder o saldo. Paga-se com cartão, Monero, Bitcoin, Lightning, USDT, USDC ou ETH.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modo local',
        content: [
          '**O chat na nuvem é o produto principal.** Os itens abaixo vêm do site, do registro de mudanças e dos READMEs no GitHub.',
        ],
        items: [
          '**Chat.** Respostas em streaming, busca na web, raciocínio recolhível e anexos; documentos são lidos no seu aparelho e enviados como texto.',
          '**Histórico.** Fica no navegador ou no celular. O site também oferece sincronização criptografada entre aparelhos, mas as próprias páginas divergem sobre quais contas ou planos a incluem. Segundo a política de privacidade, com um código de conta os chats salvos são sincronizados automaticamente após o login, e você pode desativar isso.',
          '**Sessões privadas.** No chat web e Android com login, cada conversa é paga com vouchers de assinatura cega (RFC 9474), o que, segundo o site, o impede de ligar os chats a uma conta. Requisições via API ficam ligadas à sua conta, a menos que você use o proxy de código aberto.',
          '**Modo criptografado.** Para 18 modelos abertos executados em enclaves de hardware Intel TDX, os prompts são criptografados no seu aparelho para que o servidor do Obscurify.ai não consiga lê-los, segundo o site. Não há suporte a imagens.',
          '**API.** Compatível com OpenAI e Anthropic; a página de preços diz que funciona em todos os planos. O site também oferece geração de imagens.',
          '**Tor.** O site oferece um serviço onion. A versão do app Android no GitHub traz o Tor integrado; a do Google Play, não.',
        ],
        note: 'Contagens de modelos, benchmarks e tutoriais do site são da própria operadora; nada disso foi testado aqui.',
      },
      privacy: {
        id: 'privacy',
        title: 'Segurança, privacidade e fluxo de dados',
        content: [
          '**Segundo a política de privacidade (atualizada em 11 de dezembro de 2026), prompts e respostas legíveis não são salvos nos servidores.** As conversas ficam na memória por até 1 hora e depois são apagadas. As cópias sincronizadas são criptografadas com uma chave que a operadora diz nunca receber.',
          '**O maior limite é o provedor do modelo.** O Obscurify.ai diz remover metadados como o seu endereço IP antes de encaminhar, mas o provedor recebe o texto mesmo assim. Em modelos sem o rótulo ZDR, a política dele pode permitir que guarde o conteúdo ou o use em treinamento, e o próprio rótulo se apoia nas políticas publicadas dos provedores, não em acordos negociados à parte. A política diz que não há rastreadores de análise ou publicidade de terceiros e pede que você não digite dados de saúde ou outros dados sensíveis. Modelos sem censura são oferecidos; o que você gerar com eles é responsabilidade sua.',
          '**O uso com login deixa registros.** A política lista dados de cobrança (ID do usuário, custo, número de tokens, nome do modelo e horário) e um cookie de login que dura 30 dias. Ela também descreve o envio de cliques em anúncios ao Google ou à Meta, que diz estar desligado hoje.',
        ],
        columns: ['Pergunta', 'O que dizem as fontes'],
        rows: [
          {
            'Pergunta': 'Os chats são guardados?',
            'O que dizem as fontes': 'Não legíveis; 1 h na memória, cópias sync cifradas',
          },
          {
            'Pergunta': 'O que é registrado?',
            'O que dizem as fontes': 'IP, navegador, página e hora, por 30 dias',
          },
          {
            'Pergunta': 'Quem lê o prompt?',
            'O que dizem as fontes': 'O provedor do modelo escolhido',
          },
          {
            'Pergunta': 'O pagamento é rastreável?',
            'O que dizem as fontes': 'Recarga sim; voucher: não à conta (Stripe vê o cartão)',
          },
          {
            'Pergunta': 'Quem pode usar?',
            'O que dizem as fontes': 'Adultos; não é oferecido no Reino Unido',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código do servidor em produção não é publicado e o PromptQuorum não auditou nenhum tráfego; o que se diz sobre armazenamento e registro são afirmações da operadora. Com um modelo de ameaça sério, verifique-as ou use um modelo no seu próprio hardware.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do fundador',
        content: [
          'A equipe de relações com a mídia do Obscurify.ai revisou a versão de outubro de 2026 deste artigo e corrigiu o nome do serviço e o histórico. O artigo foi reescrito desde então, e essa revisão não cobre o novo texto.',
          'Tony Davis, fundador do Obscurify.ai, compartilhou o seguinte em outubro de 2026. São as palavras dele, não uma avaliação editorial independente do PromptQuorum; as afirmações sobre armazenamento e pagamentos são da operadora e o PromptQuorum não as verificou:',
          '“A maioria dos serviços de chat com IA sabe exatamente quem você é: seu e-mail, seu número de telefone, seu cartão e cada pergunta que você já fez. O Obscurify.ai começou em 2023 como uma forma de pagar por IA com Monero e virou uma regra em torno da qual projetamos tudo: preferimos não ter dados a prometer protegê-los. Por isso as contas são apenas um número aleatório, os chats não ficam armazenados em nossos servidores e os pagamentos passam por vouchers com assinatura cega, de modo que não conseguimos vincular um pagamento a uma conta. O próximo passo é levar mais trabalho para o dispositivo do usuário: modelos locais mais rápidos e maiores, mais código aberto e formas de os usuários verificarem nossas afirmações em vez de confiar nelas.”',
          'A política de privacidade atual limita a afirmação sobre pagamentos: por padrão, uma recarga é registrada na sua conta, e somente a opção de voucher cego não pode ser rastreada até o pagamento. Contas novas usam um código de 20 caracteres.',
        ],
        note: '— Tony Davis, fundador do Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Pessoas que não querem informar e-mail ou telefone a um serviço de IA.** Um código bem guardado basta.',
          '**Quem quer modelos na nuvem, modelos abertos criptografados e uma pequena opção local em uma só ferramenta.**',
          '**Desenvolvedores que querem um único endpoint para muitos modelos.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**O servidor em produção.** Os clientes e a biblioteca de vouchers são públicos; o código que trata as requisições em obscurify.ai não é.',
          '**A privacidade na prática.** As afirmações de não armazenamento, não vinculação e criptografia não foram testadas; horários, seu endereço de rede e o que você digita ainda podem identificá-lo.',
          '**O endereço.** A política de privacidade e os termos informam um endereço em Baltimore, Maryland, e a página About, um em Washington, DC.',
          '**A quantidade de modelos.** O número de mais de 300 vem do site.',
          '**A qualidade no uso.** Velocidade, qualidade das respostas, modo local e os apps não foram testados.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[LibreChat](/pt/power-local-llm/librechat-review)',
            'Plataformas': 'Web',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat multimodelo de código aberto com recursos de equipe, hospedado por você',
          },
          {
            'App': '[LobeChat](/pt/local-llms/lobechat-review)',
            'Plataformas': 'Web, desktop',
            'Preço / licença': 'Freemium / licença LobeHub',
            'Diferença principal': 'Interface de chat refinada com marketplace de plugins',
          },
          {
            'App': '[Open WebUI](/pt/local-llms/open-webui-review)',
            'Plataformas': 'Web, desktop',
            'Preço / licença': 'Grátis / Open WebUI License',
            'Diferença principal': 'Interface autohospedada estilo ChatGPT com RAG integrado, normalmente usada com modelos locais',
          },
          {
            'App': '[Big-AGI](/pt/local-llms/big-agi-review)',
            'Plataformas': 'Web',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Front-end multiprovedor com personas; você traz suas próprias chaves de API',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app. Ao contrário deles, o Obscurify.ai é um serviço hospedado que vende o próprio acesso aos modelos.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Obscurify.ai é seguro?',
            a: 'Ele não pede identidade e diz não guardar chats legíveis, mas o provedor do modelo recebe o seu prompt e o código do servidor não é público. Não envie dados de saúde ou igualmente sensíveis a um modelo na nuvem (a política pede isso); no modo local o prompt fica no seu aparelho.',
          },
          {
            q: 'O Obscurify.ai é grátis ou limitado?',
            a: 'As duas coisas: o chat de visitante é grátis, mas limitado a um modelo e a uma cota de mensagens por hora; os demais modelos são pagos com saldo pré-pago. Modelos de ponta exigem Basic ou superior; os sem censura, Pro ou superior.',
          },
          {
            q: 'Como pago sem ligar o pagamento à minha conta?',
            a: 'Escolha a opção de voucher cego ao adicionar saldo. A política também recomenda Tor ou uma VPN e deixar o voucher esperar antes de resgatá-lo.',
          },
          {
            q: 'O Obscurify.ai é de código aberto?',
            a: 'Em parte. O cliente web e o app Android são GPL-3.0 e a biblioteca unlinkable-inference é MIT ou Apache 2.0, mas o código do servidor de obscurify.ai não é publicado.',
          },
          {
            q: 'O Obscurify.ai funciona offline?',
            a: 'Só o modo local, depois de baixar o arquivo do modelo do Hugging Face, que vê o seu IP e o arquivo escolhido. O chat na nuvem precisa de conexão.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Obscurify.ai é um chat de IA hospedado criado para não saber quem você é. Ele nomeia a operadora e publica o código dos clientes, mas o código do servidor em produção não é publicado, os logs web guardam os IPs por 30 dias e o provedor do modelo continua lendo os prompts na nuvem. Serve para quem quer modelos na nuvem sem e-mail e aceita essa confiança; quem precisa de um ambiente verificável deve comparar opções auto-hospedadas como [LibreChat](/pt/power-local-llm/librechat-review) ou [Open WebUI](/pt/local-llms/open-webui-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Obscurify.ai](https://obscurify.ai) e [página About](https://obscurify.ai/about) — descrição do produto, operadora e data de lançamento, limites de visitante.',
          '[Preços do Obscurify.ai](https://obscurify.ai/pricing) — planos e cobrança.',
          '[Política de privacidade](https://obscurify.ai/privacy) e [termos de serviço](https://obscurify.ai/terms) — dados, retenção, provedores, pagamentos e elegibilidade; ambos atualizados em 11 de dezembro de 2026.',
          '[Página do modo criptografado](https://obscurify.ai/end-to-end-encrypted-ai-chat) e [tutorial do modo local](https://obscurify.ai/tutorials/local_mode) — funcionamento e limites dos dois modos.',
          '[Obscurify-ai no GitHub](https://github.com/Obscurify-ai) — código-fonte, licenças, versões e READMEs.',
          '[Página no Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) e [página do Android](https://obscurify.ai/android) — disponibilidade do app e data de atualização.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LibreChat](/pt/power-local-llm/librechat-review) — uma interface de chat multimodelo de código aberto que você hospeda.',
          '[Análise do Open WebUI](/pt/local-llms/open-webui-review) — uma interface autohospedada para modelos locais com RAG integrado.',
          '[Análise do LobeChat](/pt/local-llms/lobechat-review) — uma interface de chat refinada com marketplace de plugins.',
          '[Análise do Big-AGI](/pt/local-llms/big-agi-review) — um front-end de chat multiprovedor com personas.',
          '[Assistentes de chat com LLMs locais comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — a comparação da categoria.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-ar.webp',
    title: 'مراجعة Obscurify.ai: دردشة ذكاء اصطناعي مجهولة الهوية مع وضع محلي اختياري',
    seoTitle: 'مراجعة Obscurify.ai: دردشة مجهولة مع وضع محلي',
    intro: '‏Obscurify.ai خدمة دردشة بالذكاء الاصطناعي على [obscurify.ai](https://obscurify.ai) تصف نفسها بأنها «شبكة VPN للذكاء الاصطناعي»: الحساب رمز عشوائي من 20 خانة بدلًا من البريد الإلكتروني، ويذكر الموقع أكثر من 300 نموذج سحابي. ويشغّل الوضع المحلي نماذج مفتوحة صغيرة داخل المتصفح. تعكس هذه المراجعة الموقع ونصوصه القانونية والشيفرة العامة على GitHub وصفحة Google Play؛ ولم تختبر PromptQuorum الخدمة عمليًا.',
    metaDescription: 'هل Obscurify.ai آمن؟ مراجعة للدردشة المجانية للضيوف والخطط المدفوعة وتطبيق Android والوضع المحلي وما تقول سياسة الخصوصية إنه يُسجَّل.',
    twitterDescription: 'مراجعة Obscurify.ai: دردشة ذكاء اصطناعي مجهولة على الويب وAndroid. من يشغّلها، وكم تكلف، وما تقول سياسة الخصوصية إنه يُسجَّل، وما لم يُتحقق منه.',
    audience: 'من يريد استخدام نماذج الذكاء الاصطناعي السحابية دون بريد إلكتروني أو رقم هاتف، ويحتاج إلى معرفة ما تؤكده المصادر وما هو مجرد ادعاء من المشغّل وما هو مجهول.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Obscurify.ai',
    targetKeywords: [
      'مراجعة obscurify',
      'obscurify ai',
      'دردشة ذكاء اصطناعي مجهولة',
      'دردشة ذكاء اصطناعي خاصة دون بريد إلكتروني',
      'تشغيل نماذج gguf في المتصفح',
      'دردشة ذكاء اصطناعي بالدفع ببيتكوين مونيرو',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**‏Obscurify.ai دردشة ذكاء اصطناعي مجهولة الهوية على الويب وAndroid، تديرها الشركة الأمريكية CryptoTalks LLC، ولا تطلب بريدًا ولا رقم هاتف.** يدردش الضيوف مجانًا، لكن المطالبات السحابية تصل إلى مزوّدي النماذج، وقد يحتفظ بعضهم بها.',
    quickAnswerTop: {
      ar: {
        question: 'هل Obscurify.ai آمن للاستخدام، وهل هو مجاني؟',
        answer: 'دردشة الضيف مجانية لكنها محدودة. وفق سياسة الخصوصية لا تُخزَّن المطالبات والردود المقروءة، لكن مزوّد النموذج يستلم النص. ولم يُختبر أيٌّ من ذلك بصورة مستقلة.',
        bullets: [
          'يحصل الضيف على نموذج واحد هو DeepSeek V4 Flash و30 رسالة في الساعة.',
          'لا ترسل بيانات صحية أو بيانات بالغة الحساسية إلى نموذج سحابي (هذا ما تطلبه السياسة)؛ وفي الوضع المحلي تبقى المطالبة على جهازك.',
          'تستثني الشروط المملكة المتحدة ومن هم دون 18 عامًا.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Obscurify.ai؟', anchor: 'what-is-obscurify' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الخطط والأسعار', anchor: 'plans-and-pricing' },
      { label: 'الميزات والوضع المحلي', anchor: 'key-features' },
      { label: 'الأمان والخصوصية ومسار البيانات', anchor: 'privacy' },
      { label: 'من مؤسس الخدمة', anchor: 'from-the-maker' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '‏Obscurify.ai دردشة ذكاء اصطناعي مستضافة تبيع الوصول إلى النماذج السحابية دون أن تسأل من أنت، مع وضع في المتصفح يشغّل نماذج مفتوحة صغيرة على جهازك.',
          },
          {
            type: 'plain-terms',
            text: 'تدردش بصفة ضيف أو تنشئ رمزًا من 20 خانة، وتضيف رصيدًا مدفوعًا مسبقًا وتختار نموذجًا. ولا بد أن يقرأ النموذج مطالبتك، لذلك يهم المسار الذي تختاره.',
          },
        ],
        items: [
          'النطاق: يذكر الموقع أكثر من 300 نموذج، منها نماذج متقدمة وغير مقيّدة، خلف حساب واحد.',
          'المشغّل: CryptoTalks LLC، شركة أمريكية مذكورة في سياسة الخصوصية وشروط الخدمة.',
          'حدود الخصوصية: تحتفظ سجلات خادم الويب بعنوان IP وبيانات المتصفح 30 يومًا؛ وتُسجَّل الجلسات الخاصة دونها.',
          'الشيفرة: عميل الويب وتطبيق Android ومكتبة القسائم منشورة؛ أما شيفرة الخادم العامل فغير منشورة.',
          'المنصات: أي متصفح، وخدمة onion عبر Tor، وتطبيق على Google Play، وملف APK على GitHub (الإصدار 0.8.78، حُدّث في 16 ديسمبر 2026).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع الرسمي وسياسة الخصوصية وشروط الخدمة ومستودعات GitHub العامة وصفحة Google Play. ولم تشمل استخدامًا عمليًا أو تحليلًا لحركة البيانات أو اختبارات أداء.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'ما هو Obscurify.ai؟',
        content: [
          '**وفق موقعها، تقف Obscurify.ai بينك وبين مزوّدي النماذج، وتزيل من كل طلب البيانات المعرِّفة مثل عنوان IP ثم تمرره ببيانات اعتمادها الخاصة.** لا تحتاج إلى بريد إلكتروني أو رقم هاتف أو اسم مستخدم أو كلمة مرور. الحساب رمز عشوائي من 20 خانة يجب أن تحفظه، لأن الخدمة لا تحتفظ إلا بنسخة مجزّأة (hash) ولا تستطيع استعادته (الحسابات الأقدم لها رقم من 16 خانة).',
          'يشغّل الوضع المحلي نماذج GGUF مفتوحة صغيرة في المتصفح عبر llama.cpp المترجَم إلى WebAssembly، على المعالج المركزي. ويحدد درس الموقع السقف بنحو 3 مليارات معامل، للنص فقط، ويذكر نحو 4 رموز في الثانية مع Qwen 2.5 0.5B ونحو رمز واحد مع Llama 3.2 3B؛ وهذه أرقام المشغّل. وبحسب الدرس، لا يغادر أي طلب شبكي علامة التبويب أثناء الدردشة.',
          '**يقول الموقع إن الخدمة تديرها CryptoTalks LLC في الولايات المتحدة وإنها أُطلقت باسم CryptoTalks في نوفمبر 2023.** وأبلغ المطوّر PromptQuorum أنها أُعيدت تسميتها إلى Obscurify.ai في يوليو 2025 وأنها مدرجة على Monerica منذ مارس 2024؛ ولم تتحقق PromptQuorum من هذين التاريخين ولا من الشركة في سجل رسمي. أما مستودعات GitHub فأحدث: أولها بتاريخ 21 أكتوبر 2026. كما أن «Obscurify» وحدها اسم تطبيق إحصاءات Spotify لا صلة له بها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**لا تحتاج نسخة الويب إلى تثبيت: افتح الموقع وادردش بصفة ضيف.** ولنظام Android تطبيق على Google Play وملف APK على GitHub، بدءًا من Android 7.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'الويب (أي متصفح)',
            'مكان الحصول عليه': '[obscurify.ai](https://obscurify.ai) (دردشة الضيف)',
          },
          {
            'المنصة': 'Android (Google Play)',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) (دون دفع داخل التطبيق)',
          },
          {
            'المنصة': 'Android (APK)',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases) (تثبيت يدوي)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مكان الحصول عليه': '[Obscurify-ai على GitHub](https://github.com/Obscurify-ai)',
          },
          {
            'المنصة': 'الموقع',
            'مكان الحصول عليه': '[obscurify.ai](https://obscurify.ai) (متاح عبر Tor أيضًا)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: 'الإصدار المراجَع: Android 0.8.78، نُشر على GitHub في 16 ديسمبر 2026؛ وتُظهر Google Play تحديثًا في اليوم نفسه. لا يحمل تطبيق الويب رقم إصدار. لا يحدّث ملف APK من GitHub نفسه ويتطلب السماح بالتثبيت من المتصفح. ولا تتضمن نسخة Google Play نماذج غير مقيّدة.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'الخطط والأسعار',
        content: [
          '**دردشة الضيف مجانية؛ والاستخدام المدفوع يعمل برصيد مسبق، يُحاسَب لكل رمز أو عبر خطة شهرية.** الأسعار بالدولار الأمريكي.',
        ],
        columns: ['الخطة', 'السعر', 'ما تشمله'],
        rows: [
          {
            'الخطة': 'ضيف',
            'السعر': 'مجانًا',
            'ما تشمله': 'DeepSeek V4 Flash، 30 رسالة في الساعة',
          },
          {
            'الخطة': 'Pay As You Go',
            'السعر': '0$ شهريًا',
            'ما تشمله': 'محاسبة لكل رمز؛ دون النماذج المتقدمة أو غير المقيّدة',
          },
          {
            'الخطة': 'Basic',
            'السعر': '29$ شهريًا',
            'ما تشمله': 'نماذج متقدمة، رصيد 29$، حتى 7$ أسبوعيًا',
          },
          {
            'الخطة': 'Pro',
            'السعر': '39$ شهريًا',
            'ما تشمله': 'وغير المقيّدة، رصيد 50$، حتى 12$ أسبوعيًا',
          },
          {
            'الخطة': 'Dev',
            'السعر': '349$ شهريًا',
            'ما تشمله': 'وكلاء البرمجة، 390$، حتى 90$ أسبوعيًا',
          },
          {
            'الخطة': 'Max',
            'السعر': '649$ شهريًا',
            'ما تشمله': 'رصيد 720$، حتى 170$ أسبوعيًا',
          },
        ],
        note: 'تتوفر Pro أيضًا بسعر 390$ سنويًا. وفق صفحة الأسعار وشروط الخدمة، تتجدد الخطط شهريًا من رصيدك، ولا تُسترد الإيداعات، ولا ينتهي الرصيد ما دام الحساب مستخدمًا؛ وقد يُغلق حساب لم يُسجَّل الدخول إليه ولم يُنفق منه طوال خمس سنوات ويسقط رصيده. يمكن الدفع بالبطاقة أو Monero أو Bitcoin أو Lightning أو USDT أو USDC أو ETH.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والوضع المحلي',
        content: [
          '**الدردشة السحابية هي المنتج الرئيسي.** العناصر التالية مأخوذة من الموقع وسجل التغييرات وملفات README على GitHub.',
        ],
        items: [
          '**الدردشة.** ردود متدفقة، وبحث في الويب، وعرض قابل للطي للتفكير، ومرفقات؛ وتُقرأ المستندات على جهازك وتُرسل كنص.',
          '**سجل المحادثات.** يُحفظ في متصفحك أو هاتفك. ويقدم الموقع أيضًا مزامنة مشفرة بين الأجهزة، لكن صفحاته تختلف في تحديد الحسابات أو الخطط التي تشملها. وتقول سياسة الخصوصية إنه مع رمز الحساب تتم مزامنة المحادثات المحفوظة تلقائيًا بعد تسجيل الدخول، ويمكنك إيقاف ذلك.',
          '**الجلسات الخاصة.** في دردشة الويب وAndroid بعد تسجيل الدخول، تُدفع كل محادثة بقسائم موقّعة توقيعًا أعمى (RFC 9474)، ويقول الموقع إن ذلك يمنعه من ربط المحادثات بحساب. أما طلبات API فترتبط بحسابك ما لم تشغّل الوكيل مفتوح المصدر.',
          '**الوضع المشفر.** في 18 نموذجًا مفتوحًا تعمل داخل جيوب عتادية من Intel TDX، تُشفَّر المطالبات على جهازك بحيث لا يستطيع خادم Obscurify.ai قراءتها بحسب الموقع. ولا يدعم الصور.',
          '**API.** متوافقة مع OpenAI وAnthropic؛ وتذكر صفحة الأسعار أنها تعمل في كل الخطط. ويقدم الموقع أيضًا توليد الصور.',
          '**Tor.** يقدم الموقع خدمة onion. وتتضمن نسخة GitHub من تطبيق Android شبكة Tor مدمجة، أما نسخة Google Play فلا.',
        ],
        note: 'أعداد النماذج واختبارات الأداء والدروس في الموقع من إعداد المشغّل؛ ولم يُختبر أي منها هنا.',
      },
      privacy: {
        id: 'privacy',
        title: 'الأمان والخصوصية ومسار البيانات',
        content: [
          '**وفق سياسة الخصوصية (المحدَّثة في 11 ديسمبر 2026)، لا تُحفظ مطالبات الدردشة وردودها المقروءة على خوادمها.** تبقى المحادثات في الذاكرة حتى ساعة واحدة ثم تُحذف. وتُشفَّر النسخ المتزامنة بمفتاح يقول المشغّل إنه لا يتلقاه أبدًا.',
          '**أكبر قيد هو مزوّد النموذج.** تقول Obscurify.ai إنها تزيل البيانات الوصفية مثل عنوان IP قبل التمرير، لكن المزوّد يستلم النص مع ذلك. وفي النماذج التي لا تحمل علامة ZDR قد تسمح سياسته بالاحتفاظ بما يستلمه أو التدرب عليه، كما تستند العلامة نفسها إلى سياسات المزوّدين المنشورة لا إلى اتفاقيات متفاوض عليها على حدة. وتقول السياسة إنه لا توجد أدوات تتبع تحليلية أو إعلانية من أطراف ثالثة، وتطلب عدم إدخال بيانات صحية أو حساسة أخرى. وتُعرض نماذج بلا رقابة؛ وما تولّده بها مسؤوليتك.',
          '**الاستخدام بعد تسجيل الدخول يترك سجلات.** تذكر السياسة سجلات الفوترة (معرّف المستخدم والتكلفة وعدد الرموز واسم النموذج والوقت) وملف تعريف ارتباط لتسجيل الدخول مدته 30 يومًا. وتصف كذلك إبلاغ Google أو Meta بنقرات الإعلانات، وتقول إنه متوقف حاليًا.',
        ],
        columns: ['السؤال', 'ما تقوله المصادر'],
        rows: [
          {
            'السؤال': 'هل تُخزَّن المحادثات؟',
            'ما تقوله المصادر': 'غير مقروءة؛ ساعة بالذاكرة، ونسخ المزامنة مشفرة',
          },
          {
            'السؤال': 'ما الذي يُسجَّل؟',
            'ما تقوله المصادر': 'IP والمتصفح والصفحة والوقت لمدة 30 يومًا',
          },
          {
            'السؤال': 'من يقرأ المطالبة؟',
            'ما تقوله المصادر': 'مزوّد النموذج خلف المسار المختار',
          },
          {
            'السؤال': 'هل يمكن تتبع الدفع؟',
            'ما تقوله المصادر': 'الشحن نعم؛ القسيمة لا تُربط بالحساب (Stripe يرى البطاقة)',
          },
          {
            'السؤال': 'من يمكنه استخدامه؟',
            'ما تقوله المصادر': 'البالغون؛ غير متاح في المملكة المتحدة',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'شيفرة الخادم العامل غير منشورة ولم تدقق PromptQuorum أي حركة بيانات، لذا فإن ما يُقال عن التخزين والتسجيل هو ادعاءات المشغّل. إن كان نموذج التهديد لديك جديًا فتحقق منها أو استخدم نموذجًا على عتادك الخاص.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مؤسس الخدمة',
        content: [
          'راجع فريق العلاقات الإعلامية في Obscurify.ai نسخة أكتوبر 2026 من هذا المقال وصحّح اسم الخدمة وتاريخها. وقد أُعيدت كتابة المقال منذ ذلك الحين، ولا تشمل تلك المراجعة النص الجديد.',
          'شارك Tony Davis، مؤسس Obscurify.ai، ما يلي في أكتوبر 2026. وهو معروض بكلماته هو، لا بوصفه تقييمًا تحريريًا مستقلًا من PromptQuorum؛ وما ورد عن التخزين والمدفوعات ادعاءات المشغّل التي لم تتحقق منها PromptQuorum:',
          '«تعرف معظم خدمات الدردشة بالذكاء الاصطناعي من أنت بالضبط: بريدك الإلكتروني، ورقم هاتفك، وبطاقتك، وكل سؤال طرحته. بدأت Obscurify.ai عام 2023 كوسيلة للدفع مقابل الذكاء الاصطناعي بعملة Monero، ثم أصبحت قاعدة نصمّم كل شيء حولها: نفضّل ألا نملك البيانات على أن نَعِد بحمايتها. ولهذا فإن الحسابات مجرد رقم عشوائي، ولا تُخزَّن المحادثات على خوادمنا، وتمر المدفوعات عبر قسائم موقّعة بتوقيع أعمى، فلا نستطيع ربط أي دفعة بأي حساب. وفي المرحلة التالية نريد نقل مزيد من العمل إلى جهاز المستخدم: نماذج محلية أسرع وأكبر، ومزيدًا من الشيفرة مفتوحة المصدر، ووسائل تتيح للمستخدمين التحقق من ادعاءاتنا بدل الاكتفاء بالثقة بها.»',
          'تضيف سياسة الخصوصية الحالية قيدًا على ما قيل عن الدفع: يُسجَّل الشحن افتراضيًا على حسابك، ولا يتعذر تتبع الدفعة إلا عند اختيار القسيمة العمياء. وتستخدم الحسابات الجديدة رمزًا من 20 خانة.',
        ],
        note: '— Tony Davis، مؤسس Obscurify.ai',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من لا يريد تقديم بريد إلكتروني أو رقم هاتف لخدمة ذكاء اصطناعي.** يكفي رمز محفوظ.',
          '**من يريد نماذج سحابية ونماذج مفتوحة مشفرة وخيارًا محليًا صغيرًا في أداة واحدة.**',
          '**المطورون الذين يريدون نقطة وصول واحدة لنماذج كثيرة.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الخادم العامل.** شيفرة تطبيقات العميل ومكتبة القسائم منشورة؛ أما الشيفرة التي تعالج الطلبات على obscurify.ai فغير منشورة.',
          '**الخصوصية عمليًا.** لم تُختبر ادعاءات عدم التخزين وعدم الربط والتشفير؛ وقد تظل التوقيتات وعنوان شبكتك وما تكتبه تكشف هويتك.',
          '**العنوان.** تذكر سياسة الخصوصية والشروط عنوانًا في بالتيمور بولاية ماريلاند، بينما تذكر صفحة About عنوانًا في واشنطن العاصمة.',
          '**عدد النماذج.** رقم «أكثر من 300» مصدره الموقع.',
          '**الجودة عمليًا.** لم تُختبر السرعة ولا جودة الإجابات ولا الوضع المحلي ولا التطبيقات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[LibreChat](/ar/power-local-llm/librechat-review)',
            'المنصات': 'الويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة متعددة النماذج مفتوحة المصدر بميزات للفرق تستضيفها بنفسك',
          },
          {
            'التطبيق': '[LobeChat](/ar/local-llms/lobechat-review)',
            'المنصات': 'الويب، سطح المكتب',
            'السعر / الترخيص': 'Freemium / رخصة LobeHub',
            'الفرق الرئيسي': 'واجهة دردشة أنيقة مع سوق للإضافات',
          },
          {
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'الويب، سطح المكتب',
            'السعر / الترخيص': 'مجانًا / Open WebUI License',
            'الفرق الرئيسي': 'واجهة مستضافة ذاتياً شبيهة بـ ChatGPT مع RAG مدمج، وتُستخدم عادةً مع نماذج محلية',
          },
          {
            'التطبيق': '[Big-AGI](/ar/local-llms/big-agi-review)',
            'المنصات': 'الويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'واجهة أمامية متعددة المزوّدين مع شخصيات؛ تستخدم مفاتيح API الخاصة بك',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. وعلى خلافها، Obscurify.ai خدمة مستضافة تبيع الوصول إلى النماذج بنفسها.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل استخدام Obscurify.ai آمن؟',
            a: 'لا يطلب هوية ويقول إنه لا يخزن محادثات مقروءة، لكن مزوّد النموذج يستلم مطالبتك وشيفرة الخادم غير منشورة. لا ترسل بيانات صحية أو بيانات بالغة الحساسية إلى نموذج سحابي (هذا ما تطلبه السياسة)؛ وفي الوضع المحلي تبقى المطالبة على جهازك.',
          },
          {
            q: 'هل Obscurify.ai مجاني أم محدود؟',
            a: 'الأمران معًا: دردشة الضيف مجانية لكنها تقتصر على نموذج واحد وعدد رسائل في الساعة؛ أما النماذج الأخرى فتُدفع من رصيد مسبق. النماذج المتقدمة تتطلب خطة Basic أو أعلى، وغير المقيّدة Pro أو أعلى.',
          },
          {
            q: 'كيف أدفع دون ربط الدفعة بحسابي؟',
            a: 'اختر القسيمة العمياء عند إضافة الرصيد. وتوصي السياسة أيضًا باستخدام Tor أو VPN وترك القسيمة تنتظر قبل استرداد قيمتها.',
          },
          {
            q: 'هل Obscurify.ai مفتوح المصدر؟',
            a: 'جزئيًا. عميل الويب وتطبيق Android برخصة GPL-3.0 ومكتبة unlinkable-inference برخصة MIT أو Apache 2.0، لكن شيفرة خادم obscurify.ai غير منشورة.',
          },
          {
            q: 'هل يعمل Obscurify.ai دون اتصال؟',
            a: 'الوضع المحلي فقط، بعد تنزيل ملف النموذج من Hugging Face الذي يرى عنوان IP والملف الذي اخترته. أما الدردشة السحابية فتحتاج إلى اتصال.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: '‏Obscurify.ai دردشة ذكاء اصطناعي مستضافة صُممت على ألا تعرف من أنت. تسمّي مشغّلها وتنشر شيفرة تطبيقاتها، لكن شيفرة الخادم العامل غير منشورة، وتحتفظ سجلات الويب بعناوين IP لمدة 30 يومًا، ويظل مزوّد النموذج يقرأ المطالبات السحابية. تناسب من يريد نماذج سحابية دون بريد إلكتروني ويقبل هذه الثقة؛ ومن يحتاج إلى إعداد قابل للتحقق فليقارن خيارات الاستضافة الذاتية مثل [LibreChat](/ar/power-local-llm/librechat-review) أو [Open WebUI](/ar/local-llms/open-webui-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Obscurify.ai](https://obscurify.ai) و[صفحة About](https://obscurify.ai/about) — وصف المنتج والمشغّل وتاريخ الإطلاق وحدود الضيف.',
          '[أسعار Obscurify.ai](https://obscurify.ai/pricing) — الخطط والفوترة.',
          '[سياسة الخصوصية](https://obscurify.ai/privacy) و[شروط الخدمة](https://obscurify.ai/terms) — البيانات ومدة الاحتفاظ والمزوّدون والمدفوعات والأهلية؛ كلتاهما محدَّثة في 11 ديسمبر 2026.',
          '[صفحة الوضع المشفر](https://obscurify.ai/end-to-end-encrypted-ai-chat) و[درس الوضع المحلي](https://obscurify.ai/tutorials/local_mode) — آلية الوضعين وحدودهما.',
          '[Obscurify-ai على GitHub](https://github.com/Obscurify-ai) — الشيفرة المصدرية والتراخيص والإصدارات وملفات README.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play) و[صفحة Android](https://obscurify.ai/android) — توفر التطبيق وتاريخ التحديث.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LibreChat](/ar/power-local-llm/librechat-review) — واجهة دردشة متعددة النماذج مفتوحة المصدر تستضيفها بنفسك.',
          '[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة مستضافة ذاتياً للنماذج المحلية مع RAG مدمج.',
          '[مراجعة LobeChat](/ar/local-llms/lobechat-review) — واجهة دردشة أنيقة مع سوق للإضافات.',
          '[مراجعة Big-AGI](/ar/local-llms/big-agi-review) — واجهة دردشة أمامية متعددة المزوّدين مع شخصيات.',
          '[مقارنة مساعدات الدردشة بنماذج LLM محلية](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة الفئة.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-zh.webp',
    title: 'Obscurify.ai 评测：支持可选本地模式的匿名 AI 聊天',
    seoTitle: 'Obscurify.ai 评测：匿名 AI 聊天安全吗',
    intro: 'Obscurify.ai 是一项位于 [obscurify.ai](https://obscurify.ai) 的 AI 聊天服务，自称“你的 AI VPN”：账户是一串随机的 20 位代码，而不是邮箱地址，网站列出 300 多个云端模型。本地模式可在浏览器中运行小型开源模型。本评测反映的是网站、法律文件、GitHub 公开代码和 Google Play 页面的内容；PromptQuorum 未对该服务进行实际测试。',
    metaDescription: 'Obscurify.ai 安全吗？本评测介绍其免费访客聊天、付费套餐、安卓应用、浏览器本地模式，以及隐私政策称会记录哪些内容，并指出哪些说法尚未经过核实。',
    twitterDescription: 'Obscurify.ai 评测：网页和安卓上的匿名 AI 聊天。运营方是谁、价格多少、隐私政策称记录什么，以及哪些内容未经核实。',
    audience: '希望不提供邮箱或手机号即可使用云端 AI 模型，并需要分清哪些有来源佐证、哪些只是运营方说法、哪些未知的人。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Obscurify.ai 评测',
    targetKeywords: [
      'obscurify 评测',
      'obscurify ai',
      '匿名 ai 聊天',
      '无需邮箱的 ai 聊天',
      '在浏览器中运行 gguf 模型',
      '用比特币门罗币付款的 ai 聊天',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai 是面向网页和安卓的匿名 AI 聊天服务，由美国公司 CryptoTalks LLC 运营，不要求邮箱或手机号。** 访客可免费聊天，但发往云端的提示词仍会到达模型提供商，其中一些可能会保存。',
    quickAnswerTop: {
      zh: {
        question: 'Obscurify.ai 安全吗？是否免费？',
        answer: '访客聊天免费但有限制。根据隐私政策，可读的提示词和回复不会被存储，但模型提供商会收到文本。以上两点均未经独立测试。',
        bullets: [
          '访客只能使用 DeepSeek V4 Flash 一个模型，每小时 30 条消息。',
          '请勿向云端模型发送健康等敏感数据（隐私政策如此要求）；本地模式下提示词保留在你的设备上。',
          '服务条款排除英国用户和未满 18 岁者。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'Obscurify.ai 是什么？', anchor: 'what-is-obscurify' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '套餐与价格', anchor: 'plans-and-pricing' },
      { label: '功能与本地模式', anchor: 'key-features' },
      { label: '安全性、隐私与数据流向', anchor: 'privacy' },
      { label: '来自创始人', anchor: 'from-the-maker' },
      { label: '适合哪些人使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai 是一项托管式 AI 聊天服务，出售云端模型的使用权而不过问你的身份，并提供在自己设备上运行小型开源模型的浏览器模式。',
          },
          {
            type: 'plain-terms',
            text: '你可以以访客身份聊天，或创建一串 20 位代码，充值预付余额并选择模型。模型仍需读取你的提示词，所以选哪条通道很重要。',
          },
        ],
        items: [
          '覆盖范围：网站称一个账户可使用 300 多个模型，包括前沿模型和无审查模型。',
          '运营方：隐私政策和服务条款中载明的美国公司 CryptoTalks LLC。',
          '隐私局限：网页服务器日志保留 IP 地址和浏览器信息 30 天；私密会话记录时不含这些信息。',
          '代码：网页客户端、安卓应用和代金券库已公开；线上服务器运行的代码未公开。',
          '平台：任意浏览器、Tor 洋葱服务、Google Play 应用以及 GitHub 上的 APK（0.8.78，2026年12月16日更新）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于官方网站、隐私政策与服务条款、GitHub 公开仓库和 Google Play 页面。未进行实际使用、流量分析或基准测试。',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'Obscurify.ai 是什么？',
        content: [
          '**据其网站介绍，Obscurify.ai 位于你与模型提供商之间，从每个请求中去除 IP 地址等识别信息，再以自身凭证转发。** 无需邮箱、手机号、用户名或密码。账户是一串随机的 20 位代码，服务只保存其打乱后的副本且无法找回，因此你必须自行保存（早期账户使用 16 位数字）。',
          '本地模式通过编译为 WebAssembly 的 llama.cpp，在浏览器中用 CPU 运行小型开源 GGUF 模型。网站教程称上限约为 30 亿参数，仅支持文本，并给出 Qwen 2.5 0.5B 约每秒 4 个 token、Llama 3.2 3B 约每秒 1 个 token 的数据；这些是运营方的数字。教程称，聊天期间没有任何网络请求离开该标签页。',
          '**网站称其由美国的 CryptoTalks LLC 运营，并于 2023 年 11 月以 CryptoTalks 之名上线。** 开发方告诉 PromptQuorum，该服务于 2025 年 7 月更名为 Obscurify.ai，并自 2024 年 3 月起列于 Monerica；PromptQuorum 未核实这两个日期，也未在登记机关查验该公司。GitHub 仓库更新近：最早的创建于 2026年10月21日。单独的“Obscurify”还指一款与之无关的 Spotify 统计应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**网页版无需安装：打开网站即可以访客身份聊天。** 安卓端有 Google Play 应用和 GitHub 上的 APK，支持 Android 7 及以上。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': '网页（任意浏览器）',
            '获取方式': '[obscurify.ai](https://obscurify.ai)（访客聊天）',
          },
          {
            '平台': '安卓（Google Play）',
            '获取方式': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play)（无应用内支付）',
          },
          {
            '平台': '安卓（APK）',
            '获取方式': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases)（手动安装）',
          },
          {
            '平台': '源代码',
            '获取方式': '[GitHub 上的 Obscurify-ai](https://github.com/Obscurify-ai)',
          },
          {
            '平台': '网站',
            '获取方式': '[obscurify.ai](https://obscurify.ai)（也可经 Tor 访问）',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: '评测版本：安卓 0.8.78，2026年12月16日发布于 GitHub；Google Play 显示同日更新。网页版没有版本号。GitHub 上的 APK 不会自动更新，且需要允许从浏览器安装应用。Google Play 版不提供无审查模型。',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '套餐与价格',
        content: [
          '**访客聊天免费；付费使用从预付余额中扣款，按 token 计费或订阅月度套餐。** 价格以美元计。',
        ],
        columns: ['套餐', '价格', '包含内容'],
        rows: [
          {
            '套餐': '访客',
            '价格': '免费',
            '包含内容': 'DeepSeek V4 Flash，每小时 30 条消息',
          },
          {
            '套餐': 'Pay As You Go',
            '价格': '每月 $0',
            '包含内容': '按 token 计费；不含前沿和无审查模型',
          },
          {
            '套餐': 'Basic',
            '价格': '每月 $29',
            '包含内容': '前沿模型，含 $29 额度，每周上限 $7',
          },
          {
            '套餐': 'Pro',
            '价格': '每月 $39',
            '包含内容': '含无审查模型，$50 额度，每周上限 $12',
          },
          {
            '套餐': 'Dev',
            '价格': '每月 $349',
            '包含内容': '编程代理，$390 额度，每周上限 $90',
          },
          {
            '套餐': 'Max',
            '价格': '每月 $649',
            '包含内容': '$720 额度，每周上限 $170',
          },
        ],
        note: 'Pro 也可按每年 $390 订阅。根据价格页面和服务条款，套餐每月从余额续订，充值不予退款，账户在使用期间余额不过期；连续五年未登录且无消费的账户可能被关闭，余额作废。支持银行卡、Monero、Bitcoin、Lightning、USDT、USDC 或 ETH 支付。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模式',
        content: [
          '**云端聊天是主要产品。** 以下内容来自网站、更新日志和 GitHub 的 README。',
        ],
        items: [
          '**聊天。** 流式回答、网页搜索、可折叠的推理过程和附件；文档在你的设备上读取后以文本形式发送。',
          '**聊天记录。** 保存在浏览器或手机中。网站还提供跨设备加密同步，但其各页面对哪些账户或套餐可用说法不一。隐私政策称，使用账户代码时，登录后已保存的聊天会自动同步，并且可以关闭该功能。',
          '**私密会话。** 在登录状态下的网页版和安卓版聊天中，每段对话用盲签名代金券（RFC 9474）支付，网站称这使其无法把聊天与账户关联。除非使用开源代理，API 请求会与你的账户绑定。',
          '**加密模式。** 对运行在 Intel TDX 硬件安全区中的 18 个开源模型，提示词在你的设备上加密，网站称 Obscurify.ai 的服务器无法读取。不支持图片。',
          '**API。** 兼容 OpenAI 和 Anthropic；价格页面称所有套餐均可使用。网站还提供图像生成功能。',
          '**Tor。** 网站提供洋葱服务。安卓应用的 GitHub 版内置 Tor，Google Play 版没有。',
        ],
        note: '网站上的模型数量、基准测试和教程均出自运营方，本评测未做任何测试。',
      },
      privacy: {
        id: 'privacy',
        title: '安全性、隐私与数据流向',
        content: [
          '**根据隐私政策（2026年12月11日更新），可读的聊天提示词和回复不会保存在其服务器上。** 对话在内存中最多保留 1 小时后删除。同步副本使用运营方声称从不接收的密钥加密。',
          '**最大的局限在于模型提供商。** Obscurify.ai 称会在转发前去除 IP 地址等元数据，但提供商仍会收到文本。对于没有 ZDR 标签的模型，其政策可能允许保存或用于训练；而该标签本身依据的是提供商公开的政策，并非另行谈判的协议。隐私政策称没有第三方分析或广告跟踪器，并要求不要在提示词中输入健康等敏感数据。平台提供无审查模型，用其生成的内容由你自行负责。',
          '**登录使用会留下记录。** 隐私政策列出计费记录（用户 ID、费用、token 数量、模型名称和时间）以及有效期 30 天的登录 Cookie。政策还说明了向 Google 或 Meta 上报广告点击的做法，并称目前处于关闭状态。',
        ],
        columns: ['问题', '来源中的说法'],
        rows: [
          {
            '问题': '聊天会被存储吗？',
            '来源中的说法': '不存可读内容；内存最多1小时，同步副本加密保存',
          },
          {
            '问题': '记录哪些内容？',
            '来源中的说法': 'IP、浏览器、页面和时间，保留 30 天',
          },
          {
            '问题': '谁能读到提示词？',
            '来源中的说法': '所选通道背后的模型提供商',
          },
          {
            '问题': '支付能否追踪？',
            '来源中的说法': '普通充值可追踪；盲券不关联账户（Stripe 可见银行卡）',
          },
          {
            '问题': '谁可以使用？',
            '来源中的说法': '仅限成年人；不向英国提供',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '线上服务器运行的代码未公开，PromptQuorum 也未审查任何流量，因此有关存储和日志的说法均为运营方声明。如果你的威胁模型较严格，请自行核实，或在自己的硬件上运行模型。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自创始人',
        content: [
          'Obscurify.ai 的媒体关系团队审阅过本文 2026 年 10 月的版本，并更正了服务名称及其历史。此后本文已经重写，该次审阅不涵盖新内容。',
          'Obscurify.ai 创始人 Tony Davis 于 2026 年 10 月分享了以下内容。这是他本人的话，并非 PromptQuorum 的独立编辑评价；其中关于存储和支付的说法是运营方声明，PromptQuorum 未予核实：',
          '“大多数 AI 聊天服务清楚地知道你是谁:你的邮箱、手机号、银行卡,以及你问过的每一个问题。Obscurify.ai 于 2023 年起步,最初只是一种用 Monero 支付 AI 费用的方式,后来成为我们设计一切所遵循的原则:与其承诺保护数据,我们宁愿不持有数据。因此,账号只是一个随机数字,聊天内容不存储在我们的服务器上,付款通过盲签名代金券进行,所以我们无法把某笔付款与某个账号关联起来。接下来,我们希望把更多工作转移到用户的设备上:更快、更大的本地模型,更多开源代码,以及让用户自行验证而不是单纯相信我们说法的方式。”',
          '现行隐私政策对支付说法增加了限定：默认情况下，充值会记录在你的账户上，只有选择盲代金券才无法追溯到具体付款。新账户使用 20 位代码。',
        ],
        note: '— Tony Davis,Obscurify.ai 创始人',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**不愿向 AI 服务提供邮箱或手机号的人。** 保存好代码即可。',
          '**希望在一个工具中使用云端模型、加密开源模型和小型本地选项的用户。**',
          '**希望用一个接口调用多种模型的开发者。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**线上服务器。** 客户端和代金券库是公开的，obscurify.ai 处理请求的代码没有公开。',
          '**实际隐私效果。** 不存储、不可关联和加密的说法未经测试；时间特征、网络地址和你输入的内容仍可能暴露身份。',
          '**地址。** 隐私政策和服务条款给出马里兰州巴尔的摩的地址，About 页面给出的是华盛顿特区的地址。',
          '**模型数量。** “300 多个”这一数字来自网站。',
          '**实际使用质量。** 速度、回答质量、本地模式和应用均未测试。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[LibreChat](/zh/power-local-llm/librechat-review)',
            '平台': '网页',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源多模型聊天，带团队功能，需自行托管',
          },
          {
            '应用': '[LobeChat](/zh/local-llms/lobechat-review)',
            '平台': '网页、桌面',
            '价格 / 许可证': '免费增值 / LobeHub 许可证',
            '主要区别': '界面精致，带插件市场',
          },
          {
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': '网页、桌面',
            '价格 / 许可证': '免费 / Open WebUI License',
            '主要区别': '自托管的类 ChatGPT 界面，内置 RAG，通常搭配本地模型使用',
          },
          {
            '应用': '[Big-AGI](/zh/local-llms/big-agi-review)',
            '平台': '网页',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '支持多家供应商并带角色设定的前端，需自备 API 密钥',
          },
        ],
        note: '竞品信息经常变化，请到各应用页面确认当前价格、许可证和平台。与它们不同，Obscurify.ai 是自己出售模型访问权限的托管服务。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Obscurify.ai 使用起来安全吗？',
            a: '它不要求身份信息，并称不保存可读的聊天内容，但模型提供商会收到你的提示词，服务器代码也未公开。请勿向云端模型发送健康等敏感数据（隐私政策如此要求）；本地模式下提示词保留在你的设备上。',
          },
          {
            q: 'Obscurify.ai 是免费的还是受限的？',
            a: '两者兼有：访客聊天免费，但只限一个模型且有每小时消息上限；其他模型从预付余额中扣费。前沿模型需 Basic 及以上，无审查模型需 Pro 及以上。',
          },
          {
            q: '如何付款才能不与账户关联？',
            a: '充值时选择盲代金券选项。隐私政策还建议使用 Tor 或 VPN，并让代金券等待一段时间后再兑换。',
          },
          {
            q: 'Obscurify.ai 是开源的吗？',
            a: '部分开源。网页客户端和安卓应用采用 GPL-3.0，unlinkable-inference 库采用 MIT 或 Apache 2.0，但 obscurify.ai 服务器代码未公开。',
          },
          {
            q: 'Obscurify.ai 能离线使用吗？',
            a: '只有本地模式可以，前提是已从 Hugging Face 下载模型文件，而 Hugging Face 会看到你的 IP 地址和所选文件。云端聊天需要联网。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Obscurify.ai 是一项以“不知道你是谁”为设计核心的托管式 AI 聊天服务。它公开了运营方和客户端代码，但线上服务器代码未公开，网页服务器日志保留 IP 地址 30 天，云端提示词仍由模型提供商读取。它适合想不用邮箱使用云端模型并接受这种信任前提的读者；需要可验证方案的人，应比较 [LibreChat](/zh/power-local-llm/librechat-review) 或 [Open WebUI](/zh/local-llms/open-webui-review) 等自托管选项。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Obscurify.ai 官网](https://obscurify.ai) 和 [About 页面](https://obscurify.ai/about) — 产品介绍、运营方和上线时间、访客限制。',
          '[Obscurify.ai 价格页面](https://obscurify.ai/pricing) — 套餐和计费。',
          '[隐私政策](https://obscurify.ai/privacy) 和 [服务条款](https://obscurify.ai/terms) — 数据、保留期限、提供商、支付和使用资格；均于 2026年12月11日更新。',
          '[加密模式页面](https://obscurify.ai/end-to-end-encrypted-ai-chat) 和 [本地模式教程](https://obscurify.ai/tutorials/local_mode) — 两种模式的原理与限制。',
          '[GitHub 上的 Obscurify-ai](https://github.com/Obscurify-ai) — 源代码、许可证、版本和 README。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=ai.obscurify.play) 和 [安卓页面](https://obscurify.ai/android) — 应用上架情况和更新日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[LibreChat 评测](/zh/power-local-llm/librechat-review) — 可自行托管的开源多模型聊天界面。',
          '[Open WebUI 评测](/zh/local-llms/open-webui-review) — 内置 RAG、面向本地模型的自托管界面。',
          '[LobeChat 评测](/zh/local-llms/lobechat-review) — 带插件市场的精致聊天界面。',
          '[Big-AGI 评测](/zh/local-llms/big-agi-review) — 支持多家供应商并带角色设定的聊天前端。',
          '[本地 LLM 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 该类别的对比文章。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/obscurify-review-hero-ko.webp',
    title: 'Obscurify.ai 리뷰: 로컬 모드를 갖춘 익명 AI 채팅',
    seoTitle: 'Obscurify.ai 리뷰: 익명 AI 채팅과 로컬 모드',
    intro: 'Obscurify.ai는 [obscurify.ai](https://obscurify.ai)에서 제공하는 AI 채팅 서비스로, 스스로를 "AI를 위한 VPN"이라고 소개합니다. 계정은 이메일 주소 대신 무작위 20자리 코드이며, 사이트에는 300개가 넘는 클라우드 모델이 올라 있습니다. 로컬 모드는 작은 오픈 모델을 브라우저 안에서 실행합니다. 이 리뷰는 웹사이트, 법적 고지, GitHub 공개 코드, Google Play 등록 정보를 확인한 내용이며, PromptQuorum은 서비스를 직접 테스트하지 않았습니다.',
    metaDescription: 'Obscurify.ai는 안전할까요? 무료 게스트 채팅, 유료 요금제, Android 앱, 브라우저 로컬 모드, 개인정보 처리방침이 기록한다는 내용을 정리합니다.',
    twitterDescription: 'Obscurify.ai 리뷰: 웹과 Android의 익명 AI 채팅. 운영사, 요금, 처리방침이 기록한다는 내용, 확인되지 않은 점을 정리했습니다.',
    audience: '이메일이나 전화번호 없이 클라우드 AI 모델을 쓰고 싶고, 출처로 확인되는 것, 운영사의 주장일 뿐인 것, 알 수 없는 것을 구분해야 하는 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Obscurify.ai 리뷰',
    targetKeywords: [
      'obscurify 리뷰',
      'obscurify ai',
      '익명 ai 채팅',
      '이메일 없는 ai 채팅',
      '브라우저에서 gguf 모델 실행',
      '비트코인 모네로로 결제하는 ai 채팅',
      'obscurify vs librechat',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock: '**Obscurify.ai는 미국 회사 CryptoTalks LLC가 운영하는 웹·Android용 익명 AI 채팅으로, 이메일이나 전화번호를 요구하지 않습니다.** 게스트는 무료로 쓸 수 있지만 클라우드 프롬프트는 모델 제공업체에 전달되며, 일부 업체는 이를 보관할 수 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Obscurify.ai는 안전한가요, 그리고 무료인가요?',
        answer: '게스트 채팅은 무료이지만 제한이 있습니다. 개인정보 처리방침에 따르면 읽을 수 있는 형태의 프롬프트와 답변은 저장되지 않지만, 모델 제공업체는 텍스트를 받습니다. 두 가지 모두 독립적으로 검증되지 않았습니다.',
        bullets: [
          '게스트는 DeepSeek V4 Flash 한 가지 모델을 시간당 30개 메시지까지 쓸 수 있습니다.',
          '건강 정보 등 민감한 데이터는 클라우드 모델에 보내지 마십시오(처리방침의 요청). 로컬 모드에서는 프롬프트가 기기에 남습니다.',
          '이용약관은 영국과 18세 미만을 대상에서 제외합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Obscurify.ai란 무엇인가?', anchor: 'what-is-obscurify' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '요금제와 가격', anchor: 'plans-and-pricing' },
      { label: '기능과 로컬 모드', anchor: 'key-features' },
      { label: '안전성, 개인정보, 데이터 흐름', anchor: 'privacy' },
      { label: '창립자의 말', anchor: 'from-the-maker' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Obscurify.ai는 신원을 묻지 않고 클라우드 모델 이용권을 판매하는 호스팅 AI 채팅이며, 작은 오픈 모델을 내 기기에서 실행하는 브라우저 모드를 갖추고 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '게스트로 채팅하거나 20자리 코드를 만든 뒤 선불 잔액을 충전하고 모델을 고릅니다. 모델은 프롬프트를 읽어야 하므로 어떤 경로를 고르는지가 중요합니다.',
          },
        ],
        items: [
          '범위: 사이트에는 최신 모델과 무검열 모델을 포함한 300개 이상의 모델을 계정 하나로 쓸 수 있다고 되어 있습니다.',
          '운영사: 개인정보 처리방침과 이용약관에 명시된 미국 회사 CryptoTalks LLC입니다.',
          '개인정보 한계: 웹 서버 로그는 IP 주소와 브라우저 정보를 30일간 보관합니다. 비공개 세션은 이 정보 없이 기록됩니다.',
          '코드: 웹 클라이언트, Android 앱, 바우처 라이브러리는 공개되어 있지만 운영 중인 서버의 코드는 비공개입니다.',
          '지원 환경: 모든 브라우저, Tor 어니언 서비스, Google Play 앱, GitHub의 APK(0.8.78, 2026년 12월 16일 업데이트).',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 공식 웹사이트, 개인정보 처리방침과 이용약관, GitHub 공개 저장소, Google Play 등록 정보를 확인한 내용에 근거합니다. 직접 사용, 트래픽 분석, 벤치마크는 하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-obscurify',
        title: 'Obscurify.ai란 무엇인가?',
        content: [
          '**웹사이트에 따르면 Obscurify.ai는 사용자와 모델 제공업체 사이에 위치해, 각 요청에서 IP 주소 같은 식별 정보를 제거한 뒤 자체 인증 정보로 전달합니다.** 이메일, 전화번호, 사용자 이름, 비밀번호가 필요 없습니다. 계정은 무작위 20자리 코드이며, 서비스는 뒤섞인 사본만 보관해 복구할 수 없으므로 직접 저장해야 합니다(이전 계정은 16자리 숫자를 씁니다).',
          '로컬 모드는 WebAssembly로 컴파일한 llama.cpp를 이용해 작은 오픈 GGUF 모델을 브라우저에서 CPU로 실행합니다. 사이트 튜토리얼은 상한을 약 30억 파라미터, 텍스트 전용으로 안내하며, Qwen 2.5 0.5B에서 초당 약 4토큰, Llama 3.2 3B에서 약 1토큰이라고 밝힙니다. 이는 운영사의 수치입니다. 튜토리얼에 따르면 채팅하는 동안 탭 밖으로 나가는 네트워크 요청은 없습니다.',
          '**사이트는 미국의 CryptoTalks LLC가 운영하며 2023년 11월 CryptoTalks라는 이름으로 출시했다고 밝힙니다.** 개발사는 2025년 7월 Obscurify.ai로 이름을 바꿨고 2024년 3월부터 Monerica에 등재되어 있다고 PromptQuorum에 알렸습니다. PromptQuorum은 이 두 날짜와 회사 등기를 확인하지 않았습니다. GitHub 저장소는 더 최근의 것으로, 첫 저장소는 2026년 10월 21일에 만들어졌습니다. "Obscurify"라는 이름만 쓰는 무관한 Spotify 통계 앱도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**웹 버전은 설치가 필요 없습니다. 웹사이트를 열고 게스트로 채팅하면 됩니다.** Android용으로는 Google Play 앱과 GitHub의 APK가 있으며 Android 7 이상을 지원합니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': '웹(모든 브라우저)',
            '받는 곳': '[obscurify.ai](https://obscurify.ai)(게스트 채팅)',
          },
          {
            '플랫폼': 'Android(Google Play)',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=ai.obscurify.play)(인앱 결제 없음)',
          },
          {
            '플랫폼': 'Android(APK)',
            '받는 곳': '[GitHub Releases](https://github.com/Obscurify-ai/obscurify-android/releases)(수동 설치)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub의 Obscurify-ai](https://github.com/Obscurify-ai)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[obscurify.ai](https://obscurify.ai)(Tor 접속 가능)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[obscurify.ai/privacy](https://obscurify.ai/privacy)',
          },
        ],
        note: '검토 버전: Android 0.8.78, 2026년 12월 16일 GitHub에 공개. Google Play에도 같은 날 업데이트가 표시됩니다. 웹 앱에는 버전 번호가 없습니다. GitHub의 APK는 자동으로 업데이트되지 않으며 브라우저에서의 설치를 허용해야 합니다. Google Play 버전에는 무검열 모델이 없습니다.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '요금제와 가격',
        content: [
          '**게스트 채팅은 무료이며, 유료 이용은 선불 잔액에서 토큰 단위로 또는 월 요금제로 결제합니다.** 가격은 미국 달러입니다.',
        ],
        columns: ['요금제', '가격', '포함 내용'],
        rows: [
          {
            '요금제': '게스트',
            '가격': '무료',
            '포함 내용': 'DeepSeek V4 Flash, 시간당 30개 메시지',
          },
          {
            '요금제': 'Pay As You Go',
            '가격': '월 $0',
            '포함 내용': '토큰당 과금. 최신·무검열 모델 제외',
          },
          {
            '요금제': 'Basic',
            '가격': '월 $29',
            '포함 내용': '최신 모델, $29 크레딧, 주 $7까지',
          },
          {
            '요금제': 'Pro',
            '가격': '월 $39',
            '포함 내용': '무검열 포함, $50 크레딧, 주 $12까지',
          },
          {
            '요금제': 'Dev',
            '가격': '월 $349',
            '포함 내용': '코딩 에이전트, $390, 주 $90까지',
          },
          {
            '요금제': 'Max',
            '가격': '월 $649',
            '포함 내용': '$720 크레딧, 주 $170까지',
          },
        ],
        note: 'Pro는 연 $390로도 결제할 수 있습니다. 요금 페이지와 이용약관에 따르면 요금제는 잔액에서 매월 갱신되고, 입금액은 환불되지 않으며, 계정을 사용하는 동안 크레딧은 만료되지 않습니다. 5년간 로그인과 사용이 없는 계정은 폐쇄되고 크레딧이 소멸할 수 있습니다. 카드, Monero, Bitcoin, Lightning, USDT, USDC, ETH로 결제합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모드',
        content: [
          '**핵심 제품은 클라우드 채팅입니다.** 아래 항목은 웹사이트, 변경 기록, GitHub README에서 가져왔습니다.',
        ],
        items: [
          '**채팅.** 스트리밍 답변, 웹 검색, 접을 수 있는 추론 표시, 첨부 파일. 문서는 기기에서 읽어 텍스트로 전송합니다.',
          '**채팅 기록.** 브라우저나 휴대전화에 저장됩니다. 사이트는 기기 간 암호화 동기화도 제공하지만, 어떤 계정이나 요금제에 해당하는지는 페이지마다 설명이 다릅니다. 개인정보 처리방침에 따르면 계정 코드를 사용하면 로그인 후 저장한 채팅이 자동으로 동기화되며, 끌 수 있습니다.',
          '**비공개 세션.** 로그인한 웹·Android 채팅에서는 대화마다 블라인드 서명 바우처(RFC 9474)로 결제하며, 사이트에 따르면 이 때문에 채팅을 계정과 연결할 수 없습니다. API 요청은 오픈소스 프록시를 쓰지 않으면 계정에 연결됩니다.',
          '**암호화 모드.** Intel TDX 하드웨어 엔클레이브에서 실행되는 18개 오픈 모델은 프롬프트가 기기에서 암호화되어, 사이트에 따르면 Obscurify.ai 서버가 읽을 수 없습니다. 이미지는 지원하지 않습니다.',
          '**API.** OpenAI 및 Anthropic과 호환되며, 요금 페이지는 모든 요금제에서 사용할 수 있다고 안내합니다. 사이트는 이미지 생성도 제공합니다.',
          '**Tor.** 사이트는 어니언 서비스를 제공합니다. Android 앱의 GitHub 버전에는 Tor가 내장되어 있고 Google Play 버전에는 없습니다.',
        ],
        note: '사이트의 모델 수, 벤치마크, 튜토리얼은 운영사가 작성한 것이며 여기서는 어느 것도 테스트하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '안전성, 개인정보, 데이터 흐름',
        content: [
          '**개인정보 처리방침(2026년 12월 11일 갱신)에 따르면 읽을 수 있는 형태의 채팅 프롬프트와 답변은 서버에 저장되지 않습니다.** 대화는 최대 1시간 동안 메모리에 보관된 뒤 삭제됩니다. 동기화 사본은 운영사가 받지 않는다고 밝힌 키로 암호화됩니다.',
          '**가장 큰 한계는 모델 제공업체입니다.** Obscurify.ai는 전달 전에 IP 주소 같은 메타데이터를 제거한다고 밝히지만, 제공업체는 텍스트를 그대로 받습니다. ZDR 표시가 없는 모델은 제공업체 정책상 보관하거나 학습에 사용할 수 있으며, 표시 자체도 별도로 협상한 계약이 아니라 제공업체의 공개 정책에 근거합니다. 처리방침은 제3자 분석·광고 추적기가 없다고 밝히며, 건강 정보 등 민감한 데이터를 입력하지 말라고 요청합니다. 무검열 모델도 제공되며, 이를 통해 생성한 내용에 대한 책임은 사용자에게 있습니다.',
          '**로그인해 사용하면 기록이 남습니다.** 처리방침은 청구 기록(사용자 ID, 비용, 토큰 수, 모델 이름, 시각)과 30일간 유지되는 로그인 쿠키를 열거합니다. Google이나 Meta에 광고 클릭을 보고하는 기능도 설명하며, 현재는 꺼져 있다고 밝힙니다.',
        ],
        columns: ['질문', '출처의 설명'],
        rows: [
          {
            '질문': '채팅이 저장되나요?',
            '출처의 설명': '읽을 수 없음. 메모리 1시간, 동기화 사본은 암호화 저장',
          },
          {
            '질문': '무엇이 기록되나요?',
            '출처의 설명': 'IP, 브라우저, 페이지, 시각을 30일간',
          },
          {
            '질문': '누가 프롬프트를 읽나요?',
            '출처의 설명': '선택한 경로의 모델 제공업체',
          },
          {
            '질문': '결제를 추적할 수 있나요?',
            '출처의 설명': '일반 충전은 추적 가능. 바우처는 계정과 미연결(Stripe는 카드 확인)',
          },
          {
            '질문': '누가 쓸 수 있나요?',
            '출처의 설명': '성인만. 영국에는 제공하지 않음',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '운영 중인 서버의 코드는 공개되지 않았고 PromptQuorum은 트래픽을 감사하지 않았으므로, 저장과 기록에 관한 설명은 운영사의 주장입니다. 위협 수준을 높게 잡아야 한다면 직접 검증하거나 자신의 하드웨어에서 모델을 실행하십시오.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '창립자의 말',
        content: [
          'Obscurify.ai의 홍보 담당 팀은 이 글의 2026년 10월 판을 검토해 서비스 이름과 연혁을 바로잡았습니다. 이후 글을 새로 썼으며, 그 검토는 새 본문을 포함하지 않습니다.',
          'Obscurify.ai 창립자 Tony Davis는 2026년 10월에 다음 내용을 전했습니다. 이는 그의 말 그대로이며 PromptQuorum의 독립적인 편집 평가가 아닙니다. 저장과 결제에 관한 내용은 운영사의 주장으로, PromptQuorum은 확인하지 않았습니다.',
          '"대부분의 AI 채팅 서비스는 여러분이 누구인지 정확히 압니다. 이메일, 전화번호, 카드, 그리고 지금까지 한 모든 질문까지 알고 있습니다. Obscurify.ai는 2023년에 Monero로 AI 요금을 결제하는 방법으로 시작했고, 이제는 모든 것을 설계하는 기준이 되는 원칙으로 자랐습니다. 데이터를 보호하겠다고 약속하느니 차라리 데이터를 갖지 않겠다는 것입니다. 그래서 계정은 무작위 번호일 뿐이고, 채팅은 저희 서버에 저장되지 않으며, 결제는 블라인드 서명 바우처를 통해 이루어지므로 결제를 계정과 연결할 수 없습니다. 다음 목표는 더 많은 작업을 사용자의 기기로 옮기는 것입니다. 더 빠르고 큰 로컬 모델, 더 많은 오픈소스 코드, 그리고 사용자가 저희 주장을 믿는 대신 직접 검증할 수 있는 방법을 만들겠습니다."',
          '현재 개인정보 처리방침은 결제에 관한 설명에 단서를 둡니다. 기본적으로 충전 내역은 계정에 기록되며, 블라인드 바우처를 선택한 경우에만 결제와 연결할 수 없습니다. 새 계정은 20자리 코드를 사용합니다.',
        ],
        note: '— Tony Davis, Obscurify.ai 창립자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**AI 서비스에 이메일이나 전화번호를 주고 싶지 않은 사람.** 저장해 둔 코드만 있으면 됩니다.',
          '**클라우드 모델, 암호화된 오픈 모델, 소형 로컬 옵션을 한 도구에서 쓰려는 사용자.**',
          '**여러 모델을 하나의 엔드포인트로 쓰려는 개발자.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**운영 중인 서버.** 클라이언트와 바우처 라이브러리는 공개되어 있지만 obscurify.ai에서 요청을 처리하는 코드는 비공개입니다.',
          '**실제 개인정보 보호.** 미저장, 연결 불가, 암호화 주장은 테스트하지 않았습니다. 전송 시점, 네트워크 주소, 입력한 내용으로 여전히 신원이 드러날 수 있습니다.',
          '**주소.** 개인정보 처리방침과 이용약관은 메릴랜드주 볼티모어 주소를, About 페이지는 워싱턴 DC 주소를 안내합니다.',
          '**모델 수.** 300개 이상이라는 수치는 사이트의 것입니다.',
          '**실사용 품질.** 속도, 답변 품질, 로컬 모드, 앱은 테스트하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[LibreChat](/ko/power-local-llm/librechat-review)',
            '플랫폼': '웹',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '팀 기능을 갖춘 오픈소스 멀티모델 채팅으로, 직접 호스팅',
          },
          {
            '앱': '[LobeChat](/ko/local-llms/lobechat-review)',
            '플랫폼': '웹, 데스크톱',
            '가격 / 라이선스': '프리미엄(Freemium) / LobeHub 라이선스',
            '핵심 차이': '플러그인 마켓이 있는 세련된 채팅 화면',
          },
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': '웹, 데스크톱',
            '가격 / 라이선스': '무료 / Open WebUI License',
            '핵심 차이': 'RAG 내장 자체 호스팅 ChatGPT형 화면으로, 보통 로컬 모델과 함께 사용',
          },
          {
            '앱': '[Big-AGI](/ko/local-llms/big-agi-review)',
            '플랫폼': '웹',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '페르소나를 지원하는 멀티 제공업체 프런트엔드로, 자신의 API 키 사용',
          },
        ],
        note: '경쟁 앱의 세부 사항은 자주 바뀌므로 각 앱의 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하십시오. 이들과 달리 Obscurify.ai는 모델 접근 자체를 판매하는 호스팅 서비스입니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Obscurify.ai는 안전하게 쓸 수 있나요?',
            a: '신원을 요구하지 않고 읽을 수 있는 채팅은 저장하지 않는다고 밝히지만, 모델 제공업체는 프롬프트를 받으며 서버 코드는 비공개입니다. 건강 정보 등 민감한 데이터는 클라우드 모델에 보내지 마십시오(처리방침의 요청). 로컬 모드에서는 프롬프트가 기기에 남습니다.',
          },
          {
            q: 'Obscurify.ai는 무료인가요, 제한이 있나요?',
            a: '둘 다입니다. 게스트 채팅은 무료지만 모델 하나와 시간당 메시지 수로 제한되며, 다른 모델은 선불 잔액에서 결제합니다. 최신 모델은 Basic 이상, 무검열 모델은 Pro 이상이 필요합니다.',
          },
          {
            q: '결제를 계정과 연결하지 않으려면 어떻게 하나요?',
            a: '크레딧을 추가할 때 블라인드 바우처 옵션을 선택하십시오. 처리방침은 Tor나 VPN을 쓰고 바우처를 잠시 두었다가 사용하는 것도 권장합니다.',
          },
          {
            q: 'Obscurify.ai는 오픈소스인가요?',
            a: '일부만 그렇습니다. 웹 클라이언트와 Android 앱은 GPL-3.0, unlinkable-inference 라이브러리는 MIT 또는 Apache 2.0이지만 obscurify.ai 서버 코드는 공개되지 않았습니다.',
          },
          {
            q: 'Obscurify.ai는 오프라인에서 작동하나요?',
            a: 'Hugging Face에서 모델 파일을 내려받은 뒤의 로컬 모드만 가능합니다. 이때 Hugging Face는 IP 주소와 선택한 파일을 알 수 있습니다. 클라우드 채팅에는 연결이 필요합니다.',
          },
          {
            q: 'Obscurify.ai는 한국어를 지원하나요?',
            a: '화면 표시는 영어입니다. 한국어 Google Play 등록 정보에 따르면 Android 앱 화면은 영어이지만, 한국어로 쓰면 AI 모델이 한국어로 답합니다. 웹 화면도 영어입니다. PromptQuorum은 한국어 답변 품질을 테스트하지 않았으며, 품질은 선택한 모델에 따라 다를 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Obscurify.ai는 사용자가 누구인지 알지 않도록 설계한 호스팅 AI 채팅입니다. 운영사를 밝히고 클라이언트 코드를 공개하지만, 운영 중인 서버 코드는 비공개이고 웹 서버 로그는 IP 주소를 30일간 보관하며 클라우드 프롬프트는 여전히 모델 제공업체가 읽습니다. 이메일 없이 클라우드 모델을 쓰고 이러한 신뢰를 받아들일 수 있는 분께 맞습니다. 검증 가능한 구성이 필요하다면 [LibreChat](/ko/power-local-llm/librechat-review)이나 [Open WebUI](/ko/local-llms/open-webui-review) 같은 자체 호스팅 옵션을 비교하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Obscurify.ai 웹사이트](https://obscurify.ai)와 [About 페이지](https://obscurify.ai/about) — 제품 설명, 운영사, 출시 시점, 게스트 제한.',
          '[Obscurify.ai 요금](https://obscurify.ai/pricing) — 요금제, 청구.',
          '[개인정보 처리방침](https://obscurify.ai/privacy)과 [이용약관](https://obscurify.ai/terms) — 데이터, 보관 기간, 제공업체, 결제, 이용 자격. 모두 2026년 12월 11일 갱신.',
          '[암호화 모드 페이지](https://obscurify.ai/end-to-end-encrypted-ai-chat)와 [로컬 모드 튜토리얼](https://obscurify.ai/tutorials/local_mode) — 두 모드의 작동 방식과 한계.',
          '[GitHub의 Obscurify-ai](https://github.com/Obscurify-ai) — 소스 코드, 라이선스, 릴리스, README.',
          '[Google Play 등록 페이지](https://play.google.com/store/apps/details?id=ai.obscurify.play)와 [Android 페이지](https://obscurify.ai/android) — 앱 제공 여부와 업데이트 날짜.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[LibreChat 리뷰](/ko/power-local-llm/librechat-review) — 직접 호스팅하는 오픈소스 멀티모델 채팅 화면.',
          '[Open WebUI 리뷰](/ko/local-llms/open-webui-review) — RAG를 내장한 로컬 모델용 자체 호스팅 화면.',
          '[LobeChat 리뷰](/ko/local-llms/lobechat-review) — 플러그인 마켓이 있는 세련된 채팅 화면.',
          '[Big-AGI 리뷰](/ko/local-llms/big-agi-review) — 페르소나를 지원하는 멀티 제공업체 채팅 프런트엔드.',
          '[로컬 LLM 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 카테고리 비교.',
        ],
      },
    },
  },
}
