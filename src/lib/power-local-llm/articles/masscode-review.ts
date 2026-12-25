// massCode Review: local-first developer workspace for snippets, notes and HTTP requests (Anton Reshetov, AGPL-3.0)
// Slug: masscode-review
// Companion to: qownnotes-review, siyuan-review, tolaria-review, silverbullet-review
// Sources (read 2026-12-25, no hands-on testing): GitHub massCodeIO/massCode (README, releases, API), masscode.io (download, AI assistant,
// storage, sync, MCP, iOS and search guides, privacy policy for the iOS app).
// Latest release v6.5.1 (2026-12-23). No country on any policy page, so no HQ flag.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://masscode.io',
    nugget: {
      angle: 'assistant edits apply directly',
      fact: 'The AI Assistant guide says ordinary edit requests apply directly; a review step happens only when you ask to see the changes first.',
      sourceUrl: 'https://masscode.io/documentation/ai.html',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    title: 'massCode AI Assistant: Ask for a Preview Before Edits',
    seoTitle: 'massCode AI Assistant: Ask for a Preview Before Edits',
    intro: 'massCode is a free, AGPL-3.0 developer workspace by Anton Reshetov for code snippets, Markdown notes and HTTP requests, with a [website](https://masscode.io) and code on [GitHub](https://github.com/massCodeIO/massCode). This review is based on the maker’s documentation and releases, read on 25 December 2026; PromptQuorum has not installed or tested massCode.',
    metaDescription: 'massCode is a free, open-source developer workspace for snippets, notes and HTTP requests. Its guide says the assistant edits directly. Set this up.',
    twitterDescription: 'massCode keeps snippets and notes as Markdown files and can use Ollama or LM Studio. Ask for a preview before the assistant edits.',
    audience: 'Developers who want snippets, notes and API requests in local files and want to know what the assistant and agent connection can change.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'massCode review',
    targetKeywords: [
      'massCode review',
      'masscode app',
      'masscode snippet manager',
      'masscode ollama',
      'masscode mcp',
      'local code snippet manager',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode keeps code snippets, notes and API requests in one desktop app, stored as files on your disk.** **According to its guide, the built-in assistant applies ordinary edit requests directly, so ask to see the changes first when that matters.**',
    quickAnswerTop: {
      en: {
        question: 'Can massCode use a local model?',
        answer: 'Yes, according to the [AI Assistant guide](https://masscode.io/documentation/ai.html): you can connect a running Ollama or LM Studio server. The model needs tool calling support, and you install and manage it outside massCode.',
        bullets: [
          'Release 6.5.1, published 23 December 2026.',
          'Desktop app for macOS, Windows and Linux.',
          'AGPL-3.0 and free; the iOS companion has a paid unlock.',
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
        label: 'Before You Install massCode',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is massCode?',
        anchor: 'what-is',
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
        label: 'What the Sources Confirm',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Skip It, and Open Points',
        anchor: 'limits',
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
            text: 'massCode is a desktop workspace for developers that stores snippets, notes and saved API requests as plain files.',
          },
          {
            type: 'plain-terms',
            text: 'You keep your reusable code and notes in folders on your computer, and you can let a model or coding agent search them.',
          },
        ],
        items: [
          'Maker’s description: a local-first developer workspace.',
          'Spaces for code, notes and tasks, HTTP requests, maths, drawings and small developer tools.',
          'Latest release: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'Optional assistant with your own cloud key or a local model, plus a built-in MCP server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on published documents. PromptQuorum has not run massCode, so assistant quality and stability are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install massCode',
        content: '**Check how edits, agent access and old libraries work before you point it at real data.**',
        items: [
          'Edits: the [guide](https://masscode.io/documentation/ai.html) says ordinary edit requests apply directly. Say “show me the changes first” to review them; some actions, such as deleting folders or sending requests, cannot be undone.',
          'Agent access: the [MCP server](https://masscode.io/documentation/mcp/) is off until you enable it. Without the extra edit permission an agent can still read, create items and send saved HTTP requests.',
          'Secrets: [vault files are plain text](https://masscode.io/documentation/storage.html). Keep passwords and keys out of notes, and use secret variables in HTTP environments.',
          'Upgrading: version 6 cannot open an old SQLite library. The [storage guide](https://masscode.io/documentation/storage.html) says to convert it with version 5.12.0 first, into an empty folder, after a backup.',
          'Local is a choice: cloud providers receive what the task uses, and Ollama can also serve cloud-backed models, so check which model you select.',
        ],
        note: 'Read on 25 December 2026. The app changes often, so check the current guides.',
      },
      overview: {
        id: 'what-is',
        title: 'What Is massCode?',
        content: [
          '**massCode is a desktop workspace that started as a snippet manager.** Snippets and notes are Markdown files in a folder called the Markdown Vault, and saved HTTP requests sit in the same vault.',
          'The command palette can also search by meaning with a built-in model that runs locally, according to the maker. An iPhone and iPad companion app can open the same vault.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers come from the maker’s download page or GitHub releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': 'Apple silicon or Intel installer from [download](https://masscode.io/download/)',
          },
          {
            Option: 'Windows',
            'How to get it': 'Installer or portable build from [download](https://masscode.io/download/)',
          },
          {
            Option: 'Linux',
            'How to get it': 'AppImage from [releases](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            Option: 'iPhone, iPad',
            'How to get it': '[Companion app](https://masscode.io/documentation/ios.html); not in the EU App Store',
          },
          {
            Option: 'Website',
            'How to get it': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'The desktop app needs no account. On iOS, reading and searching are free and the Pro unlock is a one-time purchase.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The download page names operating systems but no memory or disk minimum.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': '11.0+ (Apple silicon), 10.13+ (Intel)',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or 11',
          },
          {
            Item: 'Linux',
            'What the sources say': 'AppImage; Ubuntu is named',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Ollama or LM Studio, extra hardware',
          },
          {
            Item: 'Model type',
            'What the sources say': 'Chat model with tool calling',
          },
        ],
        note: 'Hardware for a local model depends on the model you choose.',
      },
      features: {
        id: 'key-features',
        title: 'What the Sources Confirm',
        content: [
          '**Each item comes from the maker’s documentation and has not been tested.**',
        ],
        items: [
          '**Code:** multi-part snippets, folders, tags and a system-wide snippet picker.',
          '**Notes and tasks:** linked Markdown notes, Mermaid diagrams and task views.',
          '**HTTP client:** REST, GraphQL and WebSocket requests, imports from OpenAPI, Postman and Bruno.',
          '**Assistant:** searches and edits records, runs collections after a confirmation and can undo task changes.',
          '**MCP server:** listens only on `127.0.0.1` and requires a bearer token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Your library is a folder on your computer; according to its documentation, sync runs through a service or Git setup you choose.** The assistant sends your messages, attachments and the records it reads to the configured provider.',
          'The guide says recognised credentials are masked in HTTP data, while other sensitive text may still be shared. The [published privacy policy](https://masscode.io/privacy/) covers the iOS app; none for the desktop app was found.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points rest on the maker’s documentation; no network traffic was inspected.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Who Should Skip It, and Open Points',
        items: [
          '**Not for** teams that need shared accounts or real-time editing on a central server.',
          '**EU iPhone users:** the companion app is not yet in the EU App Store.',
          '**Network use:** the maths space fetches live exchange rates.',
          '**Not checked:** assistant accuracy, sync conflicts and import results.',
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
            App: '[QOwnNotes](/power-local-llm/qownnotes-review)',
            Platforms: 'Mac, Win, Linux',
            'Price / license': 'Free / GPL-2.0',
            'Key difference': 'Plain-text notes with Nextcloud sync',
          },
          {
            App: '[SiYuan](/power-local-llm/siyuan-review)',
            Platforms: 'Desktop, mobile',
            'Price / license': 'Freemium / AGPL-3.0',
            'Key difference': 'Block-based knowledge workspace',
          },
          {
            App: '[Tolaria](/power-local-llm/tolaria-review)',
            Platforms: 'Mac, Win, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Git-backed Markdown notes with agent links',
          },
          {
            App: '[SilverBullet](/power-local-llm/silverbullet-review)',
            Platforms: 'Desktop, server',
            'Price / license': 'Freemium / MIT server',
            'Key difference': 'Scriptable Markdown knowledge base',
          },
        ],
        note: 'These are note tools with a different focus; none was tested against massCode.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is massCode free?',
            a: 'The desktop app is free under AGPL-3.0. Cloud model providers may charge for their APIs, and the iOS app has a one-time Pro unlock.',
          },
          {
            q: 'Does massCode work offline?',
            a: 'Files and most tools are local. Cloud models, sync services and live exchange rates need a connection.',
          },
          {
            q: 'Where are my snippets stored?',
            a: 'As Markdown files in a vault folder whose location you can change in the settings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'massCode suits developers who want snippets, notes and API requests as local files that a coding agent can read. Before using the assistant or MCP, decide what may be edited or sent, back up the vault and ask for a preview on changes that matter.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — features, platforms and licence.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — version and date.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — providers, edits, undo and data sent.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — vault files and migration.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — server address, token and permissions.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — companion app and purchases.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — data handling of the iOS app.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[QOwnNotes](/power-local-llm/qownnotes-review) — plain-text notes on the desktop.',
          '[SiYuan](/power-local-llm/siyuan-review) — a self-hosted knowledge workspace.',
          '[Tolaria](/power-local-llm/tolaria-review) — Markdown notes with Git.',
          '[SilverBullet](/power-local-llm/silverbullet-review) — a scriptable knowledge base.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'massCode AI Assistant: Ask for a Preview Before Edits',
      description: 'massCode is a free, open-source developer workspace for snippets, notes and HTTP requests. Its guide says the assistant edits directly. Set this up.',
      url: 'https://www.promptquorum.com/power-local-llm/masscode-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      about: [
        {
          '@type': 'Thing',
          name: 'massCode',
        },
        {
          '@type': 'Thing',
          name: 'Code snippet manager',
        },
        {
          '@type': 'Thing',
          name: 'Markdown notes',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/masscode-review',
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
          name: 'massCode Review',
          item: 'https://www.promptquorum.com/power-local-llm/masscode-review',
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
    title: 'massCode-Assistent: vor Änderungen Vorschau verlangen',
    seoTitle: 'massCode-Assistent: vor Änderungen Vorschau verlangen',
    intro: 'massCode ist ein kostenloser Entwickler-Arbeitsbereich unter AGPL-3.0 von Anton Reshetov für Code-Snippets, Markdown-Notizen und HTTP-Anfragen, mit [Website](https://masscode.io) und Code auf [GitHub](https://github.com/massCodeIO/massCode). Diese Rezension stützt sich auf Dokumentation und Releases des Entwicklers, gelesen am 25. Dezember 2026; PromptQuorum hat massCode weder installiert noch getestet.',
    metaDescription: 'massCode ist ein freier Arbeitsbereich für Snippets, Notizen und HTTP-Anfragen. Laut Anleitung ändert der Assistent direkt. Das stellen Sie ein.',
    twitterDescription: 'massCode speichert Snippets und Notizen als Markdown-Dateien und nutzt Ollama oder LM Studio. Vor Änderungen eine Vorschau verlangen.',
    audience: 'Entwickler, die Snippets, Notizen und API-Anfragen als lokale Dateien führen wollen und wissen möchten, was Assistent und Agent ändern dürfen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'massCode Rezension',
    targetKeywords: [
      'massCode Rezension',
      'masscode app',
      'masscode snippet manager',
      'masscode ollama',
      'masscode mcp',
      'lokaler snippet manager',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode vereint Code-Snippets, Notizen und API-Anfragen in einer Desktop-App und speichert sie als Dateien auf Ihrer Festplatte.** **Laut Anleitung führt der eingebaute Assistent normale Änderungswünsche direkt aus: Lassen Sie sich die Änderungen vorher zeigen, wenn es darauf ankommt.**',
    quickAnswerTop: {
      de: {
        question: 'Kann massCode ein lokales Modell nutzen?',
        answer: 'Ja, laut [Anleitung zum Assistenten](https://masscode.io/documentation/ai.html): Sie können einen laufenden Ollama- oder LM-Studio-Server verbinden. Das Modell muss Werkzeugaufrufe unterstützen; Installation und Verwaltung geschehen außerhalb von massCode.',
        bullets: [
          'Version 6.5.1, erschienen am 23. Dezember 2026.',
          'Desktop-App für macOS, Windows und Linux.',
          'AGPL-3.0 und kostenlos; die iOS-App hat eine Bezahlfreischaltung.',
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
        label: 'Vor der Installation von massCode',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist massCode?',
        anchor: 'what-is',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Was die Quellen belegen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es nicht passt und offene Punkte',
        anchor: 'limits',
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
            text: 'massCode ist ein Desktop-Arbeitsbereich für Entwickler, der Snippets, Notizen und API-Anfragen als einfache Dateien speichert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie sammeln wiederverwendbaren Code und Notizen in Ordnern auf Ihrem Rechner und können ein Modell oder einen Coding-Agenten darin suchen lassen.',
          },
        ],
        items: [
          'Beschreibung des Entwicklers: ein lokal ausgerichteter Arbeitsbereich für Entwickler.',
          'Bereiche für Code, Notizen und Aufgaben, HTTP-Anfragen, Rechnen, Zeichnungen und kleine Werkzeuge.',
          'Aktuelle Version: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'Optionaler Assistent mit eigenem Cloud-Schlüssel oder lokalem Modell sowie eingebauter MCP-Server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind veröffentlichte Dokumente. PromptQuorum hat massCode nicht ausgeführt und bewertet weder Assistentenqualität noch Stabilität.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von massCode',
        content: '**Klären Sie Änderungen, Agentenzugriff und alte Bibliotheken, bevor Sie echte Daten verwenden.**',
        items: [
          'Änderungen: Laut [Anleitung](https://masscode.io/documentation/ai.html) werden normale Änderungswünsche direkt ausgeführt. Mit „zeig mir zuerst die Änderungen“ prüfen Sie vorher; manches, etwa gelöschte Ordner oder gesendete Anfragen, lässt sich nicht rückgängig machen.',
          'Agentenzugriff: Der [MCP-Server](https://masscode.io/documentation/mcp/) ist aus, bis Sie ihn einschalten. Ohne zusätzliche Änderungsrechte kann ein Agent trotzdem lesen, Einträge anlegen und gespeicherte HTTP-Anfragen senden.',
          'Geheimnisse: [Vault-Dateien sind Klartext](https://masscode.io/documentation/storage.html). Keine Passwörter oder Schlüssel in Notizen; in HTTP-Umgebungen geheime Variablen verwenden.',
          'Umstieg: Version 6 öffnet keine alte SQLite-Bibliothek. Laut [Speicher-Anleitung](https://masscode.io/documentation/storage.html) zuerst sichern und mit Version 5.12.0 in einen leeren Ordner umwandeln.',
          'Lokal ist eine Einstellung: Cloud-Anbieter erhalten, was die Aufgabe nutzt, und Ollama kann auch Cloud-Modelle bereitstellen. Prüfen Sie das gewählte Modell.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Die App ändert sich oft, prüfen Sie die aktuellen Anleitungen.',
      },
      overview: {
        id: 'what-is',
        title: 'Was ist massCode?',
        content: [
          '**massCode ist ein Desktop-Arbeitsbereich, der als Snippet-Manager begann.** Snippets und Notizen sind Markdown-Dateien in einem Ordner namens Markdown Vault; gespeicherte HTTP-Anfragen liegen im selben Vault.',
          'Die Befehlspalette kann laut Entwickler auch nach Bedeutung suchen, mit einem eingebauten, lokal laufenden Modell. Eine Begleit-App für iPhone und iPad öffnet denselben Vault.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Installationsdateien gibt es auf der Download-Seite des Entwicklers oder in den GitHub-Releases.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'macOS',
            Bezugsweg: 'Installer für Apple Silicon oder Intel: [Download](https://masscode.io/download/)',
          },
          {
            Option: 'Windows',
            Bezugsweg: 'Installer oder portable Version: [Download](https://masscode.io/download/)',
          },
          {
            Option: 'Linux',
            Bezugsweg: 'AppImage aus den [Releases](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            Option: 'iPhone, iPad',
            Bezugsweg: '[Begleit-App](https://masscode.io/documentation/ios.html); nicht im EU-App-Store',
          },
          {
            Option: 'Website',
            Bezugsweg: '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'Die Desktop-App braucht kein Konto. Unter iOS sind Lesen und Suchen kostenlos, die Pro-Freischaltung ist ein Einmalkauf.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Die Download-Seite nennt Betriebssysteme, aber kein Minimum an Arbeits- oder Festplattenspeicher.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'macOS',
            'Angaben der Quellen': '11.0+ (Apple Silicon), 10.13+ (Intel)',
          },
          {
            Punkt: 'Windows',
            'Angaben der Quellen': 'Windows 10 oder 11',
          },
          {
            Punkt: 'Linux',
            'Angaben der Quellen': 'AppImage; Ubuntu wird genannt',
          },
          {
            Punkt: 'Lokales Modell',
            'Angaben der Quellen': 'Ollama oder LM Studio, eigene Hardware',
          },
          {
            Punkt: 'Modelltyp',
            'Angaben der Quellen': 'Chatmodell mit Werkzeugaufrufen',
          },
        ],
        note: 'Die Hardware für ein lokales Modell hängt vom gewählten Modell ab.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Quellen belegen',
        content: [
          '**Alle Punkte stammen aus der Dokumentation des Entwicklers und sind nicht getestet.**',
        ],
        items: [
          '**Code:** mehrteilige Snippets, Ordner, Tags und ein systemweiter Snippet-Wähler.',
          '**Notizen und Aufgaben:** verlinkte Markdown-Notizen, Mermaid-Diagramme und Aufgabenansichten.',
          '**HTTP-Client:** REST-, GraphQL- und WebSocket-Anfragen, Import aus OpenAPI, Postman und Bruno.',
          '**Assistent:** sucht und ändert Einträge, führt Sammlungen nach Bestätigung aus und kann Änderungen zurücknehmen.',
          '**MCP-Server:** lauscht nur auf `127.0.0.1` und verlangt ein Bearer-Token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Ihre Bibliothek ist ein Ordner auf Ihrem Rechner; laut Dokumentation läuft die Synchronisation über einen Dienst oder Git, den Sie selbst wählen.** Der Assistent sendet Nachrichten, Anhänge und gelesene Einträge an den eingestellten Anbieter.',
          'Laut Anleitung werden erkannte Zugangsdaten in HTTP-Daten maskiert, anderer sensibler Text kann trotzdem mitgehen. Die [veröffentlichte Datenschutzerklärung](https://masscode.io/privacy/) gilt für die iOS-App; für die Desktop-App wurde keine gefunden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Punkte beruhen auf der Dokumentation; der Netzwerkverkehr wurde nicht geprüft.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Für wen es nicht passt und offene Punkte',
        items: [
          '**Nicht für** Teams, die gemeinsame Konten oder gleichzeitiges Bearbeiten auf einem zentralen Server brauchen.',
          '**iPhone in der EU:** Die Begleit-App ist noch nicht im EU-App-Store.',
          '**Netzzugriff:** Der Rechenbereich lädt aktuelle Wechselkurse.',
          '**Nicht geprüft:** Genauigkeit des Assistenten, Sync-Konflikte und Importergebnisse.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[QOwnNotes](/de/power-local-llm/qownnotes-review)',
            Plattformen: 'Mac, Win, Linux',
            'Preis / Lizenz': 'Free / GPL-2.0',
            'Wichtigster Unterschied': 'Klartextnotizen mit Nextcloud-Sync',
          },
          {
            App: '[SiYuan](/de/power-local-llm/siyuan-review)',
            Plattformen: 'Desktop, mobile',
            'Preis / Lizenz': 'Freemium / AGPL-3.0',
            'Wichtigster Unterschied': 'Blockbasierter Wissensarbeitsbereich',
          },
          {
            App: '[Tolaria](/de/power-local-llm/tolaria-review)',
            Plattformen: 'Mac, Win, Linux',
            'Preis / Lizenz': 'Free / AGPL-3.0',
            'Wichtigster Unterschied': 'Markdown-Notizen mit Git und Agentenanbindung',
          },
          {
            App: '[SilverBullet](/de/power-local-llm/silverbullet-review)',
            Plattformen: 'Desktop, server',
            'Preis / Lizenz': 'Freemium / MIT server',
            'Wichtigster Unterschied': 'Skriptbare Markdown-Wissensbasis',
          },
        ],
        note: 'Es sind Notizwerkzeuge mit anderem Schwerpunkt; keines wurde gegen massCode getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist massCode kostenlos?',
            a: 'Die Desktop-App ist unter AGPL-3.0 kostenlos. Cloud-Modellanbieter können für ihre API Geld verlangen, und die iOS-App hat eine einmalige Pro-Freischaltung.',
          },
          {
            q: 'Funktioniert massCode offline?',
            a: 'Dateien und die meisten Werkzeuge sind lokal. Cloud-Modelle, Sync-Dienste und Wechselkurse brauchen eine Verbindung.',
          },
          {
            q: 'Wo liegen meine Snippets?',
            a: 'Als Markdown-Dateien in einem Vault-Ordner, dessen Ort Sie in den Einstellungen ändern können.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'massCode passt zu Entwicklern, die Snippets, Notizen und API-Anfragen als lokale Dateien wollen, die auch ein Coding-Agent lesen kann. Legen Sie vor dem Einsatz von Assistent oder MCP fest, was geändert oder gesendet werden darf, sichern Sie den Vault und verlangen Sie bei wichtigen Änderungen eine Vorschau.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — Funktionen, Plattformen und Lizenz.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — Version und Datum.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — Anbieter, Änderungen, Rückgängig und übertragene Daten.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — Vault-Dateien und Migration.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — Serveradresse, Token und Rechte.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — Begleit-App und Käufe.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — Datenverarbeitung der iOS-App.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[QOwnNotes](/de/power-local-llm/qownnotes-review) — Klartextnotizen auf dem Desktop.',
          '[SiYuan](/de/power-local-llm/siyuan-review) — ein selbst gehosteter Wissensarbeitsbereich.',
          '[Tolaria](/de/power-local-llm/tolaria-review) — Markdown-Notizen mit Git.',
          '[SilverBullet](/de/power-local-llm/silverbullet-review) — eine skriptbare Wissensbasis.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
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
    title: 'Assistant massCode : exiger un aperçu avant de modifier',
    seoTitle: 'Assistant massCode : exiger un aperçu avant de modifier',
    intro: 'massCode est un espace de travail gratuit sous AGPL-3.0, créé par Anton Reshetov, pour les extraits de code, les notes Markdown et les requêtes HTTP, avec un [site web](https://masscode.io) et le code sur [GitHub](https://github.com/massCodeIO/massCode). Cet avis s’appuie sur la documentation et les versions publiées par l’auteur, lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé massCode.',
    metaDescription: 'massCode réunit extraits, notes et requêtes HTTP dans une application libre et gratuite. Selon le guide, son assistant modifie directement. À régler.',
    twitterDescription: 'massCode conserve extraits et notes en fichiers Markdown et accepte Ollama ou LM Studio. Demandez un aperçu avant toute modification.',
    audience: 'Développeurs qui veulent garder extraits, notes et requêtes API en fichiers locaux et savoir ce que l’assistant et l’agent peuvent modifier.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis massCode',
    targetKeywords: [
      'avis massCode',
      'masscode application',
      'masscode gestionnaire de snippets',
      'masscode ollama',
      'masscode mcp',
      'gestionnaire d’extraits de code local',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode réunit extraits de code, notes et requêtes API dans une application de bureau et les enregistre en fichiers sur votre disque.** **Selon le guide, l’assistant intégré applique directement les demandes de modification courantes : demandez à voir les changements quand c’est important.**',
    quickAnswerTop: {
      fr: {
        question: 'massCode peut-il utiliser un modèle local ?',
        answer: 'Oui, selon le [guide de l’assistant](https://masscode.io/documentation/ai.html) : vous pouvez connecter un serveur Ollama ou LM Studio en marche. Le modèle doit gérer les appels d’outils, et son installation se fait hors de massCode.',
        bullets: [
          'Version 6.5.1, publiée le 23 décembre 2026.',
          'Application de bureau pour macOS, Windows et Linux.',
          'AGPL-3.0 et gratuite ; l’appli iOS a un déblocage payant.',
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
        label: 'Avant d’installer massCode',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que massCode ?',
        anchor: 'what-is',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Ce que les sources confirment',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui ce n’est pas adapté, et points ouverts',
        anchor: 'limits',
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
        label: 'Lectures connexes',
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
            text: 'massCode est un espace de travail de bureau pour développeurs qui enregistre extraits, notes et requêtes API en fichiers simples.',
          },
          {
            type: 'plain-terms',
            text: 'Vous rangez votre code réutilisable et vos notes dans des dossiers sur votre ordinateur, et un modèle ou un agent de code peut y chercher.',
          },
        ],
        items: [
          'Description de l’auteur : un espace de travail pour développeurs, d’abord local.',
          'Espaces pour le code, les notes et tâches, les requêtes HTTP, le calcul, les dessins et de petits outils.',
          'Dernière version : [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'Assistant facultatif avec votre clé cloud ou un modèle local, et serveur MCP intégré.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des documents publiés. PromptQuorum n’a pas exécuté massCode et n’évalue ni la qualité de l’assistant ni la stabilité.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer massCode',
        content: '**Vérifiez les modifications, l’accès des agents et les anciennes bibliothèques avant d’y mettre de vraies données.**',
        items: [
          'Modifications : selon le [guide](https://masscode.io/documentation/ai.html), les demandes courantes s’appliquent directement. Demandez « montre-moi d’abord les changements » ; certaines actions, comme supprimer un dossier ou envoyer une requête, sont irréversibles.',
          'Accès des agents : le [serveur MCP](https://masscode.io/documentation/mcp/) est désactivé tant que vous ne l’activez pas. Sans le droit de modification, un agent peut tout de même lire, créer des éléments et envoyer des requêtes HTTP enregistrées.',
          'Secrets : les [fichiers du coffre sont en texte clair](https://masscode.io/documentation/storage.html). Pas de mots de passe ni de clés dans les notes ; utilisez les variables secrètes des environnements HTTP.',
          'Mise à niveau : la version 6 n’ouvre pas une ancienne bibliothèque SQLite. Le [guide de stockage](https://masscode.io/documentation/storage.html) indique de sauvegarder puis de convertir avec la version 5.12.0 dans un dossier vide.',
          'Le local est un réglage : les fournisseurs cloud reçoivent ce que la tâche utilise, et Ollama peut aussi servir des modèles cloud. Vérifiez le modèle choisi.',
        ],
        note: 'Lu le 25 décembre 2026. L’application évolue souvent, consultez les guides actuels.',
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que massCode ?',
        content: [
          '**massCode est un espace de travail de bureau né comme gestionnaire d’extraits.** Extraits et notes sont des fichiers Markdown dans un dossier appelé Markdown Vault, et les requêtes HTTP enregistrées sont dans le même coffre.',
          'Selon l’auteur, la palette de commandes peut aussi chercher par le sens avec un modèle intégré qui tourne localement. Une application compagnon pour iPhone et iPad ouvre le même coffre.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Les installateurs viennent de la page de téléchargement de l’auteur ou des versions GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': 'Puce Apple ou Intel : [téléchargement](https://masscode.io/download/)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Installateur ou version portable : [téléchargement](https://masscode.io/download/)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'AppImage dans les [versions](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            Option: 'iPhone, iPad',
            'Comment l’obtenir': '[Appli compagnon](https://masscode.io/documentation/ios.html) ; absente de l’App Store UE',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'L’application de bureau ne demande aucun compte. Sur iOS, lecture et recherche sont gratuites et Pro s’achète une seule fois.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**La page de téléchargement cite les systèmes, sans minimum de mémoire ni de disque.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'macOS',
            'Ce que disent les sources': '11.0+ (puce Apple), 10.13+ (Intel)',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 ou 11',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'AppImage ; Ubuntu est cité',
          },
          {
            'Élément': 'Modèle local',
            'Ce que disent les sources': 'Ollama ou LM Studio, matériel en plus',
          },
          {
            'Élément': 'Type de modèle',
            'Ce que disent les sources': 'Modèle de chat avec appels d’outils',
          },
        ],
        note: 'Le matériel pour un modèle local dépend du modèle choisi.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que les sources confirment',
        content: [
          '**Chaque point vient de la documentation de l’auteur et n’a pas été testé.**',
        ],
        items: [
          '**Code :** extraits en plusieurs parties, dossiers, étiquettes et sélecteur accessible partout.',
          '**Notes et tâches :** notes Markdown liées, diagrammes Mermaid et vues de tâches.',
          '**Client HTTP :** requêtes REST, GraphQL et WebSocket, imports OpenAPI, Postman et Bruno.',
          '**Assistant :** cherche et modifie des éléments, lance des collections après confirmation et peut annuler une tâche.',
          '**Serveur MCP :** écoute seulement sur `127.0.0.1` et exige un jeton.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Votre bibliothèque est un dossier sur votre ordinateur ; selon la documentation, la synchronisation passe par le service ou le dépôt Git que vous choisissez.** L’assistant envoie messages, pièces jointes et éléments lus au fournisseur configuré.',
          'Selon le guide, les identifiants reconnus sont masqués dans les données HTTP, mais d’autres textes sensibles peuvent partir. La [politique de confidentialité publiée](https://masscode.io/privacy/) concerne l’appli iOS ; aucune n’a été trouvée pour l’application de bureau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points reposent sur la documentation ; aucun trafic réseau n’a été inspecté.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Pour qui ce n’est pas adapté, et points ouverts',
        items: [
          '**Pas pour** les équipes qui veulent des comptes partagés ou l’édition simultanée sur un serveur central.',
          '**iPhone dans l’UE :** l’application compagnon n’est pas encore dans l’App Store de l’UE.',
          '**Réseau :** l’espace de calcul récupère les taux de change.',
          '**Non vérifié :** justesse de l’assistant, conflits de synchronisation et imports.',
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
          'Différence principale',
        ],
        rows: [
          {
            Application: '[QOwnNotes](/fr/power-local-llm/qownnotes-review)',
            Plateformes: 'Mac, Win, Linux',
            'Prix / licence': 'Free / GPL-2.0',
            'Différence principale': 'Notes en texte brut avec synchro Nextcloud',
          },
          {
            Application: '[SiYuan](/fr/power-local-llm/siyuan-review)',
            Plateformes: 'Desktop, mobile',
            'Prix / licence': 'Freemium / AGPL-3.0',
            'Différence principale': 'Espace de connaissances par blocs',
          },
          {
            Application: '[Tolaria](/fr/power-local-llm/tolaria-review)',
            Plateformes: 'Mac, Win, Linux',
            'Prix / licence': 'Free / AGPL-3.0',
            'Différence principale': 'Notes Markdown avec Git et agents',
          },
          {
            Application: '[SilverBullet](/fr/power-local-llm/silverbullet-review)',
            Plateformes: 'Desktop, server',
            'Prix / licence': 'Freemium / MIT server',
            'Différence principale': 'Base de connaissances Markdown scriptable',
          },
        ],
        note: 'Ce sont des outils de notes à l’objectif différent ; aucun n’a été testé face à massCode.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'massCode est-il gratuit ?',
            a: 'L’application de bureau est gratuite sous AGPL-3.0. Les fournisseurs cloud peuvent facturer leur API, et l’appli iOS propose un déblocage Pro unique.',
          },
          {
            q: 'massCode fonctionne-t-il hors ligne ?',
            a: 'Les fichiers et la plupart des outils sont locaux. Les modèles cloud, la synchronisation et les taux de change demandent une connexion.',
          },
          {
            q: 'Où sont stockés mes extraits ?',
            a: 'Dans des fichiers Markdown d’un dossier coffre dont vous pouvez changer l’emplacement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'massCode convient aux développeurs qui veulent leurs extraits, notes et requêtes en fichiers locaux lisibles par un agent de code. Avant d’utiliser l’assistant ou MCP, décidez ce qui peut être modifié ou envoyé, sauvegardez le coffre et exigez un aperçu pour les changements importants.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — fonctions, plateformes et licence.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — version et date.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — fournisseurs, modifications, annulation et données envoyées.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — fichiers du coffre et migration.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — adresse, jeton et droits du serveur.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — application compagnon et achats.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — traitement des données de l’appli iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[QOwnNotes](/fr/power-local-llm/qownnotes-review) — notes en texte brut sur le bureau.',
          '[SiYuan](/fr/power-local-llm/siyuan-review) — un espace de connaissances auto-hébergé.',
          '[Tolaria](/fr/power-local-llm/tolaria-review) — notes Markdown avec Git.',
          '[SilverBullet](/fr/power-local-llm/silverbullet-review) — une base de connaissances scriptable.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Asistente de massCode: pida vista previa antes de editar',
    seoTitle: 'Asistente de massCode: pida vista previa antes de editar',
    intro: 'massCode es un espacio de trabajo gratuito con licencia AGPL-3.0, de Anton Reshetov, para fragmentos de código, notas Markdown y peticiones HTTP, con [sitio web](https://masscode.io) y código en [GitHub](https://github.com/massCodeIO/massCode). Este análisis se basa en la documentación y las versiones del autor, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado massCode.',
    metaDescription: 'massCode reúne fragmentos, notas y peticiones HTTP en una app libre y gratuita. Según la guía, su asistente cambia directamente. Qué ajustar.',
    twitterDescription: 'massCode guarda fragmentos y notas como archivos Markdown y admite Ollama o LM Studio. Pida una vista previa antes de cada cambio.',
    audience: 'Desarrolladores que quieren fragmentos, notas y peticiones API en archivos locales y saber qué pueden cambiar el asistente y el agente.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de massCode',
    targetKeywords: [
      'análisis de massCode',
      'masscode app',
      'masscode gestor de snippets',
      'masscode ollama',
      'masscode mcp',
      'gestor de fragmentos de código local',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode reúne fragmentos de código, notas y peticiones API en una app de escritorio y los guarda como archivos en su disco.** **Según la guía, el asistente integrado aplica directamente las peticiones de cambio habituales: pida ver los cambios cuando sea importante.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede massCode usar un modelo local?',
        answer: 'Sí, según la [guía del asistente](https://masscode.io/documentation/ai.html): puede conectar un servidor de Ollama o LM Studio en marcha. El modelo debe admitir llamadas a herramientas y se instala fuera de massCode.',
        bullets: [
          'Versión 6.5.1, publicada el 23 de diciembre de 2026.',
          'App de escritorio para macOS, Windows y Linux.',
          'AGPL-3.0 y gratuita; la app de iOS tiene un desbloqueo de pago.',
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
        label: 'Antes de instalar massCode',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es massCode?',
        anchor: 'what-is',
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
        label: 'Lo que confirman las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Quién no debería usarlo y puntos abiertos',
        anchor: 'limits',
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
            text: 'massCode es un espacio de trabajo de escritorio para desarrolladores que guarda fragmentos, notas y peticiones API como archivos simples.',
          },
          {
            type: 'plain-terms',
            text: 'Usted guarda su código reutilizable y sus notas en carpetas de su equipo, y un modelo o un agente de código puede buscar en ellas.',
          },
        ],
        items: [
          'Descripción del autor: un espacio de trabajo para desarrolladores, primero local.',
          'Espacios para código, notas y tareas, peticiones HTTP, cálculo, dibujos y pequeñas utilidades.',
          'Última versión: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'Asistente opcional con su clave de nube o un modelo local, y servidor MCP integrado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en documentos publicados. PromptQuorum no ha ejecutado massCode y no valora la calidad del asistente ni la estabilidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar massCode',
        content: '**Revise los cambios, el acceso de agentes y las bibliotecas antiguas antes de usar datos reales.**',
        items: [
          'Cambios: según la [guía](https://masscode.io/documentation/ai.html), las peticiones habituales se aplican directamente. Pida «muéstrame primero los cambios»; algunas acciones, como borrar carpetas o enviar peticiones, no se pueden deshacer.',
          'Acceso de agentes: el [servidor MCP](https://masscode.io/documentation/mcp/) está apagado hasta que lo active. Sin permiso de edición, un agente aún puede leer, crear elementos y enviar peticiones HTTP guardadas.',
          'Secretos: los [archivos de la bóveda son texto plano](https://masscode.io/documentation/storage.html). No ponga contraseñas ni claves en las notas; use variables secretas en los entornos HTTP.',
          'Actualización: la versión 6 no abre una biblioteca SQLite antigua. La [guía de almacenamiento](https://masscode.io/documentation/storage.html) pide copia de seguridad y conversión con la versión 5.12.0 a una carpeta vacía.',
          'Lo local es una elección: los proveedores en la nube reciben lo que usa la tarea, y Ollama también puede servir modelos en la nube. Compruebe el modelo elegido.',
        ],
        note: 'Leído el 25 de diciembre de 2026. La app cambia a menudo; consulte las guías actuales.',
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es massCode?',
        content: [
          '**massCode es un espacio de trabajo de escritorio que empezó como gestor de fragmentos.** Los fragmentos y las notas son archivos Markdown en una carpeta llamada Markdown Vault, y las peticiones HTTP guardadas están en la misma bóveda.',
          'Según el autor, la paleta de comandos también puede buscar por significado con un modelo integrado que funciona en local. Una app complementaria para iPhone y iPad abre la misma bóveda.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores están en la página de descarga del autor o en las versiones de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': 'Chip de Apple o Intel: [descarga](https://masscode.io/download/)',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': 'Instalador o versión portátil: [descarga](https://masscode.io/download/)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': 'AppImage en las [versiones](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            'Opción': 'iPhone, iPad',
            'Cómo conseguirlo': '[App complementaria](https://masscode.io/documentation/ios.html); no está en la App Store UE',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'La app de escritorio no pide cuenta. En iOS, leer y buscar es gratis y Pro es una compra única.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La página de descarga indica sistemas operativos, sin mínimo de memoria ni disco.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'macOS',
            'Lo que dicen las fuentes': '11.0+ (chip de Apple), 10.13+ (Intel)',
          },
          {
            Elemento: 'Windows',
            'Lo que dicen las fuentes': 'Windows 10 u 11',
          },
          {
            Elemento: 'Linux',
            'Lo que dicen las fuentes': 'AppImage; se nombra Ubuntu',
          },
          {
            Elemento: 'Modelo local',
            'Lo que dicen las fuentes': 'Ollama o LM Studio, hardware aparte',
          },
          {
            Elemento: 'Tipo de modelo',
            'Lo que dicen las fuentes': 'Modelo de chat con herramientas',
          },
        ],
        note: 'El hardware para un modelo local depende del modelo que elija.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que confirman las fuentes',
        content: [
          '**Cada punto procede de la documentación del autor y no se ha probado.**',
        ],
        items: [
          '**Código:** fragmentos de varias partes, carpetas, etiquetas y un selector global.',
          '**Notas y tareas:** notas Markdown enlazadas, diagramas Mermaid y vistas de tareas.',
          '**Cliente HTTP:** peticiones REST, GraphQL y WebSocket, con importación de OpenAPI, Postman y Bruno.',
          '**Asistente:** busca y edita registros, ejecuta colecciones tras confirmar y puede deshacer cambios.',
          '**Servidor MCP:** escucha solo en `127.0.0.1` y exige un token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Su biblioteca es una carpeta en su equipo; según la documentación, la sincronización pasa por el servicio o el repositorio Git que usted elija.** El asistente envía mensajes, adjuntos y registros leídos al proveedor configurado.',
          'Según la guía, las credenciales reconocidas se ocultan en los datos HTTP, pero otro texto sensible puede compartirse. La [política de privacidad publicada](https://masscode.io/privacy/) cubre la app de iOS; no se encontró ninguna para la de escritorio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos se basan en la documentación; no se inspeccionó el tráfico de red.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Quién no debería usarlo y puntos abiertos',
        items: [
          '**No es para** equipos que necesiten cuentas compartidas o edición simultánea en un servidor central.',
          '**iPhone en la UE:** la app complementaria aún no está en la App Store de la UE.',
          '**Red:** el espacio de cálculo descarga tipos de cambio.',
          '**Sin comprobar:** precisión del asistente, conflictos de sincronización e importaciones.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            'Aplicación': '[QOwnNotes](/es/power-local-llm/qownnotes-review)',
            Plataformas: 'Mac, Win, Linux',
            'Precio / licencia': 'Free / GPL-2.0',
            'Diferencia clave': 'Notas en texto plano con sincronía Nextcloud',
          },
          {
            'Aplicación': '[SiYuan](/es/power-local-llm/siyuan-review)',
            Plataformas: 'Desktop, mobile',
            'Precio / licencia': 'Freemium / AGPL-3.0',
            'Diferencia clave': 'Espacio de conocimiento por bloques',
          },
          {
            'Aplicación': '[Tolaria](/es/power-local-llm/tolaria-review)',
            Plataformas: 'Mac, Win, Linux',
            'Precio / licencia': 'Free / AGPL-3.0',
            'Diferencia clave': 'Notas Markdown con Git y agentes',
          },
          {
            'Aplicación': '[SilverBullet](/es/power-local-llm/silverbullet-review)',
            Plataformas: 'Desktop, server',
            'Precio / licencia': 'Freemium / MIT server',
            'Diferencia clave': 'Base de conocimiento Markdown programable',
          },
        ],
        note: 'Son herramientas de notas con otro enfoque; ninguna se probó frente a massCode.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis massCode?',
            a: 'La app de escritorio es gratuita bajo AGPL-3.0. Los proveedores en la nube pueden cobrar su API, y la app de iOS tiene un desbloqueo Pro único.',
          },
          {
            q: '¿Funciona massCode sin conexión?',
            a: 'Los archivos y la mayoría de utilidades son locales. Los modelos en la nube, la sincronización y los tipos de cambio necesitan conexión.',
          },
          {
            q: '¿Dónde se guardan mis fragmentos?',
            a: 'Como archivos Markdown en una carpeta bóveda cuya ubicación puede cambiar en los ajustes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'massCode encaja con desarrolladores que quieren fragmentos, notas y peticiones como archivos locales que un agente de código pueda leer. Antes de usar el asistente o MCP, decida qué se puede editar o enviar, haga copia de la bóveda y pida vista previa en los cambios importantes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — funciones, plataformas y licencia.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — versión y fecha.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — proveedores, cambios, deshacer y datos enviados.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — archivos de la bóveda y migración.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — dirección, token y permisos del servidor.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — app complementaria y compras.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — tratamiento de datos de la app de iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[QOwnNotes](/es/power-local-llm/qownnotes-review) — notas en texto plano en el escritorio.',
          '[SiYuan](/es/power-local-llm/siyuan-review) — un espacio de conocimiento autoalojado.',
          '[Tolaria](/es/power-local-llm/tolaria-review) — notas Markdown con Git.',
          '[SilverBullet](/es/power-local-llm/silverbullet-review) — una base de conocimiento programable.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Assistente do massCode: peça prévia antes de editar',
    seoTitle: 'Assistente do massCode: peça prévia antes de editar',
    intro: 'O massCode é um espaço de trabalho gratuito sob AGPL-3.0, de Anton Reshetov, para trechos de código, notas Markdown e requisições HTTP, com [site](https://masscode.io) e código no [GitHub](https://github.com/massCodeIO/massCode). Esta análise se baseia na documentação e nas versões do autor, lidas em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o massCode.',
    metaDescription: 'O massCode reúne trechos, notas e requisições HTTP em um app livre e gratuito. Segundo o guia, o assistente altera direto. Veja o que ajustar.',
    twitterDescription: 'O massCode guarda trechos e notas como arquivos Markdown e aceita Ollama ou LM Studio. Peça uma prévia antes de cada alteração.',
    audience: 'Desenvolvedores que querem trechos, notas e requisições de API em arquivos locais e saber o que o assistente e o agente podem alterar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do massCode',
    targetKeywords: [
      'análise do massCode',
      'masscode app',
      'masscode gerenciador de snippets',
      'masscode ollama',
      'masscode mcp',
      'gerenciador de trechos de código local',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O massCode junta trechos de código, notas e requisições de API em um app de desktop e salva tudo como arquivos no seu disco.** **Segundo o guia, o assistente integrado aplica direto os pedidos comuns de alteração: peça para ver as mudanças quando isso importar.**',
    quickAnswerTop: {
      pt: {
        question: 'O massCode pode usar um modelo local?',
        answer: 'Sim, segundo o [guia do assistente](https://masscode.io/documentation/ai.html): é possível conectar um servidor Ollama ou LM Studio em execução. O modelo precisa aceitar chamadas de ferramentas e é instalado fora do massCode.',
        bullets: [
          'Versão 6.5.1, publicada em 23 de dezembro de 2026.',
          'App de desktop para macOS, Windows e Linux.',
          'AGPL-3.0 e gratuito; o app para iOS tem desbloqueio pago.',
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
        label: 'Antes de instalar o massCode',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o massCode?',
        anchor: 'what-is',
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
        label: 'O que as fontes confirmam',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Quem deve evitar e pontos em aberto',
        anchor: 'limits',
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
            text: 'O massCode é um espaço de trabalho de desktop para desenvolvedores que salva trechos, notas e requisições de API como arquivos simples.',
          },
          {
            type: 'plain-terms',
            text: 'Você guarda código reutilizável e notas em pastas no seu computador, e um modelo ou agente de código pode pesquisar nelas.',
          },
        ],
        items: [
          'Descrição do autor: um espaço de trabalho para desenvolvedores, local em primeiro lugar.',
          'Áreas para código, notas e tarefas, requisições HTTP, cálculos, desenhos e pequenas ferramentas.',
          'Versão mais recente: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'Assistente opcional com sua chave de nuvem ou um modelo local, além de servidor MCP integrado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em documentos publicados. O PromptQuorum não executou o massCode e não avalia a qualidade do assistente nem a estabilidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o massCode',
        content: '**Confira as alterações, o acesso de agentes e bibliotecas antigas antes de usar dados reais.**',
        items: [
          'Alterações: segundo o [guia](https://masscode.io/documentation/ai.html), pedidos comuns são aplicados direto. Peça “mostre as mudanças primeiro”; algumas ações, como excluir pastas ou enviar requisições, não podem ser desfeitas.',
          'Acesso de agentes: o [servidor MCP](https://masscode.io/documentation/mcp/) fica desligado até você ativá-lo. Sem permissão de edição, um agente ainda pode ler, criar itens e enviar requisições HTTP salvas.',
          'Segredos: os [arquivos do cofre são texto puro](https://masscode.io/documentation/storage.html). Não coloque senhas nem chaves nas notas; use variáveis secretas nos ambientes HTTP.',
          'Atualização: a versão 6 não abre uma biblioteca SQLite antiga. O [guia de armazenamento](https://masscode.io/documentation/storage.html) pede backup e conversão com a versão 5.12.0 para uma pasta vazia.',
          'Local é uma escolha: provedores na nuvem recebem o que a tarefa usa, e o Ollama também pode servir modelos na nuvem. Confira o modelo escolhido.',
        ],
        note: 'Lido em 25 de dezembro de 2026. O app muda com frequência; consulte os guias atuais.',
      },
      overview: {
        id: 'what-is',
        title: 'O que é o massCode?',
        content: [
          '**O massCode é um espaço de trabalho de desktop que começou como gerenciador de trechos.** Trechos e notas são arquivos Markdown em uma pasta chamada Markdown Vault, e as requisições HTTP salvas ficam no mesmo cofre.',
          'Segundo o autor, a paleta de comandos também pesquisa por significado com um modelo integrado que roda localmente. Um app complementar para iPhone e iPad abre o mesmo cofre.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores estão na página de download do autor ou nas versões do GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': 'Chip Apple ou Intel: [download](https://masscode.io/download/)',
          },
          {
            'Opção': 'Windows',
            'Como obter': 'Instalador ou versão portátil: [download](https://masscode.io/download/)',
          },
          {
            'Opção': 'Linux',
            'Como obter': 'AppImage nas [versões](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            'Opção': 'iPhone, iPad',
            'Como obter': '[App complementar](https://masscode.io/documentation/ios.html); fora da App Store da UE',
          },
          {
            'Opção': 'Site',
            'Como obter': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'O app de desktop não exige conta. No iOS, ler e pesquisar é grátis e o Pro é uma compra única.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A página de download informa os sistemas, sem mínimo de memória ou disco.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': '11.0+ (chip Apple), 10.13+ (Intel)',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Windows 10 ou 11',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'AppImage; o Ubuntu é citado',
          },
          {
            Item: 'Modelo local',
            'O que dizem as fontes': 'Ollama ou LM Studio, hardware à parte',
          },
          {
            Item: 'Tipo de modelo',
            'O que dizem as fontes': 'Modelo de chat com ferramentas',
          },
        ],
        note: 'O hardware para um modelo local depende do modelo escolhido.',
      },
      features: {
        id: 'key-features',
        title: 'O que as fontes confirmam',
        content: [
          '**Cada item vem da documentação do autor e não foi testado.**',
        ],
        items: [
          '**Código:** trechos em várias partes, pastas, etiquetas e um seletor disponível em qualquer app.',
          '**Notas e tarefas:** notas Markdown ligadas, diagramas Mermaid e visões de tarefas.',
          '**Cliente HTTP:** requisições REST, GraphQL e WebSocket, com importação de OpenAPI, Postman e Bruno.',
          '**Assistente:** busca e edita registros, executa coleções após confirmação e pode desfazer mudanças.',
          '**Servidor MCP:** escuta apenas em `127.0.0.1` e exige um token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Sua biblioteca é uma pasta no seu computador; segundo a documentação, a sincronização passa pelo serviço ou repositório Git que você escolher.** O assistente envia mensagens, anexos e registros lidos ao provedor configurado.',
          'Segundo o guia, credenciais reconhecidas são mascaradas nos dados HTTP, mas outros textos sensíveis podem ser enviados. A [política de privacidade publicada](https://masscode.io/privacy/) cobre o app para iOS; não foi encontrada uma para o de desktop.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estes pontos se apoiam na documentação; o tráfego de rede não foi inspecionado.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Quem deve evitar e pontos em aberto',
        items: [
          '**Não é para** equipes que precisam de contas compartilhadas ou edição simultânea em um servidor central.',
          '**iPhone na UE:** o app complementar ainda não está na App Store da UE.',
          '**Rede:** a área de cálculos busca taxas de câmbio.',
          '**Não verificado:** precisão do assistente, conflitos de sincronização e importações.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[QOwnNotes](/pt/power-local-llm/qownnotes-review)',
            Plataformas: 'Mac, Win, Linux',
            'Preço / licença': 'Free / GPL-2.0',
            'Principal diferença': 'Notas em texto puro com sincronia Nextcloud',
          },
          {
            Aplicativo: '[SiYuan](/pt/power-local-llm/siyuan-review)',
            Plataformas: 'Desktop, mobile',
            'Preço / licença': 'Freemium / AGPL-3.0',
            'Principal diferença': 'Espaço de conhecimento em blocos',
          },
          {
            Aplicativo: '[Tolaria](/pt/power-local-llm/tolaria-review)',
            Plataformas: 'Mac, Win, Linux',
            'Preço / licença': 'Free / AGPL-3.0',
            'Principal diferença': 'Notas Markdown com Git e agentes',
          },
          {
            Aplicativo: '[SilverBullet](/pt/power-local-llm/silverbullet-review)',
            Plataformas: 'Desktop, server',
            'Preço / licença': 'Freemium / MIT server',
            'Principal diferença': 'Base de conhecimento Markdown programável',
          },
        ],
        note: 'São ferramentas de notas com outro foco; nenhuma foi testada contra o massCode.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O massCode é gratuito?',
            a: 'O app de desktop é gratuito sob AGPL-3.0. Provedores na nuvem podem cobrar pela API, e o app para iOS tem um desbloqueio Pro único.',
          },
          {
            q: 'O massCode funciona offline?',
            a: 'Arquivos e a maioria das ferramentas são locais. Modelos na nuvem, sincronização e câmbio precisam de conexão.',
          },
          {
            q: 'Onde ficam meus trechos?',
            a: 'Em arquivos Markdown numa pasta de cofre cujo local você pode mudar nas configurações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O massCode serve a desenvolvedores que querem trechos, notas e requisições como arquivos locais que um agente de código consiga ler. Antes de usar o assistente ou o MCP, decida o que pode ser editado ou enviado, faça backup do cofre e peça prévia nas mudanças importantes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — recursos, plataformas e licença.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — versão e data.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — provedores, alterações, desfazer e dados enviados.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — arquivos do cofre e migração.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — endereço, token e permissões do servidor.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — app complementar e compras.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — tratamento de dados do app para iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[QOwnNotes](/pt/power-local-llm/qownnotes-review) — notas em texto puro no desktop.',
          '[SiYuan](/pt/power-local-llm/siyuan-review) — um espaço de conhecimento auto-hospedado.',
          '[Tolaria](/pt/power-local-llm/tolaria-review) — notas Markdown com Git.',
          '[SilverBullet](/pt/power-local-llm/silverbullet-review) — uma base de conhecimento programável.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'massCodeのAI編集はプレビューを頼んでから',
    seoTitle: 'massCodeのAI編集はプレビューを頼んでから',
    intro: 'massCodeはAnton Reshetov氏が開発する、AGPL-3.0の無料開発者向けワークスペースです。コードスニペット、Markdownノート、HTTPリクエストを扱い、[公式サイト](https://masscode.io)と[GitHub](https://github.com/massCodeIO/massCode)があります。本記事は2026年12月25日に確認した開発者の資料とリリースに基づきます。PromptQuorumはmassCodeをインストールも検証もしていません。',
    metaDescription: 'massCodeはスニペット、ノート、HTTPリクエストをまとめる無料のオープンソースアプリです。ガイドではAIの編集は直接反映されます。使う前の設定を解説。',
    twitterDescription: 'massCodeはスニペットとノートをMarkdownファイルで保存し、OllamaやLM Studioも使えます。編集前にプレビューを頼みましょう。',
    audience: 'スニペット、ノート、APIリクエストをローカルファイルで管理し、アシスタントやエージェントが何を変更できるか知りたい開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'massCode レビュー',
    targetKeywords: [
      'massCode レビュー',
      'masscode アプリ',
      'masscode スニペット管理',
      'masscode ollama',
      'masscode mcp',
      'ローカル スニペット管理ツール',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCodeはコードスニペット、ノート、APIリクエストを1つのデスクトップアプリにまとめ、ディスク上のファイルとして保存します。** **ガイドによると、内蔵アシスタントは通常の編集依頼をそのまま反映するため、重要な場面では先に変更内容の表示を頼んでください。**',
    quickAnswerTop: {
      ja: {
        question: 'massCodeでローカルモデルは使えますか？',
        answer: '[アシスタントのガイド](https://masscode.io/documentation/ai.html)によると使えます。起動中のOllamaまたはLM Studioのサーバーに接続します。モデルはツール呼び出し対応が必要で、導入と管理はmassCodeの外で行います。',
        bullets: [
          '2026年12月23日公開のバージョン6.5.1。',
          'macOS、Windows、Linux向けデスクトップアプリ。',
          'AGPL-3.0で無料。iOS版には有料の機能解除があります。',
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
        label: 'massCodeをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'massCodeとは？',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: '情報源で確認できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向かない人と未確認の点',
        anchor: 'limits',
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
            text: 'massCodeは、スニペット、ノート、APIリクエストを普通のファイルとして保存する開発者向けデスクトップワークスペースです。',
          },
          {
            type: 'plain-terms',
            text: '再利用するコードとメモをパソコン内のフォルダに置き、モデルやコーディングエージェントに検索させることができます。',
          },
        ],
        items: [
          '開発者の説明：ローカル優先の開発者向けワークスペース。',
          'コード、ノートとタスク、HTTPリクエスト、計算、描画、小さな開発ツールの領域があります。',
          '最新版：[6.5.1](https://github.com/massCodeIO/massCode/releases)。',
          '自分のクラウドキーかローカルモデルを使う任意のアシスタントと、内蔵MCPサーバー。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開資料に基づく内容です。PromptQuorumはmassCodeを実行しておらず、アシスタントの品質や安定性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'massCodeをインストールする前に',
        content: '**実データを扱う前に、編集の反映、エージェントの権限、古いライブラリを確認してください。**',
        items: [
          '編集：[ガイド](https://masscode.io/documentation/ai.html)によると通常の依頼は直接反映されます。「先に変更点を見せて」と頼めば確認できます。フォルダ削除やリクエスト送信など、元に戻せない操作があります。',
          'エージェントの権限：[MCPサーバー](https://masscode.io/documentation/mcp/)は有効にするまで停止しています。編集許可がなくても、読み取り、項目の作成、保存済みHTTPリクエストの送信はできます。',
          '秘密情報：[Vaultのファイルは平文](https://masscode.io/documentation/storage.html)です。パスワードやキーはノートに書かず、HTTP環境ではシークレット変数を使います。',
          '移行：バージョン6は古いSQLiteライブラリを開けません。[保存ガイド](https://masscode.io/documentation/storage.html)では、バックアップ後に5.12.0で空のフォルダへ変換するよう案内しています。',
          'ローカルかどうかは設定次第です。クラウド事業者には作業で使う内容が届き、Ollamaもクラウドモデルを提供できるため、選んだモデルを確認してください。',
        ],
        note: '2026年12月25日に確認しました。更新が頻繁なため、最新のガイドを確認してください。',
      },
      overview: {
        id: 'what-is',
        title: 'massCodeとは？',
        content: [
          '**massCodeはスニペット管理ツールから発展したデスクトップワークスペースです。** スニペットとノートはMarkdown VaultというフォルダのMarkdownファイルで、保存したHTTPリクエストも同じVaultに入ります。',
          '開発者によると、コマンドパレットはローカルで動く内蔵モデルを使った意味検索もできます。iPhoneとiPad向けのコンパニオンアプリで同じVaultを開けます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーは開発者のダウンロードページかGitHubのリリースから入手します。**',
        ],
        columns: [
          '項目',
          '入手先・手順',
        ],
        rows: [
          {
            '項目': 'macOS',
            '入手先・手順': 'AppleシリコンまたはIntel版：[ダウンロード](https://masscode.io/download/)',
          },
          {
            '項目': 'Windows',
            '入手先・手順': 'インストーラーかポータブル版：[ダウンロード](https://masscode.io/download/)',
          },
          {
            '項目': 'Linux',
            '入手先・手順': '[リリース](https://github.com/massCodeIO/massCode/releases)のAppImage',
          },
          {
            '項目': 'iPhone・iPad',
            '入手先・手順': '[コンパニオンアプリ](https://masscode.io/documentation/ios.html)。EUのApp Storeは未対応',
          },
          {
            '項目': '公式サイト',
            '入手先・手順': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'デスクトップ版はアカウント不要です。iOS版は閲覧と検索が無料で、Proは買い切りです。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**ダウンロードページには対応OSの記載がありますが、メモリやディスクの最低条件はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'macOS',
            '情報源の記載': '11.0以降（Apple）、10.13以降（Intel）',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'Windows 10または11',
          },
          {
            '項目': 'Linux',
            '情報源の記載': 'AppImage。Ubuntuの記載あり',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': 'OllamaかLM Studio、別途ハードウェア',
          },
          {
            '項目': 'モデルの種類',
            '情報源の記載': 'ツール呼び出し対応のチャットモデル',
          },
        ],
        note: 'ローカルモデルに必要なハードウェアは選ぶモデルで変わります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できること',
        content: [
          '**以下はすべて開発者の資料に基づくもので、検証していません。**',
        ],
        items: [
          '**コード：** 複数パートのスニペット、フォルダ、タグ、どこからでも呼べるピッカー。',
          '**ノートとタスク：** リンクできるMarkdownノート、Mermaid図、タスク表示。',
          '**HTTPクライアント：** REST、GraphQL、WebSocketと、OpenAPI・Postman・Brunoの取り込み。',
          '**アシスタント：** 項目の検索と編集、確認後のコレクション実行、作業の取り消し。',
          '**MCPサーバー：** `127.0.0.1`のみで待ち受け、Bearerトークンが必要。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ライブラリはパソコン内のフォルダで、資料によると、同期は自分で選んだサービスやGitを通じて行われます。** アシスタントはメッセージ、添付、読み取った項目を設定した事業者に送ります。',
          'ガイドによると、HTTPデータで認識された認証情報は伏せられますが、他の機密テキストは共有される可能性があります。[公開されているプライバシーポリシー](https://masscode.io/privacy/)はiOSアプリ向けで、デスクトップ版のものは見つかりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発者の資料に基づきます。通信内容は調べていません。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '向かない人と未確認の点',
        items: [
          '**向かない用途：** 共有アカウントや中央サーバーでの同時編集が必要なチーム。',
          '**EUのiPhone利用者：** コンパニオンアプリはまだEUのApp Storeにありません。',
          '**通信：** 計算機能は為替レートを取得します。',
          '**未確認：** アシスタントの正確さ、同期の競合、取り込み結果。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[QOwnNotes](/ja/power-local-llm/qownnotes-review)',
            '対応環境': 'Mac, Win, Linux',
            '価格・ライセンス': 'Free / GPL-2.0',
            '主な違い': 'Nextcloud同期のプレーンテキストノート',
          },
          {
            'アプリ': '[SiYuan](/ja/power-local-llm/siyuan-review)',
            '対応環境': 'Desktop, mobile',
            '価格・ライセンス': 'Freemium / AGPL-3.0',
            '主な違い': 'ブロック単位のナレッジ管理',
          },
          {
            'アプリ': '[Tolaria](/ja/power-local-llm/tolaria-review)',
            '対応環境': 'Mac, Win, Linux',
            '価格・ライセンス': 'Free / AGPL-3.0',
            '主な違い': 'Git管理のMarkdownノートとエージェント連携',
          },
          {
            'アプリ': '[SilverBullet](/ja/power-local-llm/silverbullet-review)',
            '対応環境': 'Desktop, server',
            '価格・ライセンス': 'Freemium / MIT server',
            '主な違い': 'スクリプトで拡張できるMarkdownナレッジ',
          },
        ],
        note: 'いずれも重点の異なるノートツールで、massCodeとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'massCodeは無料ですか？',
            a: 'デスクトップ版はAGPL-3.0で無料です。クラウドモデルはAPI料金がかかる場合があり、iOS版には買い切りのProがあります。',
          },
          {
            q: 'massCodeはオフラインで使えますか？',
            a: 'ファイルと大半のツールはローカルです。クラウドモデル、同期、為替レートには接続が必要です。',
          },
          {
            q: 'スニペットはどこに保存されますか？',
            a: 'VaultフォルダのMarkdownファイルです。場所は設定で変更できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'massCodeは、スニペット、ノート、APIリクエストをコーディングエージェントも読めるローカルファイルで持ちたい開発者に向きます。アシスタントやMCPを使う前に、変更や送信を許す範囲を決め、Vaultをバックアップし、重要な変更はプレビューを頼んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — 機能、対応環境、ライセンス。',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — バージョンと日付。',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — 接続先、編集、取り消し、送信されるデータ。',
          '[Storage guide](https://masscode.io/documentation/storage.html) — Vaultのファイルと移行。',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — サーバーのアドレス、トークン、権限。',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — コンパニオンアプリと購入。',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — iOSアプリのデータの扱い。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[QOwnNotes](/ja/power-local-llm/qownnotes-review) — デスクトップのプレーンテキストノート。',
          '[SiYuan](/ja/power-local-llm/siyuan-review) — 自分で運用できるナレッジ環境。',
          '[Tolaria](/ja/power-local-llm/tolaria-review) — Gitで管理するMarkdownノート。',
          '[SilverBullet](/ja/power-local-llm/silverbullet-review) — スクリプトで拡張できるナレッジベース。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ.',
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
    title: 'massCode AI 助手：改动前先要求预览差异再应用',
    seoTitle: 'massCode AI 助手：改动前先要求预览差异再应用',
    intro: 'massCode 是 Anton Reshetov 开发的免费开发者工作区，采用 AGPL-3.0 许可证，用来管理代码片段、Markdown 笔记和 HTTP 请求，提供[官网](https://masscode.io)和 [GitHub 代码](https://github.com/massCodeIO/massCode)。本文依据作者的文档与发布记录撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过 massCode。',
    metaDescription: 'massCode 是免费开源的开发者工作区，集中管理代码片段、笔记和 HTTP 请求。文档称内置 AI 助手会直接应用普通修改。本文说明开始使用前应检查的设置与数据流向。',
    twitterDescription: 'massCode 以 Markdown 文件保存代码片段和笔记，可连接 Ollama 或 LM Studio。让助手修改前先要求预览。',
    audience: '希望用本地文件管理代码片段、笔记和 API 请求，并想了解助手与代理能改动什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'massCode 评测',
    targetKeywords: [
      'massCode 评测',
      'masscode 应用',
      'masscode 代码片段管理',
      'masscode ollama',
      'masscode mcp',
      '本地代码片段管理工具',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode 把代码片段、笔记和 API 请求放在一个桌面应用里，并以文件形式保存在你的硬盘上。** **文档称内置助手会直接应用普通的修改请求，重要内容请先要求查看改动。**',
    quickAnswerTop: {
      zh: {
        question: 'massCode 能使用本地模型吗？',
        answer: '可以。按照[助手文档](https://masscode.io/documentation/ai.html)，可连接正在运行的 Ollama 或 LM Studio 服务器。模型需支持工具调用，安装和管理在 massCode 之外完成。',
        bullets: [
          '6.5.1 版于 2026年12月23日发布。',
          '支持 macOS、Windows 和 Linux 的桌面应用。',
          'AGPL-3.0 且免费；iOS 配套应用有付费解锁项。',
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
        label: '安装 massCode 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'massCode 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '资料可以确认的内容',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '不适合谁，以及未解问题',
        anchor: 'limits',
      },
      {
        label: '同类与替代方案',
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
            text: 'massCode 是面向开发者的桌面工作区，把代码片段、笔记和 API 请求保存为普通文件。',
          },
          {
            type: 'plain-terms',
            text: '你把常用代码和笔记放在电脑的文件夹里，还可以让模型或编程代理在其中检索。',
          },
        ],
        items: [
          '作者的描述：本地优先的开发者工作区。',
          '分为代码、笔记与任务、HTTP 请求、计算、绘图和小型开发工具。',
          '最新版本：[6.5.1](https://github.com/massCodeIO/massCode/releases)。',
          '可选助手支持自备云端密钥或本地模型，并内置 MCP 服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于公开资料。PromptQuorum 未运行过 massCode，不评价助手质量和稳定性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 massCode 之前',
        content: '**处理真实数据前，先弄清改动方式、代理权限和旧数据库的处理。**',
        items: [
          '改动：[文档](https://masscode.io/documentation/ai.html)称普通修改请求会直接应用。说“先给我看改动”即可审查；删除文件夹、发送请求等操作无法撤销。',
          '代理权限：[MCP 服务器](https://masscode.io/documentation/mcp/)默认关闭。即使不授予修改权限，代理仍可读取、新建条目并发送已保存的 HTTP 请求。',
          '敏感信息：[Vault 文件是纯文本](https://masscode.io/documentation/storage.html)。不要把密码或密钥写进笔记，HTTP 环境中请使用机密变量。',
          '升级：第 6 版无法打开旧的 SQLite 库。[存储文档](https://masscode.io/documentation/storage.html)要求先备份，再用 5.12.0 版转换到空文件夹。',
          '是否本地取决于设置：云端服务商会收到任务用到的内容，Ollama 也可能提供云端模型，请确认所选模型。',
        ],
        note: '查阅日期为 2026年12月25日。应用更新频繁，请查看最新文档。',
      },
      overview: {
        id: 'what-is',
        title: 'massCode 是什么？',
        content: [
          '**massCode 最初是代码片段管理器，现在是桌面工作区。** 片段和笔记是 Markdown Vault 文件夹中的 Markdown 文件，保存的 HTTP 请求也在同一个 Vault 中。',
          '作者称命令面板还能用本地运行的内置模型按语义搜索。iPhone 和 iPad 配套应用可以打开同一个 Vault。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装包来自作者的下载页面或 GitHub 发布页。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'macOS',
            '获取方法': 'Apple 芯片或 Intel 版：[下载](https://masscode.io/download/)',
          },
          {
            '项目': 'Windows',
            '获取方法': '安装版或便携版：[下载](https://masscode.io/download/)',
          },
          {
            '项目': 'Linux',
            '获取方法': '[发布页](https://github.com/massCodeIO/massCode/releases)的 AppImage',
          },
          {
            '项目': 'iPhone、iPad',
            '获取方法': '[配套应用](https://masscode.io/documentation/ios.html)；欧盟区 App Store 尚未上架',
          },
          {
            '项目': '官网',
            '获取方法': '[masscode.io](https://masscode.io)',
          },
        ],
        note: '桌面版无需账号。iOS 版阅读和搜索免费，Pro 为一次性购买。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**下载页面列出了操作系统，但没有给出内存或磁盘下限。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': 'macOS',
            '资料说明': '11.0+（Apple 芯片）、10.13+（Intel）',
          },
          {
            '项目': 'Windows',
            '资料说明': 'Windows 10 或 11',
          },
          {
            '项目': 'Linux',
            '资料说明': 'AppImage；页面提到 Ubuntu',
          },
          {
            '项目': '本地模型',
            '资料说明': 'Ollama 或 LM Studio，硬件另算',
          },
          {
            '项目': '模型类型',
            '资料说明': '支持工具调用的聊天模型',
          },
        ],
        note: '运行本地模型需要的硬件取决于所选模型。',
      },
      features: {
        id: 'key-features',
        title: '资料可以确认的内容',
        content: [
          '**以下各项来自作者文档，未经测试。**',
        ],
        items: [
          '**代码：** 多段片段、文件夹、标签和全局片段选择器。',
          '**笔记与任务：** 可互链的 Markdown 笔记、Mermaid 图和任务视图。',
          '**HTTP 客户端：** REST、GraphQL、WebSocket，可导入 OpenAPI、Postman 和 Bruno。',
          '**助手：** 搜索和编辑条目，经确认后运行请求集合，可撤销任务改动。',
          '**MCP 服务器：** 仅监听 `127.0.0.1`，需要 Bearer 令牌。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**资料库就是你电脑上的文件夹，据文档，同步通过你自己选择的服务或 Git 进行。** 助手会把消息、附件和读取到的条目发送给配置的服务商。',
          '文档称 HTTP 数据中识别出的凭据会被遮盖，但其他敏感文字仍可能发送。[公开的隐私政策](https://masscode.io/privacy/)针对 iOS 应用，未找到桌面版的政策。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上依据作者文档，未检查网络流量。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '不适合谁，以及未解问题',
        items: [
          '**不适合**需要共享账号或在中央服务器上同时编辑的团队。',
          '**欧盟 iPhone 用户：** 配套应用尚未在欧盟区 App Store 上架。',
          '**联网：** 计算功能会获取汇率。',
          '**未核实：** 助手准确性、同步冲突和导入结果。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[QOwnNotes](/zh/power-local-llm/qownnotes-review)',
            '平台': 'Mac, Win, Linux',
            '价格 / 许可证': 'Free / GPL-2.0',
            '主要区别': '纯文本笔记，支持 Nextcloud 同步',
          },
          {
            '应用': '[SiYuan](/zh/power-local-llm/siyuan-review)',
            '平台': 'Desktop, mobile',
            '价格 / 许可证': 'Freemium / AGPL-3.0',
            '主要区别': '基于内容块的知识工作区',
          },
          {
            '应用': '[Tolaria](/zh/power-local-llm/tolaria-review)',
            '平台': 'Mac, Win, Linux',
            '价格 / 许可证': 'Free / AGPL-3.0',
            '主要区别': 'Git 管理的 Markdown 笔记，可接代理',
          },
          {
            '应用': '[SilverBullet](/zh/power-local-llm/silverbullet-review)',
            '平台': 'Desktop, server',
            '价格 / 许可证': 'Freemium / MIT server',
            '主要区别': '可编写脚本的 Markdown 知识库',
          },
        ],
        note: '它们是侧重点不同的笔记工具，均未与 massCode 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'massCode 免费吗？',
            a: '桌面版按 AGPL-3.0 免费提供。云端模型服务可能收取 API 费用，iOS 应用有一次性 Pro 解锁。',
          },
          {
            q: 'massCode 能离线使用吗？',
            a: '文件和多数工具在本地。云端模型、同步服务和汇率需要联网。',
          },
          {
            q: '片段保存在哪里？',
            a: '保存在 Vault 文件夹的 Markdown 文件中，位置可在设置里更改。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'massCode 适合想把代码片段、笔记和 API 请求保存为本地文件并让编程代理读取的开发者。使用助手或 MCP 前，先确定允许修改和发送什么，备份 Vault，重要改动要求预览。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — 功能、平台和许可证。',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — 版本与日期。',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — 服务商、改动、撤销和发送的数据。',
          '[Storage guide](https://masscode.io/documentation/storage.html) — Vault 文件与迁移。',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — 服务器地址、令牌和权限。',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — 配套应用与购买。',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — iOS 应用的数据处理。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[QOwnNotes](/zh/power-local-llm/qownnotes-review) — 桌面端纯文本笔记。',
          '[SiYuan](/zh/power-local-llm/siyuan-review) — 可自部署的知识工作区。',
          '[Tolaria](/zh/power-local-llm/tolaria-review) — 用 Git 管理的 Markdown 笔记。',
          '[SilverBullet](/zh/power-local-llm/silverbullet-review) — 可编写脚本的知识库。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录.',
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
    title: 'مساعد massCode: اطلب معاينة التعديلات قبل تطبيقها',
    seoTitle: 'مساعد massCode: اطلب معاينة التعديلات قبل تطبيقها',
    intro: 'massCode مساحة عمل مجانية للمطورين من Anton Reshetov برخصة AGPL-3.0 لمقاطع الشيفرة وملاحظات Markdown وطلبات HTTP، ولها [موقع رسمي](https://masscode.io) وشيفرة على [GitHub](https://github.com/massCodeIO/massCode). تستند هذه المراجعة إلى وثائق المطور وإصداراته المقروءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج massCode ولم تختبره.',
    metaDescription: 'massCode مساحة عمل مجانية مفتوحة المصدر للمقاطع والملاحظات وطلبات HTTP. يقول الدليل إن مساعدها يعدّل مباشرة. إليك ما يجب ضبطه.',
    twitterDescription: 'يحفظ massCode المقاطع والملاحظات كملفات Markdown ويتصل بـ Ollama أو LM Studio. اطلب معاينة قبل أي تعديل.',
    audience: 'مطورون يريدون حفظ المقاطع والملاحظات وطلبات API في ملفات محلية ومعرفة ما يمكن للمساعد والوكيل تغييره.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة massCode',
    targetKeywords: [
      'مراجعة massCode',
      'تطبيق masscode',
      'masscode لإدارة المقاطع',
      'masscode ollama',
      'masscode mcp',
      'مدير مقاطع شيفرة محلي',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**يجمع massCode مقاطع الشيفرة والملاحظات وطلبات API في تطبيق مكتبي ويحفظها كملفات على قرصك.** **وفق الدليل، يطبّق المساعد المدمج طلبات التعديل العادية مباشرة، فاطلب رؤية التغييرات أولًا عندما يكون ذلك مهمًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع massCode استخدام نموذج محلي؟',
        answer: 'نعم، وفق [دليل المساعد](https://masscode.io/documentation/ai.html): يمكنك توصيل خادم Ollama أو LM Studio قيد التشغيل. يجب أن يدعم النموذج استدعاء الأدوات، ويتم تثبيته خارج massCode.',
        bullets: [
          'الإصدار 6.5.1 المنشور في 23 ديسمبر 2026.',
          'تطبيق مكتبي لأنظمة macOS وWindows وLinux.',
          'رخصة AGPL-3.0 ومجاني؛ ولتطبيق iOS ميزة مدفوعة.',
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
        label: 'قبل تثبيت massCode',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو massCode؟',
        anchor: 'what-is',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ما تؤكده المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن لا يناسب، ونقاط مفتوحة',
        anchor: 'limits',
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
            text: 'massCode مساحة عمل مكتبية للمطورين تحفظ المقاطع والملاحظات وطلبات API كملفات عادية.',
          },
          {
            type: 'plain-terms',
            text: 'تحفظ الشيفرة التي تعيد استخدامها وملاحظاتك في مجلدات على حاسوبك، ويمكن لنموذج أو وكيل برمجي البحث فيها.',
          },
        ],
        items: [
          'وصف المطور: مساحة عمل للمطورين تعتمد على التخزين المحلي أولًا.',
          'أقسام للشيفرة والملاحظات والمهام وطلبات HTTP والحساب والرسم وأدوات صغيرة.',
          'أحدث إصدار: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          'مساعد اختياري بمفتاحك السحابي أو بنموذج محلي، مع خادم MCP مدمج.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يعتمد على وثائق منشورة. لم تشغّل PromptQuorum برنامج massCode ولا تقيّم جودة المساعد أو الاستقرار.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت massCode',
        content: '**تحقق من طريقة التعديل وصلاحيات الوكيل والمكتبات القديمة قبل استخدام بيانات حقيقية.**',
        items: [
          'التعديلات: يقول [الدليل](https://masscode.io/documentation/ai.html) إن الطلبات العادية تُطبَّق مباشرة. اطلب عرض التغييرات أولًا؛ وبعض الإجراءات مثل حذف المجلدات أو إرسال الطلبات لا يمكن التراجع عنها.',
          'صلاحيات الوكيل: [خادم MCP](https://masscode.io/documentation/mcp/) متوقف حتى تفعّله. ومن دون إذن التعديل يستطيع الوكيل القراءة وإنشاء عناصر وإرسال طلبات HTTP المحفوظة.',
          'الأسرار: [ملفات الخزنة نص عادي](https://masscode.io/documentation/storage.html). لا تكتب كلمات المرور أو المفاتيح في الملاحظات، واستخدم المتغيرات السرية في بيئات HTTP.',
          'الترقية: لا يفتح الإصدار 6 مكتبة SQLite قديمة. يطلب [دليل التخزين](https://masscode.io/documentation/storage.html) أخذ نسخة احتياطية ثم التحويل بالإصدار 5.12.0 إلى مجلد فارغ.',
          'المحلية خيار تضبطه: يتلقى المزود السحابي ما تستخدمه المهمة، وقد يقدّم Ollama أيضًا نماذج سحابية، فتحقق من النموذج المختار.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026. يتغير التطبيق كثيرًا، فراجع الأدلة الحالية.',
      },
      overview: {
        id: 'what-is',
        title: 'ما هو massCode؟',
        content: [
          '**massCode مساحة عمل مكتبية بدأت كمدير لمقاطع الشيفرة.** المقاطع والملاحظات ملفات Markdown في مجلد يسمى Markdown Vault، وتُحفظ طلبات HTTP في الخزنة نفسها.',
          'وفق المطور، تستطيع لوحة الأوامر البحث بالمعنى أيضًا بنموذج مدمج يعمل محليًا. ويفتح تطبيق مرافق لـ iPhone وiPad الخزنة نفسها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**تُنزَّل ملفات التثبيت من صفحة التنزيل الخاصة بالمطور أو من إصدارات GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول': 'لمعالج Apple أو Intel: [التنزيل](https://masscode.io/download/)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': 'مثبّت أو نسخة محمولة: [التنزيل](https://masscode.io/download/)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': 'ملف AppImage من [الإصدارات](https://github.com/massCodeIO/massCode/releases)',
          },
          {
            'الخيار': 'iPhone وiPad',
            'طريقة الحصول': '[تطبيق مرافق](https://masscode.io/documentation/ios.html)؛ غير متاح في متجر الاتحاد الأوروبي',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[masscode.io](https://masscode.io)',
          },
        ],
        note: 'لا يحتاج التطبيق المكتبي إلى حساب. في iOS القراءة والبحث مجانيان، وPro شراء لمرة واحدة.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تذكر صفحة التنزيل أنظمة التشغيل دون حد أدنى للذاكرة أو القرص.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'macOS',
            'ما تقوله المصادر': '11.0+ (معالج Apple) و10.13+ (Intel)',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 أو 11',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'AppImage؛ ويُذكر Ubuntu',
          },
          {
            'البند': 'النموذج المحلي',
            'ما تقوله المصادر': 'Ollama أو LM Studio مع عتاد إضافي',
          },
          {
            'البند': 'نوع النموذج',
            'ما تقوله المصادر': 'نموذج محادثة يدعم استدعاء الأدوات',
          },
        ],
        note: 'يعتمد العتاد اللازم للنموذج المحلي على النموذج الذي تختاره.',
      },
      features: {
        id: 'key-features',
        title: 'ما تؤكده المصادر',
        content: [
          '**كل بند مأخوذ من وثائق المطور ولم يُختبر.**',
        ],
        items: [
          '**الشيفرة:** مقاطع متعددة الأجزاء ومجلدات ووسوم ومنتقٍ متاح من أي تطبيق.',
          '**الملاحظات والمهام:** ملاحظات Markdown مترابطة ومخططات Mermaid وعروض للمهام.',
          '**عميل HTTP:** طلبات REST وGraphQL وWebSocket مع الاستيراد من OpenAPI وPostman وBruno.',
          '**المساعد:** يبحث ويعدّل ويشغّل المجموعات بعد التأكيد ويمكنه التراجع.',
          '**خادم MCP:** يستمع على `127.0.0.1` فقط ويتطلب رمز Bearer.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مكتبتك مجلد على حاسوبك، ووفق الوثائق تتم المزامنة عبر الخدمة أو مستودع Git الذي تختاره.** يرسل المساعد رسائلك ومرفقاتك والسجلات التي يقرؤها إلى المزود المضبوط.',
          'يقول الدليل إن بيانات الاعتماد المعروفة تُخفى في بيانات HTTP، لكن قد تُرسل نصوص حساسة أخرى. تغطي [سياسة الخصوصية المنشورة](https://masscode.io/privacy/) تطبيق iOS؛ ولم تُعثر على سياسة للتطبيق المكتبي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه النقاط إلى الوثائق، ولم يُفحص المرور على الشبكة.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'لمن لا يناسب، ونقاط مفتوحة',
        items: [
          '**لا يناسب** الفرق التي تحتاج إلى حسابات مشتركة أو تحرير متزامن على خادم مركزي.',
          '**مستخدمو iPhone في الاتحاد الأوروبي:** التطبيق المرافق غير متاح في متجره بعد.',
          '**الشبكة:** يجلب قسم الحساب أسعار الصرف.',
          '**لم يُتحقق من:** دقة المساعد وتعارضات المزامنة ونتائج الاستيراد.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[QOwnNotes](/ar/power-local-llm/qownnotes-review)',
            'المنصات': 'Mac, Win, Linux',
            'السعر / الترخيص': 'Free / GPL-2.0',
            'الفرق الرئيسي': 'ملاحظات نصية مع مزامنة Nextcloud',
          },
          {
            'التطبيق': '[SiYuan](/ar/power-local-llm/siyuan-review)',
            'المنصات': 'Desktop, mobile',
            'السعر / الترخيص': 'Freemium / AGPL-3.0',
            'الفرق الرئيسي': 'مساحة معرفة قائمة على الكتل',
          },
          {
            'التطبيق': '[Tolaria](/ar/power-local-llm/tolaria-review)',
            'المنصات': 'Mac, Win, Linux',
            'السعر / الترخيص': 'Free / AGPL-3.0',
            'الفرق الرئيسي': 'ملاحظات Markdown مع Git والوكلاء',
          },
          {
            'التطبيق': '[SilverBullet](/ar/power-local-llm/silverbullet-review)',
            'المنصات': 'Desktop, server',
            'السعر / الترخيص': 'Freemium / MIT server',
            'الفرق الرئيسي': 'قاعدة معرفة Markdown قابلة للبرمجة',
          },
        ],
        note: 'هذه أدوات ملاحظات بتركيز مختلف، ولم تُختبر أي منها مقابل massCode.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل massCode مجاني؟',
            a: 'التطبيق المكتبي مجاني برخصة AGPL-3.0. قد يفرض المزودون السحابيون رسومًا على API، ولتطبيق iOS ميزة Pro تُشترى مرة واحدة.',
          },
          {
            q: 'هل يعمل massCode دون اتصال؟',
            a: 'الملفات ومعظم الأدوات محلية. تحتاج النماذج السحابية والمزامنة وأسعار الصرف إلى اتصال.',
          },
          {
            q: 'أين تُحفظ مقاطعي؟',
            a: 'في ملفات Markdown داخل مجلد الخزنة، ويمكنك تغيير موقعه من الإعدادات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب massCode المطورين الذين يريدون المقاطع والملاحظات وطلبات API في ملفات محلية يستطيع الوكيل البرمجي قراءتها. قبل استخدام المساعد أو MCP حدّد ما يُسمح بتعديله أو إرساله، وخذ نسخة من الخزنة، واطلب المعاينة في التغييرات المهمة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — الميزات والمنصات والترخيص.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — الإصدار وتاريخه.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — المزودون والتعديلات والتراجع والبيانات المرسلة.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — ملفات الخزنة والترحيل.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — عنوان الخادم والرمز والصلاحيات.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — التطبيق المرافق والمشتريات.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — معالجة البيانات في تطبيق iOS.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[QOwnNotes](/ar/power-local-llm/qownnotes-review) — ملاحظات نصية على سطح المكتب.',
          '[SiYuan](/ar/power-local-llm/siyuan-review) — مساحة معرفة ذاتية الاستضافة.',
          '[Tolaria](/ar/power-local-llm/tolaria-review) — ملاحظات Markdown مع Git.',
          '[SilverBullet](/ar/power-local-llm/silverbullet-review) — قاعدة معرفة قابلة للبرمجة.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'massCode AI 편집: 적용 전에 미리보기를 요청하세요',
    seoTitle: 'massCode AI 편집: 적용 전에 미리보기를 요청하세요',
    intro: 'massCode는 Anton Reshetov가 만든 AGPL-3.0 무료 개발자 작업 공간으로, 코드 스니펫, Markdown 노트, HTTP 요청을 다룹니다. [공식 사이트](https://masscode.io)와 [GitHub 코드](https://github.com/massCodeIO/massCode)가 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 개발자 문서와 릴리스를 바탕으로 하며, PromptQuorum은 massCode를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'massCode는 스니펫, 노트, HTTP 요청을 한곳에 모으는 무료 오픈소스 앱입니다. 안내 문서상 AI 도우미의 편집은 바로 적용됩니다. 먼저 확인할 설정을 정리했습니다.',
    twitterDescription: 'massCode는 스니펫과 노트를 Markdown 파일로 저장하고 Ollama나 LM Studio에 연결합니다. 편집 전에 미리보기를 요청하세요.',
    audience: '스니펫, 노트, API 요청을 로컬 파일로 관리하고 도우미와 에이전트가 무엇을 바꿀 수 있는지 알고 싶은 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'massCode 리뷰',
    targetKeywords: [
      'massCode 리뷰',
      'masscode 앱',
      'masscode 스니펫 관리',
      'masscode ollama',
      'masscode mcp',
      '로컬 코드 스니펫 관리 도구',
      'masscode vault',
    ],
    current_models_mentioned: [
      'Ollama',
      'LM Studio',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**massCode는 코드 스니펫, 노트, API 요청을 하나의 데스크톱 앱에 모아 디스크의 파일로 저장합니다.** **안내 문서에 따르면 내장 도우미는 일반 편집 요청을 바로 적용하므로, 중요한 작업은 변경 내용을 먼저 보여 달라고 하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'massCode에서 로컬 모델을 쓸 수 있습니까?',
        answer: '[도우미 안내](https://masscode.io/documentation/ai.html)에 따르면 가능합니다. 실행 중인 Ollama 또는 LM Studio 서버에 연결합니다. 모델은 도구 호출을 지원해야 하며 설치와 관리는 massCode 밖에서 합니다.',
        bullets: [
          '2026년 12월 23일에 공개된 6.5.1 버전.',
          'macOS, Windows, Linux용 데스크톱 앱.',
          'AGPL-3.0 무료이며 iOS 앱에는 유료 잠금 해제가 있습니다.',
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
        label: 'massCode 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'massCode란 무엇입니까?',
        anchor: 'what-is',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '시스템 요구 사항',
        anchor: 'requirements',
      },
      {
        label: '자료에서 확인되는 내용',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '맞지 않는 사용자와 미확인 사항',
        anchor: 'limits',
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
            text: 'massCode는 스니펫, 노트, API 요청을 일반 파일로 저장하는 개발자용 데스크톱 작업 공간입니다.',
          },
          {
            type: 'plain-terms',
            text: '자주 쓰는 코드와 메모를 컴퓨터 폴더에 보관하고, 모델이나 코딩 에이전트가 그 안을 검색하게 할 수 있습니다.',
          },
        ],
        items: [
          '개발자 설명: 로컬 우선 개발자 작업 공간.',
          '코드, 노트와 할 일, HTTP 요청, 계산, 그림, 작은 개발 도구 영역이 있습니다.',
          '최신 릴리스: [6.5.1](https://github.com/massCodeIO/massCode/releases).',
          '자신의 클라우드 키나 로컬 모델을 쓰는 선택형 도우미와 내장 MCP 서버.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 문서를 바탕으로 합니다. PromptQuorum은 massCode를 실행하지 않았으며 도우미 품질과 안정성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'massCode 설치 전에',
        content: '**실제 데이터를 다루기 전에 편집 방식, 에이전트 권한, 이전 라이브러리를 확인하세요.**',
        items: [
          '편집: [안내 문서](https://masscode.io/documentation/ai.html)에 따르면 일반 요청은 바로 적용됩니다. 변경 내용을 먼저 보여 달라고 하세요. 폴더 삭제나 요청 전송처럼 되돌릴 수 없는 작업이 있습니다.',
          '에이전트 권한: [MCP 서버](https://masscode.io/documentation/mcp/)는 켜기 전까지 꺼져 있습니다. 편집 권한이 없어도 읽기, 항목 생성, 저장된 HTTP 요청 전송은 가능합니다.',
          '비밀 정보: [Vault 파일은 일반 텍스트](https://masscode.io/documentation/storage.html)입니다. 비밀번호와 키는 노트에 적지 말고 HTTP 환경의 비밀 변수를 사용하세요.',
          '업그레이드: 6 버전은 이전 SQLite 라이브러리를 열지 못합니다. [저장 안내](https://masscode.io/documentation/storage.html)는 백업 후 5.12.0으로 빈 폴더에 변환하라고 합니다.',
          '로컬 여부는 설정에 달려 있습니다. 클라우드 제공업체는 작업에 쓰인 내용을 받으며 Ollama도 클라우드 모델을 제공할 수 있으니 선택한 모델을 확인하세요.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 앱이 자주 바뀌므로 최신 안내를 확인하세요.',
      },
      overview: {
        id: 'what-is',
        title: 'massCode란 무엇입니까?',
        content: [
          '**massCode는 스니펫 관리자로 시작한 데스크톱 작업 공간입니다.** 스니펫과 노트는 Markdown Vault 폴더의 Markdown 파일이며, 저장한 HTTP 요청도 같은 Vault에 있습니다.',
          '개발자에 따르면 명령 팔레트는 로컬에서 도는 내장 모델로 의미 검색도 할 수 있습니다. iPhone·iPad 보조 앱으로 같은 Vault를 열 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**설치 파일은 개발자의 다운로드 페이지나 GitHub 릴리스에서 받습니다.**',
        ],
        columns: [
          '옵션',
          '받는 방법',
        ],
        rows: [
          {
            '옵션': 'macOS',
            '받는 방법': 'Apple 칩 또는 Intel용: [다운로드](https://masscode.io/download/)',
          },
          {
            '옵션': 'Windows',
            '받는 방법': '설치판 또는 휴대판: [다운로드](https://masscode.io/download/)',
          },
          {
            '옵션': 'Linux',
            '받는 방법': '[릴리스](https://github.com/massCodeIO/massCode/releases)의 AppImage',
          },
          {
            '옵션': 'iPhone, iPad',
            '받는 방법': '[보조 앱](https://masscode.io/documentation/ios.html), EU App Store에는 아직 없음',
          },
          {
            '옵션': '웹사이트',
            '받는 방법': '[masscode.io](https://masscode.io)',
          },
        ],
        note: '데스크톱 앱은 계정이 필요 없습니다. iOS에서는 읽기와 검색이 무료이고 Pro는 한 번만 결제합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '시스템 요구 사항',
        content: [
          '**다운로드 페이지는 운영체제만 밝히며 메모리나 디스크 최소 사양은 없습니다.**',
        ],
        columns: [
          '항목',
          '자료의 설명',
        ],
        rows: [
          {
            '항목': 'macOS',
            '자료의 설명': '11.0 이상(Apple), 10.13 이상(Intel)',
          },
          {
            '항목': 'Windows',
            '자료의 설명': 'Windows 10 또는 11',
          },
          {
            '항목': 'Linux',
            '자료의 설명': 'AppImage, Ubuntu 언급',
          },
          {
            '항목': '로컬 모델',
            '자료의 설명': 'Ollama 또는 LM Studio, 하드웨어 별도',
          },
          {
            '항목': '모델 종류',
            '자료의 설명': '도구 호출을 지원하는 채팅 모델',
          },
        ],
        note: '로컬 모델에 필요한 하드웨어는 고르는 모델에 따라 다릅니다.',
      },
      features: {
        id: 'key-features',
        title: '자료에서 확인되는 내용',
        content: [
          '**아래 항목은 모두 개발자 문서에 근거하며 시험하지 않았습니다.**',
        ],
        items: [
          '**코드:** 여러 조각의 스니펫, 폴더, 태그, 어디서나 여는 선택기.',
          '**노트와 할 일:** 서로 연결되는 Markdown 노트, Mermaid 다이어그램, 할 일 보기.',
          '**HTTP 클라이언트:** REST, GraphQL, WebSocket 요청과 OpenAPI·Postman·Bruno 가져오기.',
          '**도우미:** 항목 검색과 편집, 확인 후 모음 실행, 작업 되돌리기.',
          '**MCP 서버:** `127.0.0.1`에서만 수신하며 Bearer 토큰이 필요합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**라이브러리는 컴퓨터의 폴더이며, 문서에 따르면 동기화는 직접 고른 서비스나 Git을 통해 이뤄집니다.** 도우미는 메시지, 첨부, 읽은 항목을 설정한 제공업체에 보냅니다.',
          '안내 문서에 따르면 HTTP 데이터에서 인식된 자격 증명은 가려지지만 다른 민감한 글은 전송될 수 있습니다. [공개된 개인정보 처리방침](https://masscode.io/privacy/)은 iOS 앱용이며 데스크톱용은 찾지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 내용은 개발자 문서에 근거하며 네트워크 트래픽은 확인하지 않았습니다.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '맞지 않는 사용자와 미확인 사항',
        items: [
          '**맞지 않는 경우:** 공유 계정이나 중앙 서버의 동시 편집이 필요한 팀.',
          '**EU의 iPhone 사용자:** 보조 앱은 아직 EU App Store에 없습니다.',
          '**네트워크:** 계산 기능은 환율을 가져옵니다.',
          '**미확인:** 도우미 정확도, 동기화 충돌, 가져오기 결과.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[QOwnNotes](/ko/power-local-llm/qownnotes-review)',
            '플랫폼': 'Mac, Win, Linux',
            '가격 / 라이선스': 'Free / GPL-2.0',
            '주요 차이': 'Nextcloud 동기화 일반 텍스트 노트',
          },
          {
            '앱': '[SiYuan](/ko/power-local-llm/siyuan-review)',
            '플랫폼': 'Desktop, mobile',
            '가격 / 라이선스': 'Freemium / AGPL-3.0',
            '주요 차이': '블록 기반 지식 작업 공간',
          },
          {
            '앱': '[Tolaria](/ko/power-local-llm/tolaria-review)',
            '플랫폼': 'Mac, Win, Linux',
            '가격 / 라이선스': 'Free / AGPL-3.0',
            '주요 차이': 'Git 기반 Markdown 노트와 에이전트 연결',
          },
          {
            '앱': '[SilverBullet](/ko/power-local-llm/silverbullet-review)',
            '플랫폼': 'Desktop, server',
            '가격 / 라이선스': 'Freemium / MIT server',
            '주요 차이': '스크립트 가능한 Markdown 지식 베이스',
          },
        ],
        note: '초점이 다른 노트 도구이며 massCode와 비교 시험한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'massCode는 무료입니까?',
            a: '데스크톱 앱은 AGPL-3.0으로 무료입니다. 클라우드 모델 제공업체는 API 요금을 받을 수 있고 iOS 앱에는 일회성 Pro 잠금 해제가 있습니다.',
          },
          {
            q: 'massCode는 오프라인에서 작동합니까?',
            a: '파일과 대부분의 도구는 로컬입니다. 클라우드 모델, 동기화, 환율에는 연결이 필요합니다.',
          },
          {
            q: '스니펫은 어디에 저장됩니까?',
            a: 'Vault 폴더의 Markdown 파일로 저장되며 위치는 설정에서 바꿀 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'massCode는 스니펫, 노트, API 요청을 코딩 에이전트도 읽을 수 있는 로컬 파일로 두려는 개발자에게 맞습니다. 도우미나 MCP를 쓰기 전에 편집·전송 허용 범위를 정하고 Vault를 백업한 뒤 중요한 변경은 미리보기를 요청하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[massCode repository and README](https://github.com/massCodeIO/massCode) — 기능, 플랫폼, 라이선스.',
          '[massCode releases](https://github.com/massCodeIO/massCode/releases) — 버전과 날짜.',
          '[AI Assistant guide](https://masscode.io/documentation/ai.html) — 제공업체, 편집, 되돌리기, 전송 데이터.',
          '[Storage guide](https://masscode.io/documentation/storage.html) — Vault 파일과 이전.',
          '[MCP quickstart](https://masscode.io/documentation/mcp/) — 서버 주소, 토큰, 권한.',
          '[iOS and iPadOS guide](https://masscode.io/documentation/ios.html) — 보조 앱과 구매.',
          '[Privacy policy for the iOS app](https://masscode.io/privacy/) — iOS 앱의 데이터 처리.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[QOwnNotes](/ko/power-local-llm/qownnotes-review) — 데스크톱 일반 텍스트 노트.',
          '[SiYuan](/ko/power-local-llm/siyuan-review) — 자체 호스팅 지식 작업 공간.',
          '[Tolaria](/ko/power-local-llm/tolaria-review) — Git으로 관리하는 Markdown 노트.',
          '[SilverBullet](/ko/power-local-llm/silverbullet-review) — 스크립트 가능한 지식 베이스.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
