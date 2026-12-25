// Frontman Review: open-source browser-based coding agent and WordPress editor (Boilerplate Ventures UG, Berlin)
// Slug: frontman-review
// Companion to: cline-review, kilo-code-review, opencode-review
// Sources (all read 2026-12-25, no hands-on testing): frontman.sh (home, pricing, terms, privacy, impressum, docs, /vs/v0/),
// github.com/frontman-ai/frontman (README, CHANGELOG, LICENSE files, public_url.ex, custom_provider.ex, providers.ex, release v6.0.0).
// Fact file: docs/name-search-facts/frontman.md. Vendor bills in EUR, so no storefront currency research.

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
    originalSource: 'https://frontman.sh',
    nugget: {
      angle: 'Localhost model servers are refused',
      fact: 'The custom OpenAI-compatible provider check in the Frontman server rejects localhost, .local and private network addresses, while the comparison pages of the maker mention local models.',
      sourceUrl: 'https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-en.webp',
    title: 'Frontman Review: Localhost Model Servers Are Refused',
    seoTitle: 'Frontman Review: Localhost Model Servers Are Refused',
    intro: 'Frontman is a source-available AI coding agent that runs in your browser and edits Next.js, Astro and Vite projects or a WordPress site. The hosted service is operated by Boilerplate Ventures UG in Berlin. This review is based on the project website, its repository and source code, the pricing page and the legal pages, read on 25 December 2026; PromptQuorum has not installed or tested Frontman.',
    metaDescription: 'Frontman\'s server code, as we read it, refuses localhost model addresses. Hosted Pro, for businesses only, costs €15 per seat a month plus VAT.',
    twitterDescription: 'Frontman review: what to know before you point it at a local model, how the hosted service works, and what it costs.',
    audience: 'Developers, designers and WordPress owners who want to know whether Frontman can use a model on their own machine, what it sends to a server and what it costs.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Frontman review',
    targetKeywords: [
      'frontman review',
      'frontman ai',
      'frontman sh',
      'frontman local model',
      'frontman ollama',
      'frontman wordpress ai editor',
      'frontman self hosted',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman is an AI agent that changes your web app or WordPress site from the browser.** **The catch for local AI users: its custom model providers must have a public address, so a model server on localhost was rejected by the server code we read on 25 December 2026.**',
    quickAnswerTop: {
      en: {
        question: 'Can Frontman use a local AI model on your own computer?',
        answer: 'Not through a localhost address. The source code we read on 25 December 2026 checks every custom OpenAI-compatible provider and rejects localhost, .local names and private network ranges. The maker\'s comparison pages do mention local models, so ask before you rely on it.',
        bullets: [
          'The hosted service needs a GitHub or Google sign-in.',
          'Latest release: 6.0.0, dated 9 December 2026.',
          'File tools run next to your app; the agent loop runs on a Frontman server.',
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
        label: 'Local Models',
        anchor: 'local-models',
      },
      {
        label: 'What Is Frontman?',
        anchor: 'what-is-frontman',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'data-flow',
      },
      {
        label: 'Price and License',
        anchor: 'pricing-license',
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
            text: 'Frontman puts a chat panel next to your running site and turns plain-language requests into source code or WordPress changes.',
          },
          {
            type: 'plain-terms',
            text: 'You click an element, describe the change, and an AI model that you connect yourself does the editing through Frontman.',
          },
        ],
        items: [
          'Cost: five free uses per account, then a paid hosted plan or your own server.',
          'Audience: the terms offer paid hosted subscriptions to businesses and professionals only, not to consumers.',
          'WordPress: changes are written to the connected installation, so a live site can change at once.',
          'Secrets: the documentation says .env files inside the source root are not excluded from the file tools.',
          'Maintenance: actively released, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Frontman. Statements about behaviour come from its documentation and source code.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Not said up front.** A model on your own machine is not reachable through localhost. See [Local Models](#local-models).',
          '**Requirements.** Next.js 15.5 or 16, Astro 5 to 7 (Node.js 22.19 or newer), Vite 5 or newer, or WordPress 6.0 with PHP 7.4.',
          '**Open reports.** The issue tracker listed open bug reports, among them one titled "OAuth sign-in stuck on Loading" (number 1333). These are reports, not our findings.',
          '**Reason for care.** The agent can edit files under your source root and, in WordPress, delete or change content. Use staging and keep backups.',
          '**Alternatives.** If the model must run on your own computer, compare the agents [below](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models: What the Code and the Website Say',
        content: [
          '**Frontman uses a bring-your-own-model design: you connect a provider account, an API key or a custom OpenAI-compatible endpoint.** The changelog added custom providers in version 5.0.0 and describes them as "publicly reachable".',
          'In the repository we read, the custom provider address is validated by a module called PublicURL. It rejects "localhost", names ending in .local, .internal or .localhost, and private IP ranges such as 127.x, 10.x and 192.168.x. We found no setting that switches this check off, and the same code ships in the server you would host yourself.',
          'The maker\'s [comparison page with v0](https://frontman.sh/vs/v0/) says Frontman works offline with a local LLM if the model and all required services run locally, and it mentions local models for self-hosting. We could not match that with the address check. A self-hoster can change the code under its licence, and a model published on a public address would pass the check, but then the traffic no longer stays on your machine.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'What Is Frontman?',
        content: [
          '**Frontman has three parts: a browser panel, an integration inside your project or WordPress site, and a server that runs the agent loop.** The integration gives the agent the live page, computed CSS, routes and logs, so you can click an element and ask for a change instead of naming a file.',
          'By default the server is the hosted one at api.frontman.sh. The repository also contains the server so you can run it yourself. For WordPress, the plugin can alternatively connect an external assistant such as ChatGPT or Claude through a hosted MCP endpoint, in which case that assistant supplies the model.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The JavaScript integrations are installed with one command in a terminal; the WordPress plugin is installed from the plugin directory.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Next.js',
            'How to get it': 'npx @frontman-ai/nextjs install',
          },
          {
            Option: 'Astro',
            'How to get it': 'npx astro add @frontman-ai/astro',
          },
          {
            Option: 'Vite',
            'How to get it': 'npx @frontman-ai/vite install',
          },
          {
            Option: 'WordPress',
            'How to get it': '[Plugin directory](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            Option: 'Website',
            'How to get it': '[frontman.sh](https://frontman.sh)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub repository](https://github.com/frontman-ai/frontman)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'The current release is 6.0.0, published on 9 December 2026 on [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'Data Flow and Privacy',
        content: [
          '**With the hosted service, prompts, code context, screenshots, logs and results pass through Frontman servers to the AI provider you choose.** The privacy policy says hosting is primarily in the European Union, saved credentials are encrypted on the server, and customer content is not used to train models.',
          'Task history is kept until you delete it, and backups may keep deleted data for up to three months. The policy names Heap for product analytics, Sentry for error monitoring and, on the public website, Google Analytics after consent.',
          'Self-hosting moves the server to your infrastructure, but the documentation says the supplied production setup still sends server errors to the Sentry project of Frontman, and sign-in needs a WorkOS account.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements from the privacy policy and documentation, not audit results. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'Price and License',
        content: [
          '**The pricing page lists five free uses with no card, then Frontman Pro at €15 per seat a month or €150 a year, excluding VAT.** A 7-day trial needs a credit card and turns into a paid plan unless you cancel. Model usage is billed separately by your AI provider.',
          'The licence is split: Apache 2.0 for the client and JavaScript libraries, GPL-2.0-or-later for the WordPress plugin, and AGPL-3.0 for the server, with additional AI terms that restrict AI training and AI-assisted copying. Read the licence files before building on the server; this is not legal advice.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Teams that want designers or marketers to make small interface changes** that a developer then reviews and deploys.',
          '**WordPress administrators** who work with Gutenberg or Elementor, keep backups and test risky changes on staging.',
          '**Developers who already pay an AI provider** and accept that requests leave their computer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Edit quality.** PromptQuorum ran no tasks and found no independent benchmark.',
          '**Local or offline use.** We did not run a self-hosted server with a local model.',
          '**Self-hosting effort.** The documentation gives no sizing figures and describes no complete Docker Compose production stack.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        content: [
          '**These coding agents document support for local models, which makes them worth comparing if your model must stay on your computer.**',
        ],
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Cline](/power-local-llm/cline-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'VS Code and JetBrains; connects to Ollama',
          },
          {
            Tool: '[Kilo Code](/power-local-llm/kilo-code-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Editor and terminal agent with autocomplete',
          },
          {
            Tool: '[OpenCode](/power-local-llm/opencode-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Terminal agent that supports local models',
          },
        ],
        note: 'Check current price and features on each tool page. None was tested against Frontman.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Frontman work with a production website?',
            a: 'The JavaScript integrations are meant for the development server, and Frontman does not deploy code. The WordPress plugin is different: it writes to whichever installation you connect.',
          },
          {
            q: 'Can I use my ChatGPT or Claude subscription?',
            a: 'The documentation lists account connections for OpenAI and for eligible Anthropic Claude Pro or Max accounts. Provider limits and terms still apply.',
          },
          {
            q: 'Who is behind Frontman?',
            a: 'The imprint names Boilerplate Ventures UG (haftungsbeschränkt) in Berlin, Germany, as the company responsible for the site.',
          },
          {
            q: 'Is Frontman open source?',
            a: 'The repository is public, with different licences per part. The server carries extra AI-related terms on top of the AGPL, so check them for your use.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Frontman is a focused idea with active releases: change what you see in the browser and get a reviewable edit. It suits businesses that are comfortable with a cloud model and a hosted or self-run server. If your requirement is a model running on your own computer, choose another tool or confirm with the maker first, because the server code we read rejects local addresses.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Frontman website](https://frontman.sh) — product description, checked 25 December 2026.',
          '[GitHub repository](https://github.com/frontman-ai/frontman) — README, changelog, licences and release 6.0.0, checked 25 December 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — address check for custom providers, checked 25 December 2026.',
          '[Frontman vs v0](https://frontman.sh/vs/v0/) — the statements about local models, checked 25 December 2026.',
          '[Self-hosting guide](https://frontman.sh/docs/reference/self-hosting/) — requirements and telemetry, checked 25 December 2026.',
          '[Documentation: limitations](https://frontman.sh/docs/using/limitations/) — file access, .env and symlinks, read 25 December 2026.',
          '[Pricing](https://frontman.sh/pricing/) — plans and trial, checked 25 December 2026.',
          '[Terms of Use](https://frontman.sh/terms/) — dated 7 October 2026.',
          '[Privacy Policy](https://frontman.sh/privacy/) — dated 5 May 2026.',
          '[Impressum](https://frontman.sh/impressum/) — company details.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cline Review](/power-local-llm/cline-review) — an open-source agent for VS Code and JetBrains.',
          '[Kilo Code Review](/power-local-llm/kilo-code-review) — a coding agent for editor and terminal.',
          '[OpenCode Review](/power-local-llm/opencode-review) — a terminal coding agent with local model support.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Frontman Review: Localhost Model Servers Are Refused',
      description: 'Frontman\'s server code, as we read it, refuses localhost model addresses. Hosted Pro, for businesses only, costs €15 per seat a month plus VAT.',
      url: 'https://www.promptquorum.com/power-local-llm/frontman-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Web developers and site owners evaluating an AI editing agent',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Frontman',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agent',
        },
        {
          '@type': 'Thing',
          name: 'Local AI models',
        },
        {
          '@type': 'Thing',
          name: 'WordPress',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/frontman-review',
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
          name: 'Frontman Review',
          item: 'https://www.promptquorum.com/power-local-llm/frontman-review',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-de.webp',
    title: 'Frontman Test: Modellserver auf localhost abgelehnt',
    seoTitle: 'Frontman Test: Modellserver auf localhost abgelehnt',
    intro: 'Frontman ist ein quelloffen einsehbarer KI-Coding-Agent, der im Browser läuft und Projekte mit Next.js, Astro und Vite oder eine WordPress-Seite bearbeitet. Den gehosteten Dienst betreibt die Boilerplate Ventures UG in Berlin. Dieser Test stützt sich auf Website, Repository und Quellcode, Preisseite und Rechtstexte, gelesen am 25. Dezember 2026; PromptQuorum hat Frontman weder installiert noch getestet.',
    metaDescription: 'Der gelesene Servercode von Frontman lehnt localhost-Modelladressen ab. Der gehostete Pro-Tarif, nur für Geschäftskunden, kostet 15 € pro Platz und Monat.',
    twitterDescription: 'Frontman im Check: Was Sie wissen sollten, bevor Sie ein lokales Modell anbinden, wie der gehostete Dienst arbeitet und was er kostet.',
    audience: 'Entwickler, Designer und WordPress-Betreiber, die wissen möchten, ob Frontman ein Modell auf dem eigenen Rechner nutzen kann, was an einen Server geht und was es kostet.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Frontman Test',
    targetKeywords: [
      'frontman test',
      'frontman ki',
      'frontman sh',
      'frontman lokales modell',
      'frontman ollama',
      'frontman wordpress ki editor',
      'frontman selbst hosten',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman ist ein KI-Agent, der Ihre Web-App oder WordPress-Seite vom Browser aus ändert.** **Der Haken für lokale KI: Eigene Modellanbieter brauchen eine öffentliche Adresse, ein Modellserver auf localhost wurde im Servercode abgelehnt, den wir am 25. Dezember 2026 gelesen haben.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Frontman eine lokale KI auf Ihrem eigenen Rechner nutzen?',
        answer: 'Nicht über eine localhost-Adresse. Der am 25. Dezember 2026 gelesene Quellcode prüft jeden eigenen OpenAI-kompatiblen Anbieter und weist localhost, .local-Namen und private Netzbereiche zurück. Die Vergleichsseiten des Herstellers erwähnen lokale Modelle durchaus; fragen Sie daher nach, bevor Sie sich darauf verlassen.',
        bullets: [
          'Der gehostete Dienst verlangt eine Anmeldung mit GitHub oder Google.',
          'Aktuelle Version: 6.0.0 vom 9. Dezember 2026.',
          'Die Dateiwerkzeuge laufen bei Ihrer App, die Agentenschleife auf einem Frontman-Server.',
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
        label: 'Lokale Modelle',
        anchor: 'local-models',
      },
      {
        label: 'Was ist Frontman?',
        anchor: 'what-is-frontman',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'data-flow',
      },
      {
        label: 'Preis und Lizenz',
        anchor: 'pricing-license',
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
        label: 'Wettbewerber und Alternativen',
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
            text: 'Frontman stellt ein Chatfenster neben Ihre laufende Website und setzt Wünsche in normaler Sprache in Quellcode- oder WordPress-Änderungen um.',
          },
          {
            type: 'plain-terms',
            text: 'Sie klicken auf ein Element, beschreiben die Änderung, und ein von Ihnen angebundenes KI-Modell nimmt sie über Frontman vor.',
          },
        ],
        items: [
          'Kosten: fünf kostenlose Nutzungen je Konto, danach ein kostenpflichtiger Tarif oder ein eigener Server.',
          'Zielgruppe: Laut Nutzungsbedingungen gibt es kostenpflichtige Abos nur für Unternehmen und beruflich Tätige, nicht für Verbraucher.',
          'WordPress: Änderungen werden in die verbundene Installation geschrieben, eine Live-Seite kann sich also sofort ändern.',
          'Geheimnisse: Laut Dokumentation sind .env-Dateien im Quellverzeichnis nicht von den Dateiwerkzeugen ausgenommen.',
          'Pflege: Es erscheinen laufend Versionen, ein Hinweis auf ein verwaistes Projekt entfällt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Frontman nicht installiert, ausgeführt oder gemessen. Aussagen zum Verhalten stammen aus Dokumentation und Quellcode.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Vorab nicht deutlich gesagt.** Ein Modell auf dem eigenen Rechner ist über localhost nicht erreichbar. Siehe [Lokale Modelle](#local-models).',
          '**Voraussetzungen.** Next.js 15.5 oder 16, Astro 5 bis 7 (Node.js 22.19 oder neuer), Vite ab 5 oder WordPress 6.0 mit PHP 7.4.',
          '**Offene Meldungen.** Im Issue-Tracker standen offene Fehlerberichte, darunter einer mit dem Titel „OAuth sign-in stuck on Loading" (Nummer 1333). Das sind Meldungen, keine eigenen Befunde.',
          '**Grund zur Vorsicht.** Der Agent kann Dateien im Quellverzeichnis ändern und in WordPress Inhalte löschen oder ändern. Nutzen Sie Staging und Backups.',
          '**Alternativen.** Muss das Modell auf Ihrem Rechner laufen, vergleichen Sie die Agenten [weiter unten](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle: Was Code und Website sagen',
        content: [
          '**Frontman arbeitet mit Ihrem eigenen Modellzugang: Sie verbinden ein Anbieterkonto, einen API-Schlüssel oder einen eigenen OpenAI-kompatiblen Endpunkt.** Eigene Anbieter kamen laut Änderungsprotokoll mit Version 5.0.0 hinzu und werden dort als „publicly reachable" beschrieben.',
          'Im gelesenen Repository prüft ein Modul namens PublicURL die Adresse eigener Anbieter. Es weist „localhost", Namen auf .local, .internal oder .localhost sowie private IP-Bereiche wie 127.x, 10.x und 192.168.x zurück. Eine Einstellung zum Abschalten haben wir nicht gefunden, und derselbe Code steckt im selbst gehosteten Server.',
          'Die [Vergleichsseite des Herstellers zu v0](https://frontman.sh/vs/v0/) sagt, Frontman arbeite mit lokalem LLM offline, wenn Modell und alle nötigen Dienste lokal laufen, und nennt beim Selbsthosten lokale Modelle. Mit der Adressprüfung ließ sich das für uns nicht vereinbaren. Wer selbst hostet, kann den Code im Rahmen der Lizenz ändern, und ein öffentlich erreichbares Modell würde die Prüfung bestehen; dann bleibt der Datenverkehr aber nicht mehr auf Ihrem Rechner.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'Was ist Frontman?',
        content: [
          '**Frontman besteht aus drei Teilen: einer Oberfläche im Browser, einer Integration in Ihrem Projekt oder Ihrer WordPress-Seite und einem Server für die Agentenschleife.** Die Integration liefert dem Agenten die Live-Seite, berechnetes CSS, Routen und Logs, sodass Sie ein Element anklicken statt eine Datei zu nennen.',
          'Standardmäßig ist der Server der gehostete unter api.frontman.sh. Das Repository enthält den Server auch zum Selbstbetrieb. Bei WordPress kann das Plugin stattdessen einen externen Assistenten wie ChatGPT oder Claude über einen gehosteten MCP-Endpunkt anbinden; dann stellt dieser Assistent das Modell.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Die JavaScript-Integrationen installieren Sie mit einem Befehl im Terminal, das WordPress-Plugin über das Plugin-Verzeichnis.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Next.js',
            'So erhalten Sie es': 'npx @frontman-ai/nextjs install',
          },
          {
            Option: 'Astro',
            'So erhalten Sie es': 'npx astro add @frontman-ai/astro',
          },
          {
            Option: 'Vite',
            'So erhalten Sie es': 'npx @frontman-ai/vite install',
          },
          {
            Option: 'WordPress',
            'So erhalten Sie es': '[Plugin-Verzeichnis](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[frontman.sh](https://frontman.sh)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub-Repository](https://github.com/frontman-ai/frontman)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'Die aktuelle Version 6.0.0 erschien am 9. Dezember 2026 auf [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Beim gehosteten Dienst laufen Eingaben, Code-Kontext, Screenshots, Logs und Ergebnisse über Frontman-Server zum gewählten KI-Anbieter.** Laut Datenschutzerklärung liegt das Hosting überwiegend in der EU, gespeicherte Zugangsdaten werden serverseitig verschlüsselt, und Kundeninhalte dienen nicht zum Modelltraining.',
          'Der Aufgabenverlauf bleibt gespeichert, bis Sie ihn löschen; Backups können gelöschte Daten bis zu drei Monate aufbewahren. Genannt werden Heap für Produktanalyse, Sentry für Fehlerüberwachung und auf der öffentlichen Website Google Analytics nach Einwilligung.',
          'Beim Selbsthosten läuft der Server in Ihrer Infrastruktur, doch laut Dokumentation sendet das mitgelieferte Produktiv-Setup Serverfehler weiterhin an das Sentry-Projekt von Frontman, und die Anmeldung braucht ein WorkOS-Konto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben aus Datenschutzerklärung und Dokumentation, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'Preis und Lizenz',
        content: [
          '**Die Preisseite nennt fünf kostenlose Nutzungen ohne Karte, danach Frontman Pro für 15 € pro Platz und Monat oder 150 € pro Jahr, zzgl. MwSt.** Die 7-Tage-Testphase verlangt eine Kreditkarte und wird ohne Kündigung kostenpflichtig. Die Modellnutzung rechnet Ihr KI-Anbieter separat ab.',
          'Die Lizenz ist geteilt: Apache 2.0 für Client und JavaScript-Bibliotheken, GPL-2.0-or-later für das WordPress-Plugin, AGPL-3.0 für den Server mit zusätzlichen KI-Bedingungen, die KI-Training und KI-gestütztes Nachbauen einschränken. Lesen Sie die Lizenzdateien, bevor Sie darauf aufbauen; dies ist keine Rechtsberatung.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Teams, in denen Design oder Marketing kleine Oberflächenänderungen machen sollen**, die die Entwicklung anschließend prüft und ausrollt.',
          '**WordPress-Admins**, die mit Gutenberg oder Elementor arbeiten, Backups pflegen und riskante Änderungen auf Staging testen.',
          '**Entwickler, die ohnehin einen KI-Anbieter bezahlen** und akzeptieren, dass Anfragen ihren Rechner verlassen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität der Änderungen.** PromptQuorum hat keine Aufgaben ausgeführt und keinen unabhängigen Benchmark gefunden.',
          '**Lokaler oder Offline-Betrieb.** Wir haben keinen selbst gehosteten Server mit lokalem Modell betrieben.',
          '**Aufwand beim Selbsthosten.** Die Dokumentation nennt keine Dimensionierung und beschreibt keinen vollständigen Docker-Compose-Produktivstack.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        content: [
          '**Diese Coding-Agenten dokumentieren die Unterstützung lokaler Modelle und lohnen den Vergleich, wenn Ihr Modell auf dem Rechner bleiben muss.**',
        ],
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[Cline](/de/power-local-llm/cline-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'VS Code und JetBrains; verbindet mit Ollama',
          },
          {
            Werkzeug: '[Kilo Code](/de/power-local-llm/kilo-code-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Agent für Editor und Terminal mit Autocomplete',
          },
          {
            Werkzeug: '[OpenCode](/de/power-local-llm/opencode-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Terminal-Agent mit lokalen Modellen',
          },
        ],
        note: 'Prüfen Sie aktuelle Preise und Funktionen auf der jeweiligen Seite. Keines wurde gegen Frontman getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert Frontman auf einer Produktivseite?',
            a: 'Die JavaScript-Integrationen sind für den Entwicklungsserver gedacht, und Frontman deployt keinen Code. Das WordPress-Plugin ist anders: Es schreibt in die Installation, die Sie verbinden.',
          },
          {
            q: 'Kann ich mein ChatGPT- oder Claude-Abo nutzen?',
            a: 'Die Dokumentation nennt Kontoverbindungen für OpenAI und für berechtigte Anthropic-Konten mit Claude Pro oder Max. Limits und Bedingungen der Anbieter gelten weiter.',
          },
          {
            q: 'Wer steht hinter Frontman?',
            a: 'Das Impressum nennt die Boilerplate Ventures UG (haftungsbeschränkt) in Berlin als verantwortliches Unternehmen.',
          },
          {
            q: 'Ist Frontman Open Source?',
            a: 'Das Repository ist öffentlich, mit unterschiedlichen Lizenzen je Teil. Für den Server gelten neben der AGPL zusätzliche KI-Bedingungen; prüfen Sie sie für Ihren Zweck.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Frontman ist eine fokussierte Idee mit laufenden Releases: im Browser zeigen, was sich ändern soll, und eine prüfbare Änderung erhalten. Es passt zu Unternehmen, die mit einem Cloud-Modell und einem gehosteten oder selbst betriebenen Server leben können. Muss das Modell auf Ihrem Rechner laufen, wählen Sie ein anderes Werkzeug oder klären Sie es vorher mit dem Hersteller, denn der gelesene Servercode weist lokale Adressen ab.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Frontman-Website](https://frontman.sh) — Produktbeschreibung, geprüft am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/frontman-ai/frontman) — README, Änderungsprotokoll, Lizenzen und Version 6.0.0, geprüft am 25. Dezember 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — Adressprüfung für eigene Anbieter, geprüft am 25. Dezember 2026.',
          '[Frontman vs v0](https://frontman.sh/vs/v0/) — Aussagen zu lokalen Modellen, geprüft am 25. Dezember 2026.',
          '[Anleitung zum Selbsthosten](https://frontman.sh/docs/reference/self-hosting/) — Voraussetzungen und Telemetrie, geprüft am 25. Dezember 2026.',
          '[Dokumentation: Einschränkungen](https://frontman.sh/docs/using/limitations/) — Dateizugriff, .env und Symlinks, geprüft am 25. Dezember 2026.',
          '[Preise](https://frontman.sh/pricing/) — Tarife und Testphase, geprüft am 25. Dezember 2026.',
          '[Nutzungsbedingungen](https://frontman.sh/terms/) — Stand 7. Oktober 2026.',
          '[Datenschutzerklärung](https://frontman.sh/privacy/) — Stand 5. Mai 2026.',
          '[Impressum](https://frontman.sh/impressum/) — Angaben zum Unternehmen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Cline Test](/de/power-local-llm/cline-review) — quelloffener Agent für VS Code und JetBrains.',
          '[Kilo Code Test](/de/power-local-llm/kilo-code-review) — Coding-Agent für Editor und Terminal.',
          '[OpenCode Test](/de/power-local-llm/opencode-review) — Terminal-Agent mit lokalen Modellen.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-es.webp',
    title: 'Reseña de Frontman: rechaza servidores en localhost',
    seoTitle: 'Reseña de Frontman: rechaza servidores en localhost',
    intro: 'Frontman es un agente de programación con IA, de código disponible, que funciona en el navegador y edita proyectos Next.js, Astro y Vite o un sitio WordPress. El servicio alojado lo opera Boilerplate Ventures UG, en Berlín. Esta reseña se basa en la web del proyecto, su repositorio y código fuente, la página de precios y los textos legales, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Frontman.',
    metaDescription: 'Según su código revisado, Frontman rechaza direcciones de modelos en localhost. El plan Pro alojado, solo para empresas, cuesta 15 € por usuario al mes.',
    twitterDescription: 'Frontman a examen: qué saber antes de conectarlo a un modelo local, cómo funciona el servicio alojado y cuánto cuesta.',
    audience: 'Desarrolladores, diseñadores y propietarios de sitios WordPress que quieren saber si Frontman puede usar un modelo en su propio equipo, qué envía a un servidor y cuánto cuesta.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Frontman',
    targetKeywords: [
      'frontman reseña',
      'frontman ia',
      'frontman sh',
      'frontman modelo local',
      'frontman ollama',
      'frontman editor ia wordpress',
      'frontman autoalojado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman es un agente de IA que modifica tu aplicación web o tu sitio WordPress desde el navegador.** **La pega para la IA local: los proveedores de modelos propios necesitan una dirección pública, y el código del servidor que leímos el 25 de diciembre de 2026 rechaza un servidor de modelos en localhost.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Frontman usar una IA local en tu propio ordenador?',
        answer: 'No mediante una dirección localhost. El código fuente que leímos el 25 de diciembre de 2026 revisa cada proveedor propio compatible con OpenAI y rechaza localhost, nombres .local y rangos de red privados. Las páginas comparativas del fabricante sí mencionan modelos locales, así que pregunta antes de contar con ello.',
        bullets: [
          'El servicio alojado requiere iniciar sesión con GitHub o Google.',
          'Última versión: 6.0.0, del 9 de diciembre de 2026.',
          'Las herramientas de archivos se ejecutan junto a tu app; el bucle del agente, en un servidor de Frontman.',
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
        label: 'Modelos locales',
        anchor: 'local-models',
      },
      {
        label: '¿Qué es Frontman?',
        anchor: 'what-is-frontman',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'data-flow',
      },
      {
        label: 'Precio y licencia',
        anchor: 'pricing-license',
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
            text: 'Frontman coloca un chat junto a tu sitio en marcha y convierte peticiones en lenguaje normal en cambios de código o de WordPress.',
          },
          {
            type: 'plain-terms',
            text: 'Haces clic en un elemento, describes el cambio y un modelo de IA que tú conectas lo aplica a través de Frontman.',
          },
        ],
        items: [
          'Coste: cinco usos gratis por cuenta; después, un plan de pago alojado o tu propio servidor.',
          'Público: los términos ofrecen las suscripciones alojadas de pago solo a empresas y profesionales, no a consumidores.',
          'WordPress: los cambios se escriben en la instalación conectada, así que un sitio en producción puede cambiar al instante.',
          'Secretos: la documentación indica que los archivos .env dentro de la raíz del código no quedan excluidos de las herramientas de archivos.',
          'Mantenimiento: publica versiones activamente, así que no procede ningún aviso de proyecto inactivo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Frontman. Lo dicho sobre su comportamiento procede de su documentación y código.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Lo que no se dice de entrada.** Un modelo en tu propio equipo no es accesible por localhost. Consulta [Modelos locales](#local-models).',
          '**Requisitos.** Next.js 15.5 o 16, Astro 5 a 7 (Node.js 22.19 o superior), Vite 5 o superior, o WordPress 6.0 con PHP 7.4.',
          '**Incidencias abiertas.** El gestor de incidencias mostraba errores abiertos, entre ellos uno titulado "OAuth sign-in stuck on Loading" (número 1333). Son informes, no hallazgos nuestros.',
          '**Motivo de cautela.** El agente puede editar archivos de tu raíz de código y, en WordPress, borrar o cambiar contenido. Usa un entorno de pruebas y copias de seguridad.',
          '**Alternativas.** Si el modelo debe ejecutarse en tu equipo, compara los agentes [más abajo](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales: lo que dicen el código y la web',
        content: [
          '**Frontman funciona con tu propio modelo: conectas una cuenta de proveedor, una clave de API o un endpoint propio compatible con OpenAI.** El registro de cambios añadió los proveedores propios en la versión 5.0.0 y los describe como "publicly reachable".',
          'En el repositorio que leímos, un módulo llamado PublicURL valida la dirección del proveedor. Rechaza "localhost", los nombres terminados en .local, .internal o .localhost y rangos IP privados como 127.x, 10.x y 192.168.x. No encontramos ningún ajuste que lo desactive, y el mismo código va en el servidor que alojarías tú.',
          'La [comparativa del fabricante con v0](https://frontman.sh/vs/v0/) dice que Frontman funciona sin conexión con un LLM local si el modelo y todos los servicios necesarios corren en local, y menciona modelos locales al autoalojar. No pudimos conciliarlo con la comprobación de direcciones. Quien autoaloje puede cambiar el código según su licencia, y un modelo publicado en una dirección pública pasaría el filtro, pero entonces el tráfico ya no se queda en tu equipo.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: '¿Qué es Frontman?',
        content: [
          '**Frontman tiene tres partes: un panel en el navegador, una integración en tu proyecto o sitio WordPress y un servidor que ejecuta el bucle del agente.** La integración da al agente la página en vivo, el CSS calculado, las rutas y los registros, así que señalas un elemento en lugar de nombrar un archivo.',
          'Por defecto el servidor es el alojado en api.frontman.sh. El repositorio incluye también el servidor para que lo ejecutes tú. En WordPress, el plugin puede conectar en su lugar un asistente externo como ChatGPT o Claude mediante un endpoint MCP alojado; en ese caso el asistente pone el modelo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Las integraciones de JavaScript se instalan con un comando en la terminal; el plugin de WordPress, desde el directorio de plugins.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Next.js',
            'Cómo conseguirlo': 'npx @frontman-ai/nextjs install',
          },
          {
            Opción: 'Astro',
            'Cómo conseguirlo': 'npx astro add @frontman-ai/astro',
          },
          {
            Opción: 'Vite',
            'Cómo conseguirlo': 'npx @frontman-ai/vite install',
          },
          {
            Opción: 'WordPress',
            'Cómo conseguirlo': '[Directorio de plugins](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[frontman.sh](https://frontman.sh)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[Repositorio en GitHub](https://github.com/frontman-ai/frontman)',
          },
          {
            Opción: 'Privacidad',
            'Cómo conseguirlo': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'La versión actual es la 6.0.0, publicada el 9 de diciembre de 2026 en [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con el servicio alojado, las peticiones, el contexto de código, las capturas, los registros y los resultados pasan por servidores de Frontman hasta el proveedor de IA que elijas.** La política de privacidad dice que el alojamiento está principalmente en la UE, que las credenciales guardadas se cifran en el servidor y que el contenido de clientes no se usa para entrenar modelos.',
          'El historial de tareas se conserva hasta que lo borres y las copias de seguridad pueden retener datos borrados hasta tres meses. La política cita Heap para analítica de producto, Sentry para errores y, en la web pública, Google Analytics tras el consentimiento.',
          'Al autoalojar, el servidor pasa a tu infraestructura, pero la documentación dice que la configuración de producción incluida sigue enviando errores del servidor al proyecto de Sentry de Frontman, y el inicio de sesión necesita una cuenta de WorkOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones de la política de privacidad y la documentación, no resultados de auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'Precio y licencia',
        content: [
          '**La página de precios indica cinco usos gratis sin tarjeta y luego Frontman Pro a 15 € por usuario al mes o 150 € al año, sin IVA.** La prueba de 7 días exige tarjeta de crédito y pasa a ser de pago si no cancelas. El uso del modelo lo factura aparte tu proveedor de IA.',
          'La licencia está dividida: Apache 2.0 para el cliente y las bibliotecas JavaScript, GPL-2.0-or-later para el plugin de WordPress y AGPL-3.0 para el servidor, con condiciones adicionales sobre IA que limitan el entrenamiento y la copia asistida por IA. Lee los archivos de licencia antes de construir sobre él; esto no es asesoramiento legal.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos que quieren que diseño o marketing hagan pequeños cambios de interfaz** que después revisa y despliega un desarrollador.',
          '**Administradores de WordPress** que usan Gutenberg o Elementor, mantienen copias y prueban cambios delicados en un entorno de pruebas.',
          '**Desarrolladores que ya pagan a un proveedor de IA** y aceptan que las peticiones salgan de su equipo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de las ediciones.** PromptQuorum no ejecutó tareas ni encontró un benchmark independiente.',
          '**Uso local o sin conexión.** No ejecutamos un servidor autoalojado con un modelo local.',
          '**Esfuerzo de autoalojamiento.** La documentación no da cifras de dimensionamiento ni describe una pila de producción completa con Docker Compose.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        content: [
          '**Estos agentes documentan compatibilidad con modelos locales, así que conviene compararlos si tu modelo debe quedarse en tu equipo.**',
        ],
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Cline](/es/power-local-llm/cline-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia principal': 'VS Code y JetBrains; conecta con Ollama',
          },
          {
            Herramienta: '[Kilo Code](/es/power-local-llm/kilo-code-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Agente de editor y terminal con autocompletado',
          },
          {
            Herramienta: '[OpenCode](/es/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Agente de terminal con modelos locales',
          },
        ],
        note: 'Consulta el precio y las funciones actuales en cada página. Ninguna se probó frente a Frontman.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Frontman en un sitio en producción?',
            a: 'Las integraciones de JavaScript están pensadas para el servidor de desarrollo y Frontman no despliega código. El plugin de WordPress es distinto: escribe en la instalación que conectes.',
          },
          {
            q: '¿Puedo usar mi suscripción de ChatGPT o Claude?',
            a: 'La documentación indica conexiones de cuenta para OpenAI y para cuentas Claude Pro o Max de Anthropic que cumplan los requisitos. Siguen vigentes los límites y condiciones del proveedor.',
          },
          {
            q: '¿Quién está detrás de Frontman?',
            a: 'El aviso legal señala a Boilerplate Ventures UG (haftungsbeschränkt), de Berlín (Alemania), como empresa responsable.',
          },
          {
            q: '¿Frontman es de código abierto?',
            a: 'El repositorio es público, con licencias distintas según la parte. El servidor añade condiciones de IA a la AGPL, así que revísalas para tu caso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Frontman es una idea enfocada y con versiones frecuentes: señalar en el navegador lo que hay que cambiar y obtener una edición revisable. Encaja con empresas cómodas con un modelo en la nube y un servidor alojado o propio. Si exiges que el modelo corra en tu equipo, elige otra herramienta o confírmalo antes con el fabricante, porque el código del servidor que leímos rechaza direcciones locales.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Frontman](https://frontman.sh) — descripción del producto, consultada el 25 de diciembre de 2026.',
          '[Repositorio en GitHub](https://github.com/frontman-ai/frontman) — README, registro de cambios, licencias y versión 6.0.0, consultado el 25 de diciembre de 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — comprobación de direcciones de proveedores propios, consultada el 25 de diciembre de 2026.',
          '[Frontman frente a v0](https://frontman.sh/vs/v0/) — afirmaciones sobre modelos locales, consultada el 25 de diciembre de 2026.',
          '[Guía de autoalojamiento](https://frontman.sh/docs/reference/self-hosting/) — requisitos y telemetría, consultada el 25 de diciembre de 2026.',
          '[Documentación: limitaciones](https://frontman.sh/docs/using/limitations/) — acceso a archivos, .env y enlaces simbólicos, consultada el 25 de diciembre de 2026.',
          '[Precios](https://frontman.sh/pricing/) — planes y prueba, consultados el 25 de diciembre de 2026.',
          '[Términos de uso](https://frontman.sh/terms/) — con fecha 7 de octubre de 2026.',
          '[Política de privacidad](https://frontman.sh/privacy/) — con fecha 5 de mayo de 2026.',
          '[Aviso legal](https://frontman.sh/impressum/) — datos de la empresa.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Cline](/es/power-local-llm/cline-review) — agente de código abierto para VS Code y JetBrains.',
          '[Reseña de Kilo Code](/es/power-local-llm/kilo-code-review) — agente para editor y terminal.',
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — agente de terminal con modelos locales.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-fr.webp',
    title: 'Test de Frontman : les serveurs localhost sont refusés',
    seoTitle: 'Test de Frontman : les serveurs localhost sont refusés',
    intro: 'Frontman est un agent de développement IA au code consultable, qui fonctionne dans le navigateur et modifie des projets Next.js, Astro et Vite ou un site WordPress. Le service hébergé est exploité par Boilerplate Ventures UG, à Berlin. Ce test s’appuie sur le site du projet, son dépôt et son code source, la page des tarifs et les mentions légales, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Frontman.',
    metaDescription: 'Le code serveur consulté de Frontman refuse les modèles en localhost. L’offre Pro hébergée, réservée aux professionnels, coûte 15 € par poste et mois.',
    twitterDescription: 'Frontman à la loupe : à savoir avant de le relier à un modèle local, comment fonctionne le service hébergé et ce qu’il coûte.',
    audience: 'Développeurs, designers et propriétaires de sites WordPress qui veulent savoir si Frontman peut utiliser un modèle sur leur machine, ce qu’il envoie à un serveur et ce qu’il coûte.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Frontman',
    targetKeywords: [
      'frontman avis',
      'frontman ia',
      'frontman sh',
      'frontman modèle local',
      'frontman ollama',
      'frontman éditeur ia wordpress',
      'frontman auto-hébergé',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman est un agent IA qui modifie votre application web ou votre site WordPress depuis le navigateur.** **Le point faible pour l’IA locale : les fournisseurs de modèles personnalisés doivent avoir une adresse publique, le code serveur consulté le 25 décembre 2026 rejette un serveur de modèles en localhost.**',
    quickAnswerTop: {
      fr: {
        question: 'Frontman peut-il utiliser une IA locale sur votre propre ordinateur ?',
        answer: 'Pas via une adresse localhost. Le code source consulté le 25 décembre 2026 contrôle chaque fournisseur personnalisé compatible OpenAI et rejette localhost, les noms en .local et les plages réseau privées. Les pages comparatives de l’éditeur mentionnent pourtant des modèles locaux : demandez confirmation avant de compter dessus.',
        bullets: [
          'Le service hébergé exige une connexion avec GitHub ou Google.',
          'Dernière version : 6.0.0, datée du 9 décembre 2026.',
          'Les outils de fichiers tournent près de votre application, la boucle de l’agent sur un serveur Frontman.',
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
        label: 'Modèles locaux',
        anchor: 'local-models',
      },
      {
        label: 'Qu’est-ce que Frontman ?',
        anchor: 'what-is-frontman',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'data-flow',
      },
      {
        label: 'Prix et licence',
        anchor: 'pricing-license',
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
        label: 'Lectures associées',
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
            text: 'Frontman place un chat à côté de votre site en cours d’exécution et transforme des demandes en langage courant en modifications de code ou de WordPress.',
          },
          {
            type: 'plain-terms',
            text: 'Vous cliquez sur un élément, décrivez la modification, et un modèle d’IA que vous reliez la réalise via Frontman.',
          },
        ],
        items: [
          'Coût : cinq utilisations gratuites par compte, puis une offre hébergée payante ou votre propre serveur.',
          'Public : les conditions réservent les abonnements hébergés payants aux entreprises et aux professionnels, pas aux consommateurs.',
          'WordPress : les modifications sont écrites dans l’installation reliée, un site en production peut donc changer aussitôt.',
          'Secrets : la documentation indique que les fichiers .env placés dans la racine source ne sont pas exclus des outils de fichiers.',
          'Maintenance : des versions sortent régulièrement, aucun avertissement de projet abandonné ne s’applique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Frontman. Les éléments sur son comportement viennent de sa documentation et de son code.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Non dit d’emblée.** Un modèle sur votre machine n’est pas joignable via localhost. Voir [Modèles locaux](#local-models).',
          '**Prérequis.** Next.js 15.5 ou 16, Astro 5 à 7 (Node.js 22.19 ou plus), Vite 5 ou plus, ou WordPress 6.0 avec PHP 7.4.',
          '**Signalements ouverts.** Le suivi des tickets listait des bugs ouverts, dont un intitulé « OAuth sign-in stuck on Loading » (numéro 1333). Ce sont des signalements, pas nos constats.',
          '**Motif de prudence.** L’agent peut modifier des fichiers de la racine source et, sous WordPress, supprimer ou modifier du contenu. Utilisez une préproduction et des sauvegardes.',
          '**Alternatives.** Si le modèle doit tourner sur votre machine, comparez les agents [plus bas](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux : ce que disent le code et le site',
        content: [
          '**Frontman fonctionne avec votre propre modèle : vous reliez un compte fournisseur, une clé API ou un point d’accès personnalisé compatible OpenAI.** Le journal des modifications a ajouté les fournisseurs personnalisés en version 5.0.0 et les décrit comme « publicly reachable ».',
          'Dans le dépôt consulté, un module nommé PublicURL valide l’adresse du fournisseur. Il rejette « localhost », les noms finissant par .local, .internal ou .localhost et des plages IP privées comme 127.x, 10.x et 192.168.x. Nous n’avons trouvé aucun réglage pour le désactiver, et le même code figure dans le serveur que vous hébergeriez vous-même.',
          'La [page comparative de l’éditeur avec v0](https://frontman.sh/vs/v0/) affirme que Frontman fonctionne hors ligne avec un LLM local si le modèle et tous les services requis tournent en local, et évoque des modèles locaux en auto-hébergement. Nous n’avons pas pu concilier cela avec ce contrôle d’adresse. Un auto-hébergeur peut modifier le code dans le cadre de la licence, et un modèle publié sur une adresse publique passerait le filtre, mais le trafic ne resterait alors plus sur votre machine.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'Qu’est-ce que Frontman ?',
        content: [
          '**Frontman comprend trois parties : un panneau dans le navigateur, une intégration dans votre projet ou site WordPress et un serveur qui exécute la boucle de l’agent.** L’intégration fournit à l’agent la page en direct, le CSS calculé, les routes et les journaux : vous désignez un élément au lieu de nommer un fichier.',
          'Par défaut, le serveur est la version hébergée sur api.frontman.sh. Le dépôt contient aussi le serveur pour l’exploiter vous-même. Sous WordPress, l’extension peut à la place relier un assistant externe comme ChatGPT ou Claude via un point d’accès MCP hébergé ; c’est alors l’assistant qui fournit le modèle.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Les intégrations JavaScript s’installent avec une commande dans un terminal ; l’extension WordPress via le répertoire d’extensions.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Next.js',
            'Comment l’obtenir': 'npx @frontman-ai/nextjs install',
          },
          {
            Option: 'Astro',
            'Comment l’obtenir': 'npx astro add @frontman-ai/astro',
          },
          {
            Option: 'Vite',
            'Comment l’obtenir': 'npx @frontman-ai/vite install',
          },
          {
            Option: 'WordPress',
            'Comment l’obtenir': '[Répertoire d’extensions](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[frontman.sh](https://frontman.sh)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/frontman-ai/frontman)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'La version actuelle est la 6.0.0, publiée le 9 décembre 2026 sur [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec le service hébergé, les requêtes, le contexte de code, les captures, les journaux et les résultats transitent par les serveurs de Frontman vers le fournisseur d’IA choisi.** La politique de confidentialité indique un hébergement principalement dans l’UE, des identifiants enregistrés chiffrés côté serveur et l’absence d’entraînement de modèles sur les contenus clients.',
          'L’historique des tâches est conservé jusqu’à sa suppression, et les sauvegardes peuvent garder des données supprimées jusqu’à trois mois. La politique cite Heap pour l’analyse produit, Sentry pour les erreurs et, sur le site public, Google Analytics après consentement.',
          'En auto-hébergement, le serveur passe sur votre infrastructure, mais la documentation précise que la configuration de production fournie envoie toujours les erreurs serveur au projet Sentry de Frontman, et la connexion requiert un compte WorkOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de la politique de confidentialité et de la documentation, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'Prix et licence',
        content: [
          '**La page des tarifs annonce cinq utilisations gratuites sans carte, puis Frontman Pro à 15 € par poste et par mois ou 150 € par an, hors TVA.** L’essai de 7 jours exige une carte bancaire et devient payant sans résiliation. L’usage du modèle est facturé à part par votre fournisseur d’IA.',
          'La licence est scindée : Apache 2.0 pour le client et les bibliothèques JavaScript, GPL-2.0-or-later pour l’extension WordPress et AGPL-3.0 pour le serveur, avec des conditions IA supplémentaires qui limitent l’entraînement et la copie assistée par IA. Lisez les fichiers de licence avant de bâtir dessus ; ceci n’est pas un conseil juridique.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les équipes qui veulent que le design ou le marketing fassent de petites retouches d’interface**, ensuite relues et déployées par un développeur.',
          '**Les administrateurs WordPress** qui utilisent Gutenberg ou Elementor, tiennent des sauvegardes et testent les changements risqués en préproduction.',
          '**Les développeurs qui paient déjà un fournisseur d’IA** et acceptent que les requêtes quittent leur machine.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des modifications.** PromptQuorum n’a exécuté aucune tâche et n’a trouvé aucun benchmark indépendant.',
          '**Usage local ou hors ligne.** Nous n’avons pas fait tourner un serveur auto-hébergé avec un modèle local.',
          '**Effort d’auto-hébergement.** La documentation ne donne pas de dimensionnement et ne décrit pas de pile de production Docker Compose complète.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        content: [
          '**Ces agents documentent la prise en charge de modèles locaux : comparez-les si votre modèle doit rester sur votre machine.**',
        ],
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Cline](/fr/power-local-llm/cline-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'VS Code et JetBrains ; se connecte à Ollama',
          },
          {
            Outil: '[Kilo Code](/fr/power-local-llm/kilo-code-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Agent d’éditeur et de terminal avec autocomplétion',
          },
          {
            Outil: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Agent de terminal avec modèles locaux',
          },
        ],
        note: 'Vérifiez les prix et fonctions actuels sur chaque page. Aucun n’a été testé face à Frontman.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Frontman fonctionne-t-il sur un site en production ?',
            a: 'Les intégrations JavaScript visent le serveur de développement et Frontman ne déploie pas de code. L’extension WordPress diffère : elle écrit dans l’installation que vous reliez.',
          },
          {
            q: 'Puis-je utiliser mon abonnement ChatGPT ou Claude ?',
            a: 'La documentation cite des connexions de compte pour OpenAI et pour les comptes Claude Pro ou Max d’Anthropic éligibles. Les limites et conditions du fournisseur s’appliquent.',
          },
          {
            q: 'Qui est derrière Frontman ?',
            a: 'Les mentions légales désignent Boilerplate Ventures UG (haftungsbeschränkt), à Berlin en Allemagne, comme société responsable.',
          },
          {
            q: 'Frontman est-il open source ?',
            a: 'Le dépôt est public, avec des licences différentes selon les parties. Le serveur ajoute des conditions liées à l’IA à l’AGPL : vérifiez-les pour votre usage.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Frontman est une idée ciblée, avec des versions fréquentes : montrer dans le navigateur ce qui doit changer et obtenir une modification relisible. Il convient aux entreprises à l’aise avec un modèle cloud et un serveur hébergé ou géré en interne. Si le modèle doit tourner sur votre machine, choisissez un autre outil ou confirmez d’abord avec l’éditeur, car le code serveur consulté rejette les adresses locales.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Frontman](https://frontman.sh) — présentation du produit, consultée le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/frontman-ai/frontman) — README, journal des modifications, licences et version 6.0.0, consultés le 25 décembre 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — contrôle d’adresse des fournisseurs personnalisés, consulté le 25 décembre 2026.',
          '[Frontman face à v0](https://frontman.sh/vs/v0/) — propos sur les modèles locaux, consultés le 25 décembre 2026.',
          '[Guide d’auto-hébergement](https://frontman.sh/docs/reference/self-hosting/) — prérequis et télémétrie, consultés le 25 décembre 2026.',
          '[Documentation : limites](https://frontman.sh/docs/using/limitations/) — accès aux fichiers, .env et liens symboliques, consultée le 25 décembre 2026.',
          '[Tarifs](https://frontman.sh/pricing/) — offres et essai, consultés le 25 décembre 2026.',
          '[Conditions d’utilisation](https://frontman.sh/terms/) — datées du 7 octobre 2026.',
          '[Politique de confidentialité](https://frontman.sh/privacy/) — datée du 5 mai 2026.',
          '[Mentions légales](https://frontman.sh/impressum/) — informations sur la société.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Cline](/fr/power-local-llm/cline-review) — agent open source pour VS Code et JetBrains.',
          '[Test de Kilo Code](/fr/power-local-llm/kilo-code-review) — agent pour éditeur et terminal.',
          '[Test d’OpenCode](/fr/power-local-llm/opencode-review) — agent de terminal avec modèles locaux.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-ja.webp',
    title: 'Frontmanレビュー：localhostのモデルは接続不可',
    seoTitle: 'Frontmanレビュー：localhostのモデルは接続不可',
    intro: 'Frontmanは、ブラウザー上で動き、Next.js・Astro・ViteのプロジェクトやWordPressサイトを編集する、ソース公開型のAIコーディングエージェントです。ホスト型サービスはベルリンのBoilerplate Ventures UGが運営しています。本レビューは2026年12月25日に確認した公式サイト、リポジトリとソースコード、料金ページ、法的文書に基づきます。PromptQuorumはFrontmanをインストールも検証もしていません。',
    metaDescription: '確認したFrontmanのサーバーコードはlocalhostのモデルアドレスを拒否します。事業者向けのホスト型Proは1席あたり月15ユーロ（税別）。ローカルAIで使う前に確認したい点を整理しました。',
    twitterDescription: 'Frontmanをローカルモデルにつなぐ前に知っておきたいこと、ホスト型サービスの仕組み、料金をまとめました。',
    audience: 'Frontmanで自分のPC上のモデルを使えるのか、何がサーバーに送られるのか、いくらかかるのかを知りたい開発者、デザイナー、WordPress運営者向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Frontman レビュー',
    targetKeywords: [
      'frontman レビュー',
      'frontman ai',
      'frontman sh',
      'frontman ローカルモデル',
      'frontman ollama',
      'frontman wordpress AI編集',
      'frontman セルフホスト',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontmanは、ブラウザーからWebアプリやWordPressサイトを書き換えるAIエージェントです。** **ローカルAI利用の注意点：独自のモデルプロバイダーは公開アドレスが必要で、2026年12月25日に確認したサーバーコードはlocalhostのモデルサーバーを拒否します。**',
    quickAnswerTop: {
      ja: {
        question: 'Frontmanは自分のPC上のローカルAIを使えますか？',
        answer: 'localhostのアドレスでは使えません。2026年12月25日に確認したソースコードはOpenAI互換の独自プロバイダーをすべて検査し、localhost、.localの名前、プライベートネットワークの範囲を拒否します。提供元の比較ページはローカルモデルに触れているため、頼る前に確認してください。',
        bullets: [
          'ホスト型サービスはGitHubまたはGoogleでのサインインが必要です。',
          '最新版は2026年12月9日付の6.0.0です。',
          'ファイル操作ツールはアプリ側で、エージェントのループはFrontmanのサーバーで動きます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ローカルモデル',
        anchor: 'local-models',
      },
      {
        label: 'Frontmanとは',
        anchor: 'what-is-frontman',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'data-flow',
      },
      {
        label: '料金とライセンス',
        anchor: 'pricing-license',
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
            text: 'Frontmanは動作中のサイトの横にチャットを置き、普段の言葉での依頼をソースコードやWordPressの変更にします。',
          },
          {
            type: 'plain-terms',
            text: '要素をクリックして変更内容を伝えると、自分で接続したAIモデルがFrontman経由で編集します。',
          },
        ],
        items: [
          '費用：1アカウントにつき無料利用5回。その後は有料のホスト型プランか自前サーバーです。',
          '対象：利用規約上、有料のホスト型契約は事業者や職業利用者向けで、消費者は対象外です。',
          'WordPress：変更は接続先に直接書き込まれるため、公開中のサイトもすぐに変わり得ます。',
          '機密情報：ドキュメントによると、ソースルート内の.envファイルはファイル操作ツールの対象から除外されません。',
          '保守状況：リリースが続いているため、放置プロジェクトの警告は該当しません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはFrontmanをインストール・実行・計測していません。挙動の記述はドキュメントとソースコードに基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**事前に目立たない点。** 自分のPC上のモデルにはlocalhostで接続できません。[ローカルモデル](#local-models)を参照してください。',
          '**必要環境。** Next.js 15.5または16、Astro 5〜7（Node.js 22.19以上）、Vite 5以上、またはWordPress 6.0とPHP 7.4。',
          '**未解決の報告。** issueトラッカーには未解決の不具合報告があり、「OAuth sign-in stuck on Loading」（番号1333）もその一つです。これは利用者等の報告で、当サイトの検証結果ではありません。',
          '**注意が必要な理由。** エージェントはソースルート内のファイルを編集でき、WordPressではコンテンツの削除や変更もできます。ステージングとバックアップを使ってください。',
          '**代替案。** モデルを自分のPCで動かす必要がある場合は、[下の比較](#vs-alternatives)を確認してください。',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'ローカルモデル：コードと公式サイトの記述',
        content: [
          '**Frontmanはモデルを持ち込む方式で、プロバイダーのアカウント、APIキー、またはOpenAI互換の独自エンドポイントを接続します。** 変更履歴では独自プロバイダーは5.0.0で追加され、「publicly reachable」と説明されています。',
          '確認したリポジトリでは、PublicURLというモジュールが独自プロバイダーのアドレスを検査します。「localhost」、.local・.internal・.localhostで終わる名前、127.x・10.x・192.168.xなどのプライベートIP範囲を拒否します。無効化する設定は見つからず、セルフホスト用のサーバーも同じコードです。',
          '提供元の[v0との比較ページ](https://frontman.sh/vs/v0/)は、モデルと必要なサービスをすべてローカルで動かせばローカルLLMでオフライン利用できるとし、セルフホストではローカルモデルにも触れています。このアドレス検査との整合は確認できませんでした。セルフホストならライセンスの範囲でコードを変更でき、公開アドレスに置いたモデルは検査を通りますが、その場合通信は自分のPC内にとどまりません。',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'Frontmanとは',
        content: [
          '**Frontmanはブラウザーのパネル、プロジェクトやWordPressサイトへの組み込み部分、エージェントのループを実行するサーバーの3つで構成されます。** 組み込み部分が表示中のページ、計算後のCSS、ルート、ログをエージェントに渡すため、ファイル名ではなく要素を指して依頼できます。',
          '既定のサーバーはapi.frontman.shのホスト型です。リポジトリにはサーバー本体も含まれ、自分で運用できます。WordPressでは、ホスト型MCPエンドポイント経由でChatGPTやClaudeなどの外部アシスタントを接続することもでき、その場合モデルはアシスタント側が提供します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**JavaScript向けはターミナルのコマンド1つ、WordPressはプラグインディレクトリから導入します。**',
        ],
        columns: [
          '対象',
          '入手方法',
        ],
        rows: [
          {
            '対象': 'Next.js',
            '入手方法': 'npx @frontman-ai/nextjs install',
          },
          {
            '対象': 'Astro',
            '入手方法': 'npx astro add @frontman-ai/astro',
          },
          {
            '対象': 'Vite',
            '入手方法': 'npx @frontman-ai/vite install',
          },
          {
            '対象': 'WordPress',
            '入手方法': '[プラグインディレクトリ](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            '対象': '公式サイト',
            '入手方法': '[frontman.sh](https://frontman.sh)',
          },
          {
            '対象': 'ソースコード',
            '入手方法': '[GitHubリポジトリ](https://github.com/frontman-ai/frontman)',
          },
          {
            '対象': 'プライバシー',
            '入手方法': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: '最新版の6.0.0は2026年12月9日に[GitHub](https://github.com/frontman-ai/frontman/releases)で公開されました。',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'データの流れとプライバシー',
        content: [
          '**ホスト型では、指示、コードの文脈、スクリーンショット、ログ、結果がFrontmanのサーバーを経由して、選んだAIプロバイダーに送られます。** プライバシーポリシーによると、ホスティングは主にEU内で、保存した認証情報はサーバー側で暗号化され、顧客のコンテンツはモデルの学習に使いません。',
          'タスク履歴は削除するまで保存され、バックアップには削除データが最長3か月残る場合があります。ポリシーには製品分析のHeap、エラー監視のSentry、公開サイトでは同意後のGoogle Analyticsが挙げられています。',
          'セルフホストではサーバーが自社環境に移りますが、ドキュメントによると、同梱の本番設定はサーバーエラーを引き続きFrontmanのSentryプロジェクトに送り、サインインにはWorkOSアカウントが必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプライバシーポリシーとドキュメントの記述であり、監査結果ではありません。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: '料金とライセンス',
        content: [
          '**料金ページによると、カード不要の無料利用5回の後、Frontman Proは1席あたり月15ユーロ、または年150ユーロ（VAT別）です。** 7日間の試用にはクレジットカードが必要で、解約しなければ有料に移行します。モデルの利用料はAIプロバイダーから別途請求されます。日本円の価格は掲載されていません。',
          'ライセンスは分かれています。クライアントとJavaScriptライブラリはApache 2.0、WordPressプラグインはGPL-2.0-or-later、サーバーはAGPL-3.0で、AI学習やAIを使った模倣を制限する追加条項があります。利用前にライセンスファイルを確認してください。法的助言ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**デザインやマーケティング担当に小さなUI修正を任せたいチーム**（開発者がレビューして公開）。',
          '**GutenbergやElementorを使うWordPress管理者**で、バックアップを取り、影響の大きい変更はステージングで試せる人。',
          '**すでにAIプロバイダーに支払っている開発者**で、リクエストがPCの外に出ることを許容できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**編集の品質。** PromptQuorumはタスクを実行しておらず、独立したベンチマークも見つかりませんでした。',
          '**ローカル・オフライン利用。** ローカルモデルを使うセルフホストサーバーは動かしていません。',
          '**セルフホストの手間。** ドキュメントに必要なリソースの目安はなく、完全なDocker Composeの本番構成も説明されていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        content: [
          '**次のエージェントはローカルモデルへの対応を明記しているため、モデルをPC内に置きたい場合に比較する価値があります。**',
        ],
        columns: [
          'ツール',
          '対応OS',
          '料金 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Cline](/ja/power-local-llm/cline-review)',
            '対応OS': 'Mac, Windows, Linux',
            '料金 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'VS CodeとJetBrains対応、Ollamaに接続',
          },
          {
            'ツール': '[Kilo Code](/ja/power-local-llm/kilo-code-review)',
            '対応OS': 'Mac, Windows, Linux',
            '料金 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'エディターと端末で使え、補完機能あり',
          },
          {
            'ツール': '[OpenCode](/ja/power-local-llm/opencode-review)',
            '対応OS': 'Mac, Windows, Linux',
            '料金 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'ローカルモデル対応の端末エージェント',
          },
        ],
        note: '最新の料金と機能は各ページで確認してください。Frontmanとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '本番サイトでも使えますか？',
            a: 'JavaScript向けの組み込みは開発サーバー用で、Frontmanはコードのデプロイはしません。WordPressプラグインは異なり、接続したインストール先に直接書き込みます。',
          },
          {
            q: 'ChatGPTやClaudeの契約は使えますか？',
            a: 'ドキュメントには、OpenAIと、対象となるAnthropicのClaude ProまたはMaxアカウントの接続が記載されています。各社の制限と規約は適用されます。',
          },
          {
            q: '運営しているのは誰ですか？',
            a: '運営者情報には、ドイツ・ベルリンのBoilerplate Ventures UG (haftungsbeschränkt)が責任会社として記載されています。',
          },
          {
            q: 'オープンソースですか？',
            a: 'リポジトリは公開されていますが、部分ごとにライセンスが異なります。サーバーはAGPLに加えてAI関連の追加条項があるため、用途に合うか確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Frontmanは、ブラウザーで直したい箇所を示し、レビュー可能な編集を受け取るという狙いが明確で、リリースも続いています。クラウドのモデルと、ホスト型または自前のサーバーで問題ない事業者に向きます。自分のPCでモデルを動かすことが条件なら、確認したサーバーコードがローカルのアドレスを拒否するため、別のツールを選ぶか、提供元に先に確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Frontman公式サイト](https://frontman.sh) — 製品説明。2026年12月25日確認。',
          '[GitHubリポジトリ](https://github.com/frontman-ai/frontman) — README、変更履歴、ライセンス、6.0.0。2026年12月25日確認。',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — 独自プロバイダーのアドレス検査。2026年12月25日確認。',
          '[Frontmanとv0の比較](https://frontman.sh/vs/v0/) — ローカルモデルに関する記述。2026年12月25日確認。',
          '[セルフホストガイド](https://frontman.sh/docs/reference/self-hosting/) — 要件とテレメトリー。2026年12月25日確認。',
          '[ドキュメント：制限事項](https://frontman.sh/docs/using/limitations/) — ファイルアクセス、.env、シンボリックリンク。2026年12月25日確認。',
          '[料金](https://frontman.sh/pricing/) — プランと試用。2026年12月25日確認。',
          '[利用規約](https://frontman.sh/terms/) — 2026年10月7日付。',
          '[プライバシーポリシー](https://frontman.sh/privacy/) — 2026年5月5日付。',
          '[運営者情報](https://frontman.sh/impressum/) — 会社情報。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Clineレビュー](/ja/power-local-llm/cline-review) — VS CodeとJetBrains向けのオープンソースエージェント。',
          '[Kilo Codeレビュー](/ja/power-local-llm/kilo-code-review) — エディターと端末で使うコーディングエージェント。',
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ローカルモデル対応の端末エージェント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-pt.webp',
    title: 'Análise do Frontman: servidor em localhost é recusado',
    seoTitle: 'Análise do Frontman: servidor em localhost é recusado',
    intro: 'O Frontman é um agente de programação com IA, de código disponível, que roda no navegador e edita projetos Next.js, Astro e Vite ou um site WordPress. O serviço hospedado é operado pela Boilerplate Ventures UG, em Berlim. Esta análise se baseia no site do projeto, no repositório e no código-fonte, na página de preços e nos textos legais, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Frontman.',
    metaDescription: 'O código de servidor do Frontman que lemos recusa modelos em localhost. O plano Pro hospedado, só para empresas, custa € 15 por usuário ao mês.',
    twitterDescription: 'Frontman em análise: o que saber antes de ligá-lo a um modelo local, como funciona o serviço hospedado e quanto custa.',
    audience: 'Desenvolvedores, designers e donos de sites WordPress que querem saber se o Frontman pode usar um modelo no próprio computador, o que envia a um servidor e quanto custa.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Frontman',
    targetKeywords: [
      'frontman análise',
      'frontman ia',
      'frontman sh',
      'frontman modelo local',
      'frontman ollama',
      'frontman editor ia wordpress',
      'frontman auto-hospedado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Frontman é um agente de IA que altera seu aplicativo web ou site WordPress a partir do navegador.** **O porém para a IA local: provedores de modelo personalizados precisam de um endereço público, e o código do servidor que lemos em 25 de dezembro de 2026 rejeita um servidor de modelos em localhost.**',
    quickAnswerTop: {
      pt: {
        question: 'O Frontman consegue usar uma IA local no seu próprio computador?',
        answer: 'Não por um endereço localhost. O código-fonte que lemos em 25 de dezembro de 2026 verifica todo provedor personalizado compatível com OpenAI e rejeita localhost, nomes .local e faixas de rede privadas. As páginas comparativas do fabricante mencionam modelos locais, então confirme antes de depender disso.',
        bullets: [
          'O serviço hospedado exige login com GitHub ou Google.',
          'Versão mais recente: 6.0.0, de 9 de dezembro de 2026.',
          'As ferramentas de arquivo rodam junto do seu app; o ciclo do agente, em um servidor do Frontman.',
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
        label: 'Modelos locais',
        anchor: 'local-models',
      },
      {
        label: 'O que é o Frontman?',
        anchor: 'what-is-frontman',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'data-flow',
      },
      {
        label: 'Preço e licença',
        anchor: 'pricing-license',
      },
      {
        label: 'Para quem é',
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
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leituras relacionadas',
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
            text: 'O Frontman coloca um chat ao lado do site em execução e transforma pedidos em linguagem comum em alterações de código ou do WordPress.',
          },
          {
            type: 'plain-terms',
            text: 'Você clica em um elemento, descreve a mudança e um modelo de IA que você conecta faz a edição pelo Frontman.',
          },
        ],
        items: [
          'Custo: cinco usos grátis por conta; depois, um plano pago hospedado ou um servidor seu.',
          'Público: os termos oferecem assinaturas hospedadas pagas apenas a empresas e profissionais, não a consumidores.',
          'WordPress: as mudanças são gravadas na instalação conectada, então um site no ar pode mudar na hora.',
          'Segredos: a documentação diz que arquivos .env dentro da raiz do código não ficam excluídos das ferramentas de arquivo.',
          'Manutenção: há versões frequentes, então não se aplica aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Frontman. O que se diz sobre o comportamento vem da documentação e do código.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Não dito de cara.** Um modelo no seu computador não é acessível por localhost. Veja [Modelos locais](#local-models).',
          '**Requisitos.** Next.js 15.5 ou 16, Astro 5 a 7 (Node.js 22.19 ou superior), Vite 5 ou superior, ou WordPress 6.0 com PHP 7.4.',
          '**Relatos abertos.** O rastreador de issues listava bugs abertos, entre eles um intitulado "OAuth sign-in stuck on Loading" (número 1333). São relatos, não constatações nossas.',
          '**Motivo de cautela.** O agente pode editar arquivos da raiz do código e, no WordPress, apagar ou alterar conteúdo. Use ambiente de testes e backups.',
          '**Alternativas.** Se o modelo precisa rodar no seu computador, compare os agentes [abaixo](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais: o que dizem o código e o site',
        content: [
          '**O Frontman funciona com o seu próprio modelo: você conecta uma conta de provedor, uma chave de API ou um endpoint personalizado compatível com OpenAI.** O registro de mudanças incluiu provedores personalizados na versão 5.0.0 e os descreve como "publicly reachable".',
          'No repositório que lemos, um módulo chamado PublicURL valida o endereço do provedor. Ele rejeita "localhost", nomes terminados em .local, .internal ou .localhost e faixas de IP privadas como 127.x, 10.x e 192.168.x. Não encontramos opção para desligar essa verificação, e o mesmo código está no servidor que você hospedaria.',
          'A [página de comparação do fabricante com o v0](https://frontman.sh/vs/v0/) diz que o Frontman funciona offline com um LLM local se o modelo e todos os serviços necessários rodarem localmente, e cita modelos locais na auto-hospedagem. Não conseguimos conciliar isso com a verificação de endereço. Quem hospeda pode mudar o código conforme a licença, e um modelo publicado em endereço público passaria no filtro, mas aí o tráfego deixa de ficar no seu computador.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'O que é o Frontman?',
        content: [
          '**O Frontman tem três partes: um painel no navegador, uma integração no seu projeto ou site WordPress e um servidor que executa o ciclo do agente.** A integração dá ao agente a página ao vivo, o CSS calculado, as rotas e os logs, então você aponta um elemento em vez de citar um arquivo.',
          'Por padrão, o servidor é o hospedado em api.frontman.sh. O repositório também traz o servidor para você rodar. No WordPress, o plugin pode, em vez disso, conectar um assistente externo como ChatGPT ou Claude por um endpoint MCP hospedado; nesse caso o assistente fornece o modelo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**As integrações JavaScript são instaladas com um comando no terminal; o plugin de WordPress, pelo diretório de plugins.**',
        ],
        columns: [
          'Opção',
          'Como conseguir',
        ],
        rows: [
          {
            Opção: 'Next.js',
            'Como conseguir': 'npx @frontman-ai/nextjs install',
          },
          {
            Opção: 'Astro',
            'Como conseguir': 'npx astro add @frontman-ai/astro',
          },
          {
            Opção: 'Vite',
            'Como conseguir': 'npx @frontman-ai/vite install',
          },
          {
            Opção: 'WordPress',
            'Como conseguir': '[Diretório de plugins](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            Opção: 'Site',
            'Como conseguir': '[frontman.sh](https://frontman.sh)',
          },
          {
            Opção: 'Código-fonte',
            'Como conseguir': '[Repositório no GitHub](https://github.com/frontman-ai/frontman)',
          },
          {
            Opção: 'Privacidade',
            'Como conseguir': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'A versão atual é a 6.0.0, publicada em 9 de dezembro de 2026 no [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**No serviço hospedado, pedidos, contexto de código, capturas de tela, logs e resultados passam pelos servidores do Frontman até o provedor de IA escolhido.** A política de privacidade diz que a hospedagem é principalmente na União Europeia, que credenciais salvas são criptografadas no servidor e que o conteúdo de clientes não treina modelos.',
          'O histórico de tarefas fica guardado até você apagá-lo, e backups podem reter dados apagados por até três meses. A política cita Heap para análise de produto, Sentry para erros e, no site público, Google Analytics após consentimento.',
          'Na auto-hospedagem, o servidor vai para sua infraestrutura, mas a documentação diz que a configuração de produção fornecida continua enviando erros do servidor ao projeto Sentry do Frontman, e o login exige uma conta WorkOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da política de privacidade e da documentação, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'Preço e licença',
        content: [
          '**A página de preços informa cinco usos grátis sem cartão e depois o Frontman Pro por € 15 por usuário ao mês ou € 150 ao ano, sem IVA.** O teste de 7 dias exige cartão de crédito e vira cobrança se não houver cancelamento. O uso do modelo é cobrado à parte pelo seu provedor de IA.',
          'A licença é dividida: Apache 2.0 para o cliente e as bibliotecas JavaScript, GPL-2.0-or-later para o plugin de WordPress e AGPL-3.0 para o servidor, com condições extras sobre IA que limitam treinamento e cópia assistida por IA. Leia os arquivos de licença antes de construir sobre ele; isto não é consultoria jurídica.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Equipes que querem que design ou marketing façam pequenos ajustes de interface**, depois revisados e publicados por um desenvolvedor.',
          '**Administradores de WordPress** que usam Gutenberg ou Elementor, mantêm backups e testam mudanças arriscadas em ambiente de testes.',
          '**Desenvolvedores que já pagam um provedor de IA** e aceitam que os pedidos saiam do computador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das edições.** A PromptQuorum não executou tarefas nem encontrou benchmark independente.',
          '**Uso local ou offline.** Não rodamos um servidor auto-hospedado com modelo local.',
          '**Esforço de auto-hospedagem.** A documentação não informa dimensionamento nem descreve uma pilha de produção completa com Docker Compose.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        content: [
          '**Estes agentes documentam suporte a modelos locais, por isso vale compará-los se o seu modelo precisa ficar no computador.**',
        ],
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Cline](/pt/power-local-llm/cline-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'VS Code e JetBrains; conecta ao Ollama',
          },
          {
            Ferramenta: '[Kilo Code](/pt/power-local-llm/kilo-code-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Agente de editor e terminal com autocompletar',
          },
          {
            Ferramenta: '[OpenCode](/pt/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Agente de terminal com modelos locais',
          },
        ],
        note: 'Confira preço e recursos atuais em cada página. Nenhum foi testado contra o Frontman.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Frontman funciona em um site em produção?',
            a: 'As integrações JavaScript são para o servidor de desenvolvimento, e o Frontman não faz deploy de código. O plugin de WordPress é diferente: grava na instalação que você conectar.',
          },
          {
            q: 'Posso usar minha assinatura do ChatGPT ou Claude?',
            a: 'A documentação cita conexões de conta para OpenAI e para contas Claude Pro ou Max da Anthropic elegíveis. Limites e termos do provedor continuam valendo.',
          },
          {
            q: 'Quem está por trás do Frontman?',
            a: 'O expediente legal indica a Boilerplate Ventures UG (haftungsbeschränkt), de Berlim, na Alemanha, como empresa responsável.',
          },
          {
            q: 'O Frontman é open source?',
            a: 'O repositório é público, com licenças diferentes por parte. O servidor acrescenta condições de IA à AGPL, então confira-as para o seu uso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Frontman é uma ideia focada e com versões frequentes: apontar no navegador o que mudar e receber uma edição revisável. Serve a empresas à vontade com um modelo na nuvem e um servidor hospedado ou próprio. Se o modelo precisa rodar no seu computador, escolha outra ferramenta ou confirme antes com o fabricante, porque o código do servidor que lemos rejeita endereços locais.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Frontman](https://frontman.sh) — descrição do produto, consultado em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/frontman-ai/frontman) — README, registro de mudanças, licenças e versão 6.0.0, consultado em 25 de dezembro de 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — verificação de endereço de provedores personalizados, consultado em 25 de dezembro de 2026.',
          '[Frontman vs v0](https://frontman.sh/vs/v0/) — afirmações sobre modelos locais, consultado em 25 de dezembro de 2026.',
          '[Guia de auto-hospedagem](https://frontman.sh/docs/reference/self-hosting/) — requisitos e telemetria, consultado em 25 de dezembro de 2026.',
          '[Documentação: limitações](https://frontman.sh/docs/using/limitations/) — acesso a arquivos, .env e links simbólicos, consultada em 25 de dezembro de 2026.',
          '[Preços](https://frontman.sh/pricing/) — planos e teste, consultados em 25 de dezembro de 2026.',
          '[Termos de uso](https://frontman.sh/terms/) — datados de 7 de outubro de 2026.',
          '[Política de privacidade](https://frontman.sh/privacy/) — datada de 5 de maio de 2026.',
          '[Expediente legal](https://frontman.sh/impressum/) — dados da empresa.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Cline](/pt/power-local-llm/cline-review) — agente de código aberto para VS Code e JetBrains.',
          '[Análise do Kilo Code](/pt/power-local-llm/kilo-code-review) — agente para editor e terminal.',
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — agente de terminal com modelos locais.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-ar.webp',
    title: 'مراجعة Frontman: خوادم النماذج على localhost مرفوضة',
    seoTitle: 'مراجعة Frontman: خوادم النماذج على localhost مرفوضة',
    intro: 'Frontman وكيل برمجة بالذكاء الاصطناعي متاح المصدر يعمل في المتصفح ويعدّل مشاريع Next.js وAstro وVite أو موقع WordPress. تشغّل الخدمة المستضافة شركة Boilerplate Ventures UG في برلين. تستند هذه المراجعة إلى موقع المشروع ومستودعه وشيفرته المصدرية وصفحة الأسعار والنصوص القانونية، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Frontman ولم تختبرها.',
    metaDescription: 'شيفرة خادم Frontman التي قرأناها ترفض عناوين النماذج على localhost. خطة Pro المستضافة للشركات فقط بسعر 15 يورو للمقعد شهريًا دون ضريبة القيمة المضافة.',
    twitterDescription: 'ما ينبغي معرفته قبل ربط Frontman بنموذج محلي، وكيف تعمل الخدمة المستضافة وكم تكلّف.',
    audience: 'للمطورين والمصممين ومالكي مواقع WordPress الذين يريدون معرفة ما إذا كان Frontman يستطيع استخدام نموذج على حاسوبهم، وما الذي يُرسل إلى الخادم، وكم يكلّف.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Frontman',
    targetKeywords: [
      'مراجعة frontman',
      'frontman ai',
      'frontman sh',
      'frontman نموذج محلي',
      'frontman ollama',
      'frontman محرر ووردبريس بالذكاء الاصطناعي',
      'frontman استضافة ذاتية',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman وكيل ذكاء اصطناعي يعدّل تطبيق الويب أو موقع WordPress من المتصفح.** **التحفظ لمستخدمي الذكاء الاصطناعي المحلي: يجب أن يكون لمزوّد النموذج المخصص عنوان عام، وشيفرة الخادم التي قرأناها في 25 ديسمبر 2026 ترفض خادم نماذج على localhost.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع Frontman استخدام ذكاء اصطناعي محلي على حاسوبك؟',
        answer: 'ليس عبر عنوان localhost. تفحص الشيفرة المصدرية التي قرأناها في 25 ديسمبر 2026 كل مزوّد مخصص متوافق مع OpenAI وترفض localhost وأسماء .local ونطاقات الشبكات الخاصة. صفحات المقارنة لدى المطوّر تذكر النماذج المحلية، فتأكد قبل الاعتماد على ذلك.',
        bullets: [
          'تتطلب الخدمة المستضافة تسجيل الدخول عبر GitHub أو Google.',
          'أحدث إصدار: 6.0.0 بتاريخ 9 ديسمبر 2026.',
          'تعمل أدوات الملفات بجوار تطبيقك، وتعمل حلقة الوكيل على خادم Frontman.',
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
        label: 'النماذج المحلية',
        anchor: 'local-models',
      },
      {
        label: 'ما هو Frontman؟',
        anchor: 'what-is-frontman',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'data-flow',
      },
      {
        label: 'السعر والترخيص',
        anchor: 'pricing-license',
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
            text: 'يضع Frontman لوحة محادثة بجانب موقعك الجاري تشغيله ويحوّل الطلبات بلغة عادية إلى تغييرات في الشيفرة أو في WordPress.',
          },
          {
            type: 'plain-terms',
            text: 'تنقر على عنصر وتصف التغيير، فينفّذه عبر Frontman نموذج ذكاء اصطناعي تربطه بنفسك.',
          },
        ],
        items: [
          'التكلفة: خمس استخدامات مجانية لكل حساب، ثم خطة مستضافة مدفوعة أو خادمك الخاص.',
          'الفئة المستهدفة: تقتصر الاشتراكات المستضافة المدفوعة وفق الشروط على الشركات والمهنيين، لا المستهلكين.',
          'WordPress: تُكتب التغييرات مباشرة في الموقع المتصل، لذا قد يتغير الموقع المنشور فورًا.',
          'الأسرار: تذكر الوثائق أن ملفات .env داخل جذر المصدر لا تُستثنى من أدوات الملفات.',
          'الصيانة: تصدر إصدارات باستمرار، فلا ينطبق تحذير المشروع المهجور.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum أداة Frontman ولم تشغّلها ولم تقِسها. ما يُذكر عن سلوكها مصدره الوثائق والشيفرة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما لا يظهر من البداية.** لا يمكن الوصول إلى نموذج على حاسوبك عبر localhost. راجع [النماذج المحلية](#local-models).',
          '**المتطلبات.** Next.js 15.5 أو 16، أو Astro من 5 إلى 7 (مع Node.js 22.19 أو أحدث)، أو Vite 5 أو أحدث، أو WordPress 6.0 مع PHP 7.4.',
          '**بلاغات مفتوحة.** كان متتبّع المشكلات يعرض أخطاء مفتوحة، منها بلاغ بعنوان "OAuth sign-in stuck on Loading" (رقم 1333). هذه بلاغات وليست نتائجنا.',
          '**سبب للحذر.** يستطيع الوكيل تعديل ملفات جذر المصدر، وحذف المحتوى أو تغييره في WordPress. استخدم بيئة تجريبية واحتفظ بنسخ احتياطية.',
          '**البدائل.** إذا لزم تشغيل النموذج على حاسوبك فقارن الوكلاء [أدناه](#vs-alternatives).',
        ],
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية: ما تقوله الشيفرة والموقع',
        content: [
          '**يعمل Frontman بنموذج تأتي به أنت: تربط حساب مزوّد أو مفتاح API أو نقطة نهاية مخصصة متوافقة مع OpenAI.** أضاف سجل التغييرات المزوّدين المخصصين في الإصدار 5.0.0 ووصفهم بأنهم "publicly reachable".',
          'في المستودع الذي قرأناه، تتحقق وحدة اسمها PublicURL من عنوان المزوّد. وهي ترفض "localhost" والأسماء المنتهية بـ .local أو .internal أو .localhost ونطاقات IP الخاصة مثل 127.x و10.x و192.168.x. لم نجد إعدادًا يعطّل هذا الفحص، والشيفرة نفسها في الخادم الذي تستضيفه بنفسك.',
          'تقول [صفحة المقارنة مع v0](https://frontman.sh/vs/v0/) لدى المطوّر إن Frontman يعمل دون اتصال مع نموذج LLM محلي إذا كان النموذج وكل الخدمات اللازمة تعمل محليًا، وتذكر النماذج المحلية عند الاستضافة الذاتية. لم نتمكن من التوفيق بين ذلك وفحص العناوين. يمكن لمن يستضيف بنفسه تعديل الشيفرة ضمن الترخيص، وسيمر نموذج منشور على عنوان عام من الفحص، لكن حركة البيانات حينها لا تبقى على حاسوبك.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'ما هو Frontman؟',
        content: [
          '**يتكوّن Frontman من ثلاثة أجزاء: لوحة في المتصفح، وتكامل داخل مشروعك أو موقع WordPress، وخادم يشغّل حلقة الوكيل.** يزوّد التكامل الوكيلَ بالصفحة الحية وCSS المحسوبة والمسارات والسجلات، فتشير إلى العنصر بدل تسمية ملف.',
          'الخادم الافتراضي هو المستضاف على api.frontman.sh. ويضم المستودع الخادم أيضًا لتشغيله بنفسك. وفي WordPress يمكن للإضافة بدلًا من ذلك ربط مساعد خارجي مثل ChatGPT أو Claude عبر نقطة MCP مستضافة، وحينها يوفّر المساعد النموذج.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تُثبَّت تكاملات JavaScript بأمر واحد في الطرفية، وتُثبَّت إضافة WordPress من دليل الإضافات.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Next.js',
            'كيفية الحصول عليه': 'npx @frontman-ai/nextjs install',
          },
          {
            'الخيار': 'Astro',
            'كيفية الحصول عليه': 'npx astro add @frontman-ai/astro',
          },
          {
            'الخيار': 'Vite',
            'كيفية الحصول عليه': 'npx @frontman-ai/vite install',
          },
          {
            'الخيار': 'WordPress',
            'كيفية الحصول عليه': '[دليل الإضافات](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[frontman.sh](https://frontman.sh)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[مستودع GitHub](https://github.com/frontman-ai/frontman)',
          },
          {
            'الخيار': 'الخصوصية',
            'كيفية الحصول عليه': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: 'الإصدار الحالي 6.0.0 نُشر في 9 ديسمبر 2026 على [GitHub](https://github.com/frontman-ai/frontman/releases).',
      },
      dataFlow: {
        id: 'data-flow',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**في الخدمة المستضافة تمر الطلبات وسياق الشيفرة ولقطات الشاشة والسجلات والنتائج عبر خوادم Frontman إلى مزوّد الذكاء الاصطناعي الذي تختاره.** تقول سياسة الخصوصية إن الاستضافة في الاتحاد الأوروبي أساسًا، وإن بيانات الاعتماد المحفوظة مشفرة على الخادم، وإن محتوى العملاء لا يُستخدم لتدريب النماذج.',
          'يبقى سجل المهام حتى تحذفه، وقد تحتفظ النسخ الاحتياطية بالبيانات المحذوفة حتى ثلاثة أشهر. تذكر السياسة Heap لتحليلات المنتج وSentry لمراقبة الأخطاء، وGoogle Analytics على الموقع العام بعد الموافقة.',
          'عند الاستضافة الذاتية ينتقل الخادم إلى بنيتك التحتية، لكن الوثائق تقول إن إعداد الإنتاج المرفق يرسل أخطاء الخادم إلى مشروع Sentry الخاص بـ Frontman، ويتطلب تسجيل الدخول حساب WorkOS.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال من سياسة الخصوصية والوثائق وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: 'السعر والترخيص',
        content: [
          '**تذكر صفحة الأسعار خمس استخدامات مجانية دون بطاقة، ثم Frontman Pro بسعر 15 يورو للمقعد شهريًا أو 150 يورو سنويًا دون ضريبة القيمة المضافة.** تتطلب التجربة لمدة 7 أيام بطاقة ائتمان وتتحول إلى مدفوعة ما لم تُلغَ. ويحاسبك مزوّد الذكاء الاصطناعي على استخدام النموذج بشكل منفصل.',
          'الترخيص مقسّم: Apache 2.0 للعميل ومكتبات JavaScript، وGPL-2.0-or-later لإضافة WordPress، وAGPL-3.0 للخادم مع شروط إضافية تخص الذكاء الاصطناعي تقيّد التدريب والنسخ بمساعدته. اقرأ ملفات الترخيص قبل البناء عليه؛ هذه ليست استشارة قانونية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الفرق التي تريد أن ينفّذ المصممون أو المسوقون تعديلات صغيرة على الواجهة** ثم يراجعها مطوّر وينشرها.',
          '**مديرو WordPress** الذين يستخدمون Gutenberg أو Elementor ويحتفظون بنسخ احتياطية ويختبرون التغييرات الحساسة في بيئة تجريبية.',
          '**المطورون الذين يدفعون أصلًا لمزوّد ذكاء اصطناعي** ويقبلون أن تغادر الطلبات حاسوبهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة التعديلات.** لم تنفّذ PromptQuorum أي مهمة ولم تجد اختبار أداء مستقلًا.',
          '**الاستخدام المحلي أو دون اتصال.** لم نشغّل خادمًا مستضافًا ذاتيًا مع نموذج محلي.',
          '**جهد الاستضافة الذاتية.** لا تقدّم الوثائق أرقامًا للموارد المطلوبة ولا تصف بيئة إنتاج كاملة بـ Docker Compose.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        content: [
          '**توثّق هذه الوكلاء دعم النماذج المحلية، لذا تستحق المقارنة إذا لزم أن يبقى النموذج على حاسوبك.**',
        ],
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Cline](/ar/power-local-llm/cline-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'يعمل مع VS Code وJetBrains ويتصل بـ Ollama',
          },
          {
            'الأداة': '[Kilo Code](/ar/power-local-llm/kilo-code-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'وكيل للمحرر والطرفية مع إكمال تلقائي',
          },
          {
            'الأداة': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'وكيل طرفية يدعم النماذج المحلية',
          },
        ],
        note: 'تحقق من السعر والميزات الحالية في صفحة كل أداة. لم تُختبر أي منها مقابل Frontman.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Frontman على موقع منشور للإنتاج؟',
            a: 'تكاملات JavaScript مخصصة لخادم التطوير، وFrontman لا ينشر الشيفرة. أما إضافة WordPress فتختلف: إنها تكتب في التثبيت الذي تربطه.',
          },
          {
            q: 'هل يمكنني استخدام اشتراكي في ChatGPT أو Claude؟',
            a: 'تذكر الوثائق ربط حسابات OpenAI وحسابات Claude Pro أو Max المؤهلة لدى Anthropic. وتبقى حدود المزوّد وشروطه سارية.',
          },
          {
            q: 'من يقف وراء Frontman؟',
            a: 'تحدد البيانات القانونية للموقع شركة Boilerplate Ventures UG (haftungsbeschränkt) في برلين بألمانيا بوصفها الجهة المسؤولة.',
          },
          {
            q: 'هل Frontman مفتوح المصدر؟',
            a: 'المستودع عام، بتراخيص مختلفة لكل جزء. يضيف الخادم شروطًا تخص الذكاء الاصطناعي إلى AGPL، فراجعها لاستخدامك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Frontman فكرة مركّزة بإصدارات متواصلة: تشير في المتصفح إلى ما يجب تغييره وتحصل على تعديل قابل للمراجعة. يناسب الشركات التي تقبل نموذجًا سحابيًا وخادمًا مستضافًا أو ذاتي التشغيل. وإذا كان شرطك تشغيل النموذج على حاسوبك فاختر أداة أخرى أو تأكد أولًا مع المطوّر، لأن شيفرة الخادم التي قرأناها ترفض العناوين المحلية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Frontman](https://frontman.sh) — وصف المنتج، قُرئ في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/frontman-ai/frontman) — ملف README وسجل التغييرات والتراخيص والإصدار 6.0.0، قُرئت في 25 ديسمبر 2026.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — فحص عناوين المزوّدين المخصصين، قُرئ في 25 ديسمبر 2026.',
          '[Frontman مقابل v0](https://frontman.sh/vs/v0/) — الأقوال حول النماذج المحلية، قُرئت في 25 ديسمبر 2026.',
          '[دليل الاستضافة الذاتية](https://frontman.sh/docs/reference/self-hosting/) — المتطلبات والقياس عن بعد، قُرئ في 25 ديسمبر 2026.',
          '[الوثائق: القيود](https://frontman.sh/docs/using/limitations/) — الوصول إلى الملفات و.env والروابط الرمزية، قُرئت في 25 ديسمبر 2026.',
          '[الأسعار](https://frontman.sh/pricing/) — الخطط والتجربة، قُرئت في 25 ديسمبر 2026.',
          '[شروط الاستخدام](https://frontman.sh/terms/) — بتاريخ 7 أكتوبر 2026.',
          '[سياسة الخصوصية](https://frontman.sh/privacy/) — بتاريخ 5 مايو 2026.',
          '[البيانات القانونية](https://frontman.sh/impressum/) — بيانات الشركة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل مفتوح المصدر لـ VS Code وJetBrains.',
          '[مراجعة Kilo Code](/ar/power-local-llm/kilo-code-review) — وكيل برمجة للمحرر والطرفية.',
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل طرفية يدعم النماذج المحلية.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-zh.webp',
    title: 'Frontman评测：localhost模型服务器会被拒绝',
    seoTitle: 'Frontman评测：localhost模型服务器会被拒绝',
    intro: 'Frontman 是一款源代码公开的 AI 编程智能体，在浏览器中运行，可编辑 Next.js、Astro、Vite 项目或 WordPress 网站。托管服务由柏林的 Boilerplate Ventures UG 运营。本评测基于 2026 年 12 月 25 日查阅的官网、代码仓库与源代码、价格页和法律文件；PromptQuorum 未安装或测试过 Frontman。',
    metaDescription: '经查阅，Frontman 服务器代码会拒绝 localhost 模型地址。面向企业客户的托管版 Pro 每席位每月 15 欧元（不含增值税）。在用本地 AI 前请先了解这些要点。',
    twitterDescription: '在把 Frontman 接到本地模型之前需要知道什么、托管服务如何运作、费用多少。',
    audience: '适合想了解 Frontman 能否使用自己电脑上的模型、会向服务器发送什么以及费用多少的开发者、设计师和 WordPress 站长。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Frontman 评测',
    targetKeywords: [
      'frontman 评测',
      'frontman ai',
      'frontman sh',
      'frontman 本地模型',
      'frontman ollama',
      'frontman wordpress AI 编辑器',
      'frontman 自托管',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman 是一款从浏览器修改你的网页应用或 WordPress 网站的 AI 智能体。** **本地 AI 用户要注意：自定义模型提供方必须有公网地址，我们于 2026 年 12 月 25 日查阅的服务器代码会拒绝 localhost 上的模型服务器。**',
    quickAnswerTop: {
      zh: {
        question: 'Frontman 能使用你自己电脑上的本地 AI 吗？',
        answer: '无法通过 localhost 地址使用。我们于 2026 年 12 月 25 日查阅的源代码会检查每个兼容 OpenAI 的自定义提供方，拒绝 localhost、.local 名称和私有网络网段。厂商的对比页面确实提到本地模型，依赖之前请先确认。',
        bullets: [
          '托管服务需要用 GitHub 或 Google 登录。',
          '最新版本为 2026 年 12 月 9 日发布的 6.0.0。',
          '文件工具在你的应用一侧运行，智能体循环在 Frontman 服务器上运行。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '本地模型',
        anchor: 'local-models',
      },
      {
        label: '什么是 Frontman？',
        anchor: 'what-is-frontman',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'data-flow',
      },
      {
        label: '价格与许可证',
        anchor: 'pricing-license',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'Frontman 在运行中的网站旁放置聊天面板，把日常语言的要求变成源代码或 WordPress 的改动。',
          },
          {
            type: 'plain-terms',
            text: '点击某个元素、描述要改什么，由你自行接入的 AI 模型通过 Frontman 完成修改。',
          },
        ],
        items: [
          '费用：每个账户 5 次免费使用，之后需订阅托管付费方案或自建服务器。',
          '对象：条款规定托管付费订阅仅面向企业和职业用户，不面向消费者。',
          'WordPress：改动直接写入所连接的站点，线上网站可能立即变化。',
          '密钥：文档称源码根目录内的 .env 文件不会从文件工具中排除。',
          '维护：持续发布新版本，因此不适用停止维护警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量 Frontman。关于其行为的说法来自官方文档和源代码。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**事先不易看到的一点。** 你电脑上的模型无法通过 localhost 访问。见[本地模型](#local-models)。',
          '**运行要求。** Next.js 15.5 或 16、Astro 5 至 7（Node.js 22.19 或更高）、Vite 5 或更高，或 WordPress 6.0 加 PHP 7.4。',
          '**未解决的反馈。** 问题追踪器中有未解决的错误报告，其中一条标题为“OAuth sign-in stuck on Loading”（编号 1333）。这些是他人报告，并非我们的发现。',
          '**需要谨慎的原因。** 智能体可以修改源码根目录内的文件，在 WordPress 中可删除或更改内容。请使用测试环境并做好备份。',
          '**替代方案。** 如果模型必须在你自己的电脑上运行，请查看[下方对比](#vs-alternatives)。',
        ],
      },
      localModels: {
        id: 'local-models',
        title: '本地模型：代码与官网分别怎么说',
        content: [
          '**Frontman 采用自带模型的方式：接入提供方账户、API 密钥或兼容 OpenAI 的自定义端点。** 更新日志显示自定义提供方在 5.0.0 版加入，并描述为“publicly reachable”。',
          '在我们查阅的仓库中，名为 PublicURL 的模块会校验自定义提供方地址。它拒绝“localhost”、以 .local、.internal 或 .localhost 结尾的名称，以及 127.x、10.x、192.168.x 等私有 IP 网段。我们未找到关闭该检查的设置，自托管服务器使用同一套代码。',
          '厂商的[与 v0 对比页面](https://frontman.sh/vs/v0/)称，只要模型和所需服务都在本地运行，Frontman 可用本地 LLM 离线工作，并在自托管部分提到本地模型。我们无法将其与地址检查对应起来。自托管者可在许可证范围内修改代码，放在公网地址上的模型也能通过检查，但那样流量就不再只停留在你的电脑上。',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: '什么是 Frontman？',
        content: [
          '**Frontman 由三部分组成：浏览器中的面板、嵌入你的项目或 WordPress 网站的集成组件，以及运行智能体循环的服务器。** 集成组件向智能体提供实时页面、计算后的 CSS、路由和日志，所以你可以直接指向元素，而不必说出文件名。',
          '默认服务器是托管在 api.frontman.sh 的版本。仓库中也包含服务器代码，可自行运行。对于 WordPress，插件还可以通过托管的 MCP 端点连接 ChatGPT 或 Claude 等外部助手，此时模型由该助手提供。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**JavaScript 集成在终端用一条命令安装；WordPress 插件从插件目录安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Next.js',
            '获取方式': 'npx @frontman-ai/nextjs install',
          },
          {
            '选项': 'Astro',
            '获取方式': 'npx astro add @frontman-ai/astro',
          },
          {
            '选项': 'Vite',
            '获取方式': 'npx @frontman-ai/vite install',
          },
          {
            '选项': 'WordPress',
            '获取方式': '[插件目录](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            '选项': '官网',
            '获取方式': '[frontman.sh](https://frontman.sh)',
          },
          {
            '选项': '源代码',
            '获取方式': '[GitHub 仓库](https://github.com/frontman-ai/frontman)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: '当前版本 6.0.0 于 2026 年 12 月 9 日在 [GitHub](https://github.com/frontman-ai/frontman/releases) 发布。',
      },
      dataFlow: {
        id: 'data-flow',
        title: '数据流向与隐私',
        content: [
          '**使用托管服务时，提示词、代码上下文、截图、日志和结果经 Frontman 服务器发送给你选择的 AI 提供方。** 隐私政策称托管主要位于欧盟，保存的凭据在服务器端加密，客户内容不用于训练模型。',
          '任务历史保存到你删除为止，备份中已删除的数据最长可保留三个月。政策提到用于产品分析的 Heap、错误监控的 Sentry，以及公开网站上经同意后使用的 Google Analytics。',
          '自托管会把服务器迁到你的基础设施，但文档称随附的生产配置仍会把服务器错误发送到 Frontman 的 Sentry 项目，登录还需要 WorkOS 账户。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为隐私政策和文档中的说法，并非审计结果。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: '价格与许可证',
        content: [
          '**价格页称先有 5 次免费使用（无需银行卡），之后 Frontman Pro 为每席位每月 15 欧元或每年 150 欧元，不含增值税。** 7 天试用需要信用卡，不取消将转为付费。模型用量由你的 AI 提供方另行收费。',
          '许可证分为几部分：客户端和 JavaScript 库为 Apache 2.0，WordPress 插件为 GPL-2.0-or-later，服务器为 AGPL-3.0，并附加限制 AI 训练和 AI 辅助复制的条款。基于它开发前请阅读许可证文件；本文不构成法律意见。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**希望让设计或市场人员做小幅界面修改的团队**，再由开发者审核上线。',
          '**使用 Gutenberg 或 Elementor 的 WordPress 管理员**，并做好备份、在测试环境验证高风险改动。',
          '**已经在为 AI 提供方付费的开发者**，且接受请求会离开自己的电脑。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**修改质量。** PromptQuorum 未执行任何任务，也未找到独立基准测试。',
          '**本地或离线使用。** 我们没有运行接入本地模型的自托管服务器。',
          '**自托管工作量。** 文档未给出资源规格，也未描述完整的 Docker Compose 生产部署方案。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        content: [
          '**以下编程智能体在文档中说明支持本地模型，如果模型必须留在自己电脑上，值得对比。**',
        ],
        columns: [
          '工具',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Cline](/zh/power-local-llm/cline-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '支持 VS Code 和 JetBrains，可连接 Ollama',
          },
          {
            '工具': '[Kilo Code](/zh/power-local-llm/kilo-code-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '编辑器与终端智能体，带代码补全',
          },
          {
            '工具': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '支持本地模型的终端智能体',
          },
        ],
        note: '请在各自页面核对最新价格和功能。以上均未与 Frontman 进行对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Frontman 能用于线上生产网站吗？',
            a: 'JavaScript 集成面向开发服务器，Frontman 不会部署代码。WordPress 插件不同：它会直接写入你所连接的站点。',
          },
          {
            q: '可以用我的 ChatGPT 或 Claude 订阅吗？',
            a: '文档列出了 OpenAI 账户连接，以及符合条件的 Anthropic Claude Pro 或 Max 账户连接。提供方的限额和条款仍然适用。',
          },
          {
            q: 'Frontman 背后是谁？',
            a: '网站法律信息标明德国柏林的 Boilerplate Ventures UG (haftungsbeschränkt) 为负责公司。',
          },
          {
            q: 'Frontman 是开源的吗？',
            a: '仓库是公开的，不同部分许可证不同。服务器在 AGPL 之外还有与 AI 相关的附加条款，请按你的用途核对。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Frontman 思路专注、版本更新活跃：在浏览器里指出要改的地方，得到可审查的修改。它适合接受云端模型，并使用托管或自建服务器的企业。如果你要求模型在自己电脑上运行，由于我们查阅的服务器代码拒绝本地地址，请选择其他工具，或先向厂商确认。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Frontman 官网](https://frontman.sh) — 产品说明，2026 年 12 月 25 日查阅。',
          '[GitHub 仓库](https://github.com/frontman-ai/frontman) — README、更新日志、许可证与 6.0.0 版本，2026 年 12 月 25 日查阅。',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — 自定义提供方地址检查，2026 年 12 月 25 日查阅。',
          '[Frontman 与 v0 对比](https://frontman.sh/vs/v0/) — 关于本地模型的说法，2026 年 12 月 25 日查阅。',
          '[自托管指南](https://frontman.sh/docs/reference/self-hosting/) — 运行要求与遥测，2026 年 12 月 25 日查阅。',
          '[文档：限制说明](https://frontman.sh/docs/using/limitations/) — 文件访问、.env 与符号链接，2026 年 12 月 25 日查阅。',
          '[价格](https://frontman.sh/pricing/) — 方案与试用，2026 年 12 月 25 日查阅。',
          '[使用条款](https://frontman.sh/terms/) — 日期为 2026 年 10 月 7 日。',
          '[隐私政策](https://frontman.sh/privacy/) — 日期为 2026 年 5 月 5 日。',
          '[法律声明](https://frontman.sh/impressum/) — 公司信息。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cline 评测](/zh/power-local-llm/cline-review) — 适用于 VS Code 和 JetBrains 的开源智能体。',
          '[Kilo Code 评测](/zh/power-local-llm/kilo-code-review) — 编辑器与终端编程智能体。',
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — 支持本地模型的终端智能体。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/frontman-review-hero-ko.webp',
    title: 'Frontman 리뷰: localhost 모델 서버는 거부됩니다',
    seoTitle: 'Frontman 리뷰: localhost 모델 서버는 거부됩니다',
    intro: 'Frontman은 브라우저에서 동작하며 Next.js, Astro, Vite 프로젝트나 WordPress 사이트를 편집하는 소스 공개형 AI 코딩 에이전트입니다. 호스팅 서비스는 베를린의 Boilerplate Ventures UG가 운영합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 저장소와 소스 코드, 가격 페이지, 법률 문서를 근거로 하며, PromptQuorum은 Frontman을 설치하거나 테스트하지 않았습니다.',
    metaDescription: '확인한 Frontman 서버 코드는 localhost 모델 주소를 거부합니다. 사업자 전용 호스팅 Pro 요금제는 좌석당 월 15유로(부가세 별도)입니다. 로컬 AI 전에 확인하십시오.',
    twitterDescription: 'Frontman을 로컬 모델에 연결하기 전에 알아둘 점, 호스팅 서비스의 작동 방식과 비용을 정리했습니다.',
    audience: 'Frontman이 자기 컴퓨터의 모델을 쓸 수 있는지, 서버로 무엇이 전송되는지, 비용이 얼마인지 알고 싶은 개발자, 디자이너, WordPress 운영자를 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Frontman 리뷰',
    targetKeywords: [
      'frontman 리뷰',
      'frontman ai',
      'frontman sh',
      'frontman 로컬 모델',
      'frontman ollama',
      'frontman wordpress AI 편집기',
      'frontman 셀프 호스팅',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Frontman은 브라우저에서 웹 앱이나 WordPress 사이트를 수정하는 AI 에이전트입니다.** **로컬 AI 사용자가 주의할 점은 사용자 지정 모델 제공자에 공개 주소가 필요하며, 2026년 12월 25일에 확인한 서버 코드가 localhost의 모델 서버를 거부한다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Frontman은 내 컴퓨터의 로컬 AI를 사용할 수 있습니까?',
        answer: 'localhost 주소로는 사용할 수 없습니다. 2026년 12월 25일에 확인한 소스 코드는 OpenAI 호환 사용자 지정 제공자를 모두 검사해 localhost, .local 이름, 사설 네트워크 대역을 거부합니다. 제작사의 비교 페이지는 로컬 모델을 언급하므로, 의존하기 전에 확인하십시오.',
        bullets: [
          '호스팅 서비스는 GitHub 또는 Google 로그인이 필요합니다.',
          '최신 버전은 2026년 12월 9일 자 6.0.0입니다.',
          '파일 도구는 앱 쪽에서, 에이전트 루프는 Frontman 서버에서 실행됩니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: '로컬 모델',
        anchor: 'local-models',
      },
      {
        label: 'Frontman이란',
        anchor: 'what-is-frontman',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'data-flow',
      },
      {
        label: '가격과 라이선스',
        anchor: 'pricing-license',
      },
      {
        label: '적합한 사용자',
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
            text: 'Frontman은 실행 중인 사이트 옆에 채팅 창을 두고, 일상 언어 요청을 소스 코드나 WordPress 변경으로 바꿉니다.',
          },
          {
            type: 'plain-terms',
            text: '요소를 클릭하고 바꿀 내용을 말하면, 직접 연결한 AI 모델이 Frontman을 통해 수정합니다.',
          },
        ],
        items: [
          '비용: 계정당 무료 사용 5회 후에는 유료 호스팅 요금제 또는 자체 서버가 필요합니다.',
          '대상: 약관상 유료 호스팅 구독은 사업자와 업무 사용자에게만 제공되며 소비자는 제외됩니다.',
          'WordPress: 변경 사항이 연결된 설치본에 바로 기록되므로 운영 중인 사이트가 즉시 바뀔 수 있습니다.',
          '비밀 정보: 문서에 따르면 소스 루트 안의 .env 파일은 파일 도구 대상에서 제외되지 않습니다.',
          '유지보수: 릴리스가 계속 나오고 있어 방치 프로젝트 경고 대상이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Frontman을 설치, 실행, 측정하지 않았습니다. 동작에 관한 내용은 문서와 소스 코드에 근거합니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**미리 눈에 띄지 않는 점.** 내 컴퓨터의 모델은 localhost로 접근할 수 없습니다. [로컬 모델](#local-models)을 참고하십시오.',
          '**요구 사항.** Next.js 15.5 또는 16, Astro 5~7(Node.js 22.19 이상), Vite 5 이상, 또는 WordPress 6.0과 PHP 7.4가 필요합니다.',
          '**열린 보고.** 이슈 트래커에는 해결되지 않은 버그 보고가 있으며, "OAuth sign-in stuck on Loading"(1333번)도 그중 하나입니다. 이는 보고된 내용이며 저희의 확인 결과가 아닙니다.',
          '**주의할 이유.** 에이전트는 소스 루트 안의 파일을 고칠 수 있고, WordPress에서는 콘텐츠를 삭제하거나 바꿀 수 있습니다. 스테이징과 백업을 사용하십시오.',
          '**대안.** 모델이 내 컴퓨터에서 돌아야 한다면 [아래 비교](#vs-alternatives)를 확인하십시오.',
        ],
      },
      localModels: {
        id: 'local-models',
        title: '로컬 모델: 코드와 공식 사이트의 설명',
        content: [
          '**Frontman은 모델을 직접 연결하는 방식으로, 제공자 계정, API 키 또는 OpenAI 호환 사용자 지정 엔드포인트를 연결합니다.** 변경 기록상 사용자 지정 제공자는 5.0.0에서 추가되었고 "publicly reachable"로 설명됩니다.',
          '확인한 저장소에서는 PublicURL이라는 모듈이 제공자 주소를 검사합니다. "localhost", .local·.internal·.localhost로 끝나는 이름, 127.x, 10.x, 192.168.x 같은 사설 IP 대역을 거부합니다. 이 검사를 끄는 설정은 찾지 못했고, 직접 호스팅하는 서버에도 같은 코드가 들어 있습니다.',
          '제작사의 [v0 비교 페이지](https://frontman.sh/vs/v0/)는 모델과 필요한 서비스를 모두 로컬에서 실행하면 로컬 LLM으로 오프라인 사용이 가능하다고 하며, 셀프 호스팅에서 로컬 모델을 언급합니다. 저희는 이를 주소 검사와 맞춰 볼 수 없었습니다. 셀프 호스팅 사용자는 라이선스 범위에서 코드를 바꿀 수 있고 공개 주소의 모델은 검사를 통과하지만, 그 경우 트래픽이 내 컴퓨터에만 머물지 않습니다.',
        ],
      },
      overview: {
        id: 'what-is-frontman',
        title: 'Frontman이란',
        content: [
          '**Frontman은 브라우저 패널, 프로젝트나 WordPress 사이트에 넣는 통합 구성 요소, 에이전트 루프를 실행하는 서버의 세 부분으로 이뤄집니다.** 통합 구성 요소가 실제 화면, 계산된 CSS, 라우트, 로그를 전달하므로 파일 이름 대신 요소를 가리켜 요청할 수 있습니다.',
          '기본 서버는 api.frontman.sh의 호스팅 버전입니다. 저장소에는 서버 코드도 있어 직접 운영할 수 있습니다. WordPress에서는 플러그인이 호스팅 MCP 엔드포인트를 통해 ChatGPT나 Claude 같은 외부 어시스턴트를 연결할 수도 있으며, 이때 모델은 해당 어시스턴트가 제공합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**JavaScript 통합은 터미널 명령 하나로, WordPress 플러그인은 플러그인 디렉터리에서 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Next.js',
            '받는 방법': 'npx @frontman-ai/nextjs install',
          },
          {
            '항목': 'Astro',
            '받는 방법': 'npx astro add @frontman-ai/astro',
          },
          {
            '항목': 'Vite',
            '받는 방법': 'npx @frontman-ai/vite install',
          },
          {
            '항목': 'WordPress',
            '받는 방법': '[플러그인 디렉터리](https://wordpress.org/plugins/frontman-agentic-ai-editor/)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[frontman.sh](https://frontman.sh)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub 저장소](https://github.com/frontman-ai/frontman)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[frontman.sh/privacy](https://frontman.sh/privacy/)',
          },
        ],
        note: '현재 버전 6.0.0은 2026년 12월 9일 [GitHub](https://github.com/frontman-ai/frontman/releases)에 게시되었습니다.',
      },
      dataFlow: {
        id: 'data-flow',
        title: '데이터 흐름과 개인정보',
        content: [
          '**호스팅 서비스에서는 프롬프트, 코드 맥락, 스크린샷, 로그, 결과가 Frontman 서버를 거쳐 선택한 AI 제공자에게 전달됩니다.** 개인정보 처리방침에 따르면 호스팅은 주로 EU에서 이뤄지고, 저장한 자격 증명은 서버에서 암호화되며, 고객 콘텐츠는 모델 학습에 쓰지 않습니다.',
          '작업 기록은 삭제할 때까지 보관되며, 삭제한 데이터가 백업에 최대 3개월 남을 수 있습니다. 처리방침에는 제품 분석용 Heap, 오류 모니터링용 Sentry, 공개 웹사이트의 동의 기반 Google Analytics가 명시되어 있습니다.',
          '셀프 호스팅하면 서버가 자체 인프라로 옮겨지지만, 문서에 따르면 제공되는 운영 설정은 서버 오류를 계속 Frontman의 Sentry 프로젝트로 보내며, 로그인에는 WorkOS 계정이 필요합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 처리방침과 문서의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      pricing: {
        id: 'pricing-license',
        title: '가격과 라이선스',
        content: [
          '**가격 페이지에 따르면 카드 없이 무료 사용 5회 후 Frontman Pro는 좌석당 월 15유로 또는 연 150유로(부가세 별도)입니다.** 7일 체험에는 신용카드가 필요하며 해지하지 않으면 유료로 전환됩니다. 모델 사용료는 AI 제공자가 별도로 청구합니다. 원화 가격은 게시되어 있지 않습니다.',
          '라이선스는 나뉘어 있습니다. 클라이언트와 JavaScript 라이브러리는 Apache 2.0, WordPress 플러그인은 GPL-2.0-or-later, 서버는 AGPL-3.0이며 AI 학습과 AI를 이용한 복제를 제한하는 추가 조항이 있습니다. 활용하기 전에 라이선스 파일을 읽어 보십시오. 법률 자문이 아닙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**디자인이나 마케팅 담당자가 작은 화면 수정을 하고** 개발자가 검토해 배포하려는 팀.',
          '**Gutenberg나 Elementor를 쓰는 WordPress 관리자**로 백업을 두고 위험한 변경은 스테이징에서 시험하는 사람.',
          '**이미 AI 제공자에게 비용을 내는 개발자**로 요청이 컴퓨터 밖으로 나가는 것을 받아들이는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**수정 품질.** PromptQuorum은 작업을 실행하지 않았고 독립 벤치마크도 찾지 못했습니다.',
          '**로컬·오프라인 사용.** 로컬 모델을 연결한 셀프 호스팅 서버를 운영해 보지 않았습니다.',
          '**셀프 호스팅 부담.** 문서는 권장 사양을 제시하지 않으며, 완전한 Docker Compose 운영 구성도 설명하지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        content: [
          '**다음 코딩 에이전트는 로컬 모델 지원을 문서로 밝히므로, 모델이 컴퓨터에 머물러야 한다면 비교해 볼 만합니다.**',
        ],
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Cline](/ko/power-local-llm/cline-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': 'VS Code·JetBrains 지원, Ollama 연결',
          },
          {
            '도구': '[Kilo Code](/ko/power-local-llm/kilo-code-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '자동 완성을 갖춘 편집기·터미널 에이전트',
          },
          {
            '도구': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '로컬 모델을 지원하는 터미널 에이전트',
          },
        ],
        note: '최신 가격과 기능은 각 페이지에서 확인하십시오. Frontman과 비교 테스트한 도구는 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '운영 중인 사이트에서도 쓸 수 있습니까?',
            a: 'JavaScript 통합은 개발 서버용이며 Frontman은 코드를 배포하지 않습니다. WordPress 플러그인은 다르게, 연결한 설치본에 직접 기록합니다.',
          },
          {
            q: 'ChatGPT나 Claude 구독을 사용할 수 있습니까?',
            a: '문서에는 OpenAI 계정 연결과 자격이 되는 Anthropic Claude Pro 또는 Max 계정 연결이 안내되어 있습니다. 제공자의 한도와 약관은 그대로 적용됩니다.',
          },
          {
            q: 'Frontman은 누가 만듭니까?',
            a: '법적 고지에는 독일 베를린의 Boilerplate Ventures UG (haftungsbeschränkt)가 책임 회사로 명시되어 있습니다.',
          },
          {
            q: 'Frontman은 오픈소스입니까?',
            a: '저장소는 공개되어 있으며 부분마다 라이선스가 다릅니다. 서버에는 AGPL 외에 AI 관련 추가 조항이 있으므로 용도에 맞는지 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Frontman은 브라우저에서 바꿀 부분을 가리키면 검토 가능한 수정이 나오는, 초점이 뚜렷한 도구이며 릴리스도 활발합니다. 클라우드 모델과 호스팅 또는 자체 서버를 받아들일 수 있는 사업자에게 맞습니다. 모델이 반드시 내 컴퓨터에서 돌아야 한다면, 확인한 서버 코드가 로컬 주소를 거부하므로 다른 도구를 고르거나 먼저 제작사에 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Frontman 웹사이트](https://frontman.sh) — 제품 설명, 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/frontman-ai/frontman) — README, 변경 기록, 라이선스, 6.0.0 릴리스, 2026년 12월 25일 확인.',
          '[public_url.ex](https://github.com/frontman-ai/frontman/blob/main/apps/frontman_server/lib/frontman_server/public_url.ex) — 사용자 지정 제공자 주소 검사, 2026년 12월 25일 확인.',
          '[Frontman과 v0 비교](https://frontman.sh/vs/v0/) — 로컬 모델 관련 설명, 2026년 12월 25일 확인.',
          '[셀프 호스팅 안내](https://frontman.sh/docs/reference/self-hosting/) — 요구 사항과 원격 측정, 2026년 12월 25일 확인.',
          '[문서: 제한 사항](https://frontman.sh/docs/using/limitations/) — 파일 접근, .env, 심볼릭 링크, 2026년 12월 25일 확인.',
          '[가격](https://frontman.sh/pricing/) — 요금제와 체험, 2026년 12월 25일 확인.',
          '[이용 약관](https://frontman.sh/terms/) — 2026년 10월 7일 자.',
          '[개인정보 처리방침](https://frontman.sh/privacy/) — 2026년 5월 5일 자.',
          '[법적 고지](https://frontman.sh/impressum/) — 회사 정보.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Cline 리뷰](/ko/power-local-llm/cline-review) — VS Code와 JetBrains용 오픈소스 에이전트.',
          '[Kilo Code 리뷰](/ko/power-local-llm/kilo-code-review) — 편집기와 터미널용 코딩 에이전트.',
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 로컬 모델을 지원하는 터미널 에이전트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
