// Stella Review: open-source legal workspace (stella labs, s.r.o.)
// Slug: stella-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/stella/stella (README, docs/self-hosting.md, docs/releases.md,
// apps/desktop/README.md, source at tag v0.9.140), stll.app (privacy, terms, imprint). Fact file: docs/name-search-facts/stella.md.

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
    theme: 'RAG & Document Chat',
    title: 'Stella on a Local Model: Check Chat Attachments First',
    seoTitle: 'Stella on a Local Model: Check Chat Attachments First',
    intro: 'Stella is an open-source legal workspace for matters, documents, review and an AI agent, made by stella labs, s.r.o. in Ostrava, Czech Republic. You can [host it yourself](https://github.com/stella/stella/blob/main/docs/self-hosting.md) and point it at your own model server. This review is based on the repository, the self-hosting guide and the legal pages at [stll.app](https://stll.app), read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Per its v0.9.140 code, Stella refuses a PDF attached to chat when the model is on your own server. Also: self-hosting needs, desktop app, licence.',
    twitterDescription: 'Stella is an Apache-2.0 legal workspace you can self-host. Check how it treats chat attachments on your own model server before you plan around it.',
    audience: 'Lawyers, legal operations staff and self-hosters who want to know what Stella needs to run, what a local model can and cannot do in it, and what leaves their machine.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Stella review',
    targetKeywords: [
      'stella legal workspace',
      'stll.app review',
      'stella self-hosting',
      'open source legal ai workspace',
      'stella ollama',
      'local llm legal documents',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella is an open-source legal workspace that can run its AI on your own OpenAI-compatible model server.** **One limit to check first: per its [v0.9.140 source code](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts), a PDF attached directly to a chat is refused when the model is on that server.**',
    quickAnswerTop: {
      en: {
        question: 'Can Stella use a local model?',
        answer: 'Yes. The [self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md) says an organization can run Stella\'s AI on its own OpenAI-compatible server; the project\'s configuration files name Ollama as an example address.',
        bullets: [
          'You enter the API address, the model ids, each context window and whether the model calls tools.',
          'Stella lists no model of its own for this route; you choose and run it.',
          'The desktop app can also transcribe dictation on your computer.',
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
        label: 'Before You Install Stella',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Stella?',
        anchor: 'what-is-stella',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Using Your Own Model Server',
        anchor: 'own-model-server',
      },
      {
        label: 'What You Need to Self-Host',
        anchor: 'requirements',
      },
      {
        label: 'Features in the Project Documentation',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Stella is a self-hostable, open-source web workspace for legal matters and documents with an AI agent.',
          },
          {
            type: 'plain-terms',
            text: 'It is software a legal team runs on its own servers to keep files, review documents and ask an assistant about them.',
          },
        ],
        items: [
          'Version 0.9.140 was released on 24 December 2026 and commits continued on 25 December, so no stale-project warning applies.',
          'Licence: Apache-2.0, with the source on GitHub.',
          'The project calls itself beta, and its terms say the service may contain defects, change or be discontinued.',
          'No price list is published; the terms say parts may be free, usage-based or paid.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or run Stella. Statements about behaviour come from the project\'s documents and source code.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Stella',
        content: '**Stella is a full server application with a database and several services, not a single download.**',
        items: [
          'What a quick look does not show: chat attachments behave differently on your own model server (see below).',
          'Known limit: a model server on your own network stays blocked until the operator lists its address in the server settings.',
          'Be careful: the project says it does not give legal advice and that AI output can be wrong, so check every answer against the source document.',
          'Alternatives: [Return Editor](/power-local-llm/return-editor-review), [Kotaemon](/power-local-llm/kotaemon-review), [Onyx](/power-local-llm/onyx-review) or [Open Notebook](/power-local-llm/open-notebook-review).',
          'What this page adds: the attachment limit, the network setting and the required services in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'What Is Stella?',
        content: [
          '**Stella puts client matters, documents, a Word (.docx) editor, document review and an AI agent into one web workspace.** The [repository](https://github.com/stella/stella) is published by stella labs.',
          'It is not the [Atari 2600 emulator called Stella](https://github.com/stella-emu/stella), which is a different project.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**For your own infrastructure you need a terminal and Docker; the desktop installers are companions to a running Stella server.**',
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: 'Self-hosted server',
            'How to get it': '[Self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose file and web app built from source',
          },
          {
            Option: 'Desktop app, macOS',
            'How to get it': '[Universal .dmg](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            Option: 'Desktop app, Windows',
            'How to get it': '[x64 installer](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [ARM64 installer](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            Option: 'Hosted preview',
            'How to get it': '[my.stll.app](https://my.stll.app)',
          },
          {
            Option: 'Website',
            'How to get it': '[stll.app](https://stll.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'Version reviewed: 0.9.140 ([release page](https://github.com/stella/stella/releases/tag/v0.9.140), 24 December 2026). The [desktop README](https://github.com/stella/stella/blob/main/apps/desktop/README.md) describes the app as opening Office documents from Stella in your local programs, keeping a clipboard history and offering dictation. Running your own server requires a terminal and a developer environment.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'Using Your Own Model Server',
        content: [
          '**Set it up under Organization settings, AI, OpenAI-compatible server.** Stella checks the address by asking the server for its model list and refuses a model id the server does not report.',
        ],
        items: [
          'A public server must use HTTPS. A server on a private network or the same machine works only if the operator adds it to `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.',
          'The [capability file](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) marks PDF input as unsupported for this route, and the [chat check](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) refuses an attached PDF with "This model cannot read one of the attached documents". Word, Excel, plain-text, CSV and Markdown files are [turned into text first](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts), so this check does not stop them.',
          'Images are passed through; a model without vision rejects them.',
          'Tool calling is whatever you declare for each model, so pick a model that handles tools well if you want the agent.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This comes from reading the code of the v0.9.140 tag, not from running it. It concerns files attached directly to a chat; it says nothing about how the agent reads documents already stored in a matter.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need to Self-Host',
        content: [
          '**The self-hosting guide lists the services below, in addition to the model server.**',
        ],
        columns: ["Component", "Requirement"],
        rows: [
          {
            Component: 'Database',
            Requirement: 'PostgreSQL 18 or newer',
          },
          {
            Component: 'Queue and cache',
            Requirement: 'Redis or Valkey',
          },
          {
            Component: 'File storage',
            Requirement: 'RustFS',
          },
          {
            Component: 'Document conversion',
            Requirement: 'Gotenberg',
          },
          {
            Component: 'Memory',
            Requirement: '2 GB RAM minimum',
          },
          {
            Component: 'Web app',
            Requirement: 'Separate server process',
          },
        ],
        note: 'The 2 GB figure is the guide\'s minimum for Stella; it does not cover the memory your language model needs.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Project Documentation',
        content: [
          '**These features are described in the README; none was tested here.**',
        ],
        items: [
          '**Tabular Review.** Answers extracted from a set of documents into a table tied to a matter.',
          '**Agent with approvals.** Chat over matters, files and business registries, with source previews.',
          '**Legal sources.** Case-law tools and typed clients for company registries such as Companies House and SEC EDGAR.',
          '**Anonymization.** A separate component for removing identifying details before text reaches a model.',
          '**MCP server and CLI.** Other tools can reach matters and documents with the same permissions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**On your own server, the data stays in the database and storage you run, and prompts go to the AI provider you configure.** With the hosted service, the [privacy policy](https://stll.app/privacy/) names AWS in Frankfurt for storage, PostHog in the EU for product analytics and Polar for payments.',
          'In the desktop app, dictation can be set to run on your computer (Apple Silicon Macs and Windows) after a speech model download, or to send audio to a cloud model; choose the local setting for client material. See the [desktop app description](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Using your own model server does not by itself make a setup compliant with professional secrecy or data protection rules. This is not legal advice.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ["App", "Platforms", "Licence / price", "Key difference"],
        rows: [
          {
            App: '[Return Editor](/power-local-llm/return-editor-review)',
            Platforms: 'Mac, Windows',
            'Licence / price': 'Closed source / freemium',
            'Key difference': 'Desktop contract editor with a bundled local model',
          },
          {
            App: '[Kotaemon](/power-local-llm/kotaemon-review)',
            Platforms: 'Windows, Mac, Linux',
            'Licence / price': 'Apache-2.0 / free',
            'Key difference': 'Document chat with citations, lighter to run',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Platforms: 'Web, Linux',
            'Licence / price': 'MIT core / freemium',
            'Key difference': 'Team search and chat across company sources',
          },
          {
            App: '[Open Notebook](/power-local-llm/open-notebook-review)',
            Platforms: 'Windows, Mac, Linux (Docker)',
            'Licence / price': 'MIT / free',
            'Key difference': 'Research notebooks over your own sources',
          },
        ],
        note: 'Check each project\'s current licence and platforms; none was tested against Stella.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an AI key to start Stella?',
            a: 'The README says the first login on a self-hosted instance needs neither an email provider nor an AI key; AI features need a provider you add in settings or for the whole instance.',
          },
          {
            q: 'Which languages of law does it cover?',
            a: 'The registry clients and case-law tools are built per country, and the project lists many registries as open tasks, so check your jurisdiction in the repository before relying on it.',
          },
          {
            q: 'Does the desktop app work without a server?',
            a: 'No. It connects to the hosted service or to a self-hosted instance that you approve in the app.',
          },
          {
            q: 'Do desktop builds expire?',
            a: 'In effect, yes: the release documentation says the server refuses a desktop build once a newer one has been out for 30 days, so plan updates if you manage devices.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Stella is a very actively developed, Apache-licensed workspace for legal teams that can host it and want their own model behind the agent. It is beta software with a sizeable service stack, so test the model-server route described above with your own files first. It suits a team with someone who runs servers; a single lawyer who wants a local tool without administration is better served by a desktop app.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Stella repository and README](https://github.com/stella/stella), read 25 December 2026.',
          '[Release v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 24 December 2026.',
          '[Self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[Capability declarations at v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) and [chat attachment check](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[Desktop app README](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[Privacy policy](https://stll.app/privacy/), [terms](https://stll.app/terms/) and [imprint](https://stll.app/imprint/).',
          '[Stella Atari emulator](https://github.com/stella-emu/stella), a different project.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Return Editor Review](/power-local-llm/return-editor-review) — a desktop contract editor with local AI.',
          '[Kotaemon Review](/power-local-llm/kotaemon-review) — self-hosted document chat.',
          '[Onyx Review](/power-local-llm/onyx-review) — team search and chat.',
          '[Open Notebook Review](/power-local-llm/open-notebook-review) — research notebooks.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
      originalSource: 'https://stll.app',
    nugget: {
      angle: 'check chat attachments on a local model',
      fact: 'At tag v0.9.140 the code refuses a PDF attached directly to a chat when the model is served by the organization\'s own OpenAI-compatible server.',
      sourceUrl: 'https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts',
      readDate: '2026-12-25',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Stella on a Local Model: Check Chat Attachments First',
      description: 'Per its v0.9.140 code, Stella refuses a PDF attached to chat when the model is on your own server. Also: self-hosting needs, desktop app, licence.',
      url: 'https://www.promptquorum.com/power-local-llm/stella-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'Stella',
        },
        {
          '@type': 'Thing',
          name: 'Legal workspace software',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/stella-review',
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
          name: 'Stella Review',
          item: 'https://www.promptquorum.com/power-local-llm/stella-review',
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
    theme: 'RAG & Document Chat',
    title: 'Stella mit lokalem Modell: Anhänge im Chat zuerst prüfen',
    seoTitle: 'Stella mit lokalem Modell: Chat-Anhänge zuerst prüfen',
    intro: 'Stella ist ein quelloffener Arbeitsplatz für juristische Arbeit mit Mandaten, Dokumenten, Prüfung und KI-Agent, entwickelt von stella labs, s.r.o. in Ostrava, Tschechien. Sie können die Software [selbst betreiben](https://github.com/stella/stella/blob/main/docs/self-hosting.md) und mit Ihrem eigenen Modellserver verbinden. Dieser Test stützt sich auf das Repository, die Anleitung zum Selbsthosting und die Rechtsseiten auf [stll.app](https://stll.app), gelesen am 25. Dezember 2026; PromptQuorum hat Stella nicht installiert oder getestet.',
    metaDescription: 'Laut Code von v0.9.140 lehnt Stella ein PDF im Chat ab, wenn das Modell auf eigenem Server läuft. Dazu: Dienste fürs Selbsthosting, App, Lizenz.',
    twitterDescription: 'Stella ist ein Apache-2.0-Arbeitsplatz für Juristen zum Selbsthosten. Prüfen Sie vorab, wie Chat-Anhänge bei eigenem Modellserver behandelt werden.',
    audience: 'Anwältinnen und Anwälte, Legal-Operations-Teams und Selbsthoster, die wissen wollen, was Stella zum Betrieb braucht, was ein lokales Modell darin kann und was den Rechner verlässt.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Stella Test',
    targetKeywords: [
      'stella legal workspace',
      'stll.app erfahrungen',
      'stella selbst hosten',
      'open source legal ki',
      'stella ollama',
      'lokale ki für anwälte',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella ist ein quelloffener Arbeitsplatz für juristische Arbeit, dessen KI auf Ihrem eigenen OpenAI-kompatiblen Modellserver laufen kann.** **Eine Grenze sollten Sie zuerst prüfen: Laut [Quellcode von v0.9.140](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) wird eine direkt an den Chat angehängte PDF-Datei abgelehnt, wenn das Modell auf diesem Server liegt.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Stella ein lokales Modell nutzen?',
        answer: 'Ja. Laut [Anleitung zum Selbsthosting](https://github.com/stella/stella/blob/main/docs/self-hosting.md) kann eine Organisation die KI von Stella auf einem eigenen OpenAI-kompatiblen Server betreiben; in den Konfigurationsdateien des Projekts steht Ollama als Beispieladresse.',
        bullets: [
          'Sie tragen die API-Adresse, die Modell-IDs, je ein Kontextfenster und die Angabe zum Tool-Aufruf ein.',
          'Stella bringt für diesen Weg kein eigenes Modell mit; Sie wählen und betreiben es selbst.',
          'Die Desktop-App kann Diktate auch auf Ihrem Rechner transkribieren.',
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
        label: 'Bevor Sie Stella installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Stella?',
        anchor: 'what-is-stella',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Den eigenen Modellserver nutzen',
        anchor: 'own-model-server',
      },
      {
        label: 'Was Sie zum Selbsthosten brauchen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Projektdokumentation',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'Stella ist ein selbst hostbarer, quelloffener Web-Arbeitsplatz für juristische Mandate und Dokumente mit KI-Agent.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Rechtsteam betreibt die Software auf eigenen Servern, um Akten zu führen, Dokumente zu prüfen und einen Assistenten dazu zu befragen.',
          },
        ],
        items: [
          'Version 0.9.140 erschien am 24. Dezember 2026, am 25. Dezember folgten weitere Commits; eine Warnung wegen eines verwaisten Projekts entfällt.',
          'Lizenz: Apache-2.0, der Quellcode liegt auf GitHub.',
          'Das Projekt bezeichnet sich als Beta; laut Nutzungsbedingungen kann der Dienst Fehler enthalten, sich ändern oder eingestellt werden.',
          'Eine Preisliste ist nicht veröffentlicht; laut Bedingungen können Teile kostenlos, nutzungsabhängig oder kostenpflichtig sein.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Stella nicht installiert oder ausgeführt. Aussagen zum Verhalten stammen aus Dokumenten und Quellcode des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Stella installieren',
        content: '**Stella ist eine vollständige Serveranwendung mit Datenbank und mehreren Diensten, kein einzelner Download.**',
        items: [
          'Was ein kurzer Blick nicht zeigt: Chat-Anhänge verhalten sich bei eigenem Modellserver anders (siehe unten).',
          'Bekannte Grenze: Ein Modellserver im eigenen Netz bleibt gesperrt, bis der Betreiber seine Adresse in den Servereinstellungen einträgt.',
          'Vorsicht: Laut Projekt leistet Stella keine Rechtsberatung, und KI-Ausgaben können falsch sein; prüfen Sie jede Antwort am Originaldokument.',
          'Alternativen: [Return Editor](/de/power-local-llm/return-editor-review), [Kotaemon](/de/power-local-llm/kotaemon-review), [Onyx](/de/power-local-llm/onyx-review) oder [Open Notebook](/de/power-local-llm/open-notebook-review).',
          'Was diese Seite ergänzt: die Grenze bei Anhängen, die Netzwerkeinstellung und die nötigen Dienste an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'Was ist Stella?',
        content: [
          '**Stella vereint Mandate, Dokumente, einen Word-Editor (.docx), Dokumentenprüfung und KI-Agent in einem Web-Arbeitsplatz.** Das [Repository](https://github.com/stella/stella) wird von stella labs veröffentlicht.',
          'Es handelt sich nicht um den [Atari-2600-Emulator namens Stella](https://github.com/stella-emu/stella), ein anderes Projekt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Für die eigene Infrastruktur brauchen Sie ein Terminal und Docker; die Desktop-Installer ergänzen nur einen laufenden Stella-Server.**',
        ],
        columns: ["Option", "So erhalten Sie es"],
        rows: [
          {
            Option: 'Eigener Server',
            'So erhalten Sie es': '[Anleitung zum Selbsthosting](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose-Datei und aus dem Quellcode gebaute Web-App',
          },
          {
            Option: 'Desktop-App, macOS',
            'So erhalten Sie es': '[Universal-.dmg](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            Option: 'Desktop-App, Windows',
            'So erhalten Sie es': '[Installer x64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [Installer ARM64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            Option: 'Gehostete Vorschau',
            'So erhalten Sie es': '[my.stll.app](https://my.stll.app)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[stll.app](https://stll.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'Geprüfte Version: 0.9.140 ([Release-Seite](https://github.com/stella/stella/releases/tag/v0.9.140), 24. Dezember 2026). Laut [Desktop-README](https://github.com/stella/stella/blob/main/apps/desktop/README.md) öffnet die App Office-Dokumente aus Stella in Ihren lokalen Programmen, führt einen Verlauf der Zwischenablage und bietet Diktat. Für einen eigenen Server brauchen Sie ein Terminal und eine Entwicklerumgebung.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'Den eigenen Modellserver nutzen',
        content: [
          '**Die Einrichtung erfolgt in den Organisationseinstellungen unter KI, OpenAI-kompatibler Server.** Stella prüft die Adresse, indem es die Modellliste abfragt, und lehnt Modell-IDs ab, die der Server nicht meldet.',
        ],
        items: [
          'Ein öffentlicher Server muss HTTPS nutzen. Ein Server im privaten Netz oder auf demselben Rechner funktioniert nur, wenn der Betreiber ihn in `OPENAI_COMPATIBLE_PRIVATE_ORIGINS` einträgt.',
          'Die [Fähigkeitsdatei](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) führt PDF-Eingabe für diesen Weg als nicht unterstützt, und die [Chat-Prüfung](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) lehnt ein angehängtes PDF mit der Meldung "This model cannot read one of the attached documents" ab. Word-, Excel-, Text-, CSV- und Markdown-Dateien werden [vorher in Text umgewandelt](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts), diese Prüfung hält sie also nicht auf.',
          'Bilder werden durchgereicht; ein Modell ohne Bildverständnis lehnt sie ab.',
          'Der Tool-Aufruf gilt so, wie Sie ihn je Modell angeben; für den Agenten sollten Sie ein Modell wählen, das Tools gut beherrscht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben beruhen auf dem Lesen des Codes zum Tag v0.9.140, nicht auf einem Probelauf. Sie betreffen direkt im Chat angehängte Dateien und sagen nichts darüber, wie der Agent bereits im Mandat gespeicherte Dokumente liest.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Was Sie zum Selbsthosten brauchen',
        content: [
          '**Die Anleitung zum Selbsthosting nennt zusätzlich zum Modellserver die folgenden Dienste.**',
        ],
        columns: ["Komponente", "Anforderung"],
        rows: [
          {
            Komponente: 'Datenbank',
            Anforderung: 'PostgreSQL 18 oder neuer',
          },
          {
            Komponente: 'Warteschlange und Cache',
            Anforderung: 'Redis oder Valkey',
          },
          {
            Komponente: 'Dateispeicher',
            Anforderung: 'RustFS',
          },
          {
            Komponente: 'Dokumentkonvertierung',
            Anforderung: 'Gotenberg',
          },
          {
            Komponente: 'Arbeitsspeicher',
            Anforderung: 'Mindestens 2 GB RAM',
          },
          {
            Komponente: 'Web-App',
            Anforderung: 'Eigener Serverprozess',
          },
        ],
        note: 'Die 2 GB sind das Minimum der Anleitung für Stella; der Speicherbedarf Ihres Sprachmodells kommt hinzu.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projektdokumentation',
        content: [
          '**Diese Funktionen beschreibt das README; keine wurde hier getestet.**',
        ],
        items: [
          '**Tabellarische Prüfung.** Antworten aus einem Dokumentenbestand als Tabelle, an ein Mandat gebunden.',
          '**Agent mit Freigaben.** Chat über Mandate, Dateien und Unternehmensregister mit Quellenvorschau.',
          '**Rechtsquellen.** Werkzeuge für Rechtsprechung und typisierte Clients für Register wie Companies House und SEC EDGAR.',
          '**Anonymisierung.** Eine eigene Komponente, die identifizierende Angaben entfernt, bevor Text ein Modell erreicht.',
          '**MCP-Server und CLI.** Andere Werkzeuge erreichen Mandate und Dokumente mit denselben Berechtigungen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Auf dem eigenen Server bleiben die Daten in der von Ihnen betriebenen Datenbank und im Speicher, und Prompts gehen an den KI-Anbieter, den Sie einrichten.** Für den gehosteten Dienst nennt die [Datenschutzerklärung](https://stll.app/privacy/) AWS in Frankfurt für die Speicherung, PostHog in der EU für Produktanalysen und Polar für Zahlungen.',
          'In der Desktop-App lässt sich das Diktat auf Ihrem Rechner ausführen (Macs mit Apple Silicon und Windows, nach Download eines Sprachmodells) oder das Audio an ein Cloud-Modell senden; wählen Sie für Mandantenmaterial die lokale Einstellung. Siehe [Beschreibung der Desktop-App](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ein eigener Modellserver macht eine Installation noch nicht automatisch vereinbar mit Berufsgeheimnis oder Datenschutzrecht. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativen im Vergleich',
        itemHeadings: true,
        columns: ["App", "Plattformen", "Lizenz / Preis", "Hauptunterschied"],
        rows: [
          {
            App: '[Return Editor](/de/power-local-llm/return-editor-review)',
            Plattformen: 'Mac, Windows',
            'Lizenz / Preis': 'Closed Source / Freemium',
            Hauptunterschied: 'Desktop-Vertragseditor mit mitgeliefertem lokalem Modell',
          },
          {
            App: '[Kotaemon](/de/power-local-llm/kotaemon-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Lizenz / Preis': 'Apache-2.0 / kostenlos',
            Hauptunterschied: 'Dokumentenchat mit Zitaten, leichter zu betreiben',
          },
          {
            App: '[Onyx](/de/power-local-llm/onyx-review)',
            Plattformen: 'Web, Linux',
            'Lizenz / Preis': 'MIT-Kern / Freemium',
            Hauptunterschied: 'Teamsuche und Chat über Firmenquellen',
          },
          {
            App: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            Plattformen: 'Windows, Mac, Linux (Docker)',
            'Lizenz / Preis': 'MIT / kostenlos',
            Hauptunterschied: 'Recherche-Notizbücher über eigene Quellen',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen beim jeweiligen Projekt; keines wurde mit Stella verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich zum Start von Stella einen KI-Schlüssel?',
            a: 'Laut README braucht die erste Anmeldung auf einer eigenen Instanz weder E-Mail-Dienst noch KI-Schlüssel; für KI-Funktionen hinterlegen Sie einen Anbieter in den Einstellungen oder für die ganze Instanz.',
          },
          {
            q: 'Welche Rechtsräume werden abgedeckt?',
            a: 'Register- und Rechtsprechungswerkzeuge sind je Land gebaut, und viele Register stehen noch als offene Aufgaben im Projekt; prüfen Sie Ihren Rechtsraum vorab im Repository.',
          },
          {
            q: 'Läuft die Desktop-App ohne Server?',
            a: 'Nein. Sie verbindet sich mit dem gehosteten Dienst oder mit einer eigenen Instanz, die Sie in der App freigeben.',
          },
          {
            q: 'Laufen Desktop-Versionen ab?',
            a: 'Faktisch ja: Laut Release-Dokumentation weist der Server eine Desktop-Version ab, sobald eine neuere seit 30 Tagen veröffentlicht ist; planen Sie Updates auf verwalteten Geräten ein.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Stella ist ein sehr aktiv entwickelter Arbeitsplatz unter Apache-Lizenz für Rechtsteams, die ihn selbst betreiben und ihr eigenes Modell hinter den Agenten setzen wollen. Es ist Beta-Software mit umfangreichem Dienstepaket; testen Sie den oben beschriebenen Weg über den eigenen Modellserver zuerst mit eigenen Dateien. Passend ist das für Teams mit Serverbetreuung; wer allein ohne Administration ein lokales Werkzeug sucht, ist mit einer Desktop-App besser bedient.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Stella-Repository mit README](https://github.com/stella/stella), gelesen am 25. Dezember 2026.',
          '[Release v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 24. Dezember 2026.',
          '[Anleitung zum Selbsthosting](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[Fähigkeitsdeklaration in v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) und [Prüfung der Chat-Anhänge](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[README der Desktop-App](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[Datenschutzerklärung](https://stll.app/privacy/), [Nutzungsbedingungen](https://stll.app/terms/) und [Impressum](https://stll.app/imprint/).',
          '[Atari-Emulator Stella](https://github.com/stella-emu/stella), ein anderes Projekt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Return Editor im Test](/de/power-local-llm/return-editor-review) — Desktop-Vertragseditor mit lokaler KI.',
          '[Kotaemon im Test](/de/power-local-llm/kotaemon-review) — selbst gehosteter Dokumentenchat.',
          '[Onyx im Test](/de/power-local-llm/onyx-review) — Suche und Chat für Teams.',
          '[Open Notebook im Test](/de/power-local-llm/open-notebook-review) — Recherche-Notizbücher.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'RAG & Document Chat',
    title: 'Stella avec un modèle local : vérifiez les pièces jointes',
    seoTitle: 'Stella et modèle local : vérifiez les pièces jointes',
    intro: 'Stella est un espace de travail juridique open source pour les dossiers, les documents, la révision et un agent IA, édité par stella labs, s.r.o. à Ostrava, en République tchèque. Vous pouvez [l\'héberger vous-même](https://github.com/stella/stella/blob/main/docs/self-hosting.md) et le relier à votre propre serveur de modèles. Cet avis s\'appuie sur le dépôt, le guide d\'auto-hébergement et les pages légales de [stll.app](https://stll.app), lus le 25 décembre 2026 ; PromptQuorum ne l\'a ni installé ni testé.',
    metaDescription: 'Selon le code v0.9.140, Stella refuse un PDF joint au chat si le modèle est sur votre propre serveur. Aussi : services requis, application, licence.',
    twitterDescription: 'Stella est un espace juridique Apache-2.0 à héberger soi-même. Vérifiez comment il traite les pièces jointes sur votre propre serveur de modèles.',
    audience: 'Avocats, équipes juridiques et adeptes de l\'auto-hébergement qui veulent savoir ce que Stella exige, ce qu\'un modèle local peut y faire et ce qui quitte leur machine.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Stella',
    targetKeywords: [
      'stella espace juridique',
      'avis stll.app',
      'stella auto-hébergement',
      'ia juridique open source',
      'stella ollama',
      'ia locale pour avocats',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella est un espace de travail juridique open source dont l\'IA peut tourner sur votre propre serveur de modèles compatible OpenAI.** **Une limite à vérifier d\'abord : d\'après le [code source de la v0.9.140](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts), un PDF joint directement à un chat est refusé quand le modèle se trouve sur ce serveur.**',
    quickAnswerTop: {
      fr: {
        question: 'Stella peut-il utiliser un modèle local ?',
        answer: 'Oui. Le [guide d\'auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md) indique qu\'une organisation peut faire tourner l\'IA de Stella sur son propre serveur compatible OpenAI ; les fichiers de configuration du projet citent Ollama en exemple d\'adresse.',
        bullets: [
          'Vous saisissez l\'adresse de l\'API, les identifiants des modèles, chaque fenêtre de contexte et la prise en charge des outils.',
          'Stella ne fournit aucun modèle pour cette voie : vous le choisissez et l\'exécutez.',
          'L\'application de bureau peut aussi transcrire la dictée sur votre ordinateur.',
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
        label: 'Avant d\'installer Stella',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Stella ?',
        anchor: 'what-is-stella',
      },
      {
        label: 'Où l\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Utiliser votre propre serveur de modèles',
        anchor: 'own-model-server',
      },
      {
        label: 'Ce qu\'il faut pour l\'héberger',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions décrites par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'Stella est un espace de travail web open source et auto-hébergeable pour les dossiers et documents juridiques, avec un agent IA.',
          },
          {
            type: 'plain-terms',
            text: 'Une équipe juridique fait tourner le logiciel sur ses propres serveurs pour classer ses dossiers, réviser des documents et interroger un assistant.',
          },
        ],
        items: [
          'La version 0.9.140 est sortie le 24 décembre 2026 et des commits ont suivi le 25 ; aucun avertissement de projet délaissé ne s\'applique.',
          'Licence : Apache-2.0, code publié sur GitHub.',
          'Le projet se dit en bêta ; ses conditions précisent que le service peut contenir des défauts, évoluer ou être arrêté.',
          'Aucune grille tarifaire n\'est publiée ; selon les conditions, certaines parties peuvent être gratuites, facturées à l\'usage ou payantes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n\'a ni installé ni exécuté Stella. Les affirmations sur son comportement viennent des documents et du code du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Stella',
        content: '**Stella est une application serveur complète, avec base de données et plusieurs services, et non un simple téléchargement.**',
        items: [
          'Ce qu\'un coup d\'œil rapide ne montre pas : les pièces jointes du chat se comportent autrement sur votre propre serveur de modèles (voir plus bas).',
          'Limite connue : un serveur de modèles sur votre réseau reste bloqué tant que l\'exploitant n\'a pas déclaré son adresse dans les réglages du serveur.',
          'Prudence : le projet précise qu\'il ne donne pas de conseil juridique et que les réponses de l\'IA peuvent être fausses ; vérifiez chaque réponse dans le document source.',
          'Alternatives : [Return Editor](/fr/power-local-llm/return-editor-review), [Kotaemon](/fr/power-local-llm/kotaemon-review), [Onyx](/fr/power-local-llm/onyx-review) ou [Open Notebook](/fr/power-local-llm/open-notebook-review).',
          'Ce que cette page ajoute : la limite sur les pièces jointes, le réglage réseau et les services requis au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'Qu\'est-ce que Stella ?',
        content: [
          '**Stella réunit dossiers clients, documents, éditeur Word (.docx), révision documentaire et agent IA dans un même espace web.** Le [dépôt](https://github.com/stella/stella) est publié par stella labs.',
          'Il ne s\'agit pas de l\'[émulateur Atari 2600 nommé Stella](https://github.com/stella-emu/stella), qui est un autre projet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l\'obtenir',
        content: [
          '**Pour votre propre infrastructure, il faut un terminal et Docker ; les installateurs de bureau complètent seulement un serveur Stella en service.**',
        ],
        columns: ["Option", "Comment l'obtenir"],
        rows: [
          {
            Option: 'Serveur auto-hébergé',
            'Comment l\'obtenir': '[Guide d\'auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md), fichier Compose et app web à compiler',
          },
          {
            Option: 'App de bureau, macOS',
            'Comment l\'obtenir': '[.dmg universel](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            Option: 'App de bureau, Windows',
            'Comment l\'obtenir': '[Installateur x64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [installateur ARM64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            Option: 'Aperçu hébergé',
            'Comment l\'obtenir': '[my.stll.app](https://my.stll.app)',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[stll.app](https://stll.app)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l\'obtenir': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'Version examinée : 0.9.140 ([page de la version](https://github.com/stella/stella/releases/tag/v0.9.140), 24 décembre 2026). Le [README de l\'app de bureau](https://github.com/stella/stella/blob/main/apps/desktop/README.md) la décrit comme ouvrant les documents Office de Stella dans vos logiciels locaux, gardant un historique du presse-papiers et proposant la dictée. Héberger votre propre serveur exige un terminal et un environnement de développement.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'Utiliser votre propre serveur de modèles',
        content: [
          '**La configuration se fait dans les réglages de l\'organisation, rubrique IA, serveur compatible OpenAI.** Stella contrôle l\'adresse en demandant la liste des modèles et refuse un identifiant que le serveur ne signale pas.',
        ],
        items: [
          'Un serveur public doit utiliser HTTPS. Un serveur sur un réseau privé ou sur la même machine ne fonctionne que si l\'exploitant l\'ajoute à `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.',
          'Le [fichier des capacités](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) déclare l\'entrée PDF non prise en charge pour cette voie, et le [contrôle du chat](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) refuse un PDF joint avec le message « This model cannot read one of the attached documents ». Les fichiers Word, Excel, texte, CSV et Markdown sont [d\'abord convertis en texte](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts) : ce contrôle ne les arrête pas.',
          'Les images sont transmises ; un modèle sans vision les rejette.',
          'L\'appel d\'outils suit ce que vous déclarez pour chaque modèle : pour l\'agent, choisissez un modèle qui les gère bien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points viennent de la lecture du code au tag v0.9.140, pas d\'un essai. Ils concernent les fichiers joints directement à un chat et ne disent rien de la lecture, par l\'agent, des documents déjà classés dans un dossier.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu\'il faut pour l\'héberger',
        content: [
          '**Le guide d\'auto-hébergement cite les services ci-dessous, en plus du serveur de modèles.**',
        ],
        columns: ["Composant", "Exigence"],
        rows: [
          {
            Composant: 'Base de données',
            Exigence: 'PostgreSQL 18 ou plus récent',
          },
          {
            Composant: 'File d\'attente et cache',
            Exigence: 'Redis ou Valkey',
          },
          {
            Composant: 'Stockage de fichiers',
            Exigence: 'RustFS',
          },
          {
            Composant: 'Conversion de documents',
            Exigence: 'Gotenberg',
          },
          {
            Composant: 'Mémoire',
            Exigence: '2 Go de RAM minimum',
          },
          {
            Composant: 'App web',
            Exigence: 'Processus serveur distinct',
          },
        ],
        note: 'Les 2 Go sont le minimum indiqué pour Stella ; la mémoire de votre modèle de langage s\'y ajoute.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par le projet',
        content: [
          '**Ces fonctions sont décrites dans le README ; aucune n\'a été testée ici.**',
        ],
        items: [
          '**Revue en tableau.** Des réponses tirées d\'un ensemble de documents, rangées dans un tableau lié à un dossier.',
          '**Agent avec validations.** Chat sur les dossiers, fichiers et registres d\'entreprises, avec aperçu des sources.',
          '**Sources juridiques.** Outils de jurisprudence et clients typés pour des registres comme Companies House et SEC EDGAR.',
          '**Anonymisation.** Un composant distinct retire les éléments identifiants avant l\'envoi à un modèle.',
          '**Serveur MCP et CLI.** D\'autres outils accèdent aux dossiers et documents avec les mêmes droits.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Sur votre serveur, les données restent dans la base et le stockage que vous exploitez, et les prompts partent vers le fournisseur d\'IA que vous configurez.** Pour le service hébergé, la [politique de confidentialité](https://stll.app/privacy/) cite AWS à Francfort pour le stockage, PostHog dans l\'UE pour l\'analyse produit et Polar pour les paiements.',
          'Dans l\'application de bureau, la dictée peut s\'exécuter sur votre ordinateur (Mac Apple Silicon et Windows, après téléchargement d\'un modèle vocal) ou envoyer l\'audio à un modèle cloud ; choisissez le réglage local pour les dossiers clients. Voir la [description de l\'app](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Utiliser votre propre serveur de modèles ne rend pas à lui seul une installation conforme au secret professionnel ou à la protection des données. Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternatives et concurrents',
        itemHeadings: true,
        columns: ["App", "Plateformes", "Licence / prix", "Diff\u00e9rence cl\u00e9"],
        rows: [
          {
            App: '[Return Editor](/fr/power-local-llm/return-editor-review)',
            Plateformes: 'Mac, Windows',
            'Licence / prix': 'Code fermé / freemium',
            'Différence clé': 'Éditeur de contrats de bureau avec modèle local intégré',
          },
          {
            App: '[Kotaemon](/fr/power-local-llm/kotaemon-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Licence / prix': 'Apache-2.0 / gratuit',
            'Différence clé': 'Chat documentaire avec citations, plus léger',
          },
          {
            App: '[Onyx](/fr/power-local-llm/onyx-review)',
            Plateformes: 'Web, Linux',
            'Licence / prix': 'Cœur MIT / freemium',
            'Différence clé': 'Recherche et chat d\'équipe sur les sources internes',
          },
          {
            App: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            Plateformes: 'Windows, Mac, Linux (Docker)',
            'Licence / prix': 'MIT / gratuit',
            'Différence clé': 'Carnets de recherche sur vos sources',
          },
        ],
        note: 'Vérifiez la licence et les plateformes auprès de chaque projet ; aucun n\'a été testé face à Stella.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une clé d\'IA pour démarrer Stella ?',
            a: 'D\'après le README, la première connexion sur une instance auto-hébergée ne demande ni service e-mail ni clé d\'IA ; les fonctions IA exigent un fournisseur ajouté dans les réglages ou pour toute l\'instance.',
          },
          {
            q: 'Quels droits nationaux sont couverts ?',
            a: 'Les outils de registres et de jurisprudence sont construits pays par pays, et de nombreux registres figurent encore parmi les tâches ouvertes ; vérifiez votre juridiction dans le dépôt.',
          },
          {
            q: 'L\'app de bureau fonctionne-t-elle sans serveur ?',
            a: 'Non. Elle se connecte au service hébergé ou à une instance auto-hébergée que vous approuvez dans l\'application.',
          },
          {
            q: 'Les versions de bureau expirent-elles ?',
            a: 'En pratique oui : la documentation des versions indique que le serveur refuse une version de bureau lorsqu\'une plus récente est publiée depuis 30 jours ; prévoyez les mises à jour sur les postes gérés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Stella est un espace de travail sous licence Apache, développé très activement, pour les équipes juridiques capables de l\'héberger et qui veulent leur propre modèle derrière l\'agent. C\'est un logiciel en bêta avec un ensemble de services conséquent ; essayez d\'abord avec vos propres fichiers la voie du serveur de modèles décrite plus haut. Il convient à une équipe qui a un administrateur ; un juriste seul préférera une application de bureau.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README de Stella](https://github.com/stella/stella), lus le 25 décembre 2026.',
          '[Version v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 24 décembre 2026.',
          '[Guide d\'auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[Capacités déclarées en v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) et [contrôle des pièces jointes](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[README de l\'app de bureau](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[Politique de confidentialité](https://stll.app/privacy/), [conditions](https://stll.app/terms/) et [mentions légales](https://stll.app/imprint/).',
          '[Émulateur Atari Stella](https://github.com/stella-emu/stella), un autre projet.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Return Editor](/fr/power-local-llm/return-editor-review) — éditeur de contrats avec IA locale.',
          '[Avis sur Kotaemon](/fr/power-local-llm/kotaemon-review) — chat documentaire auto-hébergé.',
          '[Avis sur Onyx](/fr/power-local-llm/onyx-review) — recherche et chat d\'équipe.',
          '[Avis sur Open Notebook](/fr/power-local-llm/open-notebook-review) — carnets de recherche.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale.',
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
    theme: 'RAG & Document Chat',
    title: 'Stella con modelo local: revisa antes los adjuntos del chat',
    seoTitle: 'Stella con modelo local: revisa antes los adjuntos',
    intro: 'Stella es un espacio de trabajo jurídico de código abierto para asuntos, documentos, revisión y un agente de IA, creado por stella labs, s.r.o. en Ostrava, República Checa. Puedes [alojarlo tú mismo](https://github.com/stella/stella/blob/main/docs/self-hosting.md) y conectarlo a tu propio servidor de modelos. Esta reseña se basa en el repositorio, la guía de autoalojamiento y las páginas legales de [stll.app](https://stll.app), leídas el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Según el código v0.9.140, Stella rechaza un PDF adjunto al chat si el modelo está en tu propio servidor. Además: servicios, la app y licencia.',
    twitterDescription: 'Stella es un espacio jurídico Apache-2.0 que puedes autoalojar. Revisa cómo trata los adjuntos del chat con tu propio servidor de modelos.',
    audience: 'Abogados, equipos legales y usuarios de autoalojamiento que quieren saber qué necesita Stella, qué puede hacer con un modelo local y qué sale de su equipo.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Stella',
    targetKeywords: [
      'stella espacio legal',
      'opiniones stll.app',
      'autoalojar stella',
      'ia legal de código abierto',
      'stella ollama',
      'ia local para abogados',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella es un espacio de trabajo jurídico de código abierto cuya IA puede funcionar en tu propio servidor de modelos compatible con OpenAI.** **Un límite que conviene revisar primero: según el [código fuente de la v0.9.140](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts), un PDF adjuntado directamente a un chat se rechaza cuando el modelo está en ese servidor.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Stella usar un modelo local?',
        answer: 'Sí. La [guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md) indica que una organización puede ejecutar la IA de Stella en su propio servidor compatible con OpenAI; los archivos de configuración del proyecto citan Ollama como dirección de ejemplo.',
        bullets: [
          'Introduces la dirección de la API, los identificadores de modelo, cada ventana de contexto y si el modelo admite herramientas.',
          'Stella no aporta ningún modelo para esta vía: lo eliges y lo ejecutas tú.',
          'La aplicación de escritorio también puede transcribir el dictado en tu ordenador.',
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
        label: 'Antes de instalar Stella',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Stella?',
        anchor: 'what-is-stella',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Usar tu propio servidor de modelos',
        anchor: 'own-model-server',
      },
      {
        label: 'Qué necesitas para alojarlo',
        anchor: 'requirements',
      },
      {
        label: 'Funciones descritas por el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Alternativas y competidores',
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
            text: 'Stella es un espacio de trabajo web de código abierto y autoalojable para asuntos y documentos legales, con un agente de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Un equipo jurídico ejecuta el programa en sus propios servidores para guardar expedientes, revisar documentos y preguntar a un asistente sobre ellos.',
          },
        ],
        items: [
          'La versión 0.9.140 se publicó el 24 de diciembre de 2026 y hubo commits el 25; no corresponde ningún aviso de proyecto abandonado.',
          'Licencia: Apache-2.0, con el código en GitHub.',
          'El proyecto se declara en beta y sus condiciones advierten de que el servicio puede tener defectos, cambiar o dejar de ofrecerse.',
          'No publica lista de precios; según las condiciones, algunas partes pueden ser gratuitas, por uso o de pago.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado Stella. Lo que se afirma sobre su comportamiento procede de la documentación y el código del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Stella',
        content: '**Stella es una aplicación de servidor completa, con base de datos y varios servicios, no una simple descarga.**',
        items: [
          'Lo que no se ve a simple vista: los adjuntos del chat se comportan de otro modo con tu propio servidor de modelos (ver más abajo).',
          'Límite conocido: un servidor de modelos en tu red sigue bloqueado hasta que el operador declare su dirección en la configuración del servidor.',
          'Precaución: el proyecto dice que no ofrece asesoramiento jurídico y que la IA puede equivocarse; comprueba cada respuesta en el documento original.',
          'Alternativas: [Return Editor](/es/power-local-llm/return-editor-review), [Kotaemon](/es/power-local-llm/kotaemon-review), [Onyx](/es/power-local-llm/onyx-review) u [Open Notebook](/es/power-local-llm/open-notebook-review).',
          'Lo que añade esta página: el límite de los adjuntos, el ajuste de red y los servicios necesarios en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: '¿Qué es Stella?',
        content: [
          '**Stella reúne asuntos de clientes, documentos, un editor de Word (.docx), revisión documental y un agente de IA en un mismo espacio web.** El [repositorio](https://github.com/stella/stella) lo publica stella labs.',
          'No es el [emulador de Atari 2600 llamado Stella](https://github.com/stella-emu/stella), que es otro proyecto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Para tu propia infraestructura necesitas una terminal y Docker; los instaladores de escritorio solo complementan un servidor Stella en marcha.**',
        ],
        columns: ["Opci\u00f3n", "C\u00f3mo obtenerlo"],
        rows: [
          {
            Opción: 'Servidor propio',
            'Cómo obtenerlo': '[Guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md), archivo Compose y app web compilada desde el código',
          },
          {
            Opción: 'App de escritorio, macOS',
            'Cómo obtenerlo': '[.dmg universal](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            Opción: 'App de escritorio, Windows',
            'Cómo obtenerlo': '[Instalador x64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [instalador ARM64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            Opción: 'Vista previa alojada',
            'Cómo obtenerlo': '[my.stll.app](https://my.stll.app)',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[stll.app](https://stll.app)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'Versión revisada: 0.9.140 ([página de la versión](https://github.com/stella/stella/releases/tag/v0.9.140), 24 de diciembre de 2026). El [README de escritorio](https://github.com/stella/stella/blob/main/apps/desktop/README.md) describe que la app abre los documentos de Office de Stella en tus programas locales, guarda un historial del portapapeles y ofrece dictado. Alojar tu propio servidor requiere una terminal y un entorno de desarrollo.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'Usar tu propio servidor de modelos',
        content: [
          '**Se configura en los ajustes de la organización, sección IA, servidor compatible con OpenAI.** Stella comprueba la dirección pidiendo la lista de modelos y rechaza un identificador que el servidor no declare.',
        ],
        items: [
          'Un servidor público debe usar HTTPS. Uno en una red privada o en la misma máquina solo funciona si el operador lo añade a `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.',
          'El [archivo de capacidades](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) marca la entrada PDF como no admitida en esta vía, y la [comprobación del chat](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) rechaza un PDF adjunto con el mensaje «This model cannot read one of the attached documents». Los archivos Word, Excel, de texto, CSV y Markdown se [convierten antes en texto](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts), así que esta comprobación no los detiene.',
          'Las imágenes se envían tal cual; un modelo sin visión las rechaza.',
          'El uso de herramientas es el que declares para cada modelo, así que para el agente elige uno que las maneje bien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esto procede de leer el código de la etiqueta v0.9.140, no de ejecutarlo. Se refiere a archivos adjuntados directamente a un chat y no dice nada sobre cómo lee el agente los documentos ya guardados en un asunto.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas para alojarlo',
        content: [
          '**La guía de autoalojamiento enumera los siguientes servicios, además del servidor de modelos.**',
        ],
        columns: ["Componente", "Requisito"],
        rows: [
          {
            Componente: 'Base de datos',
            Requisito: 'PostgreSQL 18 o posterior',
          },
          {
            Componente: 'Cola y caché',
            Requisito: 'Redis o Valkey',
          },
          {
            Componente: 'Almacenamiento',
            Requisito: 'RustFS',
          },
          {
            Componente: 'Conversión de documentos',
            Requisito: 'Gotenberg',
          },
          {
            Componente: 'Memoria',
            Requisito: '2 GB de RAM como mínimo',
          },
          {
            Componente: 'App web',
            Requisito: 'Proceso de servidor aparte',
          },
        ],
        note: 'Los 2 GB son el mínimo de la guía para Stella; la memoria de tu modelo de lenguaje va aparte.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones descritas por el proyecto',
        content: [
          '**Estas funciones figuran en el README; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Revisión en tabla.** Respuestas extraídas de un conjunto de documentos a una tabla ligada a un asunto.',
          '**Agente con aprobaciones.** Chat sobre asuntos, archivos y registros mercantiles, con vista previa de las fuentes.',
          '**Fuentes jurídicas.** Herramientas de jurisprudencia y clientes tipados para registros como Companies House y SEC EDGAR.',
          '**Anonimización.** Un componente aparte elimina datos identificativos antes de que el texto llegue a un modelo.',
          '**Servidor MCP y CLI.** Otras herramientas acceden a asuntos y documentos con los mismos permisos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**En tu servidor, los datos quedan en la base de datos y el almacenamiento que gestionas, y los prompts van al proveedor de IA que configures.** Para el servicio alojado, la [política de privacidad](https://stll.app/privacy/) menciona AWS en Fráncfort para el almacenamiento, PostHog en la UE para analítica de producto y Polar para los pagos.',
          'En la app de escritorio, el dictado puede ejecutarse en tu ordenador (Mac con Apple Silicon y Windows, tras descargar un modelo de voz) o enviar el audio a un modelo en la nube; usa el ajuste local con material de clientes. Consulta la [descripción de la app](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Usar tu propio servidor de modelos no basta para cumplir el secreto profesional o la protección de datos. Esto no es asesoramiento jurídico.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativas y competidores',
        itemHeadings: true,
        columns: ["App", "Plataformas", "Licencia / precio", "Diferencia clave"],
        rows: [
          {
            App: '[Return Editor](/es/power-local-llm/return-editor-review)',
            Plataformas: 'Mac, Windows',
            'Licencia / precio': 'Código cerrado / freemium',
            'Diferencia clave': 'Editor de contratos de escritorio con modelo local incluido',
          },
          {
            App: '[Kotaemon](/es/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Licencia / precio': 'Apache-2.0 / gratis',
            'Diferencia clave': 'Chat documental con citas, más ligero',
          },
          {
            App: '[Onyx](/es/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            'Licencia / precio': 'Núcleo MIT / freemium',
            'Diferencia clave': 'Búsqueda y chat de equipo sobre fuentes internas',
          },
          {
            App: '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux (Docker)',
            'Licencia / precio': 'MIT / gratis',
            'Diferencia clave': 'Cuadernos de investigación sobre tus fuentes',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en cada proyecto; ninguno se ha probado frente a Stella.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una clave de IA para arrancar Stella?',
            a: 'Según el README, el primer acceso a una instancia propia no requiere proveedor de correo ni clave de IA; las funciones de IA necesitan un proveedor añadido en los ajustes o para toda la instancia.',
          },
          {
            q: '¿Qué países cubre en materia jurídica?',
            a: 'Las herramientas de registros y jurisprudencia se construyen por país y muchos registros siguen como tareas abiertas; comprueba tu jurisdicción en el repositorio.',
          },
          {
            q: '¿Funciona la app de escritorio sin servidor?',
            a: 'No. Se conecta al servicio alojado o a una instancia propia que apruebes en la aplicación.',
          },
          {
            q: '¿Caducan las versiones de escritorio?',
            a: 'En la práctica sí: la documentación de versiones indica que el servidor rechaza una versión de escritorio cuando otra más nueva lleva 30 días publicada; planifica las actualizaciones.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Stella es un espacio de trabajo con licencia Apache, de desarrollo muy activo, para equipos jurídicos capaces de alojarlo y que quieran su propio modelo detrás del agente. Es software en beta con bastantes servicios; prueba primero con tus archivos la vía del servidor propio descrita arriba. Encaja en un equipo con administrador; un abogado solo que quiera algo local estará mejor con una app de escritorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de Stella](https://github.com/stella/stella), leídos el 25 de diciembre de 2026.',
          '[Versión v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 24 de diciembre de 2026.',
          '[Guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[Capacidades declaradas en v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) y [comprobación de adjuntos](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[README de la app de escritorio](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[Política de privacidad](https://stll.app/privacy/), [condiciones](https://stll.app/terms/) y [aviso legal](https://stll.app/imprint/).',
          '[Emulador de Atari Stella](https://github.com/stella-emu/stella), otro proyecto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Return Editor](/es/power-local-llm/return-editor-review) — editor de contratos con IA local.',
          '[Reseña de Kotaemon](/es/power-local-llm/kotaemon-review) — chat documental autoalojado.',
          '[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda y chat de equipo.',
          '[Reseña de Open Notebook](/es/power-local-llm/open-notebook-review) — cuadernos de investigación.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'Stella com modelo local: confira os anexos do chat antes',
    seoTitle: 'Stella com modelo local: confira os anexos do chat',
    intro: 'O Stella é um espaço de trabalho jurídico de código aberto para casos, documentos, revisão e um agente de IA, feito pela stella labs, s.r.o., em Ostrava, na República Tcheca. Você pode [hospedá-lo por conta própria](https://github.com/stella/stella/blob/main/docs/self-hosting.md) e ligá-lo ao seu servidor de modelos. Esta análise se baseia no repositório, no guia de auto-hospedagem e nas páginas legais de [stll.app](https://stll.app), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'Pelo código v0.9.140, o Stella recusa um PDF anexado ao chat se o modelo está no seu próprio servidor. Também: serviços necessários, app e licença.',
    twitterDescription: 'O Stella é um espaço jurídico Apache-2.0 que você pode hospedar. Confira como ele trata anexos do chat no seu próprio servidor de modelos.',
    audience: 'Advogados, equipes jurídicas e quem hospeda os próprios serviços e quer saber o que o Stella exige, o que um modelo local faz nele e o que sai da máquina.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Stella',
    targetKeywords: [
      'stella espaço jurídico',
      'stll.app análise',
      'hospedar stella',
      'ia jurídica de código aberto',
      'stella ollama',
      'ia local para advogados',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**O Stella é um espaço de trabalho jurídico de código aberto cuja IA pode rodar no seu próprio servidor de modelos compatível com OpenAI.** **Um limite para conferir primeiro: segundo o [código-fonte da v0.9.140](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts), um PDF anexado diretamente a um chat é recusado quando o modelo está nesse servidor.**',
    quickAnswerTop: {
      pt: {
        question: 'O Stella pode usar um modelo local?',
        answer: 'Sim. O [guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md) diz que uma organização pode rodar a IA do Stella no próprio servidor compatível com OpenAI; os arquivos de configuração do projeto citam o Ollama como endereço de exemplo.',
        bullets: [
          'Você informa o endereço da API, os ids dos modelos, cada janela de contexto e se o modelo aceita ferramentas.',
          'O Stella não traz modelo próprio para esse caminho: você escolhe e executa.',
          'O app de desktop também pode transcrever ditado no seu computador.',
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
        label: 'Antes de instalar o Stella',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Stella?',
        anchor: 'what-is-stella',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Usando o seu servidor de modelos',
        anchor: 'own-model-server',
      },
      {
        label: 'O que é preciso para hospedar',
        anchor: 'requirements',
      },
      {
        label: 'Recursos descritos pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Alternativas e concorrentes',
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
            text: 'O Stella é um espaço de trabalho web, de código aberto e auto-hospedável, para casos e documentos jurídicos, com um agente de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Uma equipe jurídica roda o programa nos próprios servidores para guardar casos, revisar documentos e perguntar a um assistente sobre eles.',
          },
        ],
        items: [
          'A versão 0.9.140 saiu em 24 de dezembro de 2026 e houve commits no dia 25; não se aplica aviso de projeto parado.',
          'Licença: Apache-2.0, com o código no GitHub.',
          'O projeto se declara em beta, e os termos avisam que o serviço pode ter defeitos, mudar ou ser descontinuado.',
          'Não há tabela de preços publicada; segundo os termos, partes podem ser gratuitas, cobradas por uso ou pagas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou nem executou o Stella. As afirmações sobre o comportamento vêm dos documentos e do código do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Stella',
        content: '**O Stella é uma aplicação de servidor completa, com banco de dados e vários serviços, e não um simples download.**',
        items: [
          'O que uma olhada rápida não mostra: os anexos do chat se comportam de outro jeito com o seu próprio servidor de modelos (veja abaixo).',
          'Limite conhecido: um servidor de modelos na sua rede fica bloqueado até o operador declarar o endereço na configuração do servidor.',
          'Cuidado: o projeto diz que não dá aconselhamento jurídico e que a IA pode errar; confira cada resposta no documento original.',
          'Alternativas: [Return Editor](/pt/power-local-llm/return-editor-review), [Kotaemon](/pt/power-local-llm/kotaemon-review), [Onyx](/pt/power-local-llm/onyx-review) ou [Open Notebook](/pt/power-local-llm/open-notebook-review).',
          'O que esta página acrescenta: o limite dos anexos, o ajuste de rede e os serviços necessários num só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'O que é o Stella?',
        content: [
          '**O Stella reúne casos de clientes, documentos, um editor de Word (.docx), revisão documental e um agente de IA em um só espaço web.** O [repositório](https://github.com/stella/stella) é publicado pela stella labs.',
          'Não é o [emulador de Atari 2600 chamado Stella](https://github.com/stella-emu/stella), que é outro projeto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Para usar na sua própria infraestrutura você precisa de um terminal e do Docker; os instaladores de desktop apenas complementam um servidor Stella ativo.**',
        ],
        columns: ["Op\u00e7\u00e3o", "Como obter"],
        rows: [
          {
            Opção: 'Servidor próprio',
            'Como obter': '[Guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md), arquivo Compose e app web compilado do código',
          },
          {
            Opção: 'App de desktop, macOS',
            'Como obter': '[.dmg universal](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            Opção: 'App de desktop, Windows',
            'Como obter': '[Instalador x64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [instalador ARM64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            Opção: 'Prévia hospedada',
            'Como obter': '[my.stll.app](https://my.stll.app)',
          },
          {
            Opção: 'Site',
            'Como obter': '[stll.app](https://stll.app)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'Versão analisada: 0.9.140 ([página da versão](https://github.com/stella/stella/releases/tag/v0.9.140), 24 de dezembro de 2026). O [README do desktop](https://github.com/stella/stella/blob/main/apps/desktop/README.md) descreve que o app abre documentos do Office vindos do Stella nos seus programas locais, mantém um histórico da área de transferência e oferece ditado. Hospedar o próprio servidor exige um terminal e um ambiente de desenvolvimento.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'Usando o seu servidor de modelos',
        content: [
          '**A configuração fica nos ajustes da organização, em IA, servidor compatível com OpenAI.** O Stella verifica o endereço pedindo a lista de modelos e recusa um id que o servidor não informe.',
        ],
        items: [
          'Um servidor público precisa usar HTTPS. Um servidor em rede privada ou na mesma máquina só funciona se o operador o adicionar a `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.',
          'O [arquivo de capacidades](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) marca a entrada de PDF como não suportada nesse caminho, e a [verificação do chat](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) recusa um PDF anexado com a mensagem "This model cannot read one of the attached documents". Arquivos Word, Excel, de texto, CSV e Markdown são [convertidos em texto antes](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts), por isso essa verificação não os barra.',
          'Imagens são repassadas; um modelo sem visão as rejeita.',
          'A chamada de ferramentas segue o que você declarar para cada modelo; para o agente, escolha um modelo que lide bem com elas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Isso vem da leitura do código na tag v0.9.140, não de um teste. Refere-se a arquivos anexados diretamente a um chat e não diz nada sobre como o agente lê documentos já guardados em um caso.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'O que é preciso para hospedar',
        content: [
          '**O guia de auto-hospedagem lista os serviços abaixo, além do servidor de modelos.**',
        ],
        columns: ["Componente", "Requisito"],
        rows: [
          {
            Componente: 'Banco de dados',
            Requisito: 'PostgreSQL 18 ou mais novo',
          },
          {
            Componente: 'Fila e cache',
            Requisito: 'Redis ou Valkey',
          },
          {
            Componente: 'Armazenamento',
            Requisito: 'RustFS',
          },
          {
            Componente: 'Conversão de documentos',
            Requisito: 'Gotenberg',
          },
          {
            Componente: 'Memória',
            Requisito: 'Mínimo de 2 GB de RAM',
          },
          {
            Componente: 'App web',
            Requisito: 'Processo de servidor separado',
          },
        ],
        note: 'Os 2 GB são o mínimo do guia para o Stella; a memória do seu modelo de linguagem é à parte.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo projeto',
        content: [
          '**Estes recursos estão descritos no README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Revisão em tabela.** Respostas extraídas de um conjunto de documentos para uma tabela ligada a um caso.',
          '**Agente com aprovações.** Chat sobre casos, arquivos e registros de empresas, com prévia das fontes.',
          '**Fontes jurídicas.** Ferramentas de jurisprudência e clientes tipados para registros como Companies House e SEC EDGAR.',
          '**Anonimização.** Um componente separado remove dados identificadores antes de o texto chegar a um modelo.',
          '**Servidor MCP e CLI.** Outras ferramentas acessam casos e documentos com as mesmas permissões.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**No seu servidor, os dados ficam no banco e no armazenamento que você opera, e os prompts vão para o provedor de IA configurado por você.** No serviço hospedado, a [política de privacidade](https://stll.app/privacy/) cita a AWS em Frankfurt para armazenamento, o PostHog na UE para análise de produto e a Polar para pagamentos.',
          'No app de desktop, o ditado pode rodar no seu computador (Macs com Apple Silicon e Windows, após baixar um modelo de voz) ou enviar o áudio a um modelo na nuvem; use a opção local para material de clientes. Veja a [descrição do app](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Usar seu próprio servidor de modelos não basta para cumprir sigilo profissional ou regras de proteção de dados. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativas e concorrentes',
        itemHeadings: true,
        columns: ["App", "Plataformas", "Licen\u00e7a / pre\u00e7o", "Diferen\u00e7a principal"],
        rows: [
          {
            App: '[Return Editor](/pt/power-local-llm/return-editor-review)',
            Plataformas: 'Mac, Windows',
            'Licença / preço': 'Código fechado / freemium',
            'Diferença principal': 'Editor de contratos para desktop com modelo local incluído',
          },
          {
            App: '[Kotaemon](/pt/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Licença / preço': 'Apache-2.0 / grátis',
            'Diferença principal': 'Chat com documentos e citações, mais leve',
          },
          {
            App: '[Onyx](/pt/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            'Licença / preço': 'Núcleo MIT / freemium',
            'Diferença principal': 'Busca e chat em equipe sobre fontes internas',
          },
          {
            App: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, Mac, Linux (Docker)',
            'Licença / preço': 'MIT / grátis',
            'Diferença principal': 'Cadernos de pesquisa sobre suas fontes',
          },
        ],
        note: 'Confira a licença e as plataformas em cada projeto; nenhum foi testado contra o Stella.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma chave de IA para iniciar o Stella?',
            a: 'Segundo o README, o primeiro login em uma instância própria não exige provedor de e-mail nem chave de IA; os recursos de IA precisam de um provedor adicionado nos ajustes ou para toda a instância.',
          },
          {
            q: 'Quais jurisdições ele cobre?',
            a: 'As ferramentas de registros e jurisprudência são feitas país a país, e muitos registros ainda aparecem como tarefas em aberto; confira a sua jurisdição no repositório.',
          },
          {
            q: 'O app de desktop funciona sem servidor?',
            a: 'Não. Ele se conecta ao serviço hospedado ou a uma instância própria que você aprova no app.',
          },
          {
            q: 'As versões de desktop expiram?',
            a: 'Na prática sim: a documentação de versões diz que o servidor recusa uma versão de desktop quando outra mais nova já está publicada há 30 dias; planeje as atualizações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Stella é um espaço de trabalho sob licença Apache, com desenvolvimento muito ativo, para equipes jurídicas que conseguem hospedá-lo e querem o próprio modelo por trás do agente. É software em beta, com vários serviços; teste antes, com seus arquivos, o caminho do servidor próprio descrito acima. Serve a uma equipe com quem cuide de servidores; um advogado sozinho ficará melhor com um app de desktop.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do Stella](https://github.com/stella/stella), lidos em 25 de dezembro de 2026.',
          '[Versão v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 24 de dezembro de 2026.',
          '[Guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[Capacidades declaradas na v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) e [verificação de anexos](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[README do app de desktop](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[Política de privacidade](https://stll.app/privacy/), [termos](https://stll.app/terms/) e [informações legais](https://stll.app/imprint/).',
          '[Emulador de Atari Stella](https://github.com/stella-emu/stella), outro projeto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Return Editor](/pt/power-local-llm/return-editor-review) — editor de contratos com IA local.',
          '[Análise do Kotaemon](/pt/power-local-llm/kotaemon-review) — chat com documentos auto-hospedado.',
          '[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca e chat em equipe.',
          '[Análise do Open Notebook](/pt/power-local-llm/open-notebook-review) — cadernos de pesquisa.',
          '[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'Stellaでローカルモデルを使う前にチャット添付を確認',
    seoTitle: 'Stellaとローカルモデル：チャット添付を先に確認',
    intro: 'Stellaは、チェコのオストラヴァにあるstella labs, s.r.o.が開発する、案件、文書、レビュー、AIエージェントをまとめたオープンソースの法務ワークスペースです。[自分でホスティング](https://github.com/stella/stella/blob/main/docs/self-hosting.md)して、自前のモデルサーバーに接続できます。このレビューはリポジトリ、セルフホストガイド、[stll.app](https://stll.app)の法的ページを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'v0.9.140のコードでは、自前のモデルサーバー利用時、チャットに添付したPDFは拒否されます。必要なサービス、デスクトップアプリ、ライセンスも整理。',
    twitterDescription: 'StellaはセルフホストできるApache-2.0の法務ワークスペースです。自前のモデルサーバーでの添付ファイルの扱いを先に確認してください。',
    audience: 'Stellaの運用に何が必要か、ローカルモデルで何ができるか、何がマシンの外に出るかを知りたい弁護士、法務担当者、セルフホスト利用者向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Stella レビュー',
    targetKeywords: [
      'stella 法務ワークスペース',
      'stll.app レビュー',
      'stella セルフホスト',
      'オープンソース 法務AI',
      'stella ollama',
      '弁護士 ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stellaは、自前のOpenAI互換モデルサーバーでAIを動かせるオープンソースの法務ワークスペースです。** **先に確認したい制限があります。[v0.9.140のソースコード](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)では、モデルがそのサーバーにある場合、チャットに直接添付したPDFは拒否されます。**',
    quickAnswerTop: {
      ja: {
        question: 'Stellaはローカルモデルを使えますか？',
        answer: 'はい。[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)によると、組織はStellaのAIを自前のOpenAI互換サーバーで動かせます。プロジェクトの設定ファイルには、アドレスの例としてOllamaが挙げられています。',
        bullets: [
          'APIのアドレス、モデルID、各コンテキストウィンドウ、ツール呼び出しの対応可否を入力します。',
          'この経路ではStellaはモデルを用意しないため、自分で選んで動かします。',
          'デスクトップアプリは、音声入力の文字起こしをPC上で行うこともできます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '要点の回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Stellaを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Stellaとは',
        anchor: 'what-is-stella',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '自前のモデルサーバーを使う',
        anchor: 'own-model-server',
      },
      {
        label: 'セルフホストに必要なもの',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクト資料にある機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
        label: 'まとめ',
        anchor: 'verdict',
      },
      {
        label: '情報源',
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
            text: 'Stellaは、法務案件と文書を扱う、AIエージェント付きのオープンソースでセルフホスト可能なWebワークスペースです。',
          },
          {
            type: 'plain-terms',
            text: '法務チームが自分たちのサーバーで動かし、案件ファイルの管理、文書の確認、アシスタントへの質問に使うソフトです。',
          },
        ],
        items: [
          'バージョン0.9.140は2026年12月24日公開、25日にもコミットがあり、放置プロジェクトの警告は該当しません。',
          'ライセンスはApache-2.0で、ソースはGitHubで公開されています。',
          'プロジェクトはベータ版としており、利用規約には不具合、変更、提供終了の可能性が記されています。',
          '価格表は公開されておらず、規約では無料、従量制、有料の部分があり得るとされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはStellaをインストールも実行もしていません。動作に関する記述はプロジェクトの資料とコードに基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Stellaを導入する前に',
        content: '**Stellaはデータベースと複数のサービスを伴う本格的なサーバーアプリで、ファイルを1つ入れれば済むものではありません。**',
        items: [
          'ざっと見ただけでは分からない点：自前のモデルサーバーではチャット添付の扱いが変わります（下記参照）。',
          '既知の制限：社内ネットワークのモデルサーバーは、運用者がサーバー設定にアドレスを登録するまで接続できません。',
          '注意：プロジェクトは法的助言ではなく、AIの出力は誤り得るとしています。回答は原文書で確認してください。',
          '代替：[Return Editor](/ja/power-local-llm/return-editor-review)、[Kotaemon](/ja/power-local-llm/kotaemon-review)、[Onyx](/ja/power-local-llm/onyx-review)、[Open Notebook](/ja/power-local-llm/open-notebook-review)。',
          'このページの補足：添付の制限、ネットワーク設定、必要なサービスを一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-stella',
        title: 'Stellaとは',
        content: [
          '**Stellaは、顧客案件、文書、Word（.docx）エディタ、文書レビュー、AIエージェントを1つのWebワークスペースにまとめます。** [リポジトリ](https://github.com/stella/stella)はstella labsが公開しています。',
          '[同名のAtari 2600エミュレータ](https://github.com/stella-emu/stella)とは別のプロジェクトです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自前の環境で動かすにはターミナルとDockerが必要です。デスクトップ用インストーラーは、稼働中のStellaサーバーを補うものです。**',
        ],
        columns: ["\u9078\u629e\u80a2", "\u5165\u624b\u65b9\u6cd5"],
        rows: [
          {
            '選択肢': '自前サーバー',
            '入手方法': '[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)、Composeファイルとソースから構築するWebアプリ',
          },
          {
            '選択肢': 'デスクトップ版 macOS',
            '入手方法': '[ユニバーサル.dmg](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            '選択肢': 'デスクトップ版 Windows',
            '入手方法': '[x64インストーラー](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [ARM64インストーラー](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            '選択肢': 'ホスト版プレビュー',
            '入手方法': '[my.stll.app](https://my.stll.app)',
          },
          {
            '選択肢': '公式サイト',
            '入手方法': '[stll.app](https://stll.app)',
          },
          {
            '選択肢': 'プライバシーポリシー',
            '入手方法': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            '選択肢': 'ソースコード',
            '入手方法': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: '確認したバージョン：0.9.140（[リリースページ](https://github.com/stella/stella/releases/tag/v0.9.140)、2026年12月24日）。[デスクトップ版README](https://github.com/stella/stella/blob/main/apps/desktop/README.md)によると、このアプリはStellaのOffice文書を手元のソフトで開き、クリップボード履歴を保持し、音声入力を提供します。自前のサーバー運用には端末と開発環境が必要です。',
      },
      ownModel: {
        id: 'own-model-server',
        title: '自前のモデルサーバーを使う',
        content: [
          '**設定は組織設定のAI欄にある「OpenAI互換サーバー」で行います。** Stellaはモデル一覧を問い合わせてアドレスを確認し、サーバーが返さないモデルIDは受け付けません。',
        ],
        items: [
          '公開サーバーはHTTPSが必須です。社内ネットワークや同じマシンのサーバーは、運用者が`OPENAI_COMPATIBLE_PRIVATE_ORIGINS`に追加した場合のみ使えます。',
          '[機能定義ファイル](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)では、この経路のPDF入力は非対応とされ、[チャット側の検査](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)は添付PDFを「This model cannot read one of the attached documents」というメッセージで拒否します。Word、Excel、テキスト、CSV、Markdownは[先にテキストへ変換される](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts)ため、この検査の対象になりません。',
          '画像はそのまま送られ、画像に対応しないモデルは拒否します。',
          'ツール呼び出しはモデルごとの申告に従うため、エージェントを使うならツールをうまく扱えるモデルを選んでください。日本語の文書を扱う場合は、日本語対応も含めて手元で確かめてください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはv0.9.140タグのコードを読んだ結果で、実行して確かめたものではありません。チャットに直接添付するファイルの話で、案件に保存済みの文書をエージェントがどう読むかは対象外です。',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'セルフホストに必要なもの',
        content: ["**\u30bb\u30eb\u30d5\u30db\u30b9\u30c8\u30ac\u30a4\u30c9\u306f\u3001\u30e2\u30c7\u30eb\u30b5\u30fc\u30d0\u30fc\u306b\u52a0\u3048\u3066\u6b21\u306e\u30b5\u30fc\u30d3\u30b9\u3092\u6319\u3052\u3066\u3044\u307e\u3059\u3002**"],
        columns: ["\u69cb\u6210\u8981\u7d20", "\u8981\u4ef6"],
        rows: [
          {
            '構成要素': 'データベース',
            '要件': 'PostgreSQL 18以降',
          },
          {
            '構成要素': 'キューとキャッシュ',
            '要件': 'RedisまたはValkey',
          },
          {
            '構成要素': 'ファイル保存',
            '要件': 'RustFS',
          },
          {
            '構成要素': '文書変換',
            '要件': 'Gotenberg',
          },
          {
            '構成要素': 'メモリ',
            '要件': 'RAM 2GB以上',
          },
          {
            '構成要素': 'Webアプリ',
            '要件': '別のサーバープロセス',
          },
        ],
        note: '2GBはガイドが示すStellaの最低値で、言語モデルに必要なメモリは含みません。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクト資料にある機能',
        content: ["**\u4ee5\u4e0b\u306fREADME\u306b\u8a18\u8f09\u3055\u308c\u305f\u6a5f\u80fd\u3067\u3001\u3053\u3053\u3067\u306f\u691c\u8a3c\u3057\u3066\u3044\u307e\u305b\u3093\u3002**"],
        items: [
          '**表形式レビュー。** 複数の文書から抽出した回答を、案件に紐づく表にまとめます。',
          '**承認付きエージェント。** 案件、ファイル、法人登記情報を対象にチャットし、出典を確認できます。',
          '**法律情報源。** 判例ツールと、Companies HouseやSEC EDGARなどの登記向けクライアントがあります。',
          '**匿名化。** テキストがモデルに届く前に識別情報を取り除く別コンポーネントです。',
          '**MCPサーバーとCLI。** 他のツールから同じ権限で案件と文書にアクセスできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**自前サーバーでは、データは自分で運用するデータベースとストレージに残り、プロンプトは設定したAI提供元に送られます。** ホスト版について[プライバシーポリシー](https://stll.app/privacy/)は、保存にAWSフランクフルト、利用分析にEUのPostHog、決済にPolarを挙げています。',
          'デスクトップアプリの音声入力は、音声モデルをダウンロードすればPC上（Apple SiliconのMacとWindows）で処理できますが、クラウドのモデルに音声を送る設定もあります。顧客の情報にはローカル設定を選んでください。[アプリの説明](https://github.com/stella/stella/blob/main/apps/desktop/README.md)を参照。',
        ],
        callouts: [
          {
            type: 'note',
            text: '自前のモデルサーバーを使うだけで、守秘義務や個人情報保護への適合が保証されるわけではありません。これは法的助言ではありません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ["\u30a2\u30d7\u30ea", "\u5bfe\u5fdcOS", "\u30e9\u30a4\u30bb\u30f3\u30b9 / \u4fa1\u683c", "\u4e3b\u306a\u9055\u3044"],
        rows: [
          {
            'アプリ': '[Return Editor](/ja/power-local-llm/return-editor-review)',
            '対応OS': 'Mac、Windows',
            'ライセンス / 価格': '非公開 / フリーミアム',
            '主な違い': 'ローカルモデル同梱のデスクトップ契約書エディタ',
          },
          {
            'アプリ': '[Kotaemon](/ja/power-local-llm/kotaemon-review)',
            '対応OS': 'Windows、Mac、Linux',
            'ライセンス / 価格': 'Apache-2.0 / 無料',
            '主な違い': '出典付きの文書チャット。構成が軽め',
          },
          {
            'アプリ': '[Onyx](/ja/power-local-llm/onyx-review)',
            '対応OS': 'Web、Linux',
            'ライセンス / 価格': 'MITコア / フリーミアム',
            '主な違い': '社内情報を対象にしたチーム向け検索とチャット',
          },
          {
            'アプリ': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '対応OS': 'Windows、Mac、Linux（Docker）',
            'ライセンス / 価格': 'MIT / 無料',
            '主な違い': '自分の資料を使う調査ノート',
          },
        ],
        note: 'ライセンスと対応OSは各プロジェクトで確認してください。Stellaとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Stellaの起動にAIキーは必要ですか？',
            a: 'READMEによると、セルフホスト環境の初回ログインにはメール配信もAIキーも不要です。AI機能には、設定画面かインスタンス全体で提供元を登録します。',
          },
          {
            q: '日本の法令や登記にも対応していますか？',
            a: '登記と判例のツールは国ごとに作られており、未対応の登記は公開課題として残っています。日本向けの対応状況はリポジトリで確認してください。',
          },
          {
            q: 'デスクトップアプリはサーバーなしで使えますか？',
            a: '使えません。ホスト版か、アプリで承認した自前のインスタンスに接続します。',
          },
          {
            q: 'デスクトップ版に期限はありますか？',
            a: '実質的にあります。リリース資料によると、新しい版の公開から30日が過ぎた旧版はサーバーに拒否されます。管理端末では更新計画を立ててください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Stellaは、自分でホスティングでき、エージェントに自前のモデルを使いたい法務チーム向けの、開発が非常に活発なApacheライセンスのワークスペースです。ベータ版で必要なサービスも多いため、上で説明した自前モデルサーバーの経路は、先に手元のファイルで試してください。サーバー担当者がいるチームに向き、一人で管理なしに使いたい人にはデスクトップアプリの方が合います。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[StellaのリポジトリとREADME](https://github.com/stella/stella)（2026年12月25日確認）。',
          '[リリースv0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140)（2026年12月24日）。',
          '[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)。',
          '[v0.9.140の機能定義](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)と[添付ファイルの検査](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)。',
          '[デスクトップ版README](https://github.com/stella/stella/blob/main/apps/desktop/README.md)。',
          '[プライバシーポリシー](https://stll.app/privacy/)、[利用規約](https://stll.app/terms/)、[運営者情報](https://stll.app/imprint/)。',
          '[Atariエミュレータ Stella](https://github.com/stella-emu/stella)（別プロジェクト）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Return Editorレビュー](/ja/power-local-llm/return-editor-review) — ローカルAI対応の契約書エディタ。',
          '[Kotaemonレビュー](/ja/power-local-llm/kotaemon-review) — セルフホスト型の文書チャット。',
          '[Onyxレビュー](/ja/power-local-llm/onyx-review) — チーム向け検索とチャット。',
          '[Open Notebookレビュー](/ja/power-local-llm/open-notebook-review) — 調査ノート。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'RAG & Document Chat',
    title: 'Stella 使用本地模型前，先查聊天附件限制',
    seoTitle: 'Stella 接入本地模型前：先确认聊天附件限制',
    intro: 'Stella 是一款开源法律工作区，整合事项管理、文档、审阅和 AI 代理，由捷克俄斯特拉发的 stella labs, s.r.o. 开发。你可以[自行托管](https://github.com/stella/stella/blob/main/docs/self-hosting.md)，并连接自己的模型服务器。本评测依据代码仓库、自托管指南和 [stll.app](https://stll.app) 的法律页面整理，阅读日期为 2026 年 12 月 25 日；PromptQuorum 未安装或测试该软件。',
    metaDescription: '按 v0.9.140 的代码，使用自有模型服务器时，Stella 会拒绝聊天中附加的 PDF。本文还列出自托管所需的服务、桌面应用与许可证。',
    twitterDescription: 'Stella 是可自托管的 Apache-2.0 法律工作区。规划前请先了解它在自有模型服务器上如何处理聊天附件。',
    audience: '想了解 Stella 运行需要什么、本地模型能做什么、哪些数据会离开本机的律师、法务人员和自托管用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Stella 评测',
    targetKeywords: ["stella \u6cd5\u5f8b\u5de5\u4f5c\u533a", "stll.app \u8bc4\u6d4b", "stella \u81ea\u6258\u7ba1", "\u5f00\u6e90\u6cd5\u5f8bAI", "stella ollama", "\u5f8b\u5e08\u672c\u5730AI"],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella 是一款开源法律工作区，AI 可以运行在你自己的 OpenAI 兼容模型服务器上。** **有一个限制需要先确认：根据 [v0.9.140 源代码](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)，当模型位于该服务器时，直接附加到聊天的 PDF 会被拒绝。**',
    quickAnswerTop: {
      zh: {
        question: 'Stella 能使用本地模型吗？',
        answer: '可以。[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)写明，组织可以在自己的 OpenAI 兼容服务器上运行 Stella 的 AI；项目的配置文件以 Ollama 作为地址示例。',
        bullets: [
          '需要填写 API 地址、模型 ID、各自的上下文窗口，以及模型是否支持工具调用。',
          '这条路径上 Stella 不提供模型，由你自行选择并运行。',
          '桌面应用还可以在本机转写语音输入。',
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
        label: '安装 Stella 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Stella 是什么？',
        anchor: 'what-is-stella',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用自己的模型服务器',
        anchor: 'own-model-server',
      },
      {
        label: '自托管需要什么',
        anchor: 'requirements',
      },
      {
        label: '项目文档描述的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '同类与替代工具',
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
            text: 'Stella 是一款可自托管的开源网页工作区，用于处理法律事项与文档，并带有 AI 代理。',
          },
          {
            type: 'plain-terms',
            text: '法务团队把它运行在自己的服务器上，用来归档案件、审阅文档，并向助手提问。',
          },
        ],
        items: [
          '0.9.140 版于 2026 年 12 月 24 日发布，25 日仍有提交，因此不适用项目停滞警告。',
          '许可证为 Apache-2.0，源代码公开在 GitHub。',
          '项目自称处于 beta 阶段，服务条款说明可能存在缺陷、发生变更或停止提供。',
          '没有公开价目表；条款称部分功能可能免费、按用量计费或收费。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装或运行 Stella。有关行为的描述来自项目文档和源代码。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Stella 之前',
        content: '**Stella 是带数据库和多项服务的完整服务器应用，并非下载一个文件即可使用。**',
        items: [
          '快速浏览看不到的一点：使用自有模型服务器时，聊天附件的处理方式不同（见下文）。',
          '已知限制：内网模型服务器在运维人员把地址写入服务器配置之前无法连接。',
          '注意：项目声明不提供法律意见，AI 输出可能有误，请对照原文核实每个回答。',
          '替代工具：[Return Editor](/zh/power-local-llm/return-editor-review)、[Kotaemon](/zh/power-local-llm/kotaemon-review)、[Onyx](/zh/power-local-llm/onyx-review) 或 [Open Notebook](/zh/power-local-llm/open-notebook-review)。',
          '本页补充：把附件限制、网络设置和所需服务集中列在一处。',
        ],
        note: '阅读日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-stella',
        title: 'Stella 是什么？',
        content: [
          '**Stella 把客户事项、文档、Word（.docx）编辑器、文档审阅和 AI 代理放在同一个网页工作区中。** [代码仓库](https://github.com/stella/stella)由 stella labs 发布。',
          '它不是[同名的 Atari 2600 模拟器](https://github.com/stella-emu/stella)，两者是不同的项目。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ["**\u5728\u81ea\u6709\u57fa\u7840\u8bbe\u65bd\u4e0a\u8fd0\u884c\u9700\u8981\u7ec8\u7aef\u548c Docker\uff1b\u684c\u9762\u5b89\u88c5\u5305\u53ea\u662f\u6b63\u5728\u8fd0\u884c\u7684 Stella \u670d\u52a1\u5668\u7684\u914d\u5957\u5de5\u5177\u3002**"],
        columns: ["\u65b9\u5f0f", "\u83b7\u53d6\u9014\u5f84"],
        rows: [
          {
            '方式': '自托管服务器',
            '获取途径': '[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)、Compose 文件及从源码构建的网页应用',
          },
          {
            '方式': '桌面应用 macOS',
            '获取途径': '[通用版 .dmg](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            '方式': '桌面应用 Windows',
            '获取途径': '[x64 安装包](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [ARM64 安装包](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            '方式': '托管预览版',
            '获取途径': '[my.stll.app](https://my.stll.app)',
          },
          {
            '方式': '官方网站',
            '获取途径': '[stll.app](https://stll.app)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: '本文查看的版本：0.9.140（[发布页面](https://github.com/stella/stella/releases/tag/v0.9.140)，2026 年 12 月 24 日）。按[桌面版 README](https://github.com/stella/stella/blob/main/apps/desktop/README.md)，该应用可用本地软件打开 Stella 中的 Office 文档，保存剪贴板历史并提供语音输入。自行运行服务器需要终端和开发环境。',
      },
      ownModel: {
        id: 'own-model-server',
        title: '使用自己的模型服务器',
        content: [
          '**在组织设置的 AI 栏目中选择 OpenAI 兼容服务器进行配置。** Stella 通过读取模型列表核对地址，服务器未列出的模型 ID 会被拒绝。',
        ],
        items: [
          '公网服务器必须使用 HTTPS。内网或本机上的服务器，只有在运维人员将其加入 `OPENAI_COMPATIBLE_PRIVATE_ORIGINS` 后才能使用。',
          '[能力声明文件](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)把该路径的 PDF 输入标为不支持，[聊天检查逻辑](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)会以“This model cannot read one of the attached documents”拒绝附加的 PDF。Word、Excel、纯文本、CSV 和 Markdown 文件会[先转换为文本](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts)，因此不受该检查影响。',
          '图片会直接传递；不支持视觉的模型会拒绝。',
          '工具调用以你对每个模型的声明为准，要使用代理，请选择工具调用表现好的模型。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自对 v0.9.140 标签代码的阅读，并非运行测试。它针对直接附加到聊天的文件，不涉及代理如何读取已归档在事项中的文档。',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: '自托管需要什么',
        content: ["**\u9664\u6a21\u578b\u670d\u52a1\u5668\u5916\uff0c\u81ea\u6258\u7ba1\u6307\u5357\u8fd8\u5217\u51fa\u4ee5\u4e0b\u670d\u52a1\u3002**"],
        columns: ["\u7ec4\u4ef6", "\u8981\u6c42"],
        rows: [
          {
            '组件': '数据库',
            '要求': 'PostgreSQL 18 或更新版本',
          },
          {
            '组件': '队列与缓存',
            '要求': 'Redis 或 Valkey',
          },
          {
            '组件': '文件存储',
            '要求': 'RustFS',
          },
          {
            '组件': '文档转换',
            '要求': 'Gotenberg',
          },
          {
            '组件': '内存',
            '要求': '至少 2 GB RAM',
          },
          {
            '组件': '网页应用',
            '要求': '单独的服务器进程',
          },
        ],
        note: '2 GB 是指南给出的 Stella 最低值，不包含语言模型所需内存。',
      },
      features: {
        id: 'key-features',
        title: '项目文档描述的功能',
        content: ["**\u4ee5\u4e0b\u529f\u80fd\u89c1\u4e8e README\uff0c\u672c\u6587\u672a\u505a\u6d4b\u8bd5\u3002**"],
        items: [
          '**表格审阅。** 从一批文档中提取答案，汇总成与事项关联的表格。',
          '**带审批的代理。** 围绕事项、文件和企业登记信息对话，并可预览来源。',
          '**法律资料。** 提供判例工具，以及 Companies House、SEC EDGAR 等登记机构的客户端。',
          '**匿名化。** 独立组件在文本到达模型前移除可识别信息。',
          '**MCP 服务器与 CLI。** 其他工具可按相同权限访问事项和文档。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**在自有服务器上，数据保存在你运行的数据库和存储中，提示词发送给你配置的 AI 提供方。** 对托管服务，[隐私政策](https://stll.app/privacy/)列明由法兰克福的 AWS 存储、欧盟区 PostHog 做产品分析、Polar 处理付款。',
          '桌面应用的语音输入在下载语音模型后可在本机处理（Apple Silicon Mac 和 Windows），也可把音频发送给云端模型；处理客户材料请选择本地设置。参见[应用说明](https://github.com/stella/stella/blob/main/apps/desktop/README.md)。',
        ],
        callouts: [
          {
            type: 'note',
            text: '仅使用自有模型服务器，并不代表部署就符合职业保密或数据保护要求。本文不构成法律意见。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '同类与替代工具',
        itemHeadings: true,
        columns: ["\u5e94\u7528", "\u5e73\u53f0", "\u8bb8\u53ef\u8bc1 / \u4ef7\u683c", "\u4e3b\u8981\u533a\u522b"],
        rows: [
          {
            '应用': '[Return Editor](/zh/power-local-llm/return-editor-review)',
            '平台': 'Mac、Windows',
            '许可证 / 价格': '闭源 / 免费增值',
            '主要区别': '内置本地模型的桌面合同编辑器',
          },
          {
            '应用': '[Kotaemon](/zh/power-local-llm/kotaemon-review)',
            '平台': 'Windows、Mac、Linux',
            '许可证 / 价格': 'Apache-2.0 / 免费',
            '主要区别': '带引用的文档问答，部署更轻',
          },
          {
            '应用': '[Onyx](/zh/power-local-llm/onyx-review)',
            '平台': '网页、Linux',
            '许可证 / 价格': 'MIT 核心 / 免费增值',
            '主要区别': '面向团队的内部资料搜索与对话',
          },
          {
            '应用': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '平台': 'Windows、Mac、Linux（Docker）',
            '许可证 / 价格': 'MIT / 免费',
            '主要区别': '基于自有资料的研究笔记本',
          },
        ],
        note: '请在各项目页面核对许可证与平台；本文未与 Stella 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '启动 Stella 需要 AI 密钥吗？',
            a: '按 README，自托管实例首次登录不需要邮件服务商，也不需要 AI 密钥；使用 AI 功能需在设置中或为整个实例添加提供方。',
          },
          {
            q: '支持哪些国家和地区的法律资料？',
            a: '登记和判例工具按国家分别开发，许多登记机构仍是未完成的公开任务；请先在仓库中确认你所在地区。',
          },
          {
            q: '桌面应用能脱离服务器使用吗？',
            a: '不能。它连接托管服务，或你在应用中批准的自托管实例。',
          },
          {
            q: '桌面版本会过期吗？',
            a: '实际上会：发布文档说明，新版本发布满 30 天后，服务器会拒绝旧版桌面端，受管设备应安排更新。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Stella 是一款开发非常活跃的 Apache 许可工作区，适合能自行托管、并希望代理使用自有模型的法务团队。它仍是 beta 软件，依赖的服务较多，建议先用自己的文件试用上文所述的自有模型服务器路径。有服务器维护人员的团队较为合适；不想做运维的个人律师更适合桌面应用。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Stella 代码仓库与 README](https://github.com/stella/stella)，2026 年 12 月 25 日阅读。',
          '[v0.9.140 版本](https://github.com/stella/stella/releases/tag/v0.9.140)，2026 年 12 月 24 日。',
          '[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)。',
          '[v0.9.140 能力声明](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)与[附件检查代码](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)。',
          '[桌面应用 README](https://github.com/stella/stella/blob/main/apps/desktop/README.md)。',
          '[隐私政策](https://stll.app/privacy/)、[服务条款](https://stll.app/terms/)和[运营者信息](https://stll.app/imprint/)。',
          '[Atari 模拟器 Stella](https://github.com/stella-emu/stella)，另一个项目。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Return Editor 评测](/zh/power-local-llm/return-editor-review) — 带本地 AI 的合同编辑器。',
          '[Kotaemon 评测](/zh/power-local-llm/kotaemon-review) — 自托管文档问答。',
          '[Onyx 评测](/zh/power-local-llm/onyx-review) — 团队搜索与对话。',
          '[Open Notebook 评测](/zh/power-local-llm/open-notebook-review) — 研究笔记本。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整清单。',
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
    theme: 'RAG & Document Chat',
    title: 'Stella مع نموذج محلي: افحص مرفقات المحادثة أولًا',
    seoTitle: 'Stella مع نموذج محلي: افحص مرفقات المحادثة أولًا',
    intro: 'Stella مساحة عمل قانونية مفتوحة المصدر تجمع القضايا والمستندات والمراجعة ووكيل ذكاء اصطناعي، تطوّرها شركة stella labs, s.r.o. في أوسترافا بالتشيك. يمكنك [استضافتها بنفسك](https://github.com/stella/stella/blob/main/docs/self-hosting.md) وربطها بخادم النماذج الخاص بك. تستند هذه المراجعة إلى المستودع ودليل الاستضافة الذاتية والصفحات القانونية في [stll.app](https://stll.app)، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'بحسب شيفرة v0.9.140 ترفض Stella ملف PDF المرفق بالمحادثة عندما يكون النموذج على خادمك. وأيضًا: خدمات الاستضافة وتطبيق سطح المكتب والترخيص.',
    twitterDescription: 'Stella مساحة عمل قانونية برخصة Apache-2.0 يمكنك استضافتها. تحقّق من تعاملها مع مرفقات المحادثة على خادم نماذجك قبل الاعتماد عليها.',
    audience: 'المحامون وفرق الشؤون القانونية ومحبو الاستضافة الذاتية الذين يريدون معرفة متطلبات Stella وما يقدر عليه النموذج المحلي فيها وما يغادر أجهزتهم.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Stella',
    targetKeywords: [
      'stella مساحة عمل قانونية',
      'مراجعة stll.app',
      'استضافة stella ذاتيًا',
      'ذكاء اصطناعي قانوني مفتوح المصدر',
      'stella ollama',
      'ذكاء اصطناعي محلي للمحامين',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella مساحة عمل قانونية مفتوحة المصدر يمكن تشغيل ذكائها الاصطناعي على خادم نماذجك المتوافق مع OpenAI.** **ثمة قيد يجب فحصه أولًا: وفق [الشيفرة المصدرية للإصدار v0.9.140](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)، يُرفض ملف PDF المرفق مباشرة بمحادثة عندما يكون النموذج على ذلك الخادم.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تستطيع Stella استخدام نموذج محلي؟',
        answer: 'نعم. يذكر [دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md) أن بإمكان المؤسسة تشغيل ذكاء Stella على خادمها المتوافق مع OpenAI، وتورد ملفات إعداد المشروع Ollama عنوانًا على سبيل المثال.',
        bullets: [
          'تُدخل عنوان API ومعرّفات النماذج ونافذة السياق لكل منها وهل يدعم النموذج استدعاء الأدوات.',
          'لا توفّر Stella نموذجًا في هذا المسار؛ أنت تختاره وتشغّله.',
          'يستطيع تطبيق سطح المكتب أيضًا تحويل الإملاء الصوتي إلى نص على حاسوبك.',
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
        label: 'قبل تثبيت Stella',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هي Stella؟',
        anchor: 'what-is-stella',
      },
      {
        label: 'طرق الحصول عليها',
        anchor: 'get-it',
      },
      {
        label: 'استخدام خادم النماذج الخاص بك',
        anchor: 'own-model-server',
      },
      {
        label: 'متطلبات الاستضافة الذاتية',
        anchor: 'requirements',
      },
      {
        label: 'الميزات الواردة في وثائق المشروع',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'البدائل والمنافسون',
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
            text: 'Stella مساحة عمل على الويب مفتوحة المصدر وقابلة للاستضافة الذاتية للقضايا والمستندات القانونية، مع وكيل ذكاء اصطناعي.',
          },
          {
            type: 'plain-terms',
            text: 'يشغّل الفريق القانوني البرنامج على خوادمه لحفظ الملفات ومراجعة المستندات وسؤال المساعد عنها.',
          },
        ],
        items: [
          'صدر الإصدار 0.9.140 في 24 ديسمبر 2026 واستمرت التعديلات في 25 ديسمبر، فلا ينطبق تحذير المشروع المتروك.',
          'الترخيص Apache-2.0 والشيفرة منشورة على GitHub.',
          'يصف المشروع نفسه بأنه نسخة تجريبية، وتنص شروطه على أن الخدمة قد تحوي عيوبًا أو تتغير أو تتوقف.',
          'لا توجد قائمة أسعار منشورة؛ وتقول الشروط إن أجزاء قد تكون مجانية أو بحسب الاستخدام أو مدفوعة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum برنامج Stella ولم يشغّله. ما يرد عن سلوكه مأخوذ من وثائق المشروع وشيفرته.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Stella',
        content: '**Stella تطبيق خادم كامل بقاعدة بيانات وعدة خدمات، وليست ملفًا تنزّله فتستخدمه.**',
        items: [
          'ما لا يظهر من نظرة سريعة: مرفقات المحادثة تتصرف على نحو مختلف على خادم نماذجك (انظر أدناه).',
          'قيد معروف: يبقى خادم النماذج داخل شبكتك محجوبًا إلى أن يضيف المشغّل عنوانه في إعدادات الخادم.',
          'احذر: يقول المشروع إنه لا يقدّم مشورة قانونية وإن مخرجات الذكاء الاصطناعي قد تخطئ، فتحقّق من كل إجابة في المستند الأصلي.',
          'البدائل: [Return Editor](/ar/power-local-llm/return-editor-review) و[Kotaemon](/ar/power-local-llm/kotaemon-review) و[Onyx](/ar/power-local-llm/onyx-review) و[Open Notebook](/ar/power-local-llm/open-notebook-review).',
          'ما تضيفه هذه الصفحة: قيد المرفقات وإعداد الشبكة والخدمات المطلوبة في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'ما هي Stella؟',
        content: [
          '**تجمع Stella قضايا العملاء والمستندات ومحرر Word (.docx) ومراجعة المستندات ووكيل ذكاء اصطناعي في مساحة عمل واحدة على الويب.** وتنشر stella labs [المستودع](https://github.com/stella/stella).',
          'وهي ليست [محاكي Atari 2600 الذي يحمل اسم Stella](https://github.com/stella-emu/stella)، فذاك مشروع آخر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليها',
        content: [
          '**للتشغيل على بنيتك التحتية تحتاج إلى طرفية وDocker؛ أما مثبّتات سطح المكتب فهي مكمّلة لخادم Stella قيد التشغيل.**',
        ],
        columns: ["\u0627\u0644\u062e\u064a\u0627\u0631", "\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062d\u0635\u0648\u0644 \u0639\u0644\u064a\u0647"],
        rows: [
          {
            'الخيار': 'خادم مستضاف ذاتيًا',
            'طريقة الحصول عليه': '[دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md) وملف Compose وتطبيق ويب يُبنى من الشيفرة',
          },
          {
            'الخيار': 'تطبيق سطح المكتب لنظام macOS',
            'طريقة الحصول عليه': '[ملف .dmg الموحّد](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            'الخيار': 'تطبيق سطح المكتب لنظام Windows',
            'طريقة الحصول عليه': '[مثبّت x64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [مثبّت ARM64](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            'الخيار': 'معاينة مستضافة',
            'طريقة الحصول عليه': '[my.stll.app](https://my.stll.app)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول عليه': '[stll.app](https://stll.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: 'الإصدار المراجَع: 0.9.140 ([صفحة الإصدار](https://github.com/stella/stella/releases/tag/v0.9.140)، 24 ديسمبر 2026). ويصف [ملف README لتطبيق سطح المكتب](https://github.com/stella/stella/blob/main/apps/desktop/README.md) أنه يفتح مستندات Office من Stella في برامجك المحلية، ويحفظ سجل الحافظة، ويوفّر الإملاء. يتطلب تشغيل خادمك الخاص سطر أوامر وبيئة تطوير.',
      },
      ownModel: {
        id: 'own-model-server',
        title: 'استخدام خادم النماذج الخاص بك',
        content: [
          '**يتم الإعداد من إعدادات المؤسسة، قسم الذكاء الاصطناعي، خادم متوافق مع OpenAI.** تتحقق Stella من العنوان بطلب قائمة النماذج وترفض أي معرّف لا يعلنه الخادم.',
        ],
        items: [
          'يجب أن يستخدم الخادم العام HTTPS. أما الخادم في شبكة خاصة أو على الجهاز نفسه فلا يعمل إلا إذا أضافه المشغّل إلى `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.',
          'يصنّف [ملف القدرات](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) إدخال PDF على أنه غير مدعوم في هذا المسار، ويرفض [فحص المحادثة](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts) ملف PDF المرفق برسالة "This model cannot read one of the attached documents". أما ملفات Word وExcel والنصوص وCSV وMarkdown فـ[تُحوَّل إلى نص أولًا](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts)، لذا لا يوقفها هذا الفحص.',
          'تُمرَّر الصور كما هي، ويرفضها النموذج الذي لا يدعم الرؤية.',
          'استدعاء الأدوات يتبع ما تصرّح به لكل نموذج، فاختر للوكيل نموذجًا يجيد استخدام الأدوات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذا مستخلص من قراءة شيفرة الوسم v0.9.140 لا من تشغيلها. وهو يخص الملفات المرفقة مباشرة بالمحادثة ولا يقول شيئًا عن قراءة الوكيل للمستندات المحفوظة في القضية.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: 'متطلبات الاستضافة الذاتية',
        content: [
          '**يذكر دليل الاستضافة الذاتية الخدمات التالية إضافةً إلى خادم النماذج.**',
        ],
        columns: ["\u0627\u0644\u0645\u0643\u0648\u0651\u0646", "\u0627\u0644\u0645\u0637\u0644\u0648\u0628"],
        rows: [
          {
            'المكوّن': 'قاعدة البيانات',
            'المطلوب': 'PostgreSQL 18 أو أحدث',
          },
          {
            'المكوّن': 'الطابور والتخزين المؤقت',
            'المطلوب': 'Redis أو Valkey',
          },
          {
            'المكوّن': 'تخزين الملفات',
            'المطلوب': 'RustFS',
          },
          {
            'المكوّن': 'تحويل المستندات',
            'المطلوب': 'Gotenberg',
          },
          {
            'المكوّن': 'الذاكرة',
            'المطلوب': '2 GB من RAM على الأقل',
          },
          {
            'المكوّن': 'تطبيق الويب',
            'المطلوب': 'عملية خادم مستقلة',
          },
        ],
        note: 'قيمة 2 GB هي الحد الأدنى في الدليل لبرنامج Stella، ولا تشمل ذاكرة نموذج اللغة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات الواردة في وثائق المشروع',
        content: ["**\u0647\u0630\u0647 \u0627\u0644\u0645\u064a\u0632\u0627\u062a \u0645\u0648\u0635\u0648\u0641\u0629 \u0641\u064a \u0645\u0644\u0641 README \u0648\u0644\u0645 \u062a\u064f\u062e\u062a\u0628\u0631 \u0647\u0646\u0627.**"],
        items: [
          '**المراجعة الجدولية.** إجابات مستخرجة من مجموعة مستندات في جدول مرتبط بالقضية.',
          '**وكيل مع موافقات.** محادثة حول القضايا والملفات وسجلات الشركات مع معاينة المصادر.',
          '**مصادر قانونية.** أدوات للسوابق القضائية وعملاء لسجلات مثل Companies House وSEC EDGAR.',
          '**إخفاء الهوية.** مكوّن مستقل يزيل البيانات المعرِّفة قبل وصول النص إلى النموذج.',
          '**خادم MCP وواجهة CLI.** تصل أدوات أخرى إلى القضايا والمستندات بالصلاحيات نفسها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**على خادمك تبقى البيانات في قاعدة البيانات والتخزين اللذين تديرهما، وتذهب المطالبات إلى مزوّد الذكاء الاصطناعي الذي تضبطه.** وبالنسبة إلى الخدمة المستضافة تذكر [سياسة الخصوصية](https://stll.app/privacy/) خدمة AWS في فرانكفورت للتخزين وPostHog في الاتحاد الأوروبي لتحليلات المنتج وPolar للمدفوعات.',
          'في تطبيق سطح المكتب يمكن تشغيل الإملاء على حاسوبك (أجهزة Mac بمعالج Apple Silicon وWindows بعد تنزيل نموذج صوتي) أو إرسال الصوت إلى نموذج سحابي؛ اختر الإعداد المحلي لمواد العملاء. راجع [وصف التطبيق](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استخدام خادم نماذجك لا يجعل الإعداد وحده متوافقًا مع السر المهني أو حماية البيانات. هذا ليس مشورة قانونية.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'البدائل والمنافسون',
        itemHeadings: true,
        columns: ["\u0627\u0644\u062a\u0637\u0628\u064a\u0642", "\u0627\u0644\u0645\u0646\u0635\u0627\u062a", "\u0627\u0644\u062a\u0631\u062e\u064a\u0635 / \u0627\u0644\u0633\u0639\u0631", "\u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u0623\u0633\u0627\u0633\u064a"],
        rows: [
          {
            'التطبيق': '[Return Editor](/ar/power-local-llm/return-editor-review)',
            'المنصات': 'Mac وWindows',
            'الترخيص / السعر': 'مغلق المصدر / مجاني جزئيًا',
            'الفرق الأساسي': 'محرر عقود لسطح المكتب بنموذج محلي مدمج',
          },
          {
            'التطبيق': '[Kotaemon](/ar/power-local-llm/kotaemon-review)',
            'المنصات': 'Windows وMac وLinux',
            'الترخيص / السعر': 'Apache-2.0 / مجاني',
            'الفرق الأساسي': 'محادثة مع المستندات باستشهادات وأخف تشغيلًا',
          },
          {
            'التطبيق': '[Onyx](/ar/power-local-llm/onyx-review)',
            'المنصات': 'الويب وLinux',
            'الترخيص / السعر': 'نواة MIT / مجاني جزئيًا',
            'الفرق الأساسي': 'بحث ومحادثة للفرق عبر مصادر الشركة',
          },
          {
            'التطبيق': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'المنصات': 'Windows وMac وLinux (Docker)',
            'الترخيص / السعر': 'MIT / مجاني',
            'الفرق الأساسي': 'دفاتر بحث فوق مصادرك',
          },
        ],
        note: 'تحقّق من الترخيص والمنصات لدى كل مشروع؛ لم يُختبر أي منها في مقابل Stella.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى مفتاح ذكاء اصطناعي لبدء Stella؟',
            a: 'وفق ملف README لا يتطلب أول تسجيل دخول على نسخة مستضافة ذاتيًا مزوّد بريد ولا مفتاحًا؛ وتحتاج ميزات الذكاء الاصطناعي إلى مزوّد يُضاف في الإعدادات أو للنسخة كلها.',
          },
          {
            q: 'ما الدول التي تغطيها المصادر القانونية؟',
            a: 'أدوات السجلات والسوابق مبنية لكل دولة على حدة، وكثير من السجلات ما زال ضمن المهام المفتوحة؛ تحقّق من بلدك في المستودع.',
          },
          {
            q: 'هل يعمل تطبيق سطح المكتب دون خادم؟',
            a: 'لا. يتصل بالخدمة المستضافة أو بنسخة ذاتية توافق عليها داخل التطبيق.',
          },
          {
            q: 'هل تنتهي صلاحية إصدارات سطح المكتب؟',
            a: 'عمليًا نعم: تقول وثائق الإصدارات إن الخادم يرفض إصدار سطح المكتب متى مضى على نشر إصدار أحدث 30 يومًا، فخطّط للتحديث على الأجهزة المُدارة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Stella مساحة عمل برخصة Apache ذات تطوير نشط جدًا، تناسب الفرق القانونية القادرة على استضافتها والراغبة في نموذجها الخاص خلف الوكيل. وهي برمجية تجريبية بخدمات كثيرة، فجرّب أولًا بملفاتك مسار خادم النماذج الموصوف أعلاه. تلائم فريقًا لديه من يدير الخوادم، أما المحامي المنفرد الذي لا يريد الإدارة فيناسبه تطبيق سطح مكتب أكثر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Stella وملف README](https://github.com/stella/stella)، قُرئا في 25 ديسمبر 2026.',
          '[الإصدار v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140)، 24 ديسمبر 2026.',
          '[دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[القدرات المعلنة في v0.9.140](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts) و[فحص المرفقات](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[ملف README لتطبيق سطح المكتب](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[سياسة الخصوصية](https://stll.app/privacy/) و[الشروط](https://stll.app/terms/) و[بيانات الناشر](https://stll.app/imprint/).',
          '[محاكي Atari المسمى Stella](https://github.com/stella-emu/stella)، مشروع آخر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Return Editor](/ar/power-local-llm/return-editor-review) — محرر عقود بذكاء اصطناعي محلي.',
          '[مراجعة Kotaemon](/ar/power-local-llm/kotaemon-review) — محادثة مستندات ذاتية الاستضافة.',
          '[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث ومحادثة للفرق.',
          '[مراجعة Open Notebook](/ar/power-local-llm/open-notebook-review) — دفاتر بحث.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'RAG & Document Chat',
    title: 'Stella 로컬 모델 사용 전 채팅 첨부 제한 확인',
    seoTitle: 'Stella와 로컬 모델: 채팅 첨부부터 확인하기',
    intro: 'Stella는 체코 오스트라바의 stella labs, s.r.o.가 만든 오픈소스 법률 워크스페이스로, 사건, 문서, 검토, AI 에이전트를 한곳에 모았습니다. [직접 호스팅](https://github.com/stella/stella/blob/main/docs/self-hosting.md)해 자체 모델 서버에 연결할 수 있습니다. 이 리뷰는 저장소, 셀프 호스팅 안내서, [stll.app](https://stll.app)의 법적 고지를 2026년 12월 25일에 읽고 정리했으며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'v0.9.140 코드 기준으로, 자체 모델 서버를 쓰면 채팅에 첨부한 PDF가 거부됩니다. 필요한 서비스, 데스크톱 앱, 라이선스도 정리했습니다.',
    twitterDescription: 'Stella는 직접 호스팅할 수 있는 Apache-2.0 법률 워크스페이스입니다. 자체 모델 서버에서 채팅 첨부가 어떻게 처리되는지 먼저 확인하세요.',
    audience: 'Stella를 운영하려면 무엇이 필요한지, 로컬 모델로 무엇이 되는지, 무엇이 기기 밖으로 나가는지 알고 싶은 변호사, 법무 담당자, 셀프 호스팅 사용자를 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Stella 리뷰',
    targetKeywords: [
      'stella 법률 워크스페이스',
      'stll.app 리뷰',
      'stella 셀프 호스팅',
      '오픈소스 법률 AI',
      'stella ollama',
      '변호사 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ["Apple Silicon", "Mac"],
    leadAnswerBlock: '**Stella는 AI를 자체 OpenAI 호환 모델 서버에서 실행할 수 있는 오픈소스 법률 워크스페이스입니다.** **먼저 확인할 제한이 있습니다. [v0.9.140 소스 코드](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)에 따르면 모델이 그 서버에 있을 때 채팅에 직접 첨부한 PDF는 거부됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Stella에서 로컬 모델을 쓸 수 있습니까?',
        answer: '네. [셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md)에 따르면 조직은 Stella의 AI를 자체 OpenAI 호환 서버에서 실행할 수 있으며, 프로젝트 설정 파일에는 주소 예시로 Ollama가 적혀 있습니다.',
        bullets: [
          'API 주소, 모델 ID, 모델별 컨텍스트 창, 도구 호출 지원 여부를 입력합니다.',
          '이 경로에서는 Stella가 모델을 제공하지 않으므로 직접 골라 실행합니다.',
          '데스크톱 앱은 음성 입력을 컴퓨터에서 받아쓸 수도 있습니다.',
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
        label: 'Stella를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Stella란 무엇입니까?',
        anchor: 'what-is-stella',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '자체 모델 서버 사용하기',
        anchor: 'own-model-server',
      },
      {
        label: '셀프 호스팅 요건',
        anchor: 'requirements',
      },
      {
        label: '프로젝트 문서에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '대안과 경쟁 도구',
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
            text: 'Stella는 법률 사건과 문서를 다루는 AI 에이전트를 갖춘 오픈소스 셀프 호스팅 웹 워크스페이스입니다.',
          },
          {
            type: 'plain-terms',
            text: '법무팀이 자체 서버에서 실행해 사건 파일을 보관하고 문서를 검토하며 어시스턴트에게 질문하는 소프트웨어입니다.',
          },
        ],
        items: [
          '0.9.140 버전은 2026년 12월 24일에 나왔고 25일에도 커밋이 있어 방치 프로젝트 경고 대상이 아닙니다.',
          '라이선스는 Apache-2.0이며 소스는 GitHub에 공개되어 있습니다.',
          '프로젝트는 베타라고 밝히며, 약관에는 결함, 변경, 중단 가능성이 적혀 있습니다.',
          '공개된 가격표는 없으며, 약관상 일부는 무료, 사용량 과금, 유료일 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Stella를 설치하거나 실행하지 않았습니다. 동작에 관한 설명은 프로젝트 문서와 코드에서 가져왔습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Stella를 설치하기 전에',
        content: '**Stella는 데이터베이스와 여러 서비스가 필요한 본격적인 서버 애플리케이션이며, 파일 하나를 받아 끝나는 도구가 아닙니다.**',
        items: [
          '잠깐 보아서는 알 수 없는 점: 자체 모델 서버에서는 채팅 첨부가 다르게 처리됩니다(아래 참고).',
          '알려진 제한: 내부망의 모델 서버는 운영자가 서버 설정에 주소를 등록해야 연결됩니다.',
          '주의: 프로젝트는 법률 자문이 아니며 AI 답변이 틀릴 수 있다고 밝힙니다. 모든 답을 원문에서 확인하세요.',
          '대안: [Return Editor](/ko/power-local-llm/return-editor-review), [Kotaemon](/ko/power-local-llm/kotaemon-review), [Onyx](/ko/power-local-llm/onyx-review), [Open Notebook](/ko/power-local-llm/open-notebook-review).',
          '이 페이지가 더하는 것: 첨부 제한, 네트워크 설정, 필요한 서비스를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-stella',
        title: 'Stella란 무엇입니까?',
        content: [
          '**Stella는 고객 사건, 문서, Word(.docx) 편집기, 문서 검토, AI 에이전트를 하나의 웹 워크스페이스에 담습니다.** [저장소](https://github.com/stella/stella)는 stella labs가 공개합니다.',
          '[같은 이름의 Atari 2600 에뮬레이터](https://github.com/stella-emu/stella)와는 다른 프로젝트입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**자체 인프라에서 운영하려면 터미널과 Docker가 필요하며, 데스크톱 설치 파일은 실행 중인 Stella 서버를 보조합니다.**',
        ],
        columns: ["\uc120\ud0dd\uc9c0", "\uad6c\ud558\ub294 \ubc29\ubc95"],
        rows: [
          {
            '선택지': '자체 서버',
            '구하는 방법': '[셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose 파일, 소스에서 빌드하는 웹 앱',
          },
          {
            '선택지': '데스크톱 앱 macOS',
            '구하는 방법': '[유니버설 .dmg](https://github.com/stella/stella/releases/download/v0.9.140/Stella-macos-universal.dmg)',
          },
          {
            '선택지': '데스크톱 앱 Windows',
            '구하는 방법': '[x64 설치 파일](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-x64-setup.exe) / [ARM64 설치 파일](https://github.com/stella/stella/releases/download/v0.9.140/Stella-windows-arm64-setup.exe)',
          },
          {
            '선택지': '호스팅 미리보기',
            '구하는 방법': '[my.stll.app](https://my.stll.app)',
          },
          {
            '선택지': '공식 웹사이트',
            '구하는 방법': '[stll.app](https://stll.app)',
          },
          {
            '선택지': '개인정보 처리방침',
            '구하는 방법': '[stll.app/privacy](https://stll.app/privacy/)',
          },
          {
            '선택지': '소스 코드',
            '구하는 방법': '[github.com/stella/stella](https://github.com/stella/stella)',
          },
        ],
        note: '확인한 버전: 0.9.140([릴리스 페이지](https://github.com/stella/stella/releases/tag/v0.9.140), 2026년 12월 24일). [데스크톱 README](https://github.com/stella/stella/blob/main/apps/desktop/README.md)에 따르면 이 앱은 Stella의 Office 문서를 로컬 프로그램으로 열고, 클립보드 기록을 보관하며, 음성 입력을 제공합니다. 자체 서버를 운영하려면 터미널과 개발 환경이 필요합니다.',
      },
      ownModel: {
        id: 'own-model-server',
        title: '자체 모델 서버 사용하기',
        content: [
          '**조직 설정의 AI 항목에서 OpenAI 호환 서버로 설정합니다.** Stella는 모델 목록을 요청해 주소를 확인하고, 서버가 알려 주지 않는 모델 ID는 거부합니다.',
        ],
        items: [
          '공개 서버는 HTTPS를 써야 합니다. 내부망이나 같은 컴퓨터의 서버는 운영자가 `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`에 추가해야만 동작합니다.',
          '[기능 선언 파일](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)은 이 경로의 PDF 입력을 미지원으로 표시하며, [채팅 검사 코드](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts)는 첨부한 PDF를 "This model cannot read one of the attached documents" 메시지로 거부합니다. Word, Excel, 텍스트, CSV, Markdown 파일은 [먼저 텍스트로 변환](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/upload-files.ts)되므로 이 검사에 걸리지 않습니다.',
          '이미지는 그대로 전달되며, 비전을 지원하지 않는 모델은 거부합니다.',
          '도구 호출은 모델별로 선언한 대로 동작하므로 에이전트를 쓰려면 도구를 잘 다루는 모델을 고르세요. 한국어 문서라면 한국어 처리 품질도 직접 확인하세요.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 v0.9.140 태그의 코드를 읽은 결과이며 실행해 본 것이 아닙니다. 채팅에 직접 첨부하는 파일에 관한 내용으로, 사건에 저장된 문서를 에이전트가 읽는 방식은 다루지 않습니다.',
          },
        ],
      },
      requirements: {
        id: 'requirements',
        title: '셀프 호스팅 요건',
        content: ["**\uc140\ud504 \ud638\uc2a4\ud305 \uc548\ub0b4\uc11c\ub294 \ubaa8\ub378 \uc11c\ubc84 \uc678\uc5d0 \ub2e4\uc74c \uc11c\ube44\uc2a4\ub97c \uc694\uad6c\ud569\ub2c8\ub2e4.**"],
        columns: ["\uad6c\uc131 \uc694\uc18c", "\uc694\uac74"],
        rows: [
          {
            '구성 요소': '데이터베이스',
            '요건': 'PostgreSQL 18 이상',
          },
          {
            '구성 요소': '큐와 캐시',
            '요건': 'Redis 또는 Valkey',
          },
          {
            '구성 요소': '파일 저장소',
            '요건': 'RustFS',
          },
          {
            '구성 요소': '문서 변환',
            '요건': 'Gotenberg',
          },
          {
            '구성 요소': '메모리',
            '요건': 'RAM 2 GB 이상',
          },
          {
            '구성 요소': '웹 앱',
            '요건': '별도 서버 프로세스',
          },
        ],
        note: '2 GB는 안내서가 제시한 Stella의 최소값이며 언어 모델에 필요한 메모리는 별도입니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트 문서에 나온 기능',
        content: ["**\uc544\ub798 \uae30\ub2a5\uc740 README\uc5d0 \uc124\uba85\ub41c \uac83\uc73c\ub85c \uc5ec\uae30\uc11c \uc2dc\ud5d8\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4.**"],
        items: [
          '**표 형식 검토.** 여러 문서에서 뽑은 답을 사건에 연결된 표로 정리합니다.',
          '**승인 절차가 있는 에이전트.** 사건, 파일, 기업 등록 정보를 대상으로 대화하며 출처를 미리 봅니다.',
          '**법률 자료.** 판례 도구와 Companies House, SEC EDGAR 같은 등록 기관용 클라이언트가 있습니다.',
          '**익명화.** 텍스트가 모델에 전달되기 전에 식별 정보를 지우는 별도 구성 요소입니다.',
          '**MCP 서버와 CLI.** 다른 도구가 같은 권한으로 사건과 문서에 접근합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**자체 서버에서는 데이터가 직접 운영하는 데이터베이스와 저장소에 남고, 프롬프트는 설정한 AI 제공자에게 전송됩니다.** 호스팅 서비스에 대해 [개인정보 처리방침](https://stll.app/privacy/)은 저장에 프랑크푸르트의 AWS, 제품 분석에 EU의 PostHog, 결제에 Polar를 명시합니다.',
          '데스크톱 앱의 음성 입력은 음성 모델을 내려받으면 컴퓨터에서 처리할 수 있고(Apple Silicon Mac과 Windows), 클라우드 모델로 음성을 보내는 설정도 있습니다. 고객 자료에는 로컬 설정을 고르세요. [앱 설명](https://github.com/stella/stella/blob/main/apps/desktop/README.md) 참고.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자체 모델 서버를 쓴다는 것만으로 직무상 비밀 유지나 개인정보 보호 요건을 충족하는 것은 아닙니다. 법률 자문이 아닙니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '대안과 경쟁 도구',
        itemHeadings: true,
        columns: ["\uc571", "\ud50c\ub7ab\ud3fc", "\ub77c\uc774\uc120\uc2a4 / \uac00\uaca9", "\ud575\uc2ec \ucc28\uc774"],
        rows: [
          {
            '앱': '[Return Editor](/ko/power-local-llm/return-editor-review)',
            '플랫폼': 'Mac, Windows',
            '라이선스 / 가격': '비공개 / 부분 유료',
            '핵심 차이': '로컬 모델을 내장한 데스크톱 계약서 편집기',
          },
          {
            '앱': '[Kotaemon](/ko/power-local-llm/kotaemon-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '라이선스 / 가격': 'Apache-2.0 / 무료',
            '핵심 차이': '출처를 표시하는 문서 채팅, 구성이 가벼움',
          },
          {
            '앱': '[Onyx](/ko/power-local-llm/onyx-review)',
            '플랫폼': '웹, Linux',
            '라이선스 / 가격': 'MIT 코어 / 부분 유료',
            '핵심 차이': '사내 자료를 대상으로 한 팀 검색과 채팅',
          },
          {
            '앱': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '플랫폼': 'Windows, Mac, Linux(Docker)',
            '라이선스 / 가격': 'MIT / 무료',
            '핵심 차이': '자신의 자료를 쓰는 연구 노트',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트에서 확인하세요. Stella와 비교 시험한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Stella를 시작하려면 AI 키가 필요합니까?',
            a: 'README에 따르면 자체 인스턴스의 첫 로그인에는 이메일 서비스도 AI 키도 필요 없습니다. AI 기능은 설정이나 인스턴스 전체에 제공자를 추가해야 합니다.',
          },
          {
            q: '한국 법령과 등록 정보도 지원합니까?',
            a: '등록 기관과 판례 도구는 국가별로 만들어지며 아직 지원하지 않는 기관은 공개 과제로 남아 있습니다. 한국 지원 여부는 저장소에서 확인하세요.',
          },
          {
            q: '데스크톱 앱은 서버 없이 작동합니까?',
            a: '아닙니다. 호스팅 서비스나 앱에서 승인한 자체 인스턴스에 연결합니다.',
          },
          {
            q: '데스크톱 버전에 만료가 있습니까?',
            a: '사실상 있습니다. 릴리스 문서에 따르면 새 버전이 공개된 지 30일이 지나면 서버가 이전 데스크톱 버전을 거부하므로 관리 기기는 업데이트를 계획해야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Stella는 직접 호스팅할 수 있고 에이전트에 자체 모델을 쓰려는 법무팀을 위한, 개발이 매우 활발한 Apache 라이선스 워크스페이스입니다. 베타 소프트웨어이고 필요한 서비스가 많으므로, 위에서 설명한 자체 모델 서버 경로를 먼저 본인 파일로 시험해 보세요. 서버를 관리할 사람이 있는 팀에 맞고, 관리 없이 혼자 쓰려는 법조인에게는 데스크톱 앱이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Stella 저장소와 README](https://github.com/stella/stella), 2026년 12월 25일 확인.',
          '[릴리스 v0.9.140](https://github.com/stella/stella/releases/tag/v0.9.140), 2026년 12월 24일.',
          '[셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md).',
          '[v0.9.140 기능 선언](https://github.com/stella/stella/blob/v0.9.140/packages/ai-catalog/src/deployment-capabilities.ts)과 [첨부 검사 코드](https://github.com/stella/stella/blob/v0.9.140/apps/api/src/handlers/chat/attachment-modality.ts).',
          '[데스크톱 앱 README](https://github.com/stella/stella/blob/main/apps/desktop/README.md).',
          '[개인정보 처리방침](https://stll.app/privacy/), [이용약관](https://stll.app/terms/), [운영사 정보](https://stll.app/imprint/).',
          '[Atari 에뮬레이터 Stella](https://github.com/stella-emu/stella), 별개의 프로젝트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Return Editor 리뷰](/ko/power-local-llm/return-editor-review) — 로컬 AI를 갖춘 계약서 편집기.',
          '[Kotaemon 리뷰](/ko/power-local-llm/kotaemon-review) — 셀프 호스팅 문서 채팅.',
          '[Onyx 리뷰](/ko/power-local-llm/onyx-review) — 팀 검색과 채팅.',
          '[Open Notebook 리뷰](/ko/power-local-llm/open-notebook-review) — 연구 노트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
