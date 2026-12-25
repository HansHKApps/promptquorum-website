// SeekerClaw Review: agent on your phone, model in the cloud
// Slug: seekerclaw-review
// Companion to: openclaw-review, picoclaw-review, phoneclaw-review, pocketpal-ai-review
// Sources (all read 2026-12-25, no hands-on testing): seekerclaw.xyz (home, privacy policy, terms), GitHub sepivip/SeekerClaw
// (README, CHANGELOG, PROJECT.md, source, releases, issues), Google Play listing.
// No founder-review badge. Last upstream update 2026-12-25 (commit), release v2.4.0 2026-11-30 => no stale warning.
// Free app, no prices, so no currency localisation needed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://seekerclaw.xyz',
    nugget: {
      angle: 'the phone runs the agent, not the model',
      fact: 'The README says the model runs in the cloud; a custom endpoint on your own server keeps it under your control.',
      sourceUrl: 'https://github.com/sepivip/SeekerClaw#limits',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: Agent on Your Phone, Model in the Cloud',
    seoTitle: 'SeekerClaw: Agent on Your Phone, Model in the Cloud',
    intro: '[SeekerClaw](https://seekerclaw.xyz) is an open-source Android app that puts an AI agent on your phone, which you talk to in Telegram or Discord. This review is based on its website, privacy policy, terms, GitHub repository and Google Play listing, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'SeekerClaw runs the agent on your Android phone, but prompts go to the model provider you choose. A local model needs your own server, such as Ollama.',
    twitterDescription: 'SeekerClaw review: an MIT-licensed Android agent, where the model really runs, the Ollama route, default analytics and wallet risks.',
    audience: 'Android users who want an AI agent they can message and who want to know where the model runs, what is sent out and what the risks are before installing SeekerClaw.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw review',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw review',
      'seekerclaw ollama',
      'seekerclaw apk',
      'android ai agent telegram',
      'seekerclaw privacy',
      'ai agent android open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw runs the agent, its tools and its memory on your phone, but the model answers from a cloud provider or from a server you run.** **If you expect a model that runs on the handset, this is not that app.**',
    quickAnswerTop: {
      en: {
        question: 'Does SeekerClaw run a local model on your phone?',
        answer: 'No. The agent runs on the phone, while the model runs at your chosen provider. To keep it local, connect an OpenAI-compatible endpoint on your own server, for example Ollama.',
        bullets: [
          'Free app under the MIT licence; your provider may charge you.',
          'Needs Android 14 or newer on arm64.',
          'Controlled from Telegram or Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SeekerClaw?',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Where Your Data Goes',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw is a free, open-source Android app that runs an AI agent on your phone and takes orders from Telegram or Discord.',
          },
          {
            type: 'plain-terms',
            text: 'Your phone does the errands, such as reminders, searches and file work, while a separate AI service or your own computer does the thinking.',
          },
        ],
        items: [
          'Current release: 2.4.0 on 30 November 2026; the repository had a commit on 25 December 2026, so no stale-project warning applies.',
          'Models: Claude, OpenAI, xAI Grok, OpenRouter or any OpenAI-compatible endpoint.',
          'Privacy: the app sends anonymous usage analytics by default, per its policy, and you can switch this off.',
          'Developer: Beka Zakaidze, listed in Georgia on Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on documentation and source code read on 25 December 2026. PromptQuorum has not installed or run SeekerClaw, so reliability, battery use and answer quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SeekerClaw',
        content: '**Two things to know first: the model is not on the phone, and your own server is set up only after the first start.**',
        items: [
          'The phone runs the agent, not the model: the README says the model answers from your provider’s servers or from your own ([README limits](https://github.com/sepivip/SeekerClaw#limits)).',
          'Setup order: the README’s setup steps start with Claude, OpenAI, xAI Grok or OpenRouter and add custom endpoints in Settings afterwards ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'Custom endpoint quirk: the form expects a non-empty API key, even for a server that ignores it, and warns that plain http:// sends the key unencrypted ([source](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [PicoClaw](/power-local-llm/picoclaw-review) or, for a model on the phone itself, [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
          'What this page adds: model location, server setup, analytics and wallet risks in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested SeekerClaw.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'What Is SeekerClaw?',
        content: [
          '**SeekerClaw is an agent harness for Android: the code around a language model that calls tools, keeps memory and follows rules.** It runs as a background service, and you message it from [Telegram or Discord](https://github.com/sepivip/SeekerClaw).',
          'The maintainers say it was built on the Solana Seeker phone and works on other Android 14 phones too. The harness began as a port of the OpenClaw gateway and, per the README, now follows it loosely.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You can install SeekerClaw from Google Play or from the APK on GitHub Releases; no computer is needed.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Google Play',
            'How to get it': '[Store listing](https://play.google.com/store/apps/details?id=com.seekerclaw.app); the listing shows an update on 1 December 2026',
          },
          {
            Option: 'APK',
            'How to get it': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            Option: 'Solana Seeker',
            'How to get it': 'Also in the Solana dApp Store, per the README',
          },
          {
            Option: 'Website',
            'How to get it': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            Option: 'Source code',
            'How to get it': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free app; model usage is billed by your provider under its own terms',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'Version reviewed: 2.4.0, released on 30 November 2026 per GitHub. The README calls the app a beta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need an Android 14 arm64 phone, a bot token from Telegram or Discord and access to a model.**',
        ],
        columns: [
          'Item',
          'What the project says',
        ],
        rows: [
          {
            Item: 'Phone',
            'What the project says': 'Android 14 or newer, arm64',
          },
          {
            Item: 'Memory',
            'What the project says': '4 GB RAM or more, per the project notes',
          },
          {
            Item: 'Chat channel',
            'What the project says': 'Telegram bot token at setup; Discord can be added later',
          },
          {
            Item: 'Model',
            'What the project says': 'API key or sign-in for a cloud provider, or a custom endpoint',
          },
          {
            Item: 'Network',
            'What the project says': 'Needed for cloud models and for Telegram or Discord',
          },
          {
            Item: 'Battery',
            'What the project says': 'Exemption from battery optimisation may be needed to keep it running',
          },
        ],
        note: 'The requirements come from the [README](https://github.com/sepivip/SeekerClaw) and the [project notes](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md); none was tested here.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These come from the README and the source code; none was tested here.**',
        ],
        items: [
          '**Phone tools.** Battery, location, camera, contacts, apps, clipboard and text-to-speech. Texts and calls arrive as drafts that you send or dial yourself.',
          '**Memory and schedules.** Long-term memory and daily notes with keyword search, plus reminders and recurring jobs.',
          '**Web and tools.** Web search through five providers, page reading, a limited shell, a JavaScript runner that the README says is not a security boundary, and remote tools over MCP.',
          '**Skills.** 22 built-in skills, partner skills from third parties and your own skills written in Markdown.',
          '**Solana, optional.** Swaps and transfers approved in your wallet, or signed by a separate burner wallet within limits you set.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Where Your Data Goes',
        content: [
          '**Prompts and conversation context go from your phone to the model provider you choose; chat messages travel through Telegram or Discord.** The [privacy policy](https://seekerclaw.xyz/privacy.html) says the developers run no server that receives your data.',
          'The same policy says Firebase Analytics is on by default and can be turned off under Settings, Preferences & Permissions, Usage analytics. API keys are encrypted with the Android Keystore, per the README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points come from documents and source code, not from watching network traffic. Your provider, Telegram and Discord have their own privacy terms; check them, and ask your legal office before using the app with other people’s personal data.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Android tinkerers** who want to message an agent that can act on their phone.',
          '**Home-server owners** who already run Ollama or another OpenAI-compatible server and want a phone front end with tools.',
          '**Solana users** who accept the risk of an agent that can trade within limits.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Reliability.** The README warns that Samsung and Xiaomi systems can stop background services.',
          '**Local-server use.** We did not connect the app to Ollama or any other server, including over plain http on a home network.',
          '**Open bugs.** A [wallet reconnect loop](https://github.com/sepivip/SeekerClaw/issues/464) and [camera timeouts on a Seeker](https://github.com/sepivip/SeekerClaw/issues/234) were open on the day of reading.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'What it is',
          'Licence',
          'Pick it when',
        ],
        rows: [
          {
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            'What it is': 'Agent framework for computers and servers',
            Licence: 'MIT',
            'Pick it when': 'You want the agent on a computer',
          },
          {
            App: '[PhoneClaw](/power-local-llm/phoneclaw-review)',
            'What it is': 'Agent for iPhone with on-device models',
            Licence: 'Apache-2.0',
            'Pick it when': 'You use an iPhone',
          },
          {
            App: '[PicoClaw](/power-local-llm/picoclaw-review)',
            'What it is': 'Small agent in Go for boards and old phones',
            Licence: 'MIT',
            'Pick it when': 'You want a light agent on many systems',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'What it is': 'Chat app that runs models on the phone',
            Licence: 'MIT',
            'Pick it when': 'You want the model on the handset',
          },
        ],
        note: 'None of these was tested against SeekerClaw.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is SeekerClaw free?',
            a: 'The app is free and MIT-licensed. A cloud model provider may charge you for usage, so check its terms before you connect a key.',
          },
          {
            q: 'Can it work with Ollama?',
            a: 'The README and changelog name Ollama as a custom OpenAI-compatible endpoint. You run the server yourself; the model does not run on the phone.',
          },
          {
            q: 'Do I need a Solana Seeker?',
            a: 'No. The README says any Android 14 or newer arm64 phone works; the Seeker adds its own wallet hardware and dApp Store.',
          },
          {
            q: 'Is it safe to connect a wallet?',
            a: 'The README says transactions cannot be undone and that the burner wallet signs on its own under your caps. Fund it only with money you can afford to lose. This review is not financial advice.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SeekerClaw is an actively developed, MIT-licensed option for people who want an agent on an Android phone and are comfortable managing keys, bots and limits. The catches: the model is remote unless you run your own server, usage analytics start switched on, and the wallet features can move real money. It is labelled beta by its own project.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SeekerClaw website](https://seekerclaw.xyz) — product description and setup, read 25 December 2026.',
          '[Privacy policy](https://seekerclaw.xyz/privacy.html) — data flows and analytics, read 25 December 2026.',
          '[SeekerClaw on GitHub](https://github.com/sepivip/SeekerClaw) — README, changelog, source, releases and issues, read 25 December 2026.',
          '[Google Play listing](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — update date and developer country, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review) — the agent framework SeekerClaw started from.',
          '[PicoClaw Review](/power-local-llm/picoclaw-review) — a small agent that also has an Android build.',
          '[PhoneClaw Review](/power-local-llm/phoneclaw-review) — an on-device agent for iPhone.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — local models on the phone.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'SeekerClaw: Agent on Your Phone, Model in the Cloud',
      description: 'SeekerClaw runs an AI agent on Android while the model answers from a cloud provider or your own server. Setup, analytics and wallet risks.',
      url: 'https://www.promptquorum.com/power-local-llm/seekerclaw-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Android users who want a messaging-controlled AI agent',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'SeekerClaw',
          url: 'https://seekerclaw.xyz',
          softwareVersion: '2.4.0',
          operatingSystem: 'Android 14+',
          applicationCategory: 'UtilitiesApplication',
          license: 'https://opensource.org/license/mit',
        },
        {
          '@type': 'Thing',
          name: 'AI agent on Android',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/seekerclaw-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'SeekerClaw Review',
          item: 'https://www.promptquorum.com/power-local-llm/seekerclaw-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: Agent auf dem Handy, Modell in der Cloud',
    seoTitle: 'SeekerClaw: Agent auf dem Handy, Modell in der Cloud',
    intro: '[SeekerClaw](https://seekerclaw.xyz) ist eine quelloffene Android-App, die einen KI-Agenten auf Ihr Smartphone bringt, mit dem Sie über Telegram oder Discord schreiben. Diese Rezension stützt sich auf Website, Datenschutzerklärung, Nutzungsbedingungen, GitHub-Repository und den Eintrag bei Google Play, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'SeekerClaw führt den Agenten auf Ihrem Android-Handy aus, Prompts gehen aber an den gewählten Modellanbieter. Lokal braucht es einen eigenen Server.',
    twitterDescription: 'SeekerClaw im Überblick: ein Android-Agent unter MIT-Lizenz, wo das Modell wirklich läuft, der Weg über Ollama, Analyse und Wallet-Risiken.',
    audience: 'Android-Nutzer, die einen per Nachricht steuerbaren KI-Agenten suchen und vor der Installation wissen wollen, wo das Modell läuft, was gesendet wird und welche Risiken bestehen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw Rezension',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw test',
      'seekerclaw ollama',
      'seekerclaw apk',
      'ki agent android telegram',
      'seekerclaw datenschutz',
      'ki agent android open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw führt den Agenten, seine Werkzeuge und sein Gedächtnis auf Ihrem Smartphone aus, das Modell antwortet aber von einem Cloud-Anbieter oder von einem Server, den Sie selbst betreiben.** **Wer ein Modell auf dem Gerät selbst erwartet, ist hier falsch.**',
    quickAnswerTop: {
      de: {
        question: 'Führt SeekerClaw ein lokales Modell auf dem Smartphone aus?',
        answer: 'Nein. Der Agent läuft auf dem Telefon, das Modell beim gewählten Anbieter. Damit es lokal bleibt, verbinden Sie einen OpenAI-kompatiblen Endpunkt auf Ihrem eigenen Server, zum Beispiel Ollama.',
        bullets: [
          'Kostenlose App unter MIT-Lizenz; Ihr Anbieter kann Kosten berechnen.',
          'Benötigt Android 14 oder neuer auf arm64.',
          'Steuerung über Telegram oder Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SeekerClaw?',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Wohin Ihre Daten gehen',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw ist eine kostenlose, quelloffene Android-App, die einen KI-Agenten auf dem Smartphone ausführt und Aufträge über Telegram oder Discord annimmt.',
          },
          {
            type: 'plain-terms',
            text: 'Ihr Telefon erledigt die Besorgungen wie Erinnerungen, Suchen und Dateiarbeit, das Denken übernimmt ein separater KI-Dienst oder Ihr eigener Rechner.',
          },
        ],
        items: [
          'Aktueller Stand: Version 2.4.0 vom 30. November 2026; im Repository gab es am 25. Dezember 2026 einen Commit, daher kein Warnhinweis für veraltete Projekte.',
          'Modelle: Claude, OpenAI, xAI Grok, OpenRouter oder ein OpenAI-kompatibler Endpunkt.',
          'Datenschutz: Die App sendet laut Erklärung standardmäßig anonyme Nutzungsanalysen; Sie können das abschalten.',
          'Entwickler: Beka Zakaidze, bei Google Play mit Sitz in Georgien geführt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat SeekerClaw weder installiert noch ausgeführt; Zuverlässigkeit, Akkuverbrauch und Antwortqualität werden daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie SeekerClaw installieren',
        content: '**Zwei Dinge vorab: Das Modell läuft nicht auf dem Telefon, und der eigene Server wird erst nach dem ersten Start eingerichtet.**',
        items: [
          'Das Telefon führt den Agenten aus, nicht das Modell: Laut README antwortet das Modell von den Servern Ihres Anbieters oder von Ihrem eigenen ([Grenzen im README](https://github.com/sepivip/SeekerClaw#limits)).',
          'Reihenfolge der Einrichtung: Die Schritte im README beginnen mit Claude, OpenAI, xAI Grok oder OpenRouter; eigene Endpunkte kommen danach in den Einstellungen hinzu ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'Eigenheit beim eigenen Endpunkt: Das Formular erwartet einen nicht leeren API-Schlüssel, auch wenn der Server ihn ignoriert, und warnt, dass http:// den Schlüssel unverschlüsselt sendet ([Quellcode](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [PicoClaw](/de/power-local-llm/picoclaw-review) oder, für ein Modell auf dem Telefon selbst, [PocketPal AI](/de/power-local-llm/pocketpal-ai-review).',
          'Was diese Seite ergänzt: Standort des Modells, Server-Einrichtung, Analyse und Wallet-Risiken an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat SeekerClaw nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'Was ist SeekerClaw?',
        content: [
          '**SeekerClaw ist ein Agenten-Gerüst für Android: der Code rund um ein Sprachmodell, der Werkzeuge aufruft, sich Dinge merkt und Regeln einhält.** Es läuft als Hintergrunddienst, und Sie schreiben ihm über [Telegram oder Discord](https://github.com/sepivip/SeekerClaw).',
          'Die Maintainer geben an, es sei auf dem Solana-Seeker-Telefon entstanden und laufe auch auf anderen Android-14-Geräten. Das Gerüst begann als Portierung des OpenClaw-Gateways und folgt diesem laut README inzwischen nur noch lose.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**SeekerClaw gibt es bei Google Play oder als APK auf GitHub Releases; ein Computer ist nicht nötig.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Google Play',
            Bezug: '[Store-Eintrag](https://play.google.com/store/apps/details?id=com.seekerclaw.app); er zeigt eine Aktualisierung am 1. Dezember 2026',
          },
          {
            Option: 'APK',
            Bezug: '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            Option: 'Solana Seeker',
            Bezug: 'Laut README auch im Solana dApp Store',
          },
          {
            Option: 'Website',
            Bezug: '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlose App; die Modellnutzung rechnet Ihr Anbieter nach eigenen Bedingungen ab',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'Geprüfte Version: 2.4.0, laut GitHub am 30. November 2026 veröffentlicht. Das README bezeichnet die App als Beta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Sie brauchen ein arm64-Smartphone mit Android 14, ein Bot-Token von Telegram oder Discord und Zugang zu einem Modell.**',
        ],
        columns: [
          'Punkt',
          'Angaben des Projekts',
        ],
        rows: [
          {
            Punkt: 'Telefon',
            'Angaben des Projekts': 'Android 14 oder neuer, arm64',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angaben des Projekts': '4 GB RAM oder mehr, laut den Projektnotizen',
          },
          {
            Punkt: 'Chatkanal',
            'Angaben des Projekts': 'Telegram-Bot-Token bei der Einrichtung; Discord lässt sich später ergänzen',
          },
          {
            Punkt: 'Modell',
            'Angaben des Projekts': 'API-Schlüssel oder Anmeldung bei einem Cloud-Anbieter oder ein eigener Endpunkt',
          },
          {
            Punkt: 'Netzwerk',
            'Angaben des Projekts': 'Nötig für Cloud-Modelle und für Telegram oder Discord',
          },
          {
            Punkt: 'Akku',
            'Angaben des Projekts': 'Eventuell ist eine Ausnahme von der Akkuoptimierung nötig, damit der Agent weiterläuft',
          },
        ],
        note: 'Die Anforderungen stammen aus dem [README](https://github.com/sepivip/SeekerClaw) und den [Projektnotizen](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md); keine davon wurde hier getestet.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Angaben stammen aus README und Quellcode; keine davon wurde hier getestet.**',
        ],
        items: [
          '**Telefonwerkzeuge.** Akku, Standort, Kamera, Kontakte, Apps, Zwischenablage und Sprachausgabe. SMS und Anrufe erscheinen als Entwürfe, die Sie selbst senden oder wählen.',
          '**Gedächtnis und Zeitpläne.** Langzeitgedächtnis und Tagesnotizen mit Stichwortsuche sowie Erinnerungen und wiederkehrende Aufgaben.',
          '**Web und Werkzeuge.** Websuche über fünf Anbieter, Lesen von Seiten, eine eingeschränkte Shell, ein JavaScript-Ausführer, der laut README keine Sicherheitsgrenze ist, und externe Werkzeuge über MCP.',
          '**Skills.** 22 mitgelieferte Skills, Partner-Skills von Dritten und eigene Skills in Markdown.',
          '**Solana, optional.** Tausch und Überweisungen, die Sie in Ihrer Wallet bestätigen oder die eine separate Burner-Wallet innerhalb Ihrer Limits signiert.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Wohin Ihre Daten gehen',
        content: [
          '**Prompts und Gesprächskontext gehen von Ihrem Telefon an den gewählten Modellanbieter; Chatnachrichten laufen über Telegram oder Discord.** Laut [Datenschutzerklärung](https://seekerclaw.xyz/privacy.html) betreiben die Entwickler keinen Server, der Ihre Daten empfängt.',
          'Dieselbe Erklärung sagt, dass Firebase Analytics standardmäßig aktiv ist und unter Settings, Preferences & Permissions, Usage analytics abgeschaltet werden kann. API-Schlüssel werden laut README mit dem Android Keystore verschlüsselt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Punkte beruhen auf Dokumenten und Quellcode, nicht auf beobachtetem Netzwerkverkehr. Ihr Anbieter, Telegram und Discord haben eigene Datenschutzregeln; prüfen Sie diese und fragen Sie Ihre Rechtsabteilung, bevor Sie die App mit personenbezogenen Daten anderer nutzen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Android-Bastler**, die einem Agenten schreiben wollen, der auf dem Telefon handeln kann.',
          '**Heimserver-Betreiber**, die bereits Ollama oder einen anderen OpenAI-kompatiblen Server nutzen und eine Telefon-Oberfläche mit Werkzeugen suchen.',
          '**Solana-Nutzer**, die das Risiko eines Agenten akzeptieren, der innerhalb von Limits handeln kann.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Zuverlässigkeit.** Das README warnt, dass Systeme von Samsung und Xiaomi Hintergrunddienste beenden können.',
          '**Nutzung mit lokalem Server.** Wir haben die App weder mit Ollama noch mit einem anderen Server verbunden, auch nicht per unverschlüsseltem http im Heimnetz.',
          '**Offene Fehler.** Eine [Schleife beim Wallet-Verbinden](https://github.com/sepivip/SeekerClaw/issues/464) und [Zeitüberschreitungen der Kamera auf einem Seeker](https://github.com/sepivip/SeekerClaw/issues/234) waren am Tag der Prüfung offen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Was es ist',
          'Lizenz',
          'Sinnvoll, wenn',
        ],
        rows: [
          {
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            'Was es ist': 'Agenten-Framework für Computer und Server',
            Lizenz: 'MIT',
            'Sinnvoll, wenn': 'Sie den Agenten auf einem Computer wollen',
          },
          {
            App: '[PhoneClaw](/de/power-local-llm/phoneclaw-review)',
            'Was es ist': 'iPhone-Agent mit Modellen auf dem Gerät',
            Lizenz: 'Apache-2.0',
            'Sinnvoll, wenn': 'Sie ein iPhone nutzen',
          },
          {
            App: '[PicoClaw](/de/power-local-llm/picoclaw-review)',
            'Was es ist': 'Kleiner Agent in Go für Boards und alte Handys',
            Lizenz: 'MIT',
            'Sinnvoll, wenn': 'Sie einen leichten Agenten auf vielen Systemen wollen',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Was es ist': 'Chat-App mit Modellen auf dem Telefon',
            Lizenz: 'MIT',
            'Sinnvoll, wenn': 'Sie das Modell auf dem Gerät wollen',
          },
        ],
        note: 'Keines davon wurde gegen SeekerClaw getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist SeekerClaw kostenlos?',
            a: 'Die App ist kostenlos und steht unter MIT-Lizenz. Ein Cloud-Modellanbieter kann die Nutzung berechnen; prüfen Sie seine Bedingungen, bevor Sie einen Schlüssel hinterlegen.',
          },
          {
            q: 'Funktioniert es mit Ollama?',
            a: 'README und Änderungsprotokoll nennen Ollama als eigenen OpenAI-kompatiblen Endpunkt. Den Server betreiben Sie selbst; das Modell läuft nicht auf dem Telefon.',
          },
          {
            q: 'Brauche ich einen Solana Seeker?',
            a: 'Nein. Laut README reicht ein arm64-Telefon mit Android 14 oder neuer; der Seeker bringt zusätzlich eigene Wallet-Hardware und den dApp Store mit.',
          },
          {
            q: 'Ist es sicher, eine Wallet zu verbinden?',
            a: 'Laut README lassen sich Transaktionen nicht rückgängig machen, und die Burner-Wallet signiert selbstständig innerhalb Ihrer Limits. Laden Sie sie nur mit Geld, dessen Verlust Sie verkraften. Diese Rezension ist keine Finanzberatung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SeekerClaw ist eine aktiv weiterentwickelte Option unter MIT-Lizenz für Menschen, die einen Agenten auf dem Android-Telefon wollen und Schlüssel, Bots und Limits selbst verwalten. Die Haken: Ohne eigenen Server liegt das Modell in der Ferne, die Nutzungsanalyse ist zu Beginn eingeschaltet, und die Wallet-Funktionen können echtes Geld bewegen. Das Projekt selbst nennt die App Beta.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SeekerClaw-Website](https://seekerclaw.xyz) — Produktbeschreibung und Einrichtung, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://seekerclaw.xyz/privacy.html) — Datenflüsse und Analyse, gelesen am 25. Dezember 2026.',
          '[SeekerClaw auf GitHub](https://github.com/sepivip/SeekerClaw) — README, Änderungsprotokoll, Quellcode, Releases und Issues, gelesen am 25. Dezember 2026.',
          '[Eintrag bei Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — Aktualisierungsdatum und Land des Entwicklers, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenClaw Rezension](/de/power-local-llm/openclaw-review) — das Agenten-Framework, von dem SeekerClaw ausging.',
          '[PicoClaw Rezension](/de/power-local-llm/picoclaw-review) — ein kleiner Agent, den es auch für Android gibt.',
          '[PhoneClaw Rezension](/de/power-local-llm/phoneclaw-review) — ein Agent auf dem Gerät für das iPhone.',
          '[PocketPal AI Rezension](/de/power-local-llm/pocketpal-ai-review) — lokale Modelle auf dem Smartphone.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw : agent sur le mobile, modèle dans le cloud',
    seoTitle: 'SeekerClaw : agent sur le mobile, modèle dans le cloud',
    intro: '[SeekerClaw](https://seekerclaw.xyz) est une application Android open source qui installe sur votre téléphone un agent IA auquel vous écrivez via Telegram ou Discord. Cet avis repose sur son site, sa politique de confidentialité, ses conditions, son dépôt GitHub et sa fiche Google Play, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'SeekerClaw exécute l’agent sur votre Android, mais les requêtes vont au fournisseur de modèle choisi. En local, il faut votre propre serveur.',
    twitterDescription: 'Avis SeekerClaw : un agent Android sous licence MIT, où tourne vraiment le modèle, la voie Ollama, l’analyse par défaut et les risques du portefeuille.',
    audience: 'Utilisateurs Android qui veulent un agent IA à qui écrire et savoir, avant d’installer SeekerClaw, où tourne le modèle, ce qui est envoyé et quels sont les risques.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw avis',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw avis',
      'seekerclaw ollama',
      'seekerclaw apk',
      'agent ia android telegram',
      'seekerclaw confidentialité',
      'agent ia android open source',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw exécute l’agent, ses outils et sa mémoire sur votre téléphone, mais le modèle répond depuis un fournisseur cloud ou un serveur que vous gérez.** **Si vous attendez un modèle qui tourne sur l’appareil, ce n’est pas cette application.**',
    quickAnswerTop: {
      fr: {
        question: 'SeekerClaw exécute-t-il un modèle local sur votre téléphone ?',
        answer: 'Non. L’agent tourne sur le téléphone, le modèle chez le fournisseur choisi. Pour rester en local, reliez un point d’accès compatible OpenAI sur votre propre serveur, par exemple Ollama.',
        bullets: [
          'Application gratuite sous licence MIT ; votre fournisseur peut vous facturer.',
          'Nécessite Android 14 ou plus récent en arm64.',
          'Se pilote depuis Telegram ou Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SeekerClaw ?',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'Où le trouver',
        anchor: 'get-it',
      },
      {
        label: 'Exigences',
        anchor: 'requirements',
      },
      {
        label: 'Fonctionnalités',
        anchor: 'key-features',
      },
      {
        label: 'Où vont vos données',
        anchor: 'privacy',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw est une application Android gratuite et open source qui fait tourner un agent IA sur votre téléphone et reçoit ses ordres via Telegram ou Discord.',
          },
          {
            type: 'plain-terms',
            text: 'Votre téléphone fait les courses, comme les rappels, les recherches et les fichiers, tandis qu’un service d’IA distinct ou votre ordinateur réfléchit.',
          },
        ],
        items: [
          'Version actuelle : 2.4.0 du 30 novembre 2026 ; le dépôt comptait un commit le 25 décembre 2026, aucun avertissement de projet abandonné ne s’applique.',
          'Modèles : Claude, OpenAI, xAI Grok, OpenRouter ou tout point d’accès compatible OpenAI.',
          'Confidentialité : selon sa politique, l’application envoie par défaut des statistiques d’usage anonymes, que vous pouvez désactiver.',
          'Développeur : Beka Zakaidze, indiqué en Géorgie sur Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après la documentation et le code source lus le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté SeekerClaw ; la fiabilité, la batterie et la qualité des réponses ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SeekerClaw',
        content: '**Deux points à connaître d’abord : le modèle n’est pas sur le téléphone, et votre propre serveur ne se règle qu’après le premier démarrage.**',
        items: [
          'Le téléphone exécute l’agent, pas le modèle : selon le README, le modèle répond depuis les serveurs de votre fournisseur ou les vôtres ([limites du README](https://github.com/sepivip/SeekerClaw#limits)).',
          'Ordre de configuration : les étapes du README commencent par Claude, OpenAI, xAI Grok ou OpenRouter ; les points d’accès personnalisés s’ajoutent ensuite dans les réglages ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'Particularité du point d’accès personnalisé : le formulaire attend une clé API non vide, même si le serveur l’ignore, et avertit que http:// envoie la clé en clair ([code source](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [PicoClaw](/fr/power-local-llm/picoclaw-review) ou, pour un modèle sur le téléphone, [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
          'Ce que cette page ajoute : emplacement du modèle, réglage du serveur, statistiques et risques du portefeuille au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SeekerClaw.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'Qu’est-ce que SeekerClaw ?',
        content: [
          '**SeekerClaw est un harnais d’agent pour Android : le code qui entoure un modèle de langage, appelle des outils, garde une mémoire et applique des règles.** Il tourne en service d’arrière-plan et vous lui écrivez depuis [Telegram ou Discord](https://github.com/sepivip/SeekerClaw).',
          'Ses mainteneurs disent l’avoir conçu sur le téléphone Solana Seeker et qu’il fonctionne aussi sur d’autres appareils Android 14. Le harnais a commencé comme un portage de la passerelle OpenClaw et, selon le README, ne la suit plus que de loin.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**SeekerClaw s’installe depuis Google Play ou avec l’APK des releases GitHub ; aucun ordinateur n’est requis.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Google Play',
            'Comment l’obtenir': '[Fiche de la boutique](https://play.google.com/store/apps/details?id=com.seekerclaw.app) ; elle affiche une mise à jour le 1er décembre 2026',
          },
          {
            Option: 'APK',
            'Comment l’obtenir': '[Releases GitHub](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            Option: 'Solana Seeker',
            'Comment l’obtenir': 'Aussi dans le Solana dApp Store, selon le README',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Application gratuite ; l’usage du modèle est facturé par votre fournisseur selon ses conditions',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'Version examinée : 2.4.0, publiée le 30 novembre 2026 selon GitHub. Le README qualifie l’application de bêta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Exigences',
        content: [
          '**Il faut un téléphone arm64 sous Android 14, un jeton de bot Telegram ou Discord et l’accès à un modèle.**',
        ],
        columns: [
          'Élément',
          'Ce que dit le projet',
        ],
        rows: [
          {
            'Élément': 'Téléphone',
            'Ce que dit le projet': 'Android 14 ou plus récent, arm64',
          },
          {
            'Élément': 'Mémoire',
            'Ce que dit le projet': '4 GB de RAM ou plus, selon les notes du projet',
          },
          {
            'Élément': 'Canal de discussion',
            'Ce que dit le projet': 'Jeton de bot Telegram à la configuration ; Discord peut être ajouté ensuite',
          },
          {
            'Élément': 'Modèle',
            'Ce que dit le projet': 'Clé API ou connexion à un fournisseur cloud, ou un point d’accès personnalisé',
          },
          {
            'Élément': 'Réseau',
            'Ce que dit le projet': 'Nécessaire pour les modèles cloud et pour Telegram ou Discord',
          },
          {
            'Élément': 'Batterie',
            'Ce que dit le projet': 'Une exemption d’optimisation de la batterie peut être nécessaire pour qu’il reste actif',
          },
        ],
        note: 'Ces exigences viennent du [README](https://github.com/sepivip/SeekerClaw) et des [notes du projet](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md) ; aucune n’a été testée ici.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctionnalités',
        content: [
          '**Ces points viennent du README et du code source ; aucun n’a été testé ici.**',
        ],
        items: [
          '**Outils du téléphone.** Batterie, position, appareil photo, contacts, applications, presse-papiers et synthèse vocale. SMS et appels arrivent en brouillons que vous envoyez ou composez vous-même.',
          '**Mémoire et planification.** Mémoire à long terme et notes quotidiennes avec recherche par mots-clés, plus des rappels et des tâches récurrentes.',
          '**Web et outils.** Recherche web via cinq fournisseurs, lecture de pages, un shell limité, un exécuteur JavaScript qui, selon le README, n’est pas une barrière de sécurité, et des outils distants via MCP.',
          '**Compétences.** 22 compétences intégrées, des compétences de partenaires tiers et les vôtres, écrites en Markdown.',
          '**Solana, en option.** Échanges et transferts validés dans votre portefeuille, ou signés par un portefeuille « burner » séparé dans les limites fixées.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Où vont vos données',
        content: [
          '**Les requêtes et le contexte de la conversation partent de votre téléphone vers le fournisseur de modèle choisi ; les messages passent par Telegram ou Discord.** La [politique de confidentialité](https://seekerclaw.xyz/privacy.html) indique que les développeurs n’exploitent aucun serveur recevant vos données.',
          'La même politique indique que Firebase Analytics est activé par défaut et se désactive sous Settings, Preferences & Permissions, Usage analytics. Les clés API sont chiffrées avec l’Android Keystore, selon le README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points viennent de documents et du code source, pas d’une observation du trafic. Votre fournisseur, Telegram et Discord ont leurs propres règles de confidentialité ; vérifiez-les et consultez votre service juridique avant d’utiliser l’application avec les données personnelles de tiers.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Aux bricoleurs Android** qui veulent écrire à un agent capable d’agir sur leur téléphone.',
          '**Aux propriétaires d’un serveur domestique** qui utilisent déjà Ollama ou un autre serveur compatible OpenAI et veulent une interface mobile avec des outils.',
          '**Aux utilisateurs de Solana** qui acceptent le risque d’un agent pouvant trader dans des limites.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fiabilité.** Le README avertit que les systèmes Samsung et Xiaomi peuvent arrêter les services en arrière-plan.',
          '**Usage avec un serveur local.** Nous n’avons relié l’application ni à Ollama ni à un autre serveur, y compris en http simple sur un réseau domestique.',
          '**Bogues ouverts.** Une [boucle de reconnexion du portefeuille](https://github.com/sepivip/SeekerClaw/issues/464) et des [délais dépassés de l’appareil photo sur un Seeker](https://github.com/sepivip/SeekerClaw/issues/234) étaient ouverts le jour de la lecture.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Ce que c’est',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Application: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            'Ce que c’est': 'Framework d’agents pour ordinateurs et serveurs',
            Licence: 'MIT',
            'À choisir si': 'Vous voulez l’agent sur un ordinateur',
          },
          {
            Application: '[PhoneClaw](/fr/power-local-llm/phoneclaw-review)',
            'Ce que c’est': 'Agent pour iPhone avec modèles sur l’appareil',
            Licence: 'Apache-2.0',
            'À choisir si': 'Vous utilisez un iPhone',
          },
          {
            Application: '[PicoClaw](/fr/power-local-llm/picoclaw-review)',
            'Ce que c’est': 'Petit agent en Go pour cartes et vieux téléphones',
            Licence: 'MIT',
            'À choisir si': 'Vous voulez un agent léger sur beaucoup de systèmes',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Ce que c’est': 'Application de chat qui exécute les modèles sur le téléphone',
            Licence: 'MIT',
            'À choisir si': 'Vous voulez le modèle sur l’appareil',
          },
        ],
        note: 'Aucune n’a été testée face à SeekerClaw.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'SeekerClaw est-il gratuit ?',
            a: 'L’application est gratuite et sous licence MIT. Un fournisseur de modèle cloud peut facturer l’usage ; vérifiez ses conditions avant d’ajouter une clé.',
          },
          {
            q: 'Fonctionne-t-il avec Ollama ?',
            a: 'Le README et le journal des modifications citent Ollama comme point d’accès personnalisé compatible OpenAI. Vous gérez le serveur ; le modèle ne tourne pas sur le téléphone.',
          },
          {
            q: 'Faut-il un Solana Seeker ?',
            a: 'Non. Selon le README, tout téléphone arm64 sous Android 14 ou plus récent convient ; le Seeker ajoute son propre matériel de portefeuille et le dApp Store.',
          },
          {
            q: 'Est-ce sûr de relier un portefeuille ?',
            a: 'Selon le README, les transactions sont irréversibles et le portefeuille « burner » signe seul dans vos plafonds. N’y placez que de l’argent que vous pouvez perdre. Cet avis ne constitue pas un conseil financier.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SeekerClaw est une option sous licence MIT, activement développée, pour qui veut un agent sur un téléphone Android et accepte de gérer clés, bots et plafonds. Les réserves : sans votre propre serveur, le modèle est distant ; les statistiques d’usage sont activées au départ ; les fonctions de portefeuille peuvent déplacer de l’argent réel. Le projet la qualifie lui-même de bêta.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de SeekerClaw](https://seekerclaw.xyz) — présentation et configuration, lus le 25 décembre 2026.',
          '[Politique de confidentialité](https://seekerclaw.xyz/privacy.html) — flux de données et statistiques, lue le 25 décembre 2026.',
          '[SeekerClaw sur GitHub](https://github.com/sepivip/SeekerClaw) — README, journal des modifications, code, versions et tickets, lus le 25 décembre 2026.',
          '[Fiche Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — date de mise à jour et pays du développeur, lus le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis OpenClaw](/fr/power-local-llm/openclaw-review) — le framework d’agents dont SeekerClaw est parti.',
          '[Avis PicoClaw](/fr/power-local-llm/picoclaw-review) — un petit agent qui a aussi une version Android.',
          '[Avis PhoneClaw](/fr/power-local-llm/phoneclaw-review) — un agent sur l’appareil pour iPhone.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — des modèles locaux sur le téléphone.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: agente en tu móvil, modelo en la nube',
    seoTitle: 'SeekerClaw: agente en tu móvil, modelo en la nube',
    intro: '[SeekerClaw](https://seekerclaw.xyz) es una app Android de código abierto que pone en tu teléfono un agente de IA al que escribes por Telegram o Discord. Este análisis se basa en su web, política de privacidad, términos, repositorio de GitHub y ficha de Google Play, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'SeekerClaw ejecuta el agente en tu Android, pero las peticiones van al proveedor de modelo que elijas. Un modelo local exige tu propio servidor.',
    twitterDescription: 'Análisis de SeekerClaw: un agente Android con licencia MIT, dónde corre de verdad el modelo, la vía Ollama, la analítica y los riesgos de la cartera.',
    audience: 'Usuarios de Android que quieren un agente de IA al que escribir y saber, antes de instalar SeekerClaw, dónde corre el modelo, qué se envía y qué riesgos hay.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw análisis',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw opiniones',
      'seekerclaw ollama',
      'seekerclaw apk',
      'agente ia android telegram',
      'seekerclaw privacidad',
      'agente ia android código abierto',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw ejecuta el agente, sus herramientas y su memoria en tu teléfono, pero el modelo responde desde un proveedor en la nube o desde un servidor que gestionas tú.** **Si esperas un modelo que corra en el propio móvil, esta no es la app.**',
    quickAnswerTop: {
      es: {
        question: '¿SeekerClaw ejecuta un modelo local en tu teléfono?',
        answer: 'No. El agente corre en el teléfono y el modelo en el proveedor elegido. Para que quede en local, conecta un punto de acceso compatible con OpenAI en tu propio servidor, por ejemplo Ollama.',
        bullets: [
          'App gratuita con licencia MIT; tu proveedor puede cobrarte.',
          'Requiere Android 14 o posterior en arm64.',
          'Se controla desde Telegram o Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SeekerClaw?',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'A dónde van tus datos',
        anchor: 'privacy',
      },
      {
        label: 'A quién le conviene',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw es una app Android gratuita y de código abierto que ejecuta un agente de IA en tu teléfono y recibe órdenes por Telegram o Discord.',
          },
          {
            type: 'plain-terms',
            text: 'Tu teléfono hace los recados, como recordatorios, búsquedas y archivos, mientras un servicio de IA aparte o tu propio ordenador piensa.',
          },
        ],
        items: [
          'Versión actual: 2.4.0 del 30 de noviembre de 2026; el repositorio tenía un commit el 25 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.',
          'Modelos: Claude, OpenAI, xAI Grok, OpenRouter o cualquier punto de acceso compatible con OpenAI.',
          'Privacidad: según su política, la app envía analítica de uso anónima por defecto y puedes desactivarla.',
          'Desarrollador: Beka Zakaidze, que figura en Georgia en Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el código fuente leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado SeekerClaw, así que no se evalúan la fiabilidad, la batería ni la calidad de las respuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SeekerClaw',
        content: '**Dos cosas que conviene saber antes: el modelo no está en el teléfono y tu propio servidor se configura solo después del primer arranque.**',
        items: [
          'El teléfono ejecuta el agente, no el modelo: según el README, el modelo responde desde los servidores de tu proveedor o desde el tuyo ([límites del README](https://github.com/sepivip/SeekerClaw#limits)).',
          'Orden de configuración: los pasos del README empiezan con Claude, OpenAI, xAI Grok u OpenRouter; los puntos de acceso propios se añaden después en Ajustes ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'Particularidad del punto de acceso propio: el formulario pide una clave API no vacía, aunque el servidor la ignore, y avisa de que http:// envía la clave sin cifrar ([código fuente](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [PicoClaw](/es/power-local-llm/picoclaw-review) o, para un modelo en el propio teléfono, [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
          'Lo que añade esta página: ubicación del modelo, configuración del servidor, analítica y riesgos de la cartera en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SeekerClaw.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: '¿Qué es SeekerClaw?',
        content: [
          '**SeekerClaw es un arnés de agente para Android: el código que rodea a un modelo de lenguaje, llama a herramientas, guarda memoria y sigue reglas.** Corre como servicio en segundo plano y le escribes desde [Telegram o Discord](https://github.com/sepivip/SeekerClaw).',
          'Sus responsables dicen que se creó en el teléfono Solana Seeker y que también funciona en otros móviles con Android 14. El arnés empezó como una adaptación de la pasarela OpenClaw y, según el README, ahora la sigue solo de lejos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**SeekerClaw se instala desde Google Play o con el APK de GitHub Releases; no hace falta ordenador.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Google Play',
            'Cómo conseguirlo': '[Ficha de la tienda](https://play.google.com/store/apps/details?id=com.seekerclaw.app); muestra una actualización el 1 de diciembre de 2026',
          },
          {
            'Opción': 'APK',
            'Cómo conseguirlo': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            'Opción': 'Solana Seeker',
            'Cómo conseguirlo': 'También en la Solana dApp Store, según el README',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'App gratuita; tu proveedor factura el uso del modelo según sus condiciones',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'Versión revisada: 2.4.0, publicada el 30 de noviembre de 2026 según GitHub. El README califica la app de beta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Necesitas un teléfono arm64 con Android 14, un token de bot de Telegram o Discord y acceso a un modelo.**',
        ],
        columns: [
          'Elemento',
          'Qué dice el proyecto',
        ],
        rows: [
          {
            Elemento: 'Teléfono',
            'Qué dice el proyecto': 'Android 14 o posterior, arm64',
          },
          {
            Elemento: 'Memoria',
            'Qué dice el proyecto': '4 GB de RAM o más, según las notas del proyecto',
          },
          {
            Elemento: 'Canal de chat',
            'Qué dice el proyecto': 'Token de bot de Telegram al configurar; Discord se puede añadir después',
          },
          {
            Elemento: 'Modelo',
            'Qué dice el proyecto': 'Clave API o inicio de sesión en un proveedor en la nube, o un punto de acceso propio',
          },
          {
            Elemento: 'Red',
            'Qué dice el proyecto': 'Necesaria para los modelos en la nube y para Telegram o Discord',
          },
          {
            Elemento: 'Batería',
            'Qué dice el proyecto': 'Puede hacer falta excluirlo de la optimización de batería para que siga activo',
          },
        ],
        note: 'Los requisitos proceden del [README](https://github.com/sepivip/SeekerClaw) y de las [notas del proyecto](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md); ninguno se ha probado aquí.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Proceden del README y del código fuente; ninguna se ha probado aquí.**',
        ],
        items: [
          '**Herramientas del teléfono.** Batería, ubicación, cámara, contactos, apps, portapapeles y lectura en voz alta. Los SMS y las llamadas llegan como borradores que envías o marcas tú.',
          '**Memoria y programación.** Memoria a largo plazo y notas diarias con búsqueda por palabras clave, además de recordatorios y tareas periódicas.',
          '**Web y herramientas.** Búsqueda web con cinco proveedores, lectura de páginas, una shell limitada, un ejecutor de JavaScript que el README no considera una barrera de seguridad y herramientas remotas por MCP.',
          '**Habilidades.** 22 integradas, habilidades de socios externos y las tuyas, escritas en Markdown.',
          '**Solana, opcional.** Intercambios y transferencias que apruebas en tu cartera, o que firma una cartera «burner» aparte dentro de los límites que fijes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'A dónde van tus datos',
        content: [
          '**Las peticiones y el contexto de la conversación van de tu teléfono al proveedor de modelo que elijas; los mensajes pasan por Telegram o Discord.** La [política de privacidad](https://seekerclaw.xyz/privacy.html) dice que los desarrolladores no operan ningún servidor que reciba tus datos.',
          'La misma política indica que Firebase Analytics está activado por defecto y se desactiva en Settings, Preferences & Permissions, Usage analytics. Las claves API se cifran con Android Keystore, según el README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos salen de documentos y código fuente, no de observar el tráfico de red. Tu proveedor, Telegram y Discord tienen sus propias condiciones de privacidad; revísalas y consulta a tu asesoría jurídica antes de usar la app con datos personales de otras personas.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene',
        items: [
          '**A manitas de Android** que quieran escribir a un agente capaz de actuar en su teléfono.',
          '**A quienes tienen un servidor en casa** y ya usan Ollama u otro servidor compatible con OpenAI y quieren una interfaz móvil con herramientas.',
          '**A usuarios de Solana** que acepten el riesgo de un agente capaz de operar dentro de límites.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Fiabilidad.** El README avisa de que los sistemas de Samsung y Xiaomi pueden detener servicios en segundo plano.',
          '**Uso con servidor local.** No conectamos la app a Ollama ni a otro servidor, tampoco por http sin cifrar en una red doméstica.',
          '**Fallos abiertos.** Un [bucle al reconectar la cartera](https://github.com/sepivip/SeekerClaw/issues/464) y [tiempos de espera agotados de la cámara en un Seeker](https://github.com/sepivip/SeekerClaw/issues/234) seguían abiertos el día de la lectura.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Qué es',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            'Qué es': 'Framework de agentes para ordenadores y servidores',
            Licencia: 'MIT',
            'Elígela si': 'Quieres el agente en un ordenador',
          },
          {
            App: '[PhoneClaw](/es/power-local-llm/phoneclaw-review)',
            'Qué es': 'Agente para iPhone con modelos en el dispositivo',
            Licencia: 'Apache-2.0',
            'Elígela si': 'Usas un iPhone',
          },
          {
            App: '[PicoClaw](/es/power-local-llm/picoclaw-review)',
            'Qué es': 'Agente pequeño en Go para placas y móviles antiguos',
            Licencia: 'MIT',
            'Elígela si': 'Quieres un agente ligero en muchos sistemas',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Qué es': 'App de chat que ejecuta modelos en el teléfono',
            Licencia: 'MIT',
            'Elígela si': 'Quieres el modelo en el móvil',
          },
        ],
        note: 'Ninguna se ha probado frente a SeekerClaw.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis SeekerClaw?',
            a: 'La app es gratuita y tiene licencia MIT. Un proveedor de modelos en la nube puede cobrar por el uso; revisa sus condiciones antes de añadir una clave.',
          },
          {
            q: '¿Funciona con Ollama?',
            a: 'El README y el registro de cambios citan Ollama como punto de acceso propio compatible con OpenAI. El servidor lo gestionas tú; el modelo no corre en el teléfono.',
          },
          {
            q: '¿Necesito un Solana Seeker?',
            a: 'No. Según el README, sirve cualquier teléfono arm64 con Android 14 o posterior; el Seeker añade su propio hardware de cartera y la dApp Store.',
          },
          {
            q: '¿Es seguro conectar una cartera?',
            a: 'Según el README, las transacciones no se pueden deshacer y la cartera «burner» firma sola dentro de tus topes. Pon en ella solo dinero que puedas perder. Este análisis no es asesoramiento financiero.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SeekerClaw es una opción con licencia MIT y en desarrollo activo para quien quiera un agente en un teléfono Android y acepte gestionar claves, bots y topes. Los peros: sin servidor propio el modelo está lejos, la analítica de uso viene activada y las funciones de cartera pueden mover dinero real. El propio proyecto la llama beta.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de SeekerClaw](https://seekerclaw.xyz) — descripción y configuración, leída el 25 de diciembre de 2026.',
          '[Política de privacidad](https://seekerclaw.xyz/privacy.html) — flujos de datos y analítica, leída el 25 de diciembre de 2026.',
          '[SeekerClaw en GitHub](https://github.com/sepivip/SeekerClaw) — README, registro de cambios, código, versiones e incidencias, leídos el 25 de diciembre de 2026.',
          '[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — fecha de actualización y país del desarrollador, leídos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — el framework de agentes del que partió SeekerClaw.',
          '[Análisis de PicoClaw](/es/power-local-llm/picoclaw-review) — un agente pequeño que también tiene versión para Android.',
          '[Análisis de PhoneClaw](/es/power-local-llm/phoneclaw-review) — un agente en el dispositivo para iPhone.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — modelos locales en el teléfono.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: agente no celular, o modelo na nuvem',
    seoTitle: 'SeekerClaw: agente no celular, o modelo na nuvem',
    intro: 'O [SeekerClaw](https://seekerclaw.xyz) é um app Android de código aberto que coloca no seu celular um agente de IA com quem você conversa pelo Telegram ou Discord. Esta análise se baseia no site, na política de privacidade, nos termos, no repositório do GitHub e na página do Google Play, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O SeekerClaw roda o agente no seu Android, mas os pedidos vão ao provedor de modelo que você escolher. Modelo local exige seu próprio servidor.',
    twitterDescription: 'Análise do SeekerClaw: um agente Android sob licença MIT, onde o modelo roda de fato, o caminho com Ollama, o analytics e os riscos da carteira.',
    audience: 'Usuários de Android que querem um agente de IA para conversar e saber, antes de instalar o SeekerClaw, onde o modelo roda, o que é enviado e quais são os riscos.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw análise',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw análise',
      'seekerclaw ollama',
      'seekerclaw apk',
      'agente ia android telegram',
      'seekerclaw privacidade',
      'agente ia android código aberto',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**O SeekerClaw roda o agente, as ferramentas e a memória no seu celular, mas o modelo responde de um provedor em nuvem ou de um servidor que você administra.** **Se você espera um modelo rodando no próprio aparelho, este não é o app.**',
    quickAnswerTop: {
      pt: {
        question: 'O SeekerClaw roda um modelo local no seu celular?',
        answer: 'Não. O agente roda no celular e o modelo, no provedor escolhido. Para ficar local, conecte um endpoint compatível com OpenAI no seu próprio servidor, por exemplo o Ollama.',
        bullets: [
          'App gratuito sob licença MIT; seu provedor pode cobrar.',
          'Exige Android 14 ou mais recente em arm64.',
          'Controlado pelo Telegram ou Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SeekerClaw?',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Para onde vão seus dados',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O SeekerClaw é um app Android gratuito e de código aberto que roda um agente de IA no celular e recebe ordens pelo Telegram ou Discord.',
          },
          {
            type: 'plain-terms',
            text: 'O celular faz as tarefas, como lembretes, buscas e arquivos, enquanto um serviço de IA à parte ou o seu computador pensa.',
          },
        ],
        items: [
          'Versão atual: 2.4.0, de 30 de novembro de 2026; o repositório tinha um commit em 25 de dezembro de 2026, portanto não há aviso de projeto parado.',
          'Modelos: Claude, OpenAI, xAI Grok, OpenRouter ou qualquer endpoint compatível com OpenAI.',
          'Privacidade: segundo a política, o app envia por padrão dados de uso anônimos, e você pode desativar.',
          'Desenvolvedor: Beka Zakaidze, listado na Geórgia no Google Play.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base na documentação e no código-fonte lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou o SeekerClaw, então confiabilidade, bateria e qualidade das respostas não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SeekerClaw',
        content: '**Duas coisas para saber antes: o modelo não está no celular, e o seu próprio servidor só é configurado depois do primeiro uso.**',
        items: [
          'O celular roda o agente, não o modelo: segundo o README, o modelo responde dos servidores do seu provedor ou do seu próprio ([limites no README](https://github.com/sepivip/SeekerClaw#limits)).',
          'Ordem de configuração: os passos do README começam com Claude, OpenAI, xAI Grok ou OpenRouter; endpoints próprios são adicionados depois nas Configurações ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'Detalhe do endpoint próprio: o formulário exige uma chave de API não vazia, mesmo que o servidor a ignore, e avisa que http:// envia a chave sem criptografia ([código-fonte](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [PicoClaw](/pt/power-local-llm/picoclaw-review) ou, para um modelo no próprio celular, [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
          'O que esta página acrescenta: localização do modelo, configuração do servidor, analytics e riscos da carteira em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o SeekerClaw.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'O que é o SeekerClaw?',
        content: [
          '**O SeekerClaw é um arnês de agente para Android: o código em volta de um modelo de linguagem que chama ferramentas, guarda memória e segue regras.** Ele roda como serviço em segundo plano, e você escreve para ele pelo [Telegram ou Discord](https://github.com/sepivip/SeekerClaw).',
          'Os mantenedores dizem que ele foi criado no celular Solana Seeker e também funciona em outros aparelhos com Android 14. O arnês começou como um port do gateway OpenClaw e, segundo o README, hoje o segue apenas de longe.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O SeekerClaw é instalado pelo Google Play ou pelo APK do GitHub Releases; não é preciso computador.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Google Play',
            'Como obter': '[Página na loja](https://play.google.com/store/apps/details?id=com.seekerclaw.app); mostra uma atualização em 1º de dezembro de 2026',
          },
          {
            'Opção': 'APK',
            'Como obter': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            'Opção': 'Solana Seeker',
            'Como obter': 'Também na Solana dApp Store, segundo o README',
          },
          {
            'Opção': 'Site',
            'Como obter': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'App gratuito; o uso do modelo é cobrado pelo seu provedor nos termos dele',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'Versão analisada: 2.4.0, lançada em 30 de novembro de 2026 segundo o GitHub. O README chama o app de beta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Você precisa de um celular arm64 com Android 14, um token de bot do Telegram ou Discord e acesso a um modelo.**',
        ],
        columns: [
          'Item',
          'O que diz o projeto',
        ],
        rows: [
          {
            Item: 'Celular',
            'O que diz o projeto': 'Android 14 ou mais recente, arm64',
          },
          {
            Item: 'Memória',
            'O que diz o projeto': '4 GB de RAM ou mais, segundo as notas do projeto',
          },
          {
            Item: 'Canal de conversa',
            'O que diz o projeto': 'Token de bot do Telegram na configuração; o Discord pode ser adicionado depois',
          },
          {
            Item: 'Modelo',
            'O que diz o projeto': 'Chave de API ou login em um provedor em nuvem, ou um endpoint próprio',
          },
          {
            Item: 'Rede',
            'O que diz o projeto': 'Necessária para modelos em nuvem e para Telegram ou Discord',
          },
          {
            Item: 'Bateria',
            'O que diz o projeto': 'Pode ser preciso isentá-lo da otimização de bateria para continuar ativo',
          },
        ],
        note: 'Os requisitos vêm do [README](https://github.com/sepivip/SeekerClaw) e das [notas do projeto](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md); nenhum foi testado aqui.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Vêm do README e do código-fonte; nenhum foi testado aqui.**',
        ],
        items: [
          '**Ferramentas do celular.** Bateria, localização, câmera, contatos, apps, área de transferência e leitura em voz alta. SMS e ligações chegam como rascunhos que você envia ou disca.',
          '**Memória e agendamentos.** Memória de longo prazo e notas diárias com busca por palavras-chave, além de lembretes e tarefas recorrentes.',
          '**Web e ferramentas.** Busca na web por cinco provedores, leitura de páginas, um shell limitado, um executor de JavaScript que o README não considera uma barreira de segurança e ferramentas remotas via MCP.',
          '**Habilidades.** 22 integradas, habilidades de parceiros terceiros e as suas, escritas em Markdown.',
          '**Solana, opcional.** Trocas e transferências que você aprova na carteira, ou assinadas por uma carteira “burner” separada dentro dos limites definidos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Para onde vão seus dados',
        content: [
          '**Os pedidos e o contexto da conversa saem do celular para o provedor de modelo escolhido; as mensagens passam pelo Telegram ou Discord.** A [política de privacidade](https://seekerclaw.xyz/privacy.html) diz que os desenvolvedores não mantêm servidor que receba seus dados.',
          'A mesma política diz que o Firebase Analytics vem ativado por padrão e pode ser desativado em Settings, Preferences & Permissions, Usage analytics. As chaves de API são criptografadas com o Android Keystore, segundo o README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos vêm de documentos e do código-fonte, não de observação do tráfego. Seu provedor, o Telegram e o Discord têm suas próprias regras de privacidade; confira-as e consulte o jurídico antes de usar o app com dados pessoais de outras pessoas.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Entusiastas de Android** que querem escrever para um agente capaz de agir no celular.',
          '**Donos de servidor em casa** que já usam o Ollama ou outro servidor compatível com OpenAI e querem uma interface no celular com ferramentas.',
          '**Usuários de Solana** que aceitam o risco de um agente capaz de negociar dentro de limites.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Confiabilidade.** O README avisa que sistemas da Samsung e da Xiaomi podem encerrar serviços em segundo plano.',
          '**Uso com servidor local.** Não conectamos o app ao Ollama nem a outro servidor, nem por http sem criptografia na rede de casa.',
          '**Bugs abertos.** Um [loop ao reconectar a carteira](https://github.com/sepivip/SeekerClaw/issues/464) e [tempos esgotados da câmera em um Seeker](https://github.com/sepivip/SeekerClaw/issues/234) estavam abertos no dia da leitura.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'O que é',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            'O que é': 'Framework de agentes para computadores e servidores',
            'Licença': 'MIT',
            'Escolha se': 'Você quer o agente em um computador',
          },
          {
            App: '[PhoneClaw](/pt/power-local-llm/phoneclaw-review)',
            'O que é': 'Agente para iPhone com modelos no aparelho',
            'Licença': 'Apache-2.0',
            'Escolha se': 'Você usa iPhone',
          },
          {
            App: '[PicoClaw](/pt/power-local-llm/picoclaw-review)',
            'O que é': 'Agente pequeno em Go para placas e celulares antigos',
            'Licença': 'MIT',
            'Escolha se': 'Você quer um agente leve em muitos sistemas',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'O que é': 'App de chat que roda modelos no celular',
            'Licença': 'MIT',
            'Escolha se': 'Você quer o modelo no aparelho',
          },
        ],
        note: 'Nenhum foi testado contra o SeekerClaw.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O SeekerClaw é gratuito?',
            a: 'O app é gratuito e sob licença MIT. Um provedor de modelos em nuvem pode cobrar pelo uso; confira os termos dele antes de adicionar uma chave.',
          },
          {
            q: 'Funciona com o Ollama?',
            a: 'O README e o changelog citam o Ollama como endpoint próprio compatível com OpenAI. Você administra o servidor; o modelo não roda no celular.',
          },
          {
            q: 'Preciso de um Solana Seeker?',
            a: 'Não. Segundo o README, qualquer celular arm64 com Android 14 ou mais recente serve; o Seeker acrescenta hardware próprio de carteira e a dApp Store.',
          },
          {
            q: 'É seguro conectar uma carteira?',
            a: 'Segundo o README, as transações não podem ser desfeitas e a carteira “burner” assina sozinha dentro dos seus tetos. Coloque nela só dinheiro que você possa perder. Esta análise não é aconselhamento financeiro.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SeekerClaw é uma opção sob licença MIT, em desenvolvimento ativo, para quem quer um agente em um celular Android e aceita gerenciar chaves, bots e tetos. Os poréns: sem servidor próprio, o modelo é remoto; o analytics de uso vem ligado; e os recursos de carteira podem movimentar dinheiro de verdade. O próprio projeto o chama de beta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do SeekerClaw](https://seekerclaw.xyz) — descrição e configuração, lido em 25 de dezembro de 2026.',
          '[Política de privacidade](https://seekerclaw.xyz/privacy.html) — fluxos de dados e analytics, lida em 25 de dezembro de 2026.',
          '[SeekerClaw no GitHub](https://github.com/sepivip/SeekerClaw) — README, changelog, código, lançamentos e issues, lidos em 25 de dezembro de 2026.',
          '[Página no Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — data de atualização e país do desenvolvedor, lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — o framework de agentes do qual o SeekerClaw partiu.',
          '[Análise do PicoClaw](/pt/power-local-llm/picoclaw-review) — um agente pequeno que também tem versão para Android.',
          '[Análise do PhoneClaw](/pt/power-local-llm/phoneclaw-review) — um agente no aparelho para iPhone.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — modelos locais no celular.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw：端末のエージェント、モデルはクラウド',
    seoTitle: 'SeekerClaw：端末のエージェント、モデルはクラウド',
    intro: '[SeekerClaw](https://seekerclaw.xyz)は、TelegramやDiscordで話しかけるAIエージェントをスマートフォンに載せる、オープンソースのAndroidアプリです。このレビューは、2026年12月25日に読んだ公式サイト、プライバシーポリシー、利用規約、GitHubリポジトリ、Google Playの掲載情報に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'SeekerClawはエージェントをAndroid端末で動かしますが、指示は選んだモデル提供元へ送られます。ローカルで使うには自分のサーバーが必要です。',
    twitterDescription: 'SeekerClawのレビュー。MITライセンスのAndroidエージェント、モデルが実際に動く場所、Ollamaの使い方、解析とウォレットのリスク。',
    audience: '話しかけて使うAIエージェントを探し、導入前にモデルの実行場所、送信される情報、リスクを知りたいAndroidユーザー。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw レビュー',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw レビュー',
      'seekerclaw ollama',
      'seekerclaw apk',
      'aiエージェント android telegram',
      'seekerclaw プライバシー',
      'aiエージェント android オープンソース',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClawはエージェント、ツール、記憶をスマートフォン上で動かしますが、モデルはクラウドの提供元か自分で運用するサーバーから応答します。** **端末内で動くモデルを期待するなら、このアプリは該当しません。**',
    quickAnswerTop: {
      ja: {
        question: 'SeekerClawはスマートフォンでローカルモデルを動かしますか？',
        answer: 'いいえ。エージェントは端末で、モデルは選んだ提供元で動きます。ローカルに保つには、自分のサーバーのOpenAI互換エンドポイント（Ollamaなど）を接続します。',
        bullets: [
          'MITライセンスの無料アプリ。提供元の利用料がかかる場合があります。',
          'arm64のAndroid 14以降が必要です。',
          'TelegramかDiscordから操作します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SeekerClawとは',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '要件',
        anchor: 'requirements',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: 'データの送り先',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClawは、スマートフォンでAIエージェントを動かし、TelegramやDiscordで指示できる無料のオープンソースAndroidアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'リマインダー、検索、ファイル作業などの用事は端末が行い、考える部分は別のAIサービスか自分のコンピューターが担います。',
          },
        ],
        items: [
          '最新版：2.4.0（2026年11月30日）。リポジトリには2026年12月25日にコミットがあり、更新停止の警告は対象外です。',
          'モデル：Claude、OpenAI、xAI Grok、OpenRouter、またはOpenAI互換エンドポイント。',
          'プライバシー：ポリシーによれば匿名の利用状況解析が既定で送られ、無効にできます。',
          '開発者：Google Playではジョージア所在のBeka Zakaidze氏と表示されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ文書とソースコードに基づきます。PromptQuorumは導入も実行もしていないため、信頼性、電池消費、回答の質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SeekerClawを入れる前に',
        content: '**先に知っておきたい点が2つあります。モデルは端末にはないこと、自分のサーバーの設定は初回起動の後になることです。**',
        items: [
          '端末で動くのはエージェントで、モデルではありません。READMEによれば、モデルは提供元のサーバーか自分のサーバーから応答します（[READMEの制限](https://github.com/sepivip/SeekerClaw#limits)）。',
          '設定の順序：READMEの手順はClaude、OpenAI、xAI Grok、OpenRouterの選択から始まり、独自エンドポイントは後で設定画面から追加します（[README](https://github.com/sepivip/SeekerClaw#get-started)）。',
          '独自エンドポイントの注意：サーバーが無視する場合でもAPIキー欄は空にできず、http://ではキーが暗号化されずに送られると警告されます（[ソース](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)）。',
          '代替：[OpenClaw](/ja/power-local-llm/openclaw-review)、[PicoClaw](/ja/power-local-llm/picoclaw-review)、端末内のモデルなら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)。',
          'このページの付加価値：モデルの場所、サーバー設定、解析、ウォレットのリスクを1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはSeekerClawを導入もテストもしていません。',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'SeekerClawとは',
        content: [
          '**SeekerClawはAndroid向けのエージェント基盤で、言語モデルの周囲でツールを呼び出し、記憶を保ち、ルールに従うコードです。** バックグラウンドサービスとして動き、[TelegramやDiscord](https://github.com/sepivip/SeekerClaw)から話しかけます。',
          '開発者によれば、Solana Seeker端末で作られ、ほかのAndroid 14端末でも動きます。基盤はOpenClawゲートウェイの移植から始まり、READMEによれば現在は緩やかに追従しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**SeekerClawはGoogle PlayかGitHub ReleasesのAPKで導入でき、パソコンは不要です。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Google Play',
            '入手方法': '[ストアの掲載ページ](https://play.google.com/store/apps/details?id=com.seekerclaw.app)。2026年12月1日の更新が表示されています',
          },
          {
            '項目': 'APK',
            '入手方法': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            '項目': 'Solana Seeker',
            '入手方法': 'READMEによればSolana dApp Storeにもあります',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw)（MIT）',
          },
          {
            '項目': '価格',
            '入手方法': 'アプリは無料。モデルの利用料は提供元の条件で請求されます',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: '確認した版：2.4.0（GitHubによれば2026年11月30日公開）。READMEはベータ版としています。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '要件',
        content: [
          '**Android 14のarm64端末、TelegramかDiscordのボットトークン、モデルへのアクセスが必要です。**',
        ],
        columns: [
          '項目',
          'プロジェクトの記載',
        ],
        rows: [
          {
            '項目': '端末',
            'プロジェクトの記載': 'Android 14以降、arm64',
          },
          {
            '項目': 'メモリ',
            'プロジェクトの記載': 'プロジェクトのメモによれば4 GB以上',
          },
          {
            '項目': 'チャット',
            'プロジェクトの記載': '設定時にTelegramのボットトークン。Discordは後から追加可能',
          },
          {
            '項目': 'モデル',
            'プロジェクトの記載': 'クラウド提供元のAPIキーやサインイン、または独自エンドポイント',
          },
          {
            '項目': 'ネットワーク',
            'プロジェクトの記載': 'クラウドモデルとTelegramやDiscordに必要',
          },
          {
            '項目': 'バッテリー',
            'プロジェクトの記載': '常時動作には最適化の除外が必要な場合があります',
          },
        ],
        note: '要件は[README](https://github.com/sepivip/SeekerClaw)と[プロジェクトのメモ](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md)に基づき、当サイトは検証していません。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下はREADMEとソースコードの記載で、当サイトは検証していません。**',
        ],
        items: [
          '**端末の操作。** 電池、位置、カメラ、連絡先、アプリ、クリップボード、読み上げ。SMSと通話は下書きとして届き、送信や発信は自分で行います。',
          '**記憶と予定。** キーワード検索できる長期記憶と日々のメモ、リマインダーと定期実行。',
          '**ウェブとツール。** 5つの提供元によるウェブ検索、ページの読み取り、制限付きシェル、READMEがセキュリティ境界ではないとするJavaScript実行、MCP経由の外部ツール。',
          '**スキル。** 22の内蔵スキル、第三者のパートナースキル、Markdownで書く独自スキル。',
          '**Solana（任意）。** ウォレットで承認する交換と送金、または別のバーナーウォレットが設定した上限内で署名する処理。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの送り先',
        content: [
          '**指示と会話の文脈は端末から選んだモデル提供元へ送られ、メッセージはTelegramかDiscordを通ります。** [プライバシーポリシー](https://seekerclaw.xyz/privacy.html)は、開発者がデータを受け取るサーバーを運用していないとしています。',
          '同じポリシーは、Firebase Analyticsが既定で有効で、Settings、Preferences & Permissions、Usage analyticsから無効にできるとしています。READMEによればAPIキーはAndroid Keystoreで暗号化されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは文書とソースコードを読んだ結果で、通信を観測したものではありません。提供元、Telegram、Discordにはそれぞれのプライバシー条件があります。確認のうえ、他人の個人データを扱う前に法務部門に相談してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Androidを使いこなしたい人**で、端末で動作できるエージェントに話しかけたい場合。',
          '**自宅サーバーの利用者**で、OllamaなどのOpenAI互換サーバーがあり、ツール付きの端末画面がほしい場合。',
          '**Solanaの利用者**で、上限内で取引できるエージェントのリスクを受け入れる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**信頼性。** READMEは、SamsungやXiaomiのシステムがバックグラウンドサービスを停止する場合があると注意しています。',
          '**ローカルサーバーでの利用。** Ollamaなどのサーバーには接続しておらず、家庭内ネットワークの暗号化なしhttpも試していません。',
          '**未解決の不具合。** [ウォレット再接続のループ](https://github.com/sepivip/SeekerClaw/issues/464)と[Seekerでのカメラのタイムアウト](https://github.com/sepivip/SeekerClaw/issues/234)は確認日時点で未解決でした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '概要',
          'ライセンス',
          '向く場合',
        ],
        rows: [
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '概要': 'パソコンやサーバー向けのエージェント基盤',
            'ライセンス': 'MIT',
            '向く場合': 'パソコンでエージェントを使いたい',
          },
          {
            'アプリ': '[PhoneClaw](/ja/power-local-llm/phoneclaw-review)',
            '概要': '端末内モデルを使うiPhone向けエージェント',
            'ライセンス': 'Apache-2.0',
            '向く場合': 'iPhoneを使っている',
          },
          {
            'アプリ': '[PicoClaw](/ja/power-local-llm/picoclaw-review)',
            '概要': 'ボードや古い端末向けのGo製小型エージェント',
            'ライセンス': 'MIT',
            '向く場合': '多くの環境で軽いエージェントを使いたい',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            '概要': '端末内でモデルを動かすチャットアプリ',
            'ライセンス': 'MIT',
            '向く場合': '端末内のモデルを使いたい',
          },
        ],
        note: 'いずれもSeekerClawとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'SeekerClawは無料ですか？',
            a: 'アプリは無料でMITライセンスです。クラウドのモデル提供元は利用料を請求する場合があるため、キーを登録する前に条件を確認してください。',
          },
          {
            q: 'Ollamaで使えますか？',
            a: 'READMEと変更履歴は、OpenAI互換の独自エンドポイントとしてOllamaを挙げています。サーバーは自分で運用し、モデルは端末では動きません。',
          },
          {
            q: 'Solana Seekerは必要ですか？',
            a: 'いいえ。READMEによればarm64のAndroid 14以降の端末で動きます。Seekerには専用のウォレット用ハードウェアとdApp Storeがあります。',
          },
          {
            q: 'ウォレットを接続しても安全ですか？',
            a: 'READMEによれば取引は取り消せず、バーナーウォレットは上限内で自動署名します。失ってもよい額だけを入れてください。このレビューは投資や金融の助言ではありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'SeekerClawは、Android端末でエージェントを使いたく、キー、ボット、上限を自分で管理できる人向けの、開発が活発なMITライセンスの選択肢です。注意点は、自分のサーバーがなければモデルは外部にあること、利用状況解析が最初から有効なこと、ウォレット機能が実際の資金を動かせることです。プロジェクト自身もベータ版としています。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[SeekerClaw公式サイト](https://seekerclaw.xyz) — 製品説明と設定（2026年12月25日確認）。',
          '[プライバシーポリシー](https://seekerclaw.xyz/privacy.html) — データの流れと解析（2026年12月25日確認）。',
          '[GitHubのSeekerClaw](https://github.com/sepivip/SeekerClaw) — README、変更履歴、ソース、リリース、Issue（2026年12月25日確認）。',
          '[Google Playの掲載ページ](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — 更新日と開発者の国（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — SeekerClawの出発点となったエージェント基盤。',
          '[PicoClawレビュー](/ja/power-local-llm/picoclaw-review) — Android版もある小型エージェント。',
          '[PhoneClawレビュー](/ja/power-local-llm/phoneclaw-review) — iPhoneの端末内エージェント。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 端末内のローカルモデル。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全一覧。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw：代理在手机上，模型却在云端',
    seoTitle: 'SeekerClaw：代理在手机上，模型却在云端',
    intro: '[SeekerClaw](https://seekerclaw.xyz) 是一款开源 Android 应用，让 AI 代理常驻手机，你通过 Telegram 或 Discord 与它对话。本评测基于 2026 年 12 月 25 日阅读的官网、隐私政策、使用条款、GitHub 仓库和 Google Play 页面；PromptQuorum 未安装或测试过它。',
    metaDescription: 'SeekerClaw 在你的 Android 手机上运行代理，但提示内容会发送给所选的模型提供商。要让模型留在本地，需要自备服务器，例如运行 Ollama 的电脑。',
    twitterDescription: 'SeekerClaw 评测：MIT 许可的 Android 代理、模型究竟在哪里运行、接入 Ollama 的方法、默认统计与钱包风险。',
    audience: '想要可发消息指挥的 AI 代理，并希望安装前了解模型在哪里运行、哪些信息会发出以及有何风险的 Android 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw 评测',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw 评测',
      'seekerclaw ollama',
      'seekerclaw apk',
      '安卓 ai 代理 telegram',
      'seekerclaw 隐私',
      '开源 安卓 ai 代理',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw 在手机上运行代理、工具和记忆，但模型由云端提供商或你自己运行的服务器作答。** **如果你期待模型在手机本机运行，这款应用并不符合。**',
    quickAnswerTop: {
      zh: {
        question: 'SeekerClaw 会在手机上运行本地模型吗？',
        answer: '不会。代理在手机上运行，模型在所选提供商处运行。要保持本地，请接入自有服务器上的 OpenAI 兼容端点，例如 Ollama。',
        bullets: [
          '应用免费，采用 MIT 许可；模型提供商可能收费。',
          '需要 arm64 的 Android 14 或更高版本。',
          '通过 Telegram 或 Discord 控制。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 SeekerClaw？',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '要求',
        anchor: 'requirements',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据去向',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw 是一款免费开源的 Android 应用，在手机上运行 AI 代理，并通过 Telegram 或 Discord 接收指令。',
          },
          {
            type: 'plain-terms',
            text: '提醒、搜索、文件处理等杂事由手机完成，思考部分交给另外的 AI 服务或你自己的电脑。',
          },
        ],
        items: [
          '当前版本：2.4.0（2026 年 11 月 30 日）；仓库在 2026 年 12 月 25 日有提交，因此不适用停更警告。',
          '模型：Claude、OpenAI、xAI Grok、OpenRouter 或任何 OpenAI 兼容端点。',
          '隐私：据其政策，应用默认发送匿名使用统计，可以关闭。',
          '开发者：Google Play 上显示为位于格鲁吉亚的 Beka Zakaidze。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日阅读的文档和源代码。PromptQuorum 未安装或运行过 SeekerClaw，因此不评价可靠性、耗电和回答质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SeekerClaw 之前',
        content: '**有两点需要先了解：模型并不在手机上；自有服务器要在首次启动之后才能配置。**',
        items: [
          '手机运行的是代理，而不是模型：据 README，模型由提供商的服务器或你自己的服务器作答（[README 限制说明](https://github.com/sepivip/SeekerClaw#limits)）。',
          '配置顺序：README 的步骤先从 Claude、OpenAI、xAI Grok 或 OpenRouter 中选择，自定义端点之后在设置中添加（[README](https://github.com/sepivip/SeekerClaw#get-started)）。',
          '自定义端点的细节：即使服务器忽略密钥，表单也要求填写非空 API 密钥，并提示 http:// 会以明文发送密钥（[源代码](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)）。',
          '替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[PicoClaw](/zh/power-local-llm/picoclaw-review)；若要模型在手机本机运行，可选 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
          '本页补充：把模型位置、服务器配置、统计和钱包风险集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 SeekerClaw。',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: '什么是 SeekerClaw？',
        content: [
          '**SeekerClaw 是 Android 上的代理框架：围绕语言模型、负责调用工具、保存记忆并遵守规则的代码。** 它作为后台服务运行，你从 [Telegram 或 Discord](https://github.com/sepivip/SeekerClaw) 给它发消息。',
          '维护者称它在 Solana Seeker 手机上开发，也可在其他 Android 14 手机上运行。该框架最初移植自 OpenClaw 网关，据 README，现在只是松散跟随。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可从 Google Play 或 GitHub Releases 的 APK 安装 SeekerClaw，无需电脑。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Google Play',
            '获取方式': '[应用页面](https://play.google.com/store/apps/details?id=com.seekerclaw.app)；页面显示 2026 年 12 月 1 日有更新',
          },
          {
            '项目': 'APK',
            '获取方式': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            '项目': 'Solana Seeker',
            '获取方式': '据 README，也在 Solana dApp Store 中',
          },
          {
            '项目': '官网',
            '获取方式': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            '项目': '源代码',
            '获取方式': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw)（MIT）',
          },
          {
            '项目': '价格',
            '获取方式': '应用免费；模型用量由提供商按其条款计费',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: '评测版本：2.4.0，据 GitHub 于 2026 年 11 月 30 日发布。README 称该应用处于测试阶段。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '要求',
        content: [
          '**需要 Android 14 的 arm64 手机、Telegram 或 Discord 机器人令牌以及模型访问权限。**',
        ],
        columns: [
          '项目',
          '项目说明',
        ],
        rows: [
          {
            '项目': '手机',
            '项目说明': 'Android 14 或更高，arm64',
          },
          {
            '项目': '内存',
            '项目说明': '据项目说明，需 4 GB 或以上',
          },
          {
            '项目': '聊天渠道',
            '项目说明': '配置时需 Telegram 机器人令牌；Discord 可之后添加',
          },
          {
            '项目': '模型',
            '项目说明': '云端提供商的 API 密钥或登录，或自定义端点',
          },
          {
            '项目': '网络',
            '项目说明': '云端模型以及 Telegram 或 Discord 需要联网',
          },
          {
            '项目': '电池',
            '项目说明': '可能需要关闭电池优化限制才能持续运行',
          },
        ],
        note: '以上要求来自 [README](https://github.com/sepivip/SeekerClaw) 和[项目说明](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md)，本站未做测试。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下内容来自 README 和源代码，本站未做测试。**',
        ],
        items: [
          '**手机工具。** 电量、位置、相机、联系人、应用、剪贴板和文字转语音。短信和电话以草稿形式出现，由你自己发送或拨打。',
          '**记忆与定时。** 支持关键词搜索的长期记忆和每日笔记，以及提醒和周期任务。',
          '**网络与工具。** 通过五家提供商搜索网页、读取页面、受限的 shell、README 称并非安全边界的 JavaScript 运行环境，以及通过 MCP 接入的远程工具。',
          '**技能。** 22 个内置技能、第三方合作伙伴技能，以及用 Markdown 编写的自定义技能。',
          '**Solana（可选）。** 在钱包中确认的兑换和转账，或由独立的临时（burner）钱包在设定限额内签名。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据去向',
        content: [
          '**提示内容和对话上下文从手机发送给所选模型提供商；聊天消息经由 Telegram 或 Discord。** [隐私政策](https://seekerclaw.xyz/privacy.html)称开发者不运行接收你数据的服务器。',
          '同一政策称 Firebase Analytics 默认开启，可在 Settings、Preferences & Permissions、Usage analytics 中关闭。据 README，API 密钥由 Android Keystore 加密。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自对文档和源代码的阅读，而非对网络流量的观察。提供商、Telegram 和 Discord 各有隐私条款；请自行核对，在处理他人个人数据前咨询法务。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**Android 爱好者**：想给能在手机上执行操作的代理发消息。',
          '**家用服务器用户**：已在运行 Ollama 或其他 OpenAI 兼容服务器，想要带工具的手机端界面。',
          '**Solana 用户**：能接受代理在限额内交易的风险。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**可靠性。** README 提醒三星和小米系统可能会终止后台服务。',
          '**本地服务器使用。** 我们未将应用连接到 Ollama 或其他服务器，也未测试家庭网络中的明文 http。',
          '**未解决的问题。** 查阅当天，[钱包重连循环](https://github.com/sepivip/SeekerClaw/issues/464)和 [Seeker 上相机超时](https://github.com/sepivip/SeekerClaw/issues/234)仍未解决。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '定位',
          '许可',
          '适用场景',
        ],
        rows: [
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '定位': '面向电脑和服务器的代理框架',
            '许可': 'MIT',
            '适用场景': '想在电脑上运行代理',
          },
          {
            '应用': '[PhoneClaw](/zh/power-local-llm/phoneclaw-review)',
            '定位': '使用本机模型的 iPhone 代理',
            '许可': 'Apache-2.0',
            '适用场景': '使用 iPhone',
          },
          {
            '应用': '[PicoClaw](/zh/power-local-llm/picoclaw-review)',
            '定位': '面向开发板和旧手机的 Go 小型代理',
            '许可': 'MIT',
            '适用场景': '想在多种系统上运行轻量代理',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '定位': '在手机本机运行模型的聊天应用',
            '许可': 'MIT',
            '适用场景': '想让模型在手机上运行',
          },
        ],
        note: '以上均未与 SeekerClaw 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'SeekerClaw 免费吗？',
            a: '应用免费，采用 MIT 许可。云端模型提供商可能按用量收费，添加密钥前请核对其条款。',
          },
          {
            q: '能配合 Ollama 使用吗？',
            a: 'README 和更新日志将 Ollama 列为 OpenAI 兼容的自定义端点。服务器由你运行，模型不在手机上运行。',
          },
          {
            q: '需要 Solana Seeker 吗？',
            a: '不需要。据 README，任何 arm64 的 Android 14 或更高手机均可；Seeker 另有自带的钱包硬件和 dApp Store。',
          },
          {
            q: '连接钱包安全吗？',
            a: '据 README，交易无法撤销，临时钱包会在限额内自动签名。只放入你能承受损失的资金。本评测不构成财务建议。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SeekerClaw 是一款开发活跃、MIT 许可的应用，适合想在 Android 手机上使用代理、并愿意自行管理密钥、机器人和限额的人。需注意：没有自有服务器时模型在远端；使用统计默认开启；钱包功能可以动用真实资金。项目自身称其处于测试阶段。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[SeekerClaw 官网](https://seekerclaw.xyz) — 产品介绍与配置，2026 年 12 月 25 日阅读。',
          '[隐私政策](https://seekerclaw.xyz/privacy.html) — 数据流向与统计，2026 年 12 月 25 日阅读。',
          '[GitHub 上的 SeekerClaw](https://github.com/sepivip/SeekerClaw) — README、更新日志、源代码、发布记录和问题，2026 年 12 月 25 日阅读。',
          '[Google Play 页面](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — 更新日期和开发者所在国家，2026 年 12 月 25 日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — SeekerClaw 起步时所依据的代理框架。',
          '[PicoClaw 评测](/zh/power-local-llm/picoclaw-review) — 同样提供 Android 版本的小型代理。',
          '[PhoneClaw 评测](/zh/power-local-llm/phoneclaw-review) — iPhone 上的本机代理。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 手机上的本地模型。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: الوكيل على هاتفك والنموذج في السحابة',
    seoTitle: 'SeekerClaw: الوكيل على هاتفك والنموذج في السحابة',
    intro: '[SeekerClaw](https://seekerclaw.xyz) تطبيق أندرويد مفتوح المصدر يضع على هاتفك وكيل ذكاء اصطناعي تراسله عبر Telegram أو Discord. تستند هذه المراجعة إلى موقعه وسياسة الخصوصية وشروط الاستخدام ومستودع GitHub وصفحته على Google Play، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'يشغّل SeekerClaw الوكيل على هاتف أندرويد، لكن الطلبات تذهب إلى مزوّد النموذج الذي تختاره. وللإبقاء على النموذج محليًا تحتاج إلى خادمك الخاص.',
    twitterDescription: 'مراجعة SeekerClaw: وكيل أندرويد بترخيص MIT، وأين يعمل النموذج فعلًا، وربطه بـ Ollama، والتحليلات الافتراضية ومخاطر المحفظة.',
    audience: 'مستخدمو أندرويد الذين يريدون وكيلًا يراسلونه ومعرفة مكان تشغيل النموذج وما يُرسل وما هي المخاطر قبل تثبيت SeekerClaw.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SeekerClaw',
    targetKeywords: [
      'seekerclaw',
      'مراجعة seekerclaw',
      'seekerclaw ollama',
      'seekerclaw apk',
      'وكيل ذكاء اصطناعي أندرويد telegram',
      'خصوصية seekerclaw',
      'وكيل أندرويد مفتوح المصدر',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**يشغّل SeekerClaw الوكيل وأدواته وذاكرته على هاتفك، لكن النموذج يجيب من مزوّد سحابي أو من خادم تديره بنفسك.** **فإن كنت تنتظر نموذجًا يعمل على الجهاز نفسه فهذا ليس التطبيق المطلوب.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل SeekerClaw نموذجًا محليًا على هاتفك؟',
        answer: 'لا. يعمل الوكيل على الهاتف ويعمل النموذج لدى المزوّد المختار. وللإبقاء عليه محليًا اربط نقطة وصول متوافقة مع OpenAI على خادمك، مثل Ollama.',
        bullets: [
          'تطبيق مجاني بترخيص MIT، وقد يحاسبك المزوّد.',
          'يتطلب أندرويد 14 أو أحدث على معمارية arm64.',
          'يُدار من Telegram أو Discord.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SeekerClaw؟',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'أين تذهب بياناتك',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الحكم',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw تطبيق أندرويد مجاني مفتوح المصدر يشغّل وكيل ذكاء اصطناعي على هاتفك ويتلقى الأوامر من Telegram أو Discord.',
          },
          {
            type: 'plain-terms',
            text: 'ينجز هاتفك المهام مثل التذكيرات والبحث والملفات، بينما تتولى التفكير خدمة ذكاء اصطناعي منفصلة أو حاسوبك الخاص.',
          },
        ],
        items: [
          'الإصدار الحالي: 2.4.0 بتاريخ 30 نوفمبر 2026، وفي المستودع تعديل بتاريخ 25 ديسمبر 2026، لذا لا ينطبق تحذير المشاريع المتوقفة.',
          'النماذج: Claude وOpenAI وxAI Grok وOpenRouter أو أي نقطة وصول متوافقة مع OpenAI.',
          'الخصوصية: وفق سياسته يرسل التطبيق تحليلات استخدام مجهولة افتراضيًا، ويمكنك إيقافها.',
          'المطوّر: Beka Zakaidze، ويظهر في Google Play على أنه في جورجيا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى التوثيق والشيفرة المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تشغّله، لذا لا تقيّم الموثوقية ولا استهلاك البطارية ولا جودة الإجابات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SeekerClaw',
        content: '**أمران ينبغي معرفتهما أولًا: النموذج ليس على الهاتف، وخادمك الخاص لا يُضبط إلا بعد التشغيل الأول.**',
        items: [
          'الهاتف يشغّل الوكيل لا النموذج: وفق README يجيب النموذج من خوادم مزوّدك أو من خادمك الخاص ([قيود README](https://github.com/sepivip/SeekerClaw#limits)).',
          'ترتيب الإعداد: تبدأ خطوات README باختيار Claude أو OpenAI أو xAI Grok أو OpenRouter، وتُضاف نقاط الوصول المخصصة لاحقًا من الإعدادات ([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          'ملاحظة حول نقطة الوصول المخصصة: يتطلب النموذج مفتاح API غير فارغ حتى لو تجاهله الخادم، ويحذّر من أن http:// يرسل المفتاح دون تشفير ([الشيفرة](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          'البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [PicoClaw](/ar/power-local-llm/picoclaw-review)، أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) لنموذج يعمل على الهاتف نفسه.',
          'ما تضيفه هذه الصفحة: موقع النموذج وإعداد الخادم والتحليلات ومخاطر المحفظة في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج SeekerClaw ولم تختبره.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'ما هو SeekerClaw؟',
        content: [
          '**SeekerClaw إطار تشغيل وكيل لأندرويد: الشيفرة المحيطة بنموذج لغوي التي تستدعي الأدوات وتحفظ الذاكرة وتتبع القواعد.** يعمل خدمةً في الخلفية، وتراسله من [Telegram أو Discord](https://github.com/sepivip/SeekerClaw).',
          'يقول القائمون عليه إنه بُني على هاتف Solana Seeker ويعمل أيضًا على هواتف أندرويد 14 الأخرى. وقد بدأ الإطار نقلًا لبوابة OpenClaw، ووفق README أصبح يتبعها بشكل فضفاض.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يمكن تثبيت SeekerClaw من Google Play أو بملف APK من GitHub Releases دون حاجة إلى حاسوب.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Google Play',
            'طريقة الحصول عليه': '[صفحة المتجر](https://play.google.com/store/apps/details?id=com.seekerclaw.app)، وتُظهر تحديثًا في 1 ديسمبر 2026',
          },
          {
            'الخيار': 'APK',
            'طريقة الحصول عليه': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            'الخيار': 'Solana Seeker',
            'طريقة الحصول عليه': 'متوفر أيضًا في Solana dApp Store وفق README',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'التطبيق مجاني، ويحاسب المزوّد على استخدام النموذج وفق شروطه',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: 'الإصدار المراجَع: 2.4.0 الصادر في 30 نوفمبر 2026 وفق GitHub. ويصف README التطبيق بأنه تجريبي.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تحتاج إلى هاتف arm64 بنظام أندرويد 14 ورمز بوت من Telegram أو Discord وإمكانية الوصول إلى نموذج.**',
        ],
        columns: [
          'البند',
          'ما يقوله المشروع',
        ],
        rows: [
          {
            'البند': 'الهاتف',
            'ما يقوله المشروع': 'أندرويد 14 أو أحدث، arm64',
          },
          {
            'البند': 'الذاكرة',
            'ما يقوله المشروع': '4 GB أو أكثر وفق ملاحظات المشروع',
          },
          {
            'البند': 'قناة المحادثة',
            'ما يقوله المشروع': 'رمز بوت Telegram عند الإعداد، ويمكن إضافة Discord لاحقًا',
          },
          {
            'البند': 'النموذج',
            'ما يقوله المشروع': 'مفتاح API أو تسجيل دخول لدى مزوّد سحابي، أو نقطة وصول مخصصة',
          },
          {
            'البند': 'الشبكة',
            'ما يقوله المشروع': 'مطلوبة للنماذج السحابية ولـ Telegram أو Discord',
          },
          {
            'البند': 'البطارية',
            'ما يقوله المشروع': 'قد يلزم استثناؤه من تحسين البطارية ليبقى يعمل',
          },
        ],
        note: 'المتطلبات من [README](https://github.com/sepivip/SeekerClaw) و[ملاحظات المشروع](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md)، ولم تُختبر هنا.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه المعلومات من README والشيفرة المصدرية، ولم تُختبر هنا.**',
        ],
        items: [
          '**أدوات الهاتف.** البطارية والموقع والكاميرا وجهات الاتصال والتطبيقات والحافظة وتحويل النص إلى كلام. تظهر الرسائل والمكالمات مسودات ترسلها أو تتصل بها بنفسك.',
          '**الذاكرة والجدولة.** ذاكرة طويلة الأمد وملاحظات يومية بالبحث بالكلمات المفتاحية، مع تذكيرات ومهام متكررة.',
          '**الويب والأدوات.** بحث في الويب عبر خمسة مزوّدين وقراءة الصفحات وصدفة محدودة ومشغّل JavaScript يقول README إنه ليس حدًا أمنيًا وأدوات بعيدة عبر MCP.',
          '**المهارات.** 22 مهارة مدمجة ومهارات شركاء من أطراف خارجية ومهاراتك المكتوبة بـ Markdown.',
          '**Solana اختياريًا.** مبادلات وتحويلات توافق عليها في محفظتك، أو توقّعها محفظة «burner» منفصلة ضمن حدود تضعها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'أين تذهب بياناتك',
        content: [
          '**تذهب الطلبات وسياق المحادثة من هاتفك إلى مزوّد النموذج المختار، وتمر الرسائل عبر Telegram أو Discord.** وتقول [سياسة الخصوصية](https://seekerclaw.xyz/privacy.html) إن المطوّرين لا يشغّلون خادمًا يستقبل بياناتك.',
          'وتذكر السياسة نفسها أن Firebase Analytics مفعّل افتراضيًا ويمكن إيقافه من Settings ثم Preferences & Permissions ثم Usage analytics. ووفق README تُشفَّر مفاتيح API بواسطة Android Keystore.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه النقاط ناتجة عن قراءة الوثائق والشيفرة لا عن مراقبة حركة الشبكة. وللمزوّد وTelegram وDiscord شروط خصوصية خاصة بهم؛ راجعها واستشر الشؤون القانونية قبل استخدام التطبيق مع بيانات شخصية تخص آخرين.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**هواة أندرويد** الذين يريدون مراسلة وكيل قادر على التصرف في هواتفهم.',
          '**أصحاب الخوادم المنزلية** الذين يشغّلون Ollama أو خادمًا متوافقًا مع OpenAI ويريدون واجهة هاتف بأدوات.',
          '**مستخدمو Solana** الذين يقبلون مخاطر وكيل يتداول ضمن حدود.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الموثوقية.** يحذّر README من أن أنظمة Samsung وXiaomi قد توقف خدمات الخلفية.',
          '**الاستخدام مع خادم محلي.** لم نربط التطبيق بـ Ollama ولا بأي خادم آخر، ولا عبر http غير مشفر في شبكة منزلية.',
          '**أخطاء مفتوحة.** كانت [حلقة إعادة ربط المحفظة](https://github.com/sepivip/SeekerClaw/issues/464) و[انتهاء مهلة الكاميرا على Seeker](https://github.com/sepivip/SeekerClaw/issues/234) مفتوحتين يوم القراءة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'ما هو',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'ما هو': 'إطار وكلاء للحواسيب والخوادم',
            'الترخيص': 'MIT',
            'اختره إذا': 'أردت الوكيل على حاسوب',
          },
          {
            'التطبيق': '[PhoneClaw](/ar/power-local-llm/phoneclaw-review)',
            'ما هو': 'وكيل لآيفون بنماذج على الجهاز',
            'الترخيص': 'Apache-2.0',
            'اختره إذا': 'كنت تستخدم آيفون',
          },
          {
            'التطبيق': '[PicoClaw](/ar/power-local-llm/picoclaw-review)',
            'ما هو': 'وكيل صغير بلغة Go للوحات والهواتف القديمة',
            'الترخيص': 'MIT',
            'اختره إذا': 'أردت وكيلًا خفيفًا على أنظمة كثيرة',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'ما هو': 'تطبيق دردشة يشغّل النماذج على الهاتف',
            'الترخيص': 'MIT',
            'اختره إذا': 'أردت النموذج على الجهاز',
          },
        ],
        note: 'لم يُختبر أي منها مقابل SeekerClaw.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل SeekerClaw مجاني؟',
            a: 'التطبيق مجاني وبترخيص MIT. وقد يحاسبك مزوّد النموذج السحابي على الاستخدام، فراجع شروطه قبل إضافة مفتاح.',
          },
          {
            q: 'هل يعمل مع Ollama؟',
            a: 'يذكر README وسجل التغييرات Ollama نقطةَ وصول مخصصة متوافقة مع OpenAI. تدير الخادم بنفسك، ولا يعمل النموذج على الهاتف.',
          },
          {
            q: 'هل أحتاج إلى Solana Seeker؟',
            a: 'لا. وفق README يكفي أي هاتف arm64 بنظام أندرويد 14 أو أحدث؛ ويضيف Seeker عتاد محفظة خاصًا به ومتجر dApp.',
          },
          {
            q: 'هل ربط المحفظة آمن؟',
            a: 'وفق README لا يمكن التراجع عن المعاملات، وتوقّع محفظة «burner» من تلقاء نفسها ضمن حدودك. ضع فيها فقط ما تتحمل خسارته. ولا تُعد هذه المراجعة نصيحة مالية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'SeekerClaw خيار بترخيص MIT قيد تطوير نشط لمن يريد وكيلًا على هاتف أندرويد ويقبل إدارة المفاتيح والبوتات والحدود. التحفظات: النموذج بعيد ما لم يكن لديك خادمك، وتحليلات الاستخدام مفعّلة من البداية، وميزات المحفظة يمكنها تحريك مال حقيقي. ويصفه المشروع نفسه بأنه تجريبي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع SeekerClaw](https://seekerclaw.xyz) — وصف المنتج والإعداد، قُرئ في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://seekerclaw.xyz/privacy.html) — تدفق البيانات والتحليلات، قُرئت في 25 ديسمبر 2026.',
          '[SeekerClaw على GitHub](https://github.com/sepivip/SeekerClaw) — README وسجل التغييرات والشيفرة والإصدارات والمشكلات، قُرئت في 25 ديسمبر 2026.',
          '[صفحة Google Play](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — تاريخ التحديث وبلد المطوّر، قُرئا في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار الوكلاء الذي انطلق منه SeekerClaw.',
          '[مراجعة PicoClaw](/ar/power-local-llm/picoclaw-review) — وكيل صغير له أيضًا نسخة لأندرويد.',
          '[مراجعة PhoneClaw](/ar/power-local-llm/phoneclaw-review) — وكيل على الجهاز لآيفون.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — نماذج محلية على الهاتف.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'SeekerClaw: 에이전트는 휴대폰에, 모델은 클라우드에',
    seoTitle: 'SeekerClaw: 에이전트는 휴대폰에, 모델은 클라우드에',
    intro: '[SeekerClaw](https://seekerclaw.xyz)는 Telegram이나 Discord로 대화하는 AI 에이전트를 휴대폰에 올려 주는 오픈소스 안드로이드 앱입니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 개인정보 처리방침, 이용약관, GitHub 저장소, Google Play 등록 정보를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SeekerClaw는 안드로이드 폰에서 에이전트를 실행하지만 요청은 선택한 모델 제공업체로 보냅니다. 모델을 로컬에 두려면 자체 서버가 필요합니다.',
    twitterDescription: 'SeekerClaw 리뷰: MIT 라이선스 안드로이드 에이전트, 모델이 실제로 도는 곳, Ollama 연결 방법, 기본 분석과 지갑 위험.',
    audience: '메시지로 지시하는 AI 에이전트를 원하며, 설치 전에 모델 실행 위치, 외부 전송 정보, 위험을 알고 싶은 안드로이드 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SeekerClaw 리뷰',
    targetKeywords: [
      'seekerclaw',
      'seekerclaw 리뷰',
      'seekerclaw ollama',
      'seekerclaw apk',
      '안드로이드 ai 에이전트 telegram',
      'seekerclaw 개인정보',
      '오픈소스 안드로이드 ai 에이전트',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android 14 phone',
    ],
    leadAnswerBlock: '**SeekerClaw는 에이전트, 도구, 기억을 휴대폰에서 실행하지만, 모델은 클라우드 제공업체나 직접 운영하는 서버에서 답합니다.** **기기 안에서 모델이 돌아가기를 기대한다면 이 앱은 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SeekerClaw는 휴대폰에서 로컬 모델을 실행합니까?',
        answer: '아닙니다. 에이전트는 휴대폰에서, 모델은 선택한 제공업체에서 실행됩니다. 로컬로 유지하려면 자체 서버의 OpenAI 호환 엔드포인트(예: Ollama)를 연결하십시오.',
        bullets: [
          'MIT 라이선스의 무료 앱이며 제공업체 요금이 있을 수 있습니다.',
          'arm64 기반 안드로이드 14 이상이 필요합니다.',
          'Telegram 또는 Discord에서 조작합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'SeekerClaw란',
        anchor: 'what-is-seekerclaw',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터가 가는 곳',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 도구와 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SeekerClaw는 휴대폰에서 AI 에이전트를 실행하고 Telegram이나 Discord로 지시를 받는 무료 오픈소스 안드로이드 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '알림, 검색, 파일 작업 같은 심부름은 휴대폰이 하고, 생각하는 부분은 별도의 AI 서비스나 자신의 컴퓨터가 맡습니다.',
          },
        ],
        items: [
          '현재 버전: 2.4.0(2026년 11월 30일). 저장소에 2026년 12월 25일 커밋이 있어 개발 중단 경고 대상이 아닙니다.',
          '모델: Claude, OpenAI, xAI Grok, OpenRouter 또는 OpenAI 호환 엔드포인트.',
          '개인정보: 처리방침에 따르면 익명 사용 분석이 기본으로 전송되며 끌 수 있습니다.',
          '개발자: Google Play에는 조지아 소재의 Beka Zakaidze로 표시됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 문서와 소스 코드를 바탕으로 합니다. PromptQuorum은 SeekerClaw를 설치하거나 실행하지 않았으므로 안정성, 배터리 사용, 답변 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SeekerClaw를 설치하기 전에',
        content: '**먼저 알아둘 두 가지가 있습니다. 모델은 휴대폰에 없으며, 자체 서버는 첫 실행 이후에야 설정합니다.**',
        items: [
          '휴대폰에서 도는 것은 에이전트이지 모델이 아닙니다. README에 따르면 모델은 제공업체의 서버나 자신의 서버에서 답합니다([README의 제한](https://github.com/sepivip/SeekerClaw#limits)).',
          '설정 순서: README의 절차는 Claude, OpenAI, xAI Grok, OpenRouter 선택으로 시작하며, 사용자 지정 엔드포인트는 이후 설정에서 추가합니다([README](https://github.com/sepivip/SeekerClaw#get-started)).',
          '사용자 지정 엔드포인트의 특이점: 서버가 무시하더라도 API 키 칸을 비울 수 없으며, http://는 키를 암호화 없이 보낸다고 경고합니다([소스 코드](https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt)).',
          '대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [PicoClaw](/ko/power-local-llm/picoclaw-review), 휴대폰 안에서 모델을 돌리려면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review).',
          '이 페이지가 더하는 것: 모델 위치, 서버 설정, 분석, 지갑 위험을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 SeekerClaw를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-seekerclaw',
        title: 'SeekerClaw란',
        content: [
          '**SeekerClaw는 안드로이드용 에이전트 하네스로, 언어 모델 주위에서 도구를 호출하고 기억을 유지하며 규칙을 따르는 코드입니다.** 백그라운드 서비스로 실행되며 [Telegram 또는 Discord](https://github.com/sepivip/SeekerClaw)에서 메시지를 보냅니다.',
          '관리자는 Solana Seeker 휴대폰에서 만들었고 다른 안드로이드 14 휴대폰에서도 작동한다고 밝힙니다. 하네스는 OpenClaw 게이트웨이의 이식으로 시작했으며, README에 따르면 지금은 느슨하게만 따릅니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**SeekerClaw는 Google Play 또는 GitHub Releases의 APK로 설치하며 컴퓨터가 필요 없습니다.**',
        ],
        columns: [
          '항목',
          '방법',
        ],
        rows: [
          {
            '항목': 'Google Play',
            '방법': '[스토어 등록 정보](https://play.google.com/store/apps/details?id=com.seekerclaw.app), 2026년 12월 1일 업데이트 표시',
          },
          {
            '항목': 'APK',
            '방법': '[GitHub Releases](https://github.com/sepivip/SeekerClaw/releases/latest)',
          },
          {
            '항목': 'Solana Seeker',
            '방법': 'README에 따르면 Solana dApp Store에도 있습니다',
          },
          {
            '항목': '웹사이트',
            '방법': '[seekerclaw.xyz](https://seekerclaw.xyz)',
          },
          {
            '항목': '소스 코드',
            '방법': '[sepivip/SeekerClaw](https://github.com/sepivip/SeekerClaw) (MIT)',
          },
          {
            '항목': '가격',
            '방법': '앱은 무료이며 모델 사용료는 제공업체 조건에 따라 청구됩니다',
          },
          {
            '항목': '개인정보 처리방침',
            '방법': '[seekerclaw.xyz/privacy.html](https://seekerclaw.xyz/privacy.html)',
          },
        ],
        note: '검토한 버전: GitHub 기준 2026년 11월 30일에 나온 2.4.0입니다. README는 베타라고 밝힙니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**안드로이드 14의 arm64 휴대폰, Telegram 또는 Discord 봇 토큰, 모델 접근 권한이 필요합니다.**',
        ],
        columns: [
          '항목',
          '프로젝트 설명',
        ],
        rows: [
          {
            '항목': '휴대폰',
            '프로젝트 설명': '안드로이드 14 이상, arm64',
          },
          {
            '항목': '메모리',
            '프로젝트 설명': '프로젝트 노트 기준 4 GB 이상',
          },
          {
            '항목': '채팅 채널',
            '프로젝트 설명': '설정 시 Telegram 봇 토큰, Discord는 나중에 추가 가능',
          },
          {
            '항목': '모델',
            '프로젝트 설명': '클라우드 제공업체의 API 키나 로그인, 또는 사용자 지정 엔드포인트',
          },
          {
            '항목': '네트워크',
            '프로젝트 설명': '클라우드 모델과 Telegram, Discord에 필요',
          },
          {
            '항목': '배터리',
            '프로젝트 설명': '계속 실행하려면 배터리 최적화 예외가 필요할 수 있음',
          },
        ],
        note: '요구 사항은 [README](https://github.com/sepivip/SeekerClaw)와 [프로젝트 노트](https://github.com/sepivip/SeekerClaw/blob/main/PROJECT.md)에 근거하며 여기서 시험하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**아래 내용은 README와 소스 코드에 근거하며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**휴대폰 도구.** 배터리, 위치, 카메라, 연락처, 앱, 클립보드, 음성 읽기. 문자와 통화는 초안으로 뜨며 직접 보내거나 겁니다.',
          '**기억과 예약.** 키워드로 검색하는 장기 기억과 일일 노트, 알림과 반복 작업.',
          '**웹과 도구.** 다섯 개 제공업체를 통한 웹 검색, 페이지 읽기, 제한된 셸, README가 보안 경계가 아니라고 밝힌 JavaScript 실행기, MCP를 통한 원격 도구.',
          '**스킬.** 내장 스킬 22개, 제3자 파트너 스킬, Markdown으로 쓰는 자체 스킬.',
          '**Solana(선택).** 지갑에서 승인하는 교환과 송금, 또는 별도의 버너 지갑이 정한 한도 안에서 서명.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터가 가는 곳',
        content: [
          '**요청과 대화 맥락은 휴대폰에서 선택한 모델 제공업체로 가며, 메시지는 Telegram이나 Discord를 거칩니다.** [개인정보 처리방침](https://seekerclaw.xyz/privacy.html)은 개발자가 데이터를 받는 서버를 운영하지 않는다고 밝힙니다.',
          '같은 방침은 Firebase Analytics가 기본으로 켜져 있으며 Settings, Preferences & Permissions, Usage analytics에서 끌 수 있다고 합니다. README에 따르면 API 키는 Android Keystore로 암호화됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 내용은 문서와 소스 코드를 읽은 결과이며 네트워크 트래픽을 관찰한 것이 아닙니다. 제공업체, Telegram, Discord에는 각자의 개인정보 조건이 있으니 확인하고, 타인의 개인정보를 다루기 전에 법무 담당자에게 문의하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**휴대폰에서 실제로 동작하는 에이전트**에게 메시지를 보내고 싶은 안드로이드 애호가.',
          '**Ollama 등 OpenAI 호환 서버를 이미 운영**하며 도구가 있는 휴대폰 화면을 원하는 홈 서버 사용자.',
          '**한도 안에서 거래하는 에이전트의 위험**을 받아들이는 Solana 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**안정성.** README는 Samsung과 Xiaomi 시스템이 백그라운드 서비스를 종료할 수 있다고 경고합니다.',
          '**로컬 서버 사용.** 앱을 Ollama나 다른 서버에 연결하지 않았으며 가정망의 평문 http도 시험하지 않았습니다.',
          '**열린 버그.** 확인한 날 [지갑 재연결 반복](https://github.com/sepivip/SeekerClaw/issues/464)과 [Seeker의 카메라 시간 초과](https://github.com/sepivip/SeekerClaw/issues/234)가 열려 있었습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '설명',
          '라이선스',
          '선택 기준',
        ],
        rows: [
          {
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '설명': '컴퓨터와 서버용 에이전트 프레임워크',
            '라이선스': 'MIT',
            '선택 기준': '컴퓨터에서 에이전트를 쓰고 싶을 때',
          },
          {
            '앱': '[PhoneClaw](/ko/power-local-llm/phoneclaw-review)',
            '설명': '기기 내 모델을 쓰는 아이폰 에이전트',
            '라이선스': 'Apache-2.0',
            '선택 기준': '아이폰을 쓸 때',
          },
          {
            '앱': '[PicoClaw](/ko/power-local-llm/picoclaw-review)',
            '설명': '보드와 오래된 휴대폰용 Go 소형 에이전트',
            '라이선스': 'MIT',
            '선택 기준': '여러 시스템에서 가벼운 에이전트를 원할 때',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '설명': '휴대폰에서 모델을 실행하는 채팅 앱',
            '라이선스': 'MIT',
            '선택 기준': '모델을 기기에 두고 싶을 때',
          },
        ],
        note: '이들은 SeekerClaw와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'SeekerClaw는 무료입니까?',
            a: '앱은 무료이며 MIT 라이선스입니다. 클라우드 모델 제공업체는 사용료를 청구할 수 있으니 키를 넣기 전에 조건을 확인하십시오.',
          },
          {
            q: 'Ollama와 함께 쓸 수 있습니까?',
            a: 'README와 변경 기록은 OpenAI 호환 사용자 지정 엔드포인트로 Ollama를 언급합니다. 서버는 직접 운영하며 모델은 휴대폰에서 돌지 않습니다.',
          },
          {
            q: 'Solana Seeker가 필요합니까?',
            a: '아닙니다. README에 따르면 arm64 안드로이드 14 이상 휴대폰이면 됩니다. Seeker에는 자체 지갑 하드웨어와 dApp Store가 있습니다.',
          },
          {
            q: '지갑을 연결해도 안전합니까?',
            a: 'README에 따르면 거래는 되돌릴 수 없고 버너 지갑은 한도 안에서 스스로 서명합니다. 잃어도 되는 금액만 넣으십시오. 이 리뷰는 금융 자문이 아닙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'SeekerClaw는 안드로이드 휴대폰에서 에이전트를 쓰고 키, 봇, 한도를 직접 관리할 수 있는 사람을 위한, 활발히 개발 중인 MIT 라이선스 선택지입니다. 주의할 점은 자체 서버가 없으면 모델이 외부에 있고, 사용 분석이 처음부터 켜져 있으며, 지갑 기능이 실제 돈을 움직일 수 있다는 것입니다. 프로젝트도 스스로 베타라고 밝힙니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SeekerClaw 웹사이트](https://seekerclaw.xyz) — 제품 설명과 설정, 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://seekerclaw.xyz/privacy.html) — 데이터 흐름과 분석, 2026년 12월 25일 확인.',
          '[GitHub의 SeekerClaw](https://github.com/sepivip/SeekerClaw) — README, 변경 기록, 소스, 릴리스, 이슈, 2026년 12월 25일 확인.',
          '[Google Play 등록 정보](https://play.google.com/store/apps/details?id=com.seekerclaw.app) — 업데이트 날짜와 개발자 국가, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — SeekerClaw의 출발점이 된 에이전트 프레임워크.',
          '[PicoClaw 리뷰](/ko/power-local-llm/picoclaw-review) — 안드로이드 버전도 있는 소형 에이전트.',
          '[PhoneClaw 리뷰](/ko/power-local-llm/phoneclaw-review) — 아이폰용 기기 내 에이전트.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 휴대폰의 로컬 모델.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
