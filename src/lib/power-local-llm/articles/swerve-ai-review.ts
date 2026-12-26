// Swerve Review: AI Story and Character Chat for iPhone
// Slug: swerve-ai-review
// Companion to: agnai-review, risuai-review, backyard-ai-review-local-roleplay
// Sources: the App Store listing (id6754301136, US/DE/FR/ES/JP/BR storefronts + iTunes lookup), getswerve.com, its privacy notice
// (last updated 2026-06-19) and its terms, all read 2026-10-17 — no hands-on testing.
// Version 1.35.0 (released 2026-12-11) is the version shown on the listing (tile pqReview.version must match). Refreshed 2026-12-12 against the listing, getswerve.com (support, safety, about, privacy) and iTunes lookup.
// Prices: each locale shows its own App Store storefront (US $12.49 Pro / gems from $2.49, DE+FR+ES 14,99 EUR / gems from 2,99 EUR,
// JP 2,000 JPY / gems from 400 JPY, BR R$ 79,90 / gems from R$ 14,90). ZH/AR/KO use the US storefront in USD (the Korean storefront has
// no listing). Never FX-converted.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://www.getswerve.com",
    nugget: {"angle":"ad-network sharing and the store age ratings","fact":"The privacy notice says identifiers and internet activity were sold or shared with ad networks in the past 12 months, and the Google Play listing showed a Teen rating while the terms require users to be 18.","sourceUrl":"https://www.getswerve.com/privacy","readDate":"2026-12-24"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-en.webp',
    title: "Swerve Review: AI Story and Character Chat for iPhone and Android",
    seoTitle: "Before You Install Swerve AI: Privacy and Age Limits",
    intro:
      'Swerve: AI Chat & Stories is an iPhone and Android app from MSPW Labs, Inc. where you talk to AI characters and play branching stories. This review covers what its App Store listing, website, privacy notice and terms document, what they leave unsaid, and how it compares with roleplay apps that run on a computer you control.',
    metaDescription:
      "Swerve AI says it shared identifiers with ad networks, and it names no AI provider. Ratings, price, the official Android app and local alternatives.",
    twitterDescription:
      "Swerve AI says it shared identifiers with ad networks, and it names no AI provider. Ratings, price, the official Android app and local alternatives.",
    audience:
      'iPhone owners weighing an AI roleplay and story app — covers features, pricing, privacy, age rating, limits, and alternatives that run locally.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Swerve AI review',
    targetKeywords: [
      'is swerve ai safe',
      'swerve ai android',
      'swerve ai free',
      'swerve ai review',
      'swerve ai chat and stories',
      'swerve app iphone',
      'mspw labs swerve',
      'ai character chat app iphone',
      'ai roleplay app ios',
      'swerve privacy',
      'local roleplay alternatives',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories is an iPhone and Android app for roleplay chats and branching stories, free to download with in-app purchases and with no public repository found; it runs as an online service, not local AI.** Reviewed version: 1.36.0, updated December 24, 2026, from public sources only, without hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Swerve worth installing for AI character chat and stories on an iPhone?',
        answer:
          'Maybe, if you want a large library of ready-made characters and story controls in a mobile app and accept an online service. If you want characters that stay on local hardware, or a privacy notice without ad-network sharing, look at the local alternatives below.',
        bullets: [
          'The App Store listing says there are more than 500,000 community-created characters, plus your own, public or private.',
          'Story controls: multi-character scenes, personas, pinned memory, swipe, edit and branch from any message.',
          'Free download; a Pro tier and gem packs are in-app purchases.',
          'The privacy notice says identifiers and internet activity were sold or shared with ad networks in the past 12 months.',
          "An Android app is on Google Play; the web version is waitlist-only.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' }, { label: "Before You Install Swerve", anchor: 'before-you-install' },
      { label: 'Get Swerve', anchor: 'get-it' },
      { label: 'Swerve at a Glance', anchor: 'at-a-glance' },
      { label: 'What Swerve Is', anchor: 'what-is-swerve' },
      { label: 'Features', anchor: 'features' },
      { label: 'Pricing, Privacy and Data', anchor: 'privacy' },
      { label: 'Age Rating and Content', anchor: 'age-content' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Swerve vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use Swerve', anchor: 'who-should-use' },
      { label: 'Who Should Not Use Swerve', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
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
            text: 'Swerve, by MSPW Labs, Inc., is a freemium iPhone and Android app built around story-driven chats with AI characters.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a mobile story engine with a big character catalog: you type what your character does, and the AI cast answers.',
          },
        ],
        items: [
          'Version reviewed: 1.36.0, as shown on the [App Store listing](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136).',
          'Where it runs: the listing, website and notice name no AI model or host, and no on-device mode is documented.',
          'Age: rated 18+ on the App Store, with frequent sexual content or nudity listed in the age-rating details.',
          'Language: the listing is English only.',
          'Openness: no public repository was found.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Before You Install Swerve","content":"**Swerve is an online service for adults, and its own privacy notice reports sharing data with ad networks.**","items":["What the headline does not say: the [privacy notice](https://www.getswerve.com/privacy) says identifiers and internet activity were sold or shared with ad networks in the past 12 months. It names no AI provider.","Age: the terms require users to be at least 18 and the App Store rates it 18+, but the [Google Play listing](https://play.google.com/store/apps/details?id=com.mspwl.swerve) showed a Teen rating and ads when read.","Be careful: the developer's [support page](https://www.getswerve.com/support) says Google Play is the only Android source and warns of lookalike apps and sites. The [content guidelines](https://www.getswerve.com/content-guidelines) do not allow explicit content.","Alternatives that run on your own setup: [RisuAI](/power-local-llm/risuai-review) and [Agnai](/power-local-llm/agnai-review), both open source.","What this page adds: the price of each purchase type, the data notice in plain words and a feature comparison, checked against public sources."],"note":"Read on 24 December 2026 in the US stores; PromptQuorum has not installed or tested Swerve."},
      getItSwerve: {
        id: 'get-it',
        title: 'Get Swerve',
        content: [
          "**Swerve is distributed through the Apple App Store and Google Play.** The iPhone download is 127.5 MB; both apps are free with in-app purchases.",
        ],
        columns: ['Channel', 'Get It'],
        rows: [
          {
            'Channel': 'Apple App Store',
            'Get It': '[Swerve on the App Store](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)',
          },
          {
            'Channel': 'Website',
            'Get It': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'Channel': 'Privacy policy',
            'Get It': '[Swerve privacy notice](https://www.getswerve.com/privacy)',
          },
          {
            'Channel': 'Terms',
            'Get It': '[Swerve terms and conditions](https://www.getswerve.com/terms)',
          },
        ],
        note: "The Android app is on [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve); the web version is still a [waitlist](https://www.getswerve.com/android). No public source repository was found.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve at a Glance',
        columns: ['Attribute', 'Swerve'],
        rows: [
          { 'Attribute': 'Platform', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { 'Attribute': 'Price', 'Swerve': 'Free, in-app purchases' },
          { 'Attribute': 'License', 'Swerve': 'No public repository found' },
          { 'Attribute': 'Runs offline', 'Swerve': 'No on-device mode documented' },
          { 'Attribute': 'Group chats', 'Swerve': 'Yes, several characters per story' },
          { 'Attribute': 'Lorebooks / world info', 'Swerve': 'Not stated in the listing' },
          { 'Attribute': 'Age rating', 'Swerve': '18+' },
          { 'Attribute': 'Version / last update', 'Swerve': '1.36.0 / December 24, 2026' },
          { 'Attribute': 'Store rating', 'Swerve': '4.7 of 5, tens of thousands of ratings (US App Store)' },
          { 'Attribute': 'Interface language', 'Swerve': 'English' },
        ],
        note: 'Attributes follow the roleplay comparison used in the Local AI App Directory. They come from the App Store listing and website, which do not cover every feature.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'What Swerve Is',
        content: [
          '**Swerve is an interactive-fiction chat app: you "play stories in your own words" and AI characters respond.** The listing describes more than 500,000 community-created characters across genres such as romance, drama, anime and fantasy.',
          'It is published by MSPW Labs, Inc., a US company. The website calls getswerve.com "the only official Swerve AI website", so treat similarly named apps and sites as different products. Apple\'s App Store lookup data dates its first release to November 16, 2025, and the website describes the company as a Delaware corporation based in Palo Alto and backed by Y Combinator.',
          'This review draws on those four public sources only. It includes no hands-on testing, so answer quality, memory reliability, moderation and speed are not rated here.',
        ],
      },
      features: {
        id: 'features',
        title: 'Features',
        content: [
          '**The app combines a character catalog with fine-grained control over each story.** Everything below comes from the App Store listing.',
        ],
        items: [
          '**Characters.** Browse community characters or create your own and share them publicly or keep them private.',
          '**Story modes.** Chat one-on-one or bring several characters into the same story, and play as any character through personas.',
          '**Memory.** Pin the details characters should remember.',
          '**Control.** Request another reply, edit messages, or start a new path from any message. Version 1.32.0 adds automatic drafts and a rewind preview that shows how many messages it will remove. Version 1.33.0 then added search across your characters, personas and bookmarks from your profile, plus chat layout and font options in Settings.',
          '**Community.** The listing links a Discord community.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Pricing, Privacy and Data',
        content: [
          '**Swerve is free to download, with in-app purchases for a Pro tier, gem packs and, on some storefronts, a Swerve Lite tier.** On the US storefront Pro costs $12.49 and gem packs start at $2.49. The listing does not say what Pro or the gems unlock, so check the paywall in the app first.',
          '**The privacy notice, last updated December 16, 2026, says Swerve collects names, email addresses and usernames, plus IP address, device and app IDs, app activity and crash reports.** Payments run through Apple and RevenueCat, and signing in with Facebook or X can share profile details such as name, email, friends list and picture.',
          '**The notice also says identifiers and internet activity were sold or shared with ad networks in the past 12 months, and the App Store label lists identifiers used to track you across other companies\' apps and websites.** It names no AI provider, lists "AI platforms" only as a category of recipient, and does not say whether chats are used to train models. These are the developer\'s own statements; this review did not inspect network traffic.',
          '**The December 16, 2026 version of the notice also lists geolocation data and audio, electronic, visual or similar information among the categories of personal information the company says it disclosed to third parties for business purposes in the preceding twelve months.** The notice does not say whether the app collects precise location or recordings, so ask [support@getswerve.com](mailto:support@getswerve.com) if this matters to you; this review did not inspect network traffic.',
          '**The developer\'s Safety Center page, last updated December 12, 2026, says Swerve uses AI-based classification to detect self-harm content in messages in real time, blocks the character\'s reply to a flagged message and shows crisis resources.** That is the developer\'s own description; this review did not test how the app behaves.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'Age Rating and Content',
        content: [
          '**Swerve is for adults: the App Store rating is 18+ and the terms say the services are intended for users who are at least 18.** The age-rating details list frequent profanity and sexual content or nudity, while the terms\' content policy allows romantic themes between adult characters only if they are non-explicit. This review did not test how the app moderates content.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Large character library',
            'What it means in real use': 'More than 500,000 community characters to start from, according to the listing.',
            'Limitation / caveat': 'Quality and moderation vary by character; none were tested here.',
          },
          {
            'Benefit': 'Story control',
            'What it means in real use': 'Swipe, edit, branch and rewind any message.',
            'Limitation / caveat': 'Drafts and the rewind preview are new in 1.32.0.',
          },
          {
            'Benefit': 'Pinned memory',
            'What it means in real use': 'Characters are told to remember details you pin.',
            'Limitation / caveat': 'No memory size or accuracy figures are published.',
          },
          {
            'Benefit': 'Free to start',
            'What it means in real use': 'Download and try at no cost.',
            'Limitation / caveat': 'Pro and gem packs cost extra; what they unlock is not described.',
          },
          {
            'Benefit': 'Frequent updates',
            'What it means in real use': 'The version history shows frequent releases from April to December 24, 2026.',
            'Limitation / caveat': 'Versions 1.32.0 and 1.33.0 listed specific changes; the other recent releases read "Bug fixes and performance improvements".',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve vs. Alternatives',
        columns: ['App', 'Platforms', 'Price and license', 'Where it runs', 'Key difference'],
        rows: [
          {
            'App': 'Swerve',
            'Platforms': 'iPhone, Android',
            'Price and license': 'Freemium, no public repository found',
            'Where it runs': 'Developer\'s cloud service',
            'Key difference': "Ready-made community characters; no desktop build",
          },
          {
            'App': '[Agnai](/power-local-llm/agnai-review)',
            'Platforms': 'Web',
            'Price and license': 'Free, AGPL-3.0',
            'Where it runs': 'Browser UI, external model backend',
            'Key difference': 'Open source; you choose the model backend',
          },
          {
            'App': '[RisuAI](/power-local-llm/risuai-review)',
            'Platforms': 'Web, desktop, mobile',
            'Price and license': 'Free, GPL 3.0',
            'Where it runs': 'Your backend or an API you supply',
            'Key difference': 'Open source and cross-platform; bring your own model',
          },
          {
            'App': '[Backyard AI (shut down)](/power-local-llm/backyard-ai-review-local-roleplay)',
            'Platforms': 'Mac, Windows',
            'Price and license': 'Freemium, no public repository found',
            'Where it runs': 'On your own computer',
            'Key difference': 'Characters run locally; desktop only',
          },
        ],
        note: 'Platform, price, and feature details for third-party apps change frequently. Verify current specifics on each app\'s own listing before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use Swerve',
        items: [
          '**Adults who want ready-made characters on a phone.** The library the listing puts at 500,000+ characters saves building a cast from scratch.',
          '**Story players who like to steer.** Branching, editing and pinned memory give control over each scene.',
          '**Anyone happy with a cloud service.** Nothing in the listing promises offline or on-device use.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use Swerve',
        items: [
          "**Anyone who needs offline or on-device chat.** [Backyard AI](/power-local-llm/backyard-ai-review-local-roleplay) used to run characters on your own computer but has shut down; see [RisuAI](/power-local-llm/risuai-review) for open-source options.",
          "**Mac or Windows users.** Only iPhone and Android apps exist; [RisuAI](/power-local-llm/risuai-review) covers web, desktop and mobile.",
          '**Anyone who needs open source or a strict privacy posture.** No public repository was found; read the notice under Pricing, Privacy and Data first.',
          '**Anyone under 18.** The app is rated and intended for adults.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Swerve work offline?',
            a: 'The listing, website and privacy notice document no offline or on-device mode, and the community character library implies an online service.',
          },
          {
            q: 'Is Swerve Pro a subscription?',
            a: "The listing does not say. The terms state that subscriptions bill monthly, are cancelled through the store where you subscribed (Apple or Google Play), and that all sales are final.",
          },
          {
            q: 'Can I delete my Swerve account and data?',
            a: 'The website links an account-deletion page, and the notice says data is deactivated or deleted after account termination, with some kept for fraud prevention and legal reasons.',
          },
          {
            q: 'Is Swerve AI safe to use?',
            a: 'This review did not test the app, so it does not rate its safety. The developer\'s own pages document an 18+ age limit, a Safety Center that describes automatic self-harm detection, and a privacy notice that describes sharing with ad networks; read the notice before you share personal details.',
          },
          {
            q: 'Does Swerve AI read my chats?',
            a: 'Neither the privacy notice nor the terms say whether staff, character creators or other users can read your chats. The terms say Swerve has no obligation to monitor user contributions, and the Safety Center says messages are scanned automatically for self-harm content. For a definite answer, ask [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: 'Is Swerve AI free?',
            a: 'The download is free, and the App Store lists in-app purchases: Pro, Swerve Lite and gem packs. The listing does not say which features need a purchase, and this review did not test the free tier.',
          },
          {
            q: "Is Swerve AI on Android and the web?",
            a: "Android, yes: the developer links its [Google Play listing](https://play.google.com/store/apps/details?id=com.mspwl.swerve) as the only official Android download and distributes no APK files. There is no official web version yet, and the developer says sites offering Swerve chat in a browser are not affiliated with it.",
          },
          {
            q: 'Why are my Swerve chats missing?',
            a: 'The developer\'s support FAQ says this usually means you signed in with different credentials (Apple or Google) than the ones you signed up with. Sign out and back in with the original ones, or open Settings → Support Chat in the app.',
          },
          {
            q: 'What is the latest version of Swerve and when was it updated?',
            a: 'The iTunes lookup data for the App Store listing showed version 1.36.0, released on December 24, 2026, with the release note "Bug fixes and performance improvements." That was read on December 24, 2026, and it is the version this review covers. The latest update is recent, so the app is actively maintained.',
          },
          {
            q: 'Has the Swerve privacy notice changed recently?',
            a: 'Yes. The privacy notice on getswerve.com now shows December 16, 2026 as its last-updated date, newer than the June 19, 2026 version this review first covered. It still lists ad networks and AI platforms among the third parties that receive personal information and still names no AI provider. The Safety Center page still shows December 12, 2026.',
          },
          {
            q: 'Does Swerve AI allow NSFW content or have a filter?',
            a: 'The App Store rates Swerve 18+ and lists frequent sexual content or nudity in its age-rating details, while the terms say the app does not permit overtly sexual or pornographic material and allows romantic themes between adult characters only if they stay non-explicit. This review did not test how strictly the app enforces this, so it does not rate its filter.',
          },
          {
            q: 'Who makes Swerve and where is the company based?',
            a: 'Swerve is published by MSPW Labs, Inc. The privacy notice and terms give an address in Palo Alto, California, and the website\'s about page names Y Combinator. Those are the company\'s own statements; this review did not verify funding or ownership.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Swerve is a good fit on paper for adult iPhone users who want a big character catalog and fine control over interactive stories, and who are comfortable with a cloud service.',
          'The caveats are transparency and privacy: no public repository was found, it names no AI provider, and its privacy notice describes sharing with ad networks.',
          "If you want characters on your own hardware, try [RisuAI](/power-local-llm/risuai-review) and [Agnai](/power-local-llm/agnai-review) (both open source); [Backyard AI](/power-local-llm/backyard-ai-review-local-roleplay) has shut down.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Swerve on the App Store](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136) — version, price, requirements, age rating, features and developer.',
          '[Swerve website](https://www.getswerve.com/) — the developer\'s own description and platform availability.',
          '[Swerve privacy notice](https://www.getswerve.com/privacy) — data collection, ad-network sharing and retention.',
          '[Swerve terms and conditions](https://www.getswerve.com/terms) — age limit, content policy and subscription terms.',
          '[Swerve Safety Center](https://www.getswerve.com/safety) — self-harm detection and crisis-resource protocol.',
          '[Swerve support](https://www.getswerve.com/support) — official-site statement, Android and web status, missing-chats help.',
          '[Swerve about page](https://www.getswerve.com/about) — company, location and backer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          "[Backyard AI Review (shut down)](/power-local-llm/backyard-ai-review-local-roleplay) — service shut down; the review explains what happened.",
          '[RisuAI Review](/power-local-llm/risuai-review) — an open-source roleplay frontend for web, desktop and mobile.',
          '[Agnai Review](/power-local-llm/agnai-review) — an open-source browser roleplay frontend with character cards.',
          '[The Local AI App Directory](/directory) — a broader directory of local and cloud AI apps across platforms.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-de.webp',
    title: "Swerve Rezension: KI-Story- und Charakter-Chat für iPhone und Android",
    seoTitle: "Vor der Installation von Swerve AI: Daten & Alter",
    intro:
      'Swerve: AI Chat & Stories ist eine App für iPhone und Android von MSPW Labs, Inc., mit der man mit KI-Charakteren chattet und verzweigte Geschichten spielt. Diese Rezension beschreibt, was App-Store-Eintrag, Website, Datenschutzhinweis und Nutzungsbedingungen dokumentieren, was sie offenlassen und wie die App im Vergleich zu Rollenspiel-Apps abschneidet, die auf eigener Hardware laufen.',
    metaDescription:
      "Swerve AI teilte laut eigenem Hinweis Kennungen mit Werbenetzwerken und nennt keinen KI-Anbieter. Alter, Preise, Android-App und lokale Alternativen.",
    twitterDescription:
      "Swerve AI teilte laut eigenem Hinweis Kennungen mit Werbenetzwerken und nennt keinen KI-Anbieter. Alter, Preise, Android-App und lokale Alternativen.",
    audience:
      'iPhone-Nutzer, die eine KI-Rollenspiel- und Story-App abwägen — behandelt Funktionen, Preise, Datenschutz, Altersfreigabe, Grenzen und lokal laufende Alternativen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Swerve Rezension',
    targetKeywords: [
      'swerve ai test',
      'swerve ai chat and stories',
      'swerve app iphone',
      'mspw labs swerve',
      'ki charakter chat app iphone',
      'ki rollenspiel app ios',
      'swerve datenschutz',
      'lokale rollenspiel alternativen',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories ist eine App für iPhone und Android für KI-Charakter-Chats und verzweigte Geschichten, kostenlos ladbar mit In-App-Käufen und ohne gefundenes öffentliches Repository; sie läuft als Online-Dienst statt als lokale KI.** Geprüfte Version: 1.36.0, aktualisiert am 24. Dezember 2026, nur aus öffentlichen Quellen, ohne praktische Tests.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich Swerve für KI-Charakter-Chat und Geschichten auf dem iPhone?',
        answer:
          'Vielleicht, wenn Sie eine große Bibliothek fertiger Charaktere und Story-Steuerung in einer mobilen App wollen und einen Online-Dienst akzeptieren. Wenn Sie Charaktere auf eigener Hardware oder einen Datenschutzhinweis ohne Weitergabe an Werbenetzwerke bevorzugen, sehen Sie sich die lokalen Alternativen unten an.',
        bullets: [
          'Laut App-Store-Eintrag mehr als 500.000 Community-Charaktere, dazu eigene, öffentlich oder privat.',
          'Story-Steuerung: Szenen mit mehreren Charakteren, Personas, fixiertes Gedächtnis, Wischen, Bearbeiten und Verzweigen ab jeder Nachricht.',
          'Kostenloser Download; ein Pro-Tarif und Gem-Pakete sind In-App-Käufe.',
          'Laut Datenschutzhinweis wurden Kennungen und Internetaktivität in den letzten 12 Monaten an Werbenetzwerke verkauft oder weitergegeben.',
          "Eine Android-App gibt es bei Google Play; die Web-Version nur als Warteliste.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' }, { label: "Bevor Sie Swerve installieren", anchor: 'before-you-install' },
      { label: 'Swerve herunterladen', anchor: 'get-it' },
      { label: 'Swerve im Überblick', anchor: 'at-a-glance' },
      { label: 'Was Swerve ist', anchor: 'what-is-swerve' },
      { label: 'Funktionen', anchor: 'features' },
      { label: 'Preise, Datenschutz und Daten', anchor: 'privacy' },
      { label: 'Altersfreigabe und Inhalte', anchor: 'age-content' },
      { label: 'Vorteile und Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Swerve im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen Swerve geeignet ist', anchor: 'who-should-use' },
      { label: 'Für wen Swerve nicht geeignet ist', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Swerve von MSPW Labs, Inc. ist eine Freemium-App für iPhone und Android, mit der man mit KI-Charakteren chattet und verzweigte Geschichten spielt.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich eine mobile Story-Engine mit großem Charakterkatalog vor: Sie tippen, was Ihre Figur tut, und die KI-Besetzung antwortet.',
          },
        ],
        items: [
          'Geprüfte Version: 1.36.0, wie im [App-Store-Eintrag](https://apps.apple.com/de/app/swerve-ai-chat-stories/id6754301136) angezeigt.',
          'Wo sie läuft: Eintrag, Website und Hinweis nennen kein KI-Modell und keinen Host; ein On-Device-Modus ist nicht dokumentiert.',
          'Alter: im App Store ab 18 Jahren eingestuft; die Altersdetails nennen häufige sexuelle Inhalte oder Nacktheit.',
          'Sprache: Der Eintrag ist nur auf Englisch.',
          'Offenheit: kein öffentlicher Quellcode bekannt; ein öffentliches Repository wurde nicht gefunden.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Bevor Sie Swerve installieren","content":"**Swerve ist ein Online-Dienst für Erwachsene, und der eigene Datenschutzhinweis berichtet von Datenweitergabe an Werbenetzwerke.**","items":["Was die Kurzbeschreibung nicht sagt: Laut [Datenschutzhinweis](https://www.getswerve.com/privacy) wurden Kennungen und Internetaktivität in den letzten 12 Monaten an Werbenetzwerke verkauft oder weitergegeben. Ein KI-Anbieter wird nicht genannt.","Alter: Die Bedingungen verlangen mindestens 18 Jahre und der App Store stuft die App ab 18 ein, doch der [Eintrag bei Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) zeigte beim Abruf die Einstufung „Teen“ und Werbung.","Vorsicht: Laut [Support-Seite](https://www.getswerve.com/support) des Entwicklers ist Google Play die einzige Android-Quelle; er warnt vor nachgeahmten Apps und Seiten. Die [Inhaltsregeln](https://www.getswerve.com/content-guidelines) verbieten explizite Inhalte.","Alternativen auf eigener Umgebung: [RisuAI](/de/power-local-llm/risuai-review) und [Agnai](/de/power-local-llm/agnai-review), beide quelloffen.","Was diese Seite ergänzt: die Preise je Kaufart, den Datenhinweis in einfachen Worten und einen Funktionsvergleich, geprüft an öffentlichen Quellen."],"note":"Abgerufen am 24. Dezember 2026 in den US-Stores; PromptQuorum hat Swerve weder installiert noch getestet."},
      getItSwerve: {
        id: 'get-it',
        title: 'Swerve herunterladen',
        content: [
          "**Swerve wird über den Apple App Store und Google Play vertrieben.** Der iPhone-Download ist 127,5 MB groß; beide Apps sind kostenlos, mit In-App-Käufen.",
        ],
        columns: ['Kanal', 'Bezugsquelle'],
        rows: [
          {
            'Kanal': 'Apple App Store',
            'Bezugsquelle': '[Swerve im App Store](https://apps.apple.com/de/app/swerve-ai-chat-stories/id6754301136)',
          },
          {
            'Kanal': 'Website',
            'Bezugsquelle': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'Kanal': 'Datenschutz',
            'Bezugsquelle': '[Datenschutzhinweis von Swerve](https://www.getswerve.com/privacy)',
          },
          {
            'Kanal': 'Nutzungsbedingungen',
            'Bezugsquelle': '[Nutzungsbedingungen von Swerve](https://www.getswerve.com/terms)',
          },
        ],
        note: "Die Android-App gibt es bei [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve); die Web-Version ist weiterhin nur eine [Warteliste](https://www.getswerve.com/android). Ein öffentliches Quell-Repository wurde nicht gefunden.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve im Überblick',
        columns: ['Merkmal', 'Swerve'],
        rows: [
          { 'Merkmal': 'Plattform', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { 'Merkmal': 'Preis', 'Swerve': 'Kostenlos, In-App-Käufe' },
          { 'Merkmal': 'Lizenz', 'Swerve': 'Kein öffentliches Repository gefunden' },
          { 'Merkmal': 'Läuft offline', 'Swerve': 'Kein On-Device-Modus dokumentiert' },
          { 'Merkmal': 'Gruppenchats', 'Swerve': 'Ja, mehrere Charaktere pro Story' },
          { 'Merkmal': 'Lorebooks / World Info', 'Swerve': 'Im Eintrag nicht genannt' },
          { 'Merkmal': 'Altersfreigabe', 'Swerve': '18+' },
          { 'Merkmal': 'Version / letztes Update', 'Swerve': '1.36.0 / 24. Dezember 2026' },
          { 'Merkmal': 'App-Store-Bewertung', 'Swerve': '4,7 von 5, zehntausende Bewertungen (US-App-Store)' },
          { 'Merkmal': 'Sprache der Oberfläche', 'Swerve': 'Englisch' },
        ],
        note: 'Die Merkmale folgen dem Rollenspiel-Vergleich des Local AI App Directory. Sie stammen aus App-Store-Eintrag und Website, die nicht jede Funktion abdecken.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Was Swerve ist',
        content: [
          '**Swerve ist eine Interactive-Fiction-Chat-App: Man „spielt Geschichten in eigenen Worten“, und KI-Charaktere antworten.** Der Eintrag beschreibt mehr als 500.000 von der Community erstellte Charaktere in Genres wie Romantik, Drama, Anime und Fantasy.',
          'Herausgegeben wird sie von MSPW Labs, Inc., einem US-Unternehmen. Die Website nennt getswerve.com „die einzige offizielle Swerve-AI-Website“; ähnlich benannte Apps und Seiten sind daher andere Produkte. Laut Apples App-Store-Abfragedaten erschien die App erstmals am 16. November 2025; die Website beschreibt das Unternehmen als Delaware Corporation mit Sitz in Palo Alto, unterstützt von Y Combinator.',
          'Diese Rezension stützt sich nur auf Eintrag, Website, Datenschutzhinweis und Nutzungsbedingungen. Praktische Tests fehlen, daher werden Antwortqualität, Zuverlässigkeit des Gedächtnisses, Moderation und Geschwindigkeit hier nicht bewertet.',
        ],
      },
      features: {
        id: 'features',
        title: 'Funktionen',
        content: [
          '**Die App verbindet einen Charakterkatalog mit feiner Kontrolle über jede Geschichte.** Alles Folgende stammt aus dem App-Store-Eintrag.',
        ],
        items: [
          '**Charaktere.** Community-Charaktere durchsuchen oder eigene erstellen und öffentlich teilen oder privat halten.',
          '**Story-Modi.** Einzeln chatten oder mehrere Charaktere in dieselbe Geschichte holen und über Personas als beliebiger Charakter spielen.',
          '**Gedächtnis.** Details fixieren, die Charaktere sich merken sollen.',
          '**Kontrolle.** Eine andere Antwort anfordern, Nachrichten bearbeiten oder ab jeder Nachricht einen neuen Pfad beginnen. Version 1.32.0 ergänzt automatische Entwürfe und eine Vorschau beim Zurückspulen, die zeigt, wie viele Nachrichten entfernt werden. Version 1.33.0 brachte danach die Suche in eigenen Charakteren, Personas und Lesezeichen im Profil sowie Optionen für Chat-Layout und Schriftart in den Einstellungen.',
          '**Community.** Der Eintrag verlinkt eine Discord-Community.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preise, Datenschutz und Daten',
        content: [
          '**Swerve ist kostenlos herunterladbar, mit In-App-Käufen für einen Pro-Tarif, Gem-Pakete und in manchen Stores einen Tarif Swerve Lite.** Im deutschen Store kostet Pro 14,99 €, Gem-Pakete beginnen bei 2,99 €. Der Eintrag sagt nicht, was Pro oder die Gems freischalten; prüfen Sie daher zuerst die Bezahlseite in der App.',
          '**Laut Datenschutzhinweis (zuletzt aktualisiert am 16. Dezember 2026) erhebt Swerve Namen, E-Mail-Adressen und Benutzernamen sowie IP-Adresse, Geräte- und App-Kennungen, App-Aktivität und Absturzberichte.** Zahlungen laufen über Apple und RevenueCat; bei der Anmeldung mit Facebook oder X können Profildaten wie Name, E-Mail, Freundesliste und Bild übermittelt werden.',
          '**Der Hinweis nennt außerdem, dass Kennungen und Internetaktivität in den letzten 12 Monaten an Werbenetzwerke verkauft oder weitergegeben wurden; das App-Store-Label führt Kennungen auf, die zum Tracking über Apps und Websites anderer Unternehmen dienen.** Er nennt keinen KI-Anbieter, führt „KI-Plattformen“ nur als Empfängerkategorie auf und sagt nicht, ob Chats zum Training von Modellen verwendet werden. Dies sind Angaben des Entwicklers; diese Rezension hat den Netzwerkverkehr nicht geprüft.',
          '**Die Fassung des Datenschutzhinweises vom 16. Dezember 2026 nennt außerdem Standortdaten sowie Audio-, elektronische, visuelle oder ähnliche Informationen unter den Kategorien personenbezogener Daten, die das Unternehmen nach eigener Angabe in den vorangegangenen zwölf Monaten für geschäftliche Zwecke an Dritte weitergegeben hat.** Der Hinweis sagt nicht, ob die App genaue Standorte oder Aufnahmen erfasst; fragen Sie bei [support@getswerve.com](mailto:support@getswerve.com) nach, wenn Ihnen das wichtig ist. Diese Rezension hat den Netzwerkverkehr nicht untersucht.',
          '**Die Safety-Center-Seite des Entwicklers, zuletzt aktualisiert am 12. Dezember 2026, besagt, dass Swerve Nachrichten per KI-Klassifizierung in Echtzeit auf Selbstverletzungsinhalte prüft, die Antwort des Charakters auf eine markierte Nachricht blockiert und Krisenhilfen einblendet.** Das ist die eigene Beschreibung des Entwicklers; diese Rezension hat nicht getestet, wie sich die App tatsächlich verhält.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'Altersfreigabe und Inhalte',
        content: [
          '**Swerve richtet sich an Erwachsene: Die App-Store-Einstufung ist 18+, und die Bedingungen sagen, dass die Dienste für Nutzer ab 18 Jahren gedacht sind.** Die Altersdetails nennen häufige Obszönitäten und sexuelle Inhalte oder Nacktheit, während die Inhaltsrichtlinie der Bedingungen romantische Themen zwischen erwachsenen Charakteren nur erlaubt, wenn sie nicht explizit sind. Diese Rezension hat nicht getestet, wie die App Inhalte moderiert.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Vorteile und Einschränkungen',
        columns: ['Vorteil', 'Was das im Alltag bedeutet', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'Große Charakterbibliothek',
            'Was das im Alltag bedeutet': 'Laut Eintrag mehr als 500.000 Community-Charaktere als Ausgangspunkt.',
            'Einschränkung / Hinweis': 'Qualität und Moderation schwanken je Charakter; hier wurde keiner getestet.',
          },
          {
            'Vorteil': 'Story-Kontrolle',
            'Was das im Alltag bedeutet': 'Jede Nachricht wischen, bearbeiten, verzweigen und zurückspulen.',
            'Einschränkung / Hinweis': 'Entwürfe und die Vorschau beim Zurückspulen sind neu in 1.32.0.',
          },
          {
            'Vorteil': 'Fixiertes Gedächtnis',
            'Was das im Alltag bedeutet': 'Charaktere sollen sich fixierte Details merken.',
            'Einschränkung / Hinweis': 'Zu Umfang und Genauigkeit des Gedächtnisses gibt es keine Angaben.',
          },
          {
            'Vorteil': 'Kostenloser Einstieg',
            'Was das im Alltag bedeutet': 'Herunterladen und ohne Kosten ausprobieren.',
            'Einschränkung / Hinweis': 'Pro und Gem-Pakete kosten extra; was sie freischalten, ist nicht beschrieben.',
          },
          {
            'Vorteil': 'Häufige Updates',
            'Was das im Alltag bedeutet': 'Die Versionshistorie zeigt häufige Releases von April bis zum 24. Dezember 2026.',
            'Einschränkung / Hinweis': 'Die Versionen 1.32.0 und 1.33.0 nannten konkrete Änderungen; die übrigen neueren Releases enthalten nur „Bug fixes and performance improvements“.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve im Vergleich zu Alternativen',
        columns: ['App', 'Plattformen', 'Preis und Lizenz', 'Wo sie läuft', 'Wichtigster Unterschied'],
        rows: [
          {
            'App': 'Swerve',
            'Plattformen': 'iPhone, Android',
            'Preis und Lizenz': 'Freemium, kein öffentliches Repository gefunden',
            'Wo sie läuft': 'Cloud-Dienst des Entwicklers',
            'Wichtigster Unterschied': "Fertige Community-Charaktere; kein Desktop-Build",
          },
          {
            'App': '[Agnai](/de/power-local-llm/agnai-review)',
            'Plattformen': 'Web',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            'Wo sie läuft': 'Browser-Oberfläche, externes Modell-Backend',
            'Wichtigster Unterschied': 'Quelloffen; Sie wählen das Modell-Backend',
          },
          {
            'App': '[RisuAI](/de/power-local-llm/risuai-review)',
            'Plattformen': 'Web, Desktop, Mobil',
            'Preis und Lizenz': 'Kostenlos, GPL 3.0',
            'Wo sie läuft': 'Ihr Backend oder eine eigene API',
            'Wichtigster Unterschied': 'Quelloffen und plattformübergreifend; eigenes Modell mitbringen',
          },
          {
            'App': '[Backyard AI (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay)',
            'Plattformen': 'Mac, Windows',
            'Preis und Lizenz': 'Freemium, kein öffentliches Repository gefunden',
            'Wo sie läuft': 'Auf Ihrem eigenen Computer',
            'Wichtigster Unterschied': 'Charaktere laufen lokal; nur Desktop',
          },
        ],
        note: 'Plattform-, Preis- und Funktionsangaben zu Apps Dritter ändern sich häufig. Prüfen Sie die aktuellen Angaben im jeweiligen Eintrag der App, bevor Sie sich entscheiden.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen Swerve geeignet ist',
        items: [
          '**Erwachsene, die fertige Charaktere auf dem Handy wollen.** Die laut Eintrag über 500.000 Charaktere umfassende Bibliothek erspart es, eine Besetzung selbst aufzubauen.',
          '**Story-Spieler, die gern steuern.** Verzweigen, Bearbeiten und fixiertes Gedächtnis geben Kontrolle über jede Szene.',
          '**Alle, die mit einem Cloud-Dienst zufrieden sind.** Der Eintrag verspricht keine Offline- oder On-Device-Nutzung.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen Swerve nicht geeignet ist',
        items: [
          "**Alle, die Offline- oder On-Device-Chat brauchen.** [Backyard AI](/de/power-local-llm/backyard-ai-review-local-roleplay) ließ Charaktere früher auf dem eigenen Rechner laufen, wurde aber eingestellt; Open-Source-Optionen finden Sie unter [RisuAI](/de/power-local-llm/risuai-review).",
          "**Mac- oder Windows-Nutzer.** Es gibt nur Apps für iPhone und Android; [RisuAI](/de/power-local-llm/risuai-review) deckt Web, Desktop und Mobil ab.",
          '**Alle, die Open Source oder strengen Datenschutz brauchen.** Es wurde kein öffentliches Repository gefunden; lesen Sie zuerst den Hinweis unter „Preise, Datenschutz und Daten“.',
          '**Alle unter 18.** Die App ist für Erwachsene eingestuft und gedacht.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Swerve offline?',
            a: 'Eintrag, Website und Datenschutzhinweis dokumentieren keinen Offline- oder On-Device-Modus, und die Community-Charakterbibliothek deutet auf einen Online-Dienst hin.',
          },
          {
            q: 'Ist Swerve Pro ein Abonnement?',
            a: "Der Eintrag sagt es nicht. Laut den Bedingungen wird monatlich abgerechnet, gekündigt wird im Store des Abschlusses (Apple oder Google Play), und alle Verkäufe sind endgültig.",
          },
          {
            q: 'Kann ich mein Swerve-Konto und meine Daten löschen?',
            a: 'Die Website verlinkt eine Seite zur Kontolöschung, und laut Hinweis werden Daten nach Kontobeendigung deaktiviert oder gelöscht; einiges bleibt zur Betrugsprävention und aus rechtlichen Gründen erhalten.',
          },
          {
            q: 'Ist Swerve AI sicher?',
            a: 'Diese Rezension hat die App nicht getestet und bewertet ihre Sicherheit daher nicht. Die eigenen Seiten des Entwicklers dokumentieren eine Altersgrenze von 18+, ein Safety Center mit automatischer Erkennung von Selbstverletzungsinhalten und einen Datenschutzhinweis, der die Weitergabe an Werbenetzwerke beschreibt; lesen Sie den Hinweis, bevor Sie persönliche Angaben machen.',
          },
          {
            q: 'Liest Swerve AI meine Chats mit?',
            a: 'Weder der Datenschutzhinweis noch die Nutzungsbedingungen sagen, ob Mitarbeitende, Charakter-Ersteller oder andere Nutzer Ihre Chats lesen können. Die Bedingungen halten fest, dass Swerve nicht verpflichtet ist, Nutzerbeiträge zu überwachen, und das Safety Center nennt eine automatische Prüfung von Nachrichten auf Selbstverletzungsinhalte. Eine verbindliche Antwort erhalten Sie über [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: 'Ist Swerve AI kostenlos?',
            a: 'Der Download ist kostenlos, und der App Store nennt In-App-Käufe: Pro, Swerve Lite und Gem-Pakete. Der Eintrag sagt nicht, welche Funktionen einen Kauf voraussetzen, und diese Rezension hat die kostenlose Stufe nicht getestet.',
          },
          {
            q: "Gibt es Swerve AI für Android und das Web?",
            a: "Für Android ja: Der Entwickler verlinkt seinen [Eintrag bei Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) als einzigen offiziellen Android-Download und verteilt keine APK-Dateien. Eine offizielle Web-Version gibt es noch nicht; laut Entwickler gehören Seiten, die Swerve-Chats im Browser anbieten, nicht zu ihm.",
          },
          {
            q: 'Warum fehlen meine Swerve-Chats?',
            a: 'Laut Support-FAQ des Entwicklers liegt das meist daran, dass Sie sich mit anderen Zugangsdaten (Apple oder Google) angemeldet haben als bei der Registrierung. Melden Sie sich ab und mit den ursprünglichen Daten wieder an, oder öffnen Sie in der App „Settings → Support Chat“.',
          },
          {
            q: 'Was ist die neueste Version von Swerve und wann wurde sie aktualisiert?',
            a: 'Die iTunes-Lookup-Daten zum App-Store-Eintrag zeigten Version 1.36.0, veröffentlicht am 24. Dezember 2026, mit der Versionsnotiz „Bug fixes and performance improvements“. Das wurde am 24. Dezember 2026 abgerufen; diese Rezension bezieht sich auf diese Version. Das neueste Update ist aktuell, die App wird also aktiv gepflegt.',
          },
          {
            q: 'Hat sich der Datenschutzhinweis von Swerve kürzlich geändert?',
            a: 'Ja. Der Datenschutzhinweis auf getswerve.com nennt jetzt den 16. Dezember 2026 als Datum der letzten Aktualisierung, neuer als die Fassung vom 19. Juni 2026, auf der diese Rezension zuerst beruhte. Er nennt weiterhin Werbenetzwerke und KI-Plattformen unter den Dritten, die personenbezogene Daten erhalten, und nennt weiterhin keinen KI-Anbieter. Die Seite des Safety Centers zeigt weiterhin den 12. Dezember 2026.',
          },
          {
            q: 'Erlaubt Swerve AI NSFW-Inhalte oder hat es einen Filter?',
            a: 'Der App Store stuft Swerve ab 18 Jahren ein und nennt in den Altersangaben häufige sexuelle Inhalte oder Nacktheit; die Nutzungsbedingungen besagen dagegen, dass die App offen sexuelles oder pornografisches Material nicht zulässt und romantische Themen zwischen erwachsenen Figuren nur erlaubt, wenn sie nicht explizit bleiben. Diese Rezension hat nicht getestet, wie streng das durchgesetzt wird, und bewertet den Filter deshalb nicht.',
          },
          {
            q: 'Wer steckt hinter Swerve und wo sitzt das Unternehmen?',
            a: 'Swerve wird von MSPW Labs, Inc. herausgegeben. Datenschutzhinweis und Nutzungsbedingungen nennen eine Adresse in Palo Alto, Kalifornien, und die Über-uns-Seite der Website nennt Y Combinator. Das sind eigene Angaben des Unternehmens; Finanzierung und Eigentumsverhältnisse hat diese Rezension nicht geprüft.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Swerve passt auf dem Papier zu erwachsenen iPhone-Nutzern, die einen großen Charakterkatalog und feine Kontrolle über interaktive Geschichten wollen und mit einem Cloud-Dienst leben können.',
          'Die Vorbehalte betreffen Transparenz und Datenschutz: Es wurde kein öffentliches Repository gefunden, die App nennt keinen KI-Anbieter, und ihr Datenschutzhinweis beschreibt eine Weitergabe an Werbenetzwerke.',
          "Wenn Sie Charaktere auf eigener Hardware wollen, probieren Sie [RisuAI](/de/power-local-llm/risuai-review) und [Agnai](/de/power-local-llm/agnai-review) (beide Open Source); [Backyard AI](/de/power-local-llm/backyard-ai-review-local-roleplay) wurde eingestellt.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Swerve im App Store](https://apps.apple.com/de/app/swerve-ai-chat-stories/id6754301136) — Version, Preis, Anforderungen, Altersfreigabe, Funktionen und Entwickler.',
          '[Swerve-Website](https://www.getswerve.com/) — Selbstbeschreibung des Entwicklers und Plattformverfügbarkeit.',
          '[Datenschutzhinweis von Swerve](https://www.getswerve.com/privacy) — Datenerhebung, Weitergabe an Werbenetzwerke und Speicherdauer.',
          '[Nutzungsbedingungen von Swerve](https://www.getswerve.com/terms) — Altersgrenze, Inhaltsrichtlinie und Abo-Bedingungen.',
          '[Swerve Safety Center](https://www.getswerve.com/safety) — Erkennung von Selbstverletzungsinhalten und Krisenhilfen.',
          '[Swerve-Support](https://www.getswerve.com/support) — Aussage zur offiziellen Website, Status von Android und Web, Hilfe bei fehlenden Chats.',
          '[Über Swerve](https://www.getswerve.com/about) — Unternehmen, Standort und Unterstützer.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          "[Backyard AI Rezension (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay) — Dienst eingestellt; die Rezension erklärt, was passiert ist.",
          '[RisuAI Rezension](/de/power-local-llm/risuai-review) — ein quelloffenes Rollenspiel-Frontend für Web, Desktop und Mobil.',
          '[Agnai Rezension](/de/power-local-llm/agnai-review) — ein quelloffenes Browser-Rollenspiel-Frontend mit Charakterkarten.',
          '[Das Local AI App Directory](/de/directory) — ein breiteres Verzeichnis lokaler und Cloud-KI-Apps für verschiedene Plattformen.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-fr.webp',
    title: "Test de Swerve : chat d’histoires et de personnages IA sur iPhone et Android",
    seoTitle: "Avant d’installer Swerve AI : vie privée et âge requis",
    intro:
      'Swerve: AI Chat & Stories est une application iPhone et Android de MSPW Labs, Inc. pour discuter avec des personnages IA et jouer des histoires à embranchements. Ce test présente ce que documentent sa fiche App Store, son site, son avis de confidentialité et ses conditions, ce qu’ils laissent de côté, et comment l’application se compare aux applications de jeu de rôle qui tournent sur votre propre matériel.',
    metaDescription:
      "Swerve AI dit avoir partagé des identifiants avec des régies publicitaires et ne nomme aucun fournisseur d’IA. Âge, prix, Android et alternatives.",
    twitterDescription:
      "Swerve AI dit avoir partagé des identifiants avec des régies publicitaires et ne nomme aucun fournisseur d’IA. Âge, prix, Android et alternatives.",
    audience:
      'Propriétaires d’iPhone qui comparent une application de jeu de rôle et d’histoires IA — fonctions, prix, confidentialité, classement par âge, limites et alternatives locales.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Test de Swerve AI',
    targetKeywords: [
      'swerve ia',
      'swerve ai android',
      'swerve app',
      'swerve ai avis',
      'swerve ai chat and stories',
      'swerve app iphone',
      'mspw labs swerve',
      'application chat personnages ia iphone',
      'application jeu de rôle ia ios',
      'swerve confidentialité',
      'alternatives locales jeu de rôle',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories est une appli iPhone et Android de chat avec personnages IA et d’histoires à embranchements, gratuite à télécharger avec achats intégrés, sans dépôt public trouvé, en service en ligne et non en IA locale.** Version 1.36.0 (24 décembre 2026), sources publiques, sans essais pratiques.',
    quickAnswerTop: {
      fr: {
        question: 'Swerve vaut-il l’installation pour le chat avec personnages IA et les histoires sur iPhone ?',
        answer:
          'Peut-être, si vous voulez une grande bibliothèque de personnages prêts à l’emploi et des commandes d’histoire dans une application mobile, et si vous acceptez un service en ligne. Si vous préférez des personnages sur votre propre matériel, ou un avis de confidentialité sans partage avec des réseaux publicitaires, consultez les alternatives locales ci-dessous.',
        bullets: [
          'Selon la fiche App Store, plus de 500 000 personnages créés par la communauté, plus les vôtres, publics ou privés.',
          'Commandes d’histoire : scènes multi-personnages, personas, mémoire épinglée, balayage, modification et embranchement depuis n’importe quel message.',
          'Téléchargement gratuit ; une offre Pro et des packs de gems sont des achats intégrés.',
          'L’avis de confidentialité indique que des identifiants et de l’activité Internet ont été vendus ou partagés avec des réseaux publicitaires au cours des 12 derniers mois.',
          "Une application Android est sur Google Play ; la version web n’existe que sur liste d’attente.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' }, { label: "Avant d’installer Swerve", anchor: 'before-you-install' },
      { label: 'Obtenir Swerve', anchor: 'get-it' },
      { label: 'Swerve en un coup d’œil', anchor: 'at-a-glance' },
      { label: 'Ce qu’est Swerve', anchor: 'what-is-swerve' },
      { label: 'Fonctions', anchor: 'features' },
      { label: 'Prix, confidentialité et données', anchor: 'privacy' },
      { label: 'Classement par âge et contenu', anchor: 'age-content' },
      { label: 'Avantages et limites', anchor: 'tradeoffs' },
      { label: 'Swerve face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Pour qui Swerve est adapté', anchor: 'who-should-use' },
      { label: 'Pour qui Swerve n’est pas adapté', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Swerve, de MSPW Labs, Inc., est une application freemium pour iPhone et Android pour discuter avec des personnages IA et jouer des histoires à embranchements.',
          },
          {
            type: 'plain-terms',
            text: 'Voyez-y un moteur d’histoires mobile doté d’un grand catalogue de personnages : vous tapez ce que fait votre personnage, et la distribution IA répond.',
          },
        ],
        items: [
          'Version examinée : 1.36.0, telle qu’affichée sur la [fiche App Store](https://apps.apple.com/fr/app/swerve-ai-chat-stories/id6754301136).',
          'Où elle tourne : la fiche, le site et l’avis ne citent ni modèle d’IA ni hébergeur, et aucun mode sur l’appareil n’est documenté.',
          'Âge : classée 18+ sur l’App Store, avec des contenus sexuels ou de nudité fréquents indiqués dans les détails de classement.',
          'Langue : la fiche est uniquement en anglais.',
          'Ouverture : pas de code public connu ; aucun dépôt public n’a été trouvé.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Avant d’installer Swerve","content":"**Swerve est un service en ligne pour adultes, et son propre avis de confidentialité signale un partage de données avec des réseaux publicitaires.**","items":["Ce que l’accroche ne dit pas : l’[avis de confidentialité](https://www.getswerve.com/privacy) indique que des identifiants et l’activité internet ont été vendus ou partagés avec des réseaux publicitaires au cours des 12 derniers mois. Aucun fournisseur d’IA n’est nommé.","Âge : les conditions exigent au moins 18 ans et l’App Store classe l’appli 18+, mais la [fiche Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) affichait une classification « Teen » et des publicités lors de la consultation.","Prudence : selon la [page d’assistance](https://www.getswerve.com/support), Google Play est la seule source Android ; le développeur met en garde contre les copies. Les [règles de contenu](https://www.getswerve.com/content-guidelines) interdisent le contenu explicite.","Alternatives sur votre propre installation : [RisuAI](/fr/power-local-llm/risuai-review) et [Agnai](/fr/power-local-llm/agnai-review), tous deux open source.","Ce que cette page ajoute : le prix de chaque type d’achat, l’avis sur les données en clair et une comparaison de fonctions, vérifiés dans des sources publiques."],"note":"Consulté le 24 décembre 2026 sur les boutiques américaines ; PromptQuorum n’a ni installé ni testé Swerve."},
      getItSwerve: {
        id: 'get-it',
        title: 'Obtenir Swerve',
        content: [
          "**Swerve est distribuée via l’Apple App Store et Google Play.** Le téléchargement sur iPhone pèse 127,5 Mo ; les deux applications sont gratuites, avec des achats intégrés.",
        ],
        columns: ['Canal', 'Où l’obtenir'],
        rows: [
          {
            'Canal': 'Apple App Store',
            'Où l’obtenir': '[Swerve sur l’App Store](https://apps.apple.com/fr/app/swerve-ai-chat-stories/id6754301136)',
          },
          {
            'Canal': 'Site web',
            'Où l’obtenir': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'Canal': 'Confidentialité',
            'Où l’obtenir': '[Avis de confidentialité de Swerve](https://www.getswerve.com/privacy)',
          },
          {
            'Canal': 'Conditions',
            'Où l’obtenir': '[Conditions générales de Swerve](https://www.getswerve.com/terms)',
          },
        ],
        note: "L’application Android est sur [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) ; la version web reste une [liste d’attente](https://www.getswerve.com/android). Aucun dépôt public du code source n’a été trouvé.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve en un coup d’œil',
        columns: ['Critère', 'Swerve'],
        rows: [
          { 'Critère': 'Plateforme', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { 'Critère': 'Prix', 'Swerve': 'Gratuit, achats intégrés' },
          { 'Critère': 'Licence', 'Swerve': 'Aucun dépôt public trouvé' },
          { 'Critère': 'Fonctionne hors ligne', 'Swerve': 'Aucun mode local documenté' },
          { 'Critère': 'Chats de groupe', 'Swerve': 'Oui, plusieurs personnages par histoire' },
          { 'Critère': 'Lorebooks / world info', 'Swerve': 'Non mentionné dans la fiche' },
          { 'Critère': 'Classement par âge', 'Swerve': '18+' },
          { 'Critère': 'Version / dernière MAJ', 'Swerve': '1.36.0 / 24 décembre 2026' },
          { 'Critère': 'Note App Store', 'Swerve': '4.7 sur 5, des dizaines de milliers de notes (App Store US)' },
          { 'Critère': 'Langue de l’interface', 'Swerve': 'Anglais' },
        ],
        note: 'Les critères suivent la comparaison de jeu de rôle du Local AI App Directory. Ils proviennent de la fiche App Store et du site, qui ne couvrent pas toutes les fonctions.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Ce qu’est Swerve',
        content: [
          '**Swerve est une application de chat de fiction interactive : on « joue des histoires avec ses propres mots » et des personnages IA répondent.** La fiche décrit plus de 500 000 personnages créés par la communauté, dans des genres comme la romance, le drame, l’anime et la fantasy.',
          'Elle est publiée par MSPW Labs, Inc., une société américaine. Le site présente getswerve.com comme « le seul site officiel de Swerve AI » ; des applications et sites au nom proche sont donc d’autres produits. Selon les données de consultation de l’App Store d’Apple, la première version date du 16 novembre 2025 ; le site présente l’entreprise comme une société du Delaware basée à Palo Alto et soutenue par Y Combinator.',
          'Ce test s’appuie uniquement sur la fiche, le site, l’avis de confidentialité et les conditions. Il ne comprend aucun essai pratique : la qualité des réponses, la fiabilité de la mémoire, la modération et la vitesse ne sont donc pas notées ici.',
        ],
      },
      features: {
        id: 'features',
        title: 'Fonctions',
        content: [
          '**L’application associe un catalogue de personnages à un contrôle fin de chaque histoire.** Tout ce qui suit provient de la fiche App Store.',
        ],
        items: [
          '**Personnages.** Parcourez les personnages de la communauté ou créez les vôtres, à partager publiquement ou à garder privés.',
          '**Modes d’histoire.** Discutez en tête-à-tête ou réunissez plusieurs personnages dans la même histoire, et jouez n’importe quel personnage grâce aux personas.',
          '**Mémoire.** Épinglez les détails que les personnages doivent retenir.',
          '**Contrôle.** Demandez une autre réponse, modifiez des messages ou ouvrez un nouveau chemin depuis n’importe quel message. La version 1.32.0 ajoute des brouillons automatiques et un aperçu du retour en arrière indiquant combien de messages seront supprimés. La version 1.33.0 a ensuite ajouté la recherche dans vos personnages, personas et favoris depuis le profil, ainsi que des options de mise en page du chat et de police dans les réglages.',
          '**Communauté.** La fiche renvoie vers une communauté Discord.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Prix, confidentialité et données',
        content: [
          '**Swerve se télécharge gratuitement, avec des achats intégrés pour une offre Pro, des packs de gems et, sur certains stores, une offre Swerve Lite.** Sur le store français, Pro coûte 14,99 € et les packs de gems commencent à 2,99 €. La fiche ne dit pas ce que Pro ou les gems débloquent ; vérifiez donc d’abord l’écran de paiement dans l’application.',
          '**Selon l’avis de confidentialité, mis à jour pour la dernière fois le 16 décembre 2026, Swerve collecte noms, adresses e-mail et noms d’utilisateur, ainsi que l’adresse IP, les identifiants d’appareil et d’application, l’activité dans l’application et les rapports de plantage.** Les paiements passent par Apple et RevenueCat, et la connexion via Facebook ou X peut transmettre des informations de profil comme le nom, l’e-mail, la liste d’amis et la photo.',
          '**L’avis indique aussi que des identifiants et de l’activité Internet ont été vendus ou partagés avec des réseaux publicitaires au cours des 12 derniers mois, et l’étiquette App Store liste des identifiants servant à vous suivre sur les applications et sites d’autres entreprises.** Il ne cite aucun fournisseur d’IA, ne mentionne les « plateformes d’IA » que comme catégorie de destinataires, et ne précise pas si les conversations servent à entraîner des modèles. Ce sont des déclarations du développeur ; ce test n’a pas inspecté le trafic réseau.',
          '**La version de l’avis du 16 décembre 2026 cite aussi les données de géolocalisation et les informations audio, électroniques, visuelles ou similaires parmi les catégories de données personnelles que la société dit avoir communiquées à des tiers à des fins commerciales au cours des douze derniers mois.** L’avis ne précise pas si l’appli collecte la position exacte ou des enregistrements ; écrivez à [support@getswerve.com](mailto:support@getswerve.com) si cela compte pour vous. Ce test n’a pas inspecté le trafic réseau.',
          '**La page Safety Center du développeur, mise à jour le 12 décembre 2026, indique que Swerve utilise une classification par IA pour détecter en temps réel les contenus d’automutilation dans les messages, bloque la réponse du personnage à un message signalé et affiche des ressources d’aide en cas de crise.** C’est la description du développeur lui-même ; ce test n’a pas vérifié le comportement réel de l’application.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'Classement par âge et contenu',
        content: [
          '**Swerve s’adresse aux adultes : le classement App Store est 18+ et les conditions précisent que les services sont destinés aux personnes d’au moins 18 ans.** Les détails de classement indiquent des grossièretés et des contenus sexuels ou de nudité fréquents, tandis que la politique de contenu des conditions n’autorise les thèmes romantiques entre personnages adultes que s’ils ne sont pas explicites. Ce test n’a pas évalué la façon dont l’application modère les contenus.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Avantages et limites',
        columns: ['Avantage', 'Ce que cela donne en pratique', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Grande bibliothèque de personnages',
            'Ce que cela donne en pratique': 'Plus de 500 000 personnages de la communauté selon la fiche, pour commencer.',
            'Limite / réserve': 'Qualité et modération varient selon le personnage ; aucun n’a été testé ici.',
          },
          {
            'Avantage': 'Contrôle de l’histoire',
            'Ce que cela donne en pratique': 'Balayer, modifier, créer un embranchement et revenir en arrière sur tout message.',
            'Limite / réserve': 'Les brouillons et l’aperçu du retour en arrière sont nouveaux dans la 1.32.0.',
          },
          {
            'Avantage': 'Mémoire épinglée',
            'Ce que cela donne en pratique': 'Les personnages doivent retenir les détails épinglés.',
            'Limite / réserve': 'Aucune taille ni précision de mémoire n’est publiée.',
          },
          {
            'Avantage': 'Gratuit pour commencer',
            'Ce que cela donne en pratique': 'Téléchargement et essai sans frais.',
            'Limite / réserve': 'Pro et les packs de gems sont payants ; ce qu’ils débloquent n’est pas décrit.',
          },
          {
            'Avantage': 'Mises à jour fréquentes',
            'Ce que cela donne en pratique': 'L’historique montre des versions fréquentes d’avril au 24 décembre 2026.',
            'Limite / réserve': 'Les versions 1.32.0 et 1.33.0 détaillaient des changements ; les autres versions récentes indiquent seulement « Bug fixes and performance improvements ».',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve face aux alternatives',
        columns: ['Application', 'Plateformes', 'Prix et licence', 'Où elle tourne', 'Différence principale'],
        rows: [
          {
            'Application': 'Swerve',
            'Plateformes': 'iPhone, Android',
            'Prix et licence': 'Freemium, aucun dépôt public trouvé',
            'Où elle tourne': 'Service cloud du développeur',
            'Différence principale': "Personnages communautaires prêts à l’emploi ; pas de version bureau",
          },
          {
            'Application': '[Agnai](/fr/power-local-llm/agnai-review)',
            'Plateformes': 'Web',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Où elle tourne': 'Interface navigateur, backend de modèle externe',
            'Différence principale': 'Open source ; vous choisissez le backend de modèle',
          },
          {
            'Application': '[RisuAI](/fr/power-local-llm/risuai-review)',
            'Plateformes': 'Web, bureau, mobile',
            'Prix et licence': 'Gratuit, GPL 3.0',
            'Où elle tourne': 'Votre backend ou une API que vous fournissez',
            'Différence principale': 'Open source et multiplateforme ; apportez votre modèle',
          },
          {
            'Application': '[Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay)',
            'Plateformes': 'Mac, Windows',
            'Prix et licence': 'Freemium, aucun dépôt public trouvé',
            'Où elle tourne': 'Sur votre propre ordinateur',
            'Différence principale': 'Personnages exécutés en local ; bureau uniquement',
          },
        ],
        note: 'Les détails de plateforme, de prix et de fonctions des applications tierces changent fréquemment. Vérifiez les informations actuelles sur la fiche de chaque application avant de décider.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui Swerve est adapté',
        items: [
          '**Les adultes qui veulent des personnages prêts à l’emploi sur mobile.** La bibliothèque de plus de 500 000 personnages annoncée par la fiche évite de constituer une distribution de zéro.',
          '**Les joueurs d’histoires qui aiment piloter.** Embranchements, modification et mémoire épinglée donnent le contrôle de chaque scène.',
          '**Ceux qui sont à l’aise avec un service cloud.** Rien dans la fiche ne promet un usage hors ligne ou sur l’appareil.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pour qui Swerve n’est pas adapté',
        items: [
          "**Toute personne qui a besoin d’un chat hors ligne ou sur l’appareil.** [Backyard AI](/fr/power-local-llm/backyard-ai-review-local-roleplay) faisait tourner des personnages sur votre ordinateur mais a fermé ; voyez [RisuAI](/fr/power-local-llm/risuai-review) pour des options open source.",
          "**Les utilisateurs de Mac ou de Windows.** Seules des applications iPhone et Android existent ; [RisuAI](/fr/power-local-llm/risuai-review) couvre web, bureau et mobile.",
          '**Ceux qui exigent l’open source ou une confidentialité stricte.** Aucun dépôt public n’a été trouvé ; lisez d’abord l’avis sous « Prix, confidentialité et données ».',
          '**Les moins de 18 ans.** L’application est classée et destinée aux adultes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Swerve fonctionne-t-elle hors ligne ?',
            a: 'La fiche, le site et l’avis de confidentialité ne documentent aucun mode hors ligne ou sur l’appareil, et la bibliothèque de personnages communautaires laisse penser à un service en ligne.',
          },
          {
            q: 'Swerve Pro est-il un abonnement ?',
            a: "La fiche ne le dit pas. Les conditions indiquent une facturation mensuelle, une résiliation via la boutique de souscription (Apple ou Google Play) et des ventes définitives.",
          },
          {
            q: 'Puis-je supprimer mon compte Swerve et mes données ?',
            a: 'Le site renvoie vers une page de suppression de compte, et l’avis indique que les données sont désactivées ou supprimées après la clôture du compte, certaines étant conservées pour prévenir la fraude et pour des raisons légales.',
          },
          {
            q: 'Swerve AI est-elle sûre ?',
            a: 'Ce test n’a pas essayé l’application et n’évalue donc pas sa sécurité. Les pages du développeur documentent une limite d’âge de 18 ans, un Safety Center décrivant la détection automatique des contenus d’automutilation et un avis de confidentialité qui décrit un partage avec des réseaux publicitaires ; lisez l’avis avant de partager des informations personnelles.',
          },
          {
            q: 'Swerve AI lit-elle mes conversations ?',
            a: 'Ni l’avis de confidentialité ni les conditions ne disent si le personnel, les créateurs de personnages ou d’autres utilisateurs peuvent lire vos conversations. Les conditions précisent que Swerve n’a aucune obligation de surveiller les contributions des utilisateurs, et le Safety Center indique que les messages sont analysés automatiquement pour détecter l’automutilation. Pour une réponse certaine, écrivez à [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: 'Swerve AI est-elle gratuite ?',
            a: 'Le téléchargement est gratuit et l’App Store indique des achats intégrés : Pro, Swerve Lite et packs de gems. La fiche ne précise pas quelles fonctions exigent un achat, et ce test n’a pas essayé la version gratuite.',
          },
          {
            q: "Swerve AI existe-t-elle sur Android et sur le web ?",
            a: "Sur Android, oui : le développeur renvoie vers sa [fiche Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) comme seul téléchargement Android officiel et ne distribue aucun APK. Il n’existe pas encore de version web officielle, et selon lui les sites proposant Swerve dans un navigateur ne lui sont pas affiliés.",
          },
          {
            q: 'Pourquoi mes conversations Swerve ont-elles disparu ?',
            a: 'Selon la FAQ d’assistance du développeur, c’est généralement que vous avez utilisé d’autres identifiants (Apple ou Google) que ceux de l’inscription. Déconnectez-vous puis reconnectez-vous avec les identifiants d’origine, ou ouvrez « Settings → Support Chat » dans l’application.',
          },
          {
            q: 'Quelle est la dernière version de Swerve et quand a-t-elle été mise à jour ?',
            a: 'Les données de recherche iTunes de la fiche App Store indiquaient la version 1.36.0, publiée le 24 décembre 2026, avec la note de version « Bug fixes and performance improvements ». Elles ont été lues le 24 décembre 2026, et c’est la version couverte par ce test. La dernière mise à jour est récente : l’appli est donc activement maintenue.',
          },
          {
            q: 'L’avis de confidentialité de Swerve a-t-il changé récemment ?',
            a: 'Oui. L’avis de confidentialité de getswerve.com affiche désormais le 16 décembre 2026 comme date de dernière mise à jour, plus récente que la version du 19 juin 2026 sur laquelle ce test s’appuyait d’abord. Il cite toujours les régies publicitaires et les plateformes d’IA parmi les tiers qui reçoivent des données personnelles, et ne nomme toujours aucun fournisseur d’IA. La page du Centre de sécurité affiche toujours le 12 décembre 2026.',
          },
          {
            q: 'Swerve AI autorise-t-elle les contenus NSFW ou dispose-t-elle d’un filtre ?',
            a: 'L’App Store classe Swerve 18+ et cite des contenus sexuels ou de la nudité fréquents dans le détail de la classification par âge, tandis que les conditions précisent que l’appli n’autorise pas le matériel ouvertement sexuel ou pornographique et n’admet les thèmes romantiques entre personnages adultes que s’ils restent non explicites. Ce test n’a pas vérifié la rigueur de cette application des règles et ne note donc pas le filtre.',
          },
          {
            q: 'Qui édite Swerve et où la société est-elle basée ?',
            a: 'Swerve est éditée par MSPW Labs, Inc. L’avis de confidentialité et les conditions donnent une adresse à Palo Alto, en Californie, et la page « À propos » du site cite Y Combinator. Ce sont des déclarations de la société ; ce test n’a vérifié ni le financement ni l’actionnariat.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Sur le papier, Swerve convient aux adultes sur iPhone qui veulent un grand catalogue de personnages et un contrôle fin des histoires interactives, et qui acceptent un service cloud.',
          'Les réserves tiennent à la transparence et à la confidentialité : aucun dépôt public n’a été trouvé, aucun fournisseur d’IA n’est cité, et l’avis de confidentialité décrit un partage avec des réseaux publicitaires.',
          "Si vous voulez des personnages sur votre propre matériel, essayez [RisuAI](/fr/power-local-llm/risuai-review) et [Agnai](/fr/power-local-llm/agnai-review) (tous deux open source) ; [Backyard AI](/fr/power-local-llm/backyard-ai-review-local-roleplay) a fermé.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Swerve sur l’App Store](https://apps.apple.com/fr/app/swerve-ai-chat-stories/id6754301136) — version, prix, prérequis, classement par âge, fonctions et développeur.',
          '[Site web de Swerve](https://www.getswerve.com/) — description du développeur et disponibilité par plateforme.',
          '[Avis de confidentialité de Swerve](https://www.getswerve.com/privacy) — collecte de données, partage avec les réseaux publicitaires et conservation.',
          '[Conditions générales de Swerve](https://www.getswerve.com/terms) — limite d’âge, politique de contenu et conditions d’abonnement.',
          '[Safety Center de Swerve](https://www.getswerve.com/safety) — détection de l’automutilation et ressources d’aide en cas de crise.',
          '[Assistance de Swerve](https://www.getswerve.com/support) — déclaration sur le site officiel, statut d’Android et du web, aide en cas de conversations manquantes.',
          '[Page « À propos » de Swerve](https://www.getswerve.com/about) — entreprise, siège et soutien.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          "[Test de Backyard AI (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay) — service fermé ; le test explique ce qui s’est passé.",
          '[Test de RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle open source pour web, bureau et mobile.',
          '[Test d’Agnai](/fr/power-local-llm/agnai-review) — une interface de jeu de rôle open source dans le navigateur, avec cartes de personnages.',
          '[Le Local AI App Directory](/fr/directory) — un annuaire plus large d’applications d’IA locales et cloud, toutes plateformes.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-ja.webp',
    title: "Swerveレビュー：iPhone・Android向けAIストーリー＆キャラクターチャット",
    seoTitle: "Swerve AI導入前に：個人情報と年齢制限の確認",
    intro:
      'Swerve: AI Chat & Stories は、MSPW Labs, Inc.が提供する、AIキャラクターとチャットし、分岐するストーリーを遊べるiPhone・Android向けアプリです。このレビューでは、App Storeの掲載情報、公式サイト、プライバシー通知、利用規約が記載している内容と記載していない点、そして自分のハードウェアで動くロールプレイアプリとの違いを整理します。',
    metaDescription:
      "Swerve AIは識別子を広告ネットワークと共有したと通知に記載し、AI提供元は示していません。年齢制限、料金、Android版、代替ツールを紹介します。",
    twitterDescription:
      "Swerve AIは識別子を広告ネットワークと共有したと通知に記載し、AI提供元は示していません。年齢制限、料金、Android版、代替ツールを紹介します。",
    audience:
      'AIロールプレイ・ストーリーアプリを検討中のiPhoneユーザー向け。機能、料金、プライバシー、年齢区分、制約、ローカルで動く代替を扱います。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Swerveレビュー',
    targetKeywords: [
      'swerve ai レビュー',
      'swerve ai chat and stories',
      'swerve アプリ iphone',
      'mspw labs swerve',
      'aiキャラクターチャット iphone',
      'aiロールプレイ アプリ ios',
      'swerve プライバシー',
      'ローカル ロールプレイ 代替',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories は、AIキャラクターとチャットし、分岐するストーリーを遊べるiPhone・Android向けアプリで、ダウンロードは無料でアプリ内課金があり、公開リポジトリは見つかっていません。ローカルAIアプリではなく、オンラインサービスです。** App Storeの掲載情報によると、iOS 18.0以降が必要です。このレビューはバージョン1.36.0（最終更新日：2026年12月24日）が対象で、公開されている掲載情報、公式サイト、プライバシー通知、利用規約に基づいており、実機での検証は行っていません。',
    quickAnswerTop: {
      ja: {
        question: 'iPhoneでAIキャラクターチャットやストーリーを楽しむなら、Swerveは入れる価値がありますか？',
        answer:
          '用意済みキャラクターの大きなライブラリとストーリー操作をモバイルアプリで使いたく、オンラインサービスで構わないなら、検討の余地があります。自分のハードウェアで動くキャラクターや、広告ネットワークへの共有がないプライバシー通知を求めるなら、後述のローカルの代替を確認してください。',
        bullets: [
          'App Storeの掲載情報によると、コミュニティ作成のキャラクターが50万体以上。自作も公開・非公開で作れます。',
          'ストーリー操作：複数キャラクターの場面、ペルソナ、固定メモリ、スワイプ、編集、任意のメッセージからの分岐。',
          'ダウンロードは無料。Proプランとジェムパックはアプリ内課金です。',
          'プライバシー通知には、識別子とインターネット活動を過去12か月に広告ネットワークへ販売または共有したと記載されています。',
          "Android版はGoogle Playで配信中です。Web版はウェイトリストのみです。",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' }, { label: "Swerveをインストールする前に", anchor: 'before-you-install' },
      { label: 'Swerveの入手方法', anchor: 'get-it' },
      { label: 'Swerveの概要', anchor: 'at-a-glance' },
      { label: 'Swerveとは', anchor: 'what-is-swerve' },
      { label: '機能', anchor: 'features' },
      { label: '料金・プライバシー・データ', anchor: 'privacy' },
      { label: '年齢区分とコンテンツ', anchor: 'age-content' },
      { label: 'メリットと制約', anchor: 'tradeoffs' },
      { label: 'Swerveと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'Swerveが向いている人', anchor: 'who-should-use' },
      { label: 'Swerveが向いていない人', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MSPW Labs, Inc.のSwerveは、AIキャラクターとチャットし、分岐するストーリーを遊べるフリーミアムのiPhone・Android向けアプリです。',
          },
          {
            type: 'plain-terms',
            text: '大きなキャラクターカタログを備えたモバイル向けストーリーエンジンと考えてください。キャラクターの行動を入力すると、AIの登場人物が応答します。',
          },
        ],
        items: [
          'レビュー対象バージョン：1.36.0（[App Storeの掲載情報](https://apps.apple.com/jp/app/swerve-ai-chat-stories/id6754301136)に表示）。',
          '動作場所：掲載情報、公式サイト、通知のいずれもAIモデルやホストを明示しておらず、オンデバイスモードの記載もありません。',
          '年齢：App Storeでは18+。年齢区分の詳細には、性的な内容やヌードが頻繁に含まれると記載されています。',
          '言語：掲載情報は英語のみです。',
          'オープン性：公開コードは確認できていません。公開リポジトリは見つかりませんでした。',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Swerveをインストールする前に","content":"**Swerveは成人向けのオンラインサービスで、自社のプライバシー通知に広告ネットワークとのデータ共有が記載されています。**","items":["見出しに出ない点：[プライバシー通知](https://www.getswerve.com/privacy)には、過去12か月に識別子とインターネット上の活動を広告ネットワークへ販売または共有したとあります。AI提供元は示されていません。","年齢：規約は18歳以上を条件とし、App Storeの区分は18+ですが、[Google Playのページ](https://play.google.com/store/apps/details?id=com.mspwl.swerve)は確認時に「Teen」区分と広告ありの表示でした。","注意：[サポートページ](https://www.getswerve.com/support)によるとAndroid版の入手先はGoogle Playだけで、開発元は偽アプリや偽サイトに注意を促しています。[コンテンツ規定](https://www.getswerve.com/content-guidelines)は露骨な内容を認めていません。","自分の環境で動かす代替：オープンソースの[RisuAI](/ja/power-local-llm/risuai-review)と[Agnai](/ja/power-local-llm/agnai-review)です。","このページで追加している内容：課金の種類ごとの価格、データ通知の平易な説明、機能比較を公開情報で確認しています。"],"note":"2026年12月24日に米国ストアで確認。PromptQuorumはSwerveをインストールもテストもしていません。"},
      getItSwerve: {
        id: 'get-it',
        title: 'Swerveの入手方法',
        content: [
          "**SwerveはApple App StoreとGoogle Playで配布されています。** iPhone版のダウンロードサイズは127.5 MBで、どちらも無料（アプリ内課金あり）です。",
        ],
        columns: ['入手経路', '入手先'],
        rows: [
          {
            '入手経路': 'Apple App Store',
            '入手先': '[App StoreのSwerve](https://apps.apple.com/jp/app/swerve-ai-chat-stories/id6754301136)',
          },
          {
            '入手経路': '公式サイト',
            '入手先': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            '入手経路': 'プライバシー',
            '入手先': '[Swerveのプライバシー通知](https://www.getswerve.com/privacy)',
          },
          {
            '入手経路': '利用規約',
            '入手先': '[Swerveの利用規約](https://www.getswerve.com/terms)',
          },
        ],
        note: "Android版は[Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve)にあり、Web版は引き続き[ウェイトリスト](https://www.getswerve.com/android)です。公開されているソースリポジトリは見つかりませんでした。",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerveの概要',
        columns: ['項目', 'Swerve'],
        rows: [
          { '項目': 'プラットフォーム', 'Swerve': 'iPhone（iOS 18.0以降）、Android' },
          { '項目': '価格', 'Swerve': '無料（アプリ内課金あり）' },
          { '項目': 'ライセンス', 'Swerve': '公開リポジトリは見つかっていません' },
          { '項目': 'オフライン動作', 'Swerve': 'オンデバイスモードの記載なし' },
          { '項目': 'グループチャット', 'Swerve': '可（1つのストーリーに複数キャラ）' },
          { '項目': 'ロアブック／ワールド情報', 'Swerve': '掲載情報に記載なし' },
          { '項目': '年齢区分', 'Swerve': '18+' },
          { '項目': 'バージョン／最終更新', 'Swerve': '1.36.0／2026年12月24日' },
          { '項目': 'App Storeの評価', 'Swerve': '5段階中4.7、数万件の評価（米国App Store）' },
          { '項目': 'UI言語', 'Swerve': '英語' },
        ],
        note: '項目はLocal AI App Directoryのロールプレイ比較に準じています。内容はApp Storeの掲載情報と公式サイトに基づいており、すべての機能を網羅しているわけではありません。',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Swerveとは',
        content: [
          '**Swerveはインタラクティブフィクションのチャットアプリで、「自分の言葉でストーリーを遊ぶ」と、AIキャラクターが応答します。** 掲載情報には、ロマンス、ドラマ、アニメ、ファンタジーなどのジャンルにわたる、コミュニティ作成の50万体以上のキャラクターがあると説明されています。',
          '提供元は米国企業のMSPW Labs, Inc.です。公式サイトはgetswerve.comを「Swerve AIの唯一の公式サイト」としているため、名前の似たアプリやサイトは別の製品として扱ってください。AppleのApp Store照会データでは初回リリースは2025年11月16日とされており、公式サイトはこの会社をカリフォルニア州パロアルトに本社を置くデラウェア州法人で、Y Combinatorの支援を受けていると説明しています。',
          'このレビューは掲載情報、公式サイト、プライバシー通知、利用規約のみに基づいています。実機での検証は含まないため、回答の質、メモリの信頼性、コンテンツ管理、速度は評価していません。',
        ],
      },
      features: {
        id: 'features',
        title: '機能',
        content: [
          '**このアプリは、キャラクターカタログと、各ストーリーを細かく制御する機能を組み合わせています。** 以下はすべてApp Storeの掲載情報に基づきます。',
        ],
        items: [
          '**キャラクター。** コミュニティのキャラクターを探すか、自作して公開または非公開にできます。',
          '**ストーリーモード。** 1対1でチャットするか、複数のキャラクターを同じストーリーに招き、ペルソナで好きなキャラクターとして遊べます。',
          '**メモリ。** キャラクターに覚えてほしい情報を固定できます。',
          '**操作。** 別の返信を求める、メッセージを編集する、任意のメッセージから新しい分岐を始めることができます。バージョン1.32.0では、自動下書きと、削除されるメッセージ数を示す巻き戻しプレビューが加わりました。その後のバージョン1.33.0では、プロフィールから自分のキャラクター・ペルソナ・ブックマークを検索できるようになり、設定にチャットのレイアウトとフォントのオプションが加わりました。',
          '**コミュニティ。** 掲載情報にDiscordコミュニティへのリンクがあります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '料金・プライバシー・データ',
        content: [
          '**Swerveは無料でダウンロードでき、Proプラン、ジェムパック、一部のストアではSwerve Liteプランがアプリ内課金で用意されています。** 日本のストアではProが¥2,000、ジェムパックは¥400からです。掲載情報にはProやジェムで何が使えるようになるか記載がないため、まずアプリ内の購入画面を確認してください。',
          '**プライバシー通知（最終更新日：2026年12月16日）によると、Swerveは氏名、メールアドレス、ユーザー名のほか、IPアドレス、デバイスID・アプリID、アプリの利用状況、クラッシュレポートを収集します。** 決済はAppleとRevenueCat経由で処理され、FacebookやXでログインすると、氏名、メール、友達リスト、写真などのプロフィール情報が共有される場合があります。',
          '**通知には、識別子とインターネット活動を過去12か月に広告ネットワークへ販売または共有したとも記載されており、App Storeのラベルには、他社のアプリやWebサイトをまたいでユーザーを追跡するために使われる識別子が挙げられています。** AIプロバイダーは明記されず、「AIプラットフォーム」は受領者のカテゴリとして挙げられているだけで、チャットがモデルの学習に使われるかどうかも書かれていません。これらは開発元自身の記述であり、このレビューではネットワーク通信の検査は行っていません。',
          '**2026年12月16日付のプライバシー通知は、過去12か月間に事業目的で第三者に開示したと同社が述べる個人情報のカテゴリーに、位置情報と、音声・電子・視覚などに関する情報も挙げています。** 通知には、アプリが正確な位置情報や録音を収集するかどうかは書かれていません。気になる場合は[support@getswerve.com](mailto:support@getswerve.com)に問い合わせてください。このレビューではネットワーク通信は調べていません。',
          '**開発元のSafety Centerページ（最終更新2026年12月12日）によると、SwerveはAIによる分類でメッセージ内の自傷に関する内容をリアルタイムに検出し、該当メッセージへのキャラクターの返信を止めて、危機時の相談先を表示します。** これは開発元自身の説明であり、このレビューではアプリの実際の挙動を試していません。',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: '年齢区分とコンテンツ',
        content: [
          '**Swerveは成人向けです。App Storeの区分は18+で、利用規約にもサービスは18歳以上の利用者を対象とすると記載されています。** 年齢区分の詳細には、下品な言葉や性的な内容・ヌードが頻繁に含まれるとある一方、規約のコンテンツポリシーは、成人キャラクター同士の恋愛的なテーマを露骨でない場合に限り認めています。このレビューでは、アプリがコンテンツをどう管理しているかは検証していません。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'メリットと制約',
        columns: ['メリット', '実際の使い勝手', '制約・注意点'],
        rows: [
          {
            'メリット': '大規模なキャラクターライブラリ',
            '実際の使い勝手': '掲載情報によると50万体以上のコミュニティキャラクターから始められます。',
            '制約・注意点': '品質とコンテンツ管理はキャラクターごとに異なり、ここでは検証していません。',
          },
          {
            'メリット': 'ストーリー操作',
            '実際の使い勝手': '任意のメッセージをスワイプ、編集、分岐、巻き戻しできます。',
            '制約・注意点': '下書きと巻き戻しプレビューは1.32.0で追加されたばかりです。',
          },
          {
            'メリット': '固定メモリ',
            '実際の使い勝手': '固定した情報をキャラクターが覚えるようになっています。',
            '制約・注意点': 'メモリの容量や精度に関する数値は公開されていません。',
          },
          {
            'メリット': '無料で始められる',
            '実際の使い勝手': '費用をかけずにダウンロードして試せます。',
            '制約・注意点': 'Proとジェムパックは有料で、何が使えるようになるかの説明はありません。',
          },
          {
            'メリット': '頻繁なアップデート',
            '実際の使い勝手': 'バージョン履歴には4月から2026年12月24日まで頻繁なリリースがあります。',
            '制約・注意点': '具体的な変更点が書かれていたのはバージョン1.32.0と1.33.0で、ほかの最近のリリースは「Bug fixes and performance improvements」とのみ記載されています。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerveと代替アプリの比較',
        columns: ['アプリ', '対応プラットフォーム', '価格とライセンス', '動作場所', '主な違い'],
        rows: [
          {
            'アプリ': 'Swerve',
            '対応プラットフォーム': 'iPhone, Android',
            '価格とライセンス': 'フリーミアム、公開リポジトリは見つかっていません',
            '動作場所': '開発元のクラウドサービス',
            '主な違い': "用意済みのコミュニティキャラクター。デスクトップ版はなし",
          },
          {
            'アプリ': '[Agnai](/ja/power-local-llm/agnai-review)',
            '対応プラットフォーム': 'Web',
            '価格とライセンス': '無料、AGPL-3.0',
            '動作場所': 'ブラウザUI、外部のモデルバックエンド',
            '主な違い': 'オープンソース。モデルのバックエンドを自分で選べます',
          },
          {
            'アプリ': '[RisuAI](/ja/power-local-llm/risuai-review)',
            '対応プラットフォーム': 'Web、デスクトップ、モバイル',
            '価格とライセンス': '無料、GPL 3.0',
            '動作場所': '自分のバックエンドまたは用意したAPI',
            '主な違い': 'オープンソースでマルチプラットフォーム。モデルは自分で用意します',
          },
          {
            'アプリ': '[Backyard AI (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay)',
            '対応プラットフォーム': 'Mac、Windows',
            '価格とライセンス': 'フリーミアム、公開リポジトリは見つかっていません',
            '動作場所': '自分のコンピューター上',
            '主な違い': 'キャラクターがローカルで動作。デスクトップのみ',
          },
        ],
        note: 'サードパーティ製アプリのプラットフォーム、価格、機能の詳細は頻繁に変わります。決める前に、各アプリの掲載情報で最新の内容を確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Swerveが向いている人',
        items: [
          '**用意済みのキャラクターをスマホで使いたい成人。** 掲載情報で50万体以上とされるライブラリがあるので、一からキャラクターを揃える手間が省けます。',
          '**ストーリーを自分で操作したいプレイヤー。** 分岐、編集、固定メモリで各場面をコントロールできます。',
          '**クラウドサービスで問題ない人。** 掲載情報にはオフラインやオンデバイスでの利用の記載はありません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Swerveが向いていない人',
        items: [
          "**オフラインやオンデバイスのチャットが必要な人。** [Backyard AI](/ja/power-local-llm/backyard-ai-review-local-roleplay)はキャラクターを自分のPCで動かせましたが、サービスを終了しました。オープンソースの選択肢は[RisuAI](/ja/power-local-llm/risuai-review)を参照してください。",
          "**Mac、Windowsのユーザー。** iPhone版とAndroid版しかありません。[RisuAI](/ja/power-local-llm/risuai-review)はWeb、デスクトップ、モバイルに対応しています。",
          '**オープンソースや厳格なプライバシーが必要な人。** 公開リポジトリは見つかっていません。まず「料金・プライバシー・データ」の通知の内容を確認してください。',
          '**18歳未満の人。** このアプリは成人向けの区分・想定です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Swerveはオフラインで使えますか？',
            a: '掲載情報、公式サイト、プライバシー通知のいずれにも、オフラインやオンデバイスのモードの記載はなく、コミュニティのキャラクターライブラリからもオンラインサービスであることがうかがえます。',
          },
          {
            q: 'Swerve Proはサブスクリプションですか？',
            a: "掲載情報には記載がありません。規約によると月単位の請求で、解約は登録したストア（AppleまたはGoogle Play）で行い、すべての販売は最終です。",
          },
          {
            q: 'Swerveのアカウントとデータは削除できますか？',
            a: '公式サイトにアカウント削除ページへのリンクがあり、通知にはアカウント終了後にデータが無効化または削除されると記載されています。ただし、不正防止や法的な理由で一部は保持されます。',
          },
          {
            q: 'Swerve AIは安全ですか？',
            a: 'このレビューではアプリを実際に試していないため、安全性は評価していません。開発元の公式ページには、18歳以上という年齢制限、自傷に関する内容を自動検出するSafety Center、広告ネットワークへの共有を記したプライバシー通知が記載されています。個人情報を入力する前に通知をお読みください。',
          },
          {
            q: 'Swerve AIはチャットを読み取りますか？',
            a: 'プライバシー通知にも利用規約にも、スタッフ、キャラクター作成者、他のユーザーがチャットを読めるかどうかは書かれていません。利用規約には、Swerveにはユーザー投稿を監視する義務がないとあり、Safety Centerにはメッセージを自傷に関する内容について自動的に検査すると記されています。確実な回答は[support@getswerve.com](mailto:support@getswerve.com)にお問い合わせください。',
          },
          {
            q: 'Swerve AIは無料ですか？',
            a: 'ダウンロードは無料で、App Storeにはアプリ内課金（Pro、Swerve Lite、ジェムパック）が表示されています。掲載情報には、どの機能に購入が必要かは書かれておらず、このレビューでは無料プランを試していません。',
          },
          {
            q: "Swerve AIはAndroidとウェブで使えますか？",
            a: "Androidは対応しています。開発元は[Google Playのページ](https://play.google.com/store/apps/details?id=com.mspwl.swerve)を唯一の公式Androidダウンロード先とし、APKファイルは配布していません。公式のウェブ版はまだなく、ブラウザーでSwerveのチャットを提供するサイトは無関係だと開発元は述べています。",
          },
          {
            q: 'Swerveのチャットが消えたのはなぜですか？',
            a: '開発元のサポートFAQによると、多くの場合、登録時と異なる認証情報（AppleまたはGoogle）でサインインしていることが原因です。一度サインアウトし、元の認証情報でサインインし直すか、アプリの「Settings → Support Chat」を開いてください。',
          },
          {
            q: 'Swerveの最新バージョンはいつ更新されましたか？',
            a: 'App Store掲載情報のiTunes検索データでは、バージョン1.36.0が2026年12月24日にリリースされており、リリースノートは「Bug fixes and performance improvements」でした。2026年12月24日に確認したもので、このレビューが対象とするバージョンです。最新の更新は直近のものなので、アプリは活発に保守されています。',
          },
          {
            q: 'Swerveのプライバシー通知は最近変わりましたか？',
            a: 'はい。getswerve.comのプライバシー通知の最終更新日は2026年12月16日となっており、このレビューが最初に対象とした2026年6月19日版より新しくなっています。個人情報を受け取る第三者として広告ネットワークとAIプラットフォームが引き続き挙げられており、AIプロバイダー名は引き続き示されていません。セーフティセンターのページは引き続き2026年12月12日付です。',
          },
          {
            q: 'Swerve AIはNSFWコンテンツを許可していますか？フィルターはありますか？',
            a: 'App Storeでは18+の年齢区分で、年齢区分の詳細に頻繁な性的コンテンツまたはヌードが挙げられています。一方、利用規約では露骨に性的なコンテンツやポルノは認められず、成人キャラクター同士の恋愛的な内容も露骨でない場合に限って認められるとされています。このレビューでは実際の運用の厳しさは検証していないため、フィルターの評価は行っていません。',
          },
          {
            q: 'Swerveを提供しているのは誰で、会社はどこにありますか？',
            a: 'SwerveはMSPW Labs, Inc.が提供しています。プライバシー通知と利用規約にはカリフォルニア州パロアルトの住所が記載され、公式サイトの会社紹介ページにはY Combinatorの名前があります。これらは会社自身の記載であり、このレビューでは資金調達や所有関係は確認していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Swerveは、大規模なキャラクターカタログとインタラクティブなストーリーの細かな操作を求め、クラウドサービスで構わない成人のiPhoneユーザーに、紙の上では適しています。',
          '注意点は透明性とプライバシーです。公開リポジトリは見つかっておらず、AIプロバイダーは明記されておらず、プライバシー通知には広告ネットワークへの共有が記載されています。',
          "自分のハードウェアでキャラクターを動かしたいなら[RisuAI](/ja/power-local-llm/risuai-review)と[Agnai](/ja/power-local-llm/agnai-review)（どちらもオープンソース）を試してください。[Backyard AI](/ja/power-local-llm/backyard-ai-review-local-roleplay)はサービスを終了しました。",
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[App StoreのSwerve](https://apps.apple.com/jp/app/swerve-ai-chat-stories/id6754301136) — バージョン、価格、動作要件、年齢区分、機能、開発元。',
          '[Swerve公式サイト](https://www.getswerve.com/) — 開発元自身の説明とプラットフォームの提供状況。',
          '[Swerveのプライバシー通知](https://www.getswerve.com/privacy) — データ収集、広告ネットワークへの共有、保持。',
          '[Swerveの利用規約](https://www.getswerve.com/terms) — 年齢制限、コンテンツポリシー、サブスクリプション条件。',
          '[SwerveのSafety Center](https://www.getswerve.com/safety) — 自傷に関する内容の検出と危機時の相談先。',
          '[Swerveのサポート](https://www.getswerve.com/support) — 公式サイトに関する記述、Androidとウェブの状況、チャットが見つからない場合の案内。',
          '[Swerveの会社情報](https://www.getswerve.com/about) — 会社、所在地、支援元。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          "[Backyard AIレビュー (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay) — サービスは終了しました。レビューで経緯を説明しています.",
          '[RisuAIレビュー](/ja/power-local-llm/risuai-review) — Web、デスクトップ、モバイル対応のオープンソースのロールプレイフロントエンド。',
          '[Agnaiレビュー](/ja/power-local-llm/agnai-review) — キャラクターカード対応のオープンソースのブラウザ型ロールプレイフロントエンド。',
          '[Local AI App Directory](/ja/directory) — 各プラットフォームのローカルAIアプリとクラウドAIアプリを集めた、より広範なディレクトリ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-zh.webp',
    title: "Swerve评测：面向iPhone和Android的AI故事与角色聊天应用",
    seoTitle: "安装 Swerve AI 之前：隐私与年龄限制须知",
    intro:
      'Swerve: AI Chat & Stories 是MSPW Labs, Inc.推出的iPhone和Android应用，可与AI角色聊天并游玩分支故事。本评测梳理其App Store页面、官网、隐私声明和条款中记载的内容、未说明的部分，以及它与可在自有硬件上运行的角色扮演应用相比如何。',
    metaDescription:
      "Swerve AI 的隐私声明称曾向广告网络共享标识符，且未说明 AI 提供方。本页说明年龄分级、价格、官方 Android 应用以及本地替代方案。",
    twitterDescription:
      "Swerve AI 的隐私声明称曾向广告网络共享标识符，且未说明 AI 提供方。本页说明年龄分级、价格、官方 Android 应用以及本地替代方案。",
    audience:
      '正在考虑AI角色扮演与故事应用的iPhone用户——涵盖功能、价格、隐私、年龄分级、局限性以及可本地运行的替代品。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Swerve评测',
    targetKeywords: [
      'swerve ai 评测',
      'swerve ai chat and stories',
      'swerve 应用 iphone',
      'mspw labs swerve',
      'ai角色聊天应用 iphone',
      'ai角色扮演应用 ios',
      'swerve 隐私',
      '本地角色扮演替代品',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories 是一款用于与AI角色聊天并游玩分支故事的iPhone和Android应用，可免费下载并含应用内购买，未找到公开代码仓库；它是在线服务，而非本地AI应用。** 根据App Store页面，它需要iOS 18.0或更高版本。本评测针对1.36.0版本（最后更新于2026年12月24日），依据公开的页面、官网、隐私声明和条款，并非实际上手测试。',
    quickAnswerTop: {
      zh: {
        question: '想在iPhone上玩AI角色聊天和故事，Swerve值得安装吗？',
        answer:
          '如果你想在手机应用里使用大量现成角色和故事控制功能，并且接受在线服务，可以考虑。如果你更看重角色在自有硬件上运行，或希望隐私声明中没有向广告网络共享数据，请看下文的本地替代品。',
        bullets: [
          'App Store页面称有超过50万个社区创建的角色，也可自建角色并选择公开或私有。',
          '故事控制：多角色场景、人设、固定记忆、滑动换回复、编辑，并可从任意消息开启新分支。',
          '免费下载；Pro档位和宝石包为应用内购买。',
          '隐私声明称，过去12个月内标识符和互联网活动数据曾被出售或共享给广告网络。',
          "Android版已上架Google Play；网页版仅开放候补名单。",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' }, { label: "安装 Swerve 之前", anchor: 'before-you-install' },
      { label: '获取Swerve', anchor: 'get-it' },
      { label: 'Swerve概览', anchor: 'at-a-glance' },
      { label: 'Swerve是什么', anchor: 'what-is-swerve' },
      { label: '功能', anchor: 'features' },
      { label: '价格、隐私与数据', anchor: 'privacy' },
      { label: '年龄分级与内容', anchor: 'age-content' },
      { label: '优势与局限', anchor: 'tradeoffs' },
      { label: 'Swerve与替代品对比', anchor: 'vs-alternatives' },
      { label: '适合使用Swerve的人', anchor: 'who-should-use' },
      { label: '不适合使用Swerve的人', anchor: 'who-should-not-use' },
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
            text: 'MSPW Labs, Inc.的Swerve是一款免费增值的iPhone和Android应用，可与AI角色聊天并游玩分支故事。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作拥有庞大角色库的手机故事引擎：你输入角色的行动，AI演员阵容负责回应。',
          },
        ],
        items: [
          '评测版本：1.36.0，见[App Store页面](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)。',
          '运行位置：页面、官网和声明均未说明所用AI模型或托管方，也没有记载设备端模式。',
          '年龄：App Store分级为18+，年龄分级详情列出频繁出现的性内容或裸露。',
          '语言：页面仅提供英文。',
          '开放性：未找到公开代码仓库。',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"安装 Swerve 之前","content":"**Swerve 是面向成年人的在线服务，其自身的隐私声明提到与广告网络共享数据。**","items":["标题没说的部分：[隐私声明](https://www.getswerve.com/privacy) 称，过去 12 个月内标识符和网络活动曾出售或共享给广告网络；声明未说明 AI 提供方。","年龄：条款要求年满 18 岁，App Store 分级为 18+，但读取时 [Google Play 页面](https://play.google.com/store/apps/details?id=com.mspwl.swerve) 显示的是 “Teen” 分级并含广告。","注意：[支持页面](https://www.getswerve.com/support) 称 Google Play 是唯一的 Android 下载来源，开发者提醒提防仿冒应用和网站。[内容准则](https://www.getswerve.com/content-guidelines) 不允许露骨内容。","可在自己环境运行的替代方案：开源的 [RisuAI](/zh/power-local-llm/risuai-review) 和 [Agnai](/zh/power-local-llm/agnai-review)。","本页补充的内容：各类内购的价格、用平实语言解读数据声明，以及功能对比，均依据公开来源核实。"],"note":"2026 年 12 月 24 日读取美国区商店页面；PromptQuorum 未安装或测试 Swerve。"},
      getItSwerve: {
        id: 'get-it',
        title: '获取Swerve',
        content: [
          "**Swerve通过Apple App Store和Google Play分发。** iPhone版下载大小为127.5 MB；两个版本均免费下载，含应用内购买。",
        ],
        columns: ['渠道', '获取方式'],
        rows: [
          {
            '渠道': 'Apple App Store',
            '获取方式': '[App Store上的Swerve](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)',
          },
          {
            '渠道': '官网',
            '获取方式': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            '渠道': '隐私',
            '获取方式': '[Swerve隐私声明](https://www.getswerve.com/privacy)',
          },
          {
            '渠道': '条款',
            '获取方式': '[Swerve条款与条件](https://www.getswerve.com/terms)',
          },
        ],
        note: "Android版已上架[Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve)；网页版仍是[候补名单](https://www.getswerve.com/android)。未找到公开的源代码仓库。",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve概览',
        columns: ['属性', 'Swerve'],
        rows: [
          { '属性': '平台', 'Swerve': 'iPhone（iOS 18.0+）、Android' },
          { '属性': '价格', 'Swerve': '免费，含应用内购买' },
          { '属性': '许可证', 'Swerve': '未找到公开代码仓库' },
          { '属性': '可离线运行', 'Swerve': '未记载设备端模式' },
          { '属性': '群聊', 'Swerve': '支持，一个故事可有多个角色' },
          { '属性': '设定集 / 世界信息', 'Swerve': '页面未说明' },
          { '属性': '年龄分级', 'Swerve': '18+' },
          { '属性': '版本 / 最近更新', 'Swerve': '1.36.0 / 2026年12月24日' },
          { '属性': 'App Store评分', 'Swerve': '4.7 / 5，数万个评分（美国App Store）' },
          { '属性': '界面语言', 'Swerve': '英语' },
        ],
        note: '这些属性沿用Local AI App Directory的角色扮演对比项，来自App Store页面和官网，并未覆盖所有功能。',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Swerve是什么',
        content: [
          '**Swerve是一款互动小说式聊天应用：你“用自己的话玩故事”，AI角色随之回应。** 页面称其拥有超过50万个社区创建的角色，涵盖浪漫、剧情、动漫和奇幻等类型。',
          '它由美国公司MSPW Labs, Inc.发布。官网称getswerve.com是“Swerve AI唯一的官方网站”，因此名称相近的应用和网站应视为不同产品。Apple的App Store查询数据显示其首个版本发布于2025年11月16日；官网称该公司是总部位于帕洛阿尔托的特拉华州公司，并获得Y Combinator支持。',
          '本评测仅依据App Store页面、官网、隐私声明和条款，不含实际上手测试，因此回答质量、记忆可靠性、内容审核和速度均未在此评分。',
        ],
      },
      features: {
        id: 'features',
        title: '功能',
        content: [
          '**这款应用把角色库与对每个故事的精细控制结合在一起。** 以下内容均来自App Store页面。',
        ],
        items: [
          '**角色。** 浏览社区角色，或自建角色并选择公开分享或保持私有。',
          '**故事模式。** 可一对一聊天，也可让多个角色进入同一个故事，并通过人设扮演任意角色。',
          '**记忆。** 固定希望角色记住的细节。',
          '**控制。** 可要求换一个回复、编辑消息，或从任意消息开启新的分支。1.32.0版新增自动草稿，以及会显示将删除多少条消息的回退预览。随后的1.33.0版可从个人资料页搜索你的角色、人设和书签，并在设置中新增聊天布局和字体选项。',
          '**社区。** 页面链接了Discord社区。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '价格、隐私与数据',
        content: [
          '**Swerve可免费下载，应用内购买包括Pro档位、宝石包，部分商店还有Swerve Lite档位。** 在美国商店，Pro售价为$12.49，宝石包起价$2.49。页面没有说明Pro或宝石解锁什么，请先查看应用内的付费页面。',
          '**隐私声明（最后更新于2026年12月16日）称，Swerve会收集姓名、电子邮件地址和用户名，以及IP地址、设备与应用标识符、应用活动和崩溃报告。** 付款通过Apple和RevenueCat处理；使用Facebook或X登录时，可能会共享姓名、邮箱、好友列表和头像等资料。',
          '**声明还称，过去12个月内标识符和互联网活动数据曾被出售或共享给广告网络，App Store隐私标签也列出了用于跨其他公司应用和网站追踪你的标识符。** 声明没有点名任何AI提供方，仅把“AI平台”列为接收方类别，也没有说明聊天内容是否用于训练模型。以上均为开发者自己的说法，本评测未检查网络流量。',
          '**2026年12月16日版隐私声明还把地理位置数据，以及音频、电子、视觉或类似信息，列入公司称在过去十二个月内出于业务目的向第三方披露的个人信息类别。** 声明没有说明应用是否收集精确位置或录音；如果你在意，请联系[support@getswerve.com](mailto:support@getswerve.com)。本评测未检查网络流量。',
          '**开发者的Safety Center页面（最后更新于2026年12月12日）称，Swerve使用基于AI的分类实时检测消息中的自残内容，对被标记的消息阻止角色回复，并显示危机求助资源。** 这是开发者自己的说明；本评测没有测试该应用的实际表现。',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: '年龄分级与内容',
        content: [
          '**Swerve面向成年人：App Store分级为18+，条款也称服务面向年满18岁的用户。** 年龄分级详情列出频繁的粗俗用语以及性内容或裸露，而条款中的内容政策只允许成年角色之间不露骨的浪漫主题。本评测未测试应用如何审核内容。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '优势与局限',
        columns: ['优势', '实际使用中的意义', '局限 / 注意事项'],
        rows: [
          {
            '优势': '庞大的角色库',
            '实际使用中的意义': '据页面称，可从超过50万个社区角色开始。',
            '局限 / 注意事项': '角色质量和审核情况因角色而异，此处均未测试。',
          },
          {
            '优势': '故事控制',
            '实际使用中的意义': '可对任意消息滑动换回复、编辑、分支和回退。',
            '局限 / 注意事项': '草稿和回退预览是1.32.0版新增的。',
          },
          {
            '优势': '固定记忆',
            '实际使用中的意义': '角色会被要求记住你固定的细节。',
            '局限 / 注意事项': '未公布记忆容量或准确度数据。',
          },
          {
            '优势': '免费开始',
            '实际使用中的意义': '无需付费即可下载试用。',
            '局限 / 注意事项': 'Pro和宝石包需另外付费，解锁内容未作说明。',
          },
          {
            '优势': '更新频繁',
            '实际使用中的意义': '版本历史显示从4月到2026年12月24日发布频繁。',
            '局限 / 注意事项': '1.32.0 和 1.33.0 版本写明了具体改动，其他近期版本仅写“Bug fixes and performance improvements”。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve与替代品对比',
        columns: ['应用', '平台', '价格与许可证', '运行位置', '主要区别'],
        rows: [
          {
            '应用': 'Swerve',
            '平台': 'iPhone, Android',
            '价格与许可证': '免费增值，未找到公开代码仓库',
            '运行位置': '开发者的云端服务',
            '主要区别': "现成的社区角色；暂无桌面版",
          },
          {
            '应用': '[Agnai](/zh/power-local-llm/agnai-review)',
            '平台': '网页',
            '价格与许可证': '免费，AGPL-3.0',
            '运行位置': '浏览器界面，外部模型后端',
            '主要区别': '开源；可自选模型后端',
          },
          {
            '应用': '[RisuAI](/zh/power-local-llm/risuai-review)',
            '平台': '网页、桌面、移动',
            '价格与许可证': '免费，GPL 3.0',
            '运行位置': '你自己的后端或你提供的API',
            '主要区别': '开源且跨平台；自带模型',
          },
          {
            '应用': '[Backyard AI (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay)',
            '平台': 'Mac、Windows',
            '价格与许可证': '免费增值，未找到公开代码仓库',
            '运行位置': '在你自己的电脑上',
            '主要区别': '角色在本地运行；仅限桌面',
          },
        ],
        note: '第三方应用的平台、价格和功能细节经常变化。做决定前，请在各应用自己的页面核实最新信息。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合使用Swerve的人',
        items: [
          '**想在手机上使用现成角色的成年人。** 页面称有50万个以上的角色库，省去了从零搭建阵容的工作。',
          '**喜欢掌控剧情的故事玩家。** 分支、编辑和固定记忆让你能控制每一个场景。',
          '**能接受云端服务的人。** 页面没有承诺离线或设备端使用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合使用Swerve的人',
        items: [
          "**需要离线或设备端聊天的人。** [Backyard AI](/zh/power-local-llm/backyard-ai-review-local-roleplay) 曾让角色在你自己的电脑上运行，但已停止服务；开源方案请参阅 [RisuAI](/zh/power-local-llm/risuai-review)。",
          "**Mac或Windows用户。** 目前只有iPhone和Android应用；[RisuAI](/zh/power-local-llm/risuai-review)覆盖网页、桌面和移动端。",
          '**需要开源或严格隐私保障的人。** 未找到公开代码仓库；请先阅读“价格、隐私与数据”中的声明。',
          '**18岁以下的人。** 该应用按成年人分级，也面向成年人。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Swerve可以离线使用吗？',
            a: '页面、官网和隐私声明均未记载离线或设备端模式，社区角色库也表明它是在线服务。',
          },
          {
            q: 'Swerve Pro是订阅吗？',
            a: "页面没有说明。条款称按月计费，需在订阅时使用的商店（Apple或Google Play）取消，且所有销售均为最终销售。",
          },
          {
            q: '我能删除Swerve账号和数据吗？',
            a: '官网链接了账号删除页面，声明称账号终止后数据会被停用或删除，部分数据会出于防欺诈和法律原因保留。',
          },
          {
            q: 'Swerve AI安全吗？',
            a: '本评测未实际测试该应用，因此不评估其安全性。开发者自己的页面记载了18岁以上的年龄限制、描述自动检测自残内容的Safety Center，以及说明会与广告网络共享数据的隐私声明；在提供个人信息之前，请先阅读该声明。',
          },
          {
            q: 'Swerve AI会读取我的聊天吗？',
            a: '隐私声明和条款都没有说明工作人员、角色创建者或其他用户能否阅读你的聊天。条款称Swerve没有义务监控用户贡献的内容，Safety Center则称会自动扫描消息以检测自残内容。如需明确答复，请联系[support@getswerve.com](mailto:support@getswerve.com)。',
          },
          {
            q: 'Swerve AI免费吗？',
            a: '下载免费，App Store列出了应用内购买：Pro、Swerve Lite和宝石包。页面没有说明哪些功能需要付费，本评测也没有测试免费档。',
          },
          {
            q: "Swerve AI支持Android和网页版吗？",
            a: "Android版已经提供：开发者把其[Google Play页面](https://play.google.com/store/apps/details?id=com.mspwl.swerve)列为唯一官方Android下载渠道，不分发APK文件。目前还没有官方网页版，开发者表示在浏览器中提供Swerve聊天的网站与其无关。",
          },
          {
            q: '我的Swerve聊天记录为什么不见了？',
            a: '开发者的支持FAQ称，通常是因为你登录所用的账号（Apple或Google）与注册时不同。请退出后用最初的账号重新登录，或在应用内打开“Settings → Support Chat”。',
          },
          {
            q: 'Swerve的最新版本是什么，何时更新的？',
            a: 'App Store页面的iTunes查询数据显示版本为1.36.0，发布于2026年12月24日，更新说明为“Bug fixes and performance improvements”。该数据读取于2026年12月24日，也是本评测对应的版本。最新一次更新就在近期，说明应用仍在积极维护。',
          },
          {
            q: 'Swerve的隐私声明最近有变化吗？',
            a: '有。getswerve.com上的隐私声明现在显示最后更新于2026年12月16日，比本评测最初依据的2026年6月19日版本更新。它仍把广告网络和AI平台列为接收个人信息的第三方，仍未说明AI提供方。安全中心页面仍显示2026年12月12日。',
          },
          {
            q: 'Swerve AI允许NSFW内容吗？有过滤器吗？',
            a: 'App Store将Swerve评为18+，并在年龄分级详情中列出频繁的性内容或裸露；而条款称应用不允许露骨的色情内容，成人角色之间的浪漫内容仅在不露骨时才被允许。本评测没有测试这些规则的执行力度，因此不对其过滤器作出评价。',
          },
          {
            q: 'Swerve由谁开发，公司在哪里？',
            a: 'Swerve由MSPW Labs, Inc.发布。隐私声明和条款给出了加利福尼亚州帕洛阿尔托的地址，官网“关于”页面提到了Y Combinator。这些是公司自己的说法；本评测未核实其融资或所有权。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '从纸面上看，Swerve适合想要庞大角色库和精细互动故事控制、并能接受云端服务的成年iPhone用户。',
          '需要注意的是透明度和隐私：未找到公开代码仓库，也没有点名AI提供方，隐私声明还描述了向广告网络的共享。',
          "如果你想在自己的硬件上运行角色，可以试试 [RisuAI](/zh/power-local-llm/risuai-review)和[Agnai](/zh/power-local-llm/agnai-review)（均为开源）；[Backyard AI](/zh/power-local-llm/backyard-ai-review-local-roleplay) 已停止服务。",
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[App Store上的Swerve](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136) — 版本、价格、系统要求、年龄分级、功能和开发者。',
          '[Swerve官网](https://www.getswerve.com/) — 开发者自己的介绍和平台可用性。',
          '[Swerve隐私声明](https://www.getswerve.com/privacy) — 数据收集、向广告网络共享和保留期限。',
          '[Swerve条款与条件](https://www.getswerve.com/terms) — 年龄限制、内容政策和订阅条款。',
          '[Swerve Safety Center](https://www.getswerve.com/safety) — 自残内容检测与危机求助资源。',
          '[Swerve支持页面](https://www.getswerve.com/support) — 官方网站声明、Android和网页版状态、聊天记录丢失的处理办法。',
          '[Swerve关于页面](https://www.getswerve.com/about) — 公司、所在地与支持方。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          "[Backyard AI评测 (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay) — 服务已终止；评测说明了事情经过.",
          '[RisuAI评测](/zh/power-local-llm/risuai-review) — 支持网页、桌面和移动端的开源角色扮演前端。',
          '[Agnai评测](/zh/power-local-llm/agnai-review) — 带角色卡的开源浏览器角色扮演前端。',
          '[Local AI App Directory](/zh/directory) — 涵盖各平台本地与云端AI应用的更全面目录。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-es.webp',
    title: "Reseña de Swerve: chat de historias y personajes con IA para iPhone y Android",
    seoTitle: "Antes de instalar Swerve AI: privacidad y límite de edad",
    intro:
      'Swerve: AI Chat & Stories es una app para iPhone y Android de MSPW Labs, Inc. para chatear con personajes de IA y jugar historias con ramificaciones. Esta reseña recoge lo que documentan su ficha de la App Store, su sitio web, su aviso de privacidad y sus términos, lo que dejan sin decir y cómo se compara con apps de rol que puedes ejecutar en tu propio hardware.',
    metaDescription:
      "Swerve AI dice que compartió identificadores con redes de anuncios y no nombra proveedor de IA. Edad, precios, app de Android y alternativas locales.",
    twitterDescription:
      "Swerve AI dice que compartió identificadores con redes de anuncios y no nombra proveedor de IA. Edad, precios, app de Android y alternativas locales.",
    audience:
      'Usuarios de iPhone que valoran una app de rol e historias con IA — cubre funciones, precios, privacidad, clasificación por edad, límites y alternativas que se ejecutan en local.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Swerve AI',
    targetKeywords: [
      'qué es swerve ai',
      'swerve ia',
      'swerve ai android',
      'swerve ai reseña',
      'swerve ai chat and stories',
      'swerve app iphone',
      'mspw labs swerve',
      'app chat personajes ia iphone',
      'app rol con ia ios',
      'swerve privacidad',
      'alternativas locales de rol',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories es una app para iPhone y Android de chat con personajes de IA e historias ramificadas, de descarga gratuita con compras en la app, sin repositorio público encontrado, servicio en línea, no IA local.** Versión 1.36.0 (24 de diciembre de 2026), fuentes públicas, sin pruebas prácticas.',
    quickAnswerTop: {
      es: {
        question: '¿Vale la pena instalar Swerve para chatear con personajes de IA y jugar historias en el iPhone?',
        answer:
          'Quizá, si quieres una gran biblioteca de personajes ya hechos y controles de historia en una app móvil, y aceptas un servicio en línea. Si prefieres personajes en tu propio hardware, o un aviso de privacidad sin compartición con redes publicitarias, mira las alternativas locales de abajo.',
        bullets: [
          'Según la ficha de la App Store, más de 500.000 personajes creados por la comunidad, además de los tuyos, públicos o privados.',
          'Controles de historia: escenas con varios personajes, personas, memoria fijada, deslizar, editar y ramificar desde cualquier mensaje.',
          'Descarga gratuita; un nivel Pro y paquetes de gemas son compras dentro de la app.',
          'El aviso de privacidad dice que identificadores y actividad en internet se vendieron o compartieron con redes publicitarias en los últimos 12 meses.',
          "Hay una app para Android en Google Play; la versión web es solo lista de espera.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' }, { label: "Antes de instalar Swerve", anchor: 'before-you-install' },
      { label: 'Conseguir Swerve', anchor: 'get-it' },
      { label: 'Swerve de un vistazo', anchor: 'at-a-glance' },
      { label: 'Qué es Swerve', anchor: 'what-is-swerve' },
      { label: 'Funciones', anchor: 'features' },
      { label: 'Precios, privacidad y datos', anchor: 'privacy' },
      { label: 'Clasificación por edad y contenido', anchor: 'age-content' },
      { label: 'Ventajas y limitaciones', anchor: 'tradeoffs' },
      { label: 'Swerve frente a las alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quién es Swerve', anchor: 'who-should-use' },
      { label: 'Para quién no es Swerve', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Swerve, de MSPW Labs, Inc., es una app freemium para iPhone y Android con la que chatear con personajes de IA y jugar historias con ramificaciones.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en un motor de historias móvil con un gran catálogo de personajes: escribes lo que hace tu personaje y el reparto de IA responde.',
          },
        ],
        items: [
          'Versión analizada: 1.36.0, tal como aparece en la [ficha de la App Store](https://apps.apple.com/es/app/swerve-ai-chat-stories/id6754301136).',
          'Dónde se ejecuta: la ficha, el sitio y el aviso no nombran ningún modelo de IA ni proveedor de alojamiento, y no se documenta un modo en el dispositivo.',
          'Edad: clasificada 18+ en la App Store, con contenido sexual o desnudez frecuentes en los detalles de clasificación.',
          'Idioma: la ficha está solo en inglés.',
          'Apertura: sin código público conocido; no se encontró un repositorio público.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Antes de instalar Swerve","content":"**Swerve es un servicio en línea para adultos, y su propio aviso de privacidad informa de datos compartidos con redes publicitarias.**","items":["Lo que el titular no dice: el [aviso de privacidad](https://www.getswerve.com/privacy) indica que identificadores y actividad en internet se vendieron o compartieron con redes publicitarias en los últimos 12 meses. No nombra ningún proveedor de IA.","Edad: los términos exigen 18 años o más y la App Store la clasifica 18+, pero la [ficha de Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) mostraba la clasificación «Teen» y anuncios al consultarla.","Precaución: según la [página de soporte](https://www.getswerve.com/support), Google Play es la única fuente para Android y el desarrollador avisa de copias. Las [normas de contenido](https://www.getswerve.com/content-guidelines) no permiten contenido explícito.","Alternativas en tu propio equipo: [RisuAI](/es/power-local-llm/risuai-review) y [Agnai](/es/power-local-llm/agnai-review), ambas de código abierto.","Lo que añade esta página: el precio de cada tipo de compra, el aviso de datos en palabras claras y una comparación de funciones, comprobados en fuentes públicas."],"note":"Leído el 24 de diciembre de 2026 en las tiendas de EE. UU.; PromptQuorum no ha instalado ni probado Swerve."},
      getItSwerve: {
        id: 'get-it',
        title: 'Conseguir Swerve',
        content: [
          "**Swerve se distribuye a través de la App Store de Apple y de Google Play.** La descarga para iPhone pesa 127,5 MB; ambas apps son gratuitas, con compras dentro de la app.",
        ],
        columns: ['Canal', 'Dónde conseguirla'],
        rows: [
          {
            'Canal': 'App Store de Apple',
            'Dónde conseguirla': '[Swerve en la App Store](https://apps.apple.com/es/app/swerve-ai-chat-stories/id6754301136)',
          },
          {
            'Canal': 'Sitio web',
            'Dónde conseguirla': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'Canal': 'Privacidad',
            'Dónde conseguirla': '[Aviso de privacidad de Swerve](https://www.getswerve.com/privacy)',
          },
          {
            'Canal': 'Términos',
            'Dónde conseguirla': '[Términos y condiciones de Swerve](https://www.getswerve.com/terms)',
          },
        ],
        note: "La app para Android está en [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve); la versión web sigue siendo una [lista de espera](https://www.getswerve.com/android). No se encontró un repositorio público del código fuente.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve de un vistazo',
        columns: ['Atributo', 'Swerve'],
        rows: [
          { 'Atributo': 'Plataforma', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { 'Atributo': 'Precio', 'Swerve': 'Gratis, compras en la app' },
          { 'Atributo': 'Licencia', 'Swerve': 'No se encontró un repositorio público' },
          { 'Atributo': 'Funciona sin conexión', 'Swerve': 'Sin modo local documentado' },
          { 'Atributo': 'Chats grupales', 'Swerve': 'Sí, varios personajes por historia' },
          { 'Atributo': 'Lorebooks / world info', 'Swerve': 'No se menciona en la ficha' },
          { 'Atributo': 'Clasificación por edad', 'Swerve': '18+' },
          { 'Atributo': 'Versión / última act.', 'Swerve': '1.36.0 / 24 de diciembre de 2026' },
          { 'Atributo': 'Valoración en la tienda', 'Swerve': '4.7 de 5, decenas de miles de valoraciones (App Store de EE. UU.)' },
          { 'Atributo': 'Idioma de la interfaz', 'Swerve': 'Inglés' },
        ],
        note: 'Los atributos siguen la comparativa de rol del Local AI App Directory. Proceden de la ficha de la App Store y del sitio web, que no cubren todas las funciones.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Qué es Swerve',
        content: [
          '**Swerve es una app de chat de ficción interactiva: «juegas historias con tus propias palabras» y los personajes de IA responden.** La ficha describe más de 500.000 personajes creados por la comunidad, de géneros como romance, drama, anime y fantasía.',
          'La publica MSPW Labs, Inc., una empresa estadounidense. El sitio web llama a getswerve.com «el único sitio web oficial de Swerve AI», así que trata las apps y sitios de nombre parecido como productos distintos. Según los datos de consulta de la App Store de Apple, su primera versión salió el 16 de noviembre de 2025; el sitio web presenta a la empresa como una sociedad de Delaware con sede en Palo Alto y respaldada por Y Combinator.',
          'Esta reseña se apoya solo en la ficha, el sitio web, el aviso de privacidad y los términos. No incluye pruebas prácticas, por lo que aquí no se valoran la calidad de las respuestas, la fiabilidad de la memoria, la moderación ni la velocidad.',
        ],
      },
      features: {
        id: 'features',
        title: 'Funciones',
        content: [
          '**La app combina un catálogo de personajes con un control detallado de cada historia.** Todo lo que sigue procede de la ficha de la App Store.',
        ],
        items: [
          '**Personajes.** Explora personajes de la comunidad o crea los tuyos y compártelos públicamente o mantenlos privados.',
          '**Modos de historia.** Chatea de uno en uno o lleva a varios personajes a la misma historia, y juega como cualquier personaje mediante personas.',
          '**Memoria.** Fija los detalles que los personajes deben recordar.',
          '**Control.** Pide otra respuesta, edita mensajes o abre un camino nuevo desde cualquier mensaje. La versión 1.32.0 añade borradores automáticos y una vista previa al retroceder que muestra cuántos mensajes se eliminarán. La versión 1.33.0 añadió después la búsqueda de tus personajes, personas y marcadores desde el perfil, además de opciones de diseño del chat y de fuente en los ajustes.',
          '**Comunidad.** La ficha enlaza una comunidad de Discord.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Precios, privacidad y datos',
        content: [
          '**Swerve se descarga gratis, con compras dentro de la app para un nivel Pro, paquetes de gemas y, en algunas tiendas, un nivel Swerve Lite.** En la tienda española, Pro cuesta 14,99 € y los paquetes de gemas empiezan en 2,99 €. La ficha no dice qué desbloquean Pro ni las gemas, así que revisa primero la pantalla de pago en la app.',
          '**Según el aviso de privacidad, actualizado por última vez el 16 de diciembre de 2026, Swerve recopila nombres, direcciones de correo y nombres de usuario, además de dirección IP, identificadores de dispositivo y de app, actividad en la app e informes de fallos.** Los pagos pasan por Apple y RevenueCat, e iniciar sesión con Facebook o X puede compartir datos de perfil como nombre, correo, lista de amigos y foto.',
          '**El aviso también dice que identificadores y actividad en internet se vendieron o compartieron con redes publicitarias en los últimos 12 meses, y la etiqueta de la App Store enumera identificadores usados para rastrearte entre apps y sitios web de otras empresas.** No nombra ningún proveedor de IA, menciona las «plataformas de IA» solo como categoría de destinatarios y no aclara si los chats se usan para entrenar modelos. Son declaraciones del propio desarrollador; esta reseña no inspeccionó el tráfico de red.',
          '**La versión del aviso del 16 de diciembre de 2026 también incluye los datos de geolocalización y la información de audio, electrónica, visual o similar entre las categorías de datos personales que la empresa dice haber comunicado a terceros con fines comerciales en los doce meses anteriores.** El aviso no aclara si la app recopila la ubicación exacta o grabaciones; escribe a [support@getswerve.com](mailto:support@getswerve.com) si te importa. Esta reseña no inspeccionó el tráfico de red.',
          '**La página Safety Center del desarrollador, actualizada por última vez el 12 de diciembre de 2026, dice que Swerve usa una clasificación basada en IA para detectar en tiempo real contenido de autolesiones en los mensajes, bloquea la respuesta del personaje a un mensaje marcado y muestra recursos de ayuda en crisis.** Es la descripción del propio desarrollador; esta reseña no probó cómo se comporta la app.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'Clasificación por edad y contenido',
        content: [
          '**Swerve es para adultos: la clasificación de la App Store es 18+ y los términos dicen que los servicios están pensados para usuarios de al menos 18 años.** Los detalles de clasificación enumeran palabrotas y contenido sexual o desnudez frecuentes, mientras que la política de contenido de los términos solo permite temas románticos entre personajes adultos si no son explícitos. Esta reseña no probó cómo modera la app el contenido.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / salvedad'],
        rows: [
          {
            'Ventaja': 'Gran biblioteca de personajes',
            'Qué significa en el uso real': 'Más de 500.000 personajes de la comunidad según la ficha para empezar.',
            'Limitación / salvedad': 'La calidad y la moderación varían según el personaje; aquí no se probó ninguno.',
          },
          {
            'Ventaja': 'Control de la historia',
            'Qué significa en el uso real': 'Deslizar, editar, ramificar y retroceder cualquier mensaje.',
            'Limitación / salvedad': 'Los borradores y la vista previa al retroceder son nuevos en la 1.32.0.',
          },
          {
            'Ventaja': 'Memoria fijada',
            'Qué significa en el uso real': 'Se pide a los personajes que recuerden los detalles que fijas.',
            'Limitación / salvedad': 'No se publican cifras de tamaño ni de precisión de la memoria.',
          },
          {
            'Ventaja': 'Gratis para empezar',
            'Qué significa en el uso real': 'Descarga y prueba sin coste.',
            'Limitación / salvedad': 'Pro y los paquetes de gemas cuestan aparte; no se describe qué desbloquean.',
          },
          {
            'Ventaja': 'Actualizaciones frecuentes',
            'Qué significa en el uso real': 'El historial muestra versiones frecuentes desde abril hasta el 24 de diciembre de 2026.',
            'Limitación / salvedad': 'Las versiones 1.32.0 y 1.33.0 detallaban cambios concretos; las demás versiones recientes indican solo «Bug fixes and performance improvements».',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve frente a las alternativas',
        columns: ['App', 'Plataformas', 'Precio y licencia', 'Dónde se ejecuta', 'Diferencia clave'],
        rows: [
          {
            'App': 'Swerve',
            'Plataformas': 'iPhone, Android',
            'Precio y licencia': 'Freemium, no se encontró un repositorio público',
            'Dónde se ejecuta': 'Servicio en la nube del desarrollador',
            'Diferencia clave': "Personajes de la comunidad ya hechos; sin versión de escritorio",
          },
          {
            'App': '[Agnai](/es/power-local-llm/agnai-review)',
            'Plataformas': 'Web',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Dónde se ejecuta': 'Interfaz en el navegador, backend de modelo externo',
            'Diferencia clave': 'Código abierto; tú eliges el backend del modelo',
          },
          {
            'App': '[RisuAI](/es/power-local-llm/risuai-review)',
            'Plataformas': 'Web, escritorio, móvil',
            'Precio y licencia': 'Gratis, GPL 3.0',
            'Dónde se ejecuta': 'Tu backend o una API que aportes',
            'Diferencia clave': 'Código abierto y multiplataforma; traes tu propio modelo',
          },
          {
            'App': '[Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay)',
            'Plataformas': 'Mac, Windows',
            'Precio y licencia': 'Freemium, no se encontró un repositorio público',
            'Dónde se ejecuta': 'En tu propio ordenador',
            'Diferencia clave': 'Los personajes se ejecutan en local; solo escritorio',
          },
        ],
        note: 'Los detalles de plataforma, precio y funciones de las apps de terceros cambian con frecuencia. Verifica los datos actuales en la ficha de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es Swerve',
        items: [
          '**Adultos que quieren personajes ya hechos en el móvil.** La biblioteca de más de 500.000 personajes que indica la ficha evita montar un reparto desde cero.',
          '**Jugadores de historias a los que les gusta dirigir.** Ramificar, editar y la memoria fijada dan control sobre cada escena.',
          '**Quien se sienta cómodo con un servicio en la nube.** Nada en la ficha promete uso sin conexión ni en el dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quién no es Swerve',
        items: [
          "**Cualquiera que necesite chat sin conexión o en el dispositivo.** [Backyard AI](/es/power-local-llm/backyard-ai-review-local-roleplay) ejecutaba personajes en tu propio equipo, pero ha cerrado; mira [RisuAI](/es/power-local-llm/risuai-review) para opciones de código abierto.",
          "**Usuarios de Mac o Windows.** Solo existen apps para iPhone y Android; [RisuAI](/es/power-local-llm/risuai-review) cubre web, escritorio y móvil.",
          '**Quien necesite código abierto o una privacidad estricta.** No se encontró un repositorio público; lee primero el aviso en «Precios, privacidad y datos».',
          '**Menores de 18 años.** La app está clasificada y pensada para adultos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Swerve sin conexión?',
            a: 'La ficha, el sitio web y el aviso de privacidad no documentan ningún modo sin conexión ni en el dispositivo, y la biblioteca de personajes de la comunidad apunta a un servicio en línea.',
          },
          {
            q: '¿Swerve Pro es una suscripción?',
            a: "La ficha no lo dice. Los términos indican facturación mensual, cancelación en la tienda donde te suscribiste (Apple o Google Play) y que todas las ventas son definitivas.",
          },
          {
            q: '¿Puedo eliminar mi cuenta de Swerve y mis datos?',
            a: 'El sitio web enlaza una página para eliminar la cuenta, y el aviso dice que los datos se desactivan o eliminan tras cerrar la cuenta, conservándose algunos para prevenir fraudes y por motivos legales.',
          },
          {
            q: '¿Es seguro usar Swerve AI?',
            a: 'Esta reseña no probó la app, así que no valora su seguridad. Las páginas del propio desarrollador documentan un límite de edad de 18+, un Safety Center que describe la detección automática de contenido de autolesiones y un aviso de privacidad que describe compartición con redes publicitarias; lee el aviso antes de dar datos personales.',
          },
          {
            q: '¿Swerve AI lee mis chats?',
            a: 'Ni el aviso de privacidad ni los términos dicen si el personal, los creadores de personajes u otros usuarios pueden leer tus chats. Los términos indican que Swerve no tiene obligación de supervisar las contribuciones de los usuarios, y el Safety Center dice que los mensajes se analizan automáticamente para detectar autolesiones. Para una respuesta definitiva, escribe a [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: '¿Swerve AI es gratis?',
            a: 'La descarga es gratuita y la App Store muestra compras dentro de la app: Pro, Swerve Lite y paquetes de gemas. La ficha no dice qué funciones exigen una compra, y esta reseña no probó el nivel gratuito.',
          },
          {
            q: "¿Está Swerve AI en Android y en la web?",
            a: "En Android, sí: el desarrollador enlaza su [ficha de Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) como única descarga oficial para Android y no distribuye archivos APK. Todavía no hay versión web oficial, y según el desarrollador los sitios que ofrecen Swerve en el navegador no están afiliados.",
          },
          {
            q: '¿Por qué faltan mis chats de Swerve?',
            a: 'Según las preguntas frecuentes de soporte del desarrollador, suele deberse a que has iniciado sesión con credenciales distintas (Apple o Google) a las del registro. Cierra sesión y entra de nuevo con las originales, o abre «Settings → Support Chat» en la app.',
          },
          {
            q: '¿Cuál es la última versión de Swerve y cuándo se actualizó?',
            a: 'Los datos de consulta de iTunes de la ficha de la App Store mostraban la versión 1.36.0, publicada el 24 de diciembre de 2026, con la nota de versión «Bug fixes and performance improvements». Se leyeron el 24 de diciembre de 2026 y es la versión que cubre esta reseña. La última actualización es reciente, así que la app se mantiene activamente.',
          },
          {
            q: '¿Ha cambiado el aviso de privacidad de Swerve recientemente?',
            a: 'Sí. El aviso de privacidad de getswerve.com muestra ahora el 16 de diciembre de 2026 como fecha de última actualización, más reciente que la versión del 19 de junio de 2026 en la que se basó esta reseña al principio. Sigue citando a las redes publicitarias y a las plataformas de IA entre los terceros que reciben datos personales y sigue sin nombrar a ningún proveedor de IA. La página del Centro de seguridad sigue mostrando el 12 de diciembre de 2026.',
          },
          {
            q: '¿Swerve AI permite contenido NSFW o tiene filtro?',
            a: 'La App Store clasifica Swerve como 18+ y menciona contenido sexual o desnudez frecuentes en el detalle de la clasificación por edad, mientras que los términos dicen que la app no permite material abiertamente sexual o pornográfico y solo admite temas románticos entre personajes adultos si siguen siendo no explícitos. Esta reseña no probó con qué rigor se aplica y, por eso, no valora su filtro.',
          },
          {
            q: '¿Quién hace Swerve y dónde está la empresa?',
            a: 'Swerve la publica MSPW Labs, Inc. El aviso de privacidad y los términos dan una dirección en Palo Alto, California, y la página «Acerca de» del sitio nombra a Y Combinator. Son declaraciones de la propia empresa; esta reseña no verificó su financiación ni su propiedad.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Swerve encaja, sobre el papel, con adultos usuarios de iPhone que quieren un gran catálogo de personajes y un control detallado de historias interactivas, y que están cómodos con un servicio en la nube.',
          'Las salvedades son la transparencia y la privacidad: no se encontró un repositorio público, no nombra ningún proveedor de IA y su aviso de privacidad describe compartición con redes publicitarias.',
          "Si quieres personajes en tu propio hardware, prueba [RisuAI](/es/power-local-llm/risuai-review) y [Agnai](/es/power-local-llm/agnai-review) (ambos de código abierto); [Backyard AI](/es/power-local-llm/backyard-ai-review-local-roleplay) ha cerrado.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Swerve en la App Store](https://apps.apple.com/es/app/swerve-ai-chat-stories/id6754301136) — versión, precio, requisitos, clasificación por edad, funciones y desarrollador.',
          '[Sitio web de Swerve](https://www.getswerve.com/) — la descripción del propio desarrollador y la disponibilidad por plataforma.',
          '[Aviso de privacidad de Swerve](https://www.getswerve.com/privacy) — recopilación de datos, compartición con redes publicitarias y conservación.',
          '[Términos y condiciones de Swerve](https://www.getswerve.com/terms) — límite de edad, política de contenido y condiciones de suscripción.',
          '[Safety Center de Swerve](https://www.getswerve.com/safety) — detección de autolesiones y recursos de ayuda en crisis.',
          '[Soporte de Swerve](https://www.getswerve.com/support) — declaración sobre el sitio oficial, estado de Android y web, ayuda con chats que faltan.',
          '[Página «Acerca de» de Swerve](https://www.getswerve.com/about) — empresa, sede y respaldo.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          "[Reseña de Backyard AI (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay) — servicio cerrado; el análisis explica lo que pasó.",
          '[Reseña de RisuAI](/es/power-local-llm/risuai-review) — un frontend de rol de código abierto para web, escritorio y móvil.',
          '[Reseña de Agnai](/es/power-local-llm/agnai-review) — un frontend de rol de código abierto en el navegador con tarjetas de personaje.',
          '[El Local AI App Directory](/es/directory) — un directorio más amplio de apps de IA locales y en la nube, de todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-pt.webp',
    title: "Análise do Swerve: chat de histórias e personagens com IA para iPhone e Android",
    seoTitle: "Antes de instalar o Swerve AI: dados e limite de idade",
    intro:
      'Swerve: AI Chat & Stories é um app para iPhone e Android da MSPW Labs, Inc. para conversar com personagens de IA e jogar histórias com ramificações. Esta análise mostra o que a página da App Store, o site, o aviso de privacidade e os termos documentam, o que deixam sem dizer e como o app se compara a apps de roleplay que você pode rodar no seu próprio hardware.',
    metaDescription:
      "O Swerve AI diz ter compartilhado identificadores com redes de anúncios e não cita provedor de IA. Idade, preços, app Android e alternativas locais.",
    twitterDescription:
      "O Swerve AI diz ter compartilhado identificadores com redes de anúncios e não cita provedor de IA. Idade, preços, app Android e alternativas locais.",
    audience:
      'Usuários de iPhone que avaliam um app de roleplay e histórias com IA — cobre recursos, preços, privacidade, classificação etária, limites e alternativas que rodam localmente.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Swerve',
    targetKeywords: [
      'swerve ai análise',
      'swerve ai chat and stories',
      'swerve app iphone',
      'mspw labs swerve',
      'app de chat com personagens de ia iphone',
      'app de roleplay com ia ios',
      'swerve privacidade',
      'alternativas locais de roleplay',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories é um app para iPhone e Android de chat com personagens de IA e histórias ramificadas, de download gratuito com compras no app, sem repositório público encontrado, como serviço online e não IA local.** Versão 1.36.0 (24 de dezembro de 2026), fontes públicas, sem testes práticos.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena instalar o Swerve para chat com personagens de IA e histórias no iPhone?',
        answer:
          'Talvez, se você quer uma grande biblioteca de personagens prontos e controles de história em um app de celular e aceita um serviço online. Se você prefere personagens no seu próprio hardware, ou um aviso de privacidade sem compartilhamento com redes de anúncios, veja as alternativas locais abaixo.',
        bullets: [
          'Segundo a página da App Store, mais de 500.000 personagens criados pela comunidade, além dos seus, públicos ou privados.',
          'Controles de história: cenas com vários personagens, personas, memória fixada, deslizar, editar e ramificar a partir de qualquer mensagem.',
          'Download gratuito; um nível Pro e pacotes de gemas são compras no app.',
          'O aviso de privacidade diz que identificadores e atividade na internet foram vendidos ou compartilhados com redes de anúncios nos últimos 12 meses.',
          "Há um app Android no Google Play; a versão web é apenas lista de espera.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' }, { label: "Antes de instalar o Swerve", anchor: 'before-you-install' },
      { label: 'Baixar o Swerve', anchor: 'get-it' },
      { label: 'Swerve em resumo', anchor: 'at-a-glance' },
      { label: 'O que é o Swerve', anchor: 'what-is-swerve' },
      { label: 'Recursos', anchor: 'features' },
      { label: 'Preços, privacidade e dados', anchor: 'privacy' },
      { label: 'Classificação etária e conteúdo', anchor: 'age-content' },
      { label: 'Vantagens e limitações', anchor: 'tradeoffs' },
      { label: 'Swerve versus alternativas', anchor: 'vs-alternatives' },
      { label: 'Para quem o Swerve serve', anchor: 'who-should-use' },
      { label: 'Para quem o Swerve não serve', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Swerve, da MSPW Labs, Inc., é um app freemium para iPhone e Android para conversar com personagens de IA e jogar histórias com ramificações.',
          },
          {
            type: 'plain-terms',
            text: 'Pense nele como um motor de histórias para celular com um grande catálogo de personagens: você digita o que seu personagem faz e o elenco de IA responde.',
          },
        ],
        items: [
          'Versão analisada: 1.36.0, como exibida na [página da App Store](https://apps.apple.com/br/app/swerve-ai-chat-stories/id6754301136).',
          'Onde roda: a página, o site e o aviso não citam nenhum modelo de IA nem provedor de hospedagem, e não há modo no dispositivo documentado.',
          'Idade: classificado 18+ na App Store, com conteúdo sexual ou nudez frequentes nos detalhes da classificação.',
          'Idioma: a página está apenas em inglês.',
          'Abertura: sem código público conhecido; nenhum repositório público foi encontrado.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Antes de instalar o Swerve","content":"**O Swerve é um serviço online para adultos, e o próprio aviso de privacidade relata compartilhamento de dados com redes de anúncios.**","items":["O que a chamada não diz: o [aviso de privacidade](https://www.getswerve.com/privacy) informa que identificadores e atividade na internet foram vendidos ou compartilhados com redes de anúncios nos últimos 12 meses. Nenhum provedor de IA é citado.","Idade: os termos exigem pelo menos 18 anos e a App Store classifica o app como 18+, mas a [página no Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) mostrava a classificação “Teen” e anúncios quando consultada.","Cuidado: segundo a [página de suporte](https://www.getswerve.com/support), o Google Play é a única fonte para Android e o desenvolvedor alerta para cópias. As [regras de conteúdo](https://www.getswerve.com/content-guidelines) não permitem conteúdo explícito.","Alternativas no seu próprio ambiente: [RisuAI](/pt/power-local-llm/risuai-review) e [Agnai](/pt/power-local-llm/agnai-review), ambos de código aberto.","O que esta página acrescenta: o preço de cada tipo de compra, o aviso de dados em palavras simples e uma comparação de recursos, conferidos em fontes públicas."],"note":"Lido em 24 de dezembro de 2026 nas lojas dos EUA; a PromptQuorum não instalou nem testou o Swerve."},
      getItSwerve: {
        id: 'get-it',
        title: 'Baixar o Swerve',
        content: [
          "**O Swerve é distribuído pela App Store da Apple e pelo Google Play.** O download no iPhone tem 127,5 MB; os dois apps são gratuitos, com compras no app.",
        ],
        columns: ['Canal', 'Onde obter'],
        rows: [
          {
            'Canal': 'App Store da Apple',
            'Onde obter': '[Swerve na App Store](https://apps.apple.com/br/app/swerve-ai-chat-stories/id6754301136)',
          },
          {
            'Canal': 'Site',
            'Onde obter': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'Canal': 'Privacidade',
            'Onde obter': '[Aviso de privacidade do Swerve](https://www.getswerve.com/privacy)',
          },
          {
            'Canal': 'Termos',
            'Onde obter': '[Termos e condições do Swerve](https://www.getswerve.com/terms)',
          },
        ],
        note: "O app Android está no [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve); a versão web continua como [lista de espera](https://www.getswerve.com/android). Nenhum repositório público do código-fonte foi encontrado.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve em resumo',
        columns: ['Atributo', 'Swerve'],
        rows: [
          { 'Atributo': 'Plataforma', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { 'Atributo': 'Preço', 'Swerve': 'Grátis, compras no app' },
          { 'Atributo': 'Licença', 'Swerve': 'Nenhum repositório público encontrado' },
          { 'Atributo': 'Funciona offline', 'Swerve': 'Sem modo local documentado' },
          { 'Atributo': 'Chats em grupo', 'Swerve': 'Sim, vários personagens por história' },
          { 'Atributo': 'Lorebooks / world info', 'Swerve': 'Não citado na página' },
          { 'Atributo': 'Classificação etária', 'Swerve': '18+' },
          { 'Atributo': 'Versão / última atualização', 'Swerve': '1.36.0 / 24 de dezembro de 2026' },
          { 'Atributo': 'Avaliação na loja', 'Swerve': '4,7 de 5, dezenas de milhares de avaliações (App Store dos EUA)' },
          { 'Atributo': 'Idioma da interface', 'Swerve': 'Inglês' },
        ],
        note: 'Os atributos seguem a comparação de roleplay do Local AI App Directory. Vêm da página da App Store e do site, que não cobrem todos os recursos.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'O que é o Swerve',
        content: [
          '**O Swerve é um app de chat de ficção interativa: você «joga histórias com as suas próprias palavras» e os personagens de IA respondem.** A página descreve mais de 500.000 personagens criados pela comunidade, em gêneros como romance, drama, anime e fantasia.',
          'Ele é publicado pela MSPW Labs, Inc., uma empresa dos EUA. O site chama getswerve.com de «o único site oficial do Swerve AI», então trate apps e sites de nome parecido como produtos diferentes. Segundo os dados de consulta da App Store da Apple, a primeira versão saiu em 16 de novembro de 2025; o site apresenta a empresa como uma corporação de Delaware sediada em Palo Alto e apoiada pela Y Combinator.',
          'Esta análise usa apenas a página, o site, o aviso de privacidade e os termos. Não inclui testes práticos, portanto qualidade das respostas, confiabilidade da memória, moderação e velocidade não são avaliadas aqui.',
        ],
      },
      features: {
        id: 'features',
        title: 'Recursos',
        content: [
          '**O app combina um catálogo de personagens com controle detalhado de cada história.** Tudo abaixo vem da página da App Store.',
        ],
        items: [
          '**Personagens.** Explore personagens da comunidade ou crie os seus e compartilhe publicamente ou mantenha privados.',
          '**Modos de história.** Converse individualmente ou leve vários personagens para a mesma história, e jogue como qualquer personagem por meio de personas.',
          '**Memória.** Fixe os detalhes que os personagens devem lembrar.',
          '**Controle.** Peça outra resposta, edite mensagens ou comece um novo caminho a partir de qualquer mensagem. A versão 1.32.0 adiciona rascunhos automáticos e uma prévia ao voltar que mostra quantas mensagens serão removidas. A versão 1.33.0 acrescentou depois a busca em seus personagens, personas e favoritos pelo perfil, além de opções de layout do chat e de fonte nos ajustes.',
          '**Comunidade.** A página tem link para uma comunidade no Discord.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Preços, privacidade e dados',
        content: [
          '**O Swerve é gratuito para baixar, com compras no app para um nível Pro, pacotes de gemas e, em algumas lojas, um nível Swerve Lite.** Na loja brasileira, o Pro custa R$ 79,90 e os pacotes de gemas começam em R$ 14,90. A página não diz o que o Pro ou as gemas liberam, então confira primeiro a tela de pagamento no app.',
          '**Segundo o aviso de privacidade, atualizado pela última vez em 16 de dezembro de 2026, o Swerve coleta nomes, endereços de e-mail e nomes de usuário, além de endereço IP, identificadores de dispositivo e de app, atividade no app e relatórios de falhas.** Os pagamentos passam pela Apple e pela RevenueCat, e entrar com Facebook ou X pode compartilhar dados de perfil como nome, e-mail, lista de amigos e foto.',
          '**O aviso também diz que identificadores e atividade na internet foram vendidos ou compartilhados com redes de anúncios nos últimos 12 meses, e o rótulo da App Store lista identificadores usados para rastrear você em apps e sites de outras empresas.** Ele não cita nenhum provedor de IA, menciona as «plataformas de IA» apenas como categoria de destinatários e não diz se os chats são usados para treinar modelos. São declarações do próprio desenvolvedor; esta análise não inspecionou o tráfego de rede.',
          '**A versão do aviso de 16 de dezembro de 2026 também inclui dados de geolocalização e informações de áudio, eletrônicas, visuais ou semelhantes entre as categorias de dados pessoais que a empresa diz ter divulgado a terceiros para fins comerciais nos doze meses anteriores.** O aviso não esclarece se o app coleta a localização exata ou gravações; escreva para [support@getswerve.com](mailto:support@getswerve.com) se isso for importante para você. Esta análise não inspecionou o tráfego de rede.',
          '**A página Safety Center do desenvolvedor, atualizada pela última vez em 12 de dezembro de 2026, diz que o Swerve usa classificação baseada em IA para detectar em tempo real conteúdo de automutilação nas mensagens, bloqueia a resposta do personagem a uma mensagem sinalizada e exibe recursos de ajuda em crise.** É a descrição do próprio desenvolvedor; esta análise não testou como o app se comporta.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'Classificação etária e conteúdo',
        content: [
          '**O Swerve é para adultos: a classificação da App Store é 18+ e os termos dizem que os serviços se destinam a usuários com pelo menos 18 anos.** Os detalhes da classificação listam palavrões e conteúdo sexual ou nudez frequentes, enquanto a política de conteúdo dos termos só permite temas românticos entre personagens adultos se não forem explícitos. Esta análise não testou como o app modera o conteúdo.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Vantagens e limitações',
        columns: ['Vantagem', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Vantagem': 'Grande biblioteca de personagens',
            'O que significa no uso real': 'Mais de 500.000 personagens da comunidade, segundo a página, para começar.',
            'Limitação / ressalva': 'Qualidade e moderação variam por personagem; nenhum foi testado aqui.',
          },
          {
            'Vantagem': 'Controle da história',
            'O que significa no uso real': 'Deslizar, editar, ramificar e voltar em qualquer mensagem.',
            'Limitação / ressalva': 'Os rascunhos e a prévia ao voltar são novidades da 1.32.0.',
          },
          {
            'Vantagem': 'Memória fixada',
            'O que significa no uso real': 'Os personagens devem lembrar os detalhes que você fixa.',
            'Limitação / ressalva': 'Não há números publicados sobre tamanho ou precisão da memória.',
          },
          {
            'Vantagem': 'Grátis para começar',
            'O que significa no uso real': 'Baixe e experimente sem custo.',
            'Limitação / ressalva': 'Pro e pacotes de gemas custam à parte; o que liberam não é descrito.',
          },
          {
            'Vantagem': 'Atualizações frequentes',
            'O que significa no uso real': 'O histórico mostra versões frequentes de abril a 24 de dezembro de 2026.',
            'Limitação / ressalva': 'As versões 1.32.0 e 1.33.0 detalhavam mudanças; as demais versões recentes trazem só «Bug fixes and performance improvements».',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve versus alternativas',
        columns: ['App', 'Plataformas', 'Preço e licença', 'Onde roda', 'Diferença principal'],
        rows: [
          {
            'App': 'Swerve',
            'Plataformas': 'iPhone, Android',
            'Preço e licença': 'Freemium, nenhum repositório público encontrado',
            'Onde roda': 'Serviço na nuvem do desenvolvedor',
            'Diferença principal': "Personagens da comunidade prontos; sem versão desktop",
          },
          {
            'App': '[Agnai](/pt/power-local-llm/agnai-review)',
            'Plataformas': 'Web',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Onde roda': 'Interface no navegador, backend de modelo externo',
            'Diferença principal': 'Código aberto; você escolhe o backend do modelo',
          },
          {
            'App': '[RisuAI](/pt/power-local-llm/risuai-review)',
            'Plataformas': 'Web, desktop, celular',
            'Preço e licença': 'Grátis, GPL 3.0',
            'Onde roda': 'Seu backend ou uma API que você fornece',
            'Diferença principal': 'Código aberto e multiplataforma; você traz o modelo',
          },
          {
            'App': '[Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay)',
            'Plataformas': 'Mac, Windows',
            'Preço e licença': 'Freemium, nenhum repositório público encontrado',
            'Onde roda': 'No seu próprio computador',
            'Diferença principal': 'Personagens rodam localmente; só desktop',
          },
        ],
        note: 'Detalhes de plataforma, preço e recursos de apps de terceiros mudam com frequência. Confira as informações atuais na página de cada app antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o Swerve serve',
        items: [
          '**Adultos que querem personagens prontos no celular.** A biblioteca de mais de 500.000 personagens citada na página evita montar um elenco do zero.',
          '**Jogadores de histórias que gostam de conduzir.** Ramificar, editar e a memória fixada dão controle sobre cada cena.',
          '**Quem se sente à vontade com um serviço na nuvem.** Nada na página promete uso offline ou no dispositivo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o Swerve não serve',
        items: [
          "**Qualquer pessoa que precise de chat offline ou no dispositivo.** O [Backyard AI](/pt/power-local-llm/backyard-ai-review-local-roleplay) executava personagens no seu próprio computador, mas foi encerrado; veja [RisuAI](/pt/power-local-llm/risuai-review) para opções open source.",
          "**Usuários de Mac ou Windows.** Só existem apps para iPhone e Android; o [RisuAI](/pt/power-local-llm/risuai-review) cobre web, desktop e celular.",
          '**Quem precisa de código aberto ou de privacidade rigorosa.** Nenhum repositório público foi encontrado; leia primeiro o aviso em «Preços, privacidade e dados».',
          '**Menores de 18 anos.** O app é classificado e destinado a adultos.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Swerve funciona offline?',
            a: 'A página, o site e o aviso de privacidade não documentam nenhum modo offline ou no dispositivo, e a biblioteca de personagens da comunidade indica um serviço online.',
          },
          {
            q: 'O Swerve Pro é uma assinatura?',
            a: "A página não diz. Os termos informam cobrança mensal, cancelamento pela loja onde você assinou (Apple ou Google Play) e que todas as vendas são finais.",
          },
          {
            q: 'Posso excluir minha conta do Swerve e meus dados?',
            a: 'O site tem link para uma página de exclusão de conta, e o aviso diz que os dados são desativados ou excluídos após o encerramento da conta, com alguns mantidos para prevenir fraudes e por motivos legais.',
          },
          {
            q: 'O Swerve AI é seguro?',
            a: 'Esta análise não testou o app, então não avalia a segurança dele. As páginas do próprio desenvolvedor documentam um limite de idade de 18+, um Safety Center que descreve a detecção automática de conteúdo de automutilação e um aviso de privacidade que descreve compartilhamento com redes de publicidade; leia o aviso antes de informar dados pessoais.',
          },
          {
            q: 'O Swerve AI lê meus chats?',
            a: 'Nem o aviso de privacidade nem os termos dizem se funcionários, criadores de personagens ou outros usuários podem ler seus chats. Os termos afirmam que o Swerve não tem obrigação de monitorar as contribuições dos usuários, e o Safety Center diz que as mensagens são analisadas automaticamente para detectar automutilação. Para uma resposta definitiva, escreva para [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: 'O Swerve AI é grátis?',
            a: 'O download é gratuito e a App Store lista compras no app: Pro, Swerve Lite e pacotes de gemas. A página não diz quais recursos exigem compra, e esta análise não testou o nível gratuito.',
          },
          {
            q: "O Swerve AI está no Android e na web?",
            a: "No Android, sim: o desenvolvedor aponta sua [página no Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) como o único download oficial para Android e não distribui arquivos APK. Ainda não há versão web oficial e, segundo o desenvolvedor, sites que oferecem o Swerve no navegador não são afiliados.",
          },
          {
            q: 'Por que meus chats do Swerve sumiram?',
            a: 'Segundo o FAQ de suporte do desenvolvedor, geralmente é porque você entrou com credenciais diferentes (Apple ou Google) das usadas no cadastro. Saia e entre de novo com as originais, ou abra «Settings → Support Chat» no app.',
          },
          {
            q: 'Qual é a versão mais recente do Swerve e quando foi atualizada?',
            a: 'Os dados de consulta do iTunes da página da App Store mostravam a versão 1.36.0, lançada em 24 de dezembro de 2026, com a nota de versão "Bug fixes and performance improvements". Foram lidos em 24 de dezembro de 2026 e é a versão coberta por esta análise. A atualização mais recente é nova, então o app é mantido ativamente.',
          },
          {
            q: 'O aviso de privacidade do Swerve mudou recentemente?',
            a: 'Sim. O aviso de privacidade em getswerve.com mostra agora 16 de dezembro de 2026 como data da última atualização, mais recente que a versão de 19 de junho de 2026 em que esta análise se baseou no início. Ele continua citando redes de anúncios e plataformas de IA entre os terceiros que recebem dados pessoais e continua sem nomear um provedor de IA. A página da Central de Segurança continua mostrando 12 de dezembro de 2026.',
          },
          {
            q: 'O Swerve AI permite conteúdo NSFW ou tem filtro?',
            a: 'A App Store classifica o Swerve como 18+ e lista conteúdo sexual ou nudez frequentes nos detalhes da classificação etária, enquanto os termos dizem que o app não permite material abertamente sexual ou pornográfico e só admite temas românticos entre personagens adultos se continuarem não explícitos. Esta análise não testou com que rigor isso é aplicado e, por isso, não avalia o filtro.',
          },
          {
            q: 'Quem faz o Swerve e onde fica a empresa?',
            a: 'O Swerve é publicado pela MSPW Labs, Inc. O aviso de privacidade e os termos dão um endereço em Palo Alto, Califórnia, e a página "Sobre" do site cita a Y Combinator. São declarações da própria empresa; esta análise não verificou financiamento nem propriedade.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'No papel, o Swerve combina com adultos usuários de iPhone que querem um grande catálogo de personagens e controle detalhado de histórias interativas, e que aceitam um serviço na nuvem.',
          'As ressalvas são transparência e privacidade: nenhum repositório público foi encontrado, nenhum provedor de IA é citado e o aviso de privacidade descreve compartilhamento com redes de anúncios.',
          "Se você quer personagens no seu próprio hardware, experimente [RisuAI](/pt/power-local-llm/risuai-review) e [Agnai](/pt/power-local-llm/agnai-review) (ambos open source); o [Backyard AI](/pt/power-local-llm/backyard-ai-review-local-roleplay) foi encerrado.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Swerve na App Store](https://apps.apple.com/br/app/swerve-ai-chat-stories/id6754301136) — versão, preço, requisitos, classificação etária, recursos e desenvolvedor.',
          '[Site do Swerve](https://www.getswerve.com/) — a descrição do próprio desenvolvedor e a disponibilidade por plataforma.',
          '[Aviso de privacidade do Swerve](https://www.getswerve.com/privacy) — coleta de dados, compartilhamento com redes de anúncios e retenção.',
          '[Termos e condições do Swerve](https://www.getswerve.com/terms) — limite de idade, política de conteúdo e condições de assinatura.',
          '[Safety Center do Swerve](https://www.getswerve.com/safety) — detecção de automutilação e recursos de ajuda em crise.',
          '[Suporte do Swerve](https://www.getswerve.com/support) — declaração sobre o site oficial, status de Android e web, ajuda com chats que sumiram.',
          '[Página «Sobre» do Swerve](https://www.getswerve.com/about) — empresa, sede e apoio.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          "[Análise do Backyard AI (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay) — serviço encerrado; a análise explica o que aconteceu.",
          '[Análise do RisuAI](/pt/power-local-llm/risuai-review) — um frontend de roleplay de código aberto para web, desktop e celular.',
          '[Análise do Agnai](/pt/power-local-llm/agnai-review) — um frontend de roleplay de código aberto no navegador com cartões de personagem.',
          '[O Local AI App Directory](/pt/directory) — um diretório mais amplo de apps de IA locais e na nuvem, de todas as plataformas.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-ar.webp',
    title: "مراجعة Swerve: دردشة قصص وشخصيات بالذكاء الاصطناعي على iPhone وAndroid",
    seoTitle: "قبل تثبيت Swerve AI: الخصوصية والحد العمري",
    intro:
      'Swerve: AI Chat & Stories تطبيق لأجهزة iPhone وAndroid من MSPW Labs, Inc. للدردشة مع شخصيات الذكاء الاصطناعي ولعب قصص متفرعة. تعرض هذه المراجعة ما توثّقه صفحة App Store والموقع الرسمي وإشعار الخصوصية والشروط، وما تتركه دون ذكر، وكيف يقارن التطبيق بتطبيقات لعب الأدوار التي يمكن تشغيلها على جهازك.',
    metaDescription:
      "يذكر Swerve AI أنه شارك معرّفات مع شبكات إعلانية، ولا يسمّي مزوّدًا للذكاء الاصطناعي. العمر والأسعار وتطبيق أندرويد وبدائل محلية.",
    twitterDescription:
      "يذكر Swerve AI أنه شارك معرّفات مع شبكات إعلانية، ولا يسمّي مزوّدًا للذكاء الاصطناعي. العمر والأسعار وتطبيق أندرويد وبدائل محلية.",
    audience:
      'مستخدمو iPhone الذين يقيّمون تطبيقًا للعب الأدوار والقصص بالذكاء الاصطناعي — يغطي الميزات والأسعار والخصوصية والتصنيف العمري والحدود والبدائل التي تعمل محليًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Swerve',
    targetKeywords: [
      'مراجعة swerve ai',
      'swerve ai chat and stories',
      'تطبيق swerve iphone',
      'mspw labs swerve',
      'تطبيق دردشة شخصيات ذكاء اصطناعي iphone',
      'تطبيق لعب أدوار بالذكاء الاصطناعي ios',
      'خصوصية swerve',
      'بدائل لعب أدوار محلية',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories تطبيق لأجهزة iPhone وAndroid للدردشة مع شخصيات الذكاء الاصطناعي وقصص متفرعة، مجاني التنزيل مع عمليات شراء داخل التطبيق، دون مستودع عام معروف، وهو خدمة إنترنت لا ذكاء اصطناعيًا محليًا.** الإصدار 1.36.0 (24 ديسمبر 2026)، من مصادر عامة ودون اختبار عملي.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق Swerve التثبيت للدردشة مع شخصيات الذكاء الاصطناعي ولعب القصص على iPhone؟',
        answer:
          'ربما، إذا كنت تريد مكتبة كبيرة من الشخصيات الجاهزة وأدوات تحكم في القصة داخل تطبيق للجوال وتقبل خدمة عبر الإنترنت. وإذا كنت تفضّل شخصيات تعمل على جهازك، أو إشعار خصوصية بلا مشاركة مع شبكات الإعلانات، فراجع البدائل المحلية أدناه.',
        bullets: [
          'بحسب صفحة App Store، أكثر من 500,000 شخصية أنشأها المجتمع، إضافة إلى شخصياتك العامة أو الخاصة.',
          'أدوات التحكم في القصة: مشاهد متعددة الشخصيات وشخصيات مستخدم وذاكرة مثبّتة والسحب للتبديل والتعديل والتفرّع من أي رسالة.',
          'التنزيل مجاني؛ أما مستوى Pro وحزم الجواهر فهي مشتريات داخل التطبيق.',
          'يقول إشعار الخصوصية إن المعرّفات والنشاط على الإنترنت بيعت أو شوركت مع شبكات الإعلانات خلال آخر 12 شهرًا.',
          "يتوفّر تطبيق Android على Google Play، أما نسخة الويب فعبر قائمة انتظار فقط.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' }, { label: "قبل أن تثبّت Swerve", anchor: 'before-you-install' },
      { label: 'الحصول على Swerve', anchor: 'get-it' },
      { label: 'Swerve في لمحة', anchor: 'at-a-glance' },
      { label: 'ما هو Swerve', anchor: 'what-is-swerve' },
      { label: 'الميزات', anchor: 'features' },
      { label: 'الأسعار والخصوصية والبيانات', anchor: 'privacy' },
      { label: 'التصنيف العمري والمحتوى', anchor: 'age-content' },
      { label: 'المزايا والقيود', anchor: 'tradeoffs' },
      { label: 'Swerve مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'لمن يناسب Swerve', anchor: 'who-should-use' },
      { label: 'لمن لا يناسب Swerve', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Swerve من MSPW Labs, Inc. تطبيق لأجهزة iPhone وAndroid بنموذج فريميوم للدردشة مع شخصيات الذكاء الاصطناعي ولعب قصص متفرعة.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّله محرك قصص للجوال مع كتالوج كبير من الشخصيات: تكتب ما تفعله شخصيتك فيرد طاقم الذكاء الاصطناعي.',
          },
        ],
        items: [
          'الإصدار الذي تغطيه المراجعة: 1.36.0 كما يظهر في [صفحة App Store](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136).',
          'مكان التشغيل: لا تذكر الصفحة ولا الموقع ولا الإشعار أي نموذج ذكاء اصطناعي أو مضيفًا، ولا يوجد وضع على الجهاز موثّق.',
          'العمر: مصنّف +18 في App Store، وتذكر تفاصيل التصنيف محتوى جنسيًا أو عريًا متكررًا.',
          'اللغة: الصفحة متوفرة بالإنجليزية فقط.',
          'الانفتاح: لا يوجد شيفرة عامة معروفة؛ ولم يُعثر على مستودع عام.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"قبل أن تثبّت Swerve","content":"**Swerve خدمة عبر الإنترنت للبالغين، ويذكر إشعار الخصوصية الخاص به مشاركة بيانات مع شبكات إعلانية.**","items":["ما لا يقوله العنوان: يذكر [إشعار الخصوصية](https://www.getswerve.com/privacy) أن المعرّفات ونشاط الإنترنت بيعت أو شوركت مع شبكات إعلانية خلال الأشهر الاثني عشر الماضية، ولا يسمّي أي مزوّد للذكاء الاصطناعي.","العمر: تشترط الشروط 18 عامًا على الأقل ويصنّفه App Store بـ18+، لكن [صفحة Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) أظهرت عند قراءتها تصنيف Teen وإعلانات.","احذر: تذكر [صفحة الدعم](https://www.getswerve.com/support) أن Google Play هو المصدر الوحيد لنسخة أندرويد، ويحذّر المطوّر من التطبيقات المقلّدة. ولا تسمح [إرشادات المحتوى](https://www.getswerve.com/content-guidelines) بالمحتوى الصريح.","بدائل تعمل على إعدادك الخاص: [RisuAI](/ar/power-local-llm/risuai-review) و[Agnai](/ar/power-local-llm/agnai-review)، وكلاهما مفتوح المصدر.","ما تضيفه هذه الصفحة: سعر كل نوع شراء، وإشعار البيانات بلغة واضحة، ومقارنة الميزات، بعد مراجعتها في مصادر عامة."],"note":"قُرئ في 24 ديسمبر 2026 في المتاجر الأمريكية؛ لم تثبّت PromptQuorum تطبيق Swerve ولم تختبره."},
      getItSwerve: {
        id: 'get-it',
        title: 'الحصول على Swerve',
        content: [
          "**يُوزَّع Swerve عبر متجر Apple App Store وGoogle Play.** حجم التنزيل على iPhone 127.5 MB، والتطبيقان مجانيان مع مشتريات داخل التطبيق.",
        ],
        columns: ['القناة', 'الحصول عليه'],
        rows: [
          {
            'القناة': 'Apple App Store',
            'الحصول عليه': '[Swerve في App Store](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)',
          },
          {
            'القناة': 'الموقع',
            'الحصول عليه': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            'القناة': 'الخصوصية',
            'الحصول عليه': '[إشعار خصوصية Swerve](https://www.getswerve.com/privacy)',
          },
          {
            'القناة': 'الشروط',
            'الحصول عليه': '[شروط Swerve وأحكامه](https://www.getswerve.com/terms)',
          },
        ],
        note: "تطبيق Android متاح على [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve)، ولا تزال نسخة الويب [قائمة انتظار](https://www.getswerve.com/android). لم يُعثر على مستودع عام للشيفرة المصدرية.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve في لمحة',
        columns: ['الخاصية', 'Swerve'],
        rows: [
          { 'الخاصية': 'المنصة', 'Swerve': 'iPhone (iOS 18.0+)، Android' },
          { 'الخاصية': 'السعر', 'Swerve': 'مجاني مع مشتريات داخل التطبيق' },
          { 'الخاصية': 'الترخيص', 'Swerve': 'لم يُعثر على مستودع عام' },
          { 'الخاصية': 'يعمل دون إنترنت', 'Swerve': 'لا يوجد وضع على الجهاز موثّق' },
          { 'الخاصية': 'دردشات جماعية', 'Swerve': 'نعم، عدة شخصيات في القصة' },
          { 'الخاصية': 'كتب المعلومات / world info', 'Swerve': 'غير مذكورة في الصفحة' },
          { 'الخاصية': 'التصنيف العمري', 'Swerve': '+18' },
          { 'الخاصية': 'الإصدار / آخر تحديث', 'Swerve': '1.36.0 / 24 ديسمبر 2026' },
          { 'الخاصية': 'تقييم المتجر', 'Swerve': '4.7 من 5، عشرات الآلاف من التقييمات (App Store الأمريكي)' },
          { 'الخاصية': 'لغة الواجهة', 'Swerve': 'الإنجليزية' },
        ],
        note: 'تتبع الخصائص مقارنة لعب الأدوار في Local AI App Directory. وهي مأخوذة من صفحة App Store والموقع الرسمي اللذين لا يغطيان كل الميزات.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'ما هو Swerve',
        content: [
          '**Swerve تطبيق دردشة للخيال التفاعلي: «تلعب القصص بكلماتك أنت» فتستجيب شخصيات الذكاء الاصطناعي.** تصف الصفحة أكثر من 500,000 شخصية أنشأها المجتمع في أنواع مثل الرومانسية والدراما والأنمي والفانتازيا.',
          'ينشره MSPW Labs, Inc.، وهي شركة أمريكية. ويصف الموقع getswerve.com بأنه «الموقع الرسمي الوحيد لـ Swerve AI»، لذا تعامل مع التطبيقات والمواقع المشابهة في الاسم على أنها منتجات مختلفة. وفق بيانات استعلام App Store من Apple صدر الإصدار الأول في 16 نوفمبر 2025، ويصف الموقع الشركة بأنها شركة مسجلة في ولاية ديلاوير ومقرها بالو ألتو وبدعم من Y Combinator.',
          'تعتمد هذه المراجعة على الصفحة والموقع وإشعار الخصوصية والشروط فقط، ولا تتضمن اختبارًا عمليًا، لذلك لا تُقيَّم هنا جودة الإجابات أو موثوقية الذاكرة أو الإشراف على المحتوى أو السرعة.',
        ],
      },
      features: {
        id: 'features',
        title: 'الميزات',
        content: [
          '**يجمع التطبيق بين كتالوج شخصيات وتحكم دقيق في كل قصة.** كل ما يلي مأخوذ من صفحة App Store.',
        ],
        items: [
          '**الشخصيات.** تصفّح شخصيات المجتمع أو أنشئ شخصياتك وشاركها علنًا أو أبقها خاصة.',
          '**أوضاع القصة.** دردش فرديًا أو أدخل عدة شخصيات في القصة نفسها، والعب بدور أي شخصية عبر شخصيات المستخدم.',
          '**الذاكرة.** ثبّت التفاصيل التي ينبغي أن تتذكرها الشخصيات.',
          '**التحكم.** اطلب ردًا آخر أو عدّل الرسائل أو ابدأ مسارًا جديدًا من أي رسالة. يضيف الإصدار 1.32.0 مسودات تلقائية ومعاينة للتراجع تعرض عدد الرسائل التي ستُحذف. ثم أضاف الإصدار 1.33.0 بحثًا في شخصياتك وشخصيات المستخدم والإشارات المرجعية من الملف الشخصي، مع خيارات لتخطيط الدردشة والخط في الإعدادات.',
          '**المجتمع.** تتضمن الصفحة رابطًا إلى مجتمع Discord.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأسعار والخصوصية والبيانات',
        content: [
          '**تنزيل Swerve مجاني مع مشتريات داخل التطبيق لمستوى Pro وحزم الجواهر، ولمستوى Swerve Lite في بعض المتاجر.** في متجر الولايات المتحدة يبلغ سعر Pro ‏$12.49 وتبدأ حزم الجواهر من $2.49. لا توضح الصفحة ما الذي يفتحه Pro أو الجواهر، لذا راجع شاشة الدفع في التطبيق أولًا.',
          '**وفق إشعار الخصوصية الذي حُدّث آخر مرة في 16 ديسمبر 2026، يجمع Swerve الأسماء وعناوين البريد الإلكتروني وأسماء المستخدمين، إضافة إلى عنوان IP ومعرّفات الجهاز والتطبيق ونشاط التطبيق وتقارير الأعطال.** تمر المدفوعات عبر Apple وRevenueCat، وقد يؤدي تسجيل الدخول عبر Facebook أو X إلى مشاركة بيانات الملف الشخصي مثل الاسم والبريد وقائمة الأصدقاء والصورة.',
          '**ويقول الإشعار أيضًا إن المعرّفات والنشاط على الإنترنت بيعت أو شوركت مع شبكات الإعلانات خلال آخر 12 شهرًا، وتدرج بطاقة App Store معرّفات تُستخدم لتتبعك عبر تطبيقات ومواقع شركات أخرى.** لا يسمّي الإشعار أي مزوّد للذكاء الاصطناعي، ويذكر «منصات الذكاء الاصطناعي» فقط كفئة من المستلمين، ولا يوضح هل تُستخدم المحادثات لتدريب النماذج. هذه تصريحات المطوّر نفسه، ولم تفحص هذه المراجعة حركة الشبكة.',
          '**تُدرج نسخة الإشعار المؤرخة 16 ديسمبر 2026 أيضًا بيانات الموقع الجغرافي والمعلومات الصوتية والإلكترونية والمرئية أو المشابهة ضمن فئات البيانات الشخصية التي تقول الشركة إنها كشفت عنها لأطراف ثالثة لأغراض تجارية خلال الاثني عشر شهرًا السابقة.** لا يوضح الإشعار ما إذا كان التطبيق يجمع الموقع الدقيق أو تسجيلات؛ راسل [support@getswerve.com](mailto:support@getswerve.com) إذا كان هذا يهمك. لم تفحص هذه المراجعة حركة الشبكة.',
          '**تقول صفحة Safety Center لدى المطوّر، وآخر تحديث لها 12 ديسمبر 2026، إن Swerve تستخدم تصنيفًا قائمًا على الذكاء الاصطناعي لاكتشاف محتوى إيذاء النفس في الرسائل لحظيًا، وتمنع رد الشخصية على الرسالة المُعلَّمة، وتعرض موارد المساعدة في الأزمات.** هذا وصف المطوّر نفسه، ولم تختبر هذه المراجعة سلوك التطبيق فعليًا.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: 'التصنيف العمري والمحتوى',
        content: [
          '**Swerve موجّه للبالغين: تصنيفه في App Store هو +18 وتقول الشروط إن الخدمات مخصصة للمستخدمين الذين لا تقل أعمارهم عن 18 عامًا.** تذكر تفاصيل التصنيف ألفاظًا نابية ومحتوى جنسيًا أو عريًا متكررًا، بينما لا تسمح سياسة المحتوى في الشروط بالموضوعات الرومانسية بين الشخصيات البالغة إلا إذا كانت غير صريحة. لم تختبر هذه المراجعة كيف يشرف التطبيق على المحتوى.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المزايا والقيود',
        columns: ['الميزة', 'ما تعنيه في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'مكتبة شخصيات كبيرة',
            'ما تعنيه في الاستخدام الفعلي': 'أكثر من 500,000 شخصية من المجتمع بحسب الصفحة للبدء بها.',
            'القيد / التحفظ': 'تختلف الجودة والإشراف من شخصية لأخرى، ولم تُختبر أي منها هنا.',
          },
          {
            'الميزة': 'التحكم في القصة',
            'ما تعنيه في الاستخدام الفعلي': 'السحب والتعديل والتفرّع والتراجع في أي رسالة.',
            'القيد / التحفظ': 'المسودات ومعاينة التراجع جديدتان في الإصدار 1.32.0.',
          },
          {
            'الميزة': 'ذاكرة مثبّتة',
            'ما تعنيه في الاستخدام الفعلي': 'يُطلب من الشخصيات تذكّر التفاصيل التي تثبّتها.',
            'القيد / التحفظ': 'لا تُنشر أرقام عن حجم الذاكرة أو دقتها.',
          },
          {
            'الميزة': 'مجاني للبدء',
            'ما تعنيه في الاستخدام الفعلي': 'نزّل التطبيق وجرّبه دون تكلفة.',
            'القيد / التحفظ': 'Pro وحزم الجواهر بتكلفة إضافية ولا يُوصف ما تفتحه.',
          },
          {
            'الميزة': 'تحديثات متكررة',
            'ما تعنيه في الاستخدام الفعلي': 'يُظهر سجل الإصدارات إصدارات متكررة من أبريل حتى 24 ديسمبر 2026.',
            'القيد / التحفظ': 'ذكر الإصداران 1.32.0 و1.33.0 تغييرات محددة؛ أما بقية الإصدارات الأخيرة فتكتفي بعبارة «Bug fixes and performance improvements».',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر والترخيص', 'مكان التشغيل', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': 'Swerve',
            'المنصات': 'iPhone, Android',
            'السعر والترخيص': 'فريميوم، لم يُعثر على مستودع عام',
            'مكان التشغيل': 'خدمة سحابية للمطوّر',
            'الفرق الأساسي': "شخصيات مجتمع جاهزة؛ لا توجد نسخة سطح مكتب",
          },
          {
            'التطبيق': '[Agnai](/ar/power-local-llm/agnai-review)',
            'المنصات': 'الويب',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'مكان التشغيل': 'واجهة متصفح مع خلفية نموذج خارجية',
            'الفرق الأساسي': 'مفتوح المصدر؛ تختار خلفية النموذج بنفسك',
          },
          {
            'التطبيق': '[RisuAI](/ar/power-local-llm/risuai-review)',
            'المنصات': 'الويب وسطح المكتب والجوال',
            'السعر والترخيص': 'مجاني، GPL 3.0',
            'مكان التشغيل': 'خلفيتك أو واجهة API توفرها',
            'الفرق الأساسي': 'مفتوح المصدر ومتعدد المنصات؛ تحضر نموذجك بنفسك',
          },
          {
            'التطبيق': '[Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay)',
            'المنصات': 'Mac وWindows',
            'السعر والترخيص': 'فريميوم، لم يُعثر على مستودع عام',
            'مكان التشغيل': 'على حاسوبك',
            'الفرق الأساسي': 'تعمل الشخصيات محليًا؛ سطح المكتب فقط',
          },
        ],
        note: 'تتغير تفاصيل المنصات والأسعار والميزات للتطبيقات الخارجية كثيرًا. تحقق من التفاصيل الحالية في صفحة كل تطبيق قبل أن تقرر.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب Swerve',
        items: [
          '**البالغون الذين يريدون شخصيات جاهزة على الجوال.** توفّر المكتبة التي تذكر الصفحة أنها تضم أكثر من 500,000 شخصية عناء بناء طاقم من الصفر.',
          '**لاعبو القصص الذين يحبون توجيه الأحداث.** يمنحك التفرّع والتعديل والذاكرة المثبّتة تحكمًا في كل مشهد.',
          '**من يرتاح لخدمة سحابية.** لا شيء في الصفحة يعد بالاستخدام دون إنترنت أو على الجهاز.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب Swerve',
        items: [
          "**أي شخص يحتاج إلى دردشة دون اتصال أو على الجهاز.** كان [Backyard AI](/ar/power-local-llm/backyard-ai-review-local-roleplay) يشغّل الشخصيات على حاسوبك لكنه توقف؛ راجع [RisuAI](/ar/power-local-llm/risuai-review) لخيارات مفتوحة المصدر.",
          "**مستخدمو Mac أو Windows.** لا توجد سوى تطبيقي iPhone وAndroid؛ ويغطي [RisuAI](/ar/power-local-llm/risuai-review) الويب وسطح المكتب والجوال.",
          '**من يحتاج إلى مصدر مفتوح أو خصوصية صارمة.** لم يُعثر على مستودع عام؛ اقرأ أولًا الإشعار تحت «الأسعار والخصوصية والبيانات».',
          '**من هم دون 18 عامًا.** التطبيق مصنّف للبالغين وموجّه لهم.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Swerve دون إنترنت؟',
            a: 'لا توثّق الصفحة ولا الموقع ولا إشعار الخصوصية أي وضع دون إنترنت أو على الجهاز، وتشير مكتبة شخصيات المجتمع إلى أنه خدمة عبر الإنترنت.',
          },
          {
            q: 'هل Swerve Pro اشتراك؟',
            a: "لا تذكر الصفحة ذلك. تنص الشروط على فوترة شهرية، والإلغاء من المتجر الذي اشتركت عبره (Apple أو Google Play)، وأن جميع المبيعات نهائية.",
          },
          {
            q: 'هل يمكنني حذف حسابي وبياناتي في Swerve؟',
            a: 'يتضمن الموقع رابطًا إلى صفحة حذف الحساب، ويقول الإشعار إن البيانات تُعطَّل أو تُحذف بعد إنهاء الحساب، مع الاحتفاظ ببعضها لمنع الاحتيال ولأسباب قانونية.',
          },
          {
            q: 'هل تطبيق Swerve AI آمن؟',
            a: 'لم تختبر هذه المراجعة التطبيق، لذلك لا تقيّم أمانه. توثّق صفحات المطوّر نفسه حدًّا عمريًا +18، ومركز Safety Center يصف الكشف التلقائي عن محتوى إيذاء النفس، وإشعار خصوصية يصف المشاركة مع شبكات الإعلانات؛ اقرأ الإشعار قبل مشاركة بياناتك الشخصية.',
          },
          {
            q: 'هل يقرأ Swerve AI محادثاتي؟',
            a: 'لا يذكر إشعار الخصوصية ولا الشروط ما إذا كان بإمكان الموظفين أو منشئي الشخصيات أو مستخدمين آخرين قراءة محادثاتك. تنص الشروط على أن Swerve غير ملزمة بمراقبة مساهمات المستخدمين، ويقول Safety Center إن الرسائل تُفحص تلقائيًا بحثًا عن محتوى إيذاء النفس. للحصول على إجابة قاطعة راسل [support@getswerve.com](mailto:support@getswerve.com).',
          },
          {
            q: 'هل Swerve AI مجاني؟',
            a: 'التنزيل مجاني، ويعرض App Store مشتريات داخل التطبيق: Pro وSwerve Lite وحزم الجواهر. لا تذكر الصفحة أي الميزات تتطلب شراءً، ولم تختبر هذه المراجعة المستوى المجاني.',
          },
          {
            q: "هل يتوفّر Swerve AI على أندرويد والويب؟",
            a: "على أندرويد، نعم: يربط المطوّر [صفحته على Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve) بوصفها التنزيل الرسمي الوحيد لأندرويد ولا يوزّع ملفات APK. لا توجد بعد نسخة ويب رسمية، ويقول المطوّر إن المواقع التي تعرض Swerve في المتصفح لا صلة لها به.",
          },
          {
            q: 'لماذا اختفت محادثاتي في Swerve؟',
            a: 'يقول قسم الأسئلة الشائعة في صفحة الدعم لدى المطوّر إن السبب عادةً هو تسجيل الدخول ببيانات مختلفة (Apple أو Google) عن تلك المستخدمة عند التسجيل. سجّل الخروج ثم ادخل بالبيانات الأصلية، أو افتح Support Chat من Settings داخل التطبيق.',
          },
          {
            q: 'ما أحدث إصدار من Swerve ومتى جرى تحديثه؟',
            a: 'أظهرت بيانات بحث iTunes الخاصة بصفحة App Store الإصدار 1.36.0 الذي صدر في 24 ديسمبر 2026، مع ملاحظة الإصدار "Bug fixes and performance improvements". قُرئت هذه البيانات في 24 ديسمبر 2026، وهذا هو الإصدار الذي تغطيه المراجعة. أحدث تحديث حديث العهد، أي أن التطبيق يُصان بنشاط.',
          },
          {
            q: 'هل تغيّر إشعار الخصوصية في Swerve مؤخرًا؟',
            a: 'نعم. يعرض إشعار الخصوصية في getswerve.com الآن تاريخ آخر تحديث هو 16 ديسمبر 2026، وهو أحدث من نسخة 19 يونيو 2026 التي استندت إليها هذه المراجعة في البداية. ما زال يذكر شبكات الإعلانات ومنصات الذكاء الاصطناعي ضمن الأطراف الثالثة التي تتلقى البيانات الشخصية، وما زال لا يسمّي أي مزوّد للذكاء الاصطناعي. وما زالت صفحة مركز الأمان تعرض 12 ديسمبر 2026.',
          },
          {
            q: 'هل يسمح Swerve AI بمحتوى NSFW أو لديه مرشّح؟',
            a: 'يصنّف App Store تطبيق Swerve بأنه 18+ ويذكر في تفاصيل التصنيف العمري محتوى جنسيًا أو عريًا متكررًا، بينما تقول الشروط إن التطبيق لا يسمح بالمواد الجنسية الصريحة أو الإباحية، ولا يقبل المواضيع الرومانسية بين الشخصيات البالغة إلا إذا بقيت غير صريحة. لم تختبر هذه المراجعة مدى صرامة تطبيق ذلك، ولذلك لا تقيّم المرشّح.',
          },
          {
            q: 'من يصنع Swerve وأين مقر الشركة؟',
            a: 'يصدر Swerve عن MSPW Labs, Inc. يذكر إشعار الخصوصية والشروط عنوانًا في بالو ألتو بولاية كاليفورنيا، وتذكر صفحة "من نحن" في الموقع Y Combinator. هذه تصريحات الشركة نفسها؛ ولم تتحقق هذه المراجعة من التمويل أو الملكية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يناسب Swerve نظريًا مستخدمي iPhone البالغين الذين يريدون كتالوج شخصيات كبيرًا وتحكمًا دقيقًا في القصص التفاعلية ويرتاحون لخدمة سحابية.',
          'التحفظات تتعلق بالشفافية والخصوصية: لم يُعثر على مستودع عام، ولا يسمّي أي مزوّد للذكاء الاصطناعي، ويصف إشعار خصوصيته مشاركة مع شبكات الإعلانات.',
          "إذا كنت تريد الشخصيات على جهازك الخاص فجرّب [RisuAI](/ar/power-local-llm/risuai-review) و[Agnai](/ar/power-local-llm/agnai-review) (كلاهما مفتوح المصدر)؛ أما [Backyard AI](/ar/power-local-llm/backyard-ai-review-local-roleplay) فقد توقف.",
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Swerve في App Store](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136) — الإصدار والسعر والمتطلبات والتصنيف العمري والميزات والمطوّر.',
          '[موقع Swerve](https://www.getswerve.com/) — وصف المطوّر نفسه وتوفر المنصات.',
          '[إشعار خصوصية Swerve](https://www.getswerve.com/privacy) — جمع البيانات والمشاركة مع شبكات الإعلانات والاحتفاظ.',
          '[شروط Swerve وأحكامه](https://www.getswerve.com/terms) — الحد الأدنى للعمر وسياسة المحتوى وشروط الاشتراك.',
          '[Swerve Safety Center](https://www.getswerve.com/safety) — اكتشاف إيذاء النفس وموارد المساعدة في الأزمات.',
          '[دعم Swerve](https://www.getswerve.com/support) — بيان الموقع الرسمي وحالة أندرويد والويب والمساعدة عند اختفاء المحادثات.',
          '[صفحة «من نحن» في Swerve](https://www.getswerve.com/about) — الشركة ومقرها والجهة الداعمة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          "[مراجعة Backyard AI (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay) — توقفت الخدمة؛ وتشرح المراجعة ما حدث.",
          '[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار مفتوحة المصدر للويب وسطح المكتب والجوال.',
          '[مراجعة Agnai](/ar/power-local-llm/agnai-review) — واجهة لعب أدوار مفتوحة المصدر في المتصفح مع بطاقات شخصيات.',
          '[Local AI App Directory](/ar/directory) — دليل أوسع لتطبيقات الذكاء الاصطناعي المحلية والسحابية على مختلف المنصات.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-24',
    next_refresh_due: '2027-05-02',
    theme: 'Creative & Roleplay',
    heroImage: '/images/swerve-ai-review-hero-ko.webp',
    title: "Swerve 리뷰: iPhone·Android용 AI 스토리·캐릭터 채팅 앱",
    seoTitle: "Swerve AI 설치 전 확인: 개인정보와 연령 제한",
    intro:
      'Swerve: AI Chat & Stories는 MSPW Labs, Inc.가 만든 iPhone·Android 앱으로, AI 캐릭터와 채팅하고 분기형 스토리를 즐길 수 있습니다. 이 리뷰는 App Store 페이지, 공식 웹사이트, 개인정보 고지, 약관이 밝히는 내용과 밝히지 않는 내용, 그리고 자신의 하드웨어에서 실행할 수 있는 롤플레이 앱과의 비교를 다룹니다.',
    metaDescription:
      "Swerve AI는 식별자를 광고 네트워크와 공유했다고 고지하며 AI 제공업체는 밝히지 않습니다. 연령 등급, 가격, Android 앱, 대안을 안내합니다.",
    twitterDescription:
      "Swerve AI는 식별자를 광고 네트워크와 공유했다고 고지하며 AI 제공업체는 밝히지 않습니다. 연령 등급, 가격, Android 앱, 대안을 안내합니다.",
    audience:
      'AI 롤플레이·스토리 앱을 고민하는 iPhone 사용자를 위한 글입니다. 기능, 가격, 개인정보, 연령 등급, 한계, 로컬에서 실행되는 대안을 다룹니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Swerve 리뷰',
    targetKeywords: [
      'swerve ai 리뷰',
      'swerve ai chat and stories',
      'swerve 앱 iphone',
      'mspw labs swerve',
      'ai 캐릭터 채팅 앱 iphone',
      'ai 롤플레이 앱 ios',
      'swerve 개인정보',
      '로컬 롤플레이 대안',
    ],
    current_hardware_mentioned: ['iPhone'],
    leadAnswerBlock:
      '**Swerve: AI Chat & Stories는 AI 캐릭터와 채팅하고 분기형 스토리를 즐기는 iPhone·Android 앱으로, 무료로 내려받을 수 있고 앱 내 구매가 있으며 공개 저장소는 찾지 못했습니다. 로컬 AI 앱이 아니라 온라인 서비스입니다.** iOS 18.0 이상이 필요하며, 이 리뷰는 버전 1.36.0(2026년 12월 24일 업데이트)을 공개 자료만으로 다루고 직접 사용해 본 결과는 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: 'iPhone에서 AI 캐릭터 채팅과 스토리를 즐기려면 Swerve를 설치할 만한가요?',
        answer:
          '모바일 앱에서 준비된 캐릭터 라이브러리와 스토리 제어 기능을 쓰고 싶고 온라인 서비스를 받아들일 수 있다면 고려해 볼 만합니다. 자신의 하드웨어에서 실행되는 캐릭터나 광고 네트워크 공유가 없는 개인정보 고지를 원한다면 아래의 로컬 대안을 확인하십시오.',
        bullets: [
          'App Store 페이지에 따르면 커뮤니티가 만든 캐릭터 50만 개 이상이며, 직접 만든 캐릭터도 공개 또는 비공개로 둘 수 있습니다.',
          '스토리 제어: 다중 캐릭터 장면, 페르소나, 고정 메모리, 스와이프, 편집, 임의 메시지에서 분기.',
          '다운로드는 무료이며 Pro 등급과 젬 패키지는 인앱 결제입니다.',
          '개인정보 고지에 따르면 식별자와 인터넷 활동이 지난 12개월 동안 광고 네트워크에 판매되거나 공유되었습니다.',
          "Android 앱은 Google Play에 있고, 웹 버전은 대기자 명단만 운영합니다.",
        ],
        updatedDate: '2026-12-24',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' }, { label: "Swerve를 설치하기 전에", anchor: 'before-you-install' },
      { label: 'Swerve 받기', anchor: 'get-it' },
      { label: 'Swerve 한눈에 보기', anchor: 'at-a-glance' },
      { label: 'Swerve란', anchor: 'what-is-swerve' },
      { label: '기능', anchor: 'features' },
      { label: '가격, 개인정보 및 데이터', anchor: 'privacy' },
      { label: '연령 등급과 콘텐츠', anchor: 'age-content' },
      { label: '장점과 한계', anchor: 'tradeoffs' },
      { label: 'Swerve와 대안 비교', anchor: 'vs-alternatives' },
      { label: 'Swerve가 적합한 사용자', anchor: 'who-should-use' },
      { label: 'Swerve가 적합하지 않은 사용자', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'MSPW Labs, Inc.의 Swerve는 AI 캐릭터와 채팅하고 분기형 스토리를 즐기는, 무료로 내려받아 인앱 결제로 확장하는(부분 유료) iPhone·Android 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '대규모 캐릭터 카탈로그를 갖춘 모바일 스토리 엔진이라고 생각하시면 됩니다. 캐릭터가 하는 행동을 입력하면 AI 출연진이 응답합니다.',
          },
        ],
        items: [
          '리뷰 대상 버전: 1.36.0이며 [App Store 페이지](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)에 표시된 버전입니다.',
          '실행 위치: 페이지, 웹사이트, 고지 어디에도 AI 모델이나 호스트가 명시되어 있지 않으며 온디바이스 모드도 문서화되어 있지 않습니다.',
          '연령: App Store에서 18+로 분류되며, 연령 등급 상세에 빈번한 성적 콘텐츠 또는 노출이 명시되어 있습니다.',
          '언어: 페이지는 영어로만 제공됩니다.',
          '공개성: 공개된 소스 코드는 확인되지 않았으며 공개 저장소는 찾지 못했습니다.',
        ],
      },
      beforeYouInstall: {"id":"before-you-install","title":"Swerve를 설치하기 전에","content":"**Swerve는 성인용 온라인 서비스이며, 자체 개인정보 고지에 광고 네트워크와의 데이터 공유가 적혀 있습니다.**","items":["제목에 드러나지 않는 점: [개인정보 고지](https://www.getswerve.com/privacy)에 따르면 지난 12개월 동안 식별자와 인터넷 활동이 광고 네트워크에 판매되거나 공유되었습니다. AI 제공업체는 밝히지 않습니다.","연령: 약관은 만 18세 이상을 요구하고 App Store는 18+로 분류하지만, 확인 당시 [Google Play 페이지](https://play.google.com/store/apps/details?id=com.mspwl.swerve)에는 ‘Teen’ 등급과 광고 포함이 표시되었습니다.","주의: [지원 페이지](https://www.getswerve.com/support)에 따르면 Android는 Google Play가 유일한 공식 경로이며, 개발사는 유사 앱과 사이트를 경고합니다. [콘텐츠 가이드라인](https://www.getswerve.com/content-guidelines)은 노골적인 콘텐츠를 허용하지 않습니다.","직접 구성해 쓰는 대안: 오픈소스인 [RisuAI](/ko/power-local-llm/risuai-review)와 [Agnai](/ko/power-local-llm/agnai-review)입니다.","이 페이지가 더하는 것: 결제 유형별 가격, 데이터 고지의 쉬운 설명, 기능 비교를 공개 자료로 확인했습니다."],"note":"2026년 12월 24일 미국 스토어에서 확인. PromptQuorum은 Swerve를 설치하거나 테스트하지 않았습니다."},
      getItSwerve: {
        id: 'get-it',
        title: 'Swerve 받기',
        content: [
          "**Swerve는 Apple App Store와 Google Play를 통해 배포됩니다.** iPhone 다운로드 크기는 127.5 MB이며, 두 앱 모두 무료이고 인앱 결제가 있습니다.",
        ],
        columns: ['채널', '받는 곳'],
        rows: [
          {
            '채널': 'Apple App Store',
            '받는 곳': '[App Store의 Swerve](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136)',
          },
          {
            '채널': '웹사이트',
            '받는 곳': '[getswerve.com](https://www.getswerve.com/)',
          },
          {
            '채널': '개인정보',
            '받는 곳': '[Swerve 개인정보 고지](https://www.getswerve.com/privacy)',
          },
          {
            '채널': '약관',
            '받는 곳': '[Swerve 이용 약관](https://www.getswerve.com/terms)',
          },
        ],
        note: "Android 앱은 [Google Play](https://play.google.com/store/apps/details?id=com.mspwl.swerve)에 있으며, 웹 버전은 여전히 [대기자 명단](https://www.getswerve.com/android)입니다. 공개 소스 저장소는 찾지 못했습니다.",
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Swerve 한눈에 보기',
        columns: ['항목', 'Swerve'],
        rows: [
          { '항목': '플랫폼', 'Swerve': 'iPhone (iOS 18.0+), Android' },
          { '항목': '가격', 'Swerve': '무료, 인앱 결제' },
          { '항목': '라이선스', 'Swerve': '공개 저장소 없음(확인 기준)' },
          { '항목': '오프라인 실행', 'Swerve': '온디바이스 모드 문서 없음' },
          { '항목': '그룹 채팅', 'Swerve': '예, 한 스토리에 여러 캐릭터' },
          { '항목': '로어북 / 월드 정보', 'Swerve': '페이지에 명시 없음' },
          { '항목': '연령 등급', 'Swerve': '18+' },
          { '항목': '버전 / 마지막 업데이트', 'Swerve': '1.36.0 / 2026년 12월 24일' },
          { '항목': '스토어 평점', 'Swerve': '5점 만점에 4.7점, 수만 건의 평가(미국 App Store)' },
          { '항목': '인터페이스 언어', 'Swerve': '영어' },
        ],
        note: '항목은 Local AI App Directory의 롤플레이 비교 기준을 따릅니다. App Store 페이지와 웹사이트에서 가져왔으며 모든 기능을 다루지는 않습니다.',
      },
      whatIsSwerve: {
        id: 'what-is-swerve',
        title: 'Swerve란',
        content: [
          '**Swerve는 인터랙티브 픽션 채팅 앱으로, "자신의 말로 스토리를 플레이"하면 AI 캐릭터가 응답합니다.** 페이지에는 로맨스, 드라마, 애니메이션, 판타지 같은 장르에 걸친 커뮤니티 제작 캐릭터가 50만 개 이상이라고 설명되어 있습니다.',
          '발행사는 미국 기업인 MSPW Labs, Inc.입니다. 웹사이트는 getswerve.com을 "Swerve AI의 유일한 공식 웹사이트"라고 밝히고 있으므로 이름이 비슷한 앱이나 사이트는 다른 제품으로 보셔야 합니다. Apple의 App Store 조회 데이터에는 첫 출시일이 2025년 11월 16일로 나와 있으며, 웹사이트는 이 회사를 팰러앨토에 본사를 둔 델라웨어 법인이자 Y Combinator의 지원을 받는 곳으로 소개합니다.',
          '이 리뷰는 페이지, 웹사이트, 개인정보 고지, 약관만을 근거로 합니다. 직접 사용해 본 테스트는 포함하지 않으므로 응답 품질, 메모리 신뢰성, 콘텐츠 관리, 속도는 여기서 평가하지 않습니다.',
        ],
      },
      features: {
        id: 'features',
        title: '기능',
        content: [
          '**이 앱은 캐릭터 카탈로그와 각 스토리에 대한 세밀한 제어를 결합합니다.** 아래 내용은 모두 App Store 페이지에서 가져왔습니다.',
        ],
        items: [
          '**캐릭터.** 커뮤니티 캐릭터를 둘러보거나 직접 만들어 공개로 공유하거나 비공개로 둘 수 있습니다.',
          '**스토리 모드.** 일대일로 채팅하거나 여러 캐릭터를 같은 스토리에 불러올 수 있으며, 페르소나로 원하는 캐릭터를 연기할 수 있습니다.',
          '**메모리.** 캐릭터가 기억해야 할 세부 정보를 고정할 수 있습니다.',
          '**제어.** 다른 답변을 요청하거나 메시지를 편집하거나 임의의 메시지에서 새 경로를 시작할 수 있습니다. 버전 1.32.0은 자동 임시 저장과 삭제될 메시지 수를 보여 주는 되감기 미리보기를 추가했습니다. 이후 버전 1.33.0은 프로필에서 내 캐릭터·페르소나·북마크를 검색하는 기능과 설정의 채팅 레이아웃·글꼴 옵션을 추가했습니다.',
          '**커뮤니티.** 페이지에 Discord 커뮤니티 링크가 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '가격, 개인정보 및 데이터',
        content: [
          '**Swerve는 무료로 다운로드할 수 있으며 Pro 등급, 젬 패키지, 일부 스토어에서는 Swerve Lite 등급이 인앱 결제로 제공됩니다.** 미국 스토어에서 Pro는 $12.49이고 젬 패키지는 $2.49부터 시작합니다. 페이지에는 Pro나 젬으로 무엇이 열리는지 나와 있지 않으므로 먼저 앱 안의 결제 화면을 확인하십시오. 가격은 미국 달러 기준이며 한국에서의 가격은 다를 수 있습니다.',
          '**개인정보 고지(2026년 12월 16일 마지막 업데이트)에 따르면 Swerve는 이름, 이메일 주소, 사용자 이름과 함께 IP 주소, 기기 및 앱 식별자, 앱 활동, 충돌 보고서를 수집합니다.** 결제는 Apple과 RevenueCat을 통해 처리되며, Facebook 또는 X로 로그인하면 이름, 이메일, 친구 목록, 사진 같은 프로필 정보가 공유될 수 있습니다.',
          '**고지에는 지난 12개월 동안 식별자와 인터넷 활동이 광고 네트워크에 판매되거나 공유되었다는 내용도 있으며, App Store 라벨에는 다른 회사의 앱과 웹사이트 전반에서 사용자를 추적하는 데 쓰이는 식별자가 표시되어 있습니다.** AI 제공업체는 명시되지 않으며 "AI 플랫폼"은 수신자 범주로만 언급되고, 채팅이 모델 학습에 쓰이는지도 밝히지 않습니다. 이는 개발사 자신의 진술이며, 이 리뷰는 네트워크 트래픽을 점검하지 않았습니다.',
          '**2026년 12월 16일자 고지는 위치 데이터와 오디오·전자·시각 등 유사한 정보도, 회사가 지난 12개월 동안 사업 목적으로 제3자에게 공개했다고 밝힌 개인정보 범주에 올려 두었습니다.** 고지에는 앱이 정확한 위치나 녹음을 수집하는지 나와 있지 않으므로, 중요하다면 [support@getswerve.com](mailto:support@getswerve.com)에 문의하십시오. 이 리뷰는 네트워크 트래픽을 점검하지 않았습니다.',
          '**개발사의 Safety Center 페이지(최종 업데이트 2026년 12월 12일)에 따르면 Swerve는 AI 기반 분류로 메시지 속 자해 콘텐츠를 실시간으로 감지하고, 표시된 메시지에 대한 캐릭터의 답변을 막으며 위기 지원 자료를 보여 줍니다.** 이는 개발사 자신의 설명이며, 이 리뷰는 앱의 실제 동작을 테스트하지 않았습니다.',
        ],
      },
      ageContent: {
        id: 'age-content',
        title: '연령 등급과 콘텐츠',
        content: [
          '**Swerve는 성인을 위한 앱입니다. App Store 등급은 18+이며 약관도 서비스가 만 18세 이상 사용자를 대상으로 한다고 밝힙니다.** 연령 등급 상세에는 빈번한 욕설과 성적 콘텐츠 또는 노출이 명시되어 있는 반면, 약관의 콘텐츠 정책은 성인 캐릭터 사이의 로맨틱한 주제를 노골적이지 않은 경우에만 허용합니다. 이 리뷰는 앱이 콘텐츠를 어떻게 관리하는지는 테스트하지 않았습니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장점과 한계',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 주의점'],
        rows: [
          {
            '장점': '대규모 캐릭터 라이브러리',
            '실제 사용에서의 의미': '페이지에 따르면 50만 개 이상의 커뮤니티 캐릭터로 시작할 수 있습니다.',
            '한계 / 주의점': '품질과 콘텐츠 관리는 캐릭터마다 다르며 여기서는 테스트하지 않았습니다.',
          },
          {
            '장점': '스토리 제어',
            '실제 사용에서의 의미': '모든 메시지를 스와이프, 편집, 분기, 되감기할 수 있습니다.',
            '한계 / 주의점': '임시 저장과 되감기 미리보기는 1.32.0에서 새로 추가되었습니다.',
          },
          {
            '장점': '고정 메모리',
            '실제 사용에서의 의미': '고정한 세부 정보를 캐릭터가 기억하도록 되어 있습니다.',
            '한계 / 주의점': '메모리 용량이나 정확도 수치는 공개되어 있지 않습니다.',
          },
          {
            '장점': '무료로 시작',
            '실제 사용에서의 의미': '비용 없이 다운로드해 써 볼 수 있습니다.',
            '한계 / 주의점': 'Pro와 젬 패키지는 별도 비용이며 무엇이 열리는지 설명되어 있지 않습니다.',
          },
          {
            '장점': '잦은 업데이트',
            '실제 사용에서의 의미': '버전 기록에는 4월부터 2026년 12월 24일까지 릴리스가 자주 있습니다.',
            '한계 / 주의점': '구체적인 변경 내용이 적힌 것은 1.32.0과 1.33.0 버전이고, 다른 최근 버전은 "Bug fixes and performance improvements"만 적혀 있습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Swerve와 대안 비교',
        columns: ['앱', '플랫폼', '가격 및 라이선스', '실행 위치', '핵심 차이'],
        rows: [
          {
            '앱': 'Swerve',
            '플랫폼': 'iPhone, Android',
            '가격 및 라이선스': '부분 유료(프리미엄 모델), 공개 저장소 없음(확인 기준)',
            '실행 위치': '개발사의 클라우드 서비스',
            '핵심 차이': "준비된 커뮤니티 캐릭터. 데스크톱 빌드는 없음",
          },
          {
            '앱': '[Agnai](/ko/power-local-llm/agnai-review)',
            '플랫폼': '웹',
            '가격 및 라이선스': '무료, AGPL-3.0',
            '실행 위치': '브라우저 UI, 외부 모델 백엔드',
            '핵심 차이': '오픈 소스. 모델 백엔드를 직접 선택',
          },
          {
            '앱': '[RisuAI](/ko/power-local-llm/risuai-review)',
            '플랫폼': '웹, 데스크톱, 모바일',
            '가격 및 라이선스': '무료, GPL 3.0',
            '실행 위치': '직접 구성한 백엔드 또는 제공한 API',
            '핵심 차이': '오픈 소스에 멀티 플랫폼. 모델은 직접 준비',
          },
          {
            '앱': '[Backyard AI (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay)',
            '플랫폼': 'Mac, Windows',
            '가격 및 라이선스': '부분 유료(프리미엄 모델), 공개 저장소 없음(확인 기준)',
            '실행 위치': '내 컴퓨터',
            '핵심 차이': '캐릭터가 로컬에서 실행. 데스크톱 전용',
          },
        ],
        note: '서드파티 앱의 플랫폼, 가격, 기능 세부 사항은 자주 바뀝니다. 결정하기 전에 각 앱의 공식 페이지에서 최신 정보를 확인하십시오.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Swerve가 적합한 사용자',
        items: [
          '**휴대폰에서 준비된 캐릭터를 쓰고 싶은 성인.** 페이지에서 밝힌 50만 개 이상의 라이브러리 덕분에 출연진을 처음부터 만들 필요가 없습니다.',
          '**스토리를 직접 이끌고 싶은 플레이어.** 분기, 편집, 고정 메모리로 각 장면을 제어할 수 있습니다.',
          '**클라우드 서비스가 괜찮은 사용자.** 페이지 어디에도 오프라인이나 온디바이스 사용을 약속하는 내용은 없습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Swerve가 적합하지 않은 사용자',
        items: [
          "**오프라인 또는 온디바이스 채팅이 필요한 사람.** [Backyard AI](/ko/power-local-llm/backyard-ai-review-local-roleplay)는 캐릭터를 내 컴퓨터에서 실행했지만 서비스를 종료했습니다. 오픈소스 선택지는 [RisuAI](/ko/power-local-llm/risuai-review)를 참고하세요.",
          "**Mac, Windows 사용자.** iPhone과 Android 앱만 있으며, [RisuAI](/ko/power-local-llm/risuai-review)는 웹, 데스크톱, 모바일을 지원합니다.",
          '**오픈 소스나 엄격한 개인정보 보호가 필요한 사용자.** 공개 저장소는 찾지 못했으므로 먼저 "가격, 개인정보 및 데이터"의 고지를 읽으십시오.',
          '**만 18세 미만.** 이 앱은 성인 등급이며 성인을 대상으로 합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Swerve는 오프라인에서 작동하나요?',
            a: '페이지, 웹사이트, 개인정보 고지 어디에도 오프라인 또는 온디바이스 모드가 문서화되어 있지 않으며, 커뮤니티 캐릭터 라이브러리는 온라인 서비스임을 시사합니다.',
          },
          {
            q: 'Swerve Pro는 구독인가요?',
            a: "페이지에는 나와 있지 않습니다. 약관에는 매월 청구되고, 구독한 스토어(Apple 또는 Google Play)에서 취소하며, 모든 판매는 최종이라고 명시되어 있습니다.",
          },
          {
            q: 'Swerve 계정과 데이터를 삭제할 수 있나요?',
            a: '웹사이트에 계정 삭제 페이지 링크가 있으며, 고지에 따르면 계정 종료 후 데이터는 비활성화되거나 삭제되고 일부는 사기 방지와 법적 사유로 보관됩니다.',
          },
          {
            q: 'Swerve AI는 안전한가요?',
            a: '이 리뷰는 앱을 직접 사용해 보지 않았으므로 안전성을 평가하지 않습니다. 개발사 자체 페이지에는 18세 이상 연령 제한, 자해 콘텐츠를 자동 감지한다고 설명하는 Safety Center, 광고 네트워크와의 공유를 설명하는 개인정보 고지가 기재되어 있습니다. 개인 정보를 입력하기 전에 고지를 읽어 보십시오.',
          },
          {
            q: 'Swerve AI가 내 채팅을 읽나요?',
            a: '개인정보 고지와 이용약관 모두 직원, 캐릭터 제작자, 다른 사용자가 채팅을 읽을 수 있는지 밝히지 않습니다. 약관에는 Swerve가 사용자 게시물을 모니터링할 의무가 없다고 되어 있고, Safety Center에는 메시지를 자해 콘텐츠 여부로 자동 검사한다고 되어 있습니다. 확실한 답변은 [support@getswerve.com](mailto:support@getswerve.com)으로 문의하십시오.',
          },
          {
            q: 'Swerve AI는 무료인가요?',
            a: '다운로드는 무료이며, App Store에는 인앱 결제(Pro, Swerve Lite, 젬 패키지)가 표시되어 있습니다. 어떤 기능에 결제가 필요한지는 페이지에 나와 있지 않으며, 이 리뷰는 무료 이용 범위를 직접 사용해 보지 않았습니다.',
          },
          {
            q: "Swerve AI는 Android와 웹에서 쓸 수 있나요?",
            a: "Android는 가능합니다. 개발사는 [Google Play 페이지](https://play.google.com/store/apps/details?id=com.mspwl.swerve)를 유일한 공식 Android 다운로드로 안내하며 APK 파일은 배포하지 않습니다. 공식 웹 버전은 아직 없으며, 브라우저에서 Swerve 채팅을 제공하는 사이트는 무관하다고 개발사는 밝힙니다.",
          },
          {
            q: 'Swerve 채팅이 사라진 이유는 무엇인가요?',
            a: '개발사 지원 FAQ에 따르면 대개 가입할 때와 다른 인증 정보(Apple 또는 Google)로 로그인했기 때문입니다. 로그아웃한 뒤 처음 사용한 정보로 다시 로그인하거나, 앱의 "Settings → Support Chat"을 여십시오.',
          },
          {
            q: 'Swerve의 최신 버전은 무엇이며 언제 업데이트되었습니까?',
            a: 'App Store 페이지의 iTunes 조회 데이터에는 2026년 12월 24일에 출시된 버전 1.36.0이 표시되었고, 릴리스 노트는 "Bug fixes and performance improvements"였습니다. 2026년 12월 24일에 확인한 값이며 이 리뷰가 다루는 버전입니다. 최신 업데이트가 최근의 것이므로 앱은 활발히 관리되고 있습니다.',
          },
          {
            q: 'Swerve의 개인정보 고지가 최근 바뀌었습니까?',
            a: '예. getswerve.com의 개인정보 고지는 이제 마지막 업데이트 날짜를 2026년 12월 16일로 표시하며, 이 리뷰가 처음 다룬 2026년 6월 19일 버전보다 새롭습니다. 개인정보를 받는 제3자로 광고 네트워크와 AI 플랫폼을 계속 나열하고 있으며, AI 제공업체 이름은 여전히 밝히지 않습니다. 안전 센터 페이지는 여전히 2026년 12월 12일로 표시됩니다.',
          },
          {
            q: 'Swerve AI는 NSFW 콘텐츠를 허용하며 필터가 있습니까?',
            a: 'App Store는 Swerve를 18+로 분류하고 연령 등급 세부 정보에 빈번한 성적 콘텐츠 또는 노출을 나열합니다. 반면 약관은 노골적인 성적·음란 자료를 허용하지 않으며, 성인 캐릭터 간의 로맨스 주제도 노골적이지 않은 경우에만 허용한다고 밝힙니다. 이 리뷰는 이를 얼마나 엄격하게 적용하는지 테스트하지 않았으므로 필터를 평가하지 않습니다.',
          },
          {
            q: 'Swerve는 누가 만들며 회사는 어디에 있습니까?',
            a: 'Swerve는 MSPW Labs, Inc.가 게시합니다. 개인정보 고지와 약관에는 캘리포니아주 팰로앨토 주소가 있고, 웹사이트 소개 페이지에는 Y Combinator가 언급됩니다. 이는 회사 자신의 진술이며, 이 리뷰는 투자나 소유 관계를 확인하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Swerve는 대규모 캐릭터 카탈로그와 인터랙티브 스토리에 대한 세밀한 제어를 원하고 클라우드 서비스를 받아들일 수 있는 성인 iPhone 사용자에게 서류상으로는 잘 맞습니다.',
          '유의점은 투명성과 개인정보입니다. 공개 저장소는 찾지 못했고, AI 제공업체를 밝히지 않으며, 개인정보 고지에는 광고 네트워크와의 공유가 기술되어 있습니다.',
          "내 하드웨어에서 캐릭터를 쓰고 싶다면 [RisuAI](/ko/power-local-llm/risuai-review)와 [Agnai](/ko/power-local-llm/agnai-review)(둘 다 오픈소스)를 써 보세요. [Backyard AI](/ko/power-local-llm/backyard-ai-review-local-roleplay)는 서비스를 종료했습니다.",
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Swerve](https://apps.apple.com/us/app/swerve-ai-chat/id6754301136) — 버전, 가격, 요구 사항, 연령 등급, 기능, 개발사.',
          '[Swerve 웹사이트](https://www.getswerve.com/) — 개발사 자신의 설명과 플랫폼별 제공 현황.',
          '[Swerve 개인정보 고지](https://www.getswerve.com/privacy) — 데이터 수집, 광고 네트워크 공유, 보관.',
          '[Swerve 이용 약관](https://www.getswerve.com/terms) — 연령 제한, 콘텐츠 정책, 구독 조건.',
          '[Swerve Safety Center](https://www.getswerve.com/safety) — 자해 콘텐츠 감지 및 위기 지원 자료.',
          '[Swerve 지원](https://www.getswerve.com/support) — 공식 웹사이트 안내, Android·웹 상태, 채팅이 보이지 않을 때의 도움말.',
          '[Swerve 소개 페이지](https://www.getswerve.com/about) — 회사, 소재지, 지원 기관.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          "[Backyard AI 리뷰 (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay) — 서비스가 종료되었습니다. 리뷰에서 경위를 설명합니다.",
          '[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 웹, 데스크톱, 모바일용 오픈 소스 롤플레이 프런트엔드.',
          '[Agnai 리뷰](/ko/power-local-llm/agnai-review) — 캐릭터 카드를 지원하는 오픈 소스 브라우저 롤플레이 프런트엔드.',
          '[Local AI App Directory](/ko/directory) — 여러 플랫폼의 로컬 및 클라우드 AI 앱을 모은 더 폭넓은 디렉터리.',
        ],
      },
    },
  },
}
