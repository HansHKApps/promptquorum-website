// Paperless-ngx Review: self-hosted document management with OCR and optional local AI
// Slug: paperless-ngx-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/paperless-ngx/paperless-ngx (README, docs/ai.md, docs/configuration.md, docs/setup.md,
// docs/migration-v3.md, docs/index.md, releases, security advisories). docs.paperless-ngx.com answered an automated request with 403 and was not retried;
// its content was read from the documentation source in the repository. Free software (GPL-3.0): no prices. No founder badge. HQ unset (community project).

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
    originalSource: 'https://docs.paperless-ngx.com',
    nugget: {
      angle: 'Documents are stored unencrypted',
      fact: 'The README says Paperless-ngx stores information in clear text without encryption and should never be run on an untrusted host; document encryption support was removed in version 3.',
      sourceUrl: 'https://github.com/paperless-ngx/paperless-ngx#important-note',
      readDate: '2026-12-25',
    },
    title: 'Paperless-ngx Stores Documents Unencrypted: Plan for It',
    seoTitle: 'Paperless-ngx Stores Documents Unencrypted: Plan for It',
    intro: 'Paperless-ngx is a free, self-hosted system that turns scanned paper and files into a searchable archive with OCR, and can optionally ask a [local language model](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) for suggestions and answers. Its [README](https://github.com/paperless-ngx/paperless-ngx#important-note) warns that documents are stored without encryption. This review is based on the repository and its documentation, read on 25 December 2026; PromptQuorum has not installed or tested Paperless-ngx.',
    metaDescription: 'Paperless-ngx files and searches scans on your own server, with optional Ollama AI. Its README says data is stored unencrypted. What to check first.',
    twitterDescription: 'Paperless-ngx is a free self-hosted document archive with OCR. Files are stored unencrypted, and the AI features are off until you turn them on.',
    audience: 'Households and small teams who want a paperless archive on their own server and need to know what it protects, what the AI features send and how to install it.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperless-ngx review',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx review',
      'paperless ngx ai',
      'paperless ngx ollama',
      'paperless ngx encryption',
      'paperless ngx install',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx is a GPL-3.0 document management system you run on your own server: it reads scans with OCR, files them and makes them searchable.** **According to the project, its documents are not encrypted, so the machine that holds them has to be one you trust.**',
    quickAnswerTop: {
      en: {
        question: 'Is Paperless-ngx safe for private documents?',
        answer: 'It depends on the server. The README says information is stored in clear text and that the software should never run on an untrusted host; it recommends a local server at home with backups.',
        bullets: [
          'Free and open source under GPL-3.0.',
          'AI features are optional and off by default.',
          'Installs with Docker; a script guides the first setup.',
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
        label: 'Before You Install Paperless-ngx',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Paperless-ngx?',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
            text: 'Paperless-ngx is a self-hosted web application that scans, indexes and archives your paper documents and files.',
          },
          {
            type: 'plain-terms',
            text: 'You feed it scans, PDFs or e-mail attachments; it reads the text, suggests tags and senders, and lets you find a letter years later from a browser.',
          },
        ],
        items: [
          'Maintenance: version 3.6.3 was [released](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) on 21 December 2026 and code changed on 24 December 2026, so no stale-project warning applies.',
          'OCR: the open-source Tesseract engine, running on your server.',
          'Local AI: suggestions and document chat work with Ollama or an OpenAI-compatible API.',
          'Maker: a community project, the successor of Paperless and Paperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Paperless-ngx',
        content: [
          '**Decide where the archive will live before you scan the first tax record.**',
        ],
        items: [
          'No encryption: the [README](https://github.com/paperless-ngx/paperless-ngx#important-note) states that data is stored in clear text, and version 3 [removed the older document encryption](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). Protect the disk, the backups and the login.',
          'Upgrades: moving to version 3 is only supported from 2.20.15, and a secret key is now required, according to the [migration guide](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md).',
          'Updates: GitHub lists [security advisories](https://github.com/paperless-ngx/paperless-ngx/security/advisories) with patched versions, including one from October 2026 about information crossing between users in AI classification, fixed in 3.3.2.',
          'Phone apps: the project says its mobile and desktop apps are built by the community, not by the core team.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Paperless-ngx.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'What Is Paperless-ngx?',
        content: [
          '**Paperless-ngx is a document management system that turns physical documents into a searchable online archive.** It takes PDF files, images and plain text; Office documents and e-mail need the optional Apache Tika service. Originals are kept unaltered next to PDF/A copies.',
          'It can watch a folder, import from e-mail accounts, give several users separate permissions and run workflows when a document arrives. A built-in classifier learns tags and correspondents from what you have already filed; the project says this part uses no language model.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The [setup guide](https://docs.paperless-ngx.com/setup/) recommends an installation script that asks a few questions and then starts Docker containers.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Installation script',
            'How to get it': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            Option: 'Docker Compose',
            'How to get it': 'Templates for manual setup, [step by step](https://docs.paperless-ngx.com/setup/)',
          },
          {
            Option: 'Website',
            'How to get it': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; community-supported',
          },
        ],
        note: 'Docker and Docker Compose must be installed first; the guide says macOS users also need GNU sed and wget. The guide suggests inspecting the script before running it. There is no desktop installer, so expect to use a terminal.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The core features work without any language model.**',
        ],
        items: [
          '**OCR:** searchable, selectable text from image-only scans, in more than 100 languages according to the project.',
          '**Search:** full-text search with auto-completion and ranking.',
          '**OCR templates:** draw zones on a sample document to fill fields on similar ones.',
          '**[AI features](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** suggested title, tags, sender, type and dates, similar-document retrieval and a chat that links to the source documents.',
          '**REST API** for your own tools.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With the AI features off, the project says your data stays on your server unless you choose otherwise.** The [AI documentation](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) warns that once you turn them on, document text and metadata go to whatever model backend you configure.',
          'For a fully local setup, use Ollama for the language model and `huggingface` or Ollama for embeddings; the embedding model is downloaded on first use. A hosted API sends documents off your server and may cost money. An optional [remote OCR](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) mode uses Azure AI and is off by default.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Home users with a server or Raspberry Pi** who want their paperwork searchable; the setup guide notes that some tasks are slow on weak hardware.',
          '**Small teams** that need per-document permissions and can maintain a Docker service.',
          '**Not for you** if you need encryption inside the application or want a double-click desktop app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Docspell](/power-local-llm/docspell-review)',
            'What it is': 'Self-hosted document manager with a trained classifier',
            'Choose it when': 'you prefer its approach to tagging without a language model in the loop',
          },
          {
            Tool: '[Paperwise](/power-local-llm/paperwise-review)',
            'What it is': 'Document archive with cited questions and answers',
            'Choose it when': 'asking questions with page citations matters most',
          },
          {
            Tool: '[Stirling PDF](/power-local-llm/stirling-pdf-review)',
            'What it is': 'PDF toolkit for editing, converting and OCR',
            'Choose it when': 'you need to change PDFs, not archive them',
          },
        ],
        note: 'Stirling PDF overlaps only in OCR. Check licence and price on each project\'s own pages.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Paperless-ngx need a GPU?',
            a: 'Not for the core system: the setup guide says it runs on a Raspberry Pi. A local language model for the AI features has its own hardware needs.',
          },
          {
            q: 'Which model does it use with Ollama?',
            a: 'If you name none, the configuration reference lists llama3.1 for the model and embeddinggemma for Ollama embeddings.',
          },
          {
            q: 'Can I try it without installing?',
            a: 'The README links a public demo at demo.paperless-ngx.com and asks users not to upload confidential documents there.',
          },
          {
            q: 'Can AI suggestions be applied automatically?',
            a: 'Yes, a workflow action can apply them without review; keep manual review if a wrong tag or date would matter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Paperless-ngx suits people who want their own document archive and are willing to run a Docker service for it. The OCR, search and classifier cover daily filing without any language model, and Ollama can be added for suggestions and chat. The condition is the server: without encryption at rest, it belongs on hardware you control, with backups.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Paperless-ngx documentation](https://docs.paperless-ngx.com), official website.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), features and security note.',
          '[AI features](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) and [configuration reference](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[Release 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 21 December 2026.',
          '[Security advisories](https://github.com/paperless-ngx/paperless-ngx/security/advisories) on GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Docspell Review](/power-local-llm/docspell-review), another self-hosted document manager.',
          '[Paperwise Review](/power-local-llm/paperwise-review), document answers with citations.',
          '[Ollama Review](/power-local-llm/ollama-review), a runner for the local model.',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Paperless-ngx Stores Documents Unencrypted: Plan for It',
      description: 'Paperless-ngx files and searches scans on your own server, with optional Ollama AI. Its README says data is stored unencrypted. What to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/paperless-ngx-review',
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
        audienceType: 'Self-hosters evaluating a local document management system',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Paperless-ngx',
        },
        {
          '@type': 'Thing',
          name: 'Document management',
        },
        {
          '@type': 'Thing',
          name: 'OCR',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/paperless-ngx-review',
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
          name: 'Paperless-ngx Review',
          item: 'https://www.promptquorum.com/power-local-llm/paperless-ngx-review',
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
    title: 'Paperless-ngx speichert unverschlüsselt: vorher planen',
    seoTitle: 'Paperless-ngx speichert unverschlüsselt: vorher planen',
    intro: 'Paperless-ngx ist ein kostenloses, selbst gehostetes System, das gescanntes Papier und Dateien per OCR zu einem durchsuchbaren Archiv macht und auf Wunsch ein [lokales Sprachmodell](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) um Vorschläge und Antworten bittet. Die [README](https://github.com/paperless-ngx/paperless-ngx#important-note) warnt, dass Dokumente unverschlüsselt gespeichert werden. Diese Rezension stützt sich auf das Repository und die Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat Paperless-ngx weder installiert noch getestet.',
    metaDescription: 'Paperless-ngx archiviert Scans auf Ihrem Server, optional mit lokaler KI über Ollama. Laut README liegen die Daten unverschlüsselt. Vorher prüfen.',
    twitterDescription: 'Paperless-ngx ist ein kostenloses, selbst gehostetes Dokumentenarchiv mit OCR. Dateien liegen unverschlüsselt, die KI-Funktionen sind zunächst aus.',
    audience: 'Haushalte und kleine Teams, die ein papierloses Archiv auf eigenem Server wollen und wissen müssen, was es schützt, was die KI-Funktionen senden und wie man es installiert.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperless-ngx Rezension',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx erfahrungen',
      'paperless ngx ki',
      'paperless ngx ollama',
      'paperless ngx verschlüsselung',
      'paperless ngx installieren',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx ist ein Dokumentenmanagement unter GPL-3.0 für den eigenen Server: Es liest Scans per OCR, legt sie ab und macht sie durchsuchbar.** **Laut Projekt werden die Dokumente nicht verschlüsselt, der Rechner muss also vertrauenswürdig sein.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Paperless-ngx für private Dokumente sicher?',
        answer: 'Das hängt vom Server ab. Laut README werden Informationen im Klartext gespeichert, und die Software sollte nie auf einem nicht vertrauenswürdigen Host laufen; empfohlen wird ein eigener Server zu Hause mit Backups.',
        bullets: [
          'Kostenlos und quelloffen unter GPL-3.0.',
          'KI-Funktionen sind optional und standardmäßig aus.',
          'Installation über Docker; ein Skript führt durch die Ersteinrichtung.',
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
        label: 'Bevor Sie Paperless-ngx installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Paperless-ngx?',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Software kann',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die Software eignet',
        anchor: 'who-should-use',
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
            text: 'Paperless-ngx ist eine selbst gehostete Webanwendung, die Papierdokumente und Dateien erfasst, indexiert und archiviert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie liefern Scans, PDFs oder E-Mail-Anhänge; die Software liest den Text, schlägt Tags und Absender vor und lässt Sie Jahre später einen Brief im Browser finden.',
          },
        ],
        items: [
          'Pflege: Version 3.6.3 [erschien](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) am 21. Dezember 2026, Code wurde am 24. Dezember 2026 geändert; ein Warnhinweis für veraltete Projekte entfällt.',
          'OCR: die Open-Source-Engine Tesseract auf Ihrem Server.',
          'Lokale KI: Vorschläge und Dokumentenchat funktionieren mit Ollama oder einer OpenAI-kompatiblen API.',
          'Hersteller: ein Community-Projekt, Nachfolger von Paperless und Paperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Paperless-ngx installieren',
        content: [
          '**Legen Sie fest, wo das Archiv liegen soll, bevor Sie den ersten Steuerbeleg scannen.**',
        ],
        items: [
          'Keine Verschlüsselung: Laut [README](https://github.com/paperless-ngx/paperless-ngx#important-note) liegen die Daten im Klartext, und Version 3 hat die [frühere Dokumentenverschlüsselung entfernt](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). Schützen Sie Laufwerk, Backups und Anmeldung.',
          'Upgrades: Der Wechsel auf Version 3 wird laut [Migrationsanleitung](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md) nur von 2.20.15 aus unterstützt, und ein Secret Key ist jetzt Pflicht.',
          'Updates: GitHub führt [Sicherheitshinweise](https://github.com/paperless-ngx/paperless-ngx/security/advisories) mit korrigierten Versionen, darunter einen von Oktober 2026 zu Informationen, die bei der KI-Klassifizierung zwischen Nutzern sichtbar wurden, behoben in 3.3.2.',
          'Smartphone-Apps: Laut Projekt stammen mobile und Desktop-Apps aus der Community, nicht vom Kernteam.',
        ],
        note: 'Stand der Quellen: 25. Dezember 2026; PromptQuorum hat Paperless-ngx weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'Was ist Paperless-ngx?',
        content: [
          '**Paperless-ngx ist ein Dokumentenmanagementsystem, das Papierdokumente in ein durchsuchbares Online-Archiv verwandelt.** Es verarbeitet PDF, Bilder und Textdateien; Office-Dokumente und E-Mails benötigen den optionalen Dienst Apache Tika. Originale bleiben unverändert neben PDF/A-Kopien erhalten.',
          'Es kann einen Ordner überwachen, aus E-Mail-Konten importieren, mehreren Nutzern getrennte Rechte geben und beim Eingang eines Dokuments Workflows ausführen. Ein eingebauter Klassifikator lernt Tags und Korrespondenten aus Ihrer bisherigen Ablage; dieser Teil nutzt laut Projekt kein Sprachmodell.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die [Installationsanleitung](https://docs.paperless-ngx.com/setup/) empfiehlt ein Skript, das einige Fragen stellt und dann Docker-Container startet.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Installationsskript',
            Bezug: '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            Option: 'Docker Compose',
            Bezug: 'Vorlagen für die manuelle Einrichtung, [Schritt für Schritt](https://docs.paperless-ngx.com/setup/)',
          },
          {
            Option: 'Website',
            Bezug: '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; von der Community getragen',
          },
        ],
        note: 'Docker und Docker Compose müssen vorher installiert sein; unter macOS sind laut Anleitung zusätzlich GNU sed und wget nötig. Die Anleitung rät, das Skript vor dem Ausführen zu prüfen. Ein Desktop-Installer existiert nicht, rechnen Sie also mit dem Terminal.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software kann',
        content: [
          '**Die Kernfunktionen kommen ohne Sprachmodell aus.**',
        ],
        items: [
          '**OCR:** durchsuchbarer, markierbarer Text aus reinen Bildscans, laut Projekt in mehr als 100 Sprachen.',
          '**Suche:** Volltextsuche mit Autovervollständigung und Rangfolge.',
          '**OCR-Vorlagen:** Zonen auf einem Musterdokument füllen Felder bei ähnlichen Dokumenten.',
          '**[KI-Funktionen](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** Vorschläge für Titel, Tags, Absender, Typ und Datum, Suche nach ähnlichen Dokumenten und ein Chat mit Links zu den Quelldokumenten.',
          '**REST-API** für eigene Werkzeuge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Bei ausgeschalteter KI bleiben die Daten laut Projekt auf Ihrem Server, sofern Sie nichts anderes festlegen.** Die [KI-Dokumentation](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) warnt, dass nach dem Einschalten Dokumenttext und Metadaten an das konfigurierte Modell-Backend gehen.',
          'Für einen vollständig lokalen Betrieb nutzen Sie Ollama als Sprachmodell und `huggingface` oder Ollama für Embeddings; das Embedding-Modell wird beim ersten Einsatz heruntergeladen. Eine gehostete API schickt Dokumente aus Ihrem Server hinaus und kann Kosten verursachen. Ein optionales [Remote-OCR](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) über Azure AI ist standardmäßig aus.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Privatnutzer mit Server oder Raspberry Pi**, die ihre Unterlagen durchsuchbar machen wollen; auf schwacher Hardware sind laut Anleitung manche Aufgaben langsam.',
          '**Kleine Teams**, die Rechte pro Dokument brauchen und einen Docker-Dienst betreuen können.',
          '**Nicht passend**, wenn Sie Verschlüsselung in der Anwendung oder eine Desktop-App per Doppelklick erwarten.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Tool',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Tool: '[Docspell](/de/power-local-llm/docspell-review)',
            'Was es ist': 'Selbst gehostetes Dokumentenmanagement mit trainiertem Klassifikator',
            'Wählen Sie es, wenn': 'Sie die Verschlagwortung ohne Sprachmodell bevorzugen',
          },
          {
            Tool: '[Paperwise](/de/power-local-llm/paperwise-review)',
            'Was es ist': 'Dokumentenarchiv mit belegten Antworten',
            'Wählen Sie es, wenn': 'Fragen mit Seitenangaben am wichtigsten sind',
          },
          {
            Tool: '[Stirling PDF](/de/power-local-llm/stirling-pdf-review)',
            'Was es ist': 'PDF-Werkzeugkasten zum Bearbeiten, Konvertieren und für OCR',
            'Wählen Sie es, wenn': 'Sie PDFs ändern statt archivieren wollen',
          },
        ],
        note: 'Stirling PDF überschneidet sich nur bei der OCR. Prüfen Sie Lizenz und Preis auf den Seiten der Projekte.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Braucht Paperless-ngx eine GPU?',
            a: 'Für das Kernsystem nicht: Laut Anleitung läuft es auf einem Raspberry Pi. Ein lokales Sprachmodell für die KI-Funktionen hat eigene Anforderungen.',
          },
          {
            q: 'Welches Modell nutzt es mit Ollama?',
            a: 'Ohne Angabe nennt die Konfigurationsreferenz llama3.1 als Modell und embeddinggemma für Ollama-Embeddings.',
          },
          {
            q: 'Kann man es ohne Installation ausprobieren?',
            a: 'Die README verlinkt eine öffentliche Demo unter demo.paperless-ngx.com und bittet, dort keine vertraulichen Dokumente hochzuladen.',
          },
          {
            q: 'Lassen sich KI-Vorschläge automatisch übernehmen?',
            a: 'Ja, eine Workflow-Aktion kann sie ohne Prüfung anwenden; prüfen Sie manuell, wenn ein falscher Tag oder ein falsches Datum Folgen hätte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Paperless-ngx passt zu allen, die ein eigenes Dokumentenarchiv wollen und dafür einen Docker-Dienst betreiben. OCR, Suche und Klassifikator decken die tägliche Ablage ohne Sprachmodell ab, Ollama lässt sich für Vorschläge und Chat ergänzen. Die Bedingung ist der Server: Ohne Verschlüsselung der gespeicherten Daten gehört er auf Hardware, die Sie kontrollieren, mit Backups.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Paperless-ngx-Dokumentation](https://docs.paperless-ngx.com), offizielle Website.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), Funktionen und Sicherheitshinweis.',
          '[KI-Funktionen](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) und [Konfigurationsreferenz](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[Version 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 21. Dezember 2026.',
          '[Sicherheitshinweise](https://github.com/paperless-ngx/paperless-ngx/security/advisories) auf GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Docspell-Rezension](/de/power-local-llm/docspell-review), ein weiteres selbst gehostetes Dokumentenmanagement.',
          '[Paperwise-Rezension](/de/power-local-llm/paperwise-review), Antworten zu Dokumenten mit Belegen.',
          '[Ollama-Rezension](/de/power-local-llm/ollama-review), Laufzeit für das lokale Modell.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    title: 'Paperless-ngx stocke vos documents sans chiffrement',
    seoTitle: 'Paperless-ngx stocke vos documents sans chiffrement',
    intro: 'Paperless-ngx est un système gratuit et auto-hébergé qui transforme papiers numérisés et fichiers en archive consultable grâce à l’OCR, et peut en option interroger un [modèle de langage local](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md). Son [README](https://github.com/paperless-ngx/paperless-ngx#important-note) prévient que les documents sont stockés sans chiffrement. Cet avis s’appuie sur le dépôt et sa documentation, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Paperless-ngx.',
    metaDescription: 'Paperless-ngx classe vos scans sur votre serveur, avec IA locale Ollama en option. Selon le README, les données ne sont pas chiffrées. À vérifier.',
    twitterDescription: 'Paperless-ngx est une archive de documents gratuite et auto-hébergée avec OCR. Fichiers non chiffrés, fonctions d’IA désactivées par défaut.',
    audience: 'Foyers et petites équipes qui veulent des archives sans papier sur leur propre serveur et savoir ce qui est protégé, ce que les fonctions d’IA envoient et comment l’installer.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Paperless-ngx',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx avis',
      'paperless ngx ia',
      'paperless ngx ollama',
      'paperless ngx chiffrement',
      'installer paperless ngx',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx est une gestion documentaire sous GPL-3.0 que vous exécutez sur votre serveur : elle lit les scans par OCR, les classe et les rend consultables.** **Selon le projet, les documents ne sont pas chiffrés : la machine qui les héberge doit être digne de confiance.**',
    quickAnswerTop: {
      fr: {
        question: 'Paperless-ngx convient-il à des documents privés ?',
        answer: 'Cela dépend du serveur. Selon le README, les informations sont stockées en clair et le logiciel ne doit jamais tourner sur un hôte non fiable ; il recommande un serveur local chez soi, avec sauvegardes.',
        bullets: [
          'Gratuit et open source sous GPL-3.0.',
          'Fonctions d’IA facultatives et désactivées par défaut.',
          'Installation avec Docker ; un script guide la première configuration.',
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
        label: 'Avant d’installer Paperless-ngx',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Paperless-ngx ?',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait le logiciel',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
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
            text: 'Paperless-ngx est une application web auto-hébergée qui numérise, indexe et archive vos documents papier et vos fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez des scans, des PDF ou des pièces jointes ; elle lit le texte, propose étiquettes et expéditeurs et vous permet de retrouver un courrier des années plus tard depuis un navigateur.',
          },
        ],
        items: [
          'Maintenance : la version 3.6.3 est [sortie](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) le 21 décembre 2026 et le code a changé le 24 décembre 2026 ; pas d’avertissement de projet délaissé.',
          'OCR : le moteur open source Tesseract, sur votre serveur.',
          'IA locale : suggestions et discussion avec vos documents via Ollama ou une API compatible OpenAI.',
          'Éditeur : un projet communautaire, successeur de Paperless et Paperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Paperless-ngx',
        content: [
          '**Choisissez l’emplacement de l’archive avant de numériser votre premier avis d’impôt.**',
        ],
        items: [
          'Pas de chiffrement : le [README](https://github.com/paperless-ngx/paperless-ngx#important-note) indique que les données sont stockées en clair, et la version 3 a [supprimé l’ancien chiffrement des documents](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). Protégez le disque, les sauvegardes et le compte.',
          'Mises à niveau : d’après le [guide de migration](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md), le passage à la version 3 n’est pris en charge que depuis la 2.20.15, et une clé secrète est désormais obligatoire.',
          'Correctifs : GitHub publie des [avis de sécurité](https://github.com/paperless-ngx/paperless-ngx/security/advisories) avec les versions corrigées, dont un d’octobre 2026 sur une fuite d’informations entre utilisateurs dans la classification par IA, corrigée en 3.3.2.',
          'Applications mobiles : selon le projet, les applications mobiles et de bureau sont développées par la communauté et non par l’équipe principale.',
        ],
        note: 'Sources lues le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Paperless-ngx.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'Qu’est-ce que Paperless-ngx ?',
        content: [
          '**Paperless-ngx est un système de gestion documentaire qui transforme des documents physiques en archive consultable en ligne.** Il accepte PDF, images et texte brut ; les documents Office et les e-mails exigent le service facultatif Apache Tika. Les originaux sont conservés intacts à côté de copies PDF/A.',
          'Il peut surveiller un dossier, importer depuis des boîtes e-mail, attribuer des droits distincts à plusieurs utilisateurs et lancer des automatisations à l’arrivée d’un document. Un classificateur intégré apprend étiquettes et correspondants à partir de votre classement ; selon le projet, cette partie n’utilise aucun modèle de langage.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le [guide d’installation](https://docs.paperless-ngx.com/setup/) recommande un script qui pose quelques questions puis démarre des conteneurs Docker.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script d’installation',
            'Comment l’obtenir': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            Option: 'Docker Compose',
            'Comment l’obtenir': 'Modèles pour une configuration manuelle, [pas à pas](https://docs.paperless-ngx.com/setup/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; soutenu par la communauté',
          },
        ],
        note: 'Docker et Docker Compose doivent déjà être installés ; sous macOS, le guide demande aussi GNU sed et wget. Le guide conseille d’inspecter le script avant de l’exécuter. Il n’existe pas d’installateur de bureau : prévoyez le terminal.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Les fonctions de base n’ont besoin d’aucun modèle de langage.**',
        ],
        items: [
          '**OCR :** un texte consultable et sélectionnable à partir de scans image, en plus de 100 langues selon le projet.',
          '**Recherche :** texte intégral avec saisie semi-automatique et classement par pertinence.',
          '**Modèles OCR :** des zones dessinées sur un document type remplissent des champs sur les documents similaires.',
          '**[Fonctions d’IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) :** titre, étiquettes, expéditeur, type et dates suggérés, recherche de documents similaires et discussion avec liens vers les sources.',
          '**API REST** pour vos propres outils.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**IA désactivée, vos données restent selon le projet sur votre serveur, sauf choix contraire de votre part.** La [documentation de l’IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) avertit qu’une fois activée, le texte et les métadonnées des documents partent vers le moteur de modèle que vous configurez.',
          'Pour une installation entièrement locale, utilisez Ollama pour le modèle de langage et `huggingface` ou Ollama pour les embeddings ; le modèle d’embedding est téléchargé à la première utilisation. Une API hébergée envoie les documents hors de votre serveur et peut être payante. Un [OCR distant](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) via Azure AI, facultatif, est désactivé par défaut.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les particuliers avec un serveur ou un Raspberry Pi** qui veulent rendre leurs papiers consultables ; le guide signale que certaines tâches sont lentes sur du matériel modeste.',
          '**Les petites équipes** qui ont besoin de droits par document et peuvent entretenir un service Docker.',
          '**Pas pour vous** si vous exigez un chiffrement dans l’application ou un logiciel de bureau installé par double-clic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c’est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Docspell](/fr/power-local-llm/docspell-review)',
            'Ce que c’est': 'Gestion documentaire auto-hébergée avec classificateur entraîné',
            'À choisir si': 'vous préférez étiqueter sans modèle de langage',
          },
          {
            Outil: '[Paperwise](/fr/power-local-llm/paperwise-review)',
            'Ce que c’est': 'Archive de documents avec réponses sourcées',
            'À choisir si': 'les questions avec citations de pages priment',
          },
          {
            Outil: '[Stirling PDF](/fr/power-local-llm/stirling-pdf-review)',
            'Ce que c’est': 'Boîte à outils PDF : modification, conversion, OCR',
            'À choisir si': 'vous voulez modifier des PDF et non les archiver',
          },
        ],
        note: 'Stirling PDF ne recoupe que l’OCR. Vérifiez licence et prix sur les pages de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un GPU pour Paperless-ngx ?',
            a: 'Pas pour le système de base : le guide indique qu’il tourne sur un Raspberry Pi. Un modèle de langage local pour l’IA a ses propres exigences.',
          },
          {
            q: 'Quel modèle utilise-t-il avec Ollama ?',
            a: 'Sans précision, la référence de configuration indique llama3.1 pour le modèle et embeddinggemma pour les embeddings Ollama.',
          },
          {
            q: 'Peut-on l’essayer sans l’installer ?',
            a: 'Le README renvoie vers une démo publique sur demo.paperless-ngx.com et demande de ne pas y déposer de documents confidentiels.',
          },
          {
            q: 'Les suggestions de l’IA peuvent-elles s’appliquer seules ?',
            a: 'Oui, une action d’automatisation les applique sans relecture ; gardez un contrôle manuel si une étiquette ou une date erronée a des conséquences.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Paperless-ngx convient à ceux qui veulent leur propre archive de documents et acceptent d’exploiter un service Docker. OCR, recherche et classificateur couvrent le classement quotidien sans modèle de langage, et Ollama ajoute suggestions et discussion. La condition, c’est le serveur : sans chiffrement au repos, il doit être sur du matériel que vous contrôlez, avec des sauvegardes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation Paperless-ngx](https://docs.paperless-ngx.com), site officiel.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), fonctions et avertissement de sécurité.',
          '[Fonctions d’IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) et [référence de configuration](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[Version 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 21 décembre 2026.',
          '[Avis de sécurité](https://github.com/paperless-ngx/paperless-ngx/security/advisories) sur GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Docspell](/fr/power-local-llm/docspell-review), une autre gestion documentaire auto-hébergée.',
          '[Avis Paperwise](/fr/power-local-llm/paperwise-review), des réponses sourcées sur vos documents.',
          '[Avis Ollama](/fr/power-local-llm/ollama-review), le moteur du modèle local.',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    title: 'Paperless-ngx guarda tus documentos sin cifrar',
    seoTitle: 'Paperless-ngx guarda tus documentos sin cifrar: ojo',
    intro: 'Paperless-ngx es un sistema gratuito y autoalojado que convierte papeles escaneados y archivos en un archivo consultable con OCR y que, de forma opcional, puede pedir sugerencias y respuestas a un [modelo de lenguaje local](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md). Su [README](https://github.com/paperless-ngx/paperless-ngx#important-note) advierte que los documentos se guardan sin cifrado. Esta reseña se basa en el repositorio y su documentación, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Paperless-ngx.',
    metaDescription: 'Paperless-ngx archiva tus escaneos en tu servidor, con IA local opcional vía Ollama. Según su README, los datos no se cifran. Revísalo antes.',
    twitterDescription: 'Paperless-ngx es un archivo de documentos gratuito y autoalojado con OCR. Los archivos no se cifran y la IA viene desactivada.',
    audience: 'Hogares y equipos pequeños que quieren un archivo sin papel en su propio servidor y saber qué protege, qué envían las funciones de IA y cómo instalarlo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Paperless-ngx',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx opiniones',
      'paperless ngx ia',
      'paperless ngx ollama',
      'paperless ngx cifrado',
      'instalar paperless ngx',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx es un gestor documental con licencia GPL-3.0 que se ejecuta en tu servidor: lee los escaneos con OCR, los archiva y permite buscarlos.** **Según el proyecto, los documentos no se cifran, así que el equipo que los guarda tiene que ser de confianza.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro Paperless-ngx para documentos privados?',
        answer: 'Depende del servidor. El README dice que la información se guarda en texto claro y que el programa nunca debe ejecutarse en un host no fiable; recomienda un servidor local en casa con copias de seguridad.',
        bullets: [
          'Gratuito y de código abierto bajo GPL-3.0.',
          'Las funciones de IA son opcionales y vienen desactivadas.',
          'Se instala con Docker; un script guía la primera configuración.',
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
        label: 'Antes de instalar Paperless-ngx',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Paperless-ngx?',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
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
            text: 'Paperless-ngx es una aplicación web autoalojada que escanea, indexa y archiva tus documentos en papel y archivos.',
          },
          {
            type: 'plain-terms',
            text: 'Le das escaneos, PDF o adjuntos de correo; lee el texto, sugiere etiquetas y remitentes y te deja encontrar una carta años después desde el navegador.',
          },
        ],
        items: [
          'Mantenimiento: la versión 3.6.3 se [publicó](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) el 21 de diciembre de 2026 y el código cambió el 24 de diciembre de 2026, así que no hay aviso de proyecto parado.',
          'OCR: el motor de código abierto Tesseract, en tu servidor.',
          'IA local: las sugerencias y el chat funcionan con Ollama o una API compatible con OpenAI.',
          'Autor: un proyecto comunitario, sucesor de Paperless y Paperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Paperless-ngx',
        content: [
          '**Decide dónde estará el archivo antes de escanear tu primera declaración de impuestos.**',
        ],
        items: [
          'Sin cifrado: el [README](https://github.com/paperless-ngx/paperless-ngx#important-note) indica que los datos se guardan en texto claro, y la versión 3 [eliminó el antiguo cifrado de documentos](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). Protege el disco, las copias y el acceso.',
          'Actualizaciones mayores: según la [guía de migración](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md), solo se puede pasar a la versión 3 desde la 2.20.15 y ahora la clave secreta es obligatoria.',
          'Parches: GitHub publica [avisos de seguridad](https://github.com/paperless-ngx/paperless-ngx/security/advisories) con las versiones corregidas, entre ellos uno de octubre de 2026 sobre información visible entre usuarios en la clasificación con IA, corregido en 3.3.2.',
          'Apps para móvil: el proyecto dice que las apps móviles y de escritorio las crea la comunidad, no el equipo principal.',
        ],
        note: 'Fuentes leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Paperless-ngx.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: '¿Qué es Paperless-ngx?',
        content: [
          '**Paperless-ngx es un sistema de gestión documental que convierte documentos físicos en un archivo consultable en línea.** Admite PDF, imágenes y texto plano; los documentos de Office y el correo necesitan el servicio opcional Apache Tika. Los originales se conservan intactos junto a copias PDF/A.',
          'Puede vigilar una carpeta, importar desde cuentas de correo, dar permisos distintos a varios usuarios y lanzar flujos cuando llega un documento. Un clasificador integrado aprende etiquetas y corresponsales de lo ya archivado; según el proyecto, esa parte no usa ningún modelo de lenguaje.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**La [guía de instalación](https://docs.paperless-ngx.com/setup/) recomienda un script que hace unas preguntas y arranca contenedores Docker.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Script de instalación',
            'Cómo obtenerlo': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            'Opción': 'Docker Compose',
            'Cómo obtenerlo': 'Plantillas para configurar a mano, [paso a paso](https://docs.paperless-ngx.com/setup/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis; lo mantiene la comunidad',
          },
        ],
        note: 'Docker y Docker Compose deben estar instalados antes; en macOS la guía pide además GNU sed y wget. La guía sugiere revisar el script antes de ejecutarlo. No hay instalador de escritorio, así que tendrás que usar la terminal.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones principales no necesitan ningún modelo de lenguaje.**',
        ],
        items: [
          '**OCR:** texto buscable y seleccionable a partir de escaneos que son solo imagen, en más de 100 idiomas según el proyecto.',
          '**Búsqueda:** texto completo con autocompletado y orden por relevancia.',
          '**Plantillas OCR:** zonas dibujadas en un documento de muestra rellenan campos en los parecidos.',
          '**[Funciones de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** sugerencias de título, etiquetas, remitente, tipo y fechas, búsqueda de documentos similares y un chat con enlaces a las fuentes.',
          '**API REST** para tus herramientas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con la IA desactivada, el proyecto dice que tus datos se quedan en tu servidor salvo que decidas otra cosa.** La [documentación de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) advierte que, al activarla, el texto y los metadatos van al motor de modelo que configures.',
          'Para que todo sea local, usa Ollama como modelo de lenguaje y `huggingface` u Ollama para los embeddings; el modelo de embeddings se descarga la primera vez. Una API alojada saca los documentos de tu servidor y puede costar dinero. Un [OCR remoto](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) opcional con Azure AI viene desactivado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Particulares con un servidor o una Raspberry Pi** que quieren buscar en sus papeles; la guía avisa de que algunas tareas son lentas en equipos modestos.',
          '**Equipos pequeños** que necesitan permisos por documento y pueden mantener un servicio Docker.',
          '**No es para ti** si necesitas cifrado dentro de la aplicación o una app de escritorio que se instale con doble clic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígelo si',
        ],
        rows: [
          {
            Herramienta: '[Docspell](/es/power-local-llm/docspell-review)',
            'Qué es': 'Gestor documental autoalojado con clasificador entrenado',
            'Elígelo si': 'prefieres etiquetar sin modelo de lenguaje',
          },
          {
            Herramienta: '[Paperwise](/es/power-local-llm/paperwise-review)',
            'Qué es': 'Archivo de documentos con respuestas citadas',
            'Elígelo si': 'lo principal es preguntar con citas de página',
          },
          {
            Herramienta: '[Stirling PDF](/es/power-local-llm/stirling-pdf-review)',
            'Qué es': 'Caja de herramientas PDF para editar, convertir y OCR',
            'Elígelo si': 'quieres modificar PDF en lugar de archivarlos',
          },
        ],
        note: 'Stirling PDF solo coincide en el OCR. Comprueba licencia y precio en las páginas de cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Paperless-ngx necesita GPU?',
            a: 'El sistema base no: la guía dice que funciona en una Raspberry Pi. Un modelo de lenguaje local para la IA tiene sus propios requisitos.',
          },
          {
            q: '¿Qué modelo usa con Ollama?',
            a: 'Si no indicas ninguno, la referencia de configuración señala llama3.1 como modelo y embeddinggemma para los embeddings de Ollama.',
          },
          {
            q: '¿Se puede probar sin instalarlo?',
            a: 'El README enlaza una demo pública en demo.paperless-ngx.com y pide no subir allí documentos confidenciales.',
          },
          {
            q: '¿Se pueden aplicar solas las sugerencias de la IA?',
            a: 'Sí, una acción de flujo las aplica sin revisión; revisa a mano si una etiqueta o fecha errónea tuviera consecuencias.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Paperless-ngx encaja con quien quiere su propio archivo de documentos y está dispuesto a mantener un servicio Docker. OCR, búsqueda y clasificador resuelven el archivado diario sin modelo de lenguaje, y Ollama añade sugerencias y chat. La condición es el servidor: sin cifrado en reposo, debe estar en un equipo que controles y con copias de seguridad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de Paperless-ngx](https://docs.paperless-ngx.com), sitio oficial.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), funciones y aviso de seguridad.',
          '[Funciones de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) y [referencia de configuración](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[Versión 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 21 de diciembre de 2026.',
          '[Avisos de seguridad](https://github.com/paperless-ngx/paperless-ngx/security/advisories) en GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Docspell](/es/power-local-llm/docspell-review), otro gestor documental autoalojado.',
          '[Reseña de Paperwise](/es/power-local-llm/paperwise-review), respuestas sobre documentos con citas.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review), el motor para el modelo local.',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'Paperless-ngx guarda documentos sem criptografia',
    seoTitle: 'Paperless-ngx guarda documentos sem criptografia',
    intro: 'O Paperless-ngx é um sistema gratuito e auto-hospedado que transforma papéis digitalizados e arquivos em um acervo pesquisável com OCR e, se você quiser, consulta um [modelo de linguagem local](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) para sugestões e respostas. O [README](https://github.com/paperless-ngx/paperless-ngx#important-note) avisa que os documentos são armazenados sem criptografia. Esta análise se baseia no repositório e na documentação, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Paperless-ngx.',
    metaDescription: 'O Paperless-ngx arquiva digitalizações no seu servidor, com IA local opcional via Ollama. Segundo o README, os dados não são criptografados.',
    twitterDescription: 'O Paperless-ngx é um arquivo de documentos gratuito e auto-hospedado com OCR. Sem criptografia, e a IA vem desativada.',
    audience: 'Famílias e pequenas equipes que querem um arquivo sem papel no próprio servidor e precisam saber o que ele protege, o que a IA envia e como instalar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Paperless-ngx',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx vale a pena',
      'paperless ngx ia',
      'paperless ngx ollama',
      'paperless ngx criptografia',
      'instalar paperless ngx',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**O Paperless-ngx é um gerenciador de documentos sob GPL-3.0 que roda no seu servidor: lê digitalizações com OCR, arquiva e permite pesquisar.** **Segundo o projeto, os documentos não são criptografados, portanto a máquina que os guarda precisa ser confiável.**',
    quickAnswerTop: {
      pt: {
        question: 'O Paperless-ngx é seguro para documentos pessoais?',
        answer: 'Depende do servidor. O README diz que as informações ficam em texto puro e que o programa nunca deve rodar em um host não confiável; recomenda um servidor local em casa, com backups.',
        bullets: [
          'Gratuito e de código aberto sob GPL-3.0.',
          'Recursos de IA opcionais e desativados por padrão.',
          'Instalação com Docker; um script guia a primeira configuração.',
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
        label: 'Antes de instalar o Paperless-ngx',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Paperless-ngx?',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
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
        label: 'Para quem é',
        anchor: 'who-should-use',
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
            text: 'O Paperless-ngx é uma aplicação web auto-hospedada que digitaliza, indexa e arquiva seus documentos em papel e arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega digitalizações, PDFs ou anexos de e-mail; ele lê o texto, sugere tags e remetentes e permite achar uma carta anos depois pelo navegador.',
          },
        ],
        items: [
          'Manutenção: a versão 3.6.3 foi [lançada](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) em 21 de dezembro de 2026 e o código mudou em 24 de dezembro de 2026, então não há aviso de projeto parado.',
          'OCR: o mecanismo de código aberto Tesseract, no seu servidor.',
          'IA local: sugestões e chat com documentos funcionam com Ollama ou uma API compatível com OpenAI.',
          'Autoria: um projeto comunitário, sucessor do Paperless e do Paperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Paperless-ngx',
        content: [
          '**Decida onde o acervo vai ficar antes de digitalizar o primeiro documento de imposto.**',
        ],
        items: [
          'Sem criptografia: o [README](https://github.com/paperless-ngx/paperless-ngx#important-note) informa que os dados ficam em texto puro, e a versão 3 [removeu a antiga criptografia de documentos](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). Proteja o disco, os backups e o login.',
          'Atualizações grandes: segundo o [guia de migração](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md), só é possível ir para a versão 3 a partir da 2.20.15, e agora a chave secreta é obrigatória.',
          'Correções: o GitHub publica [avisos de segurança](https://github.com/paperless-ngx/paperless-ngx/security/advisories) com as versões corrigidas, incluindo um de outubro de 2026 sobre informações visíveis entre usuários na classificação por IA, corrigido na 3.3.2.',
          'Apps de celular: o projeto diz que os apps móveis e de desktop são feitos pela comunidade, não pela equipe principal.',
        ],
        note: 'Fontes lidas em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Paperless-ngx.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'O que é o Paperless-ngx?',
        content: [
          '**O Paperless-ngx é um sistema de gestão de documentos que transforma papéis em um acervo online pesquisável.** Aceita PDF, imagens e texto simples; documentos do Office e e-mails exigem o serviço opcional Apache Tika. Os originais são mantidos intactos ao lado de cópias PDF/A.',
          'Ele pode monitorar uma pasta, importar de contas de e-mail, dar permissões separadas a vários usuários e executar fluxos quando um documento chega. Um classificador embutido aprende tags e correspondentes com o que você já arquivou; segundo o projeto, essa parte não usa modelo de linguagem.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O [guia de instalação](https://docs.paperless-ngx.com/setup/) recomenda um script que faz algumas perguntas e sobe contêineres Docker.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Script de instalação',
            'Como obter': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            'Opção': 'Docker Compose',
            'Como obter': 'Modelos para configuração manual, [passo a passo](https://docs.paperless-ngx.com/setup/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis; mantido pela comunidade',
          },
        ],
        note: 'O Docker e o Docker Compose precisam estar instalados; no macOS, o guia também pede GNU sed e wget. O guia sugere inspecionar o script antes de executá-lo. Não há instalador de desktop, então conte com o terminal.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Os recursos principais dispensam modelo de linguagem.**',
        ],
        items: [
          '**OCR:** texto pesquisável e selecionável a partir de digitalizações em imagem, em mais de 100 idiomas segundo o projeto.',
          '**Busca:** texto completo com preenchimento automático e ordenação por relevância.',
          '**Modelos de OCR:** áreas desenhadas em um documento de exemplo preenchem campos nos semelhantes.',
          '**[Recursos de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** sugestões de título, tags, remetente, tipo e datas, busca de documentos parecidos e um chat com links para as fontes.',
          '**API REST** para suas ferramentas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com a IA desligada, o projeto diz que seus dados ficam no seu servidor, a menos que você escolha outra coisa.** A [documentação de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) avisa que, ao ativá-la, o texto e os metadados vão para o mecanismo de modelo configurado.',
          'Para uma instalação totalmente local, use o Ollama como modelo de linguagem e `huggingface` ou Ollama para embeddings; o modelo de embedding é baixado no primeiro uso. Uma API hospedada tira os documentos do seu servidor e pode custar dinheiro. Um [OCR remoto](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) opcional via Azure AI vem desativado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Quem tem um servidor ou Raspberry Pi em casa** e quer pesquisar a própria papelada; o guia avisa que algumas tarefas são lentas em hardware fraco.',
          '**Pequenas equipes** que precisam de permissão por documento e conseguem manter um serviço Docker.',
          '**Não é para você** se exigir criptografia dentro do aplicativo ou um programa de desktop instalado com dois cliques.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[Docspell](/pt/power-local-llm/docspell-review)',
            'O que é': 'Gestor de documentos auto-hospedado com classificador treinado',
            'Escolha quando': 'você prefere etiquetar sem modelo de linguagem',
          },
          {
            Ferramenta: '[Paperwise](/pt/power-local-llm/paperwise-review)',
            'O que é': 'Acervo de documentos com respostas citadas',
            'Escolha quando': 'o principal é perguntar e ver a página citada',
          },
          {
            Ferramenta: '[Stirling PDF](/pt/power-local-llm/stirling-pdf-review)',
            'O que é': 'Kit de ferramentas PDF para editar, converter e fazer OCR',
            'Escolha quando': 'você quer alterar PDFs em vez de arquivá-los',
          },
        ],
        note: 'O Stirling PDF só se sobrepõe no OCR. Confira licença e preço nas páginas de cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Paperless-ngx precisa de GPU?',
            a: 'O sistema básico não: o guia diz que ele roda em um Raspberry Pi. Um modelo de linguagem local para a IA tem exigências próprias.',
          },
          {
            q: 'Que modelo ele usa com o Ollama?',
            a: 'Se nenhum for informado, a referência de configuração indica llama3.1 como modelo e embeddinggemma para embeddings do Ollama.',
          },
          {
            q: 'Dá para testar sem instalar?',
            a: 'O README traz uma demonstração pública em demo.paperless-ngx.com e pede que não se envie documento confidencial.',
          },
          {
            q: 'As sugestões da IA podem ser aplicadas sozinhas?',
            a: 'Sim, uma ação de fluxo aplica sem revisão; revise manualmente se uma tag ou data errada causar problema.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Paperless-ngx serve a quem quer o próprio arquivo de documentos e aceita manter um serviço Docker. OCR, busca e classificador dão conta do arquivamento diário sem modelo de linguagem, e o Ollama acrescenta sugestões e chat. A condição é o servidor: sem criptografia em repouso, ele deve ficar em um equipamento seu, com backups.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação do Paperless-ngx](https://docs.paperless-ngx.com), site oficial.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), recursos e aviso de segurança.',
          '[Recursos de IA](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) e [referência de configuração](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[Versão 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 21 de dezembro de 2026.',
          '[Avisos de segurança](https://github.com/paperless-ngx/paperless-ngx/security/advisories) no GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Docspell](/pt/power-local-llm/docspell-review), outro gestor de documentos auto-hospedado.',
          '[Análise do Paperwise](/pt/power-local-llm/paperwise-review), respostas sobre documentos com citações.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review), o mecanismo do modelo local.',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'Paperless-ngxは文書を暗号化せず保存:導入前の注意',
    seoTitle: 'Paperless-ngxは文書を暗号化せず保存:導入前の注意',
    intro: 'Paperless-ngxは、スキャンした紙やファイルをOCRで検索できるアーカイブにする無料のセルフホスト型システムで、任意で[ローカル言語モデル](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)に提案や回答を求めることもできます。[README](https://github.com/paperless-ngx/paperless-ngx#important-note)は、文書が暗号化されずに保存されると警告しています。本記事は2026年12月25日に読んだリポジトリと公式ドキュメントに基づくもので、PromptQuorumはPaperless-ngxを導入も検証もしていません。',
    metaDescription: 'Paperless-ngxは自分のサーバーでスキャン文書を整理し、OllamaでローカルAIも使えます。READMEによると保存データは暗号化されません。導入前の確認点を解説します。',
    twitterDescription: 'Paperless-ngxは無料のセルフホスト型文書アーカイブ。ファイルは暗号化されず、AI機能は初期状態で無効です。',
    audience: '自分のサーバーにペーパーレスの保管庫を作りたい家庭や小さなチーム向け。何が守られ、AI機能が何を送るのか、導入方法を知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperless-ngx レビュー',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx 使い方',
      'paperless ngx ai',
      'paperless ngx ollama',
      'paperless ngx 暗号化',
      'paperless ngx インストール',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngxは自分のサーバーで動かすGPL-3.0の文書管理システムで、OCRでスキャンを読み取り、整理して検索できるようにします。** **公式の説明では文書は暗号化されないため、信頼できるマシンに置く必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'Paperless-ngxは個人の書類を扱っても安全ですか？',
        answer: 'サーバー次第です。READMEによると情報は平文で保存され、信頼できないホストで動かすべきではないとされています。自宅のローカルサーバーとバックアップの併用が推奨されています。',
        bullets: [
          'GPL-3.0の無料オープンソースです。',
          'AI機能は任意で、初期状態では無効です。',
          'Dockerで導入し、初回設定はスクリプトが案内します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Paperless-ngxを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperless-ngxとは',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
            text: 'Paperless-ngxは、紙の書類やファイルを取り込み、索引を付けて保管するセルフホスト型のWebアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'スキャンやPDF、メール添付を渡すと本文を読み取り、タグや差出人を提案し、何年後でもブラウザから手紙を探せます。',
          },
        ],
        items: [
          '保守状況:バージョン3.6.3が2026年12月21日に[公開](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)され、コードは2026年12月24日にも更新されているため、放置の警告は不要です。',
          'OCR:オープンソースのTesseractがサーバー上で動きます。',
          'ローカルAI:提案と文書チャットはOllamaかOpenAI互換APIで利用できます。',
          '開発元:PaperlessとPaperless-ngの後継となるコミュニティプロジェクトです。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Paperless-ngxを導入する前に',
        content: [
          '**最初の税務書類をスキャンする前に、保管場所を決めてください。**',
        ],
        items: [
          '暗号化なし:[README](https://github.com/paperless-ngx/paperless-ngx#important-note)はデータが平文で保存されると明記し、バージョン3では[従来の文書暗号化が削除](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)されました。ディスク、バックアップ、ログインを保護してください。',
          'アップグレード:[移行ガイド](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)によると、バージョン3への更新は2.20.15からのみ対応し、シークレットキーが必須になりました。',
          '修正:GitHubには修正版を示した[セキュリティ勧告](https://github.com/paperless-ngx/paperless-ngx/security/advisories)があり、AI分類で他ユーザーの情報が見える2026年10月の問題は3.3.2で修正されています。',
          'スマホアプリ:モバイル版やデスクトップ版のアプリは中心チームではなくコミュニティ製だと公式が説明しています。',
        ],
        note: '情報源は2026年12月25日時点です。PromptQuorumはPaperless-ngxを導入も検証もしていません。',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'Paperless-ngxとは',
        content: [
          '**Paperless-ngxは紙の書類を検索可能なオンラインアーカイブに変える文書管理システムです。** PDF、画像、テキストに対応し、Office文書やメールには任意のApache Tikaが必要です。原本は改変せず、PDF/Aの複製と並べて保存します。',
          'フォルダ監視、メールからの取り込み、複数ユーザーの権限分け、文書到着時のワークフローに対応します。内蔵の分類器は整理済みの文書からタグや取引先を学習し、この部分は言語モデルを使わないと公式は説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**[インストールガイド](https://docs.paperless-ngx.com/setup/)は、いくつか質問に答えるとDockerコンテナを起動するスクリプトを推奨しています。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'インストールスクリプト',
            '入手先': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            '項目': 'Docker Compose',
            '入手先': '手動設定用のテンプレート、[手順はこちら](https://docs.paperless-ngx.com/setup/)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            '項目': '料金',
            '入手先': '無料(コミュニティ運営)',
          },
        ],
        note: '先にDockerとDocker Composeが必要です。macOSではGNU sedとwgetも必要とガイドにあります。ガイドは実行前にスクリプトを確認するよう勧めています。デスクトップ用インストーラーはないため、ターミナル操作が前提です。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**基本機能は言語モデルなしで動きます。**',
        ],
        items: [
          '**OCR:** 画像だけのスキャンから検索・選択できるテキストを作り、公式は100以上の言語に対応するとしています。',
          '**検索:** 入力補完と関連度順に対応した全文検索。',
          '**OCRテンプレート:** 見本の文書に領域を指定すると、似た文書の項目が埋まります。',
          '**[AI機能](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** タイトル、タグ、差出人、種類、日付の提案、類似文書の取得、出典リンク付きのチャット。',
          '**REST API** で自作ツールと連携できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**AI機能が無効なら、利用者が選ばない限りデータはサーバーに残ると公式は説明しています。** [AIドキュメント](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)は、有効にすると文書の本文とメタデータが設定したモデルの接続先へ送られると注意しています。',
          '完全にローカルで使うには、言語モデルにOllama、埋め込みに`huggingface`かOllamaを指定します。埋め込みモデルは初回に自動ダウンロードされます。ホスト型APIを使うと文書がサーバー外に出て、料金がかかる場合もあります。Azure AIを使う任意の[リモートOCR](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md)は初期状態で無効です。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**サーバーやRaspberry Piを持つ家庭**で書類を検索したい人。非力な機器では一部の処理が遅いとガイドにあります。',
          '**小規模チーム**で文書単位の権限が必要で、Dockerサービスを保守できる場合。',
          '**向かない人**は、アプリ内の暗号化やダブルクリックで入るデスクトップアプリを求める人です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Docspell](/ja/power-local-llm/docspell-review)',
            '概要': '学習型の分類器を持つセルフホスト文書管理',
            '選ぶ場面': '言語モデルなしでのタグ付けを好む場合',
          },
          {
            'ツール': '[Paperwise](/ja/power-local-llm/paperwise-review)',
            '概要': '出典付きで質問できる文書アーカイブ',
            '選ぶ場面': 'ページ引用付きの質問が最優先の場合',
          },
          {
            'ツール': '[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)',
            '概要': '編集・変換・OCRのPDFツール集',
            '選ぶ場面': '保管ではなくPDFの加工が目的の場合',
          },
        ],
        note: 'Stirling PDFが重なるのはOCRのみです。ライセンスと料金は各プロジェクトのページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GPUは必要ですか？',
            a: '基本システムには不要で、ガイドによるとRaspberry Piでも動きます。AI機能に使うローカル言語モデルには別の要件があります。',
          },
          {
            q: 'Ollamaではどのモデルを使いますか？',
            a: '指定がなければ、設定リファレンスではモデルがllama3.1、Ollamaの埋め込みがembeddinggemmaです。',
          },
          {
            q: '導入せずに試せますか？',
            a: 'READMEに公開デモ demo.paperless-ngx.com の案内があり、機密文書はアップロードしないよう求めています。',
          },
          {
            q: 'AIの提案は自動で反映できますか？',
            a: 'はい。ワークフローの操作で確認なしに適用できます。誤ったタグや日付が困る場合は手動確認を残してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Paperless-ngxは、自分の文書アーカイブが欲しく、Dockerサービスの運用をいとわない人に向きます。OCR、検索、分類器だけで日々の整理ができ、提案やチャットが必要ならOllamaを足せます。条件はサーバーです。保存データが暗号化されないため、自分で管理する機器に置き、バックアップを取ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Paperless-ngxドキュメント](https://docs.paperless-ngx.com)(公式サイト)',
          '[README](https://github.com/paperless-ngx/paperless-ngx)(機能と安全上の注意)',
          '[AI機能](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)と[設定リファレンス](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md)',
          '[バージョン3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)、2026年12月21日',
          'GitHubの[セキュリティ勧告](https://github.com/paperless-ngx/paperless-ngx/security/advisories)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Docspellレビュー](/ja/power-local-llm/docspell-review):別のセルフホスト文書管理。',
          '[Paperwiseレビュー](/ja/power-local-llm/paperwise-review):出典付きの文書回答。',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review):ローカルモデルの実行環境。',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    title: 'Paperless-ngx 不加密存储文档：部署前须知',
    seoTitle: 'Paperless-ngx 不加密存储文档：部署前须知',
    intro: 'Paperless-ngx 是一款免费的自托管系统，用 OCR 把扫描件和文件变成可搜索的档案库，也可以选择让[本地语言模型](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)给出建议和回答。其 [README](https://github.com/paperless-ngx/paperless-ngx#important-note) 提醒：文档以未加密方式存储。本文依据 2026年12月25日读取的代码仓库和官方文档撰写，PromptQuorum 未安装也未测试 Paperless-ngx。',
    metaDescription: 'Paperless-ngx 在自己的服务器上归档扫描件，可选用 Ollama 运行本地 AI。README 称数据以明文存储，不做加密。本文说明部署前需要确认的事项与安装方式。',
    twitterDescription: 'Paperless-ngx 是免费的自托管文档档案库，带 OCR。文件不加密存储，AI 功能默认关闭。',
    audience: '想在自己服务器上建立无纸化档案、需要了解保护范围、AI 功能会发送什么以及如何安装的家庭和小团队。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperless-ngx 评测',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx 中文',
      'paperless ngx ai',
      'paperless ngx ollama',
      'paperless ngx 加密',
      'paperless ngx 安装',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx 是采用 GPL-3.0 许可、运行在自己服务器上的文档管理系统：用 OCR 读取扫描件、归类并支持搜索。** **项目方说明文档不做加密，因此存放它的机器必须可信。**',
    quickAnswerTop: {
      zh: {
        question: 'Paperless-ngx 适合存放私人文件吗？',
        answer: '取决于服务器。README 称信息以明文存储，绝不应在不可信的主机上运行，建议部署在家中的本地服务器并做好备份。',
        bullets: [
          'GPL-3.0 许可，免费开源。',
          'AI 功能可选，默认关闭。',
          '用 Docker 安装，脚本引导首次配置。',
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
        label: '安装 Paperless-ngx 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperless-ngx 是什么？',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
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
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '同类工具与替代方案',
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
            text: 'Paperless-ngx 是一款自托管网页应用，用于扫描、索引和归档纸质文件与电子文件。',
          },
          {
            type: 'plain-terms',
            text: '把扫描件、PDF 或邮件附件交给它，它读取文字、建议标签和寄件人，多年后仍可在浏览器里找到那封信。',
          },
        ],
        items: [
          '维护情况：3.6.3 版本于 2026年12月21日[发布](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)，代码在 2026年12月24日仍有改动，因此无需停更警告。',
          'OCR：使用开源引擎 Tesseract，在你的服务器上运行。',
          '本地 AI：建议和文档对话支持 Ollama 或兼容 OpenAI 的接口。',
          '开发方：社区项目，是 Paperless 和 Paperless-ng 的继任者。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Paperless-ngx 之前',
        content: [
          '**在扫描第一份税务文件之前，先确定档案库放在哪里。**',
        ],
        items: [
          '不加密：[README](https://github.com/paperless-ngx/paperless-ngx#important-note) 明确数据以明文存储，第 3 版还[移除了旧的文档加密功能](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)。请保护磁盘、备份和登录账户。',
          '升级：按[迁移指南](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)，只支持从 2.20.15 升级到第 3 版，并且现在必须设置密钥。',
          '安全修复：GitHub 列有[安全公告](https://github.com/paperless-ngx/paperless-ngx/security/advisories)及修复版本，其中 2026年10月的一条涉及 AI 分类时用户之间信息泄露，已在 3.3.2 修复。',
          '手机应用：项目说明移动端和桌面端应用由社区开发，而非核心团队。',
        ],
        note: '资料读取日期为 2026年12月25日；PromptQuorum 未安装也未测试 Paperless-ngx。',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'Paperless-ngx 是什么？',
        content: [
          '**Paperless-ngx 是把纸质文件变成可搜索在线档案库的文档管理系统。** 支持 PDF、图片和纯文本；Office 文档和邮件需要可选的 Apache Tika 服务。原件保持不变，并与 PDF/A 副本一起保存。',
          '它可以监视文件夹、从邮箱导入、为多个用户分别授权，并在文档到达时执行工作流。内置分类器从已归档内容中学习标签和往来对象；项目称这部分不使用语言模型。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**[安装指南](https://docs.paperless-ngx.com/setup/)推荐使用安装脚本，回答几个问题后启动 Docker 容器。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '安装脚本',
            '获取方式': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            '项目': 'Docker Compose',
            '获取方式': '手动配置模板，[分步说明](https://docs.paperless-ngx.com/setup/)',
          },
          {
            '项目': '官方网站',
            '获取方式': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            '项目': '源代码',
            '获取方式': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            '项目': '价格',
            '获取方式': '免费，由社区维护',
          },
        ],
        note: '需事先安装 Docker 和 Docker Compose；指南称 macOS 还需要 GNU sed 和 wget。指南建议运行前先检查脚本。没有桌面安装程序，需要使用终端。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**核心功能不需要语言模型。**',
        ],
        items: [
          '**OCR：** 把纯图片扫描件转为可搜索、可选中的文字，项目称支持 100 多种语言。',
          '**搜索：** 支持自动补全和相关度排序的全文搜索。',
          '**OCR 模板：** 在样本文档上划定区域，即可填写同类文档的字段。',
          '**[AI 功能](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)：** 建议标题、标签、寄件人、类型和日期，检索相似文档，并提供带来源链接的对话。',
          '**REST API** 便于接入自己的工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称，AI 关闭时数据留在你的服务器上，除非你另行选择。** [AI 文档](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)提醒：开启后，文档正文和元数据会发送到你配置的模型后端。',
          '若要完全本地运行，语言模型用 Ollama，向量嵌入用 `huggingface` 或 Ollama；嵌入模型首次使用时下载。使用托管接口会让文档离开服务器，还可能产生费用。可选的 Azure AI [远程 OCR](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) 默认关闭。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**有家用服务器或树莓派的用户**，希望文件可搜索；指南指出性能弱的设备上部分任务较慢。',
          '**需要按文档授权**、能维护 Docker 服务的小团队。',
          '**不适合**要求应用内加密或双击安装桌面软件的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '工具',
          '定位',
          '适合选它的情况',
        ],
        rows: [
          {
            '工具': '[Docspell](/zh/power-local-llm/docspell-review)',
            '定位': '带训练分类器的自托管文档管理系统',
            '适合选它的情况': '希望不依赖语言模型打标签',
          },
          {
            '工具': '[Paperwise](/zh/power-local-llm/paperwise-review)',
            '定位': '支持引用来源问答的文档库',
            '适合选它的情况': '最看重带页码引用的提问',
          },
          {
            '工具': '[Stirling PDF](/zh/power-local-llm/stirling-pdf-review)',
            '定位': '编辑、转换和 OCR 的 PDF 工具箱',
            '适合选它的情况': '目的是修改 PDF 而非归档',
          },
        ],
        note: 'Stirling PDF 仅在 OCR 上重合。许可和价格请查看各项目页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '运行需要 GPU 吗？',
            a: '核心系统不需要，指南称可在树莓派上运行。AI 功能使用的本地语言模型有自身的硬件要求。',
          },
          {
            q: '配合 Ollama 时用哪个模型？',
            a: '未指定时，配置参考给出的默认模型是 llama3.1，Ollama 嵌入模型是 embeddinggemma。',
          },
          {
            q: '不安装可以试用吗？',
            a: 'README 提供公开演示 demo.paperless-ngx.com，并要求不要上传机密文件。',
          },
          {
            q: 'AI 建议能自动应用吗？',
            a: '可以，工作流动作能不经复核直接应用；若错误的标签或日期有影响，请保留人工复核。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Paperless-ngx 适合想拥有自己的文档档案库、并愿意运行 Docker 服务的人。OCR、搜索和分类器无需语言模型即可完成日常归档，需要建议和对话时再接入 Ollama。关键在服务器：存储数据不加密，应放在自己掌控的设备上并做好备份。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Paperless-ngx 文档](https://docs.paperless-ngx.com)，官方网站。',
          '[README](https://github.com/paperless-ngx/paperless-ngx)，功能与安全说明。',
          '[AI 功能](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)与[配置参考](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md)。',
          '[3.6.3 版本](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)，2026年12月21日。',
          'GitHub [安全公告](https://github.com/paperless-ngx/paperless-ngx/security/advisories)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Docspell 评测](/zh/power-local-llm/docspell-review)：另一款自托管文档管理系统。',
          '[Paperwise 评测](/zh/power-local-llm/paperwise-review)：带引用的文档问答。',
          '[Ollama 评测](/zh/power-local-llm/ollama-review)：本地模型运行工具。',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'يخزّن Paperless-ngx مستنداتك بلا تشفير: خطّط لذلك',
    seoTitle: 'يخزّن Paperless-ngx مستنداتك بلا تشفير: خطّط لذلك',
    intro: 'Paperless-ngx نظام مجاني مستضاف ذاتيًا يحوّل الأوراق الممسوحة والملفات إلى أرشيف قابل للبحث بالتعرف الضوئي على الحروف، ويمكنه اختياريًا سؤال [نموذج لغوي محلي](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) عن اقتراحات وإجابات. ويحذّر [ملف README](https://github.com/paperless-ngx/paperless-ngx#important-note) من أن المستندات تُخزَّن دون تشفير. تستند هذه المراجعة إلى المستودع ووثائقه كما قُرئت في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Paperless-ngx أو اختباره.',
    metaDescription: 'يؤرشف Paperless-ngx مستنداتك الممسوحة على خادمك، مع ذكاء اصطناعي محلي اختياري عبر Ollama. ووفق README تُخزَّن البيانات بلا تشفير.',
    twitterDescription: 'Paperless-ngx أرشيف مستندات مجاني مستضاف ذاتيًا مع OCR. الملفات غير مشفرة وميزات الذكاء الاصطناعي معطّلة افتراضيًا.',
    audience: 'الأسر والفرق الصغيرة التي تريد أرشيفًا بلا ورق على خادمها الخاص وتحتاج إلى معرفة ما يحميه وما ترسله ميزات الذكاء الاصطناعي وكيفية تثبيته.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Paperless-ngx',
    targetKeywords: [
      'paperless-ngx',
      'مراجعة paperless-ngx',
      'paperless ngx ذكاء اصطناعي',
      'paperless ngx ollama',
      'paperless ngx تشفير',
      'تثبيت paperless ngx',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx نظام لإدارة المستندات برخصة GPL-3.0 يعمل على خادمك: يقرأ الممسوحات بالـ OCR ويصنّفها ويجعلها قابلة للبحث.** **ووفق المشروع فالمستندات غير مشفرة، لذا يجب أن يكون الجهاز الذي يحفظها موثوقًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Paperless-ngx آمن للمستندات الخاصة؟',
        answer: 'يتوقف ذلك على الخادم. يقول README إن المعلومات تُخزَّن نصًا صريحًا وإنه لا ينبغي تشغيل البرنامج على مضيف غير موثوق، ويوصي بخادم محلي في المنزل مع نسخ احتياطية.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة GPL-3.0.',
          'ميزات الذكاء الاصطناعي اختيارية ومعطّلة افتراضيًا.',
          'يُثبَّت عبر Docker، وسكربت يرشدك في الإعداد الأول.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت Paperless-ngx',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Paperless-ngx؟',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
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
            text: 'Paperless-ngx تطبيق ويب مستضاف ذاتيًا يمسح مستنداتك الورقية وملفاتك ويفهرسها ويؤرشفها.',
          },
          {
            type: 'plain-terms',
            text: 'تزوّده بالممسوحات أو ملفات PDF أو مرفقات البريد، فيقرأ النص ويقترح الوسوم والمرسلين ويتيح لك العثور على رسالة بعد سنوات من المتصفح.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3) الإصدار 3.6.3 في 21 ديسمبر 2026 وتغيّرت الشيفرة في 24 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'OCR: محرك Tesseract مفتوح المصدر على خادمك.',
          'الذكاء الاصطناعي المحلي: الاقتراحات ومحادثة المستندات تعمل مع Ollama أو واجهة متوافقة مع OpenAI.',
          'الجهة المطوّرة: مشروع مجتمعي خلف مشروعي Paperless وPaperless-ng.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Paperless-ngx',
        content: [
          '**حدّد مكان الأرشيف قبل أن تمسح أول مستند ضريبي.**',
        ],
        items: [
          'لا تشفير: يذكر [README](https://github.com/paperless-ngx/paperless-ngx#important-note) أن البيانات تُخزَّن نصًا صريحًا، وقد [أزال الإصدار 3 تشفير المستندات القديم](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md). احمِ القرص والنسخ الاحتياطية وتسجيل الدخول.',
          'الترقية: وفق [دليل الترحيل](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md) لا تُدعم الترقية إلى الإصدار 3 إلا من 2.20.15، وأصبح المفتاح السري إلزاميًا.',
          'الإصلاحات: ينشر GitHub [تنبيهات أمنية](https://github.com/paperless-ngx/paperless-ngx/security/advisories) مع الإصدارات المصحّحة، منها تنبيه من أكتوبر 2026 حول ظهور معلومات بين المستخدمين في تصنيف الذكاء الاصطناعي، أُصلح في 3.3.2.',
          'تطبيقات الهاتف: يقول المشروع إن تطبيقات الجوال وسطح المكتب من صنع المجتمع لا الفريق الأساسي.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Paperless-ngx أو اختباره.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'ما هو Paperless-ngx؟',
        content: [
          '**Paperless-ngx نظام إدارة مستندات يحوّل الأوراق إلى أرشيف إلكتروني قابل للبحث.** يقبل ملفات PDF والصور والنص العادي؛ وتحتاج مستندات Office والبريد إلى خدمة Apache Tika الاختيارية. تُحفظ الأصول دون تعديل إلى جانب نسخ PDF/A.',
          'يمكنه مراقبة مجلد والاستيراد من حسابات البريد ومنح عدة مستخدمين صلاحيات منفصلة وتشغيل مسارات عمل عند وصول مستند. ويتعلم مصنِّف مدمج الوسوم والمراسلين مما أرشفته، ويقول المشروع إن هذا الجزء لا يستخدم نموذجًا لغويًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يوصي [دليل التثبيت](https://docs.paperless-ngx.com/setup/) بسكربت يطرح بضعة أسئلة ثم يشغّل حاويات Docker.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'سكربت التثبيت',
            'كيفية الحصول عليه': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            'الخيار': 'Docker Compose',
            'كيفية الحصول عليه': 'قوالب للإعداد اليدوي، [خطوة بخطوة](https://docs.paperless-ngx.com/setup/)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني، يدعمه المجتمع',
          },
        ],
        note: 'يجب تثبيت Docker وDocker Compose أولًا، ويحتاج مستخدمو macOS أيضًا إلى GNU sed وwget بحسب الدليل. ويقترح الدليل فحص السكربت قبل تشغيله. لا يوجد مثبّت لسطح المكتب، فتوقّع استخدام الطرفية.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الوظائف الأساسية لا تحتاج إلى نموذج لغوي.**',
        ],
        items: [
          '**OCR:** نص قابل للبحث والتحديد من ممسوحات هي صور فقط، بأكثر من 100 لغة وفق المشروع.',
          '**البحث:** بحث في النص الكامل مع إكمال تلقائي وترتيب بحسب الصلة.',
          '**قوالب OCR:** مناطق ترسمها على مستند نموذجي تملأ الحقول في المستندات المشابهة.',
          '**[ميزات الذكاء الاصطناعي](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** اقتراح العنوان والوسوم والمرسل والنوع والتواريخ، واسترجاع مستندات مشابهة، ومحادثة بروابط إلى المصادر.',
          '**واجهة REST** لأدواتك الخاصة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع تعطيل الذكاء الاصطناعي يقول المشروع إن بياناتك تبقى على خادمك ما لم تختر غير ذلك.** وتحذّر [وثائق الذكاء الاصطناعي](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) من أن تفعيله يرسل نص المستندات وبياناتها الوصفية إلى خلفية النموذج التي تضبطها.',
          'للتشغيل المحلي بالكامل استخدم Ollama للنموذج اللغوي و`huggingface` أو Ollama للتضمينات؛ ويُنزَّل نموذج التضمين عند أول استخدام. أما الواجهة المستضافة فتُخرج المستندات من خادمك وقد تكلّف مالًا. ووضع [OCR عن بُعد](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md) الاختياري عبر Azure AI معطّل افتراضيًا.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو المنازل ممن لديهم خادم أو Raspberry Pi** ويريدون البحث في أوراقهم؛ ويشير الدليل إلى أن بعض المهام بطيئة على العتاد الضعيف.',
          '**الفرق الصغيرة** التي تحتاج صلاحيات لكل مستند وتستطيع صيانة خدمة Docker.',
          '**لا يناسبك** إن كنت تشترط تشفيرًا داخل التطبيق أو برنامج سطح مكتب يُثبَّت بنقرتين.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اختره عندما',
        ],
        rows: [
          {
            'الأداة': '[Docspell](/ar/power-local-llm/docspell-review)',
            'ما هي': 'إدارة مستندات مستضافة ذاتيًا مع مصنِّف مدرَّب',
            'اختره عندما': 'تفضّل الوسم دون نموذج لغوي',
          },
          {
            'الأداة': '[Paperwise](/ar/power-local-llm/paperwise-review)',
            'ما هي': 'أرشيف مستندات بإجابات موثّقة',
            'اختره عندما': 'أولويتك الأسئلة مع ذكر الصفحات',
          },
          {
            'الأداة': '[Stirling PDF](/ar/power-local-llm/stirling-pdf-review)',
            'ما هي': 'مجموعة أدوات PDF للتحرير والتحويل وOCR',
            'اختره عندما': 'تريد تعديل ملفات PDF لا أرشفتها',
          },
        ],
        note: 'يتقاطع Stirling PDF في OCR فقط. تحقّق من الرخصة والسعر في صفحات كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج Paperless-ngx إلى GPU؟',
            a: 'ليس للنظام الأساسي: يذكر الدليل أنه يعمل على Raspberry Pi. أما النموذج اللغوي المحلي لميزات الذكاء الاصطناعي فله متطلباته.',
          },
          {
            q: 'أي نموذج يستخدم مع Ollama؟',
            a: 'إن لم تحدّد نموذجًا، يذكر مرجع الإعدادات llama3.1 للنموذج وembeddinggemma لتضمينات Ollama.',
          },
          {
            q: 'هل يمكن تجربته دون تثبيت؟',
            a: 'يشير README إلى عرض تجريبي عام على demo.paperless-ngx.com ويطلب عدم رفع مستندات سرية.',
          },
          {
            q: 'هل تُطبَّق اقتراحات الذكاء الاصطناعي تلقائيًا؟',
            a: 'نعم، يمكن لإجراء في مسار العمل تطبيقها دون مراجعة؛ أبقِ المراجعة اليدوية إن كان الخطأ في وسم أو تاريخ مؤثرًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Paperless-ngx من يريد أرشيف مستندات خاصًا به ومستعدًا لتشغيل خدمة Docker. يكفي OCR والبحث والمصنِّف للأرشفة اليومية دون نموذج لغوي، ويمكن إضافة Ollama للاقتراحات والمحادثة. الشرط هو الخادم: ما دامت البيانات المخزنة غير مشفرة فضعه على عتاد تتحكم فيه مع نسخ احتياطية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[وثائق Paperless-ngx](https://docs.paperless-ngx.com)، الموقع الرسمي.',
          '[ملف README](https://github.com/paperless-ngx/paperless-ngx)، الوظائف والتنبيه الأمني.',
          '[ميزات الذكاء الاصطناعي](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md) و[مرجع الإعدادات](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[الإصدار 3.6.3](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)، 21 ديسمبر 2026.',
          '[التنبيهات الأمنية](https://github.com/paperless-ngx/paperless-ngx/security/advisories) على GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Docspell](/ar/power-local-llm/docspell-review)، نظام آخر مستضاف ذاتيًا لإدارة المستندات.',
          '[مراجعة Paperwise](/ar/power-local-llm/paperwise-review)، إجابات موثّقة عن المستندات.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review)، مشغّل النموذج المحلي.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Paperless-ngx는 문서를 암호화하지 않고 저장합니다',
    seoTitle: 'Paperless-ngx는 문서를 암호화하지 않고 저장합니다',
    intro: 'Paperless-ngx는 스캔한 종이와 파일을 OCR로 검색 가능한 보관함으로 만드는 무료 셀프 호스팅 시스템이며, 원하면 [로컬 언어 모델](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)에 제안과 답변을 요청할 수 있습니다. [README](https://github.com/paperless-ngx/paperless-ngx#important-note)는 문서가 암호화 없이 저장된다고 경고합니다. 이 리뷰는 2026년 12월 25일에 읽은 저장소와 문서를 바탕으로 하며, PromptQuorum은 Paperless-ngx를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Paperless-ngx는 내 서버에서 스캔 문서를 보관하고 Ollama로 로컬 AI도 사용할 수 있습니다. README에 따르면 데이터는 암호화되지 않습니다.',
    twitterDescription: 'Paperless-ngx는 OCR을 갖춘 무료 셀프 호스팅 문서 보관함입니다. 파일은 암호화되지 않으며 AI 기능은 기본으로 꺼져 있습니다.',
    audience: '내 서버에 종이 없는 보관함을 만들고 싶고, 무엇이 보호되는지, AI 기능이 무엇을 보내는지, 설치 방법을 알아야 하는 가정과 소규모 팀.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperless-ngx 리뷰',
    targetKeywords: [
      'paperless-ngx',
      'paperless-ngx 리뷰',
      'paperless ngx ai',
      'paperless ngx ollama',
      'paperless ngx 암호화',
      'paperless ngx 설치',
    ],
    current_models_mentioned: [
      'Llama',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi',
    ],
    leadAnswerBlock: '**Paperless-ngx는 내 서버에서 실행하는 GPL-3.0 문서 관리 시스템으로, OCR로 스캔을 읽고 분류해 검색할 수 있게 합니다.** **프로젝트 설명에 따르면 문서는 암호화되지 않으므로 믿을 수 있는 기기에 두어야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Paperless-ngx는 개인 문서를 맡겨도 안전합니까?',
        answer: '서버에 달려 있습니다. README에 따르면 정보는 평문으로 저장되며 신뢰할 수 없는 호스트에서 실행해서는 안 됩니다. 집의 로컬 서버에 백업과 함께 운영할 것을 권장합니다.',
        bullets: [
          'GPL-3.0 무료 오픈소스입니다.',
          'AI 기능은 선택 사항이며 기본으로 꺼져 있습니다.',
          'Docker로 설치하며 스크립트가 첫 설정을 안내합니다.',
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
        label: 'Paperless-ngx 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperless-ngx란 무엇인가',
        anchor: 'what-is-paperless-ngx',
      },
      {
        label: '다운로드 및 설치',
        anchor: 'get-it',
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
        label: '누구에게 맞는가',
        anchor: 'who-should-use',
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
            text: 'Paperless-ngx는 종이 문서와 파일을 스캔, 색인, 보관하는 셀프 호스팅 웹 애플리케이션입니다.',
          },
          {
            type: 'plain-terms',
            text: '스캔, PDF, 메일 첨부를 넣으면 본문을 읽고 태그와 발신자를 제안하며, 몇 년 뒤에도 브라우저에서 편지를 찾을 수 있습니다.',
          },
        ],
        items: [
          '유지보수: 3.6.3 버전이 2026년 12월 21일에 [출시](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3)되었고 2026년 12월 24일에도 코드가 바뀌어, 방치 경고는 해당하지 않습니다.',
          'OCR: 오픈소스 Tesseract 엔진이 내 서버에서 동작합니다.',
          '로컬 AI: 제안과 문서 채팅은 Ollama 또는 OpenAI 호환 API로 작동합니다.',
          '제작: Paperless와 Paperless-ng를 잇는 커뮤니티 프로젝트입니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Paperless-ngx 설치 전에 확인할 점',
        content: [
          '**첫 세금 서류를 스캔하기 전에 보관 위치부터 정하십시오.**',
        ],
        items: [
          '암호화 없음: [README](https://github.com/paperless-ngx/paperless-ngx#important-note)는 데이터가 평문으로 저장된다고 밝히며, 버전 3에서는 [이전의 문서 암호화가 제거](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)되었습니다. 디스크, 백업, 로그인을 보호하십시오.',
          '업그레이드: [마이그레이션 안내](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/migration-v3.md)에 따르면 버전 3은 2.20.15에서만 올릴 수 있고 비밀 키가 필수입니다.',
          '보안 수정: GitHub에는 수정 버전이 표시된 [보안 권고](https://github.com/paperless-ngx/paperless-ngx/security/advisories)가 있으며, AI 분류에서 사용자 간 정보가 노출되던 2026년 10월 건은 3.3.2에서 수정되었습니다.',
          '휴대폰 앱: 프로젝트는 모바일·데스크톱 앱이 핵심 팀이 아니라 커뮤니티 제작이라고 설명합니다.',
        ],
        note: '자료 확인일은 2026년 12월 25일이며, PromptQuorum은 Paperless-ngx를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-paperless-ngx',
        title: 'Paperless-ngx란 무엇인가',
        content: [
          '**Paperless-ngx는 종이 문서를 검색 가능한 온라인 보관함으로 바꾸는 문서 관리 시스템입니다.** PDF, 이미지, 텍스트를 받으며 Office 문서와 이메일에는 선택 서비스인 Apache Tika가 필요합니다. 원본은 그대로 두고 PDF/A 사본과 함께 보관합니다.',
          '폴더 감시, 메일 계정 가져오기, 사용자별 권한, 문서 도착 시 워크플로를 지원합니다. 내장 분류기는 이미 정리한 문서에서 태그와 거래처를 학습하며, 프로젝트는 이 부분에 언어 모델을 쓰지 않는다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**[설치 안내](https://docs.paperless-ngx.com/setup/)는 몇 가지 질문 후 Docker 컨테이너를 실행하는 설치 스크립트를 권장합니다.**',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '설치 스크립트',
            '얻는 방법': '`bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"`',
          },
          {
            '항목': 'Docker Compose',
            '얻는 방법': '수동 설정용 템플릿, [단계별 안내](https://docs.paperless-ngx.com/setup/)',
          },
          {
            '항목': '웹사이트',
            '얻는 방법': '[docs.paperless-ngx.com](https://docs.paperless-ngx.com)',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx), GPL-3.0',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료, 커뮤니티 운영',
          },
        ],
        note: '먼저 Docker와 Docker Compose를 설치해야 하며, 안내에 따르면 macOS는 GNU sed와 wget도 필요합니다. 안내는 실행 전에 스크립트를 확인하라고 권합니다. 데스크톱 설치 프로그램은 없으므로 터미널 사용을 전제로 하십시오.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**핵심 기능은 언어 모델 없이 작동합니다.**',
        ],
        items: [
          '**OCR:** 이미지뿐인 스캔에서 검색·선택 가능한 텍스트를 만들며, 프로젝트는 100개 이상의 언어를 지원한다고 합니다.',
          '**검색:** 자동 완성과 관련도 정렬을 갖춘 전문 검색.',
          '**OCR 템플릿:** 견본 문서에 영역을 그리면 비슷한 문서의 항목이 채워집니다.',
          '**[AI 기능](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md):** 제목, 태그, 발신자, 유형, 날짜 제안, 유사 문서 검색, 출처 링크가 있는 채팅.',
          '**REST API**로 자체 도구를 연결합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**AI 기능이 꺼져 있으면 사용자가 따로 선택하지 않는 한 데이터는 서버에 남는다고 프로젝트는 설명합니다.** [AI 문서](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)는 켜는 순간 문서 본문과 메타데이터가 설정한 모델 백엔드로 전송된다고 경고합니다.',
          '완전히 로컬로 쓰려면 언어 모델은 Ollama, 임베딩은 `huggingface` 또는 Ollama를 지정하십시오. 임베딩 모델은 처음 사용할 때 내려받습니다. 호스팅 API를 쓰면 문서가 서버 밖으로 나가고 비용이 들 수 있습니다. Azure AI를 쓰는 선택적 [원격 OCR](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md)은 기본으로 꺼져 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞는가',
        items: [
          '**서버나 Raspberry Pi가 있는 가정**에서 서류를 검색하고 싶은 분. 안내에 따르면 성능이 낮은 기기에서는 일부 작업이 느립니다.',
          '**문서별 권한이 필요하고** Docker 서비스를 관리할 수 있는 소규모 팀.',
          '**맞지 않는 경우:** 앱 내부 암호화나 더블클릭 설치 데스크톱 앱을 원하는 분.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '어떤 도구인가',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[Docspell](/ko/power-local-llm/docspell-review)',
            '어떤 도구인가': '학습형 분류기를 갖춘 셀프 호스팅 문서 관리',
            '이럴 때 선택': '언어 모델 없이 태그를 붙이고 싶을 때',
          },
          {
            '도구': '[Paperwise](/ko/power-local-llm/paperwise-review)',
            '어떤 도구인가': '출처가 달린 답변을 주는 문서 보관함',
            '이럴 때 선택': '페이지 인용 질문이 가장 중요할 때',
          },
          {
            '도구': '[Stirling PDF](/ko/power-local-llm/stirling-pdf-review)',
            '어떤 도구인가': '편집·변환·OCR용 PDF 도구 모음',
            '이럴 때 선택': '보관이 아니라 PDF 수정이 목적일 때',
          },
        ],
        note: 'Stirling PDF는 OCR에서만 겹칩니다. 라이선스와 가격은 각 프로젝트 페이지에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Paperless-ngx에 GPU가 필요합니까?',
            a: '핵심 시스템에는 필요 없으며, 안내에 따르면 Raspberry Pi에서도 실행됩니다. AI 기능용 로컬 언어 모델은 별도 사양이 필요합니다.',
          },
          {
            q: 'Ollama에서는 어떤 모델을 씁니까?',
            a: '지정하지 않으면 설정 문서상 모델은 llama3.1, Ollama 임베딩은 embeddinggemma입니다.',
          },
          {
            q: '설치하지 않고 써 볼 수 있습니까?',
            a: 'README에 공개 데모 demo.paperless-ngx.com이 안내되어 있으며, 기밀 문서는 올리지 말라고 요청합니다.',
          },
          {
            q: 'AI 제안을 자동 적용할 수 있습니까?',
            a: '예, 워크플로 동작으로 검토 없이 적용할 수 있습니다. 잘못된 태그나 날짜가 문제된다면 수동 검토를 남기십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Paperless-ngx는 자신만의 문서 보관함을 원하고 Docker 서비스를 운영할 수 있는 분에게 맞습니다. OCR, 검색, 분류기만으로 일상 정리가 가능하며 제안과 채팅이 필요하면 Ollama를 더하면 됩니다. 조건은 서버입니다. 저장 데이터가 암호화되지 않으므로 직접 관리하는 장비에 두고 백업하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Paperless-ngx 문서](https://docs.paperless-ngx.com), 공식 웹사이트.',
          '[README](https://github.com/paperless-ngx/paperless-ngx), 기능과 보안 안내.',
          '[AI 기능](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/ai.md)과 [설정 문서](https://github.com/paperless-ngx/paperless-ngx/blob/main/docs/configuration.md).',
          '[3.6.3 릴리스](https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3), 2026년 12월 21일.',
          'GitHub [보안 권고](https://github.com/paperless-ngx/paperless-ngx/security/advisories).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Docspell 리뷰](/ko/power-local-llm/docspell-review), 또 다른 셀프 호스팅 문서 관리 도구.',
          '[Paperwise 리뷰](/ko/power-local-llm/paperwise-review), 출처가 달린 문서 답변.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review), 로컬 모델 실행 도구.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
