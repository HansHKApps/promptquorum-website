// GreenCube Review: Free Offline AI for Windows and Linux
// Slug: greencube-review
// Companion to: gpt4all-review, jan-review, msty-review, hanoki-review (desktop chat apps)
// Sources: greencube.app (home, /buy, /what-you-get, /your-data, /download), the privacy policy at legal.greencube.app (effective 2026-10-13),
// the installer GreenCube-setup.exe and the updater feed models.greencube.app/updates/latest.json (version 0.1.49, 2026-11-05),
// all checked 2026-10-30, feed/installer re-checked 2026-11-06; 2026-12-29: updated to 0.1.58 (free, MIT, Windows + Linux) from the GitHub release v0.1.58, greencube.app/download, terms + privacy policy (both effective 2026-12-28) — no hands-on testing. Founder-reviewed 2026-11-06: Hector Gras (GreenCube) read the finished review, called it fair and clear and sent corrections + a note (fromTheMaker).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    originalSource: 'https://github.com/greencube-ai/greencube/releases/tag/v0.1.58',
    nugget: {
      angle: 'Linux build lacks the email, Google and bookings connections',
      fact: 'The maker’s connections page says that on Linux, connecting Google, email and bookings is not ready yet, so the Linux build of version 0.1.58 does less than the Windows build.',
      sourceUrl: 'https://greencube.app/connections',
      readDate: '2026-12-29',
    },
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'GreenCube Review: Free Offline AI for Windows and Linux',
    seoTitle: 'GreenCube Review: Free Offline AI for Windows and Linux',
    intro:
      'GreenCube is a desktop app for Windows and Linux that runs Google\'s Gemma 4 models on your own PC for chat, coding, image generation and reading files. Since version 0.1.58 (28 December 2026) it is free and open source under the MIT licence; before that it was sold for a single payment of 19.99 euros. It is a young product from a Spanish company, so this review sticks to what its website, installer feed, GitHub release and privacy policy say, as checked on 30 October 2026 and re-checked, with the founder\'s corrections, on 6 November and 29 December 2026.',
    metaDescription:
      'GreenCube review: free, MIT-licensed offline AI for Windows and Linux that runs Gemma 4. Requirements, hardware tiers, data flow and open questions.',
    twitterDescription:
      'GreenCube review: a free, open-source AI app for Windows and Linux that runs Gemma 4 offline. Hardware tiers, data flow and what the sources leave unconfirmed.',
    audience:
      'Windows 10, Windows 11 and Linux users deciding whether a free, open-source offline AI app is worth trying, who need to know what it costs, what hardware it needs, what leaves the PC and what the sources do not confirm.',
    readTime: '7 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'GreenCube review',
    targetKeywords: [
      'greencube review',
      'greencube ai',
      'free offline ai windows linux',
      'open source local ai app windows linux',
      'gemma 4 windows app',
      'private ai chat windows pc',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube (version 0.1.58, updated 28 December 2026) is a free, open-source app for Windows 10 and 11 and 64-bit Linux that runs Gemma 4 on your own PC and, according to its maker, keeps chats, files and images on the machine.** The code is public under the MIT licence; there is no macOS version yet. PromptQuorum has not installed or tested it; every statement here comes from the maker\'s website, GitHub release, installer feed and privacy policy.',
    quickAnswerTop: {
      en: {
        question: 'Does GreenCube really work offline?',
        answer:
          'According to the maker, yes after one setup: you need internet once to download the model, then it runs without a connection. It goes online only for updates, for the weekly anonymous count (which you can turn off) or when you switch the Online option on. Per the maker, the email, Google and booking features also need a connection.',
        bullets: [
          'No account or key is needed to use it, per the maker\'s terms of service.',
          'The model is chosen by your hardware tier, from Seed (no graphics card) to Thrive.',
          'Image generation needs at least 12 GB of RAM.',
          'It is free; support payments are optional and unlock nothing in the app.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is GreenCube?', anchor: 'what-is-greencube' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Requirements and Hardware Tiers', anchor: 'requirements' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Data Flow and Content Policy', anchor: 'privacy' },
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
            text: 'GreenCube is a free, open-source desktop AI for Windows and Linux that runs Gemma 4 on your own PC and works offline after the first download.',
          },
          {
            type: 'plain-terms',
            text: 'You download it, let it fetch a model of a few gigabytes, and from then on chat, code and read files on your PC without an account, a subscription or a usage limit.',
          },
        ],
        items: [
          'Maintenance: the latest build, 0.1.58, was published on 28 December 2026, so no stale-project warning applies.',
          'Cost: free. Before version 0.1.58 it was a one-time purchase of 19.99 euros; owners of that licence keep their rights, and support payments are optional.',
          'Device: Windows 10 or 11, or 64-bit Linux (AppImage and .deb), with 8 GB of RAM or more; per the maker, a Mac version is coming soon.',
          'Models: Gemma 4 E2B or E4B by hardware tier, per the maker also more than 20 models to choose from, models matched to 6 to 24 GB graphics cards and your own .gguf files.',
          'Transparency: open source under the MIT licence, a 0.x version number and a company publisher (Edunexis SL, Spain).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the maker\'s website, GitHub release, installer feed and privacy policy, first checked on 30 October 2026 and re-checked, with the founder\'s corrections, on 6 November and 29 December 2026. PromptQuorum has not installed, tested or benchmarked the app and has not read its source code.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'What Is GreenCube?',
        content: [
          '**GreenCube is a desktop AI assistant that runs on your own Windows or Linux PC, with no message limit, no credits and no fee.** The website lists chat and writing, code and web-page generation, image generation, reading PDFs and photos, and study tools such as flashcards and quizzes, plus export to PowerPoint and Word. Diagrams has shipped, so the app also draws diagrams and charts on request. Since version 0.1.58, per the maker, its Code tab opens eight coding agents, such as Claude Code, Codex and OpenCode, connected to the model on your PC.',
          'It is published by Edunexis SL of Cartagena, Spain, under the product name [GreenCube](https://greencube.app). The maker\'s own FAQ is candid about the trade-off: the biggest cloud AIs are smarter, and GreenCube offers no limits, offline use and ownership instead.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**GreenCube is a normal installer download for Windows (.exe) and Linux (AppImage or .deb); the sources mention no terminal step, only a one-time model download.**',
        ],
        columns: ['Item', 'Details'],
        rows: [
          { 'Item': 'Platform', 'Details': 'Windows 10 and 11, and 64-bit Linux; a Mac version is listed as coming soon' },
          { 'Item': 'Download', 'Details': '[GreenCube downloads](https://greencube.app/download): GreenCube_0.1.58_x64-setup.exe (22 MB) for Windows, AppImage or .deb for Linux' },
          { 'Item': 'Price', 'Details': 'Free; earlier versions cost €19.99' },
          { 'Item': 'Website', 'Details': '[greencube.app](https://greencube.app)' },
          { 'Item': 'Privacy policy', 'Details': '[GreenCube privacy policy](https://legal.greencube.app/privacy)' },
          { 'Item': 'Source code', 'Details': '[GitHub](https://github.com/greencube-ai/greencube), MIT licence' },
        ],
        note: 'Version reviewed: 0.1.58, published on 28 December 2026 per the maker\'s [update feed](https://models.greencube.app/updates/latest.json) and [GitHub release](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58). The maker announced the change to free, open source and Linux in those release notes. This review follows the feed and the release because they describe the build users receive.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements and Hardware Tiers',
        content: [
          '**GreenCube needs Windows 10 or 11, or 64-bit Linux, with about 8 GB of RAM and 5 GB of free disk space; memory decides how much fits and a graphics card decides how fast it runs.**',
        ],
        columns: ['Tier', 'Requirement'],
        rows: [
          { 'Tier': 'Seed', 'Requirement': 'About 8 GB RAM, no graphics card' },
          { 'Tier': 'Sprout', 'Requirement': '16 GB RAM, or 8 GB RAM with a 4 GB card' },
          { 'Tier': 'Bloom', 'Requirement': 'Card with 8 GB or more, or a 4 GB card with 16 GB RAM' },
          { 'Tier': 'Thrive', 'Requirement': 'Card with 8 GB or more and 24 GB RAM or more' },
        ],
        note: 'Without a graphics card it works but is slower. Image generation needs at least 12 GB of RAM. The Windows installer is 22 MB; the model download adds a few gigabytes. The Sprout row follows the founder\'s correction; the other rows follow the website.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**The steps follow the maker\'s website; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Download the app',
            whyItMatters: 'Get the Windows installer or the Linux AppImage or .deb from the [download page](https://greencube.app/download); there is nothing to buy.',
          },
          {
            title: 'Install it',
            whyItMatters: 'Run the installer on a Windows 10 or 11 PC, or install the Linux package, with 8 GB of RAM or more.',
          },
          {
            title: 'Let it download the model',
            whyItMatters: 'The app downloads the model for your hardware tier once, which takes a few gigabytes; no account is needed.',
          },
          {
            title: 'Work offline',
            whyItMatters: 'After the download, chat, code and file reading run without a connection.',
          },
          {
            title: 'Decide about Online',
            whyItMatters: 'Switch the Online option on only if you want web searches; it is off otherwise.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s website.**',
        ],
        items: [
          '**Chat and files.** Chat plus reading of PDFs, photos and screenshots.',
          '**Code and web pages.** Builds apps, sites and games from a description.',
          '**Images.** Image generation on machines with at least 12 GB of RAM.',
          '**Study and export.** Flashcards, quizzes, tables, and PowerPoint and Word export.',
          '**Languages.** The website itself is offered in about 20 languages; which languages the model answers well in is not stated.',
          '**Email, files and drafts.** Since version 0.1.52, per the maker: questions about Gmail, iCloud, Yahoo and other IMAP mail (with an app password), drafted replies and WhatsApp messages, inbox tidying, a list of your subscriptions taken from receipts with the page to cancel each (you press the final button), and finding files by name in Documents, Desktop and Downloads, which it then reads to answer you. Outlook and Microsoft 365 are not supported. On Linux, connecting Google, email accounts and Cal.com or Calendly bookings is not ready yet, per the maker; GreenCube still writes emails for you to copy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Content Policy',
        content: [
          '**Per the privacy policy (effective 28 December 2026), conversations, documents, images, memories and settings are created and stored on your computer, and the maker says it never receives them.** What the company does handle is technical data to send you downloads and updates (the download server sees your IP address), one anonymous count a week from the app, support emails, and payment details if you support the project or bought a licence before. Payment and invoice records are kept for six years under Spanish tax law.',
          'The app keeps diagnostic logs on your PC that are designed to leave out conversations, although file names can appear, and they reach the maker only if you send them. On content, the terms of service (effective 28 December 2026) say you may not use GreenCube for sexual content involving minors, harassment, fraud, break-ins, malware or anything illegal where you live, and that the app includes safety measures, so some requests may be refused or blocked.',
          '**More can leave the PC when you use the connected features.** Per the maker, the app talks to your mail provider and, if you connect Google, to Google, while the Online option sends search terms to search engines and public information services. The weekly count holds the week, the install week, the app version and the system (Windows, Linux or Mac), with no name or ID, and can be turned off in Settings > Help. The website records visits without cookies and keeps them for 90 days.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s own statements; PromptQuorum has not audited the app\'s network traffic or confirmed that nothing else leaves the PC.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'From the Maker',
        content: [
          'Hector Gras, the founder of GreenCube, read this review, described it as fair and clear, and sent the corrections applied in November 2026: the then-current version, Diagrams having shipped, the installer\'s name and size, the Sprout tier requirement, and the purchase-page version number. On 29 December 2026 he sent three further changes for version 0.1.58, now applied here: the app is free, it is open source under the MIT licence, and it runs on Windows and Linux. The note below is the founder\'s own words from November 2026, when GreenCube was still a one-time purchase; it is not PromptQuorum\'s independent assessment. The founder also offered a free licence for testing; PromptQuorum has not yet run the app.',
          '"I\'m 16, and I started GreenCube because I think AI is meant to be owned, not rented. In the 1970s, computers were giant machines that a few companies like IBM owned, and everyone else rented time on them. Then Apple put a personal computer on ordinary people\'s desks. Today AI lives in data centres, and you pay every month to borrow it, with limits. GreenCube is my bet that it moves onto your own PC: you pay once, it works offline, and what you write stays yours. Next, we\'re making the study tools better and the app faster on everyday computers."',
        ],
        note: '— Hector Gras, founder of GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows and Linux users who want free, open-source software** for a local assistant, with no subscription.',
          '**People who want to ask questions about their own files** without uploading them, per the maker.',
          '**Owners of ordinary PCs**, since the lowest tier needs 8 GB of RAM and no graphics card.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on quality.** PromptQuorum did not run the app, so answer quality, speed and image results are not assessed.',
          '**Runtime and models.** No public source checked names the inference engine, and how well other models or your own .gguf files work was not checked.',
          '**Version and age.** The app is still on a 0.1.x version number; the maker publishes a changelog.',
          '**Independent checks.** The code is public, but PromptQuorum did not read it, and no third-party review of the app\'s network traffic or its content settings was checked.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          { 'App': '[GPT4All](/power-local-llm/gpt4all-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': 'Beginner-friendly open-source desktop chat with strong CPU-only support' },
          { 'App': '[Jan](/power-local-llm/jan-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Free / Apache 2.0 (variant)', 'Key difference': 'Privacy-focused open-source offline chat client with its own engine' },
          { 'App': '[Msty](/power-local-llm/msty-review)', 'Platforms': 'Windows, macOS, Linux', 'Price / license': 'Freemium / closed source', 'Key difference': 'Consumer-style desktop client with multi-provider support, local or cloud' },
          { 'App': '[Hanoki](/power-local-llm/hanoki-review)', 'Platforms': 'macOS, Linux', 'Price / license': 'Free / MIT', 'Key difference': 'Branching chat for Mac, local via Ollama or cloud APIs; no Windows version' },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is GreenCube really free?',
            a: 'Yes. Since version 0.1.58 (28 December 2026) it is free and open source under the MIT licence, per the maker\'s release notes and terms. Support payments are optional and unlock nothing in the app.',
          },
          {
            q: 'Do I need an account?',
            a: 'No. The terms say you need no account or key. The app needs internet the first time, to download its models.',
          },
          {
            q: 'I bought an earlier version. What changes?',
            a: 'The terms say you keep every right your licence gave you, and the maker thanked earlier buyers in its release notes.',
          },
          {
            q: 'Does it run on Linux and Mac?',
            a: 'It runs on 64-bit Linux since version 0.1.58, as an AppImage or a .deb package. A Mac version is listed as coming soon, with no date given.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'GreenCube is a free, open-source desktop AI that, by its maker\'s account, runs Gemma 4 on your own Windows or Linux PC and works offline after the first download. Against that, it is still on a 0.x version, has no Mac build yet, and PromptQuorum could not verify its quality or network behaviour. It suits Windows and Linux users who want a no-cost local assistant and accept those limits; [GPT4All](/power-local-llm/gpt4all-review) and [Jan](/power-local-llm/jan-review) are other free, open-source options to compare.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GreenCube website](https://greencube.app) — product overview, hardware tiers and FAQ, checked 30 October 2026 and again on 29 December 2026.',
          '[GreenCube download page](https://greencube.app/download) — platforms and system requirements.',
          '[GreenCube update feed](https://models.greencube.app/updates/latest.json) — version 0.1.58, published 28 December 2026.',
          '[GreenCube privacy policy](https://legal.greencube.app/privacy) — data handling and legal basis, effective 28 December 2026.',
          '[GreenCube GitHub release 0.1.58](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — free and open source (MIT), Linux support and the changelog for this version.',
          '[What GreenCube connects to](https://greencube.app/connections) — the maker\'s list of outside services.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[GPT4All Review](/power-local-llm/gpt4all-review) — the open-source desktop chat app.',
          '[Jan Review](/power-local-llm/jan-review) — an open-source desktop app with its own engine.',
          '[Msty Review](/power-local-llm/msty-review) — a desktop client for local and cloud models.',
          '[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — the category comparison for chat apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'GreenCube Review: Free Offline AI for Windows and Linux',
      description:
        'GreenCube review: a free, open-source AI app for Windows and Linux that runs Gemma 4 offline. Requirements, hardware tiers, data flow and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/greencube-review',
      inLanguage: 'en',
      datePublished: '2026-10-30',
      dateModified: '2026-12-29',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Windows and Linux users evaluating a free, open-source offline AI app' },
      about: [
        { '@type': 'Thing', name: 'GreenCube' },
        { '@type': 'Thing', name: 'Offline AI' },
        { '@type': 'Thing', name: 'Gemma 4' },
        { '@type': 'Thing', name: 'Windows' },
        { '@type': 'Thing', name: 'Linux' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/greencube-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'GreenCube Review', item: 'https://www.promptquorum.com/power-local-llm/greencube-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'GreenCube-Rezension: Kostenlose Offline-KI für Windows und Linux',
    seoTitle: 'GreenCube-Rezension: Kostenlose Offline-KI für Windows und Linux',
    intro:
      'GreenCube ist eine Desktop-App für Windows und Linux, die Googles Gemma-4-Modelle auf Ihrem eigenen PC für Chat, Programmierung, Bildgenerierung und das Lesen von Dateien ausführt. Seit Version 0.1.58 (28. Dezember 2026) ist sie kostenlos und quelloffen unter der MIT-Lizenz; zuvor wurde sie für eine einmalige Zahlung von 19,99 Euro verkauft. Das Produkt ist jung und stammt von einem spanischen Unternehmen, daher hält sich diese Rezension an das, was Website, Installer-Feed, GitHub-Release und Datenschutzerklärung sagen – geprüft am 30. Oktober 2026 und erneut, mit den Korrekturen des Gründers, am 6. November und 29. Dezember 2026.',
    metaDescription:
      'GreenCube-Rezension: kostenlose Offline-KI für Windows und Linux unter MIT-Lizenz, die Gemma 4 ausführt. Anforderungen, Hardwarestufen, Datenfluss, offene Fragen.',
    twitterDescription:
      'GreenCube-Rezension: eine kostenlose, quelloffene KI-App für Windows und Linux, die Gemma 4 offline ausführt. Hardwarestufen, Datenfluss und was die Quellen offenlassen.',
    audience:
      'Nutzer von Windows 10, Windows 11 und Linux, die entscheiden wollen, ob eine kostenlose, quelloffene Offline-KI-App einen Versuch wert ist, und wissen müssen, was sie kostet, welche Hardware sie braucht, was den PC verlässt und was die Quellen nicht bestätigen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'GreenCube Rezension',
    targetKeywords: [
      'greencube rezension',
      'greencube ki',
      'kostenlose offline ki windows linux',
      'quelloffene lokale ki app windows linux',
      'gemma 4 windows app',
      'private ki chat windows pc',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube (Version 0.1.58, aktualisiert am 28. Dezember 2026) ist eine kostenlose, quelloffene App für Windows 10 und 11 sowie 64-Bit-Linux, die Gemma 4 auf Ihrem eigenen PC ausführt und laut Entwickler Chats, Dateien und Bilder auf dem Rechner behält.** Der Code ist unter der MIT-Lizenz öffentlich; eine macOS-Version gibt es noch nicht. PromptQuorum hat die App weder installiert noch getestet; alle Aussagen hier stammen von der Website des Entwicklers, dem GitHub-Release, dem Installer-Feed und der Datenschutzerklärung.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert GreenCube wirklich offline?',
        answer:
          'Laut Entwickler ja, nach einer einmaligen Einrichtung: Sie brauchen einmal Internet, um das Modell herunterzuladen, danach läuft die App ohne Verbindung. Online geht sie nur für Updates, für die wöchentliche anonyme Zählung (abschaltbar) oder wenn Sie die Option „Online“ einschalten. Laut Entwickler brauchen auch die E-Mail-, Google- und Buchungsfunktionen eine Verbindung.',
        bullets: [
          'Für die Nutzung sind laut Nutzungsbedingungen des Entwicklers weder Konto noch Schlüssel nötig.',
          'Das Modell richtet sich nach Ihrer Hardwarestufe, von Seed (keine Grafikkarte) bis Thrive.',
          'Die Bildgenerierung braucht mindestens 12 GB RAM.',
          'Sie ist kostenlos; Unterstützungszahlungen sind freiwillig und schalten in der App nichts frei.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist GreenCube?', anchor: 'what-is-greencube' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Anforderungen und Hardwarestufen', anchor: 'requirements' },
      { label: 'So starten Sie', anchor: 'getting-started' },
      { label: 'Durch die Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenfluss und Inhaltsrichtlinie', anchor: 'privacy' },
      { label: 'Vom Entwickler', anchor: 'from-the-maker' },
      { label: 'Für wen es sich eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Alternativen und Mitbewerber', anchor: 'vs-alternatives' },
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
            text: 'GreenCube ist eine kostenlose, quelloffene Desktop-KI für Windows und Linux, die Gemma 4 auf Ihrem eigenen PC ausführt und nach dem ersten Download offline funktioniert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden die App herunter, lassen ein Modell von einigen Gigabyte nachladen und chatten, programmieren und lesen Dateien danach auf Ihrem PC – ohne Konto, Abo oder Nutzungslimit.',
          },
        ],
        items: [
          'Pflege: Der neueste Build 0.1.58 wurde am 28. Dezember 2026 veröffentlicht, daher gilt keine Warnung vor einem veralteten Projekt.',
          'Kosten: kostenlos. Vor Version 0.1.58 war sie ein Einmalkauf für 19,99 Euro; Besitzer dieser Lizenz behalten ihre Rechte, Unterstützungszahlungen sind freiwillig.',
          'Gerät: Windows 10 oder 11 oder 64-Bit-Linux (AppImage und .deb) mit mindestens 8 GB RAM; laut Entwickler kommt bald eine Mac-Version.',
          'Modelle: Gemma 4 E2B oder E4B je nach Hardwarestufe, laut Entwickler außerdem mehr als 20 Modelle zur Auswahl, Modelle für Grafikkarten mit 6 bis 24 GB und eigene .gguf-Dateien.',
          'Transparenz: quelloffen unter der MIT-Lizenz, eine 0.x-Versionsnummer und ein Unternehmen als Herausgeber (Edunexis SL, Spanien).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf Website, GitHub-Release, Installer-Feed und Datenschutzerklärung des Entwicklers, erstmals am 30. Oktober 2026 geprüft und, mit den Korrekturen des Gründers, am 6. November und 29. Dezember 2026 erneut. PromptQuorum hat die App weder installiert, getestet noch gemessen und ihren Quellcode nicht gelesen.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'Was ist GreenCube?',
        content: [
          '**GreenCube ist ein Desktop-KI-Assistent, der auf Ihrem eigenen Windows- oder Linux-PC läuft – ohne Nachrichtenlimit, ohne Credits und ohne Gebühr.** Die Website nennt Chat und Schreiben, Code- und Webseitengenerierung, Bildgenerierung, das Lesen von PDFs und Fotos sowie Lernwerkzeuge wie Karteikarten und Quizze, dazu Export nach PowerPoint und Word. Diagramme sind erschienen, die App zeichnet also auf Wunsch auch Diagramme und Grafiken. Seit Version 0.1.58 öffnet der Tab „Code“ laut Entwickler acht Coding-Agenten wie Claude Code, Codex und OpenCode, verbunden mit dem Modell auf Ihrem PC.',
          'Herausgeber ist Edunexis SL aus Cartagena, Spanien, unter dem Produktnamen [GreenCube](https://greencube.app). Die eigene FAQ des Entwicklers benennt den Kompromiss offen: Die größten Cloud-KIs sind klüger, und GreenCube bietet stattdessen keine Limits, Offline-Nutzung und Eigentum.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**GreenCube ist ein normaler Installer-Download für Windows (.exe) und Linux (AppImage oder .deb); die Quellen nennen keinen Terminal-Schritt, nur einen einmaligen Modell-Download.**',
        ],
        columns: ['Punkt', 'Details'],
        rows: [
          { 'Punkt': 'Plattform', 'Details': 'Windows 10 und 11 sowie 64-Bit-Linux; eine Mac-Version ist als „bald verfügbar“ angekündigt' },
          { 'Punkt': 'Download', 'Details': '[GreenCube-Downloads](https://greencube.app/download): GreenCube_0.1.58_x64-setup.exe (22 MB) für Windows, AppImage oder .deb für Linux' },
          { 'Punkt': 'Preis', 'Details': 'Kostenlos; frühere Versionen kosteten 19,99 €' },
          { 'Punkt': 'Website', 'Details': '[greencube.app](https://greencube.app)' },
          { 'Punkt': 'Datenschutzerklärung', 'Details': '[Datenschutzerklärung von GreenCube](https://legal.greencube.app/privacy)' },
          { 'Punkt': 'Quellcode', 'Details': '[GitHub](https://github.com/greencube-ai/greencube), MIT-Lizenz' },
        ],
        note: 'Geprüfte Version: 0.1.58, veröffentlicht am 28. Dezember 2026 laut [Update-Feed](https://models.greencube.app/updates/latest.json) und [GitHub-Release](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) des Entwicklers. Den Wechsel zu kostenlos, quelloffen und Linux hat der Entwickler in diesen Release-Notes angekündigt. Diese Rezension folgt dem Feed und dem Release, weil sie den Build beschreiben, den Nutzer erhalten.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen und Hardwarestufen',
        content: [
          '**GreenCube braucht Windows 10 oder 11 oder 64-Bit-Linux mit etwa 8 GB RAM und 5 GB freiem Speicherplatz; der Arbeitsspeicher bestimmt, was hineinpasst, und eine Grafikkarte, wie schnell es läuft.**',
        ],
        columns: ['Stufe', 'Anforderung'],
        rows: [
          { 'Stufe': 'Seed', 'Anforderung': 'Etwa 8 GB RAM, keine Grafikkarte' },
          { 'Stufe': 'Sprout', 'Anforderung': '16 GB RAM, oder 8 GB RAM mit 4-GB-Karte' },
          { 'Stufe': 'Bloom', 'Anforderung': 'Karte mit 8 GB oder mehr, oder 4-GB-Karte mit 16 GB RAM' },
          { 'Stufe': 'Thrive', 'Anforderung': 'Karte mit 8 GB oder mehr und 24 GB RAM oder mehr' },
        ],
        note: 'Ohne Grafikkarte funktioniert die App, ist aber langsamer. Die Bildgenerierung braucht mindestens 12 GB RAM. Der Windows-Installer ist 22 MB groß; der Modell-Download kommt mit einigen Gigabyte hinzu. Die Sprout-Zeile folgt der Korrektur des Gründers; die übrigen Zeilen folgen der Website.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So starten Sie',
        content: [
          '**Die Schritte folgen der Website des Entwicklers; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App herunterladen',
            whyItMatters: 'Holen Sie sich den Windows-Installer oder das Linux-AppImage bzw. die .deb-Datei von der [Download-Seite](https://greencube.app/download); es ist nichts zu kaufen.',
          },
          {
            title: 'App installieren',
            whyItMatters: 'Führen Sie den Installer auf einem Windows-10- oder -11-PC aus oder installieren Sie das Linux-Paket – mit mindestens 8 GB RAM.',
          },
          {
            title: 'Modell herunterladen lassen',
            whyItMatters: 'Die App lädt einmalig das Modell für Ihre Hardwarestufe herunter, das einige Gigabyte groß ist; ein Konto ist nicht nötig.',
          },
          {
            title: 'Offline arbeiten',
            whyItMatters: 'Nach dem Download laufen Chat, Programmierung und Dateilesen ohne Verbindung.',
          },
          {
            title: 'Über „Online“ entscheiden',
            whyItMatters: 'Schalten Sie die Option „Online“ nur ein, wenn Sie Websuchen wollen; sonst bleibt sie aus.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Durch die Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website des Entwicklers.**',
        ],
        items: [
          '**Chat und Dateien.** Chat sowie das Lesen von PDFs, Fotos und Screenshots.',
          '**Code und Webseiten.** Erstellt Apps, Websites und Spiele aus einer Beschreibung.',
          '**Bilder.** Bildgenerierung auf Rechnern mit mindestens 12 GB RAM.',
          '**Lernen und Export.** Karteikarten, Quizze, Tabellen sowie Export nach PowerPoint und Word.',
          '**Sprachen.** Die Website selbst gibt es in etwa 20 Sprachen; in welchen Sprachen das Modell gut antwortet, wird nicht angegeben.',
          '**E-Mail, Dateien und Entwürfe.** Seit Version 0.1.52 laut Entwickler: Fragen zu Gmail, iCloud, Yahoo und anderen IMAP-Postfächern (mit App-Passwort), vorbereitete Antworten und WhatsApp-Nachrichten, Aufräumen des Posteingangs, eine Liste Ihrer Abos aus Ihren Belegen mit der jeweiligen Kündigungsseite (den letzten Klick machen Sie selbst) und das Finden von Dateien nach Namen in Dokumente, Desktop und Downloads, die die App dann liest, um Ihnen zu antworten. Outlook und Microsoft 365 werden nicht unterstützt. Unter Linux ist die Verbindung mit Google, E-Mail-Konten und Cal.com- oder Calendly-Buchungen laut Entwickler noch nicht fertig; GreenCube schreibt E-Mails aber weiterhin zum Kopieren.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Inhaltsrichtlinie',
        content: [
          '**Laut Datenschutzerklärung (gültig ab 28. Dezember 2026) werden Unterhaltungen, Dokumente, Bilder, Erinnerungen und Einstellungen auf Ihrem Computer erstellt und gespeichert, und der Entwickler sagt, dass er sie nie erhält.** Verarbeitet werden technische Daten für Downloads und Updates (der Download-Server sieht Ihre IP-Adresse), eine anonyme Zählung pro Woche aus der App, Support-E-Mails sowie Zahlungsdaten, wenn Sie das Projekt unterstützen oder zuvor eine Lizenz gekauft haben. Zahlungs- und Rechnungsdaten werden nach spanischem Steuerrecht sechs Jahre aufbewahrt.',
          'Die App führt auf Ihrem PC Diagnoseprotokolle, die Unterhaltungen auslassen sollen, wobei Dateinamen auftauchen können, und die den Entwickler nur erreichen, wenn Sie sie senden. Zu Inhalten sagen die Nutzungsbedingungen (gültig ab 28. Dezember 2026), dass Sie GreenCube nicht für sexuelle Inhalte mit Minderjährigen, Belästigung, Betrug, Einbrüche in Systeme, Schadsoftware oder etwas an Ihrem Wohnort Illegales nutzen dürfen und dass die App Schutzmaßnahmen enthält, sodass manche Anfragen abgelehnt oder blockiert werden können.',
          '**Bei den vernetzten Funktionen kann mehr den PC verlassen.** Laut Entwickler spricht die App mit Ihrem E-Mail-Anbieter und, wenn Sie Google verbinden, mit Google; die Option „Online“ sendet Suchbegriffe an Suchmaschinen und öffentliche Informationsdienste. Die wöchentliche Zählung enthält die Woche, die Installationswoche, die App-Version und das System (Windows, Linux oder Mac), keinen Namen und keine ID, und lässt sich unter Einstellungen > Hilfe abschalten. Die Website erfasst Besuche ohne Cookies und speichert sie 90 Tage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Entwicklers; PromptQuorum hat den Netzwerkverkehr der App nicht geprüft und nicht bestätigt, dass sonst nichts den PC verlässt.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Vom Entwickler',
        content: [
          'Hector Gras, Gründer von GreenCube, hat diese Rezension gelesen, ihn als fair und klar beschrieben und die im November 2026 eingearbeiteten Korrekturen geschickt: die damals aktuelle Version, erschienene Diagramme, Name und Größe des Installers, die Anforderung der Sprout-Stufe und die Versionsnummer der Kaufseite. Am 29. Dezember 2026 schickte er drei weitere Änderungen für Version 0.1.58, die hier nun eingearbeitet sind: Die App ist kostenlos, sie ist quelloffen unter der MIT-Lizenz, und sie läuft unter Windows und Linux. Die Notiz unten sind die eigenen Worte des Gründers vom November 2026, als GreenCube noch ein Einmalkauf war; sie ist keine unabhängige Einschätzung von PromptQuorum. Der Gründer hat außerdem eine kostenlose Lizenz zum Testen angeboten; PromptQuorum hat die App noch nicht ausgeführt.',
          '„Ich bin 16 und habe GreenCube gegründet, weil KI meiner Meinung nach besessen und nicht gemietet werden sollte. In den 1970er-Jahren waren Computer riesige Maschinen, die einigen wenigen Firmen wie IBM gehörten, und alle anderen mieteten Rechenzeit darauf. Dann stellte Apple einen Personal Computer auf die Schreibtische gewöhnlicher Menschen. Heute lebt KI in Rechenzentren, und man zahlt jeden Monat, um sie sich auszuleihen – mit Limits. GreenCube ist meine Wette darauf, dass sie auf den eigenen PC wandert: Man zahlt einmal, es funktioniert offline, und was man schreibt, bleibt einem selbst. Als Nächstes verbessern wir die Lernwerkzeuge und machen die App auf normalen Computern schneller.“',
        ],
        note: '— Hector Gras, Gründer von GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Windows- und Linux-Nutzer, die kostenlose, quelloffene Software** für einen lokalen Assistenten ohne Abo möchten.',
          '**Menschen, die Fragen zu eigenen Dateien stellen wollen**, ohne sie hochzuladen – so der Entwickler.',
          '**Besitzer gewöhnlicher PCs**, da die niedrigste Stufe 8 GB RAM und keine Grafikkarte verlangt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praxisqualität.** PromptQuorum hat die App nicht ausgeführt; Antwortqualität, Geschwindigkeit und Bildergebnisse sind daher nicht bewertet.',
          '**Laufzeit und Modelle.** Keine der geprüften öffentlichen Quellen nennt die Inferenz-Engine, und wie gut andere Modelle oder eigene .gguf-Dateien funktionieren, wurde nicht geprüft.',
          '**Version und Alter.** Die App trägt weiterhin eine Versionsnummer 0.1.x; der Entwickler veröffentlicht ein Änderungsprotokoll.',
          '**Unabhängige Prüfungen.** Der Code ist öffentlich, doch PromptQuorum hat ihn nicht gelesen, und eine Drittprüfung des Netzwerkverkehrs oder der Inhaltseinstellungen der App wurde nicht gesichtet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Mitbewerber',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          { 'App': '[GPT4All](/de/power-local-llm/gpt4all-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Kostenlos / MIT', 'Wichtigster Unterschied': 'Einsteigerfreundlicher quelloffener Desktop-Chat mit guter reiner CPU-Unterstützung' },
          { 'App': '[Jan](/de/power-local-llm/jan-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)', 'Wichtigster Unterschied': 'Datenschutzorientierter quelloffener Offline-Chat-Client mit eigener Engine' },
          { 'App': '[Msty](/de/power-local-llm/msty-review)', 'Plattformen': 'Windows, macOS, Linux', 'Preis / Lizenz': 'Freemium / Closed Source', 'Wichtigster Unterschied': 'Desktop-Client im Verbraucherstil mit Multi-Anbieter-Unterstützung, lokal oder in der Cloud' },
          { 'App': '[Hanoki](/de/power-local-llm/hanoki-review)', 'Plattformen': 'macOS, Linux', 'Preis / Lizenz': 'Kostenlos / MIT', 'Wichtigster Unterschied': 'Verzweigender Chat für den Mac, lokal über Ollama oder per Cloud-API; keine Windows-Version' },
        ],
        note: 'Details der Mitbewerber ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist GreenCube wirklich kostenlos?',
            a: 'Ja. Seit Version 0.1.58 (28. Dezember 2026) ist sie kostenlos und quelloffen unter der MIT-Lizenz, laut Release-Notes und Nutzungsbedingungen des Entwicklers. Unterstützungszahlungen sind freiwillig und schalten in der App nichts frei.',
          },
          {
            q: 'Brauche ich ein Konto?',
            a: 'Nein. Laut Nutzungsbedingungen brauchen Sie weder Konto noch Schlüssel. Die App braucht beim ersten Mal Internet, um ihre Modelle herunterzuladen.',
          },
          {
            q: 'Ich habe eine frühere Version gekauft. Was ändert sich?',
            a: 'Laut Nutzungsbedingungen behalten Sie alle Rechte, die Ihre Lizenz Ihnen gab, und der Entwickler hat sich in seinen Release-Notes bei früheren Käufern bedankt.',
          },
          {
            q: 'Läuft sie unter Linux und Mac?',
            a: 'Unter 64-Bit-Linux läuft sie seit Version 0.1.58, als AppImage oder .deb-Paket. Eine Mac-Version ist als „bald verfügbar“ angekündigt, ohne Datum.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'GreenCube ist eine kostenlose, quelloffene Desktop-KI, die laut Entwickler Gemma 4 auf Ihrem eigenen Windows- oder Linux-PC ausführt und nach dem ersten Download offline funktioniert. Dagegen steht: Sie hat noch eine 0.x-Version, noch keinen Mac-Build, und PromptQuorum konnte weder Qualität noch Netzwerkverhalten prüfen. Sie passt zu Windows- und Linux-Nutzern, die einen kostenlosen lokalen Assistenten wollen und diese Grenzen akzeptieren; [GPT4All](/de/power-local-llm/gpt4all-review) und [Jan](/de/power-local-llm/jan-review) sind weitere kostenlose, quelloffene Optionen zum Vergleich.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GreenCube-Website](https://greencube.app) — Produktüberblick, Hardwarestufen und FAQ, geprüft am 30. Oktober 2026 und erneut am 29. Dezember 2026.',
          '[GreenCube-Download-Seite](https://greencube.app/download) — Plattformen und Systemanforderungen.',
          '[GreenCube-Update-Feed](https://models.greencube.app/updates/latest.json) — Version 0.1.58, veröffentlicht am 28. Dezember 2026.',
          '[GreenCube-Datenschutzerklärung](https://legal.greencube.app/privacy) — Datenverarbeitung und Rechtsgrundlage, gültig ab 28. Dezember 2026.',
          '[GreenCube-GitHub-Release 0.1.58](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — kostenlos und quelloffen (MIT), Linux-Unterstützung und Changelog dieser Version.',
          '[Womit sich GreenCube verbindet](https://greencube.app/connections) — Liste der externen Dienste vom Entwickler.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[GPT4All-Rezension](/de/power-local-llm/gpt4all-review) — die quelloffene Desktop-Chat-App.',
          '[Jan-Rezension](/de/power-local-llm/jan-review) — eine quelloffene Desktop-App mit eigener Engine.',
          '[Msty-Rezension](/de/power-local-llm/msty-review) — ein Desktop-Client für lokale und Cloud-Modelle.',
          '[Lokale LLM-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — der Kategorievergleich für Chat-Apps.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'Reseña de GreenCube: IA sin conexión gratuita para Windows y Linux',
    seoTitle: 'Reseña de GreenCube: IA sin conexión gratuita para Windows y Linux',
    intro:
      'GreenCube es una app de escritorio para Windows y Linux que ejecuta los modelos Gemma 4 de Google en tu propio PC para chatear, programar, generar imágenes y leer archivos. Desde la versión 0.1.58 (28 de diciembre de 2026) es gratuita y de código abierto con licencia MIT; antes se vendía por un único pago de 19.99 euros. Es un producto joven de una empresa española, así que esta reseña se limita a lo que dicen su web, el feed del instalador, la versión de GitHub y la política de privacidad, consultados el 30 de octubre de 2026 y revisados de nuevo, con las correcciones del fundador, el 6 de noviembre y el 29 de diciembre de 2026.',
    metaDescription:
      'Reseña de GreenCube: IA sin conexión gratuita y con licencia MIT para Windows y Linux que ejecuta Gemma 4. Requisitos, niveles de hardware, flujo de datos y dudas.',
    twitterDescription:
      'Reseña de GreenCube: una app de IA gratuita y de código abierto para Windows y Linux que ejecuta Gemma 4 sin conexión. Niveles de hardware, flujo de datos y lo que las fuentes dejan sin confirmar.',
    audience:
      'Usuarios de Windows 10, Windows 11 y Linux que quieren saber si una app de IA sin conexión gratuita y de código abierto merece la pena, y necesitan conocer su coste, el hardware que exige, qué sale del PC y qué no confirman las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de GreenCube',
    targetKeywords: [
      'reseña greencube',
      'greencube ia',
      'ia sin conexión gratis windows linux',
      'ia local código abierto app windows linux',
      'app gemma 4 windows',
      'chat de ia privado pc windows',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube (versión 0.1.58, actualizada el 28 de diciembre de 2026) es una app gratuita y de código abierto para Windows 10 y 11 y Linux de 64 bits que ejecuta Gemma 4 en tu propio PC y, según su desarrollador, mantiene los chats, los archivos y las imágenes en el equipo.** El código es público con licencia MIT; todavía no hay versión para macOS. PromptQuorum no la ha instalado ni probado; todo lo que aparece aquí procede de la web del desarrollador, la versión de GitHub, el feed del instalador y la política de privacidad.',
    quickAnswerTop: {
      es: {
        question: '¿GreenCube funciona de verdad sin conexión?',
        answer:
          'Según el desarrollador, sí tras una configuración única: necesitas internet una vez para descargar el modelo y después funciona sin conexión. Solo se conecta para actualizaciones, para el recuento anónimo semanal (que puedes desactivar) o cuando activas la opción Online. Según el desarrollador, las funciones de correo, Google y reservas también necesitan conexión.',
        bullets: [
          'No hace falta cuenta ni clave para usarla, según las condiciones de servicio del desarrollador.',
          'El modelo se elige según el nivel de tu hardware, desde Seed (sin tarjeta gráfica) hasta Thrive.',
          'La generación de imágenes requiere al menos 12 GB de RAM.',
          'Es gratuita; los pagos de apoyo son opcionales y no desbloquean nada en la app.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es GreenCube?', anchor: 'what-is-greencube' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Requisitos y niveles de hardware', anchor: 'requirements' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Flujo de datos y política de contenido', anchor: 'privacy' },
      { label: 'La palabra del desarrollador', anchor: 'from-the-maker' },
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
            text: 'GreenCube es una IA de escritorio gratuita y de código abierto para Windows y Linux que ejecuta Gemma 4 en tu propio PC y funciona sin conexión tras la primera descarga.',
          },
          {
            type: 'plain-terms',
            text: 'La descargas, dejas que obtenga un modelo de unos pocos gigabytes y, a partir de ahí, chateas, programas y lees archivos en tu PC sin cuenta, suscripción ni límite de uso.',
          },
        ],
        items: [
          'Mantenimiento: la última compilación, 0.1.58, se publicó el 28 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Coste: gratuita. Antes de la versión 0.1.58 era una compra única de 19.99 euros; quienes tienen esa licencia conservan sus derechos y los pagos de apoyo son opcionales.',
          'Dispositivo: Windows 10 u 11, o Linux de 64 bits (AppImage y .deb), con 8 GB de RAM o más; según el desarrollador, pronto habrá versión para Mac.',
          'Modelos: Gemma 4 E2B o E4B según el nivel de hardware; según el desarrollador, además más de 20 modelos a elegir, modelos adaptados a tarjetas gráficas de 6 a 24 GB y tus propios archivos .gguf.',
          'Transparencia: código abierto con licencia MIT, un número de versión 0.x y una empresa como editora (Edunexis SL, España).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en la web, la versión de GitHub, el feed del instalador y la política de privacidad del desarrollador, consultados por primera vez el 30 de octubre de 2026 y revisados de nuevo, con las correcciones del fundador, el 6 de noviembre y el 29 de diciembre de 2026. PromptQuorum no ha instalado, probado ni medido la app y no ha leído su código fuente.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: '¿Qué es GreenCube?',
        content: [
          '**GreenCube es un asistente de IA de escritorio que funciona en tu propio PC con Windows o Linux, sin límite de mensajes, sin créditos y sin cuota.** La web enumera chat y redacción, generación de código y páginas web, generación de imágenes, lectura de PDF y fotos, y herramientas de estudio como tarjetas y cuestionarios, además de exportación a PowerPoint y Word. Los diagramas ya están disponibles, así que la app también dibuja diagramas y gráficos si se lo pides. Desde la versión 0.1.58, según el desarrollador, su pestaña Código abre ocho agentes de programación, como Claude Code, Codex y OpenCode, conectados al modelo de tu PC.',
          'La publica Edunexis SL, de Cartagena (España), con el nombre de producto [GreenCube](https://greencube.app). Las propias preguntas frecuentes del desarrollador son sinceras sobre el equilibrio: las IA en la nube más grandes son más inteligentes, y GreenCube ofrece a cambio ausencia de límites, uso sin conexión y propiedad.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**GreenCube se descarga como un instalador normal para Windows (.exe) y Linux (AppImage o .deb); las fuentes no mencionan ningún paso en terminal, solo una descarga única del modelo.**',
        ],
        columns: ['Elemento', 'Detalles'],
        rows: [
          { 'Elemento': 'Plataforma', 'Detalles': 'Windows 10 y 11, y Linux de 64 bits; la versión para Mac figura como «próximamente»' },
          { 'Elemento': 'Descarga', 'Detalles': '[Descargas de GreenCube](https://greencube.app/download): GreenCube_0.1.58_x64-setup.exe (22 MB) para Windows, AppImage o .deb para Linux' },
          { 'Elemento': 'Precio', 'Detalles': 'Gratuita; las versiones anteriores costaban 19.99 €' },
          { 'Elemento': 'Sitio web', 'Detalles': '[greencube.app](https://greencube.app)' },
          { 'Elemento': 'Política de privacidad', 'Detalles': '[Política de privacidad de GreenCube](https://legal.greencube.app/privacy)' },
          { 'Elemento': 'Código fuente', 'Detalles': '[GitHub](https://github.com/greencube-ai/greencube), licencia MIT' },
        ],
        note: 'Versión revisada: 0.1.58, publicada el 28 de diciembre de 2026 según el [feed de actualizaciones](https://models.greencube.app/updates/latest.json) y la [versión de GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) del desarrollador. El desarrollador anunció en esas notas el cambio a gratuita, código abierto y Linux. Esta reseña sigue el feed y la versión porque describen la compilación que reciben los usuarios.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos y niveles de hardware',
        content: [
          '**GreenCube necesita Windows 10 u 11, o Linux de 64 bits, con unos 8 GB de RAM y 5 GB de espacio libre en disco; la memoria decide qué cabe y una tarjeta gráfica decide la velocidad.**',
        ],
        columns: ['Nivel', 'Requisito'],
        rows: [
          { 'Nivel': 'Seed', 'Requisito': 'Unos 8 GB de RAM, sin tarjeta gráfica' },
          { 'Nivel': 'Sprout', 'Requisito': '16 GB de RAM, u 8 GB de RAM con tarjeta de 4 GB' },
          { 'Nivel': 'Bloom', 'Requisito': 'Tarjeta de 8 GB o más, o una de 4 GB con 16 GB de RAM' },
          { 'Nivel': 'Thrive', 'Requisito': 'Tarjeta de 8 GB o más y 24 GB de RAM o más' },
        ],
        note: 'Sin tarjeta gráfica funciona, pero más despacio. La generación de imágenes requiere al menos 12 GB de RAM. El instalador de Windows pesa 22 MB; la descarga del modelo añade unos pocos gigabytes. La fila Sprout sigue la corrección del fundador; las demás filas siguen la web.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Los pasos siguen la web del desarrollador; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Descarga la app',
            whyItMatters: 'Consigue el instalador de Windows o el AppImage o .deb de Linux en la [página de descargas](https://greencube.app/download); no hay nada que comprar.',
          },
          {
            title: 'Instálala',
            whyItMatters: 'Ejecuta el instalador en un PC con Windows 10 u 11, o instala el paquete de Linux, con 8 GB de RAM o más.',
          },
          {
            title: 'Deja que descargue el modelo',
            whyItMatters: 'La app descarga una sola vez el modelo de tu nivel de hardware, de unos pocos gigabytes; no hace falta cuenta.',
          },
          {
            title: 'Trabaja sin conexión',
            whyItMatters: 'Tras la descarga, el chat, la programación y la lectura de archivos funcionan sin conexión.',
          },
          {
            title: 'Decide sobre Online',
            whyItMatters: 'Activa la opción Online solo si quieres búsquedas en la web; de lo contrario está desactivada.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo que sigue procede de la web del desarrollador.**',
        ],
        items: [
          '**Chat y archivos.** Chat y lectura de PDF, fotos y capturas de pantalla.',
          '**Código y páginas web.** Crea apps, sitios y juegos a partir de una descripción.',
          '**Imágenes.** Generación de imágenes en equipos con al menos 12 GB de RAM.',
          '**Estudio y exportación.** Tarjetas de memoria, cuestionarios, tablas y exportación a PowerPoint y Word.',
          '**Idiomas.** La propia web se ofrece en unos 20 idiomas; no se indica en qué idiomas responde bien el modelo.',
          '**Correo, archivos y borradores.** Desde la versión 0.1.52, según el desarrollador: preguntas sobre Gmail, iCloud, Yahoo y otros correos IMAP (con contraseña de aplicación), respuestas y mensajes de WhatsApp preparados, orden de la bandeja de entrada, una lista de tus suscripciones sacada de los recibos con la página para cancelar cada una (el último botón lo pulsas tú) y búsqueda de archivos por su nombre en Documentos, Escritorio y Descargas, que luego lee para responderte. Outlook y Microsoft 365 no son compatibles. En Linux, conectar Google, cuentas de correo y reservas de Cal.com o Calendly todavía no está listo, según el desarrollador; GreenCube sigue redactando correos para que los copies.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y política de contenido',
        content: [
          '**Según la política de privacidad (vigente desde el 28 de diciembre de 2026), las conversaciones, los documentos, las imágenes, los recuerdos y los ajustes se crean y se guardan en tu ordenador, y el desarrollador dice que nunca los recibe.** La empresa sí gestiona datos técnicos para enviarte descargas y actualizaciones (el servidor de descargas ve tu dirección IP), un recuento anónimo semanal de la app, los correos de soporte y los datos de pago si apoyas el proyecto o compraste una licencia antes. Los registros de pagos y facturas se conservan seis años por la ley fiscal española.',
          'La app guarda en tu PC registros de diagnóstico diseñados para excluir las conversaciones, aunque pueden aparecer nombres de archivo, y solo llegan al desarrollador si los envías. Sobre el contenido, las condiciones de servicio (vigentes desde el 28 de diciembre de 2026) dicen que no puedes usar GreenCube para contenido sexual con menores, acoso, fraude, intrusiones en sistemas, malware ni nada ilegal donde vivas, y que la app incluye medidas de seguridad, por lo que algunas solicitudes pueden rechazarse o bloquearse.',
          '**Con las funciones conectadas puede salir más información del PC.** Según el desarrollador, la app se comunica con tu proveedor de correo y, si conectas Google, con Google; la opción Online envía términos de búsqueda a buscadores y servicios públicos de información. El recuento semanal contiene la semana, la semana de instalación, la versión de la app y el sistema (Windows, Linux o Mac), sin nombre ni ID, y se puede desactivar en Ajustes > Ayuda. La web registra las visitas sin cookies y las conserva 90 días.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas son declaraciones del propio desarrollador; PromptQuorum no ha auditado el tráfico de red de la app ni ha confirmado que no salga nada más del PC.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'La palabra del desarrollador',
        content: [
          'Hector Gras, fundador de GreenCube, leyó esta reseña, la describió como justa y clara y envió las correcciones aplicadas en noviembre de 2026: la versión de entonces, los diagramas ya disponibles, el nombre y el tamaño del instalador, el requisito del nivel Sprout y el número de versión de la página de compra. El 29 de diciembre de 2026 envió tres cambios más para la versión 0.1.58, ya aplicados aquí: la app es gratuita, es de código abierto con licencia MIT y funciona en Windows y Linux. La nota de abajo son las palabras del propio fundador de noviembre de 2026, cuando GreenCube aún era una compra única; no es una valoración independiente de PromptQuorum. El fundador también ofreció una licencia gratuita para probarla; PromptQuorum aún no ha ejecutado la app.',
          '«Tengo 16 años y empecé GreenCube porque creo que la IA está para tenerla en propiedad, no para alquilarla. En los años 70, los equipos eran máquinas gigantes que pertenecían a unas pocas empresas como IBM, y todos los demás alquilaban tiempo en ellas. Luego Apple puso un PC personal en los escritorios de la gente corriente. Hoy la IA vive en centros de datos y se paga cada mes por tomarla prestada, con límites. GreenCube es mi apuesta de que pase a tu propio PC: pagas una vez, funciona sin conexión y lo que escribes sigue siendo tuyo. Lo siguiente es mejorar las herramientas de estudio y hacer la app más rápida en equipos cotidianos.»',
        ],
        note: '— Hector Gras, fundador de GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows y Linux que quieren software gratuito y de código abierto** para un asistente local, sin suscripción.',
          '**Personas que quieren hacer preguntas sobre sus propios archivos** sin subirlos, según el desarrollador.',
          '**Propietarios de PC corrientes**, ya que el nivel más bajo necesita 8 GB de RAM y ninguna tarjeta gráfica.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad en la práctica.** PromptQuorum no ejecutó la app, así que no se evalúan la calidad de las respuestas, la velocidad ni los resultados de las imágenes.',
          '**Motor y modelos.** Ninguna de las fuentes públicas consultadas nombra el motor de inferencia, y no se ha comprobado cómo funcionan otros modelos o tus archivos .gguf.',
          '**Versión y antigüedad.** La app sigue en una versión 0.1.x; el desarrollador publica un registro de cambios.',
          '**Comprobaciones independientes.** El código es público, pero PromptQuorum no lo ha leído y no se revisó ninguna evaluación de terceros del tráfico de red ni de los ajustes de contenido de la app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          { 'App': '[GPT4All](/es/power-local-llm/gpt4all-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Chat de escritorio de código abierto apto para principiantes, con buen soporte solo para CPU' },
          { 'App': '[Jan](/es/power-local-llm/jan-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Gratis / Apache 2.0 (variante)', 'Diferencia clave': 'Cliente de chat sin conexión de código abierto centrado en la privacidad, con motor propio' },
          { 'App': '[Msty](/es/power-local-llm/msty-review)', 'Plataformas': 'Windows, macOS, Linux', 'Precio / licencia': 'Freemium / código cerrado', 'Diferencia clave': 'Cliente de escritorio de estilo comercial con varios proveedores, locales o en la nube' },
          { 'App': '[Hanoki](/es/power-local-llm/hanoki-review)', 'Plataformas': 'macOS, Linux', 'Precio / licencia': 'Gratis / MIT', 'Diferencia clave': 'Chat con ramificaciones para Mac, local mediante Ollama o con API en la nube; sin versión para Windows' },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿GreenCube es realmente gratuita?',
            a: 'Sí. Desde la versión 0.1.58 (28 de diciembre de 2026) es gratuita y de código abierto con licencia MIT, según las notas de versión y las condiciones del desarrollador. Los pagos de apoyo son opcionales y no desbloquean nada en la app.',
          },
          {
            q: '¿Necesito una cuenta?',
            a: 'No. Las condiciones dicen que no hace falta cuenta ni clave. La app necesita internet la primera vez, para descargar sus modelos.',
          },
          {
            q: 'Compré una versión anterior. ¿Qué cambia?',
            a: 'Las condiciones dicen que conservas todos los derechos que te daba tu licencia, y el desarrollador dio las gracias a los compradores anteriores en sus notas de versión.',
          },
          {
            q: '¿Funciona en Linux y Mac?',
            a: 'En Linux de 64 bits funciona desde la versión 0.1.58, como AppImage o paquete .deb. La versión para Mac figura como «próximamente», sin fecha.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'GreenCube es una IA de escritorio gratuita y de código abierto que, según su desarrollador, ejecuta Gemma 4 en tu propio PC con Windows o Linux y funciona sin conexión tras la primera descarga. En contra, sigue en una versión 0.x, aún no tiene versión para Mac y PromptQuorum no pudo verificar su calidad ni su comportamiento de red. Encaja con usuarios de Windows y Linux que quieren un asistente local sin coste y aceptan esos límites; [GPT4All](/es/power-local-llm/gpt4all-review) y [Jan](/es/power-local-llm/jan-review) son otras opciones gratuitas y de código abierto para comparar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de GreenCube](https://greencube.app) — resumen del producto, niveles de hardware y preguntas frecuentes, consultada el 30 de octubre de 2026 y de nuevo el 29 de diciembre de 2026.',
          '[Página de descargas de GreenCube](https://greencube.app/download) — plataformas y requisitos del sistema.',
          '[Feed de actualizaciones de GreenCube](https://models.greencube.app/updates/latest.json) — versión 0.1.58, publicada el 28 de diciembre de 2026.',
          '[Política de privacidad de GreenCube](https://legal.greencube.app/privacy) — tratamiento de datos y base jurídica, vigente desde el 28 de diciembre de 2026.',
          '[Versión 0.1.58 de GreenCube en GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — gratuita y de código abierto (MIT), compatibilidad con Linux y registro de cambios de esta versión.',
          '[A qué se conecta GreenCube](https://greencube.app/connections) — lista de servicios externos del desarrollador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de GPT4All](/es/power-local-llm/gpt4all-review) — la app de chat de escritorio de código abierto.',
          '[Reseña de Jan](/es/power-local-llm/jan-review) — una app de escritorio de código abierto con motor propio.',
          '[Reseña de Msty](/es/power-local-llm/msty-review) — un cliente de escritorio para modelos locales y en la nube.',
          '[Asistentes de chat con LLM locales: comparativa](/es/power-local-llm/local-llm-chat-assistants-compared) — la comparativa de la categoría de apps de chat.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'Test de GreenCube : IA hors ligne gratuite pour Windows et Linux',
    seoTitle: 'Test de GreenCube : IA hors ligne gratuite pour Windows et Linux',
    intro:
      'GreenCube est une application de bureau pour Windows et Linux qui exécute les modèles Gemma 4 de Google sur votre propre PC pour discuter, programmer, générer des images et lire des fichiers. Depuis la version 0.1.58 (28 décembre 2026), elle est gratuite et open source sous licence MIT ; auparavant, elle était vendue pour un paiement unique de 19,99 euros. C\'est un produit récent d\'une entreprise espagnole, donc ce test se limite à ce que disent son site, le flux de l\'installateur, la version GitHub et la politique de confidentialité, consultés le 30 octobre 2026 et revérifiés, avec les corrections du fondateur, les 6 novembre et 29 décembre 2026.',
    metaDescription:
      'Test de GreenCube : IA hors ligne gratuite sous licence MIT pour Windows et Linux, qui exécute Gemma 4. Prérequis, niveaux matériels, flux de données, questions ouvertes.',
    twitterDescription:
      'Test de GreenCube : une application d\'IA gratuite et open source pour Windows et Linux qui exécute Gemma 4 hors ligne. Niveaux matériels, flux de données et points non confirmés.',
    audience:
      'Utilisateurs de Windows 10, Windows 11 et Linux qui se demandent si une application d\'IA hors ligne gratuite et open source vaut le coup et veulent connaître son coût, le matériel requis, ce qui quitte le PC et ce que les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test GreenCube',
    targetKeywords: [
      'test greencube',
      'greencube ia',
      'ia hors ligne gratuite windows linux',
      'ia locale open source application windows linux',
      'application gemma 4 windows',
      'chat ia privé pc windows',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube (version 0.1.58, mise à jour le 28 décembre 2026) est une application gratuite et open source pour Windows 10 et 11 et Linux 64 bits qui exécute Gemma 4 sur votre propre PC et, selon son éditeur, garde conversations, fichiers et images sur la machine.** Le code est public sous licence MIT ; il n\'existe pas encore de version macOS. PromptQuorum ne l\'a ni installée ni testée ; tout ce qui figure ici provient du site de l\'éditeur, de la version GitHub, du flux de l\'installateur et de la politique de confidentialité.',
    quickAnswerTop: {
      fr: {
        question: 'GreenCube fonctionne-t-elle vraiment hors ligne ?',
        answer:
          'Selon l\'éditeur, oui après une configuration unique : il faut Internet une fois pour télécharger le modèle, puis l\'application fonctionne sans connexion. Elle ne se connecte que pour les mises à jour, pour le comptage anonyme hebdomadaire (désactivable) ou quand vous activez l\'option En ligne. Selon l\'éditeur, les fonctions e-mail, Google et réservation exigent aussi une connexion.',
        bullets: [
          'Aucun compte ni aucune clé n\'est nécessaire pour l\'utiliser, d\'après les conditions d\'utilisation de l\'éditeur.',
          'Le modèle dépend de votre niveau matériel, de Seed (sans carte graphique) à Thrive.',
          'La génération d\'images exige au moins 12 Go de RAM.',
          'Elle est gratuite ; les paiements de soutien sont facultatifs et ne débloquent rien dans l\'application.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que GreenCube ?', anchor: 'what-is-greencube' },
      { label: 'Où l\'obtenir', anchor: 'get-it' },
      { label: 'Configuration requise et niveaux matériels', anchor: 'requirements' },
      { label: 'Pour démarrer', anchor: 'getting-started' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Flux de données et politique de contenu', anchor: 'privacy' },
      { label: 'Le mot du développeur', anchor: 'from-the-maker' },
      { label: 'À qui elle s\'adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'GreenCube est une IA de bureau gratuite et open source pour Windows et Linux, qui exécute Gemma 4 sur votre propre PC et fonctionne hors ligne après le premier téléchargement.',
          },
          {
            type: 'plain-terms',
            text: 'Vous la téléchargez, la laissez récupérer un modèle de quelques gigaoctets, puis vous discutez, programmez et lisez des fichiers sur votre PC, sans compte, sans abonnement et sans limite d\'utilisation.',
          },
        ],
        items: [
          'Maintenance : la dernière version, 0.1.58, a été publiée le 28 décembre 2026, donc aucun avertissement de projet abandonné ne s\'applique.',
          'Coût : gratuite. Avant la version 0.1.58, c\'était un achat unique de 19,99 euros ; les détenteurs de cette licence conservent leurs droits et les paiements de soutien sont facultatifs.',
          'Appareil : Windows 10 ou 11, ou Linux 64 bits (AppImage et .deb), avec 8 Go de RAM ou plus ; selon l\'éditeur, une version Mac arrive bientôt.',
          'Modèles : Gemma 4 E2B ou E4B selon le niveau matériel ; selon l\'éditeur, aussi plus de 20 modèles au choix, des modèles adaptés aux cartes graphiques de 6 à 24 Go et vos propres fichiers .gguf.',
          'Transparence : open source sous licence MIT, un numéro de version 0.x et une entreprise comme éditeur (Edunexis SL, Espagne).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test repose sur le site, la version GitHub, le flux de l\'installateur et la politique de confidentialité de l\'éditeur, consultés pour la première fois le 30 octobre 2026 et revérifiés, avec les corrections du fondateur, les 6 novembre et 29 décembre 2026. PromptQuorum n\'a ni installé, ni testé, ni mesuré l\'application et n\'a pas lu son code source.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'Qu\'est-ce que GreenCube ?',
        content: [
          '**GreenCube est un assistant d\'IA de bureau qui fonctionne sur votre propre PC Windows ou Linux, sans limite de messages, sans crédits et sans frais.** Le site cite la discussion et la rédaction, la génération de code et de pages web, la génération d\'images, la lecture de PDF et de photos, ainsi que des outils d\'étude comme les cartes mémoire et les quiz, avec export vers PowerPoint et Word. Les diagrammes sont disponibles : l\'application dessine donc aussi des diagrammes et des graphiques à la demande. Depuis la version 0.1.58, selon l\'éditeur, son onglet Code ouvre huit agents de programmation, comme Claude Code, Codex et OpenCode, connectés au modèle de votre PC.',
          'Elle est publiée par Edunexis SL, basée à Carthagène (Espagne), sous le nom de produit [GreenCube](https://greencube.app). La FAQ de l\'éditeur est franche sur le compromis : les plus grandes IA du cloud sont plus intelligentes, et GreenCube propose en échange l\'absence de limites, l\'usage hors ligne et la propriété.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**GreenCube se télécharge comme un installateur classique pour Windows (.exe) et Linux (AppImage ou .deb) ; les sources ne mentionnent aucune étape dans le terminal, seulement un téléchargement unique du modèle.**',
        ],
        columns: ['Élément', 'Détails'],
        rows: [
          { 'Élément': 'Plateforme', 'Détails': 'Windows 10 et 11, et Linux 64 bits ; une version Mac est annoncée comme « bientôt disponible »' },
          { 'Élément': 'Téléchargement', 'Détails': '[Téléchargements GreenCube](https://greencube.app/download) : GreenCube_0.1.58_x64-setup.exe (22 Mo) pour Windows, AppImage ou .deb pour Linux' },
          { 'Élément': 'Prix', 'Détails': 'Gratuite ; les versions précédentes coûtaient 19,99 €' },
          { 'Élément': 'Site web', 'Détails': '[greencube.app](https://greencube.app)' },
          { 'Élément': 'Politique de confidentialité', 'Détails': '[Politique de confidentialité de GreenCube](https://legal.greencube.app/privacy)' },
          { 'Élément': 'Code source', 'Détails': '[GitHub](https://github.com/greencube-ai/greencube), licence MIT' },
        ],
        note: 'Version testée : 0.1.58, publiée le 28 décembre 2026 d\'après le [flux de mises à jour](https://models.greencube.app/updates/latest.json) et la [version GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) de l\'éditeur. L\'éditeur a annoncé dans ces notes le passage à la gratuité, à l\'open source et à Linux. Ce test suit le flux et la version, car ils décrivent la build que reçoivent les utilisateurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise et niveaux matériels',
        content: [
          '**GreenCube demande Windows 10 ou 11, ou Linux 64 bits, avec environ 8 Go de RAM et 5 Go d\'espace disque libre ; la mémoire décide de ce qui tient et la carte graphique de la vitesse.**',
        ],
        columns: ['Niveau', 'Configuration requise'],
        rows: [
          { 'Niveau': 'Seed', 'Configuration requise': 'Environ 8 Go de RAM, sans carte graphique' },
          { 'Niveau': 'Sprout', 'Configuration requise': '16 Go de RAM, ou 8 Go de RAM avec carte de 4 Go' },
          { 'Niveau': 'Bloom', 'Configuration requise': 'Carte de 8 Go ou plus, ou carte de 4 Go avec 16 Go de RAM' },
          { 'Niveau': 'Thrive', 'Configuration requise': 'Carte de 8 Go ou plus et 24 Go de RAM ou plus' },
        ],
        note: 'Sans carte graphique, l\'application fonctionne mais plus lentement. La génération d\'images exige au moins 12 Go de RAM. L\'installateur Windows pèse 22 Mo ; le téléchargement du modèle ajoute quelques gigaoctets. La ligne Sprout suit la correction du fondateur ; les autres lignes suivent le site.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour démarrer',
        content: [
          '**Les étapes suivent le site de l\'éditeur ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Télécharger l\'application',
            whyItMatters: 'Récupérez l\'installateur Windows ou l\'AppImage ou le .deb Linux sur la [page de téléchargement](https://greencube.app/download) ; il n\'y a rien à acheter.',
          },
          {
            title: 'L\'installer',
            whyItMatters: 'Lancez l\'installateur sur un PC Windows 10 ou 11, ou installez le paquet Linux, avec 8 Go de RAM ou plus.',
          },
          {
            title: 'Laisser télécharger le modèle',
            whyItMatters: 'L\'application télécharge une seule fois le modèle de votre niveau matériel, soit quelques gigaoctets ; aucun compte n\'est nécessaire.',
          },
          {
            title: 'Travailler hors ligne',
            whyItMatters: 'Une fois le téléchargement terminé, le chat, le code et la lecture de fichiers fonctionnent sans connexion.',
          },
          {
            title: 'Décider pour l\'option En ligne',
            whyItMatters: 'N\'activez l\'option En ligne que si vous voulez des recherches sur le web ; elle est désactivée par défaut.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous provient du site de l\'éditeur.**',
        ],
        items: [
          '**Chat et fichiers.** Chat, plus lecture de PDF, de photos et de captures d\'écran.',
          '**Code et pages web.** Crée des applications, des sites et des jeux à partir d\'une description.',
          '**Images.** Génération d\'images sur les machines disposant d\'au moins 12 Go de RAM.',
          '**Étude et export.** Fiches de révision, quiz, tableaux, et export vers PowerPoint et Word.',
          '**Langues.** Le site lui-même est proposé dans une vingtaine de langues ; les langues dans lesquelles le modèle répond bien ne sont pas précisées.',
          '**E-mails, fichiers et brouillons.** Depuis la version 0.1.52, selon l\'éditeur : questions sur Gmail, iCloud, Yahoo et d\'autres messageries IMAP (avec un mot de passe d\'application), réponses et messages WhatsApp préparés, rangement de la boîte de réception, liste de vos abonnements tirée de vos reçus avec la page de résiliation de chacun (vous cliquez vous-même sur le dernier bouton) et recherche de fichiers par leur nom dans Documents, Bureau et Téléchargements, qu\'il lit ensuite pour vous répondre. Outlook et Microsoft 365 ne sont pas pris en charge. Sous Linux, la connexion à Google, aux comptes e-mail et aux réservations Cal.com ou Calendly n\'est pas encore prête, selon l\'éditeur ; GreenCube rédige toujours des e-mails à copier.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et politique de contenu',
        content: [
          '**Selon la politique de confidentialité (en vigueur depuis le 28 décembre 2026), les conversations, documents, images, souvenirs et réglages sont créés et stockés sur votre ordinateur, et l\'éditeur affirme ne jamais les recevoir.** L\'entreprise traite en revanche des données techniques pour vous envoyer téléchargements et mises à jour (le serveur de téléchargement voit votre adresse IP), un comptage anonyme par semaine venant de l\'application, les e-mails d\'assistance et les données de paiement si vous soutenez le projet ou aviez acheté une licence. Les justificatifs de paiement et les factures sont conservés six ans selon le droit fiscal espagnol.',
          'L\'application conserve sur votre PC des journaux de diagnostic conçus pour exclure les conversations, même si des noms de fichiers peuvent y figurer, et ils ne parviennent à l\'éditeur que si vous les envoyez. Côté contenu, les conditions d\'utilisation (en vigueur depuis le 28 décembre 2026) disent que vous ne devez pas utiliser GreenCube pour des contenus sexuels impliquant des mineurs, du harcèlement, de la fraude, des intrusions dans des systèmes, des logiciels malveillants ni rien d\'illégal là où vous vivez, et que l\'application comporte des mesures de sécurité : certaines demandes peuvent donc être refusées ou bloquées.',
          '**Avec les fonctions connectées, davantage de données peuvent quitter le PC.** Selon l\'éditeur, l\'application communique avec votre fournisseur de messagerie et, si vous connectez Google, avec Google ; l\'option En ligne envoie des termes de recherche à des moteurs et à des services d\'information publics. Le comptage hebdomadaire contient la semaine, la semaine d\'installation, la version de l\'application et le système (Windows, Linux ou Mac), sans nom ni identifiant, et se désactive dans Réglages > Aide. Le site enregistre les visites sans cookies et les conserve 90 jours.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l\'éditeur ; PromptQuorum n\'a pas audité le trafic réseau de l\'application ni confirmé que rien d\'autre ne quitte le PC.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'Le mot du développeur',
        content: [
          'Hector Gras, fondateur de GreenCube, a lu ce test, l\'a jugé juste et clair, et a envoyé les corrections appliquées en novembre 2026 : la version alors actuelle, les diagrammes désormais disponibles, le nom et la taille de l\'installateur, l\'exigence du niveau Sprout et le numéro de version de la page d\'achat. Le 29 décembre 2026, il a envoyé trois autres changements pour la version 0.1.58, désormais appliqués ici : l\'application est gratuite, open source sous licence MIT et fonctionne sous Windows et Linux. La note ci-dessous reprend les propres mots du fondateur de novembre 2026, quand GreenCube était encore un achat unique ; ce n\'est pas une évaluation indépendante de PromptQuorum. Le fondateur a aussi proposé une licence gratuite pour tester ; PromptQuorum n\'a pas encore exécuté l\'application.',
          '« J\'ai 16 ans et j\'ai lancé GreenCube parce que je pense que l\'IA est faite pour être possédée, pas louée. Dans les années 1970, les ordinateurs étaient des machines géantes appartenant à quelques entreprises comme IBM, et tous les autres y louaient du temps de calcul. Puis Apple a posé un ordinateur personnel sur le bureau de monsieur Tout-le-monde. Aujourd\'hui, l\'IA vit dans des centres de données et on paie chaque mois pour l\'emprunter, avec des limites. GreenCube est mon pari qu\'elle s\'installe sur votre propre PC : vous payez une fois, elle fonctionne hors ligne et ce que vous écrivez reste à vous. Prochaine étape : améliorer les outils d\'étude et rendre l\'application plus rapide sur les ordinateurs de tous les jours. »',
        ],
        note: '— Hector Gras, fondateur de GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s\'adresse',
        items: [
          '**Les utilisateurs de Windows et de Linux qui veulent un logiciel gratuit et open source** pour un assistant local, sans abonnement.',
          '**Les personnes qui veulent interroger leurs propres fichiers** sans les téléverser, selon l\'éditeur.',
          '**Les possesseurs de PC ordinaires**, puisque le niveau le plus bas exige 8 Go de RAM et aucune carte graphique.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité à l\'usage.** PromptQuorum n\'a pas exécuté l\'application ; qualité des réponses, vitesse et résultats d\'images ne sont donc pas évalués.',
          '**Moteur et modèles.** Aucune des sources publiques consultées ne nomme le moteur d\'inférence, et le fonctionnement d\'autres modèles ou de vos fichiers .gguf n\'a pas été vérifié.',
          '**Version et ancienneté.** L\'application reste en version 0.1.x ; l\'éditeur publie un journal des modifications.',
          '**Vérifications indépendantes.** Le code est public, mais PromptQuorum ne l\'a pas lu, et aucune évaluation par un tiers du trafic réseau ou des réglages de contenu de l\'application n\'a été consultée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['App', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          { 'App': '[GPT4All](/fr/power-local-llm/gpt4all-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Chat de bureau open source pour débutants, avec un bon support du CPU seul' },
          { 'App': '[Jan](/fr/power-local-llm/jan-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Gratuit / Apache 2.0 (variante)', 'Différence clé': 'Client de chat hors ligne open source axé sur la confidentialité, avec son propre moteur' },
          { 'App': '[Msty](/fr/power-local-llm/msty-review)', 'Plateformes': 'Windows, macOS, Linux', 'Prix / licence': 'Freemium / code fermé', 'Différence clé': 'Client de bureau grand public multi-fournisseurs, en local ou dans le cloud' },
          { 'App': '[Hanoki](/fr/power-local-llm/hanoki-review)', 'Plateformes': 'macOS, Linux', 'Prix / licence': 'Gratuit / MIT', 'Différence clé': 'Chat à branches pour Mac, en local via Ollama ou via des API cloud ; pas de version Windows' },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'GreenCube est-elle vraiment gratuite ?',
            a: 'Oui. Depuis la version 0.1.58 (28 décembre 2026), elle est gratuite et open source sous licence MIT, selon les notes de version et les conditions de l\'éditeur. Les paiements de soutien sont facultatifs et ne débloquent rien dans l\'application.',
          },
          {
            q: 'Ai-je besoin d\'un compte ?',
            a: 'Non. Les conditions indiquent qu\'aucun compte ni aucune clé n\'est nécessaire. L\'application a besoin d\'Internet la première fois, pour télécharger ses modèles.',
          },
          {
            q: 'J\'ai acheté une version précédente. Qu\'est-ce qui change ?',
            a: 'Les conditions indiquent que vous gardez tous les droits que votre licence vous donnait, et l\'éditeur a remercié les acheteurs précédents dans ses notes de version.',
          },
          {
            q: 'Fonctionne-t-elle sous Linux et Mac ?',
            a: 'Elle fonctionne sous Linux 64 bits depuis la version 0.1.58, en AppImage ou en paquet .deb. Une version Mac est annoncée comme « bientôt disponible », sans date.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'GreenCube est une IA de bureau gratuite et open source qui, selon son éditeur, exécute Gemma 4 sur votre propre PC Windows ou Linux et fonctionne hors ligne après le premier téléchargement. En contrepartie, elle reste en version 0.x, n\'a pas encore de version Mac, et PromptQuorum n\'a pu vérifier ni sa qualité ni son comportement réseau. Elle convient aux utilisateurs de Windows et de Linux qui veulent un assistant local sans frais et acceptent ces limites ; [GPT4All](/fr/power-local-llm/gpt4all-review) et [Jan](/fr/power-local-llm/jan-review) sont d\'autres options gratuites et open source à comparer.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de GreenCube](https://greencube.app) — présentation du produit, niveaux matériels et FAQ, consulté le 30 octobre 2026 puis le 29 décembre 2026.',
          '[Page de téléchargement de GreenCube](https://greencube.app/download) — plateformes et configuration requise.',
          '[Flux de mises à jour de GreenCube](https://models.greencube.app/updates/latest.json) — version 0.1.58, publiée le 28 décembre 2026.',
          '[Politique de confidentialité de GreenCube](https://legal.greencube.app/privacy) — traitement des données et base légale, en vigueur depuis le 28 décembre 2026.',
          '[Version GitHub 0.1.58 de GreenCube](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — gratuite et open source (MIT), prise en charge de Linux et journal des modifications de cette version.',
          '[Ce à quoi GreenCube se connecte](https://greencube.app/connections) — liste des services externes établie par l\'éditeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de GPT4All](/fr/power-local-llm/gpt4all-review) — l\'application de chat de bureau open source.',
          '[Test de Jan](/fr/power-local-llm/jan-review) — une application de bureau open source avec son propre moteur.',
          '[Test de Msty](/fr/power-local-llm/msty-review) — un client de bureau pour modèles locaux et cloud.',
          '[Assistants de chat LLM locaux : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — le comparatif de la catégorie des applications de chat.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'GreenCubeレビュー：WindowsとLinuxで使える無料のオフラインAI',
    seoTitle: 'GreenCubeレビュー：WindowsとLinuxで使える無料のオフラインAI',
    intro:
      'GreenCubeは、GoogleのGemma 4モデルを自分のPC上で動かし、チャット、コーディング、画像生成、ファイルの読み取りに使えるWindows・Linux向けデスクトップアプリです。バージョン0.1.58（2026年12月28日）から無料で、MITライセンスのオープンソースになりました。それ以前は19.99ユーロの1回払いで販売されていました。できて間もない製品でスペインの企業が手がけているため、このレビューは公式サイト、インストーラーの更新フィード、GitHubのリリース、プライバシーポリシーの記載の範囲にとどめており、2026年10月30日に確認し、創業者の訂正を反映して2026年11月6日と12月29日に再確認しました。',
    metaDescription:
      'GreenCubeレビュー：Gemma 4を動かすMITライセンスの無料オフラインAI（Windows・Linux対応）。動作要件、ハードウェア区分、データの流れ、未確認の点。',
    twitterDescription:
      'GreenCubeレビュー：Gemma 4をオフラインで動かす、WindowsとLinux向けの無料オープンソースAIアプリ。ハードウェア区分、データの流れ、情報源が確認していない点。',
    audience:
      '無料のオープンソースのオフラインAIアプリを試す価値があるか検討しているWindows 10・11およびLinuxユーザーで、費用、必要なハードウェア、PCの外に出るデータ、情報源が確認していない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'GreenCube レビュー',
    targetKeywords: [
      'greencube レビュー',
      'greencube ai',
      'オフライン ai 無料 windows linux',
      'オープンソース ローカル ai アプリ windows linux',
      'gemma 4 windows アプリ',
      'プライベート ai チャット windows pc',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube（バージョン0.1.58、2026年12月28日更新）は、Gemma 4を自分のPC上で動かす、Windows 10・11と64ビットLinux向けの無料のオープンソースアプリで、開発者によれば、チャット、ファイル、画像はPC内にとどまります。** コードはMITライセンスで公開されており、macOS版はまだありません。PromptQuorumはインストールも検証も行っておらず、ここでの記述はすべて開発者の公式サイト、GitHubのリリース、インストーラーの更新フィード、プライバシーポリシーに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'GreenCubeは本当にオフラインで動作しますか？',
        answer:
          '開発者によれば、1回のセットアップ後はオフラインで動きます。モデルのダウンロードに最初の1回だけインターネットが必要で、その後は接続なしで動作します。オンラインになるのは、更新、週1回の匿名カウント（オフにできます）、またはオンライン機能をオンにしたときだけです。開発者によれば、メール、Google、予約の機能にも接続が必要です。',
        bullets: [
          '利用にアカウントやキーは不要です（開発者の利用規約より）。',
          'モデルはハードウェア区分によって決まり、グラフィックスカードなしのSeedから最上位のThriveまであります。',
          '画像生成には12GB以上のRAMが必要です。',
          '無料で、支援の支払いは任意で、アプリ内の機能が解放されることはありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '簡単な回答', anchor: 'quick-answer' },
      { label: 'GreenCubeとは', anchor: 'what-is-greencube' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '動作要件とハードウェア区分', anchor: 'requirements' },
      { label: '使い始める手順', anchor: 'getting-started' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'データの流れとコンテンツ方針', anchor: 'privacy' },
      { label: '開発者より', anchor: 'from-the-maker' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合・代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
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
            text: 'GreenCubeは、Gemma 4を自分のPC上で動かし、初回ダウンロード後はオフラインで使える、WindowsとLinux向けの無料のオープンソースのデスクトップAIです。',
          },
          {
            type: 'plain-terms',
            text: 'ダウンロードして数GBのモデルを取得させれば、あとはアカウントもサブスクリプションも利用制限もなく、自分のPCでチャット、コーディング、ファイルの読み取りができます。',
          },
        ],
        items: [
          'メンテナンス：最新ビルドの0.1.58は2026年12月28日に公開されたため、放置プロジェクトの警告は該当しません。',
          '費用：無料です。バージョン0.1.58より前は19.99ユーロの買い切りで、そのライセンスの所有者は権利を保持し、支援の支払いは任意です。',
          '対応端末：RAM 8GB以上のWindows 10・11または64ビットLinux（AppImageと.deb）。開発者によればMac版は近日公開予定です。',
          'モデル：ハードウェア区分に応じたGemma 4 E2BまたはE4B。開発者によれば、ほかに20以上のモデルから選べ、6〜24GBのグラフィックスカード向けモデルや自分の.ggufファイルも使えます。',
          '透明性：MITライセンスのオープンソース、0.xのバージョン番号、発行元は企業（Edunexis SL、スペイン）です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、開発者の公式サイト、GitHubのリリース、インストーラーの更新フィード、プライバシーポリシーに基づき、2026年10月30日に初回確認し、創業者の訂正を反映して2026年11月6日と12月29日に再確認しました。PromptQuorumはアプリをインストール、検証、ベンチマークしておらず、ソースコードも読んでいません。',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'GreenCubeとは',
        content: [
          '**GreenCubeは、自分のWindowsまたはLinux PC上で動くデスクトップAIアシスタントで、メッセージ数の制限もクレジットも料金もありません。** 公式サイトには、チャットと文章作成、コードとウェブページの生成、画像生成、PDFや写真の読み取り、フラッシュカードやクイズなどの学習ツール、PowerPointとWordへの書き出しが挙げられています。Diagramsも提供済みで、依頼に応じて図やグラフも描きます。開発者によれば、バージョン0.1.58からCodeタブでClaude Code、Codex、OpenCodeなど8つのコーディングエージェントを、PC上のモデルに接続した状態で開けます。',
          'スペイン・カルタヘナのEdunexis SLが[GreenCube](https://greencube.app)という製品名で公開しています。開発者自身のFAQはトレードオフを率直に認めており、最大級のクラウドAIのほうが賢い一方、GreenCubeは制限のなさ、オフライン利用、所有を提供するとしています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**GreenCubeは、Windows（.exe）とLinux（AppImageまたは.deb）向けの通常のインストーラーをダウンロードする形式で、情報源にターミナル操作の記載はなく、モデルを1回ダウンロードするだけです。**',
        ],
        columns: ['項目', '内容'],
        rows: [
          { '項目': '対応OS', '内容': 'Windows 10・11と64ビットLinux。Mac版は近日公開予定とされています' },
          { '項目': 'ダウンロード', '内容': '[GreenCubeのダウンロード](https://greencube.app/download)：WindowsはGreenCube_0.1.58_x64-setup.exe（22MB）、LinuxはAppImageまたは.deb' },
          { '項目': '価格', '内容': '無料（以前のバージョンは€19.99）' },
          { '項目': '公式サイト', '内容': '[greencube.app](https://greencube.app)' },
          { '項目': 'プライバシーポリシー', '内容': '[GreenCubeのプライバシーポリシー](https://legal.greencube.app/privacy)' },
          { '項目': 'ソースコード', '内容': '[GitHub](https://github.com/greencube-ai/greencube)、MITライセンス' },
        ],
        note: '確認したバージョン：0.1.58。開発者の[更新フィード](https://models.greencube.app/updates/latest.json)と[GitHubのリリース](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58)によると2026年12月28日に公開されました。無料化、オープンソース化、Linux対応は、開発者がそのリリースノートで発表したものです。このレビューは、ユーザーが実際に受け取るビルドを示すため、フィードとリリースに従っています。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件とハードウェア区分',
        content: [
          '**GreenCubeにはWindows 10・11または64ビットLinuxが必要で、RAMは約8GB、ディスクの空きは5GBが目安です。メモリが入るモデルを決め、グラフィックスカードが速度を決めます。**',
        ],
        columns: ['区分', '要件'],
        rows: [
          { '区分': 'Seed', '要件': 'RAM約8GB、グラフィックスカードなし' },
          { '区分': 'Sprout', '要件': 'RAM 16GB、またはRAM 8GBと4GBのカード' },
          { '区分': 'Bloom', '要件': '8GB以上のカード、または4GBのカードとRAM 16GB' },
          { '区分': 'Thrive', '要件': '8GB以上のカードとRAM 24GB以上' },
        ],
        note: 'グラフィックスカードがなくても動作しますが、速度は遅くなります。画像生成には12GB以上のRAMが必要です。Windowsのインストーラーは22MBで、モデルのダウンロードに数GBが加わります。Sproutの行は創業者による訂正に基づき、そのほかの行は公式サイトに基づきます。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '使い始める手順',
        content: [
          '**手順は開発者の公式サイトに沿ったもので、PromptQuorumは実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをダウンロードする',
            whyItMatters: '[ダウンロードページ](https://greencube.app/download)からWindowsのインストーラー、またはLinuxのAppImageか.debを入手します。購入は不要です。',
          },
          {
            title: 'インストールする',
            whyItMatters: 'RAM 8GB以上のWindows 10・11 PCでインストーラーを実行するか、Linuxのパッケージをインストールします。',
          },
          {
            title: 'モデルをダウンロードさせる',
            whyItMatters: 'アプリがお使いのハードウェア区分に合うモデルを1回だけダウンロードします。数GBかかり、アカウントは不要です。',
          },
          {
            title: 'オフラインで使う',
            whyItMatters: 'ダウンロードが済めば、チャット、コーディング、ファイルの読み取りは接続なしで動作します。',
          },
          {
            title: 'オンライン機能を使うか決める',
            whyItMatters: 'Web検索を使いたい場合だけオンライン機能をオンにします。それ以外はオフです。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて開発者の公式サイトに基づきます。**',
        ],
        items: [
          '**チャットとファイル。** チャットに加えて、PDF、写真、スクリーンショットの読み取り。',
          '**コードとWebページ。** 説明文からアプリ、サイト、ゲームを作成。',
          '**画像。** RAM 12GB以上のマシンでの画像生成。',
          '**学習とエクスポート。** 暗記カード、クイズ、表、PowerPointとWordへのエクスポート。',
          '**言語。** 公式サイト自体は約20言語で提供されていますが、モデルがどの言語で良好に回答するかは記載されていません。',
          '**メール、ファイル、下書き。** 開発者によれば、バージョン0.1.52から、Gmail、iCloud、Yahooなどのメール（IMAP、アプリパスワード使用）についての質問、返信やWhatsAppメッセージの下書き、受信トレイの整理、領収書をもとにしたサブスクリプション一覧の作成（解約ページも表示し、最後のボタンは自分で押します）、「ドキュメント」「デスクトップ」「ダウンロード」内のファイルを名前で検索し、中身を読んで回答することができます。OutlookとMicrosoft 365には対応していません。 開発者によれば、LinuxではGoogle、メールアカウント、Cal.comやCalendlyの予約との接続はまだ準備中で、GreenCubeはコピー用のメール文面は引き続き作成します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとコンテンツ方針',
        content: [
          '**プライバシーポリシー（2026年12月28日施行）によれば、会話、文書、画像、メモリー、設定はお使いのコンピューター上で作成・保存され、開発者は一切受け取らないとしています。** 会社が扱うのは、ダウンロードや更新を送るための技術データ（ダウンロードサーバーはIPアドレスを確認します）、アプリからの週1回の匿名カウント、サポートのメール、そしてプロジェクトを支援した場合や以前にライセンスを購入した場合の支払い情報です。支払いと請求書の記録は、スペインの税法に基づき6年間保管されます。',
          'アプリはPC上に診断ログを保存します。会話は含まれない設計ですがファイル名が含まれることがあり、開発者に届くのは自分で送信した場合だけです。コンテンツについては、利用規約（2026年12月28日施行）で、未成年者を含む性的コンテンツ、嫌がらせ、詐欺、システムへの侵入、マルウェア、居住地で違法なことにGreenCubeを使ってはならないとされ、アプリには安全対策があるため、一部のリクエストは拒否またはブロックされることがあります。',
          '**接続を伴う機能を使うと、PCの外に出る情報が増えることがあります。** 開発者によれば、アプリはメール事業者と通信し、Googleを接続した場合はGoogleとも通信します。オンライン機能は検索語を検索エンジンや公開情報サービスに送ります。週1回のカウントには、週、インストール週、アプリのバージョン、システム（Windows、LinuxまたはMac）が含まれ、名前やIDはなく、設定＞ヘルプでオフにできます。サイトはCookieを使わずに訪問を記録し、90日間保管します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者自身の説明です。PromptQuorumはアプリの通信を監査しておらず、PCの外に出る情報がほかにないことも確認していません。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '開発者より',
        content: [
          'GreenCubeの創業者Hector Gras氏は、このレビューを読んで公正でわかりやすいと評価し、2026年11月に反映した訂正（当時の最新バージョン、Diagramsの提供開始、インストーラーの名前とサイズ、Sprout区分の要件、購入ページのバージョン番号）を送ってくれました。2026年12月29日には、バージョン0.1.58について3つの変更を送ってくれました。アプリが無料であること、MITライセンスのオープンソースであること、WindowsとLinuxで動くことで、いずれもここに反映済みです。以下のメモは、GreenCubeがまだ買い切りだった2026年11月の創業者本人の言葉であり、PromptQuorumの独立した評価ではありません。創業者はテスト用の無料ライセンスも申し出てくれましたが、PromptQuorumはまだアプリを実行していません。',
          '「私は16歳で、AIは借りるものではなく所有するものだと考えてGreenCubeを始めました。1970年代、コンピューターはIBMのような少数の企業が所有する巨大な機械で、ほかの人は使用時間を借りていました。そこにAppleが、普通の人の机にパーソナルコンピューターを置きました。今のAIはデータセンターにあり、毎月お金を払って、制限付きで借りています。GreenCubeは、それを自分のPCに移すという私の挑戦です。支払いは一度きりで、オフラインで動き、書いたものは自分のものです。次は、学習ツールの改善と、普通のPCでのアプリの高速化に取り組みます。」',
        ],
        note: '— Hector Gras、GreenCube創業者',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**無料のオープンソースソフトウェアを求めるWindowsおよびLinuxユーザー**。サブスクなしのローカルアシスタントを使いたい方。',
          '**自分のファイルについてアップロードせずに質問したい方**（開発者の説明による）。',
          '**一般的なPCの所有者**。最下位の区分はRAM 8GBでグラフィックスカードを必要としません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実際の使用感。** PromptQuorumはアプリを動かしていないため、回答の質、速度、画像の出来は評価していません。',
          '**実行エンジンとモデル。** 確認した公開情報に推論エンジンの名称はなく、ほかのモデルや手持ちの.ggufファイルがどの程度動作するかは確認していません。',
          '**バージョンと経過期間。** アプリはまだ0.1.x系のバージョン番号です。開発者は変更履歴を公開しています。',
          '**第三者による検証。** コードは公開されていますが、PromptQuorumはそれを読んでおらず、アプリの通信やコンテンツ設定を第三者が検証したレビューも確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替アプリ',
        columns: ['アプリ', '対応OS', '価格／ライセンス', '主な違い'],
        rows: [
          { 'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)', '対応OS': 'Windows、macOS、Linux', '価格／ライセンス': '無料／MIT', '主な違い': '初心者向けのオープンソースのデスクトップチャットで、CPUのみの環境に強い' },
          { 'アプリ': '[Jan](/ja/power-local-llm/jan-review)', '対応OS': 'Windows、macOS、Linux', '価格／ライセンス': '無料／Apache 2.0（派生版）', '主な違い': '独自エンジンを持つ、プライバシー重視のオープンソースのオフラインチャットクライアント' },
          { 'アプリ': '[Msty](/ja/power-local-llm/msty-review)', '対応OS': 'Windows、macOS、Linux', '価格／ライセンス': 'フリーミアム／クローズドソース', '主な違い': '複数プロバイダーに対応する一般向けデスクトップクライアントで、ローカルでもクラウドでも使える' },
          { 'アプリ': '[Hanoki](/ja/power-local-llm/hanoki-review)', '対応OS': 'macOS, Linux', '価格／ライセンス': '無料／MIT', '主な違い': 'Mac向けの分岐型チャットで、Ollama経由のローカルまたはクラウドAPIを利用。Windows版はなし' },
        ],
        note: '競合アプリの詳細は頻繁に変わるため、価格、ライセンス、対応OSは各アプリのページで最新の情報を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GreenCubeは本当に無料ですか？',
            a: 'はい。開発者のリリースノートと利用規約によれば、バージョン0.1.58（2026年12月28日）から無料で、MITライセンスのオープンソースです。支援の支払いは任意で、アプリ内の機能が解放されることはありません。',
          },
          {
            q: 'アカウントは必要ですか？',
            a: 'いいえ。利用規約には、アカウントもキーも不要と書かれています。アプリは最初の1回だけ、モデルのダウンロードのためにインターネットが必要です。',
          },
          {
            q: '以前のバージョンを購入しました。何が変わりますか？',
            a: '利用規約によれば、ライセンスで得た権利はすべて保持され、開発者はリリースノートで以前の購入者に感謝を述べています。',
          },
          {
            q: 'LinuxやMacでも動きますか？',
            a: '64ビットLinuxではバージョン0.1.58からAppImageまたは.debパッケージで動きます。Mac版は近日公開予定とされていますが、日付は示されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'GreenCubeは、開発者によれば、自分のWindowsまたはLinux PC上でGemma 4を動かし、初回ダウンロード後はオフラインで使える、無料のオープンソースのデスクトップAIです。一方で、まだ0.x版で、Macビルドはなく、品質とネットワークの挙動はPromptQuorumでは確認できませんでした。無料のローカルアシスタントがほしく、これらの制約を受け入れられるWindowsおよびLinuxユーザー向けです。比較対象としては、同じく無料のオープンソースの[GPT4All](/ja/power-local-llm/gpt4all-review)や[Jan](/ja/power-local-llm/jan-review)があります。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[GreenCube公式サイト](https://greencube.app) — 製品概要、ハードウェア区分、FAQ。2026年10月30日と2026年12月29日に確認。',
          '[GreenCubeのダウンロードページ](https://greencube.app/download) — 対応プラットフォームとシステム要件。',
          '[GreenCubeの更新フィード](https://models.greencube.app/updates/latest.json) — バージョン0.1.58、2026年12月28日公開。',
          '[GreenCubeのプライバシーポリシー](https://legal.greencube.app/privacy) — データの取り扱いと法的根拠、2026年12月28日施行。',
          '[GreenCube 0.1.58のGitHubリリース](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — 無料化とオープンソース化（MIT）、Linux対応、このバージョンの変更履歴。',
          '[GreenCubeの接続先](https://greencube.app/connections) — 開発者による外部サービスの一覧。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[GPT4Allレビュー](/ja/power-local-llm/gpt4all-review) — オープンソースのデスクトップチャットアプリ。',
          '[Janレビュー](/ja/power-local-llm/jan-review) — 独自エンジンを持つオープンソースのデスクトップアプリ。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルモデルとクラウドモデルに対応するデスクトップクライアント。',
          '[ローカルLLMチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリのカテゴリ比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'Análise do GreenCube: IA offline gratuita para Windows e Linux',
    seoTitle: 'Análise do GreenCube: IA offline gratuita para Windows e Linux',
    intro:
      'O GreenCube é um app de desktop para Windows e Linux que executa os modelos Gemma 4 do Google no seu próprio PC para conversar, programar, gerar imagens e ler arquivos. Desde a versão 0.1.58 (28 de dezembro de 2026) ele é gratuito e de código aberto sob a licença MIT; antes era vendido por um único pagamento de 19,99 euros. É um produto jovem de uma empresa espanhola, por isso esta análise se limita ao que dizem o site, o feed do instalador, a versão no GitHub e a política de privacidade, consultados em 30 de outubro de 2026 e revisados de novo, com as correções do fundador, em 6 de novembro e 29 de dezembro de 2026.',
    metaDescription:
      'Análise do GreenCube: IA offline gratuita, com licença MIT, para Windows e Linux, que executa o Gemma 4. Requisitos, níveis de hardware, fluxo de dados e dúvidas em aberto.',
    twitterDescription:
      'Análise do GreenCube: um app de IA gratuito e de código aberto para Windows e Linux que executa o Gemma 4 offline. Níveis de hardware, fluxo de dados e o que as fontes deixam sem confirmar.',
    audience:
      'Usuários de Windows 10, Windows 11 e Linux que querem saber se um app de IA offline gratuito e de código aberto vale a pena, e precisam saber quanto custa, que hardware exige, o que sai do PC e o que as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do GreenCube',
    targetKeywords: [
      'análise greencube',
      'greencube ia',
      'ia offline gratuita windows linux',
      'ia local código aberto app windows linux',
      'app gemma 4 windows',
      'chat de ia privado no pc windows',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**O GreenCube (versão 0.1.58, atualizada em 28 de dezembro de 2026) é um app gratuito e de código aberto para Windows 10 e 11 e Linux de 64 bits que executa o Gemma 4 no seu próprio PC e, segundo o desenvolvedor, mantém conversas, arquivos e imagens na máquina.** O código é público sob a licença MIT; ainda não há versão para macOS. O PromptQuorum não o instalou nem o testou; tudo o que está aqui vem do site do desenvolvedor, da versão no GitHub, do feed do instalador e da política de privacidade.',
    quickAnswerTop: {
      pt: {
        question: 'O GreenCube realmente funciona offline?',
        answer:
          'Segundo o desenvolvedor, sim, depois de uma configuração única: você precisa de internet uma vez para baixar o modelo e depois ele roda sem conexão. Ele só se conecta para atualizações, para a contagem anônima semanal (que você pode desligar) ou quando você ativa a opção Online. Segundo o desenvolvedor, os recursos de e-mail, Google e agendamento também precisam de conexão.',
        bullets: [
          'Não é preciso conta nem chave para usá-lo, segundo os termos de serviço do desenvolvedor.',
          'O modelo é escolhido pelo nível do seu hardware, de Seed (sem placa de vídeo) a Thrive.',
          'A geração de imagens exige pelo menos 12 GB de RAM.',
          'Ele é gratuito; os pagamentos de apoio são opcionais e não liberam nada no app.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o GreenCube?', anchor: 'what-is-greencube' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Requisitos e níveis de hardware', anchor: 'requirements' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Fluxo de dados e política de conteúdo', anchor: 'privacy' },
      { label: 'A palavra do desenvolvedor', anchor: 'from-the-maker' },
      { label: 'Para quem é', anchor: 'who-should-use' },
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
            text: 'O GreenCube é uma IA de desktop gratuita e de código aberto para Windows e Linux que executa o Gemma 4 no seu próprio PC e funciona offline após o primeiro download.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa o app, deixa que ele busque um modelo de alguns gigabytes e, a partir daí, conversa, programa e lê arquivos no seu PC sem conta, assinatura nem limite de uso.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente, 0.1.58, foi publicada em 28 de dezembro de 2026, então não se aplica nenhum aviso de projeto abandonado.',
          'Custo: gratuito. Antes da versão 0.1.58 era uma compra única de 19,99 euros; quem tem essa licença mantém seus direitos, e os pagamentos de apoio são opcionais.',
          'Aparelho: Windows 10 ou 11, ou Linux de 64 bits (AppImage e .deb), com 8 GB de RAM ou mais; segundo o desenvolvedor, uma versão para Mac chega em breve.',
          'Modelos: Gemma 4 E2B ou E4B conforme o nível de hardware; segundo o desenvolvedor, também mais de 20 modelos à escolha, modelos para placas de vídeo de 6 a 24 GB e seus próprios arquivos .gguf.',
          'Transparência: código aberto sob a licença MIT, número de versão 0.x e uma empresa como editora (Edunexis SL, Espanha).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site, na versão no GitHub, no feed do instalador e na política de privacidade do desenvolvedor, consultados pela primeira vez em 30 de outubro de 2026 e revisados de novo, com as correções do fundador, em 6 de novembro e 29 de dezembro de 2026. O PromptQuorum não instalou, testou nem mediu o app e não leu seu código-fonte.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'O que é o GreenCube?',
        content: [
          '**O GreenCube é um assistente de IA de desktop que roda no seu próprio PC com Windows ou Linux, sem limite de mensagens, sem créditos e sem mensalidade.** O site lista conversa e redação, geração de código e de páginas web, geração de imagens, leitura de PDFs e fotos e ferramentas de estudo como flashcards e quizzes, além de exportação para PowerPoint e Word. Os diagramas já estão disponíveis, então o app também desenha diagramas e gráficos sob demanda. Desde a versão 0.1.58, segundo o desenvolvedor, a aba Código abre oito agentes de programação, como Claude Code, Codex e OpenCode, conectados ao modelo do seu PC.',
          'Ele é publicado pela Edunexis SL, de Cartagena, na Espanha, com o nome de produto [GreenCube](https://greencube.app). O FAQ do próprio desenvolvedor é franco sobre a troca: as maiores IAs na nuvem são mais inteligentes, e o GreenCube oferece, em vez disso, ausência de limites, uso offline e propriedade.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O GreenCube é um download de instalador comum para Windows (.exe) e Linux (AppImage ou .deb); as fontes não citam nenhuma etapa no terminal, apenas um download único do modelo.**',
        ],
        columns: ['Item', 'Detalhes'],
        rows: [
          { 'Item': 'Plataforma', 'Detalhes': 'Windows 10 e 11 e Linux de 64 bits; a versão para Mac consta como “em breve”' },
          { 'Item': 'Download', 'Detalhes': '[Downloads do GreenCube](https://greencube.app/download): GreenCube_0.1.58_x64-setup.exe (22 MB) para Windows, AppImage ou .deb para Linux' },
          { 'Item': 'Preço', 'Detalhes': 'Gratuito; as versões anteriores custavam € 19,99' },
          { 'Item': 'Site', 'Detalhes': '[greencube.app](https://greencube.app)' },
          { 'Item': 'Política de privacidade', 'Detalhes': '[Política de privacidade do GreenCube](https://legal.greencube.app/privacy)' },
          { 'Item': 'Código-fonte', 'Detalhes': '[GitHub](https://github.com/greencube-ai/greencube), licença MIT' },
        ],
        note: 'Versão analisada: 0.1.58, publicada em 28 de dezembro de 2026 segundo o [feed de atualizações](https://models.greencube.app/updates/latest.json) e a [versão no GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) do desenvolvedor. O desenvolvedor anunciou nessas notas a mudança para gratuito, código aberto e Linux. Esta análise segue o feed e a versão porque eles descrevem a build que os usuários recebem.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos e níveis de hardware',
        content: [
          '**O GreenCube exige Windows 10 ou 11, ou Linux de 64 bits, com cerca de 8 GB de RAM e 5 GB de espaço livre em disco; a memória decide o que cabe e uma placa de vídeo decide a velocidade.**',
        ],
        columns: ['Nível', 'Requisito'],
        rows: [
          { 'Nível': 'Seed', 'Requisito': 'Cerca de 8 GB de RAM, sem placa de vídeo' },
          { 'Nível': 'Sprout', 'Requisito': '16 GB de RAM, ou 8 GB de RAM com placa de 4 GB' },
          { 'Nível': 'Bloom', 'Requisito': 'Placa com 8 GB ou mais, ou placa de 4 GB com 16 GB de RAM' },
          { 'Nível': 'Thrive', 'Requisito': 'Placa com 8 GB ou mais e 24 GB de RAM ou mais' },
        ],
        note: 'Sem placa de vídeo ele funciona, mas é mais lento. A geração de imagens exige pelo menos 12 GB de RAM. O instalador do Windows tem 22 MB; o download do modelo soma alguns gigabytes. A linha Sprout segue a correção do fundador; as demais linhas seguem o site.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Os passos seguem o site do desenvolvedor; o PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Baixe o app',
            whyItMatters: 'Pegue o instalador do Windows ou o AppImage ou .deb do Linux na [página de download](https://greencube.app/download); não há nada para comprar.',
          },
          {
            title: 'Instale',
            whyItMatters: 'Execute o instalador em um PC com Windows 10 ou 11, ou instale o pacote do Linux, com 8 GB de RAM ou mais.',
          },
          {
            title: 'Deixe-o baixar o modelo',
            whyItMatters: 'O app baixa uma única vez o modelo do seu nível de hardware, de alguns gigabytes; não é preciso conta.',
          },
          {
            title: 'Trabalhe offline',
            whyItMatters: 'Depois do download, chat, código e leitura de arquivos funcionam sem conexão.',
          },
          {
            title: 'Decida sobre o Online',
            whyItMatters: 'Ative a opção Online apenas se quiser pesquisas na web; sem isso ela fica desligada.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site do desenvolvedor.**',
        ],
        items: [
          '**Chat e arquivos.** Chat, além de leitura de PDFs, fotos e capturas de tela.',
          '**Código e páginas web.** Cria apps, sites e jogos a partir de uma descrição.',
          '**Imagens.** Geração de imagens em máquinas com pelo menos 12 GB de RAM.',
          '**Estudo e exportação.** Flashcards, quizzes, tabelas e exportação para PowerPoint e Word.',
          '**Idiomas.** O próprio site é oferecido em cerca de 20 idiomas; não se informa em quais idiomas o modelo responde bem.',
          '**E-mail, arquivos e rascunhos.** Desde a versão 0.1.52, segundo o desenvolvedor: perguntas sobre Gmail, iCloud, Yahoo e outros e-mails IMAP (com senha de app), respostas e mensagens de WhatsApp preparadas, organização da caixa de entrada, uma lista das suas assinaturas tirada dos recibos, com a página para cancelar cada uma (o último botão é você quem aperta), e busca de arquivos pelo nome em Documentos, Área de Trabalho e Downloads, que depois são lidos para responder a você. Outlook e Microsoft 365 não são compatíveis. No Linux, a conexão com Google, contas de e-mail e agendamentos do Cal.com ou Calendly ainda não está pronta, segundo o desenvolvedor; o GreenCube continua escrevendo e-mails para você copiar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e política de conteúdo',
        content: [
          '**Segundo a política de privacidade (em vigor desde 28 de dezembro de 2026), conversas, documentos, imagens, memórias e configurações são criados e guardados no seu computador, e o desenvolvedor diz que nunca os recebe.** A empresa trata dados técnicos para enviar downloads e atualizações (o servidor de download vê seu endereço IP), uma contagem anônima por semana feita pelo app, e-mails de suporte e dados de pagamento se você apoiar o projeto ou já tiver comprado uma licença. Registros de pagamento e de notas são guardados por seis anos conforme a lei tributária espanhola.',
          'O app mantém no seu PC registros de diagnóstico projetados para excluir as conversas, embora nomes de arquivos possam aparecer, e eles só chegam ao desenvolvedor se você os enviar. Sobre conteúdo, os termos de serviço (em vigor desde 28 de dezembro de 2026) dizem que você não pode usar o GreenCube para conteúdo sexual envolvendo menores, assédio, fraude, invasão de sistemas, malware ou qualquer coisa ilegal onde você mora, e que o app inclui medidas de segurança, então alguns pedidos podem ser recusados ou bloqueados.',
          '**Com os recursos conectados, mais dados podem sair do PC.** Segundo o desenvolvedor, o app se comunica com seu provedor de e-mail e, se você conectar o Google, com o Google; a opção Online envia termos de busca a buscadores e serviços públicos de informação. A contagem semanal contém a semana, a semana da instalação, a versão do app e o sistema (Windows, Linux ou Mac), sem nome nem ID, e pode ser desligada em Configurações > Ajuda. O site registra visitas sem cookies e as guarda por 90 dias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do próprio desenvolvedor; o PromptQuorum não auditou o tráfego de rede do app nem confirmou que nada mais sai do PC.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'A palavra do desenvolvedor',
        content: [
          'Hector Gras, fundador do GreenCube, leu esta análise, a descreveu como justa e clara e enviou as correções aplicadas em novembro de 2026: a versão da época, os diagramas já disponíveis, o nome e o tamanho do instalador, o requisito do nível Sprout e o número de versão da página de compra. Em 29 de dezembro de 2026, ele enviou três outras mudanças para a versão 0.1.58, já aplicadas aqui: o app é gratuito, é de código aberto sob a licença MIT e roda no Windows e no Linux. A nota abaixo traz as palavras do próprio fundador de novembro de 2026, quando o GreenCube ainda era uma compra única; não é uma avaliação independente do PromptQuorum. O fundador também ofereceu uma licença gratuita para testes; o PromptQuorum ainda não executou o app.',
          '"Tenho 16 anos e comecei o GreenCube porque acredito que a IA deve ser possuída, não alugada. Nos anos 1970, os computadores eram máquinas gigantes que pertenciam a poucas empresas, como a IBM, e todo mundo alugava tempo nelas. Então a Apple colocou um computador pessoal na mesa de pessoas comuns. Hoje a IA vive em data centers e você paga todo mês para tomá-la emprestada, com limites. O GreenCube é a minha aposta de que ela vá para o seu próprio PC: você paga uma vez, funciona offline e o que você escreve continua sendo seu. Em seguida, vamos melhorar as ferramentas de estudo e deixar o app mais rápido em computadores comuns."',
        ],
        note: '— Hector Gras, fundador do GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários de Windows e Linux que querem software gratuito e de código aberto** para um assistente local, sem assinatura.',
          '**Quem quer fazer perguntas sobre seus próprios arquivos** sem enviá-los para a nuvem, segundo o desenvolvedor.',
          '**Donos de PCs comuns**, já que o nível mais baixo exige 8 GB de RAM e nenhuma placa de vídeo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade no uso real.** O PromptQuorum não executou o app, então qualidade das respostas, velocidade e resultados de imagem não foram avaliados.',
          '**Motor e modelos.** Nenhuma das fontes públicas consultadas nomeia o motor de inferência, e não se verificou como outros modelos ou seus arquivos .gguf funcionam.',
          '**Versão e idade.** O app ainda está na versão 0.1.x; o desenvolvedor publica um changelog.',
          '**Verificações independentes.** O código é público, mas o PromptQuorum não o leu, e nenhuma análise de terceiros sobre o tráfego de rede ou as configurações de conteúdo do app foi consultada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          { 'App': '[GPT4All](/pt/power-local-llm/gpt4all-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Chat de código aberto para desktop, amigável a iniciantes e com bom suporte a rodar só na CPU' },
          { 'App': '[Jan](/pt/power-local-llm/jan-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Grátis / Apache 2.0 (variante)', 'Diferença principal': 'Cliente de chat offline de código aberto, focado em privacidade e com motor próprio' },
          { 'App': '[Msty](/pt/power-local-llm/msty-review)', 'Plataformas': 'Windows, macOS, Linux', 'Preço / licença': 'Freemium / código fechado', 'Diferença principal': 'Cliente de desktop de estilo consumidor com vários provedores, locais ou na nuvem' },
          { 'App': '[Hanoki](/pt/power-local-llm/hanoki-review)', 'Plataformas': 'macOS, Linux', 'Preço / licença': 'Grátis / MIT', 'Diferença principal': 'Chat com ramificações para Mac, local via Ollama ou com APIs na nuvem; sem versão para Windows' },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O GreenCube é mesmo gratuito?',
            a: 'Sim. Desde a versão 0.1.58 (28 de dezembro de 2026) ele é gratuito e de código aberto sob a licença MIT, segundo as notas de versão e os termos do desenvolvedor. Os pagamentos de apoio são opcionais e não liberam nada no app.',
          },
          {
            q: 'Preciso de uma conta?',
            a: 'Não. Os termos dizem que não é preciso conta nem chave. O app precisa de internet na primeira vez, para baixar seus modelos.',
          },
          {
            q: 'Comprei uma versão anterior. O que muda?',
            a: 'Os termos dizem que você mantém todos os direitos que sua licença dava, e o desenvolvedor agradeceu aos compradores anteriores nas notas de versão.',
          },
          {
            q: 'Roda no Linux e no Mac?',
            a: 'Roda em Linux de 64 bits desde a versão 0.1.58, como AppImage ou pacote .deb. A versão para Mac consta como “em breve”, sem data.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O GreenCube é uma IA de desktop gratuita e de código aberto que, segundo o desenvolvedor, executa o Gemma 4 no seu próprio PC com Windows ou Linux e funciona offline após o primeiro download. Em contrapartida, ainda está numa versão 0.x, não tem versão para Mac e o PromptQuorum não pôde verificar sua qualidade nem seu comportamento de rede. Serve a usuários de Windows e Linux que querem um assistente local sem custo e aceitam esses limites; [GPT4All](/pt/power-local-llm/gpt4all-review) e [Jan](/pt/power-local-llm/jan-review) são outras opções gratuitas e de código aberto para comparar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do GreenCube](https://greencube.app) — visão geral do produto, níveis de hardware e perguntas frequentes, consultado em 30 de outubro de 2026 e de novo em 29 de dezembro de 2026.',
          '[Página de download do GreenCube](https://greencube.app/download) — plataformas e requisitos do sistema.',
          '[Feed de atualizações do GreenCube](https://models.greencube.app/updates/latest.json) — versão 0.1.58, publicada em 28 de dezembro de 2026.',
          '[Política de privacidade do GreenCube](https://legal.greencube.app/privacy) — tratamento de dados e base legal, em vigor desde 28 de dezembro de 2026.',
          '[Versão 0.1.58 do GreenCube no GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — gratuita e de código aberto (MIT), suporte a Linux e registro de mudanças desta versão.',
          '[A que o GreenCube se conecta](https://greencube.app/connections) — lista de serviços externos do desenvolvedor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do GPT4All](/pt/power-local-llm/gpt4all-review) — o app de chat de código aberto para desktop.',
          '[Análise do Jan](/pt/power-local-llm/jan-review) — um app de código aberto para desktop com motor próprio.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um cliente de desktop para modelos locais e na nuvem.',
          '[Assistentes de chat com LLM local: comparativo](/pt/power-local-llm/local-llm-chat-assistants-compared) — o comparativo da categoria de apps de chat.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة GreenCube: ذكاء اصطناعي مجاني يعمل دون إنترنت على Windows وLinux',
    seoTitle: 'مراجعة GreenCube: ذكاء اصطناعي مجاني دون إنترنت لـ Windows وLinux',
    intro:
      'GreenCube تطبيق سطح مكتب لنظامي Windows وLinux يشغّل نماذج Gemma 4 من Google على جهازك الشخصي للدردشة والبرمجة وتوليد الصور وقراءة الملفات. منذ الإصدار 0.1.58 (28 ديسمبر 2026) صار مجانيًا ومفتوح المصدر برخصة MIT؛ وكان قبل ذلك يُباع بدفعة واحدة قدرها 19.99 يورو. هو منتج حديث من شركة إسبانية، لذلك تقتصر هذه المراجعة على ما يذكره موقعه وخلاصة التحديثات في مثبّته وإصدار GitHub وسياسة الخصوصية، بحسب ما فُحص في 30 أكتوبر 2026 وأُعيد فحصه، مع تصحيحات المؤسس، في 6 نوفمبر و29 ديسمبر 2026.',
    metaDescription:
      'مراجعة GreenCube: ذكاء اصطناعي مجاني برخصة MIT يعمل دون إنترنت على Windows وLinux ويشغّل Gemma 4. المتطلبات ومستويات العتاد وتدفق البيانات والأسئلة المفتوحة.',
    twitterDescription:
      'مراجعة GreenCube: تطبيق ذكاء اصطناعي مجاني ومفتوح المصدر لـ Windows وLinux يشغّل Gemma 4 دون إنترنت. مستويات العتاد وتدفق البيانات وما تتركه المصادر دون تأكيد.',
    audience:
      'مستخدمو Windows 10 وWindows 11 وLinux الذين يقررون هل يستحق تطبيق ذكاء اصطناعي مجاني ومفتوح المصدر يعمل دون إنترنت التجربة، ويحتاجون إلى معرفة تكلفته والعتاد الذي يتطلبه وما يغادر الجهاز وما لا تؤكده المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة GreenCube',
    targetKeywords: [
      'مراجعة greencube',
      'greencube ai',
      'ذكاء اصطناعي مجاني دون إنترنت windows linux',
      'تطبيق ذكاء اصطناعي محلي مفتوح المصدر windows linux',
      'تطبيق gemma 4 لنظام windows',
      'دردشة ذكاء اصطناعي خاصة على حاسوب windows',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube (الإصدار 0.1.58، حُدّث في 28 ديسمبر 2026) تطبيق مجاني ومفتوح المصدر لنظامي Windows 10 و11 ولنظام Linux بمعمارية 64 بت، يشغّل Gemma 4 على جهازك، وتبقى المحادثات والملفات والصور على الجهاز بحسب مطوّره.** الشيفرة منشورة برخصة MIT؛ ولا توجد نسخة لـ macOS بعد. لم يثبّته PromptQuorum ولم يختبره؛ وكل ما يرد هنا مصدره موقع المطوّر وإصدار GitHub وخلاصة التحديثات في المثبّت وسياسة الخصوصية.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل GreenCube فعلًا دون إنترنت؟',
        answer:
          'بحسب المطوّر، نعم بعد إعداد واحد: تحتاج إلى الإنترنت مرة واحدة لتنزيل النموذج، ثم يعمل دون اتصال. ولا يتصل إلا للتحديثات أو للعدّ المجهول الأسبوعي (ويمكن إيقافه) أو عند تشغيل خيار «Online». وبحسب المطوّر، تحتاج ميزات البريد وGoogle والحجوزات أيضًا إلى اتصال.',
        bullets: [
          'لا حاجة إلى حساب أو مفتاح لاستخدامه، بحسب شروط الخدمة لدى المطوّر.',
          'يُختار النموذج بحسب مستوى عتادك، من Seed (دون بطاقة رسوميات) إلى Thrive.',
          'يتطلب توليد الصور 12 GB على الأقل من RAM.',
          'التطبيق مجاني؛ والدفعات الداعمة اختيارية ولا تفتح أي شيء في التطبيق.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو GreenCube؟', anchor: 'what-is-greencube' },
      { label: 'كيفية الحصول عليه', anchor: 'get-it' },
      { label: 'المتطلبات ومستويات العتاد', anchor: 'requirements' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'تدفق البيانات وسياسة المحتوى', anchor: 'privacy' },
      { label: 'من مطوّر التطبيق', anchor: 'from-the-maker' },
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
            text: 'GreenCube ذكاء اصطناعي مجاني ومفتوح المصدر لسطح مكتب Windows وLinux، يشغّل Gemma 4 على جهازك ويعمل دون اتصال بعد التنزيل الأول.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل التطبيق وتدعه يجلب نموذجًا بحجم بضعة غيغابايت، ومن بعدها تدردش وتبرمج وتقرأ الملفات على جهازك دون حساب أو اشتراك أو حد للاستخدام.',
          },
        ],
        items: [
          'الصيانة: أحدث إصدار 0.1.58 نُشر في 28 ديسمبر 2026، لذلك لا ينطبق تحذير المشروع المتوقف.',
          'التكلفة: مجاني. قبل الإصدار 0.1.58 كان يُشترى مرة واحدة بسعر 19.99 يورو؛ ويحتفظ أصحاب تلك الرخصة بحقوقهم، والدفعات الداعمة اختيارية.',
          'الجهاز: Windows 10 أو 11 أو Linux بمعمارية 64 بت (AppImage و.deb) بذاكرة RAM لا تقل عن 8 GB؛ وبحسب المطوّر ستصدر نسخة Mac قريبًا.',
          'النماذج: Gemma 4 E2B أو E4B بحسب مستوى العتاد، وبحسب المطوّر أيضًا أكثر من 20 نموذجًا للاختيار ونماذج مناسبة لبطاقات رسوميات من 6 إلى 24 GB وملفات .gguf الخاصة بك.',
          'الشفافية: مفتوح المصدر برخصة MIT، ورقم إصدار 0.x، وناشر هو شركة (Edunexis SL، إسبانيا).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع المطوّر وإصدار GitHub وخلاصة التحديثات في المثبّت وسياسة الخصوصية، التي فُحصت أول مرة في 30 أكتوبر 2026 وأُعيد فحصها، مع تصحيحات المؤسس، في 6 نوفمبر و29 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يختبره أو يقِس أداءه، ولم يقرأ شيفرته المصدرية.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'ما هو GreenCube؟',
        content: [
          '**GreenCube مساعد ذكاء اصطناعي لسطح المكتب يعمل على جهاز Windows أو Linux الخاص بك، دون حد للرسائل ودون أرصدة ودون رسوم.** يذكر الموقع الدردشة والكتابة وتوليد الشيفرة وصفحات الويب وتوليد الصور وقراءة ملفات PDF والصور وأدوات الدراسة مثل البطاقات التعليمية والاختبارات، مع التصدير إلى PowerPoint وWord. وقد صدرت ميزة المخططات، فيرسم التطبيق المخططات والرسوم البيانية عند الطلب. وبحسب المطوّر، يفتح تبويب «Code» منذ الإصدار 0.1.58 ثمانية وكلاء برمجة مثل Claude Code وCodex وOpenCode، متصلين بالنموذج على جهازك.',
          'ينشره Edunexis SL من قرطاجنة في إسبانيا تحت اسم المنتج [GreenCube](https://greencube.app). وتتحدث الأسئلة الشائعة لدى المطوّر نفسه بصراحة عن المفاضلة: أكبر أنظمة الذكاء الاصطناعي السحابية أذكى، ويقدّم GreenCube بدلًا من ذلك استخدامًا بلا حدود ودون إنترنت وملكية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**GreenCube تنزيل لمثبّت عادي لنظام Windows (.exe) ولنظام Linux (AppImage أو .deb)؛ ولا تذكر المصادر أي خطوة في الطرفية، بل تنزيلًا واحدًا للنموذج فقط.**',
        ],
        columns: ['البند', 'التفاصيل'],
        rows: [
          { 'البند': 'المنصة', 'التفاصيل': 'Windows 10 و11، وLinux بمعمارية 64 بت؛ ونسخة Mac مُعلَنة بوصفها «قريبًا»' },
          { 'البند': 'التنزيل', 'التفاصيل': '[تنزيلات GreenCube](https://greencube.app/download): ‏GreenCube_0.1.58_x64-setup.exe (22 MB) لنظام Windows، وAppImage أو .deb لنظام Linux' },
          { 'البند': 'السعر', 'التفاصيل': 'مجاني؛ وكانت الإصدارات السابقة بسعر 19.99 €' },
          { 'البند': 'الموقع', 'التفاصيل': '[greencube.app](https://greencube.app)' },
          { 'البند': 'سياسة الخصوصية', 'التفاصيل': '[سياسة خصوصية GreenCube](https://legal.greencube.app/privacy)' },
          { 'البند': 'الشيفرة المصدرية', 'التفاصيل': '[GitHub](https://github.com/greencube-ai/greencube)، رخصة MIT' },
        ],
        note: 'الإصدار الذي رُوجع: 0.1.58، نُشر في 28 ديسمبر 2026 بحسب [خلاصة التحديثات](https://models.greencube.app/updates/latest.json) و[إصدار GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) لدى المطوّر. وقد أعلن المطوّر في ملاحظات الإصدار هذه التحول إلى المجانية ومفتوحية المصدر ودعم Linux. تتبع هذه المراجعة الخلاصة والإصدار لأنهما يصفان النسخة التي يحصل عليها المستخدمون.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات ومستويات العتاد',
        content: [
          '**يحتاج GreenCube إلى Windows 10 أو 11 أو Linux بمعمارية 64 بت، مع نحو 8 GB من RAM و5 GB من المساحة الحرة على القرص؛ فالذاكرة تحدد ما يتسع وبطاقة الرسوميات تحدد السرعة.**',
        ],
        columns: ['المستوى', 'المتطلبات'],
        rows: [
          { 'المستوى': 'Seed', 'المتطلبات': 'نحو 8 GB من RAM، دون بطاقة رسوميات' },
          { 'المستوى': 'Sprout', 'المتطلبات': '16 GB من RAM، أو 8 GB من RAM مع بطاقة 4 GB' },
          { 'المستوى': 'Bloom', 'المتطلبات': 'بطاقة بذاكرة 8 GB أو أكثر، أو بطاقة 4 GB مع 16 GB من RAM' },
          { 'المستوى': 'Thrive', 'المتطلبات': 'بطاقة بذاكرة 8 GB أو أكثر مع 24 GB من RAM أو أكثر' },
        ],
        note: 'يعمل دون بطاقة رسوميات لكن ببطء أكبر. يتطلب توليد الصور 12 GB على الأقل من RAM. حجم مثبّت Windows 22 MB، ويضيف تنزيل النموذج بضعة غيغابايت. يتبع صف Sprout تصحيح المؤسس، وتتبع الصفوف الأخرى الموقع.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**تتبع الخطوات موقع المطوّر؛ ولم ينفّذها PromptQuorum.**',
        ],
        numberedItems: [
          {
            title: 'نزّل التطبيق',
            whyItMatters: 'احصل على مثبّت Windows أو على AppImage أو .deb لنظام Linux من [صفحة التنزيل](https://greencube.app/download)؛ لا شيء تشتريه.',
          },
          {
            title: 'ثبّته',
            whyItMatters: 'شغّل المثبّت على جهاز Windows 10 أو 11، أو ثبّت حزمة Linux، بذاكرة RAM لا تقل عن 8 GB.',
          },
          {
            title: 'دعه ينزّل النموذج',
            whyItMatters: 'ينزّل التطبيق مرة واحدة النموذج المناسب لمستوى عتادك، وحجمه بضعة غيغابايت؛ ولا حاجة إلى حساب.',
          },
          {
            title: 'اعمل دون إنترنت',
            whyItMatters: 'بعد التنزيل تعمل الدردشة والبرمجة وقراءة الملفات دون اتصال.',
          },
          {
            title: 'قرّر بشأن Online',
            whyItMatters: 'شغّل خيار Online فقط إذا أردت عمليات بحث على الويب؛ فهو متوقف بخلاف ذلك.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره موقع المطوّر.**',
        ],
        items: [
          '**الدردشة والملفات.** دردشة إضافة إلى قراءة ملفات PDF والصور ولقطات الشاشة.',
          '**الشيفرة وصفحات الويب.** يبني تطبيقات ومواقع وألعابًا انطلاقًا من وصف.',
          '**الصور.** توليد الصور على الأجهزة التي تملك 12 GB على الأقل من RAM.',
          '**الدراسة والتصدير.** بطاقات تعليمية واختبارات وجداول، وتصدير إلى PowerPoint وWord.',
          '**اللغات.** يتوفر الموقع نفسه بنحو 20 لغة؛ أما اللغات التي يجيب بها النموذج جيدًا فلم تُذكر.',
          '**البريد والملفات والمسودات.** منذ الإصدار 0.1.52، بحسب المطوّر: أسئلة عن Gmail وiCloud وYahoo وغيرها من بريد IMAP (بكلمة مرور خاصة بالتطبيق)، وإعداد ردود ورسائل WhatsApp، وترتيب صندوق الوارد، وقائمة باشتراكاتك مستخرجة من الإيصالات مع صفحة إلغاء كل منها (وأنت من يضغط الزر الأخير)، والعثور على الملفات بحسب أسمائها في المستندات وسطح المكتب والتنزيلات، ثم قراءتها للإجابة عن أسئلتك. لا يدعم Outlook ولا Microsoft 365. وبحسب المطوّر، لا يزال الربط مع Google وحسابات البريد وحجوزات Cal.com أو Calendly غير جاهز على Linux؛ ومع ذلك يواصل GreenCube كتابة رسائل البريد لتنسخها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات وسياسة المحتوى',
        content: [
          '**بحسب سياسة الخصوصية (السارية من 28 ديسمبر 2026)، تُنشأ المحادثات والمستندات والصور والذكريات والإعدادات وتُخزَّن على حاسوبك، ويقول المطوّر إنه لا يتلقاها أبدًا.** أما ما تعالجه الشركة فهو بيانات تقنية لإرسال التنزيلات والتحديثات إليك (يرى خادم التنزيل عنوان IP الخاص بك)، وعدّ مجهول واحد في الأسبوع من التطبيق، ورسائل الدعم، وبيانات الدفع إذا دعمت المشروع أو اشتريت رخصة من قبل. وتُحفظ سجلات الدفع والفواتير ست سنوات بموجب القانون الضريبي الإسباني.',
          'يحتفظ التطبيق بسجلات تشخيص على جهازك مصممة لاستبعاد المحادثات، وإن كانت أسماء الملفات قد تظهر، ولا تصل إلى المطوّر إلا إذا أرسلتها. وفي ما يخص المحتوى، تنص شروط الخدمة (السارية من 28 ديسمبر 2026) على أنه لا يجوز استخدام GreenCube في محتوى جنسي يتعلق بالقاصرين أو المضايقة أو الاحتيال أو اختراق الأنظمة أو البرمجيات الخبيثة أو أي أمر غير قانوني في بلدك، وعلى أن التطبيق يتضمن إجراءات أمان، لذلك قد تُرفض بعض الطلبات أو تُحجب.',
          '**قد يخرج من الجهاز قدر أكبر من البيانات عند استخدام الميزات المتصلة.** بحسب المطوّر، يتواصل التطبيق مع مزوّد بريدك، ومع Google إذا ربطت حسابك، ويرسل خيار «Online» عبارات البحث إلى محركات بحث وخدمات معلومات عامة. ويتضمن العدّ الأسبوعي الأسبوع وأسبوع التثبيت وإصدار التطبيق والنظام (Windows أو Linux أو Mac) دون اسم أو معرّف، ويمكن إيقافه من الإعدادات > المساعدة. ويسجّل الموقع الزيارات دون ملفات تعريف الارتباط ويحتفظ بها 90 يومًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر نفسه؛ ولم يدقق PromptQuorum حركة الشبكة للتطبيق ولم يؤكد أن لا شيء آخر يغادر الجهاز.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: 'من مطوّر التطبيق',
        content: [
          'قرأ Hector Gras، مؤسس GreenCube، هذه المراجعة ووصفها بأنها منصفة وواضحة، وأرسل التصحيحات التي طُبّقت في نوفمبر 2026: الإصدار الحالي حينها، وصدور المخططات، واسم المثبّت وحجمه، ومتطلب مستوى Sprout، ورقم الإصدار في صفحة الشراء. وفي 29 ديسمبر 2026 أرسل ثلاثة تغييرات أخرى للإصدار 0.1.58 طُبّقت هنا الآن: التطبيق مجاني، ومفتوح المصدر برخصة MIT، ويعمل على Windows وLinux. والملاحظة أدناه هي كلمات المؤسس نفسه في نوفمبر 2026، حين كان GreenCube لا يزال يُشترى مرة واحدة؛ وليست تقييمًا مستقلًا من PromptQuorum. وعرض المؤسس أيضًا رخصة مجانية للاختبار؛ ولم يشغّل PromptQuorum التطبيق بعد.',
          '"عمري 16 عامًا، وبدأت GreenCube لأنني أؤمن بأن الذكاء الاصطناعي خُلق ليُمتلك لا ليُستأجر. في السبعينيات كانت الحواسيب آلات ضخمة تملكها شركات قليلة مثل IBM، وكان الجميع يستأجرون وقتًا عليها. ثم وضعت Apple حاسوبًا شخصيًا على مكاتب الناس العاديين. واليوم يعيش الذكاء الاصطناعي في مراكز البيانات، وتدفع كل شهر لتستعيره، مع حدود. GreenCube هو رهاني على أن ينتقل إلى جهازك الخاص: تدفع مرة واحدة، ويعمل دون اتصال، وما تكتبه يبقى ملكك. وفي الخطوة التالية نحسّن أدوات الدراسة ونجعل التطبيق أسرع على الحواسيب اليومية."',
        ],
        note: '— Hector Gras، مؤسس GreenCube',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows وLinux الذين يريدون برمجيات مجانية ومفتوحة المصدر** لمساعد محلي دون اشتراك.',
          '**من يريدون طرح أسئلة عن ملفاتهم الخاصة** دون رفعها، بحسب المطوّر.',
          '**أصحاب الحواسيب العادية**، إذ يتطلب أدنى مستوى 8 GB من RAM ولا يحتاج إلى بطاقة رسوميات.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة في الاستخدام الفعلي.** لم يشغّل PromptQuorum التطبيق، لذا لم تُقيَّم جودة الإجابات ولا السرعة ولا نتائج الصور.',
          '**محرك التشغيل والنماذج.** لا يذكر أي من المصادر العلنية المراجَعة محرك الاستدلال، ولم يُتحقق من أداء النماذج الأخرى أو ملفات .gguf الخاصة بك.',
          '**الإصدار والعمر.** لا يزال رقم إصدار التطبيق 0.1.x، وينشر المطوّر سجلًا للتغييرات.',
          '**فحوص مستقلة.** الشيفرة منشورة، لكن PromptQuorum لم يقرأها، ولم يُطّلع على أي مراجعة من جهة خارجية لحركة الشبكة في التطبيق أو لإعدادات المحتوى فيه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          { 'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الترخيص': 'مجاني / MIT', 'الفرق الرئيسي': 'دردشة سطح مكتب مفتوحة المصدر سهلة للمبتدئين مع دعم قوي للتشغيل على المعالج فقط' },
          { 'التطبيق': '[Jan](/ar/power-local-llm/jan-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الترخيص': 'مجاني / Apache 2.0 (نسخة)', 'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر دون إنترنت يركّز على الخصوصية ولديه محركه الخاص' },
          { 'التطبيق': '[Msty](/ar/power-local-llm/msty-review)', 'المنصات': 'Windows وmacOS وLinux', 'السعر / الترخيص': 'مجاني جزئيًا / مغلق المصدر', 'الفرق الرئيسي': 'عميل سطح مكتب بأسلوب المستهلك يدعم عدة مزوّدين، محليًا أو سحابيًا' },
          { 'التطبيق': '[Hanoki](/ar/power-local-llm/hanoki-review)', 'المنصات': 'macOS, Linux', 'السعر / الترخيص': 'مجاني / MIT', 'الفرق الرئيسي': 'دردشة متفرعة لنظام Mac، محليًا عبر Ollama أو عبر واجهات سحابية؛ ولا توجد نسخة لـ Windows' },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل GreenCube مجاني فعلًا؟',
            a: 'نعم. منذ الإصدار 0.1.58 (28 ديسمبر 2026) صار مجانيًا ومفتوح المصدر برخصة MIT، بحسب ملاحظات الإصدار وشروط الخدمة لدى المطوّر. والدفعات الداعمة اختيارية ولا تفتح أي شيء في التطبيق.',
          },
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'لا. تقول الشروط إنه لا حاجة إلى حساب أو مفتاح. ويحتاج التطبيق إلى الإنترنت في المرة الأولى لتنزيل نماذجه.',
          },
          {
            q: 'اشتريت إصدارًا سابقًا. ما الذي يتغير؟',
            a: 'تقول الشروط إنك تحتفظ بكل الحقوق التي منحتها لك رخصتك، وقد شكر المطوّر المشترين السابقين في ملاحظات الإصدار.',
          },
          {
            q: 'هل يعمل على Linux وMac؟',
            a: 'يعمل على Linux بمعمارية 64 بت منذ الإصدار 0.1.58، بصيغة AppImage أو حزمة .deb. أما نسخة Mac فمُعلَنة بوصفها «قريبًا» دون تحديد موعد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'GreenCube ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب، يشغّل Gemma 4 على جهاز Windows أو Linux الخاص بك بحسب مطوّره، ويعمل دون اتصال بعد التنزيل الأول. في المقابل، لا يزال بإصدار 0.x ولا توجد نسخة لـ Mac، ولم يتمكن PromptQuorum من التحقق من جودته أو سلوكه على الشبكة. وهو يناسب مستخدمي Windows وLinux الذين يريدون مساعدًا محليًا بلا تكلفة ويقبلون هذه الحدود؛ وهناك [GPT4All](/ar/power-local-llm/gpt4all-review) و[Jan](/ar/power-local-llm/jan-review) خياران مجانيان ومفتوحا المصدر للمقارنة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع GreenCube](https://greencube.app) — نظرة عامة على المنتج ومستويات العتاد والأسئلة الشائعة، فُحص في 30 أكتوبر 2026 ومرة أخرى في 29 ديسمبر 2026.',
          '[صفحة تنزيل GreenCube](https://greencube.app/download) — المنصات ومتطلبات النظام.',
          '[خلاصة تحديثات GreenCube](https://models.greencube.app/updates/latest.json) — الإصدار 0.1.58، نُشر في 28 ديسمبر 2026.',
          '[سياسة خصوصية GreenCube](https://legal.greencube.app/privacy) — معالجة البيانات والأساس القانوني، سارية من 28 ديسمبر 2026.',
          '[إصدار GreenCube 0.1.58 على GitHub](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — مجاني ومفتوح المصدر (MIT) ودعم Linux وسجل التغييرات لهذا الإصدار.',
          '[ما الذي يتصل به GreenCube](https://greencube.app/connections) — قائمة المطوّر بالخدمات الخارجية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة GPT4All](/ar/power-local-llm/gpt4all-review) — تطبيق دردشة سطح مكتب مفتوح المصدر.',
          '[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق سطح مكتب مفتوح المصدر بمحركه الخاص.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل سطح مكتب للنماذج المحلية والسحابية.',
          '[مقارنة مساعدي الدردشة بنماذج LLM محلية](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة فئة تطبيقات الدردشة.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'GreenCube 评测：适用于 Windows 和 Linux 的免费离线 AI',
    seoTitle: 'GreenCube 评测：适用于 Windows 和 Linux 的免费离线 AI',
    intro:
      'GreenCube 是一款适用于 Windows 和 Linux 的桌面应用，在你自己的电脑上运行 Google 的 Gemma 4 模型，用于聊天、编程、图像生成和读取文件。自 0.1.58 版（2026 年 12 月 28 日）起，它免费并以 MIT 许可证开源；此前是一次性支付 19.99 欧元的买断制。它是一款很新的产品，出自一家西班牙公司，因此本评测只依据其官网、安装程序更新源、GitHub 发布页和隐私政策的说法（2026 年 10 月 30 日查阅，并于 2026 年 11 月 6 日和 12 月 29 日纳入创始人的更正后再次核对）。',
    metaDescription:
      'GreenCube 评测：运行 Gemma 4、采用 MIT 许可证的免费离线 AI，支持 Windows 和 Linux。系统要求、硬件档位、数据流向与未解答的问题。',
    twitterDescription:
      'GreenCube 评测：一款适用于 Windows 和 Linux、可离线运行 Gemma 4 的免费开源 AI 应用。硬件档位、数据流向，以及资料未能确认的内容。',
    audience:
      '正在判断一款免费开源的离线 AI 应用是否值得一试的 Windows 10、Windows 11 和 Linux 用户，需要了解费用、硬件要求、哪些数据会离开电脑，以及资料未能确认的内容。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'GreenCube 评测',
    targetKeywords: [
      'greencube 评测',
      'greencube ai',
      '免费 离线 ai windows linux',
      '开源 本地 ai 应用 windows linux',
      'gemma 4 windows 应用',
      'windows 私密 ai 聊天',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube（0.1.58 版，2026 年 12 月 28 日更新）是一款适用于 Windows 10 和 11 及 64 位 Linux 的免费开源应用，在你自己的电脑上运行 Gemma 4，据开发者称，聊天、文件和图像都保留在本机。** 代码以 MIT 许可证公开；目前还没有 macOS 版本。PromptQuorum 没有安装或测试过它；这里的每项陈述都来自开发者的官网、GitHub 发布页、安装程序更新源和隐私政策。',
    quickAnswerTop: {
      zh: {
        question: 'GreenCube 真的能离线使用吗？',
        answer:
          '据开发者称，一次设置后即可离线使用：只需联网一次下载模型，之后无需连接即可运行。它只在更新、每周一次的匿名计数（可关闭）或你打开“在线”选项时联网。据开发者称，邮件、Google 和预约功能也需要联网。',
        bullets: [
          '据开发者的服务条款，使用它无需账号或密钥。',
          '模型由你的硬件档位决定，从 Seed（无显卡）到 Thrive。',
          '图像生成至少需要 12 GB 内存（RAM）。',
          '它免费；支持性付款是自愿的，不会在应用中解锁任何内容。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'GreenCube 是什么？', anchor: 'what-is-greencube' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '系统要求与硬件档位', anchor: 'requirements' },
      { label: '上手步骤', anchor: 'getting-started' },
      { label: '资料已确认的功能', anchor: 'key-features' },
      { label: '数据流向与内容政策', anchor: 'privacy' },
      { label: '来自开发者', anchor: 'from-the-maker' },
      { label: '适合谁', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'GreenCube 是一款适用于 Windows 和 Linux 的免费开源桌面 AI，在你自己的电脑上运行 Gemma 4，首次下载后可离线使用。',
          },
          {
            type: 'plain-terms',
            text: '你下载应用，让它获取几 GB 的模型，之后就可以在自己的电脑上聊天、编程和读取文件，无需账号、订阅，也没有使用上限。',
          },
        ],
        items: [
          '维护情况：最新版本 0.1.58 发布于 2026 年 12 月 28 日，因此不适用“项目长期未更新”的警告。',
          '费用：免费。0.1.58 版之前是 19.99 欧元的一次性购买；持有该许可证的用户保留其权利，支持性付款是自愿的。',
          '设备：需要 8 GB 或更多内存的 Windows 10 或 11，或 64 位 Linux（AppImage 和 .deb）；据开发者称，Mac 版即将推出。',
          '模型：按硬件档位提供 Gemma 4 E2B 或 E4B；据开发者称，还可从 20 多个模型中选择，有适配 6 至 24 GB 显卡的模型，也可使用你自己的 .gguf 文件。',
          '透明度：以 MIT 许可证开源，版本号为 0.x，发布方为一家公司（Edunexis SL，西班牙）。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据开发者的官网、GitHub 发布页、安装程序更新源和隐私政策，首次查阅于 2026 年 10 月 30 日，并于 2026 年 11 月 6 日和 12 月 29 日纳入创始人的更正后再次核对。PromptQuorum 没有安装、测试或评测该应用，也没有阅读其源代码。',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'GreenCube 是什么？',
        content: [
          '**GreenCube 是一款在你自己的 Windows 或 Linux 电脑上运行的桌面 AI 助手，没有消息数量限制、没有额度、也不收费。** 官网列出的功能包括聊天与写作、代码和网页生成、图像生成、读取 PDF 和照片，以及抽认卡和测验等学习工具，还可导出为 PowerPoint 和 Word。图表功能已上线，因此应用也能按需绘制图表。据开发者称，自 0.1.58 版起，其“代码”标签页可打开 Claude Code、Codex、OpenCode 等八个编程智能体，并连接到你电脑上的模型。',
          '它由西班牙卡塔赫纳的 Edunexis SL 以产品名 [GreenCube](https://greencube.app) 发布。开发者自己的常见问题对取舍毫不讳言：最大的云端 AI 更聪明，而 GreenCube 提供的是无限制、离线使用和拥有权。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**GreenCube 以常规安装程序的形式提供下载，支持 Windows（.exe）和 Linux（AppImage 或 .deb）；资料中没有提到终端步骤，只有一次性的模型下载。**',
        ],
        columns: ['项目', '详情'],
        rows: [
          { '项目': '平台', '详情': 'Windows 10 和 11，以及 64 位 Linux；Mac 版标注为即将推出' },
          { '项目': '下载', '详情': '[GreenCube 下载](https://greencube.app/download)：Windows 为 GreenCube_0.1.58_x64-setup.exe（22 MB），Linux 为 AppImage 或 .deb' },
          { '项目': '价格', '详情': '免费（早期版本为 €19.99）' },
          { '项目': '官网', '详情': '[greencube.app](https://greencube.app)' },
          { '项目': '隐私政策', '详情': '[GreenCube 隐私政策](https://legal.greencube.app/privacy)' },
          { '项目': '源代码', '详情': '[GitHub](https://github.com/greencube-ai/greencube)，MIT 许可证' },
        ],
        note: '评测版本：0.1.58，据开发者的[更新源](https://models.greencube.app/updates/latest.json)和 [GitHub 发布页](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58)，发布于 2026 年 12 月 28 日。开发者在这些发布说明中宣布了免费、开源和支持 Linux 的变化。本评测以更新源和发布页为准，因为它们描述的是用户实际获得的版本。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求与硬件档位',
        content: [
          '**GreenCube 需要 Windows 10 或 11，或 64 位 Linux，大约 8 GB 内存和 5 GB 可用磁盘空间；内存决定能装下什么，显卡决定运行速度。**',
        ],
        columns: ['档位', '要求'],
        rows: [
          { '档位': 'Seed', '要求': '约 8 GB 内存，无显卡' },
          { '档位': 'Sprout', '要求': '16 GB 内存，或 8 GB 内存加 4 GB 显卡' },
          { '档位': 'Bloom', '要求': '8 GB 或以上显存的显卡，或 4 GB 显卡搭配 16 GB 内存' },
          { '档位': 'Thrive', '要求': '8 GB 或以上显存的显卡，且内存 24 GB 或更多' },
        ],
        note: '没有显卡也能运行，但速度较慢。图像生成至少需要 12 GB 内存。Windows 安装程序为 22 MB；模型下载还要再增加几 GB。Sprout 一行依据创始人的更正，其余各行依据官网。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: [
          '**以下步骤依据开发者官网；PromptQuorum 没有实际执行。**',
        ],
        numberedItems: [
          {
            title: '下载应用',
            whyItMatters: '在[下载页面](https://greencube.app/download)获取 Windows 安装程序，或 Linux 的 AppImage 或 .deb；无需购买。',
          },
          {
            title: '安装',
            whyItMatters: '在 Windows 10 或 11 电脑上运行安装程序，或安装 Linux 软件包，内存需 8 GB 或更多。',
          },
          {
            title: '让它下载模型',
            whyItMatters: '应用会一次性下载适合你硬件档位的模型，大小为几 GB；无需账号。',
          },
          {
            title: '离线使用',
            whyItMatters: '下载完成后，聊天、编程和读取文件无需联网即可进行。',
          },
          {
            title: '决定是否使用“在线”',
            whyItMatters: '只有在需要网页搜索时才打开“在线”选项；否则它保持关闭。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料已确认的功能',
        content: [
          '**以下每一项都来自开发者官网。**',
        ],
        items: [
          '**聊天与文件。** 聊天，以及读取 PDF、照片和截图。',
          '**代码与网页。** 根据描述构建应用、网站和游戏。',
          '**图像。** 在至少有 12 GB 内存的电脑上生成图像。',
          '**学习与导出。** 闪卡、测验、表格，以及导出为 PowerPoint 和 Word。',
          '**语言。** 官网本身提供约 20 种语言；模型在哪些语言上回答得好，资料中没有说明。',
          '**邮件、文件与草稿。** 据开发者称，自 0.1.52 版起：可就 Gmail、iCloud、Yahoo 及其他 IMAP 邮箱（使用应用专用密码）提问，起草回复和 WhatsApp 消息，整理收件箱，根据收据列出您的订阅并给出各自的取消页面（最后一步由您自己点击），以及在“文档”“桌面”和“下载”中按文件名查找文件，再读取文件内容来回答您。不支持 Outlook 和 Microsoft 365。 据开发者称，在 Linux 上，连接 Google、邮箱账户以及 Cal.com 或 Calendly 预约的功能尚未就绪；GreenCube 仍会撰写邮件供你复制。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与内容政策',
        content: [
          '**据隐私政策（2026 年 12 月 28 日生效），对话、文档、图像、记忆和设置都在你的电脑上创建和存储，开发者称从不接收这些内容。** 公司确实会处理的是：用于向你发送下载和更新的技术数据（下载服务器会看到你的 IP 地址）、应用每周一次的匿名计数、支持邮件，以及你支持该项目或此前购买过许可证时的付款信息。付款和发票记录依据西班牙税法保存六年。',
          '应用会在你的电脑上保存诊断日志，设计上不包含对话，但可能出现文件名，且只有你主动发送时才会到达开发者。关于内容，服务条款（2026 年 12 月 28 日生效）规定，你不得将 GreenCube 用于涉及未成年人的性内容、骚扰、欺诈、入侵系统、恶意软件或你所在地违法的任何事情，并说明应用包含安全措施，因此部分请求可能被拒绝或拦截。',
          '**使用需要联网的功能时，可能有更多数据离开电脑。** 据开发者称，应用会与你的邮件服务商通信，连接 Google 后也会与 Google 通信；“在线”选项会把搜索词发送给搜索引擎和公共信息服务。每周计数包含周次、安装周、应用版本和系统（Windows、Linux 或 Mac），没有姓名或 ID，可在“设置 > 帮助”中关闭。网站以无 Cookie 方式记录访问，并保存 90 天。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些都是开发者自己的说法；PromptQuorum 没有审计应用的网络流量，也无法确认没有其他数据离开电脑。',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '来自开发者',
        content: [
          'GreenCube 创始人 Hector Gras 阅读了本评测，称其公正清晰，并发来了 2026 年 11 月已纳入的更正：当时的最新版本、图表功能已上线、安装程序的名称和大小、Sprout 档位的要求，以及购买页面的版本号。2026 年 12 月 29 日，他又针对 0.1.58 版发来三处变更，现已纳入：应用免费、以 MIT 许可证开源、可在 Windows 和 Linux 上运行。下面的说明是创始人在 2026 年 11 月、GreenCube 仍为一次性购买时写下的原话，并非 PromptQuorum 的独立评估。创始人还提出提供免费许可证供测试；PromptQuorum 尚未运行过该应用。',
          '“我今年 16 岁，创办 GreenCube 是因为我认为 AI 应该被拥有，而不是被租用。20 世纪 70 年代，电脑是少数几家公司（如 IBM）拥有的庞然大物，其他人只能租用机时。后来 Apple 把个人电脑放到了普通人的桌上。如今 AI 住在数据中心里，你每月付费借用，还有各种限制。GreenCube 是我的一次尝试：让 AI 搬到你自己的电脑上——一次付费，离线可用，你写的内容始终属于你。接下来，我们会改进学习工具，并让应用在日常电脑上运行得更快。”',
        ],
        note: '— Hector Gras，GreenCube 创始人',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想要免费开源软件的 Windows 和 Linux 用户**，希望使用无需订阅的本地助手。',
          '**想就自己的文件提问的人**，按开发者的说法，无需上传文件。',
          '**普通电脑的用户**，因为最低档只需要 8 GB 内存，不要求显卡。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**实际质量。** PromptQuorum 没有运行该应用，因此未评估回答质量、速度和图像效果。',
          '**运行时与模型。** 所查阅的公开资料未说明推理引擎，其他模型或你自己的 .gguf 文件运行效果如何也未经核实。',
          '**版本与年限。** 应用的版本号仍为 0.1.x；开发者发布了更新日志。',
          '**独立核查。** 代码是公开的，但 PromptQuorum 没有阅读，也没有查阅过第三方对该应用网络流量或内容设置的评测。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格/许可证', '主要区别'],
        rows: [
          { '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)', '平台': 'Windows、macOS、Linux', '价格/许可证': '免费/MIT', '主要区别': '对新手友好的开源桌面聊天应用，对纯 CPU 运行支持良好' },
          { '应用': '[Jan](/zh/power-local-llm/jan-review)', '平台': 'Windows、macOS、Linux', '价格/许可证': '免费/Apache 2.0（变体）', '主要区别': '注重隐私的开源离线聊天客户端，自带推理引擎' },
          { '应用': '[Msty](/zh/power-local-llm/msty-review)', '平台': 'Windows、macOS、Linux', '价格/许可证': '免费增值/闭源', '主要区别': '面向普通用户的桌面客户端，支持多个提供商，本地或云端均可' },
          { '应用': '[Hanoki](/zh/power-local-llm/hanoki-review)', '平台': 'macOS, Linux', '价格/许可证': '免费/MIT', '主要区别': '面向 Mac 的分支式聊天，通过 Ollama 本地运行或使用云端 API；没有 Windows 版本' },
        ],
        note: '竞品信息经常变化；请在各应用自己的页面上确认当前的价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'GreenCube 真的免费吗？',
            a: '是的。据开发者的发布说明和服务条款，自 0.1.58 版（2026 年 12 月 28 日）起，它免费并以 MIT 许可证开源。支持性付款是自愿的，不会在应用中解锁任何内容。',
          },
          {
            q: '需要账号吗？',
            a: '不需要。服务条款说明无需账号或密钥。应用只在第一次使用时需要联网，用于下载模型。',
          },
          {
            q: '我买过早期版本，有什么变化？',
            a: '服务条款说明，你保留许可证赋予的全部权利，开发者也在发布说明中感谢了早期购买者。',
          },
          {
            q: '它能在 Linux 和 Mac 上运行吗？',
            a: '自 0.1.58 版起可在 64 位 Linux 上运行，提供 AppImage 或 .deb 安装包。Mac 版标注为即将推出，未给出日期。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'GreenCube 是一款免费开源的桌面 AI，据开发者称，它在你自己的 Windows 或 Linux 电脑上运行 Gemma 4，首次下载后可离线使用。不过，它仍是 0.x 版本，暂无 Mac 版，PromptQuorum 也无法核实其质量和网络行为。它适合想要零成本本地助手并接受这些限制的 Windows 和 Linux 用户；[GPT4All](/zh/power-local-llm/gpt4all-review) 和 [Jan](/zh/power-local-llm/jan-review) 是另外两个可供比较的免费开源选择。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[GreenCube 官网](https://greencube.app) — 产品概览、硬件档位和常见问题，查阅于 2026 年 10 月 30 日和 2026 年 12 月 29 日。',
          '[GreenCube 下载页面](https://greencube.app/download) — 支持的平台和系统要求。',
          '[GreenCube 更新源](https://models.greencube.app/updates/latest.json) — 0.1.58 版，发布于 2026 年 12 月 28 日。',
          '[GreenCube 隐私政策](https://legal.greencube.app/privacy) — 数据处理方式和法律依据，2026 年 12 月 28 日生效。',
          '[GreenCube 0.1.58 GitHub 发布页](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — 免费开源（MIT）、Linux 支持以及该版本的更新日志。',
          '[GreenCube 的连接对象](https://greencube.app/connections) — 开发者列出的外部服务。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[GPT4All 评测](/zh/power-local-llm/gpt4all-review) — 开源桌面聊天应用。',
          '[Jan 评测](/zh/power-local-llm/jan-review) — 自带推理引擎的开源桌面应用。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 支持本地和云端模型的桌面客户端。',
          '[本地 LLM 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用类别对比。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-30',
    dateModified: '2026-12-29',
    next_refresh_due: '2027-04-30',
    theme: 'Easiest Desktop Apps',
    title: 'GreenCube 리뷰: Windows와 Linux에서 쓰는 무료 오프라인 AI',
    seoTitle: 'GreenCube 리뷰: Windows와 Linux에서 쓰는 무료 오프라인 AI',
    intro:
      'GreenCube는 Google의 Gemma 4 모델을 내 PC에서 실행해 채팅, 코딩, 이미지 생성, 파일 읽기를 할 수 있는 Windows·Linux용 데스크톱 앱입니다. 버전 0.1.58(2026년 12월 28일)부터 무료이며 MIT 라이선스의 오픈 소스이고, 그 전에는 19.99유로를 한 번 결제하는 방식으로 판매됐습니다. 신생 제품이며 스페인 회사가 만들었으므로, 이 리뷰는 웹사이트, 설치 프로그램 피드, GitHub 릴리스, 개인정보 처리방침의 내용으로 한정하며, 2026년 10월 30일에 확인하고 창업자의 정정을 반영해 2026년 11월 6일과 12월 29일에 다시 확인했습니다.',
    metaDescription:
      'GreenCube 리뷰: Gemma 4를 실행하는 MIT 라이선스 무료 오프라인 AI(Windows·Linux). 요구 사양, 하드웨어 등급, 데이터 흐름, 남은 의문점.',
    twitterDescription:
      'GreenCube 리뷰: Gemma 4를 오프라인으로 실행하는 Windows·Linux용 무료 오픈 소스 AI 앱. 하드웨어 등급, 데이터 흐름, 출처가 확인하지 못한 내용.',
    audience:
      '무료 오픈 소스 오프라인 AI 앱을 써 볼 만한지 판단하려는 Windows 10·11 및 Linux 사용자로, 비용, 필요한 하드웨어, PC 밖으로 나가는 데이터, 출처가 확인하지 못한 내용을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'GreenCube 리뷰',
    targetKeywords: [
      'greencube 리뷰',
      'greencube ai',
      '무료 오프라인 ai windows linux',
      '오픈 소스 로컬 ai 앱 windows linux',
      'gemma 4 windows 앱',
      'windows pc 프라이빗 ai 채팅',
    ],
    current_hardware_mentioned: ['Windows PC', 'Linux PC', 'Gemma 4'],
    leadAnswerBlock:
      '**GreenCube(버전 0.1.58, 2026년 12월 28일 업데이트)는 Gemma 4를 내 PC에서 실행하는 Windows 10·11 및 64비트 Linux용 무료 오픈 소스 앱이며, 개발자에 따르면 채팅, 파일, 이미지를 PC 안에 보관합니다.** 코드는 MIT 라이선스로 공개되어 있으며 macOS 버전은 아직 없습니다. PromptQuorum은 앱을 설치하거나 테스트하지 않았으며, 여기 적힌 모든 내용은 개발자의 웹사이트, GitHub 릴리스, 설치 프로그램 피드, 개인정보 처리방침에서 가져왔습니다.',
    quickAnswerTop: {
      ko: {
        question: 'GreenCube는 정말 오프라인으로 작동합니까?',
        answer:
          '개발자에 따르면 한 번 설정한 뒤에는 오프라인으로 작동합니다. 모델을 내려받을 때 한 번만 인터넷이 필요하고, 그 후에는 연결 없이 실행됩니다. 온라인 상태가 되는 것은 업데이트, 매주 한 번의 익명 집계(끌 수 있음), 또는 온라인 옵션을 켰을 때뿐입니다. 개발자에 따르면 이메일, Google, 예약 기능도 연결이 필요합니다.',
        bullets: [
          '개발자의 서비스 약관에 따르면 사용하는 데 계정이나 키가 필요하지 않습니다.',
          '모델은 하드웨어 등급에 따라 정해지며, 그래픽 카드가 없는 Seed부터 Thrive까지 있습니다.',
          '이미지 생성에는 RAM이 최소 12GB 필요합니다.',
          '무료이며, 후원 결제는 선택 사항이고 앱 안의 기능을 열어 주지 않습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'GreenCube란?', anchor: 'what-is-greencube' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '요구 사항과 하드웨어 등급', anchor: 'requirements' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '자료로 확인된 기능', anchor: 'key-features' },
      { label: '데이터 흐름과 콘텐츠 정책', anchor: 'privacy' },
      { label: '개발자의 말', anchor: 'from-the-maker' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 점', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'GreenCube는 Gemma 4를 내 PC에서 실행하고 첫 다운로드 후 오프라인으로 작동하는 Windows·Linux용 무료 오픈 소스 데스크톱 AI입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 내려받아 수 GB 크기의 모델을 받게 하면, 그 후에는 계정, 구독, 사용 한도 없이 내 PC에서 채팅, 코딩, 파일 읽기를 할 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 최신 빌드 0.1.58이 2026년 12월 28일에 공개되었으므로 방치된 프로젝트 경고는 해당하지 않습니다.',
          '비용: 무료입니다. 버전 0.1.58 이전에는 19.99유로를 한 번 결제하는 방식이었고, 그 라이선스 보유자는 권리를 유지하며 후원 결제는 선택 사항입니다.',
          '기기: RAM 8GB 이상의 Windows 10·11 또는 64비트 Linux(AppImage 및 .deb)가 필요하며, 개발자에 따르면 Mac 버전은 곧 나옵니다.',
          '모델: 하드웨어 등급에 따른 Gemma 4 E2B 또는 E4B. 개발자에 따르면 그 밖에 20개 넘는 모델 중에서 고를 수 있고, 6~24GB 그래픽 카드용 모델과 직접 가진 .gguf 파일도 쓸 수 있습니다.',
          '투명성: MIT 라이선스의 오픈 소스, 0.x 버전 번호, 회사가 발행(Edunexis SL, 스페인)합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 개발자의 웹사이트, GitHub 릴리스, 설치 프로그램 피드, 개인정보 처리방침에 근거하며, 2026년 10월 30일에 처음 확인하고 창업자의 정정을 반영해 2026년 11월 6일과 12월 29일에 다시 확인했습니다. PromptQuorum은 앱을 설치, 테스트, 벤치마크하지 않았고 소스 코드도 읽지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-greencube',
        title: 'GreenCube란?',
        content: [
          '**GreenCube는 내 Windows 또는 Linux PC에서 실행되는 데스크톱 AI 어시스턴트로, 메시지 한도도, 크레딧도, 요금도 없습니다.** 웹사이트에는 채팅과 글쓰기, 코드와 웹 페이지 생성, 이미지 생성, PDF와 사진 읽기, 플래시카드와 퀴즈 같은 학습 도구, PowerPoint와 Word로 내보내기가 나와 있습니다. Diagrams가 출시되어 요청하면 다이어그램과 차트도 그립니다. 개발자에 따르면 버전 0.1.58부터 Code 탭에서 Claude Code, Codex, OpenCode 등 코딩 에이전트 8종을 내 PC의 모델에 연결된 상태로 열 수 있습니다.',
          '스페인 카르타헤나의 Edunexis SL이 [GreenCube](https://greencube.app)라는 제품명으로 게시합니다. 개발자의 FAQ는 장단점을 솔직히 밝힙니다. 가장 큰 클라우드 AI가 더 똑똑하며, GreenCube는 대신 무제한, 오프라인 사용, 소유를 제공한다는 것입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**GreenCube는 Windows(.exe)와 Linux(AppImage 또는 .deb)용 일반 설치 프로그램을 내려받는 방식이며, 출처에는 터미널 단계가 없고 모델을 한 번 내려받는 과정만 나옵니다.**',
        ],
        columns: ['항목', '세부 내용'],
        rows: [
          { '항목': '플랫폼', '세부 내용': 'Windows 10·11 및 64비트 Linux. Mac 버전은 곧 나온다고 안내됩니다' },
          { '항목': '다운로드', '세부 내용': '[GreenCube 다운로드](https://greencube.app/download): Windows는 GreenCube_0.1.58_x64-setup.exe(22MB), Linux는 AppImage 또는 .deb' },
          { '항목': '가격', '세부 내용': '무료(이전 버전은 €19.99)' },
          { '항목': '웹사이트', '세부 내용': '[greencube.app](https://greencube.app)' },
          { '항목': '개인정보 처리방침', '세부 내용': '[GreenCube 개인정보 처리방침](https://legal.greencube.app/privacy)' },
          { '항목': '소스 코드', '세부 내용': '[GitHub](https://github.com/greencube-ai/greencube), MIT 라이선스' },
        ],
        note: '검토한 버전: 0.1.58, 개발자의 [업데이트 피드](https://models.greencube.app/updates/latest.json)와 [GitHub 릴리스](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58)에 따르면 2026년 12월 28일에 공개되었습니다. 무료화, 오픈 소스화, Linux 지원은 개발자가 그 릴리스 노트에서 발표했습니다. 이 리뷰는 사용자가 실제로 받는 빌드를 설명하는 피드와 릴리스를 따릅니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항과 하드웨어 등급',
        content: [
          '**GreenCube에는 Windows 10·11 또는 64비트 Linux와 약 8GB의 RAM, 5GB의 여유 디스크 공간이 필요하며, 메모리가 들어갈 수 있는 모델을 정하고 그래픽 카드가 속도를 정합니다.**',
        ],
        columns: ['등급', '요구 사항'],
        rows: [
          { '등급': 'Seed', '요구 사항': 'RAM 약 8GB, 그래픽 카드 없음' },
          { '등급': 'Sprout', '요구 사항': 'RAM 16GB, 또는 RAM 8GB와 4GB 카드' },
          { '등급': 'Bloom', '요구 사항': '8GB 이상의 카드, 또는 RAM 16GB와 4GB 카드' },
          { '등급': 'Thrive', '요구 사항': '8GB 이상의 카드와 RAM 24GB 이상' },
        ],
        note: '그래픽 카드가 없어도 작동하지만 더 느립니다. 이미지 생성에는 RAM이 최소 12GB 필요합니다. Windows 설치 프로그램은 22MB이며, 모델 다운로드가 수 기가바이트 더해집니다. Sprout 행은 창업자의 정정을 따르고, 나머지 행은 웹사이트를 따릅니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**아래 단계는 개발자의 웹사이트를 따른 것이며, PromptQuorum이 직접 실행해 본 것은 아닙니다.**',
        ],
        numberedItems: [
          {
            title: '앱 내려받기',
            whyItMatters: '[다운로드 페이지](https://greencube.app/download)에서 Windows 설치 프로그램 또는 Linux용 AppImage나 .deb를 받으세요. 구매할 것은 없습니다.',
          },
          {
            title: '설치하기',
            whyItMatters: 'RAM 8GB 이상의 Windows 10·11 PC에서 설치 프로그램을 실행하거나 Linux 패키지를 설치합니다.',
          },
          {
            title: '모델 내려받게 하기',
            whyItMatters: '앱이 내 하드웨어 등급에 맞는 모델을 한 번 내려받으며 수 기가바이트가 걸립니다. 계정은 필요 없습니다.',
          },
          {
            title: '오프라인으로 사용',
            whyItMatters: '다운로드가 끝나면 채팅, 코딩, 파일 읽기가 연결 없이 실행됩니다.',
          },
          {
            title: '온라인 옵션 결정',
            whyItMatters: '웹 검색이 필요할 때만 온라인 옵션을 켜십시오. 그렇지 않으면 꺼져 있습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '자료로 확인된 기능',
        content: [
          '**아래 항목은 모두 개발자의 웹사이트에서 가져왔습니다.**',
        ],
        items: [
          '**채팅과 파일.** 채팅, 그리고 PDF, 사진, 스크린샷 읽기.',
          '**코드와 웹 페이지.** 설명만으로 앱, 사이트, 게임을 만듭니다.',
          '**이미지.** RAM이 최소 12GB인 기기에서 이미지를 생성합니다.',
          '**학습과 내보내기.** 플래시카드, 퀴즈, 표, PowerPoint 및 Word 내보내기.',
          '**언어.** 웹사이트 자체는 약 20개 언어로 제공되지만, 모델이 어떤 언어에서 답변을 잘하는지는 나와 있지 않습니다.',
          '**이메일, 파일, 초안.** 개발자에 따르면 0.1.52 버전부터 Gmail, iCloud, Yahoo 및 기타 IMAP 메일(앱 비밀번호 사용)에 관한 질문, 답장과 WhatsApp 메시지 초안, 받은편지함 정리, 영수증을 바탕으로 한 구독 목록 작성(해지 페이지를 함께 보여 주며 마지막 버튼은 직접 누릅니다), 문서·바탕 화면·다운로드 폴더에서 이름으로 파일을 찾은 뒤 내용을 읽고 답하기가 가능합니다. Outlook과 Microsoft 365는 지원하지 않습니다. 개발자에 따르면 Linux에서는 Google, 이메일 계정, Cal.com·Calendly 예약 연결이 아직 준비되지 않았으며, GreenCube는 복사할 수 있도록 이메일 초안은 계속 작성합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 콘텐츠 정책',
        content: [
          '**개인정보 처리방침(2026년 12월 28일 시행)에 따르면 대화, 문서, 이미지, 메모리, 설정은 내 컴퓨터에서 만들어지고 저장되며, 개발자는 이를 전혀 받지 않는다고 밝힙니다.** 회사가 다루는 것은 다운로드와 업데이트를 보내기 위한 기술 데이터(다운로드 서버는 IP 주소를 확인합니다), 앱에서 오는 주 1회의 익명 집계, 지원 이메일, 그리고 프로젝트를 후원하거나 이전에 라이선스를 구매한 경우의 결제 정보입니다. 결제와 청구서 기록은 스페인 세법에 따라 6년간 보관됩니다.',
          '앱은 PC에 진단 로그를 보관하며, 대화는 제외하도록 설계되어 있지만 파일 이름은 나타날 수 있고, 직접 보낼 때만 개발자에게 전달됩니다. 콘텐츠에 대해서는 이용 약관(2026년 12월 28일 시행)에서 미성년자가 관련된 성적 콘텐츠, 괴롭힘, 사기, 시스템 침입, 악성코드, 거주지에서 불법인 행위에 GreenCube를 쓸 수 없다고 하며, 앱에 안전 장치가 있어 일부 요청은 거부되거나 차단될 수 있다고 밝힙니다.',
          '**연결 기능을 쓰면 PC 밖으로 나가는 정보가 늘 수 있습니다.** 개발자에 따르면 앱은 메일 제공업체와 통신하고, Google을 연결하면 Google과도 통신합니다. 온라인 옵션은 검색어를 검색 엔진과 공개 정보 서비스로 보냅니다. 주간 집계에는 주, 설치 주, 앱 버전, 시스템(Windows, Linux 또는 Mac)이 담기며 이름이나 ID는 없고, 설정 > 도움말에서 끌 수 있습니다. 웹사이트는 쿠키 없이 방문을 기록하고 90일간 보관합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자 본인의 설명이며, PromptQuorum은 앱의 네트워크 트래픽을 감사하거나 다른 정보가 PC 밖으로 나가지 않는다는 것을 확인하지 않았습니다.',
          },
        ],
      },
      fromTheMaker: {
        id: 'from-the-maker',
        title: '개발자의 말',
        content: [
          'GreenCube 창업자 Hector Gras는 이 리뷰를 읽고 공정하고 명확하다고 평가했으며, 2026년 11월에 반영된 정정(당시 최신 버전, Diagrams 출시, 설치 프로그램의 이름과 크기, Sprout 등급 요건, 구매 페이지의 버전 번호)을 보내 주었습니다. 2026년 12월 29일에는 버전 0.1.58에 대한 세 가지 변경 사항을 보내 주었고 여기에 반영했습니다. 앱이 무료이고, MIT 라이선스의 오픈 소스이며, Windows와 Linux에서 실행된다는 내용입니다. 아래 글은 GreenCube가 아직 한 번 결제하는 방식이던 2026년 11월에 창업자가 직접 쓴 말이며, PromptQuorum의 독립적인 평가가 아닙니다. 창업자는 테스트용 무료 라이선스도 제안했지만, PromptQuorum은 아직 앱을 실행해 보지 않았습니다.',
          '"저는 16살이고, AI는 빌려 쓰는 것이 아니라 소유하는 것이어야 한다고 생각해서 GreenCube를 시작했습니다. 1970년대의 컴퓨터는 IBM 같은 소수 기업이 소유한 거대한 기계였고, 나머지 사람들은 그 사용 시간을 빌렸습니다. 그러다 Apple이 평범한 사람들의 책상 위에 개인용 컴퓨터를 올려놓았습니다. 오늘날 AI는 데이터 센터에 있고, 사람들은 매달 비용을 내고 제한을 받으며 빌려 씁니다. GreenCube는 그것이 여러분의 PC로 옮겨 온다는 저의 도전입니다. 한 번만 결제하면 오프라인에서 작동하고, 직접 쓴 내용은 계속 여러분의 것입니다. 다음으로는 학습 도구를 개선하고 일반 컴퓨터에서 앱을 더 빠르게 만들겠습니다."',
        ],
        note: '— Hector Gras, GreenCube 창업자',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**무료 오픈 소스 소프트웨어를 원하는 Windows 및 Linux 사용자**로, 구독 없이 로컬 어시스턴트를 쓰고 싶은 분.',
          '**자신의 파일에 대해 질문하고 싶은 분**으로, 개발자에 따르면 파일을 업로드하지 않아도 됩니다.',
          '**일반적인 PC를 가진 분**. 가장 낮은 등급은 RAM 8GB에 그래픽 카드가 필요 없기 때문입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**직접 써 본 품질.** PromptQuorum은 앱을 실행하지 않았으므로 답변 품질, 속도, 이미지 결과는 평가하지 않았습니다.',
          '**런타임과 모델.** 확인한 공개 자료에는 추론 엔진 이름이 없으며, 다른 모델이나 직접 가진 .gguf 파일이 얼마나 잘 작동하는지는 확인하지 않았습니다.',
          '**버전과 연혁.** 앱의 버전 번호는 아직 0.1.x입니다. 개발자는 변경 이력을 공개합니다.',
          '**독립적 검증.** 코드는 공개되어 있지만 PromptQuorum은 읽지 않았고, 앱의 네트워크 트래픽이나 콘텐츠 설정에 대한 제3자 검토도 확인하지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이점'],
        rows: [
          { '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / MIT', '주요 차이점': 'CPU만으로도 잘 작동하는 초보자 친화적 오픈소스 데스크톱 채팅' },
          { '앱': '[Jan](/ko/power-local-llm/jan-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '무료 / Apache 2.0(변형)', '주요 차이점': '자체 엔진을 쓰는 프라이버시 중심 오픈소스 오프라인 채팅 클라이언트' },
          { '앱': '[Msty](/ko/power-local-llm/msty-review)', '플랫폼': 'Windows, macOS, Linux', '가격 / 라이선스': '프리미엄 / 클로즈드 소스', '주요 차이점': '여러 제공자를 지원하는 일반 사용자용 데스크톱 클라이언트, 로컬 또는 클라우드' },
          { '앱': '[Hanoki](/ko/power-local-llm/hanoki-review)', '플랫폼': 'macOS, Linux', '가격 / 라이선스': '무료 / MIT', '주요 차이점': 'Ollama나 클라우드 API로 쓰는 Mac용 분기형 채팅, Windows 버전은 없음' },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로, 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GreenCube는 정말 무료인가요?',
            a: '네. 개발자의 릴리스 노트와 약관에 따르면 버전 0.1.58(2026년 12월 28일)부터 무료이며 MIT 라이선스의 오픈 소스입니다. 후원 결제는 선택 사항이고 앱 안의 기능을 열어 주지 않습니다.',
          },
          {
            q: '계정이 필요한가요?',
            a: '아니요. 약관에는 계정이나 키가 필요하지 않다고 되어 있습니다. 앱은 처음 한 번 모델을 내려받을 때 인터넷이 필요합니다.',
          },
          {
            q: '이전 버전을 구매했습니다. 무엇이 달라지나요?',
            a: '약관에 따르면 라이선스가 준 모든 권리를 그대로 유지하며, 개발자는 릴리스 노트에서 이전 구매자들에게 감사를 전했습니다.',
          },
          {
            q: 'Linux와 Mac에서도 실행되나요?',
            a: '64비트 Linux에서는 버전 0.1.58부터 AppImage 또는 .deb 패키지로 실행됩니다. Mac 버전은 곧 나온다고 안내되지만 날짜는 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'GreenCube는 개발자에 따르면 내 Windows 또는 Linux PC에서 Gemma 4를 실행하고 첫 다운로드 후 오프라인으로 작동하는 무료 오픈 소스 데스크톱 AI입니다. 반면 아직 0.x 버전이고 Mac 빌드가 없으며, PromptQuorum은 품질과 네트워크 동작을 확인하지 못했습니다. 비용 없는 로컬 어시스턴트를 원하고 이런 한계를 받아들이는 Windows 및 Linux 사용자에게 맞으며, 비교할 만한 다른 무료 오픈 소스 선택지로 [GPT4All](/ko/power-local-llm/gpt4all-review)과 [Jan](/ko/power-local-llm/jan-review)이 있습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GreenCube 웹사이트](https://greencube.app) — 제품 개요, 하드웨어 등급, FAQ. 2026년 10월 30일과 2026년 12월 29일에 확인.',
          '[GreenCube 다운로드 페이지](https://greencube.app/download) — 지원 플랫폼과 시스템 요구 사양.',
          '[GreenCube 업데이트 피드](https://models.greencube.app/updates/latest.json) — 버전 0.1.58, 2026년 12월 28일 공개.',
          '[GreenCube 개인정보 처리방침](https://legal.greencube.app/privacy) — 데이터 처리와 법적 근거, 2026년 12월 28일 시행.',
          '[GreenCube 0.1.58 GitHub 릴리스](https://github.com/greencube-ai/greencube/releases/tag/v0.1.58) — 무료 오픈 소스(MIT), Linux 지원, 이 버전의 변경 내역.',
          '[GreenCube가 연결하는 곳](https://greencube.app/connections) — 개발자가 정리한 외부 서비스 목록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[GPT4All 리뷰](/ko/power-local-llm/gpt4all-review) — 오픈소스 데스크톱 채팅 앱.',
          '[Jan 리뷰](/ko/power-local-llm/jan-review) — 자체 엔진을 쓰는 오픈소스 데스크톱 앱.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬 및 클라우드 모델용 데스크톱 클라이언트.',
          '[로컬 LLM 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱 카테고리 비교.',
        ],
      },
    },
  },
}
