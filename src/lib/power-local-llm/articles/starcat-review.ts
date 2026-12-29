// Starcat Review: GitHub Stars manager and knowledge base for macOS
// Slug: starcat-review
// Companion to: karakeep-review, smart-connections-review, vow-ask-your-files-review
// Sources (all read 2026-12-25, no hands-on testing): starcat.ink (+ privacy.html, eula.html, appcast.xml), starcat.mintlify.app docs,
// github.com/starcat-app/Starcat (README, LICENSE, LocalAIModelCatalog.swift), Mac App Store listing (US, DE, FR, ES, BR, JP, KR),
// docs.github.com OAuth scopes. Facts: docs/name-search-facts/starcat.md. No founder badge.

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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://starcat.ink',
    nugget: {"angle": "GitHub Stars manager and knowledge base with built-in local AI", "fact": "Starcat is a GitHub Stars manager and knowledge base for Apple Silicon Macs on macOS 15 or later, and its docs say the built-in local AI is free to use.", "sourceUrl": "https://starcat.mintlify.app/getting-started/installation", "readDate": "2026-12-25"},
    title: 'Starcat Review: GitHub Stars Manager for Mac',
    seoTitle: 'Starcat Review: GitHub Stars Manager for Mac',
    intro: '[Starcat](https://starcat.ink) is a macOS app that turns your GitHub Stars into a searchable knowledge base with notes, tags and AI question answering. It comes in two builds, one from the Mac App Store and one from the website, and they do not share your library or your licence. This review rests on the official site, documentation, repository and store listings, read on 25 December 2026; PromptQuorum has not installed or tested Starcat.',
    metaDescription: 'Starcat is a GitHub Stars manager and knowledge base for Apple Silicon Macs, and its docs say the built-in local AI is free to use.',
    twitterDescription: 'Starcat is a GitHub Stars manager and knowledge base for Apple Silicon Macs, and its docs say the built-in local AI is free to use.',
    audience: 'Developers with a large list of GitHub Stars who want to know which Starcat build to install, what is free and what leaves the Mac.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat review',
    targetKeywords: [
      'Starcat review',
      'Starcat GitHub stars manager',
      'Starcat Mac App Store',
      'Starcat Pro price',
      'Starcat local AI',
      'GitHub stars knowledge base',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat is a GitHub Stars manager and knowledge base for Apple Silicon Macs on macOS 15 or later.** **Pick one build before you start: the Mac App Store and website versions keep separate libraries and licences.**',
    quickAnswerTop: {
      en: {
        question: 'Should you install Starcat from the Mac App Store or from the website?',
        answer: 'Choose the store if you want to pay through your Apple ID, and the website build if you want beta releases or local command-line runtimes, which the store sandbox cannot launch.',
        bullets: [
          'The US store lists lower monthly and yearly Pro prices than starcat.ink.',
          'AI that runs on the built-in model needs no Pro, per the documentation.',
          'Switching builds later starts a new local library.',
          'The app source code is published under the MIT licence.',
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
        label: 'What Is Starcat?',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Before You Install Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements and Price',
        anchor: 'requirements',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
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
            text: 'Starcat syncs your GitHub Stars to a Mac and lets you tag, annotate, search and question them.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a private library for the projects you starred, with an assistant that answers from what you saved.',
          },
        ],
        items: [
          'Maintenance: latest repository change 15 December 2026, latest development build 10 December 2026, so no stale-project warning applies.',
          'Stable builds: version 1.9.1 from the website (23 October 2026) and 1.9.0 in the Mac App Store (12 October 2026).',
          'Free tier: star sync, search and notes, with up to 20 tags, 4 smart collections and 5 release subscriptions.',
          'Cloud AI providers need Pro and your own API key.',
          'Not offered: Intel Macs, Windows, Linux, iPhone and iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on starcat.ink, the Starcat documentation, the GitHub repository, the privacy policy and Apple store listings. PromptQuorum has not run Starcat, so answer quality, speed and sync behaviour are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'What Is Starcat?',
        content: [
          '**Starcat is a native macOS app for people whose GitHub Stars have outgrown a bookmark list.** It syncs stars into a local SQLite database, shows README files, adds tags, private notes and reading status, follows releases and answers questions about the repositories you add to its knowledge base.',
          'The code is in [starcat-app/Starcat](https://github.com/starcat-app/Starcat); the service that issues website licences stays private. The repository says building from source and running your own services needs no Starcat licence.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Starcat',
        content: '**The two builds are separate installs, so the first choice is hard to undo.**',
        items: [
          'Separate data: per the [installation guide](https://starcat.mintlify.app/getting-started/installation), App Store and website builds use different data directories and purchases do not carry over.',
          'Prices differ: check both. The [documentation](https://starcat.mintlify.app/subscribe/plan-comparison) lists website prices and says the purchase page wins if figures disagree.',
          'GitHub permission: the [privacy policy](https://starcat.ink/privacy.html) names the read:user and public_repo scopes. GitHub [describes public_repo](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) as including read and write access to public repositories.',
          'Store wording: the App Store description lists AI summaries and chat as Pro features, while the [documentation](https://starcat.mintlify.app/subscribe/plan-comparison) says tasks on the built-in model need no Pro. Check the in-app screen before buying.',
          'Alternatives: [Karakeep](/power-local-llm/karakeep-review) for general bookmarks, [Smart Connections](/power-local-llm/smart-connections-review) for Obsidian notes, [Vow Ask Your Files](/power-local-llm/vow-ask-your-files-review) for folders on Windows.',
        ],
        note: 'All points read on 25 December 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Get Starcat from [starcat.ink](https://starcat.ink) or from the [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), where it is listed as Starcat for GitHub.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website build',
            'How to get it': '[DMG from starcat.ink](https://starcat.ink); updates itself',
          },
          {
            Option: 'Homebrew',
            'How to get it': 'brew install --cask starcat (after adding the tap)',
          },
          {
            Option: 'Mac App Store',
            'How to get it': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), free with in-app purchases',
          },
          {
            Option: 'Website',
            'How to get it': '[starcat.ink](https://starcat.ink)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Homebrew needs two extra commands first: brew tap starcat-app/starcat and brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements and Price',
        content: [
          '**You need an Apple Silicon Mac on macOS 15 or later, a GitHub account and, for local AI, a model download.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon only, macOS 15 or later',
          },
          {
            Item: 'Local chat model',
            'What the sources say': 'Qwen3.5 4B 4-bit, about 3.1 GB download; the [model catalogue](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) sets a 5.5 GB memory figure',
          },
          {
            Item: 'Website Pro price',
            'What the sources say': '$3.99 a month, $29.99 a year or $39.99 once, up to two Macs',
          },
          {
            Item: 'US App Store Pro price',
            'What the sources say': '$2.99 a month, $19.99 a year or $39.99 once',
          },
          {
            Item: 'Network',
            'What the sources say': 'Needed for star sync, discovery pages and purchases',
          },
        ],
        note: 'Prices read on 25 December 2026. Embedding and reranker models are separate downloads from Hugging Face or ModelScope, per the [AI guide](https://starcat.mintlify.app/ai-features/configuration).',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The list below comes from the project documentation; none of it has been tested.**',
        ],
        items: [
          'Search across names, descriptions, topics and notes, plus meaning-based search once an embedding model is set up.',
          'Knowledge-base chat whose answers cite the repository passages used.',
          'AI tag suggestions that are written only after you confirm them.',
          'A release timeline, GitHub notifications and repository health views.',
          'A command-line tool and an MCP server (Pro) that let coding agents such as Codex or Claude Code search your stars.',
          'External providers including Ollama and LM Studio. The pages read do not state clearly whether a local server of that kind also needs Pro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**By default your tags, notes and knowledge base stay in local SQLite, and tokens and API keys stay in the macOS Keychain.** GitHub receives sync requests. A cloud model you configure receives your question and the context it needs, which the [privacy policy](https://starcat.ink/privacy.html) says can include private notes.',
          'The policy also lists optional telemetry that is off until you opt in, iCloud sync (website beta) that is off by default, support services such as recommendations, and IP logging of up to 30 days when the app talks to the developer\'s AI proxy. The [EULA](https://starcat.ink/eula.html) is governed by the law of the People\'s Republic of China, except where mandatory consumer law says otherwise.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the developer\'s statements. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Apple Silicon owners with hundreds of stars** who want to find saved projects again.',
          '**Users who prefer on-device AI** and can spare a few gigabytes for models.',
          '**Teams on Intel Macs, Windows or Linux** should look elsewhere.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Answer quality.** No benchmark of the built-in model is published and we ran none.',
          '**Memory in practice.** The 5.5 GB figure is a catalogue setting, not a tested minimum for the whole app.',
          '**Legal publisher.** The store seller is 俐文 龚 and the repository licence names dong4j; no company or imprint page was found.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Karakeep](/power-local-llm/karakeep-review)',
            Platforms: 'Web, iOS, Android',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Self-hosted bookmarks and notes of any kind',
          },
          {
            App: '[Smart Connections](/power-local-llm/smart-connections-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / source-available',
            'Key difference': 'Meaning-based search inside an Obsidian vault',
          },
          {
            App: '[Vow Ask Your Files](/power-local-llm/vow-ask-your-files-review)',
            Platforms: 'Windows',
            'Price / license': 'Freemium / closed',
            'Key difference': 'Quotes passages from a folder of documents',
          },
        ],
        note: 'None of these replaces GitHub star sync one for one. Check each app\'s own page before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Starcat run on iPhone, iPad or an Intel Mac?',
            a: 'No. The site says it is a macOS app with no iPhone or iPad version, and the guide lists no Intel build.',
          },
          {
            q: 'Can it read my private repositories?',
            a: 'The privacy policy says sign-in cannot access private repositories. The README says an optional My Projects view reaches private repositories through a separate GitHub App.',
          },
          {
            q: 'Can I move tags and notes between the two builds?',
            a: 'The guide says the website build can copy the App Store library on its first start, and warns against copying the database file by hand. Back up first.',
          },
          {
            q: 'Do my stars sync between two Macs?',
            a: 'GitHub stars sync on each Mac. Syncing notes and tags through iCloud is a website-build beta that needs Pro on both.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Starcat is a focused tool for one job, keeping GitHub Stars usable, and its free tier already covers search, notes and on-device AI according to the documentation. The weak spots are practical: Apple Silicon only, two builds that do not share data, store text that reads differently from the documentation on AI, and a broad GitHub scope. Choose a build first, then try the free tier before paying.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Starcat website](https://starcat.ink): features, pricing, platforms, read 25 December 2026.',
          '[Installation guide](https://starcat.mintlify.app/getting-started/installation) and [plan comparison](https://starcat.mintlify.app/subscribe/plan-comparison), read 25 December 2026.',
          '[GitHub repository](https://github.com/starcat-app/Starcat): README, licence, model catalogue, read 25 December 2026.',
          '[Privacy policy](https://starcat.ink/privacy.html) and [EULA](https://starcat.ink/eula.html), read 25 December 2026.',
          '[Mac App Store listing](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (United States) and the [update feed](https://starcat.ink/appcast.xml), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Karakeep Review](/power-local-llm/karakeep-review): self-hosted bookmarking with AI tagging.',
          '[Smart Connections Review](/power-local-llm/smart-connections-review): semantic search for Obsidian.',
          '[Vow Ask Your Files Review](/power-local-llm/vow-ask-your-files-review): document search on Windows.',
          '[Local LLM Software Directory](/directory): the full list of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Starcat Review: GitHub Stars Manager for Mac',
      description: 'Starcat is a GitHub Stars manager and knowledge base for Apple Silicon Macs, and its docs say the built-in local AI is free to use.',
      url: 'https://www.promptquorum.com/power-local-llm/starcat-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who keep many GitHub stars',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Starcat',
        },
        {
          '@type': 'Thing',
          name: 'GitHub Stars',
        },
        {
          '@type': 'Thing',
          name: 'Knowledge base',
        },
        {
          '@type': 'Thing',
          name: 'macOS',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/starcat-review',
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
          name: 'Starcat Review',
          item: 'https://www.promptquorum.com/power-local-llm/starcat-review',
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
    title: 'Starcat im Check: GitHub-Stars-Manager für den Mac',
    seoTitle: 'Starcat im Check: GitHub-Stars-Manager für den Mac',
    intro: '[Starcat](https://starcat.ink) ist eine macOS-App, die Ihre GitHub Stars in eine durchsuchbare Wissensdatenbank mit Notizen, Tags und KI-Fragen verwandelt. Es gibt zwei Versionen, eine aus dem Mac App Store und eine von der Website, die weder Bibliothek noch Lizenz teilen. Grundlage sind die offizielle Website, Dokumentation, Repository und Store-Einträge, gelesen am 25. Dezember 2026; PromptQuorum hat Starcat weder installiert noch getestet.',
    metaDescription: 'Starcat ist ein GitHub-Stars-Manager und eine Wissensbasis für Apple-Silicon-Macs. Laut Doku ist die eingebaute lokale KI kostenlos nutzbar.',
    twitterDescription: 'Starcat ist ein GitHub-Stars-Manager und eine Wissensbasis für Apple-Silicon-Macs. Laut Doku ist die eingebaute lokale KI kostenlos nutzbar.',
    audience: 'Entwickler mit vielen GitHub Stars, die wissen wollen, welche Starcat-Version sie installieren, was gratis ist und was den Mac verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat Test',
    targetKeywords: [
      'Starcat Test',
      'Starcat GitHub Stars verwalten',
      'Starcat Mac App Store',
      'Starcat Pro Preis',
      'Starcat lokale KI',
      'GitHub Stars Wissensdatenbank',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat verwaltet GitHub Stars als Wissensdatenbank auf Macs mit Apple Silicon ab macOS 15.** **Entscheiden Sie sich vor dem Start für eine Version: App Store und Website führen getrennte Bibliotheken und Lizenzen.**',
    quickAnswerTop: {
      de: {
        question: 'Sollten Sie Starcat aus dem Mac App Store oder von der Website installieren?',
        answer: 'Nehmen Sie den Store, wenn Sie über Ihre Apple-ID bezahlen möchten, und die Website-Version für Betas oder lokale Kommandozeilen-Laufzeiten, die die Store-Sandbox nicht starten kann.',
        bullets: [
          'Der deutsche Store nennt für Pro Preise in Euro.',
          'KI auf dem eingebauten Modell braucht laut Dokumentation kein Pro.',
          'Ein späterer Wechsel beginnt mit einer neuen lokalen Bibliothek.',
          'Der Quellcode der App steht unter MIT-Lizenz.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was ist Starcat?',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Vor der Installation von Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen und Preise',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen im Vergleich',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'Starcat synchronisiert Ihre GitHub Stars auf den Mac und lässt Sie diese taggen, kommentieren, durchsuchen und befragen.',
          },
          {
            type: 'plain-terms',
            text: 'Eine private Bibliothek für markierte Projekte mit einem Assistenten, der aus Ihren gespeicherten Inhalten antwortet.',
          },
        ],
        items: [
          'Pflege: letzte Änderung im Repository am 15. Dezember 2026, letzter Entwicklungs-Build am 10. Dezember 2026; keine Warnung vor veralteten Projekten.',
          'Stabile Versionen: 1.9.1 von der Website (23. Oktober 2026) und 1.9.0 im Mac App Store (12. Oktober 2026).',
          'Gratis: Sync, Suche und Notizen mit bis zu 20 Tags, 4 intelligenten Sammlungen und 5 Release-Abos.',
          'Cloud-Anbieter für KI setzen Pro und einen eigenen API-Schlüssel voraus.',
          'Nicht angeboten: Intel-Macs, Windows, Linux, iPhone und iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage: starcat.ink, die Starcat-Dokumentation, das GitHub-Repository, die Datenschutzerklärung und Apple-Store-Einträge. PromptQuorum hat Starcat nicht ausgeführt; Antwortqualität, Tempo und Sync sind nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'Was ist Starcat?',
        content: [
          '**Starcat ist eine native macOS-App für alle, deren GitHub Stars über eine Lesezeichenliste hinausgewachsen sind.** Sie lädt Stars in eine lokale SQLite-Datenbank, zeigt README-Dateien, ergänzt Tags, private Notizen und Lesestatus, verfolgt Releases und beantwortet Fragen zu den Repositorys in der Wissensdatenbank.',
          'Der Code liegt unter [starcat-app/Starcat](https://github.com/starcat-app/Starcat); der Dienst für Website-Lizenzen bleibt privat. Laut Repository braucht ein Eigenbau mit eigenen Diensten keine Starcat-Lizenz.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Starcat',
        content: '**Die beiden Versionen sind getrennte Installationen; die erste Wahl lässt sich schwer rückgängig machen.**',
        items: [
          'Getrennte Daten: Laut [Installationsanleitung](https://starcat.mintlify.app/getting-started/installation) nutzen App-Store- und Website-Version eigene Datenverzeichnisse, Käufe werden nicht übertragen.',
          'Unterschiedliche Preise: Vergleichen Sie beide. Die [Dokumentation](https://starcat.mintlify.app/subscribe/plan-comparison) nennt die Website-Preise und erklärt bei Abweichungen die Kaufseite für maßgeblich.',
          'GitHub-Berechtigung: Die [Datenschutzerklärung](https://starcat.ink/privacy.html) nennt die Scopes read:user und public_repo. Laut [GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) umfasst public_repo Lese- und Schreibzugriff auf öffentliche Repositorys.',
          'Store-Text: Die App-Store-Beschreibung führt KI-Zusammenfassungen und Chat als Pro auf, die [Dokumentation](https://starcat.mintlify.app/subscribe/plan-comparison) sagt, Aufgaben auf dem eingebauten Modell brauchen kein Pro. Prüfen Sie den Kaufdialog.',
          'Alternativen: [Karakeep](/de/power-local-llm/karakeep-review) für allgemeine Lesezeichen, [Smart Connections](/de/power-local-llm/smart-connections-review) für Obsidian-Notizen, [Vow Ask Your Files](/de/power-local-llm/vow-ask-your-files-review) für Ordner unter Windows.',
        ],
        note: 'Alle Punkte gelesen am 25. Dezember 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Starcat gibt es auf [starcat.ink](https://starcat.ink) oder im [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) unter dem Namen Starcat for GitHub.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website-Version',
            Bezug: '[DMG von starcat.ink](https://starcat.ink); aktualisiert sich selbst',
          },
          {
            Option: 'Homebrew',
            Bezug: 'brew install --cask starcat (nach Tap)',
          },
          {
            Option: 'Mac App Store',
            Bezug: '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), gratis mit In-App-Käufen',
          },
          {
            Option: 'Website',
            Bezug: '[starcat.ink](https://starcat.ink)',
          },
          {
            Option: 'Datenschutz',
            Bezug: '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Vor Homebrew sind zwei Befehle nötig: brew tap starcat-app/starcat und brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen und Preise',
        content: [
          '**Nötig sind ein Apple-Silicon-Mac ab macOS 15, ein GitHub-Konto und für lokale KI ein Modell-Download.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Laut Quellen': 'Nur Apple Silicon, ab macOS 15',
          },
          {
            Punkt: 'Lokales Chat-Modell',
            'Laut Quellen': 'Qwen3.5 4B 4-Bit, ca. 3,1 GB Download; der [Modellkatalog](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) setzt 5,5 GB Speicher an',
          },
          {
            Punkt: 'Pro auf der Website',
            'Laut Quellen': '3,99 $ pro Monat, 29,99 $ pro Jahr oder 39,99 $ einmalig, bis zu zwei Macs',
          },
          {
            Punkt: 'Pro im deutschen App Store',
            'Laut Quellen': '2,99 € pro Monat, 22,99 € pro Jahr oder 44,99 € einmalig',
          },
          {
            Punkt: 'Netzwerk',
            'Laut Quellen': 'Für Sync, Entdecken-Seiten und Käufe',
          },
        ],
        note: 'Preise gelesen am 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen. Embedding- und Reranker-Modelle sind laut [KI-Anleitung](https://starcat.mintlify.app/ai-features/configuration) separate Downloads von Hugging Face oder ModelScope.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Die Liste stammt aus der Projektdokumentation; nichts davon wurde getestet.**',
        ],
        items: [
          'Suche über Namen, Beschreibungen, Themen und Notizen, dazu Bedeutungssuche mit eingerichtetem Embedding-Modell.',
          'Chat mit der Wissensdatenbank, dessen Antworten die verwendeten Stellen zitieren.',
          'KI-Tag-Vorschläge, die erst nach Ihrer Bestätigung gespeichert werden.',
          'Release-Zeitleiste, GitHub-Benachrichtigungen und Ansichten zur Repository-Gesundheit.',
          'Kommandozeilen-Werkzeug und MCP-Server (Pro), über die Coding-Agenten wie Codex oder Claude Code Ihre Stars durchsuchen.',
          'Externe Anbieter wie Ollama und LM Studio. Ob ein solcher lokaler Server ebenfalls Pro braucht, geht aus den gelesenen Seiten nicht eindeutig hervor.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Standardmäßig bleiben Tags, Notizen und Wissensdatenbank in lokalem SQLite, Token und API-Schlüssel im macOS-Schlüsselbund.** GitHub erhält die Sync-Anfragen. Ein eingerichtetes Cloud-Modell erhält Frage und Kontext, laut [Datenschutzerklärung](https://starcat.ink/privacy.html) unter Umständen auch private Notizen.',
          'Die Erklärung nennt außerdem freiwillige Telemetrie (standardmäßig aus), iCloud-Sync (Beta der Website-Version, aus), Zusatzdienste wie Empfehlungen und IP-Protokolle bis zu 30 Tage bei Nutzung des KI-Proxys des Entwicklers. Die [EULA](https://starcat.ink/eula.html) unterliegt dem Recht der Volksrepublik China, soweit zwingendes Verbraucherrecht nichts anderes vorsieht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Entwicklers. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Apple-Silicon-Nutzer mit Hunderten Stars**, die gespeicherte Projekte wiederfinden wollen.',
          '**Wer KI auf dem eigenen Gerät bevorzugt** und einige Gigabyte für Modelle übrig hat.',
          '**Wer Intel-Macs, Windows oder Linux nutzt**, sollte sich anderweitig umsehen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Antwortqualität.** Zum eingebauten Modell gibt es keinen Benchmark, wir haben keinen durchgeführt.',
          '**Speicherbedarf in der Praxis.** Die 5,5 GB sind ein Katalogwert, kein getestetes Minimum.',
          '**Anbieter.** Verkäufer im Store ist 俐文 龚, die Lizenz nennt dong4j; ein Impressum oder eine Firma haben wir nicht gefunden.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[Karakeep](/de/power-local-llm/karakeep-review)',
            Plattformen: 'Web, iOS, Android',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            Unterschied: 'Selbst gehostete Lesezeichen und Notizen',
          },
          {
            App: '[Smart Connections](/de/power-local-llm/smart-connections-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / source-available',
            Unterschied: 'Bedeutungssuche in Obsidian',
          },
          {
            App: '[Vow Ask Your Files](/de/power-local-llm/vow-ask-your-files-review)',
            Plattformen: 'Windows',
            'Preis / Lizenz': 'Freemium / geschlossen',
            Unterschied: 'Zitiert Stellen aus Dokumentordnern',
          },
        ],
        note: 'Keine davon ersetzt den Stars-Sync eins zu eins. Prüfen Sie vor der Wahl die Seite der jeweiligen App.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft Starcat auf iPhone, iPad oder Intel-Mac?',
            a: 'Nein. Laut Website ist es eine macOS-App ohne iPhone- oder iPad-Version, die Anleitung nennt keinen Intel-Build.',
          },
          {
            q: 'Kann es private Repositorys lesen?',
            a: 'Laut Datenschutzerklärung erreicht die Anmeldung keine privaten Repositorys. Laut README erreicht eine optionale Ansicht My Projects private Repositorys über eine separate GitHub App.',
          },
          {
            q: 'Lassen sich Tags und Notizen zwischen den Versionen übernehmen?',
            a: 'Laut Anleitung kann die Website-Version beim ersten Start die App-Store-Bibliothek kopieren; von manuellem Kopieren der Datenbank wird abgeraten. Sichern Sie vorher.',
          },
          {
            q: 'Synchronisieren sich die Daten zwischen zwei Macs?',
            a: 'Stars werden auf jedem Mac geladen. Notizen und Tags per iCloud sind eine Beta der Website-Version und brauchen Pro auf beiden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Starcat erledigt eine klar umrissene Aufgabe, nämlich GitHub Stars nutzbar zu halten; laut Dokumentation deckt die Gratisstufe Suche, Notizen und lokale KI bereits ab. Die Schwächen sind praktisch: nur Apple Silicon, zwei Versionen mit getrennten Daten, ein Store-Text, der bei der KI anders klingt als die Dokumentation, und ein weit gefasster GitHub-Scope. Wählen Sie zuerst die Version und testen Sie die Gratisstufe.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Starcat-Website](https://starcat.ink): Funktionen, Preise, Plattformen, gelesen am 25. Dezember 2026.',
          '[Installationsanleitung](https://starcat.mintlify.app/getting-started/installation) und [Planvergleich](https://starcat.mintlify.app/subscribe/plan-comparison), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/starcat-app/Starcat): README, Lizenz, Modellkatalog, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://starcat.ink/privacy.html) und [EULA](https://starcat.ink/eula.html), gelesen am 25. Dezember 2026.',
          '[Mac-App-Store-Eintrag](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (Deutschland und USA) und [Update-Feed](https://starcat.ink/appcast.xml), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Karakeep im Test](/de/power-local-llm/karakeep-review): selbst gehostete Lesezeichen mit KI-Tags.',
          '[Smart Connections im Test](/de/power-local-llm/smart-connections-review): semantische Suche für Obsidian.',
          '[Vow Ask Your Files im Test](/de/power-local-llm/vow-ask-your-files-review): Dokumentsuche unter Windows.',
          '[Verzeichnis lokaler KI-Software](/de/directory): alle lokalen KI-Werkzeuge.',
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
    title: 'Starcat : gestionnaire de GitHub Stars pour Mac',
    seoTitle: 'Starcat : gestionnaire de GitHub Stars pour Mac',
    intro: '[Starcat](https://starcat.ink) est une application macOS qui transforme vos GitHub Stars en base de connaissances consultable, avec notes, étiquettes et questions à une IA. Elle existe en deux versions, Mac App Store et site officiel, qui ne partagent ni bibliothèque ni licence. Cet avis s’appuie sur le site, la documentation, le dépôt et les fiches de la boutique, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Starcat.',
    metaDescription: 'Starcat est un gestionnaire de GitHub Stars et une base de connaissances pour Mac Apple Silicon. Selon la doc, l’IA locale intégrée est gratuite.',
    twitterDescription: 'Starcat est un gestionnaire de GitHub Stars et une base de connaissances pour Mac Apple Silicon. Selon la doc, l’IA locale intégrée est gratuite.',
    audience: 'Développeurs avec de nombreuses GitHub Stars qui veulent savoir quelle version installer, ce qui est gratuit et ce qui quitte le Mac.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Starcat',
    targetKeywords: [
      'avis Starcat',
      'Starcat gestionnaire GitHub Stars',
      'Starcat Mac App Store',
      'prix Starcat Pro',
      'Starcat IA locale',
      'base de connaissances GitHub Stars',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat gère vos GitHub Stars comme une base de connaissances sur les Mac Apple Silicon sous macOS 15 ou plus.** **Choisissez une version dès le départ : App Store et site officiel gardent bibliothèques et licences séparées.**',
    quickAnswerTop: {
      fr: {
        question: 'Faut-il installer Starcat depuis le Mac App Store ou depuis le site ?',
        answer: 'Prenez la boutique pour payer avec votre identifiant Apple, et la version du site pour les bêtas ou les environnements en ligne de commande, que le bac à sable de la boutique ne peut pas lancer.',
        bullets: [
          'La boutique française affiche des prix Pro en euros.',
          'L’IA sur le modèle intégré n’exige pas Pro, selon la documentation.',
          'Changer de version ensuite repart d’une bibliothèque vide.',
          'Le code de l’application est publié sous licence MIT.',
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
        label: 'Qu’est-ce que Starcat ?',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Avant d’installer Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration et prix',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et vie privée',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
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
            text: 'Starcat synchronise vos GitHub Stars sur le Mac pour les étiqueter, les annoter, les rechercher et les interroger.',
          },
          {
            type: 'plain-terms',
            text: 'Une bibliothèque privée de vos projets favoris, avec un assistant qui répond à partir de ce que vous avez enregistré.',
          },
        ],
        items: [
          'Maintenance : dernière modification du dépôt le 15 décembre 2026, dernière version de développement le 10 décembre 2026 ; aucun avertissement d’abandon.',
          'Versions stables : 1.9.1 sur le site (23 octobre 2026) et 1.9.0 sur le Mac App Store (12 octobre 2026).',
          'Gratuit : synchronisation, recherche et notes, avec 20 étiquettes, 4 collections intelligentes et 5 abonnements aux versions.',
          'Les fournisseurs d’IA dans le cloud exigent Pro et votre clé API.',
          'Non proposé : Mac Intel, Windows, Linux, iPhone et iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sources : starcat.ink, documentation Starcat, dépôt GitHub, politique de confidentialité et fiches Apple. PromptQuorum n’a pas exécuté Starcat ; qualité des réponses, vitesse et synchronisation ne sont pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'Qu’est-ce que Starcat ?',
        content: [
          '**Starcat est une application macOS native pour ceux dont les GitHub Stars dépassent une simple liste de favoris.** Elle les copie dans une base SQLite locale, affiche les README, ajoute étiquettes, notes privées et statut de lecture, suit les versions et répond aux questions sur les dépôts ajoutés à sa base.',
          'Le code se trouve dans [starcat-app/Starcat](https://github.com/starcat-app/Starcat) ; le service de licences du site reste privé. Selon le dépôt, compiler soi-même avec ses propres services ne demande aucune licence Starcat.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Starcat',
        content: '**Les deux versions sont des installations distinctes : le premier choix est difficile à annuler.**',
        items: [
          'Données séparées : selon le [guide d’installation](https://starcat.mintlify.app/getting-started/installation), chaque version a son propre dossier de données et les achats ne se transfèrent pas.',
          'Prix différents : comparez les deux. La [documentation](https://starcat.mintlify.app/subscribe/plan-comparison) donne les prix du site et précise que la page d’achat fait foi en cas d’écart.',
          'Autorisation GitHub : la [politique de confidentialité](https://starcat.ink/privacy.html) cite les portées read:user et public_repo. Selon [GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps), public_repo inclut la lecture et l’écriture sur les dépôts publics.',
          'Texte de la boutique : la fiche App Store présente résumés et discussion par IA comme fonctions Pro, alors que la [documentation](https://starcat.mintlify.app/subscribe/plan-comparison) indique que le modèle intégré n’exige pas Pro. Vérifiez avant d’acheter.',
          'Alternatives : [Karakeep](/fr/power-local-llm/karakeep-review) pour les favoris en général, [Smart Connections](/fr/power-local-llm/smart-connections-review) pour Obsidian, [Vow Ask Your Files](/fr/power-local-llm/vow-ask-your-files-review) pour des dossiers sous Windows.',
        ],
        note: 'Points lus le 25 décembre 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Starcat se télécharge sur [starcat.ink](https://starcat.ink) ou sur le [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), sous le nom Starcat for GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Version du site',
            'Comment l’obtenir': '[DMG sur starcat.ink](https://starcat.ink) ; mise à jour intégrée',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': 'brew install --cask starcat (après le tap)',
          },
          {
            Option: 'Mac App Store',
            'Comment l’obtenir': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), gratuit avec achats intégrés',
          },
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[starcat.ink](https://starcat.ink)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Homebrew demande d’abord : brew tap starcat-app/starcat puis brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration et prix',
        content: [
          '**Il faut un Mac Apple Silicon sous macOS 15 ou plus, un compte GitHub et, pour l’IA locale, un modèle à télécharger.**',
        ],
        columns: [
          'Élément',
          'D’après les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'D’après les sources': 'Apple Silicon uniquement, macOS 15 ou plus',
          },
          {
            'Élément': 'Modèle de chat local',
            'D’après les sources': 'Qwen3.5 4B 4 bits, environ 3,1 Go ; le [catalogue](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) prévoit 5,5 Go de mémoire',
          },
          {
            'Élément': 'Pro sur le site',
            'D’après les sources': '3,99 $ par mois, 29,99 $ par an ou 39,99 $ à vie, deux Mac',
          },
          {
            'Élément': 'Pro sur l’App Store français',
            'D’après les sources': '2,99 € par mois, 22,99 € par an ou 44,99 € à vie',
          },
          {
            'Élément': 'Réseau',
            'D’après les sources': 'Nécessaire pour la synchronisation et les achats',
          },
        ],
        note: 'Prix lus le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier. Les modèles d’embedding et de reclassement sont des téléchargements séparés (Hugging Face ou ModelScope), selon le [guide IA](https://starcat.mintlify.app/ai-features/configuration).',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Cette liste vient de la documentation du projet ; rien n’a été testé.**',
        ],
        items: [
          'Recherche dans les noms, descriptions, sujets et notes, plus recherche par le sens avec un modèle d’embedding.',
          'Discussion avec la base de connaissances, avec citation des passages utilisés.',
          'Suggestions d’étiquettes par IA, enregistrées seulement après votre accord.',
          'Chronologie des versions, notifications GitHub et vues sur la santé des dépôts.',
          'Outil en ligne de commande et serveur MCP (Pro) pour que Codex ou Claude Code cherchent dans vos favoris.',
          'Fournisseurs externes dont Ollama et LM Studio. Les pages lues ne disent pas clairement si un tel serveur local exige aussi Pro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et vie privée',
        content: [
          '**Par défaut, étiquettes, notes et base restent dans un SQLite local, et jetons et clés API dans le trousseau macOS.** GitHub reçoit les demandes de synchronisation. Un modèle cloud configuré reçoit la question et le contexte nécessaire, notes privées comprises selon la [politique](https://starcat.ink/privacy.html).',
          'Elle mentionne aussi une télémétrie facultative désactivée par défaut, une synchronisation iCloud en bêta (désactivée), des services annexes comme les recommandations et des journaux d’adresses IP de 30 jours au plus avec le proxy IA du développeur. Le [contrat de licence](https://starcat.ink/eula.html) relève du droit de la République populaire de Chine, sauf règle impérative de protection des consommateurs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du développeur. PromptQuorum n’a ni audité le code ni observé le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les utilisateurs de Mac Apple Silicon avec des centaines de favoris** qui veulent les retrouver.',
          '**Ceux qui préfèrent l’IA sur leur machine** et peuvent y consacrer quelques gigaoctets.',
          '**Sous Mac Intel, Windows ou Linux**, il faut chercher ailleurs.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des réponses.** Aucun benchmark du modèle intégré n’est publié et nous n’en avons fait aucun.',
          '**Mémoire réelle.** Les 5,5 Go sont un réglage du catalogue, pas un minimum testé.',
          '**Éditeur.** Le vendeur de la boutique est 俐文 龚 et la licence cite dong4j ; aucune société ni mentions légales trouvées.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence',
        ],
        rows: [
          {
            Application: '[Karakeep](/fr/power-local-llm/karakeep-review)',
            Plateformes: 'Web, iOS, Android',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            Différence: 'Favoris et notes auto-hébergés',
          },
          {
            Application: '[Smart Connections](/fr/power-local-llm/smart-connections-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / source disponible',
            Différence: 'Recherche sémantique dans Obsidian',
          },
          {
            Application: '[Vow Ask Your Files](/fr/power-local-llm/vow-ask-your-files-review)',
            Plateformes: 'Windows',
            'Prix / licence': 'Freemium / fermé',
            Différence: 'Cite des passages de vos documents',
          },
        ],
        note: 'Aucune ne remplace à l’identique la synchronisation des favoris GitHub. Consultez la page de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Starcat fonctionne-t-il sur iPhone, iPad ou Mac Intel ?',
            a: 'Non. Le site parle d’une application macOS sans version iPhone ni iPad, et le guide ne propose aucune version Intel.',
          },
          {
            q: 'Peut-il lire mes dépôts privés ?',
            a: 'Selon la politique de confidentialité, la connexion n’accède pas aux dépôts privés. D’après le README, une vue facultative My Projects atteint les dépôts privés via une GitHub App distincte.',
          },
          {
            q: 'Peut-on reprendre ses notes d’une version à l’autre ?',
            a: 'Selon le guide, la version du site peut copier la bibliothèque App Store au premier lancement ; évitez de copier la base à la main et sauvegardez avant.',
          },
          {
            q: 'Les données se synchronisent-elles entre deux Mac ?',
            a: 'Les favoris se chargent sur chaque Mac. Notes et étiquettes via iCloud sont une bêta de la version du site, avec Pro sur les deux.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Starcat vise une seule tâche, garder les GitHub Stars exploitables, et l’offre gratuite couvre déjà, selon la documentation, recherche, notes et IA locale. Les limites sont concrètes : Apple Silicon seulement, deux versions aux données séparées, une fiche boutique qui diverge de la documentation sur l’IA et une portée GitHub large. Choisissez d’abord la version, puis essayez le gratuit.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Starcat](https://starcat.ink) : fonctions, prix, plateformes, lu le 25 décembre 2026.',
          '[Guide d’installation](https://starcat.mintlify.app/getting-started/installation) et [comparatif des offres](https://starcat.mintlify.app/subscribe/plan-comparison), lus le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/starcat-app/Starcat) : README, licence, catalogue de modèles, lu le 25 décembre 2026.',
          '[Politique de confidentialité](https://starcat.ink/privacy.html) et [contrat de licence](https://starcat.ink/eula.html), lus le 25 décembre 2026.',
          '[Fiche Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (France et États-Unis) et [flux de mise à jour](https://starcat.ink/appcast.xml), lus le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Karakeep](/fr/power-local-llm/karakeep-review) : favoris auto-hébergés avec étiquettes IA.',
          '[Avis Smart Connections](/fr/power-local-llm/smart-connections-review) : recherche sémantique pour Obsidian.',
          '[Avis Vow Ask Your Files](/fr/power-local-llm/vow-ask-your-files-review) : recherche documentaire sous Windows.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils d’IA locale.',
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
    title: 'Starcat: gestor de GitHub Stars para Mac con Apple Silicon',
    seoTitle: 'Starcat: gestor de GitHub Stars para Mac con Apple Silicon',
    intro: '[Starcat](https://starcat.ink) es una app para macOS que convierte tus GitHub Stars en una base de conocimiento con notas, etiquetas y preguntas a una IA. Hay dos versiones, la del Mac App Store y la del sitio web, que no comparten biblioteca ni licencia. Este análisis se basa en el sitio oficial, la documentación, el repositorio y las fichas de la tienda, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Starcat.',
    metaDescription: 'Starcat es un gestor de GitHub Stars y base de conocimiento para Mac con Apple Silicon. Según su documentación, la IA local integrada es gratuita.',
    twitterDescription: 'Starcat es un gestor de GitHub Stars y base de conocimiento para Mac con Apple Silicon. Según su documentación, la IA local integrada es gratuita.',
    audience: 'Desarrolladores con muchas GitHub Stars que quieren saber qué versión instalar, qué es gratis y qué sale del Mac.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat análisis',
    targetKeywords: [
      'Starcat análisis',
      'Starcat gestor de GitHub Stars',
      'Starcat Mac App Store',
      'precio Starcat Pro',
      'Starcat IA local',
      'base de conocimiento GitHub Stars',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat gestiona tus GitHub Stars como base de conocimiento en Mac con Apple Silicon y macOS 15 o posterior.** **Elige una versión desde el principio: App Store y web mantienen bibliotecas y licencias separadas.**',
    quickAnswerTop: {
      es: {
        question: '¿Conviene instalar Starcat desde el Mac App Store o desde la web?',
        answer: 'Usa la tienda si quieres pagar con tu ID de Apple, y la versión web si quieres betas o entornos de línea de comandos, que el aislamiento de la tienda no puede ejecutar.',
        bullets: [
          'La tienda de España muestra los precios Pro en euros.',
          'La IA sobre el modelo integrado no exige Pro, según la documentación.',
          'Cambiar de versión después empieza una biblioteca nueva.',
          'El código de la app se publica con licencia MIT.',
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
        label: '¿Qué es Starcat?',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Antes de instalar Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos y precios',
        anchor: 'requirements',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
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
            text: 'Starcat sincroniza tus GitHub Stars en el Mac para etiquetarlas, anotarlas, buscarlas y preguntarles.',
          },
          {
            type: 'plain-terms',
            text: 'Una biblioteca privada de tus proyectos marcados, con un asistente que responde desde lo que guardaste.',
          },
        ],
        items: [
          'Mantenimiento: último cambio del repositorio el 15 de diciembre de 2026 y última compilación de desarrollo el 10 de diciembre de 2026; sin aviso de proyecto abandonado.',
          'Versiones estables: 1.9.1 en la web (23 de octubre de 2026) y 1.9.0 en el Mac App Store (12 de octubre de 2026).',
          'Gratis: sincronización, búsqueda y notas con 20 etiquetas, 4 colecciones inteligentes y 5 suscripciones a versiones.',
          'Los proveedores de IA en la nube exigen Pro y tu propia clave API.',
          'No disponible: Mac Intel, Windows, Linux, iPhone ni iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en starcat.ink, la documentación, el repositorio de GitHub, la política de privacidad y las fichas de Apple. PromptQuorum no ha ejecutado Starcat; no se evalúan calidad de respuestas, velocidad ni sincronización.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: '¿Qué es Starcat?',
        content: [
          '**Starcat es una app nativa de macOS para quienes ya no caben sus GitHub Stars en una lista de marcadores.** Las copia a una base SQLite local, muestra los README, añade etiquetas, notas privadas y estado de lectura, sigue lanzamientos y responde sobre los repositorios que añades a su base.',
          'El código está en [starcat-app/Starcat](https://github.com/starcat-app/Starcat); el servicio de licencias de la web sigue privado. Según el repositorio, compilarlo con tus propios servicios no requiere licencia de Starcat.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Starcat',
        content: '**Las dos versiones son instalaciones separadas, así que la primera elección cuesta deshacerla.**',
        items: [
          'Datos separados: según la [guía de instalación](https://starcat.mintlify.app/getting-started/installation), cada versión usa su propio directorio y las compras no se trasladan.',
          'Precios distintos: compara ambos. La [documentación](https://starcat.mintlify.app/subscribe/plan-comparison) indica los precios web y dice que manda la página de compra si difieren.',
          'Permiso de GitHub: la [política de privacidad](https://starcat.ink/privacy.html) menciona los ámbitos read:user y public_repo. Según [GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps), public_repo incluye lectura y escritura en repositorios públicos.',
          'Texto de la tienda: la ficha del App Store presenta resúmenes y chat con IA como funciones Pro, y la [documentación](https://starcat.mintlify.app/subscribe/plan-comparison) dice que el modelo integrado no lo exige. Revísalo antes de pagar.',
          'Alternativas: [Karakeep](/es/power-local-llm/karakeep-review) para marcadores en general, [Smart Connections](/es/power-local-llm/smart-connections-review) para Obsidian y [Vow Ask Your Files](/es/power-local-llm/vow-ask-your-files-review) para carpetas en Windows.',
        ],
        note: 'Datos leídos el 25 de diciembre de 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Starcat se obtiene en [starcat.ink](https://starcat.ink) o en el [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), donde figura como Starcat for GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Versión web',
            'Cómo obtenerlo': '[DMG en starcat.ink](https://starcat.ink); se actualiza sola',
          },
          {
            Opción: 'Homebrew',
            'Cómo obtenerlo': 'brew install --cask starcat (tras el tap)',
          },
          {
            Opción: 'Mac App Store',
            'Cómo obtenerlo': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), gratis con compras',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[starcat.ink](https://starcat.ink)',
          },
          {
            Opción: 'Privacidad',
            'Cómo obtenerlo': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Antes de Homebrew: brew tap starcat-app/starcat y brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos y precios',
        content: [
          '**Necesitas un Mac con Apple Silicon y macOS 15 o posterior, una cuenta de GitHub y, para la IA local, descargar un modelo.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Según las fuentes': 'Solo Apple Silicon, macOS 15 o posterior',
          },
          {
            Elemento: 'Modelo de chat local',
            'Según las fuentes': 'Qwen3.5 4B 4 bits, unos 3,1 GB; el [catálogo](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) fija 5,5 GB de memoria',
          },
          {
            Elemento: 'Pro en la web',
            'Según las fuentes': '3,99 $ al mes, 29,99 $ al año o 39,99 $ una vez, dos Mac',
          },
          {
            Elemento: 'Pro en el App Store de España',
            'Según las fuentes': '2,99 € al mes, 22,99 € al año o 44,99 € una vez',
          },
          {
            Elemento: 'Red',
            'Según las fuentes': 'Necesaria para sincronizar y comprar',
          },
        ],
        note: 'Precios leídos el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales. Los modelos de embeddings y reordenación se descargan aparte (Hugging Face o ModelScope), según la [guía de IA](https://starcat.mintlify.app/ai-features/configuration).',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**La lista procede de la documentación del proyecto; nada se ha probado.**',
        ],
        items: [
          'Búsqueda en nombres, descripciones, temas y notas, y búsqueda por significado con un modelo de embeddings.',
          'Chat con la base de conocimiento, con citas de los fragmentos usados.',
          'Sugerencias de etiquetas por IA que solo se guardan si las confirmas.',
          'Cronología de lanzamientos, avisos de GitHub y vistas de salud de repositorios.',
          'Herramienta de línea de comandos y servidor MCP (Pro) para que Codex o Claude Code busquen en tus favoritos.',
          'Proveedores externos como Ollama y LM Studio. Las páginas leídas no aclaran si un servidor local de ese tipo también exige Pro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Por defecto, etiquetas, notas y base quedan en SQLite local, y tokens y claves API en el llavero de macOS.** GitHub recibe las peticiones de sincronización. Un modelo en la nube configurado recibe la pregunta y el contexto, que según la [política](https://starcat.ink/privacy.html) puede incluir notas privadas.',
          'También cita telemetría opcional desactivada por defecto, sincronización por iCloud en beta (desactivada), servicios de apoyo como recomendaciones y registro de IP de hasta 30 días con el proxy de IA del desarrollador. El [EULA](https://starcat.ink/eula.html) se rige por el derecho de la República Popular China, salvo norma imperativa de consumo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador. PromptQuorum no ha auditado el código ni inspeccionado el tráfico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Apple Silicon con cientos de estrellas** que quieren reencontrar proyectos.',
          '**Quien prefiere IA en su equipo** y puede dedicar unos gigabytes a modelos.',
          '**Con Mac Intel, Windows o Linux**, conviene buscar otra opción.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de respuestas.** No hay benchmark publicado del modelo integrado y no hicimos ninguno.',
          '**Memoria real.** Los 5,5 GB son un ajuste del catálogo, no un mínimo probado.',
          '**Editor.** El vendedor en la tienda es 俐文 龚 y la licencia nombra a dong4j; no hallamos empresa ni aviso legal.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia',
        ],
        rows: [
          {
            App: '[Karakeep](/es/power-local-llm/karakeep-review)',
            Plataformas: 'Web, iOS, Android',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            Diferencia: 'Marcadores y notas autoalojados',
          },
          {
            App: '[Smart Connections](/es/power-local-llm/smart-connections-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / código visible',
            Diferencia: 'Búsqueda semántica en Obsidian',
          },
          {
            App: '[Vow Ask Your Files](/es/power-local-llm/vow-ask-your-files-review)',
            Plataformas: 'Windows',
            'Precio / licencia': 'Freemium / cerrado',
            Diferencia: 'Cita fragmentos de tus documentos',
          },
        ],
        note: 'Ninguna sustituye tal cual la sincronización de GitHub Stars. Revisa la web de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Starcat en iPhone, iPad o un Mac Intel?',
            a: 'No. El sitio lo describe como app de macOS sin versión para iPhone ni iPad, y la guía no ofrece versión Intel.',
          },
          {
            q: '¿Puede leer mis repositorios privados?',
            a: 'Según la política de privacidad, el inicio de sesión no accede a repositorios privados. Según el README, una vista opcional My Projects accede a privados mediante una GitHub App aparte.',
          },
          {
            q: '¿Se pueden pasar notas entre versiones?',
            a: 'Según la guía, la versión web puede copiar la biblioteca del App Store en el primer arranque; no copies la base a mano y haz copia antes.',
          },
          {
            q: '¿Se sincroniza entre dos Mac?',
            a: 'Las estrellas se cargan en cada Mac. Notas y etiquetas por iCloud son una beta de la versión web y requieren Pro en ambos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Starcat resuelve una tarea concreta, mantener útiles las GitHub Stars, y según la documentación el plan gratuito ya cubre búsqueda, notas e IA local. Los puntos débiles son prácticos: solo Apple Silicon, dos versiones con datos separados, una ficha de tienda que no coincide del todo con la documentación sobre la IA y un permiso de GitHub amplio. Elige versión y prueba el plan gratuito antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Starcat](https://starcat.ink): funciones, precios y plataformas, leído el 25 de diciembre de 2026.',
          '[Guía de instalación](https://starcat.mintlify.app/getting-started/installation) y [comparación de planes](https://starcat.mintlify.app/subscribe/plan-comparison), leídas el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/starcat-app/Starcat): README, licencia y catálogo de modelos, leído el 25 de diciembre de 2026.',
          '[Política de privacidad](https://starcat.ink/privacy.html) y [EULA](https://starcat.ink/eula.html), leídos el 25 de diciembre de 2026.',
          '[Ficha del Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (España y EE. UU.) y [canal de actualizaciones](https://starcat.ink/appcast.xml), leídos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Karakeep](/es/power-local-llm/karakeep-review): marcadores autoalojados con etiquetas por IA.',
          '[Análisis de Smart Connections](/es/power-local-llm/smart-connections-review): búsqueda semántica para Obsidian.',
          '[Análisis de Vow Ask Your Files](/es/power-local-llm/vow-ask-your-files-review): búsqueda documental en Windows.',
          '[Directorio de software de IA local](/es/directory): todas las herramientas de IA local.',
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
    title: 'Starcat: gerenciador de GitHub Stars para Mac',
    seoTitle: 'Starcat: gerenciador de GitHub Stars para Mac',
    intro: '[Starcat](https://starcat.ink) é um app para macOS que transforma suas GitHub Stars em uma base de conhecimento com notas, tags e perguntas a uma IA. Há duas versões, a da Mac App Store e a do site, que não compartilham biblioteca nem licença. Esta análise usa o site oficial, a documentação, o repositório e as fichas da loja, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Starcat.',
    metaDescription: 'Starcat é um gerenciador de GitHub Stars e base de conhecimento para Macs com Apple Silicon. Segundo a documentação, a IA local integrada é gratuita.',
    twitterDescription: 'Starcat é um gerenciador de GitHub Stars e base de conhecimento para Macs com Apple Silicon. Segundo a documentação, a IA local integrada é gratuita.',
    audience: 'Desenvolvedores com muitas GitHub Stars que querem saber qual versão instalar, o que é grátis e o que sai do Mac.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat análise',
    targetKeywords: [
      'Starcat análise',
      'Starcat gerenciador de GitHub Stars',
      'Starcat Mac App Store',
      'preço Starcat Pro',
      'Starcat IA local',
      'base de conhecimento GitHub Stars',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Starcat organiza suas GitHub Stars como base de conhecimento em Macs Apple Silicon com macOS 15 ou mais novo.** **Escolha uma versão logo no início: App Store e site mantêm bibliotecas e licenças separadas.**',
    quickAnswerTop: {
      pt: {
        question: 'É melhor instalar o Starcat pela Mac App Store ou pelo site?',
        answer: 'Use a loja se quiser pagar pelo seu ID Apple, e a versão do site para betas ou ambientes de linha de comando, que o sandbox da loja não consegue executar.',
        bullets: [
          'A loja brasileira mostra os preços Pro em reais.',
          'IA no modelo embutido não exige Pro, segundo a documentação.',
          'Trocar de versão depois começa uma biblioteca nova.',
          'O código do app é publicado sob licença MIT.',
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
        label: 'O que é o Starcat?',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Antes de instalar o Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos e preços',
        anchor: 'requirements',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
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
        label: 'Leia também',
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
            text: 'O Starcat sincroniza suas GitHub Stars no Mac para marcar, anotar, buscar e fazer perguntas sobre elas.',
          },
          {
            type: 'plain-terms',
            text: 'Uma biblioteca privada dos projetos favoritados, com um assistente que responde com base no que você salvou.',
          },
        ],
        items: [
          'Manutenção: última mudança no repositório em 15 de dezembro de 2026 e última versão de desenvolvimento em 10 de dezembro de 2026; sem alerta de projeto parado.',
          'Versões estáveis: 1.9.1 no site (23 de outubro de 2026) e 1.9.0 na Mac App Store (12 de outubro de 2026).',
          'Grátis: sincronização, busca e notas com 20 tags, 4 coleções inteligentes e 5 assinaturas de versões.',
          'Provedores de IA na nuvem exigem Pro e sua própria chave de API.',
          'Não há versão para Mac Intel, Windows, Linux, iPhone ou iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em starcat.ink, na documentação, no repositório do GitHub, na política de privacidade e nas fichas da Apple. O PromptQuorum não executou o Starcat; qualidade das respostas, velocidade e sincronização não foram avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'O que é o Starcat?',
        content: [
          '**O Starcat é um app nativo para macOS para quem já não administra as GitHub Stars só com favoritos.** Ele copia os dados para um SQLite local, mostra os README, adiciona tags, notas privadas e status de leitura, acompanha lançamentos e responde sobre os repositórios incluídos na base.',
          'O código está em [starcat-app/Starcat](https://github.com/starcat-app/Starcat); o serviço de licenças do site continua privado. Segundo o repositório, compilar e usar serviços próprios não exige licença do Starcat.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Starcat',
        content: '**As duas versões são instalações separadas, então a primeira escolha é difícil de desfazer.**',
        items: [
          'Dados separados: segundo o [guia de instalação](https://starcat.mintlify.app/getting-started/installation), cada versão usa sua própria pasta de dados e as compras não passam de uma para outra.',
          'Preços diferentes: compare. A [documentação](https://starcat.mintlify.app/subscribe/plan-comparison) traz os preços do site e diz que a página de compra prevalece em caso de diferença.',
          'Permissão do GitHub: a [política de privacidade](https://starcat.ink/privacy.html) cita os escopos read:user e public_repo. Segundo o [GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps), public_repo inclui leitura e escrita em repositórios públicos.',
          'Texto da loja: a ficha da App Store apresenta resumos e chat com IA como recursos Pro, enquanto a [documentação](https://starcat.mintlify.app/subscribe/plan-comparison) diz que o modelo embutido não exige Pro. Confira antes de pagar.',
          'Alternativas: [Karakeep](/pt/power-local-llm/karakeep-review) para favoritos em geral, [Smart Connections](/pt/power-local-llm/smart-connections-review) para Obsidian e [Vow Ask Your Files](/pt/power-local-llm/vow-ask-your-files-review) para pastas no Windows.',
        ],
        note: 'Itens lidos em 25 de dezembro de 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Starcat está em [starcat.ink](https://starcat.ink) e na [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), com o nome Starcat for GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Versão do site',
            'Como obter': '[DMG em starcat.ink](https://starcat.ink); atualiza sozinha',
          },
          {
            Opção: 'Homebrew',
            'Como obter': 'brew install --cask starcat (após o tap)',
          },
          {
            Opção: 'Mac App Store',
            'Como obter': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), grátis com compras',
          },
          {
            Opção: 'Site oficial',
            'Como obter': '[starcat.ink](https://starcat.ink)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Antes do Homebrew: brew tap starcat-app/starcat e brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos e preços',
        content: [
          '**É preciso um Mac Apple Silicon com macOS 15 ou mais novo, uma conta GitHub e, para IA local, baixar um modelo.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'Segundo as fontes': 'Somente Apple Silicon, macOS 15 ou mais novo',
          },
          {
            Item: 'Modelo de chat local',
            'Segundo as fontes': 'Qwen3.5 4B 4 bits, cerca de 3,1 GB; o [catálogo](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) define 5,5 GB de memória',
          },
          {
            Item: 'Pro no site',
            'Segundo as fontes': 'US$ 3,99 por mês, US$ 29,99 por ano ou US$ 39,99 vitalício, dois Macs',
          },
          {
            Item: 'Pro na App Store do Brasil',
            'Segundo as fontes': 'R$ 19,90 por mês, R$ 129,90 por ano ou R$ 249,90 vitalício',
          },
          {
            Item: 'Rede',
            'Segundo as fontes': 'Necessária para sincronizar e comprar',
          },
        ],
        note: 'Preços lidos em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação. Modelos de embedding e reordenação são baixados à parte (Hugging Face ou ModelScope), segundo o [guia de IA](https://starcat.mintlify.app/ai-features/configuration).',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**A lista vem da documentação do projeto; nada foi testado.**',
        ],
        items: [
          'Busca em nomes, descrições, tópicos e notas, além de busca por significado com um modelo de embedding.',
          'Chat com a base de conhecimento, citando os trechos usados.',
          'Sugestões de tags por IA, gravadas só depois da sua confirmação.',
          'Linha do tempo de lançamentos, notificações do GitHub e visões de saúde dos repositórios.',
          'Ferramenta de linha de comando e servidor MCP (Pro) para Codex ou Claude Code pesquisarem seus favoritos.',
          'Provedores externos como Ollama e LM Studio. As páginas lidas não deixam claro se um servidor local desse tipo também exige Pro.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Por padrão, tags, notas e base ficam em SQLite local, e tokens e chaves de API no Porta-Chaves do macOS.** O GitHub recebe as solicitações de sincronização. Um modelo na nuvem configurado recebe a pergunta e o contexto, que segundo a [política](https://starcat.ink/privacy.html) pode incluir notas privadas.',
          'Ela também cita telemetria opcional desativada por padrão, sincronização via iCloud em beta (desativada), serviços auxiliares como recomendações e registro de IP por até 30 dias ao usar o proxy de IA do desenvolvedor. O [EULA](https://starcat.ink/eula.html) segue a lei da República Popular da China, salvo norma obrigatória de defesa do consumidor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor. O PromptQuorum não auditou o código nem inspecionou o tráfego.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Donos de Mac Apple Silicon com centenas de estrelas** que querem reencontrar projetos.',
          '**Quem prefere IA no próprio computador** e tem alguns gigabytes livres.',
          '**Com Mac Intel, Windows ou Linux**, procure outra opção.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das respostas.** Não há benchmark publicado do modelo embutido e não fizemos nenhum.',
          '**Memória na prática.** Os 5,5 GB são um valor do catálogo, não um mínimo testado.',
          '**Responsável.** O vendedor na loja é 俐文 龚 e a licença cita dong4j; não achamos empresa nem página legal.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[Karakeep](/pt/power-local-llm/karakeep-review)',
            Plataformas: 'Web, iOS, Android',
            'Preço / licença': 'Grátis / AGPL-3.0',
            Diferença: 'Favoritos e notas auto-hospedados',
          },
          {
            App: '[Smart Connections](/pt/power-local-llm/smart-connections-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / código disponível',
            Diferença: 'Busca semântica no Obsidian',
          },
          {
            App: '[Vow Ask Your Files](/pt/power-local-llm/vow-ask-your-files-review)',
            Plataformas: 'Windows',
            'Preço / licença': 'Freemium / fechado',
            Diferença: 'Cita trechos dos seus documentos',
          },
        ],
        note: 'Nenhum substitui por completo a sincronização de GitHub Stars. Veja o site de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Starcat roda em iPhone, iPad ou Mac Intel?',
            a: 'Não. O site o descreve como app de macOS sem versão para iPhone ou iPad, e o guia não lista versão Intel.',
          },
          {
            q: 'Ele lê meus repositórios privados?',
            a: 'Segundo a política de privacidade, o login não acessa repositórios privados. Segundo o README, uma visão opcional My Projects acessa privados por uma GitHub App separada.',
          },
          {
            q: 'Dá para levar notas de uma versão para outra?',
            a: 'Segundo o guia, a versão do site pode copiar a biblioteca da App Store na primeira abertura; não copie o banco à mão e faça backup antes.',
          },
          {
            q: 'Há sincronização entre dois Macs?',
            a: 'As estrelas são carregadas em cada Mac. Notas e tags via iCloud são um beta da versão do site e pedem Pro nos dois.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Starcat resolve uma tarefa específica, manter as GitHub Stars úteis, e segundo a documentação o plano grátis já cobre busca, notas e IA local. Os pontos fracos são práticos: só Apple Silicon, duas versões com dados separados, uma ficha de loja que não bate totalmente com a documentação sobre IA e um escopo amplo no GitHub. Escolha a versão e teste o grátis antes de pagar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Starcat](https://starcat.ink): recursos, preços e plataformas, lido em 25 de dezembro de 2026.',
          '[Guia de instalação](https://starcat.mintlify.app/getting-started/installation) e [comparação de planos](https://starcat.mintlify.app/subscribe/plan-comparison), lidos em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/starcat-app/Starcat): README, licença e catálogo de modelos, lido em 25 de dezembro de 2026.',
          '[Política de privacidade](https://starcat.ink/privacy.html) e [EULA](https://starcat.ink/eula.html), lidos em 25 de dezembro de 2026.',
          '[Ficha na Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (Brasil e EUA) e [feed de atualização](https://starcat.ink/appcast.xml), lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Karakeep](/pt/power-local-llm/karakeep-review): favoritos auto-hospedados com tags por IA.',
          '[Análise do Smart Connections](/pt/power-local-llm/smart-connections-review): busca semântica no Obsidian.',
          '[Análise do Vow Ask Your Files](/pt/power-local-llm/vow-ask-your-files-review): busca em documentos no Windows.',
          '[Diretório de software de IA local](/pt/directory): todas as ferramentas de IA local.',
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
    title: 'Starcat：Mac向けGitHub Stars管理',
    seoTitle: 'Starcat：Mac向けGitHub Stars管理',
    intro: '[Starcat](https://starcat.ink)は、GitHub Starsをメモ・タグ・AIへの質問に対応した検索可能な知識ベースにするmacOSアプリです。Mac App Store版と公式サイト版の2系統があり、ライブラリもライセンスも共有されません。本レビューは公式サイト、ドキュメント、リポジトリ、ストア掲載情報（2026年12月25日確認）に基づきます。PromptQuorumはStarcatをインストールも検証もしていません。',
    metaDescription: 'StarcatはApple Silicon Mac向けのGitHub Stars管理・ナレッジベースアプリです。ドキュメントによると内蔵ローカルAIは無料で使えます。',
    twitterDescription: 'StarcatはApple Silicon Mac向けのGitHub Stars管理・ナレッジベースアプリです。ドキュメントによると内蔵ローカルAIは無料で使えます。',
    audience: 'GitHub Starsが多く、どの版を入れるべきか、無料の範囲、Macの外に出るデータを知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat レビュー',
    targetKeywords: [
      'Starcat レビュー',
      'Starcat GitHub Stars 管理',
      'Starcat Mac App Store',
      'Starcat Pro 価格',
      'Starcat ローカルAI',
      'GitHub Stars 知識ベース',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**StarcatはApple Silicon搭載Mac（macOS 15以降）向けのGitHub Stars管理・知識ベースアプリです。** **App Store版と公式サイト版はデータもライセンスも別なので、最初にどちらかを選んでください。**',
    quickAnswerTop: {
      ja: {
        question: 'StarcatはMac App Storeと公式サイトのどちらから入れるべきですか？',
        answer: 'Apple IDで支払いたいならストア版、ベータ版やローカルのコマンドライン実行環境を使いたいなら公式サイト版です。ストアのサンドボックスはそれらを起動できません。',
        bullets: [
          '日本のストアではProの価格が円で表示されます。',
          '内蔵モデルで動くAIはPro不要と説明されています。',
          '後から版を変えると新しいライブラリになります。',
          'アプリのソースコードはMITライセンスで公開されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Starcatとは',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Starcatを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作条件と価格',
        anchor: 'requirements',
      },
      {
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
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
        label: '競合と代替',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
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
            text: 'StarcatはGitHub StarsをMacに同期し、タグ付け、メモ、検索、質問ができるアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'スターを付けたプロジェクト専用の個人図書館で、保存した内容をもとに答えるアシスタントが付いています。',
          },
        ],
        items: [
          '保守状況：リポジトリの最新変更は2026年12月15日、最新の開発版ビルドは2026年12月10日で、放置の警告は不要です。',
          '安定版：公式サイト版1.9.1（2026年10月23日）、Mac App Store版1.9.0（2026年10月12日）。',
          '無料枠：同期・検索・メモに加え、タグ20件、スマートコレクション4件、リリース購読5件。',
          'クラウドのAIを使うにはProと自分のAPIキーが必要です。',
          'Intel Mac、Windows、Linux、iPhone、iPadには非対応です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'starcat.ink、公式ドキュメント、GitHubリポジトリ、プライバシーポリシー、Appleのストア情報に基づきます。PromptQuorumは実行していないため、回答品質・速度・同期は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'Starcatとは',
        content: [
          '**Starcatは、GitHub Starsがブックマーク一覧では管理しきれなくなった人向けのネイティブmacOSアプリです。**スターをローカルのSQLiteに取り込み、READMEを表示し、タグ・非公開メモ・読書状況を付け、リリースを追い、知識ベースに加えたリポジトリについて質問に答えます。',
          'コードは[starcat-app/Starcat](https://github.com/starcat-app/Starcat)で公開されており、公式サイト版のライセンス発行サービスは非公開です。リポジトリによれば、自分でビルドして自前のサービスを使う場合にStarcatのライセンスは不要です。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Starcatを入れる前に',
        content: '**2つの版は別々のインストールになるため、最初の選択は後で戻しにくくなります。**',
        items: [
          'データは別：[インストールガイド](https://starcat.mintlify.app/getting-started/installation)によると、両版は異なるデータフォルダを使い、購入も引き継がれません。',
          '価格が違う：両方を確認してください。[ドキュメント](https://starcat.mintlify.app/subscribe/plan-comparison)は公式サイトの価格を示し、食い違う場合は購入画面が優先とします。',
          'GitHubの権限：[プライバシーポリシー](https://starcat.ink/privacy.html)はread:userとpublic_repoを挙げています。[GitHubの説明](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps)では、public_repoは公開リポジトリの読み書きを含みます。',
          'ストアの表記：App Storeの説明はAI要約やチャットをPro機能としていますが、[ドキュメント](https://starcat.mintlify.app/subscribe/plan-comparison)は内蔵モデルならPro不要としています。購入前にアプリ内の画面で確認してください。',
          '代替：一般的なブックマークは[Karakeep](/ja/power-local-llm/karakeep-review)、Obsidianのノートは[Smart Connections](/ja/power-local-llm/smart-connections-review)、Windowsのフォルダは[Vow Ask Your Files](/ja/power-local-llm/vow-ask-your-files-review)。',
        ],
        note: 'いずれも2026年12月25日に確認しました。',
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Starcatは[starcat.ink](https://starcat.ink)か、[Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)（名称はStarcat for GitHub）から入手できます。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '公式サイト版',
            '入手先': '[starcat.inkのDMG](https://starcat.ink)、自動更新あり',
          },
          {
            '方法': 'Homebrew',
            '入手先': 'brew install --cask starcat（tap後）',
          },
          {
            '方法': 'Mac App Store',
            '入手先': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)、無料・アプリ内課金',
          },
          {
            '方法': '公式サイト',
            '入手先': '[starcat.ink](https://starcat.ink)',
          },
          {
            '方法': 'プライバシー',
            '入手先': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat)、MIT',
          },
        ],
        note: 'Homebrewの前に brew tap starcat-app/starcat と brew trust starcat-app/starcat を実行します。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作条件と価格',
        content: [
          '**Apple Silicon搭載のmacOS 15以降のMacとGitHubアカウントが必要で、ローカルAIにはモデルのダウンロードが要ります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'Apple Siliconのみ、macOS 15以降',
          },
          {
            '項目': 'ローカルの対話モデル',
            '情報源の記載': 'Qwen3.5 4B 4bit、約3.1 GB。[モデル一覧](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift)はメモリ目安5.5 GB',
          },
          {
            '項目': '公式サイトのPro',
            '情報源の記載': '月$3.99、年$29.99、買い切り$39.99（2台まで）',
          },
          {
            '項目': '日本のApp StoreのPro',
            '情報源の記載': '月¥500、年¥3,000、買い切り¥6,000',
          },
          {
            '項目': 'ネットワーク',
            '情報源の記載': '同期や購入に必要',
          },
        ],
        note: '価格は2026年12月25日確認。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。埋め込みと再ランクのモデルは、[AIガイド](https://starcat.mintlify.app/ai-features/configuration)によるとHugging FaceまたはModelScopeから別途ダウンロードします。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はプロジェクトの資料に基づくもので、検証はしていません。**',
        ],
        items: [
          '名前・説明・トピック・メモの検索と、埋め込みモデル設定後の意味検索。',
          '使用した箇所を引用する知識ベースチャット。',
          '確認した場合にだけ保存されるAIタグ提案。',
          'リリースのタイムライン、GitHub通知、リポジトリの健全性表示。',
          'CodexやClaude Codeがスターを検索できるコマンドラインツールとMCPサーバー（Pro）。',
          'OllamaやLM Studioなどの外部プロバイダー。こうしたローカルサーバーにもProが必要かは、確認したページでは明確ではありません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**初期設定では、タグ・メモ・知識ベースはローカルのSQLiteに、トークンとAPIキーはmacOSのキーチェーンに保存されます。**GitHubには同期のリクエストが送られます。クラウドのモデルを設定すると、質問と必要な文脈が送られ、[ポリシー](https://starcat.ink/privacy.html)によれば非公開メモが含まれる場合もあります。',
          'ほかに、初期状態でオフの任意テレメトリ、ベータのiCloud同期（オフ）、おすすめ表示などの補助サービス、開発者のAIプロキシ利用時の最長30日のIP記録が挙げられています。[EULA](https://starcat.ink/eula.html)は、消費者保護の強行規定がある場合を除き中華人民共和国法に準拠します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の説明です。PromptQuorumはコード監査も通信の確認もしていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**数百のスターがあるApple Siliconユーザー**で、保存した案件を探し直したい人。',
          '**端末上のAIを好み**、モデル用に数GB使える人。',
          '**Intel Mac、Windows、Linuxの人**は別の選択肢を検討してください。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**回答の品質。**内蔵モデルの公開ベンチマークはなく、当方でも測定していません。',
          '**実際のメモリ使用量。**5.5 GBはモデル一覧の設定値で、実測の最低値ではありません。',
          '**提供者。**ストアの販売元は俐文 龚、ライセンスはdong4j名義で、会社や特定商取引表示のページは見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[Karakeep](/ja/power-local-llm/karakeep-review)',
            '対応OS': 'Web、iOS、Android',
            '価格／ライセンス': '無料／AGPL-3.0',
            '違い': '自分で運用するブックマークとメモ',
          },
          {
            'アプリ': '[Smart Connections](/ja/power-local-llm/smart-connections-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／ソース公開型',
            '違い': 'Obsidian内の意味検索',
          },
          {
            'アプリ': '[Vow Ask Your Files](/ja/power-local-llm/vow-ask-your-files-review)',
            '対応OS': 'Windows',
            '価格／ライセンス': 'フリーミアム／非公開',
            '違い': '文書フォルダから該当箇所を引用',
          },
        ],
        note: 'GitHub Starsの同期をそのまま置き換えるものはありません。各アプリの公式ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'iPhone、iPad、Intel Macで使えますか？',
            a: '使えません。公式サイトはiPhone・iPad版のないmacOSアプリとしており、ガイドにIntel版はありません。',
          },
          {
            q: '非公開リポジトリは読まれますか？',
            a: 'プライバシーポリシーによると、サインインでは非公開リポジトリにアクセスできません。READMEによると、任意のMy Projects画面は別のGitHub App経由で非公開リポジトリにアクセスします。',
          },
          {
            q: '版をまたいでメモを移せますか？',
            a: 'ガイドによると、公式サイト版は初回起動時にApp Store版のライブラリをコピーできます。データベースの手動コピーは避け、先にバックアップしてください。',
          },
          {
            q: '2台のMacで同期できますか？',
            a: 'スターは各Macで取り込まれます。メモとタグのiCloud同期は公式サイト版のベータで、両方にProが必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'StarcatはGitHub Starsを使える状態に保つという一点に絞ったアプリで、ドキュメントによれば無料枠でも検索・メモ・端末上のAIが使えます。弱点は実用面にあります。Apple Silicon限定、データが分かれる2つの版、AIについてストア表記と資料の食い違い、広いGitHub権限です。まず版を決め、無料で試してから支払いを判断してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Starcat公式サイト](https://starcat.ink)：機能、価格、対応環境（2026年12月25日確認）。',
          '[インストールガイド](https://starcat.mintlify.app/getting-started/installation)と[プラン比較](https://starcat.mintlify.app/subscribe/plan-comparison)（2026年12月25日確認）。',
          '[GitHubリポジトリ](https://github.com/starcat-app/Starcat)：README、ライセンス、モデル一覧（2026年12月25日確認）。',
          '[プライバシーポリシー](https://starcat.ink/privacy.html)と[EULA](https://starcat.ink/eula.html)（2026年12月25日確認）。',
          '[Mac App Storeの掲載](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)（日本・米国）と[更新フィード](https://starcat.ink/appcast.xml)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Karakeepレビュー](/ja/power-local-llm/karakeep-review)：AIタグ付きの自前ブックマーク。',
          '[Smart Connectionsレビュー](/ja/power-local-llm/smart-connections-review)：Obsidian向けの意味検索。',
          '[Vow Ask Your Filesレビュー](/ja/power-local-llm/vow-ask-your-files-review)：Windowsの文書検索。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総覧。',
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
    title: 'Starcat：Mac 的 GitHub Stars 管理器',
    seoTitle: 'Starcat：Mac 的 GitHub Stars 管理器',
    intro: '[Starcat](https://starcat.ink) 是一款 macOS 应用，把你的 GitHub Stars 变成可搜索的知识库，支持笔记、标签和 AI 问答。它有 Mac App Store 版和官网版两个版本，两者不共享资料库，也不共享许可证。本文依据官网、文档、代码仓库和商店页面（2026年12月25日读取）；PromptQuorum 未安装或测试 Starcat。',
    metaDescription: 'Starcat 是面向 Apple 芯片 Mac 的 GitHub Stars 管理器和知识库，文档称其内置本地 AI 可免费使用。',
    twitterDescription: 'Starcat 是面向 Apple 芯片 Mac 的 GitHub Stars 管理器和知识库，文档称其内置本地 AI 可免费使用。',
    audience: '收藏了大量 GitHub Stars、想知道该装哪个版本、哪些功能免费、哪些数据会离开 Mac 的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat 评测',
    targetKeywords: [
      'Starcat 评测',
      'Starcat GitHub Stars 管理',
      'Starcat Mac App Store',
      'Starcat Pro 价格',
      'Starcat 本地 AI',
      'GitHub Stars 知识库',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat 是面向 Apple 芯片 Mac（macOS 15 及以上）的 GitHub Stars 管理与知识库应用。** **请在开始前选定版本：App Store 版与官网版的资料库和许可证彼此独立。**',
    quickAnswerTop: {
      zh: {
        question: '应该从 Mac App Store 还是官网安装 Starcat？',
        answer: '想用 Apple ID 付款选商店版；需要测试版或本地命令行运行环境选官网版，因为商店版的沙盒无法启动它们。',
        bullets: [
          '美国区商店的 Pro 月付和年付价格低于官网。',
          '据文档说明，内置模型上的 AI 不需要 Pro。',
          '以后换版本会从一个新的本地资料库开始。',
          '应用源代码以 MIT 许可证公开。',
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
        label: 'Starcat 是什么？',
        anchor: 'what-is-starcat',
      },
      {
        label: '安装 Starcat 之前',
        anchor: 'before-you-install',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求与价格',
        anchor: 'requirements',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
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
        label: '资料来源',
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
            text: 'Starcat 把 GitHub Stars 同步到 Mac，让你打标签、写笔记、搜索并提问。',
          },
          {
            type: 'plain-terms',
            text: '相当于收藏项目的私人资料库，还有一个依据你保存内容作答的助手。',
          },
        ],
        items: [
          '维护状态：仓库最近一次改动为2026年12月15日，最近的开发版构建为2026年12月10日，无需停更警告。',
          '稳定版本：官网版 1.9.1（2026年10月23日），Mac App Store 版 1.9.0（2026年10月12日）。',
          '免费额度：同步、搜索和笔记，最多 20 个标签、4 个智能合集、5 个版本订阅。',
          '使用云端 AI 服务需要 Pro 和自己的 API 密钥。',
          '不支持 Intel Mac、Windows、Linux、iPhone 和 iPad。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 starcat.ink、官方文档、GitHub 仓库、隐私政策和 Apple 商店页面。PromptQuorum 未运行过 Starcat，因此未评估回答质量、速度和同步表现。',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'Starcat 是什么？',
        content: [
          '**Starcat 是一款原生 macOS 应用，面向 GitHub Stars 多到书签列表管不过来的人。**它把 Stars 存入本地 SQLite 数据库，显示 README，添加标签、私人笔记和阅读状态，跟踪版本发布，并回答你加入知识库的仓库相关问题。',
          '代码位于 [starcat-app/Starcat](https://github.com/starcat-app/Starcat)；官网版的许可证发放服务不公开。仓库说明自行编译并使用自己的服务不需要 Starcat 许可证。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Starcat 之前',
        content: '**两个版本是相互独立的安装，第一次的选择日后不易更改。**',
        items: [
          '数据分开：据[安装指南](https://starcat.mintlify.app/getting-started/installation)，两个版本使用不同的数据目录，购买记录不互通。',
          '价格不同：请两边都看。[文档](https://starcat.mintlify.app/subscribe/plan-comparison)列出官网价格，并说明若有出入以购买页面为准。',
          'GitHub 权限：[隐私政策](https://starcat.ink/privacy.html)列出 read:user 和 public_repo。[GitHub 文档](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps)说明 public_repo 包含对公开仓库的读写权限。',
          '商店表述：App Store 介绍把 AI 摘要和聊天列为 Pro 功能，而[文档](https://starcat.mintlify.app/subscribe/plan-comparison)称内置模型无需 Pro。购买前请以应用内页面为准。',
          '替代选择：通用书签用 [Karakeep](/zh/power-local-llm/karakeep-review)，Obsidian 笔记用 [Smart Connections](/zh/power-local-llm/smart-connections-review)，Windows 文件夹用 [Vow Ask Your Files](/zh/power-local-llm/vow-ask-your-files-review)。',
        ],
        note: '以上内容于2026年12月25日读取。',
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可从 [starcat.ink](https://starcat.ink) 下载，或在 [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) 搜索 Starcat for GitHub。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': '官网版',
            '如何获取': '[starcat.ink 的 DMG](https://starcat.ink)，支持自动更新',
          },
          {
            '方式': 'Homebrew',
            '如何获取': 'brew install --cask starcat（先添加 tap）',
          },
          {
            '方式': 'Mac App Store',
            '如何获取': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)，免费含内购',
          },
          {
            '方式': '官网',
            '如何获取': '[starcat.ink](https://starcat.ink)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            '方式': '源代码',
            '如何获取': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat)，MIT',
          },
        ],
        note: '使用 Homebrew 前先执行 brew tap starcat-app/starcat 和 brew trust starcat-app/starcat。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求与价格',
        content: [
          '**需要 Apple 芯片、macOS 15 及以上的 Mac 和 GitHub 账号；使用本地 AI 还需下载模型。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '资料说明': '仅 Apple 芯片，macOS 15 及以上',
          },
          {
            '项目': '本地对话模型',
            '资料说明': 'Qwen3.5 4B 4bit，下载约 3.1 GB；[模型目录](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift)设定内存值 5.5 GB',
          },
          {
            '项目': '官网 Pro 价格',
            '资料说明': '每月 $3.99、每年 $29.99 或一次性 $39.99，限两台 Mac',
          },
          {
            '项目': '美国区 App Store Pro 价格',
            '资料说明': '每月 $2.99、每年 $19.99 或一次性 $39.99',
          },
          {
            '项目': '网络',
            '资料说明': '同步、发现页面和购买需要联网',
          },
        ],
        note: '价格于2026年12月25日读取。向量与重排模型需按 [AI 指南](https://starcat.mintlify.app/ai-features/configuration)另行从 Hugging Face 或 ModelScope 下载。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下来自项目文档，均未经测试。**',
        ],
        items: [
          '在名称、描述、主题和笔记中搜索；配置向量模型后支持语义搜索。',
          '知识库对话，回答附带所用段落的引用。',
          'AI 标签建议，确认后才会写入。',
          '版本时间线、GitHub 通知和仓库健康视图。',
          '命令行工具和 MCP 服务器（Pro），让 Codex 或 Claude Code 搜索你的 Stars。',
          '支持 Ollama、LM Studio 等外部服务；所读页面未明确说明这类本地服务是否也需要 Pro。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**默认情况下，标签、笔记和知识库保存在本地 SQLite，令牌和 API 密钥保存在 macOS 钥匙串。**GitHub 会收到同步请求。配置云端模型后，对方会收到问题及所需上下文，[隐私政策](https://starcat.ink/privacy.html)称其中可能包含私人笔记。',
          '政策还列出默认关闭的可选遥测、默认关闭的 iCloud 同步（测试版）、推荐等辅助服务，以及使用开发者 AI 代理时最长 30 天的 IP 记录。[最终用户许可协议](https://starcat.ink/eula.html)受中华人民共和国法律管辖，消费者保护强制性规定另有要求的除外。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发者的说明。PromptQuorum 未审计代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**收藏了数百个项目的 Apple 芯片用户**，想重新找到它们。',
          '**偏好端侧 AI**、能腾出几个 GB 放模型的人。',
          '**使用 Intel Mac、Windows 或 Linux 的用户**应另选工具。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**回答质量。**内置模型没有公开基准，我们也未测试。',
          '**实际内存占用。**5.5 GB 是模型目录中的设定值，并非实测最低要求。',
          '**发布方。**商店卖家为俐文 龚，许可证署名 dong4j；未找到公司或法律声明页面。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Karakeep](/zh/power-local-llm/karakeep-review)',
            '平台': 'Web、iOS、Android',
            '价格／许可证': '免费／AGPL-3.0',
            '主要区别': '自托管的书签与笔记',
          },
          {
            '应用': '[Smart Connections](/zh/power-local-llm/smart-connections-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／源码可见',
            '主要区别': '在 Obsidian 库内做语义搜索',
          },
          {
            '应用': '[Vow Ask Your Files](/zh/power-local-llm/vow-ask-your-files-review)',
            '平台': 'Windows',
            '价格／许可证': '免费增值／闭源',
            '主要区别': '从文档文件夹引用原文',
          },
        ],
        note: '它们都不能完全替代 GitHub Stars 同步，请以各应用官网为准。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Starcat 支持 iPhone、iPad 或 Intel Mac 吗？',
            a: '不支持。官网称它是 macOS 应用，没有 iPhone 或 iPad 版本，指南也没有 Intel 版。',
          },
          {
            q: '它会读取我的私有仓库吗？',
            a: '隐私政策称登录无法访问私有仓库。README 称可选的 My Projects 视图通过另一个 GitHub App 访问私有仓库。',
          },
          {
            q: '两个版本之间能迁移笔记吗？',
            a: '指南称官网版首次启动时可复制 App Store 版资料库；不要手动复制数据库文件，并先做备份。',
          },
          {
            q: '两台 Mac 能同步吗？',
            a: 'Stars 在每台 Mac 上分别拉取。笔记和标签的 iCloud 同步是官网版测试功能，两台都需要 Pro。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Starcat 专注做好一件事：让 GitHub Stars 保持可用；据文档，免费层已包含搜索、笔记和端侧 AI。短板很实际：仅支持 Apple 芯片、两个版本数据分离、商店对 AI 的表述与文档不一致、GitHub 权限范围较宽。先选定版本，再用免费层试用后决定是否付费。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Starcat 官网](https://starcat.ink)：功能、价格、平台（2026年12月25日读取）。',
          '[安装指南](https://starcat.mintlify.app/getting-started/installation)与[方案对比](https://starcat.mintlify.app/subscribe/plan-comparison)（2026年12月25日读取）。',
          '[GitHub 仓库](https://github.com/starcat-app/Starcat)：README、许可证、模型目录（2026年12月25日读取）。',
          '[隐私政策](https://starcat.ink/privacy.html)与[最终用户许可协议](https://starcat.ink/eula.html)（2026年12月25日读取）。',
          '[Mac App Store 页面](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)（美国区）与[更新源](https://starcat.ink/appcast.xml)（2026年12月25日读取）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Karakeep 评测](/zh/power-local-llm/karakeep-review)：带 AI 标签的自托管书签。',
          '[Smart Connections 评测](/zh/power-local-llm/smart-connections-review)：Obsidian 语义搜索。',
          '[Vow Ask Your Files 评测](/zh/power-local-llm/vow-ask-your-files-review)：Windows 文档搜索。',
          '[本地 AI 软件目录](/zh/directory)：全部本地 AI 工具。',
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
    title: 'Starcat: مدير GitHub Stars لأجهزة ماك Apple Silicon',
    seoTitle: 'Starcat: مدير GitHub Stars لأجهزة ماك Apple Silicon',
    intro: '[Starcat](https://starcat.ink) تطبيق لنظام macOS يحوّل نجومك في GitHub إلى قاعدة معرفة قابلة للبحث، مع ملاحظات ووسوم وأسئلة للذكاء الاصطناعي. له نسختان، من Mac App Store ومن الموقع، ولا تتشاركان المكتبة ولا الترخيص. تستند المراجعة إلى الموقع الرسمي والتوثيق والمستودع وصفحات المتجر كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'Starcat مدير لنجوم GitHub وقاعدة معرفة لأجهزة ماك بشريحة Apple. تقول وثائقه إن الذكاء الاصطناعي المحلي المدمج مجاني.',
    twitterDescription: 'Starcat مدير لنجوم GitHub وقاعدة معرفة لأجهزة ماك بشريحة Apple. تقول وثائقه إن الذكاء الاصطناعي المحلي المدمج مجاني.',
    audience: 'مطورون لديهم نجوم كثيرة ويريدون معرفة أي نسخة يثبّتون وما المجاني وما الذي يغادر جهاز Mac.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Starcat',
    targetKeywords: [
      'مراجعة Starcat',
      'Starcat إدارة نجوم GitHub',
      'Starcat Mac App Store',
      'سعر Starcat Pro',
      'Starcat ذكاء محلي',
      'قاعدة معرفة نجوم GitHub',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat تطبيق لإدارة نجوم GitHub وقاعدة معرفة على أجهزة Mac بمعالج Apple Silicon وmacOS 15 فأحدث.** **اختر نسخة منذ البداية: نسخة المتجر ونسخة الموقع تحتفظان بمكتبتين وترخيصين منفصلين.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تثبّت Starcat من Mac App Store أم من الموقع؟',
        answer: 'اختر المتجر للدفع بمعرّف Apple، ونسخة الموقع للإصدارات التجريبية أو بيئات سطر الأوامر المحلية التي لا يستطيع وضع الحماية في المتجر تشغيلها.',
        bullets: [
          'متجر الولايات المتحدة يعرض سعري Pro الشهري والسنوي أقل من الموقع.',
          'الذكاء على النموذج المدمج لا يحتاج Pro بحسب التوثيق.',
          'تغيير النسخة لاحقاً يبدأ مكتبة محلية جديدة.',
          'شيفرة التطبيق منشورة برخصة MIT.',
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
        label: 'ما هو Starcat؟',
        anchor: 'what-is-starcat',
      },
      {
        label: 'قبل تثبيت Starcat',
        anchor: 'before-you-install',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات والأسعار',
        anchor: 'requirements',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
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
        label: 'الخلاصة',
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
            text: 'يزامن Starcat نجومك في GitHub إلى جهاز Mac لتضيف وسوماً وملاحظات وتبحث وتسأل.',
          },
          {
            type: 'plain-terms',
            text: 'مكتبة خاصة للمشاريع التي أعجبتك، مع مساعد يجيب مما حفظته أنت.',
          },
        ],
        items: [
          'الصيانة: آخر تغيير في المستودع 15 ديسمبر 2026 وآخر إصدار تطويري 10 ديسمبر 2026، فلا حاجة لتحذير من مشروع متوقف.',
          'الإصدارات المستقرة: 1.9.1 من الموقع (23 أكتوبر 2026) و1.9.0 في Mac App Store (12 أكتوبر 2026).',
          'المجاني: المزامنة والبحث والملاحظات مع 20 وسماً و4 مجموعات ذكية و5 اشتراكات إصدارات.',
          'مزوّدو الذكاء السحابي يتطلبون Pro ومفتاح API خاصاً بك.',
          'لا دعم لأجهزة Intel ولا Windows أو Linux أو iPhone أو iPad.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى starcat.ink والتوثيق ومستودع GitHub وسياسة الخصوصية وصفحات Apple. لم يشغّل PromptQuorum التطبيق، لذا لم تُقيَّم جودة الإجابات ولا السرعة ولا المزامنة.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'ما هو Starcat؟',
        content: [
          '**Starcat تطبيق macOS أصلي لمن تجاوزت نجومه في GitHub قائمة العلامات المرجعية.** ينسخها إلى قاعدة SQLite محلية، ويعرض ملفات README، ويضيف وسوماً وملاحظات خاصة وحالة قراءة، ويتابع الإصدارات ويجيب عن المستودعات المضافة إلى قاعدته.',
          'الشيفرة في [starcat-app/Starcat](https://github.com/starcat-app/Starcat)، وخدمة تراخيص الموقع تبقى خاصة. يقول المستودع إن البناء من المصدر مع خدماتك الخاصة لا يحتاج ترخيص Starcat.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Starcat',
        content: '**النسختان تثبيتان منفصلان، فيصعب التراجع عن الاختيار الأول.**',
        items: [
          'بيانات منفصلة: وفق [دليل التثبيت](https://starcat.mintlify.app/getting-started/installation) تستخدم كل نسخة مجلد بيانات مختلفاً ولا تنتقل المشتريات.',
          'أسعار مختلفة: قارن بينهما. يذكر [التوثيق](https://starcat.mintlify.app/subscribe/plan-comparison) أسعار الموقع ويقول إن صفحة الشراء هي المرجع عند الاختلاف.',
          'صلاحية GitHub: تذكر [سياسة الخصوصية](https://starcat.ink/privacy.html) النطاقين read:user وpublic_repo. ووفق [GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) يشمل public_repo القراءة والكتابة في المستودعات العامة.',
          'نص المتجر: يعرض وصف App Store التلخيص والدردشة بالذكاء ضمن Pro، بينما يقول [التوثيق](https://starcat.mintlify.app/subscribe/plan-comparison) إن النموذج المدمج لا يحتاجه. تحقّق داخل التطبيق قبل الدفع.',
          'البدائل: [Karakeep](/ar/power-local-llm/karakeep-review) للعلامات العامة، و[Smart Connections](/ar/power-local-llm/smart-connections-review) لملاحظات Obsidian، و[Vow Ask Your Files](/ar/power-local-llm/vow-ask-your-files-review) للمجلدات على Windows.',
        ],
        note: 'قُرئت هذه النقاط في 25 ديسمبر 2026.',
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يتوفر Starcat على [starcat.ink](https://starcat.ink) وفي [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) باسم Starcat for GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'نسخة الموقع',
            'طريقة الحصول': '[ملف DMG من starcat.ink](https://starcat.ink)، تحدّث نفسها',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': 'brew install --cask starcat بعد إضافة المصدر',
          },
          {
            'الخيار': 'Mac App Store',
            'طريقة الحصول': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)، مجاني مع مشتريات',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[starcat.ink](https://starcat.ink)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            'الخيار': 'الشيفرة',
            'طريقة الحصول': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat)، MIT',
          },
        ],
        note: 'قبل Homebrew نفّذ: brew tap starcat-app/starcat ثم brew trust starcat-app/starcat.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات والأسعار',
        content: [
          '**تحتاج جهاز Mac بمعالج Apple Silicon وmacOS 15 فأحدث وحساب GitHub، وللذكاء المحلي تنزيل نموذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'الجهاز',
            'ما تقوله المصادر': 'Apple Silicon فقط، macOS 15 فأحدث',
          },
          {
            'البند': 'نموذج الدردشة المحلي',
            'ما تقوله المصادر': 'Qwen3.5 4B 4bit، نحو 3.1 GB؛ و[الفهرس](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift) يحدد 5.5 GB ذاكرة',
          },
          {
            'البند': 'سعر Pro في الموقع',
            'ما تقوله المصادر': '$3.99 شهرياً أو $29.99 سنوياً أو $39.99 مرة واحدة، لجهازين',
          },
          {
            'البند': 'سعر Pro في متجر أمريكا',
            'ما تقوله المصادر': '$2.99 شهرياً أو $19.99 سنوياً أو $39.99 مرة واحدة',
          },
          {
            'البند': 'الشبكة',
            'ما تقوله المصادر': 'لازمة للمزامنة والشراء',
          },
        ],
        note: 'قُرئت الأسعار في 25 ديسمبر 2026، وقد تختلف حسب السوق. نماذج التضمين وإعادة الترتيب تنزيلات منفصلة من Hugging Face أو ModelScope وفق [دليل الذكاء](https://starcat.mintlify.app/ai-features/configuration).',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**القائمة من توثيق المشروع، ولم يُختبر أي منها.**',
        ],
        items: [
          'بحث في الأسماء والأوصاف والمواضيع والملاحظات، وبحث دلالي بعد ضبط نموذج تضمين.',
          'دردشة مع قاعدة المعرفة تستشهد بالمقاطع المستخدمة.',
          'اقتراح وسوم بالذكاء لا يُحفظ إلا بعد موافقتك.',
          'خط زمني للإصدارات وإشعارات GitHub وعروض لصحة المستودعات.',
          'أداة سطر أوامر وخادم MCP (ضمن Pro) ليبحث Codex أو Claude Code في نجومك.',
          'مزوّدون خارجيون مثل Ollama وLM Studio. لا توضح الصفحات المقروءة إن كان خادم محلي كهذا يحتاج Pro أيضاً.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى الوسوم والملاحظات وقاعدة المعرفة افتراضياً في SQLite محلي، والرموز ومفاتيح API في Keychain.** يتلقى GitHub طلبات المزامنة. ويتلقى النموذج السحابي الذي تضبطه سؤالك والسياق اللازم، وقد يشمل بحسب [السياسة](https://starcat.ink/privacy.html) ملاحظاتك الخاصة.',
          'وتذكر أيضاً قياساً اختيارياً معطّلاً افتراضياً، ومزامنة iCloud تجريبية معطّلة، وخدمات مساندة مثل التوصيات، وتسجيل عنوان IP حتى 30 يوماً عند استخدام وكيل الذكاء التابع للمطور. تخضع [اتفاقية المستخدم](https://starcat.ink/eula.html) لقانون جمهورية الصين الشعبية ما لم يفرض قانون حماية المستهلك الإلزامي غير ذلك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطور. لم يدقق PromptQuorum الشيفرة ولم يفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Apple Silicon أصحاب مئات النجوم** الراغبون في استعادة المشاريع المحفوظة.',
          '**من يفضّل الذكاء على جهازه** ويملك بضعة غيغابايت للنماذج.',
          '**مستخدمو Intel أو Windows أو Linux** عليهم البحث عن بديل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الإجابات.** لا يوجد قياس منشور للنموذج المدمج ولم نُجرِ أي قياس.',
          '**الذاكرة عملياً.** رقم 5.5 GB إعداد في الفهرس لا حدّ أدنى مجرّب.',
          '**الناشر.** البائع في المتجر 俐文 龚 والرخصة تحمل اسم dong4j، ولم نجد شركة أو صفحة قانونية.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق',
        ],
        rows: [
          {
            'التطبيق': '[Karakeep](/ar/power-local-llm/karakeep-review)',
            'المنصات': 'الويب وiOS وAndroid',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق': 'علامات وملاحظات تستضيفها بنفسك',
          },
          {
            'التطبيق': '[Smart Connections](/ar/power-local-llm/smart-connections-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / مصدر متاح',
            'الفرق': 'بحث دلالي داخل Obsidian',
          },
          {
            'التطبيق': '[Vow Ask Your Files](/ar/power-local-llm/vow-ask-your-files-review)',
            'المنصات': 'Windows',
            'السعر / الرخصة': 'مجاني جزئياً / مغلق',
            'الفرق': 'يقتبس من مجلد مستنداتك',
          },
        ],
        note: 'لا يحل أي منها محل مزامنة نجوم GitHub تماماً. راجع صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Starcat على iPhone أو iPad أو Mac بمعالج Intel؟',
            a: 'لا. يصفه الموقع بأنه تطبيق macOS دون نسخة للهاتف أو اللوحي، ولا يذكر الدليل نسخة Intel.',
          },
          {
            q: 'هل يقرأ مستودعاتي الخاصة؟',
            a: 'تقول سياسة الخصوصية إن تسجيل الدخول لا يصل إلى المستودعات الخاصة. ويقول README إن عرض My Projects الاختياري يصل للخاصة عبر GitHub App منفصل.',
          },
          {
            q: 'هل تنتقل الملاحظات بين النسختين؟',
            a: 'وفق الدليل تستطيع نسخة الموقع نسخ مكتبة المتجر عند أول تشغيل. لا تنسخ قاعدة البيانات يدوياً وخذ نسخة احتياطية.',
          },
          {
            q: 'هل تتم المزامنة بين جهازين؟',
            a: 'تُجلب النجوم على كل جهاز. أما مزامنة الملاحظات والوسوم عبر iCloud فتجريبية في نسخة الموقع وتتطلب Pro على الجهازين.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يركّز Starcat على مهمة واحدة هي إبقاء نجوم GitHub قابلة للاستفادة، والطبقة المجانية تشمل بحسب التوثيق البحث والملاحظات والذكاء على الجهاز. نقاط الضعف عملية: Apple Silicon فقط، ونسختان ببيانات منفصلة، ونص متجر يختلف عن التوثيق بشأن الذكاء، وصلاحية GitHub واسعة. اختر النسخة أولاً ثم جرّب المجاني قبل الدفع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Starcat](https://starcat.ink): الميزات والأسعار والمنصات، قُرئ في 25 ديسمبر 2026.',
          '[دليل التثبيت](https://starcat.mintlify.app/getting-started/installation) و[مقارنة الخطط](https://starcat.mintlify.app/subscribe/plan-comparison)، قُرئا في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/starcat-app/Starcat): README والرخصة وفهرس النماذج، قُرئ في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://starcat.ink/privacy.html) و[اتفاقية المستخدم](https://starcat.ink/eula.html)، قُرئتا في 25 ديسمبر 2026.',
          '[صفحة Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12) (الولايات المتحدة) و[تغذية التحديثات](https://starcat.ink/appcast.xml)، قُرئتا في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Karakeep](/ar/power-local-llm/karakeep-review): علامات ذاتية الاستضافة بوسوم ذكية.',
          '[مراجعة Smart Connections](/ar/power-local-llm/smart-connections-review): بحث دلالي في Obsidian.',
          '[مراجعة Vow Ask Your Files](/ar/power-local-llm/vow-ask-your-files-review): بحث المستندات على Windows.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): جميع أدوات الذكاء المحلي.',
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
    title: 'Starcat: Mac용 GitHub Stars 관리',
    seoTitle: 'Starcat: Mac용 GitHub Stars 관리',
    intro: '[Starcat](https://starcat.ink)은 GitHub Stars를 메모, 태그, AI 질문이 가능한 검색형 지식 베이스로 바꾸는 macOS 앱입니다. Mac App Store 버전과 공식 사이트 버전이 있으며 라이브러리와 라이선스를 공유하지 않습니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 저장소, 스토어 정보를 근거로 하며 PromptQuorum은 Starcat을 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Starcat은 Apple Silicon Mac용 GitHub Stars 관리 도구이자 지식 베이스입니다. 문서에 따르면 내장 로컬 AI는 무료로 쓸 수 있습니다.',
    twitterDescription: 'Starcat은 Apple Silicon Mac용 GitHub Stars 관리 도구이자 지식 베이스입니다. 문서에 따르면 내장 로컬 AI는 무료로 쓸 수 있습니다.',
    audience: 'GitHub Stars가 많아 어떤 버전을 설치할지, 무엇이 무료인지, 무엇이 Mac 밖으로 나가는지 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Starcat 리뷰',
    targetKeywords: [
      'Starcat 리뷰',
      'Starcat GitHub Stars 관리',
      'Starcat Mac App Store',
      'Starcat Pro 가격',
      'Starcat 로컬 AI',
      'GitHub Stars 지식 베이스',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Starcat은 macOS 15 이상의 Apple Silicon Mac용 GitHub Stars 관리 및 지식 베이스 앱입니다.** **App Store 버전과 사이트 버전은 데이터와 라이선스가 분리되므로 처음에 하나를 고르십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Starcat은 Mac App Store와 공식 사이트 중 어디에서 설치해야 합니까?',
        answer: 'Apple ID로 결제하려면 스토어 버전을, 베타나 로컬 명령줄 런타임이 필요하면 사이트 버전을 선택하십시오. 스토어 샌드박스는 이를 실행할 수 없습니다.',
        bullets: [
          '한국 스토어는 Pro 가격을 원화로 표시합니다.',
          '문서에 따르면 내장 모델 AI는 Pro가 필요 없습니다.',
          '나중에 버전을 바꾸면 새 라이브러리로 시작합니다.',
          '앱 소스 코드는 MIT 라이선스로 공개됩니다.',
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
        label: 'Starcat이란',
        anchor: 'what-is-starcat',
      },
      {
        label: 'Starcat 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항과 가격',
        anchor: 'requirements',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 점',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '총평',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '함께 읽기',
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
            text: 'Starcat은 GitHub Stars를 Mac에 동기화해 태그, 메모, 검색, 질문을 할 수 있게 합니다.',
          },
          {
            type: 'plain-terms',
            text: '스타를 누른 프로젝트를 위한 개인 서재이며, 저장한 내용으로 답하는 도우미가 있습니다.',
          },
        ],
        items: [
          '유지 관리: 저장소의 최근 변경은 2026년 12월 15일, 최근 개발 빌드는 2026년 12월 10일이라 방치 경고 대상이 아닙니다.',
          '안정 버전: 사이트 1.9.1(2026년 10월 23일), Mac App Store 1.9.0(2026년 10월 12일).',
          '무료 범위: 동기화, 검색, 메모와 태그 20개, 스마트 컬렉션 4개, 릴리스 구독 5개.',
          '클라우드 AI 제공자는 Pro와 본인 API 키가 필요합니다.',
          'Intel Mac, Windows, Linux, iPhone, iPad는 지원하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'starcat.ink, 공식 문서, GitHub 저장소, 개인정보 처리방침, Apple 스토어 정보를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 답변 품질, 속도, 동기화는 평가하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-starcat',
        title: 'Starcat이란',
        content: [
          '**Starcat은 GitHub Stars가 북마크 목록 수준을 넘어선 사용자를 위한 네이티브 macOS 앱입니다.** 스타를 로컬 SQLite에 가져와 README를 보여 주고 태그, 비공개 메모, 읽기 상태를 붙이며 릴리스를 추적하고 지식 베이스에 넣은 저장소에 대해 답합니다.',
          '코드는 [starcat-app/Starcat](https://github.com/starcat-app/Starcat)에 있고 사이트 라이선스 발급 서비스는 비공개입니다. 저장소에 따르면 직접 빌드해 자체 서비스를 쓰면 Starcat 라이선스가 필요 없습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Starcat 설치 전 확인',
        content: '**두 버전은 별개의 설치이므로 첫 선택을 되돌리기 어렵습니다.**',
        items: [
          '데이터 분리: [설치 가이드](https://starcat.mintlify.app/getting-started/installation)에 따르면 두 버전은 데이터 폴더가 다르고 구매도 옮겨지지 않습니다.',
          '가격 차이: 양쪽을 확인하십시오. [문서](https://starcat.mintlify.app/subscribe/plan-comparison)는 사이트 가격을 안내하며 다를 때는 구매 화면이 우선이라고 합니다.',
          'GitHub 권한: [개인정보 처리방침](https://starcat.ink/privacy.html)은 read:user와 public_repo를 명시합니다. [GitHub 설명](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps)상 public_repo에는 공개 저장소 읽기와 쓰기가 포함됩니다.',
          '스토어 표기: App Store 설명은 AI 요약과 채팅을 Pro 기능으로, [문서](https://starcat.mintlify.app/subscribe/plan-comparison)는 내장 모델은 Pro가 필요 없다고 합니다. 결제 전에 앱 화면을 확인하십시오.',
          '대안: 일반 북마크는 [Karakeep](/ko/power-local-llm/karakeep-review), Obsidian 노트는 [Smart Connections](/ko/power-local-llm/smart-connections-review), Windows 폴더는 [Vow Ask Your Files](/ko/power-local-llm/vow-ask-your-files-review).',
        ],
        note: '2026년 12월 25일에 확인했습니다.',
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**[starcat.ink](https://starcat.ink) 또는 [Mac App Store](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)(이름: Starcat for GitHub)에서 받을 수 있습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': '사이트 버전',
            '받는 곳': '[starcat.ink의 DMG](https://starcat.ink), 자동 업데이트',
          },
          {
            '방법': 'Homebrew',
            '받는 곳': 'brew install --cask starcat (tap 추가 후)',
          },
          {
            '방법': 'Mac App Store',
            '받는 곳': '[Starcat for GitHub](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12), 무료·앱 내 구매',
          },
          {
            '방법': '공식 사이트',
            '받는 곳': '[starcat.ink](https://starcat.ink)',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 곳': '[starcat.ink/privacy](https://starcat.ink/privacy.html)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[github.com/starcat-app/Starcat](https://github.com/starcat-app/Starcat), MIT',
          },
        ],
        note: 'Homebrew 전에 brew tap starcat-app/starcat 과 brew trust starcat-app/starcat 을 실행합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항과 가격',
        content: [
          '**macOS 15 이상의 Apple Silicon Mac과 GitHub 계정이 필요하며, 로컬 AI에는 모델 다운로드가 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처 내용': 'Apple Silicon 전용, macOS 15 이상',
          },
          {
            '항목': '로컬 채팅 모델',
            '출처 내용': 'Qwen3.5 4B 4bit, 약 3.1 GB; [모델 목록](https://github.com/starcat-app/Starcat/blob/main/Starcat/Features/AI/LocalAI/LocalAIModelCatalog.swift)의 메모리 값 5.5 GB',
          },
          {
            '항목': '사이트 Pro 가격',
            '출처 내용': '월 $3.99, 연 $29.99, 평생 $39.99 (Mac 2대)',
          },
          {
            '항목': '한국 App Store Pro 가격',
            '출처 내용': '월 ₩4,400, 연 ₩33,000, 평생 ₩66,000',
          },
          {
            '항목': '네트워크',
            '출처 내용': '동기화와 구매에 필요',
          },
        ],
        note: '가격은 2026년 12월 25일 확인. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 임베딩·재정렬 모델은 [AI 가이드](https://starcat.mintlify.app/ai-features/configuration)에 따라 Hugging Face 또는 ModelScope에서 따로 받습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래는 프로젝트 문서의 내용이며 시험하지 않았습니다.**',
        ],
        items: [
          '이름, 설명, 주제, 메모 검색과 임베딩 모델 설정 후 의미 검색.',
          '사용한 구절을 인용하는 지식 베이스 채팅.',
          '확인해야만 저장되는 AI 태그 제안.',
          '릴리스 타임라인, GitHub 알림, 저장소 상태 보기.',
          'Codex나 Claude Code가 스타를 검색하는 명령줄 도구와 MCP 서버(Pro).',
          'Ollama, LM Studio 등 외부 제공자. 이런 로컬 서버에도 Pro가 필요한지는 확인한 페이지에 분명하지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**기본적으로 태그, 메모, 지식 베이스는 로컬 SQLite에, 토큰과 API 키는 macOS 키체인에 저장됩니다.** GitHub에는 동기화 요청이 갑니다. 클라우드 모델을 설정하면 질문과 필요한 문맥이 전달되며, [방침](https://starcat.ink/privacy.html)에 따르면 비공개 메모가 포함될 수 있습니다.',
          '또한 기본 꺼짐인 선택적 원격 측정, 기본 꺼짐인 베타 iCloud 동기화, 추천 같은 보조 서비스, 개발자 AI 프록시 이용 시 최대 30일의 IP 기록이 안내됩니다. [최종 사용자 계약](https://starcat.ink/eula.html)은 강행 소비자 보호법이 달리 정하지 않는 한 중화인민공화국 법을 따릅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발자의 설명입니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**스타가 수백 개인 Apple Silicon 사용자**로 저장한 프로젝트를 다시 찾고 싶은 분.',
          '**기기 내 AI를 선호**하고 모델에 몇 GB를 쓸 수 있는 분.',
          '**Intel Mac, Windows, Linux 사용자**는 다른 도구를 찾아야 합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**답변 품질.** 내장 모델의 공개 벤치마크가 없고 직접 측정하지도 않았습니다.',
          '**실제 메모리.** 5.5 GB는 목록의 설정값이며 시험한 최소치가 아닙니다.',
          '**배포 주체.** 스토어 판매자는 俐文 龚, 라이선스 명의는 dong4j이며 회사나 법적 고지 페이지는 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '차이',
        ],
        rows: [
          {
            '앱': '[Karakeep](/ko/power-local-llm/karakeep-review)',
            '플랫폼': 'Web, iOS, Android',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '차이': '직접 호스팅하는 북마크와 메모',
          },
          {
            '앱': '[Smart Connections](/ko/power-local-llm/smart-connections-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 소스 공개형',
            '차이': 'Obsidian 안의 의미 검색',
          },
          {
            '앱': '[Vow Ask Your Files](/ko/power-local-llm/vow-ask-your-files-review)',
            '플랫폼': 'Windows',
            '가격 / 라이선스': '부분 유료 / 비공개',
            '차이': '문서 폴더의 구절 인용',
          },
        ],
        note: 'GitHub Stars 동기화를 그대로 대체하는 앱은 없습니다. 각 앱의 공식 페이지를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'iPhone, iPad, Intel Mac에서 쓸 수 있습니까?',
            a: '없습니다. 사이트는 iPhone·iPad 버전이 없는 macOS 앱이라고 하며 가이드에도 Intel 빌드가 없습니다.',
          },
          {
            q: '비공개 저장소도 읽습니까?',
            a: '개인정보 처리방침에 따르면 로그인으로는 비공개 저장소에 접근할 수 없습니다. README에 따르면 선택 기능인 My Projects는 별도 GitHub App으로 비공개 저장소에 접근합니다.',
          },
          {
            q: '두 버전 사이에 메모를 옮길 수 있습니까?',
            a: '가이드에 따르면 사이트 버전은 첫 실행 때 App Store 라이브러리를 복사할 수 있습니다. 데이터베이스를 수동 복사하지 말고 먼저 백업하십시오.',
          },
          {
            q: 'Mac 두 대가 동기화됩니까?',
            a: '스타는 각 Mac에서 가져옵니다. 메모와 태그의 iCloud 동기화는 사이트 버전 베타이며 두 대 모두 Pro가 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Starcat은 GitHub Stars를 계속 쓸 수 있게 하는 한 가지 일에 집중하며, 문서에 따르면 무료 범위에도 검색, 메모, 기기 내 AI가 포함됩니다. 약점은 실용적인 부분입니다. Apple Silicon 전용, 데이터가 나뉜 두 버전, AI에 관한 스토어 설명과 문서의 차이, 넓은 GitHub 권한입니다. 버전을 먼저 정하고 무료로 써 본 뒤 결제를 판단하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Starcat 공식 사이트](https://starcat.ink): 기능, 가격, 플랫폼, 2026년 12월 25일 확인.',
          '[설치 가이드](https://starcat.mintlify.app/getting-started/installation)와 [요금제 비교](https://starcat.mintlify.app/subscribe/plan-comparison), 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/starcat-app/Starcat): README, 라이선스, 모델 목록, 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://starcat.ink/privacy.html)과 [최종 사용자 계약](https://starcat.ink/eula.html), 2026년 12월 25일 확인.',
          '[Mac App Store 페이지](https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12)(한국·미국)와 [업데이트 피드](https://starcat.ink/appcast.xml), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Karakeep 리뷰](/ko/power-local-llm/karakeep-review): AI 태그를 붙이는 자체 호스팅 북마크.',
          '[Smart Connections 리뷰](/ko/power-local-llm/smart-connections-review): Obsidian 의미 검색.',
          '[Vow Ask Your Files 리뷰](/ko/power-local-llm/vow-ask-your-files-review): Windows 문서 검색.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체.',
        ],
      },
    },
  },
}
