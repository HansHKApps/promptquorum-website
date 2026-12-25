// Paperwise Review: self-hosted PDF management and document Q&A
// Slug: paperwise-review
// Companion to: docspell-review, kotaemon-review, docsgpt-review
// Sources (all read 2026-12-25, no hands-on testing): paperwise.dev and its docs, the GitHub repo zellux/paperwise at tag v0.10.2
// (README, docker-compose.yml, parsing.py, parsing_support.py, llm_preferences.py, layout.html, upload.html), releases and open issues.
// The 3-page limit is read from the source code, not measured. Fact file: docs/name-search-facts/paperwise.md. No founder badge.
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
    originalSource: 'https://paperwise.dev',
    nugget: {
      angle: 'local OCR reads only 3 pages',
      fact: 'In the v0.10.2 source, the local Tesseract path renders at most three pages of a PDF (first, second and last), and the default OCR engine is the LLM one, not Tesseract.',
      sourceUrl: 'https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py',
      readDate: '2026-12-25',
    },
    theme: 'RAG & Document Chat',
    title: 'Paperwise Review: Local OCR Reads Only 3 Pages per PDF',
    seoTitle: 'Paperwise Review: Local OCR Reads Only 3 Pages per PDF',
    intro: '[Paperwise](https://paperwise.dev) is a self-hosted web app that reads, tags and answers questions about your PDFs and other documents. This review is based on the official site, its documentation and the source code of version 0.10.2 (27 November 2026), read on 25 December 2026; PromptQuorum has not installed or tested Paperwise.',
    metaDescription: 'Paperwise is a self-hosted PDF archive with cited answers. Its default OCR setting is the model, not Tesseract. Setup, limits and privacy checks.',
    twitterDescription: 'Paperwise review: in v0.10.2 local Tesseract OCR reads three pages per PDF, and the default OCR engine is the language model.',
    audience: 'People who want to keep scans, statements and contracts in a self-hosted archive and need to know what really stays on their machine before they upload.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperwise review',
    targetKeywords: [
      'paperwise review',
      'paperwise dev',
      'paperwise self hosted',
      'paperwise ocr',
      'paperwise ollama',
      'paperwise document management',
      'self hosted pdf chat',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise is a self-hosted document archive with OCR, automatic tagging and cited answers, for people who can run Docker.** **In version 0.10.2, its local Tesseract OCR reads at most three pages of each PDF, according to our reading of the source code.**',
    quickAnswerTop: {
      en: {
        question: 'Do my documents stay on my own machine with Paperwise?',
        answer: 'Only if the model connections you assign run on your own hardware: the OCR setting starts on the language model, and extraction and answers need a model too.',
        bullets: [
          'With an OpenAI or Gemini connection, document content goes to that provider.',
          'Ollama, LM Studio and llama.cpp are reachable through the custom OpenAI-compatible connection.',
          'The project site says the app has no telemetry.',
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
        label: 'Before You Install Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Paperwise?',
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
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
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
            text: 'Paperwise is a self-hosted web app that turns a pile of documents into a tagged, searchable archive you can question.',
          },
          {
            type: 'plain-terms',
            text: 'You run it in Docker, upload files, and a language model you choose extracts the details and answers questions with page references.',
          },
        ],
        items: [
          'Maintenance: version 0.10.2 is dated 27 November 2026, so the project was updated within the last three months.',
          'Licence: the website states MIT, while the repository holds no LICENSE file for the app itself.',
          'Setup: a Docker Compose stack with an API service, a worker, Redis and PostgreSQL.',
          'Models: separate choices for OCR, metadata extraction and question answering.',
          'Mobile: the server speaks enough of the Paperless API for the Paperless Mobile app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the project site, documentation and source code, read on 25 December 2026. PromptQuorum has not installed or run Paperwise, so OCR quality, answer quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Paperwise',
        content: '**The home page leads with local OCR and files that never leave the box; check these points first.**',
        items: [
          'Not said up front: the [parsing code](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) calls Tesseract on at most three pages per PDF, and the [page selection](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) picks pages 1, 2 and the last one. In that mode the search index is built from that text.',
          'Default setting: the [preference code](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) sets the OCR engine to the language model. That path also renders at most three pages as images. With the auto switch off, PDFs with a good text layer are still indexed from the extracted text.',
          'Known gaps: the home page mentions pointing Paperwise at a folder to watch, but we found no folder-watching code in version 0.10.2. Two-factor login and single sign-on are open feature requests (issues 34 and 33).',
          'Be careful: account sign-up is open unless you set PAPERWISE_DISABLE_SIGNUP, and the [web page template](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) loads fonts from Google Fonts, so your browser contacts Google.',
          'Alternatives: [Docspell](/power-local-llm/docspell-review) for filing without a language model, [Kotaemon](/power-local-llm/kotaemon-review) for chat over documents.',
          'What this page adds: the OCR page limit, the default engine and the privacy settings in one place.',
        ],
        note: 'Read on 25 December 2026 in the source code of version 0.10.2; a later release may change these points.',
      },
      overview: {
        id: 'what-is',
        title: 'What Is Paperwise?',
        content: [
          '**Paperwise is a document platform with public source code that runs OCR and text extraction, sorts documents by type, correspondent, date and tags, and answers questions with citations.** The GitHub account behind it is [zellux](https://github.com/zellux).',
          'The project positions it for private paperwork such as bills, insurance letters, tax notices and contracts. Uploads cover PDF, plain text, Markdown, Office and OpenDocument files, CSV and common image formats.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Paperwise is installed with Docker Compose; the project publishes a container image and no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'How to get it': '[Getting started guide](https://paperwise.dev/docs/getting-started/)',
          },
          {
            Option: 'From source',
            'How to get it': '[Repository](https://github.com/zellux/paperwise), then make setup and make dev-up',
          },
          {
            Option: 'Website',
            'How to get it': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found on the website',
          },
          {
            Option: 'Price',
            'How to get it': 'No paid plan listed; cloud models bill you',
          },
        ],
        note: 'Version reviewed: 0.10.2, the last upstream update, dated 27 November 2026. Replace the example secret in the compose file before the first start.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need Docker Engine or Docker Desktop with Compose, plus a model connection for extraction and answers.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Runtime',
            'What the sources say': 'Docker with Compose',
          },
          {
            Item: 'Services',
            'What the sources say': 'API, worker, Redis 7, PostgreSQL 16',
          },
          {
            Item: 'Model',
            'What the sources say': 'OpenAI, Gemini or custom endpoint',
          },
          {
            Item: 'Local OCR',
            'What the sources say': 'Tesseract and pdftoppm, both in the image',
          },
          {
            Item: 'RAM and GPU',
            'What the sources say': 'No minimum published',
          },
        ],
        note: 'The [model guide](https://paperwise.dev/docs/model-config/) reports users running qwen3:8b for extraction and answers and minicpm-v for OCR through Ollama. Inside Docker, use host.docker.internal rather than localhost to reach a model server on the host.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**What leaves your machine depends on the connections you assign.** With a hosted provider, page images or extracted text go to that provider. With Tesseract for OCR and a model server on your own hardware, those steps stay local.',
          'Documents and records are stored in PostgreSQL and a local data volume. The README says deletion is permanent, with no trash, and asks you to back up both volumes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points come from the documentation and code. PromptQuorum has not inspected the network traffic of a running instance.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**All items below are stated by the project and were not tested.**',
        ],
        items: [
          '**Grounded Q&A.** Answers come with page-level citations.',
          '**Own taxonomy.** You can refine the categories used to sort documents.',
          '**Task routing.** A small model can extract details while a stronger one answers questions.',
          '**Auto switch.** Local OCR is tried first; if the result passes a quality check, it replaces the text, with the same three-page limit.',
          '**Folder upload.** The upload page lets you choose a whole folder at once.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Self-hosters** who want cited answers over their paperwork and already run a model server.',
          '**Households** with mostly text-based PDFs, such as downloaded statements and invoices.',
          '**Paperless Mobile users** who want to try a different back end for core browsing and upload.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Long scans with local OCR.** With the three-page limit, check a multi-page scan before relying on search.',
          '**Languages other than English with Tesseract.** The code passes no language option to Tesseract.',
          '**OCR and answer quality.** No benchmark is published and we ran none.',
          '**Licence text.** The README points to a LICENSE file that the repository does not contain.',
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
            App: '[Docspell](/power-local-llm/docspell-review)',
            Platforms: 'Self-hosted, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Files and tags documents with a trained classifier',
          },
          {
            App: '[Kotaemon](/power-local-llm/kotaemon-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Document chat interface and RAG framework',
          },
          {
            App: '[DocsGPT](/power-local-llm/docsgpt-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Knowledge assistant with an optional cloud plan',
          },
        ],
        note: 'Check each project\'s current licence and limits; none was tested against Paperwise.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Paperwise run fully offline?',
            a: 'The documentation describes local Tesseract and self-hosted model servers, but we did not test a setup with the network disconnected. The web pages also request fonts from Google.',
          },
          {
            q: 'Does Paperwise work with Paperless Mobile?',
            a: 'Yes, for core workflows such as browsing, searching, filtering and uploading, according to the README. It is not the complete Paperless-ngx API.',
          },
          {
            q: 'Which model should I start with for local use?',
            a: 'The project lists user-reported Ollama models under Requirements above and calls them starting points, not the only supported ones.',
          },
          {
            q: 'Can I pin a version?',
            a: 'The getting started guide shows a version tag in place of latest on the container image, which stops updates from arriving unannounced.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Paperwise is a focused, actively updated archive for people who are comfortable with Docker and want cited answers over their own paperwork. The catch for privacy-minded users is that the fully local OCR route reads only three pages per PDF in version 0.10.2, while the default route uses whatever model you connect. It suits collections of text-based PDFs; for long scans, test with your own files or choose a tool that processes every page.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[paperwise.dev](https://paperwise.dev), project site, read 25 December 2026.',
          '[Getting started](https://paperwise.dev/docs/getting-started/) and [model configuration](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, compose file and releases.',
          '[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [page selection](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [preferences](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) and [web template](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) at version 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Docspell Review](/power-local-llm/docspell-review): self-hosted document management with OCR.',
          '[Kotaemon Review](/power-local-llm/kotaemon-review): chat with your documents in the browser.',
          '[DocsGPT Review](/power-local-llm/docsgpt-review): a self-hosted knowledge assistant.',
          '[Local AI Software Directory](/directory): all listed tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Paperwise Review: Local OCR Reads Only 3 Pages per PDF',
      description: 'Paperwise is a self-hosted PDF archive with cited answers. Its default OCR setting is the model, not Tesseract. Setup, limits and privacy checks.',
      url: 'https://www.promptquorum.com/power-local-llm/paperwise-review',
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
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want to self-host a searchable document archive',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Paperwise',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/paperwise-review',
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
          name: 'Paperwise Review',
          item: 'https://www.promptquorum.com/power-local-llm/paperwise-review',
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
    title: 'Paperwise-Rezension: Lokale OCR liest nur 3 Seiten',
    seoTitle: 'Paperwise-Rezension: Lokale OCR liest nur 3 PDF-Seiten',
    intro: '[Paperwise](https://paperwise.dev) ist eine selbst gehostete Web-App, die PDFs und andere Dokumente liest, verschlagwortet und Fragen dazu beantwortet. Diese Rezension stützt sich auf die offizielle Website, die Dokumentation und den Quellcode von Version 0.10.2 (27. November 2026), gelesen am 25. Dezember 2026; PromptQuorum hat Paperwise weder installiert noch getestet.',
    metaDescription: 'Paperwise ist ein selbst gehostetes PDF-Archiv mit belegten Antworten. Voreingestellt liest das Modell, nicht Tesseract. Einrichtung, Grenzen, Datenschutz.',
    twitterDescription: 'Paperwise: In Version 0.10.2 liest die lokale Tesseract-OCR drei Seiten je PDF, und voreingestellt ist das Sprachmodell.',
    audience: 'Für alle, die Scans, Kontoauszüge und Verträge in einem selbst gehosteten Archiv ablegen möchten und vorher wissen müssen, was wirklich auf dem eigenen Rechner bleibt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperwise Rezension',
    targetKeywords: [
      'paperwise rezension',
      'paperwise selbst hosten',
      'paperwise ocr',
      'paperwise ollama',
      'dokumentenmanagement lokale ki',
      'paperwise docker',
      'pdf archiv selbst gehostet',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise ist ein selbst gehostetes Dokumentenarchiv mit OCR, automatischer Verschlagwortung und belegten Antworten für alle, die Docker betreiben können.** **Nach unserer Lektüre des Quellcodes liest die lokale Tesseract-OCR in Version 0.10.2 höchstens drei Seiten je PDF.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben meine Dokumente mit Paperwise auf meinem Rechner?',
        answer: 'Nur wenn die zugewiesenen Modellverbindungen auf eigener Hardware laufen: Die OCR-Einstellung steht zunächst auf dem Sprachmodell, und auch Auslese und Antworten brauchen ein Modell.',
        bullets: [
          'Mit einer OpenAI- oder Gemini-Verbindung gehen Dokumentinhalte an diesen Anbieter.',
          'Ollama, LM Studio und llama.cpp sind über die eigene OpenAI-kompatible Verbindung erreichbar.',
          'Laut Projektwebsite enthält die App keine Telemetrie.',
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
        label: 'Vor der Installation von Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Paperwise?',
        anchor: 'what-is',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Funktionen laut Projekt',
        anchor: 'key-features',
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
            text: 'Paperwise ist eine selbst gehostete Web-App, die aus einem Dokumentenstapel ein verschlagwortetes, durchsuchbares Archiv macht, das Sie befragen können.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben die App in Docker, laden Dateien hoch, und ein selbst gewähltes Sprachmodell liest die Angaben aus und antwortet mit Seitenverweisen.',
          },
        ],
        items: [
          'Pflege: Version 0.10.2 trägt das Datum 27. November 2026, das Projekt wurde also in den letzten drei Monaten aktualisiert.',
          'Lizenz: Die Website nennt MIT, das Repository enthält jedoch keine LICENSE-Datei für die App selbst.',
          'Aufbau: ein Docker-Compose-Stack mit API-Dienst, Worker, Redis und PostgreSQL.',
          'Modelle: getrennte Auswahl für OCR, Metadaten und Fragen.',
          'Mobil: Der Server bedient die Paperless-API so weit, dass die App Paperless Mobile funktioniert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf Projektwebsite, Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat Paperwise nicht installiert oder ausgeführt; OCR-Qualität, Antwortqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Paperwise',
        content: '**Die Startseite stellt lokale OCR und Dateien, die den Rechner nicht verlassen, in den Vordergrund. Prüfen Sie zuerst diese Punkte.**',
        items: [
          'Nicht vorab genannt: Der [Code zur Texterkennung](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) ruft Tesseract für höchstens drei Seiten je PDF auf, und die [Seitenauswahl](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) nimmt Seite 1, Seite 2 und die letzte. In diesem Modus entsteht der Suchindex aus diesem Text.',
          'Voreinstellung: Der [Einstellungscode](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) setzt die OCR auf das Sprachmodell. Auch dieser Weg rendert höchstens drei Seiten als Bilder. Bei ausgeschaltetem Auto Switch werden PDFs mit brauchbarer Textebene weiterhin aus dem ausgelesenen Text indexiert.',
          'Bekannte Lücken: Die Startseite erwähnt einen überwachten Ordner, in Version 0.10.2 fanden wir aber keinen Code dafür. Zwei-Faktor-Anmeldung und Single Sign-on sind offene Funktionswünsche (Issues 34 und 33).',
          'Vorsicht: Die Registrierung ist offen, solange PAPERWISE_DISABLE_SIGNUP nicht gesetzt ist, und die [Seitenvorlage](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) lädt Schriften von Google Fonts, Ihr Browser kontaktiert also Google.',
          'Alternativen: [Docspell](/de/power-local-llm/docspell-review) für die Ablage ohne Sprachmodell, [Kotaemon](/de/power-local-llm/kotaemon-review) für den Chat über Dokumente.',
          'Was diese Seite ergänzt: die OCR-Seitengrenze, die Voreinstellung und die Datenschutzpunkte an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026 im Quellcode von Version 0.10.2; eine spätere Version kann diese Punkte ändern.',
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Paperwise?',
        content: [
          '**Paperwise ist eine quelloffen veröffentlichte Dokumentenplattform, die OCR und Textauslese ausführt, Dokumente nach Art, Absender, Datum und Tags sortiert und Fragen mit Quellenangaben beantwortet.** Dahinter steht das GitHub-Konto [zellux](https://github.com/zellux).',
          'Das Projekt richtet sich an private Unterlagen wie Rechnungen, Versicherungsschreiben, Steuerbescheide und Verträge. Hochladen lassen sich PDF, Text, Markdown, Office- und OpenDocument-Dateien, CSV und gängige Bildformate.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Paperwise wird mit Docker Compose installiert; das Projekt veröffentlicht ein Container-Image und keinen Desktop-Installer.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Docker Compose',
            'So erhalten Sie es': '[Anleitung zum Einstieg](https://paperwise.dev/docs/getting-started/)',
          },
          {
            Weg: 'Aus dem Quellcode',
            'So erhalten Sie es': '[Repository](https://github.com/zellux/paperwise), dann make setup und make dev-up',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine eigene Seite auf der Website gefunden',
          },
          {
            Weg: 'Preis',
            'So erhalten Sie es': 'Kein Bezahltarif genannt; Cloud-Modelle rechnen ab',
          },
        ],
        note: 'Geprüfte Version: 0.10.2, die letzte Aktualisierung des Projekts vom 27. November 2026. Ersetzen Sie das Beispiel-Secret in der Compose-Datei vor dem ersten Start.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Sie brauchen Docker Engine oder Docker Desktop mit Compose sowie eine Modellverbindung für Auslese und Antworten.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Laufzeit',
            'Angaben der Quellen': 'Docker mit Compose',
          },
          {
            Punkt: 'Dienste',
            'Angaben der Quellen': 'API, Worker, Redis 7, PostgreSQL 16',
          },
          {
            Punkt: 'Modell',
            'Angaben der Quellen': 'OpenAI, Gemini oder eigener Endpunkt',
          },
          {
            Punkt: 'Lokale OCR',
            'Angaben der Quellen': 'Tesseract und pdftoppm, im Image enthalten',
          },
          {
            Punkt: 'RAM und GPU',
            'Angaben der Quellen': 'Kein Minimum veröffentlicht',
          },
        ],
        note: 'Die [Modellanleitung](https://paperwise.dev/docs/model-config/) berichtet von Nutzern, die qwen3:8b für Auslese und Antworten und minicpm-v für OCR über Ollama verwenden. In Docker erreichen Sie einen Modellserver des Hosts über host.docker.internal statt localhost.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Was Ihren Rechner verlässt, hängt von den zugewiesenen Verbindungen ab.** Bei einem gehosteten Anbieter gehen Seitenbilder oder Texte dorthin. Mit Tesseract für die OCR und einem Modellserver auf eigener Hardware bleiben diese Schritte lokal.',
          'Dokumente und Datensätze liegen in PostgreSQL und einem lokalen Datenvolume. Laut README ist Löschen endgültig, ohne Papierkorb; sichern Sie beide Volumes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben stammen aus Dokumentation und Code. PromptQuorum hat den Netzwerkverkehr einer laufenden Instanz nicht untersucht.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Alle folgenden Punkte sind Angaben des Projekts und wurden nicht getestet.**',
        ],
        items: [
          '**Belegte Antworten.** Antworten nennen die Seiten, auf die sie sich stützen.',
          '**Eigene Ordnung.** Die Kategorien zum Sortieren lassen sich anpassen.',
          '**Aufgabenverteilung.** Ein kleines Modell kann auslesen, ein stärkeres antworten.',
          '**Auto Switch.** Zuerst läuft die lokale OCR; besteht das Ergebnis eine Qualitätsprüfung, ersetzt es den Text, mit derselben Drei-Seiten-Grenze.',
          '**Ordner-Upload.** Auf der Upload-Seite lässt sich ein ganzer Ordner wählen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Selbst-Hoster**, die belegte Antworten zu ihren Unterlagen wollen und schon einen Modellserver betreiben.',
          '**Haushalte** mit überwiegend textbasierten PDFs wie heruntergeladenen Auszügen und Rechnungen.',
          '**Nutzer von Paperless Mobile**, die für Blättern und Hochladen ein anderes Backend probieren möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Lange Scans mit lokaler OCR.** Prüfen Sie wegen der Drei-Seiten-Grenze einen mehrseitigen Scan, bevor Sie sich auf die Suche verlassen.',
          '**Andere Sprachen als Englisch mit Tesseract.** Der Code übergibt Tesseract keine Sprachoption; testen Sie deutsche Scans mit Umlauten vorab.',
          '**Qualität von OCR und Antworten.** Ein Benchmark ist nicht veröffentlicht, und wir haben keinen durchgeführt.',
          '**Lizenztext.** Das README verweist auf eine LICENSE-Datei, die im Repository fehlt.',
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
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Docspell](/de/power-local-llm/docspell-review)',
            Plattformen: 'Selbst gehostet, Linux',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            'Wichtigster Unterschied': 'Legt Dokumente mit trainiertem Klassifikator ab',
          },
          {
            App: '[Kotaemon](/de/power-local-llm/kotaemon-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Gratis / Apache-2.0',
            'Wichtigster Unterschied': 'Chat-Oberfläche für Dokumente und RAG-Framework',
          },
          {
            App: '[DocsGPT](/de/power-local-llm/docsgpt-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtigster Unterschied': 'Wissensassistent mit optionalem Cloud-Tarif',
          },
        ],
        note: 'Prüfen Sie Lizenz und Grenzen jedes Projekts aktuell; keines wurde gegen Paperwise getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft Paperwise vollständig offline?',
            a: 'Die Dokumentation beschreibt lokales Tesseract und eigene Modellserver, einen Aufbau ohne Netz haben wir aber nicht getestet. Die Weboberfläche fordert zudem Schriften von Google an.',
          },
          {
            q: 'Funktioniert Paperwise mit Paperless Mobile?',
            a: 'Laut README ja, für Kernabläufe wie Blättern, Suchen, Filtern und Hochladen. Die vollständige Paperless-ngx-API ist es nicht.',
          },
          {
            q: 'Mit welchem Modell starte ich lokal?',
            a: 'Das Projekt nennt die oben unter Voraussetzungen aufgeführten Ollama-Modelle aus Nutzerberichten als Ausgangspunkt, nicht als einzige unterstützte.',
          },
          {
            q: 'Kann ich eine Version festhalten?',
            a: 'Die Anleitung zeigt ein Versions-Tag statt latest beim Container-Image; so kommen keine Updates unangekündigt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Paperwise ist ein fokussiertes, aktiv gepflegtes Archiv für alle, die mit Docker zurechtkommen und belegte Antworten zu eigenen Unterlagen möchten. Der Haken für Datenschutzbewusste: Der vollständig lokale OCR-Weg liest in Version 0.10.2 nur drei Seiten je PDF, der voreingestellte Weg nutzt das angebundene Modell. Geeignet ist es für textbasierte PDFs; bei langen Scans testen Sie mit eigenen Dateien oder wählen ein Werkzeug, das jede Seite verarbeitet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[paperwise.dev](https://paperwise.dev), Projektwebsite, gelesen am 25. Dezember 2026.',
          '[Einstieg](https://paperwise.dev/docs/getting-started/) und [Modellkonfiguration](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, Compose-Datei und Releases.',
          '[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [Seitenauswahl](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [Einstellungen](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) und [Webvorlage](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) in Version 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Docspell-Rezension](/de/power-local-llm/docspell-review): selbst gehostetes Dokumentenmanagement mit OCR.',
          '[Kotaemon-Rezension](/de/power-local-llm/kotaemon-review): Chat mit Dokumenten im Browser.',
          '[DocsGPT-Rezension](/de/power-local-llm/docsgpt-review): selbst gehosteter Wissensassistent.',
          '[Verzeichnis lokaler KI-Software](/de/directory): alle gelisteten Werkzeuge.',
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
    title: 'Avis Paperwise : l’OCR local ne lit que 3 pages par PDF',
    seoTitle: 'Avis Paperwise : l’OCR local lit 3 pages par PDF',
    intro: '[Paperwise](https://paperwise.dev) est une application web auto-hébergée qui lit, étiquette et interroge vos PDF et autres documents. Cet avis s’appuie sur le site officiel, la documentation et le code source de la version 0.10.2 (27 novembre 2026), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Paperwise.',
    metaDescription: 'Paperwise est une archive PDF auto-hébergée avec réponses sourcées. Par défaut, l’OCR passe par le modèle. Installation, limites et confidentialité.',
    twitterDescription: 'Paperwise 0.10.2 : l’OCR local Tesseract lit trois pages par PDF, et le moteur OCR par défaut est le modèle de langage.',
    audience: 'Pour les personnes qui veulent classer scans, relevés et contrats dans une archive auto-hébergée et savoir ce qui reste vraiment sur leur machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Paperwise',
    targetKeywords: [
      'avis paperwise',
      'paperwise auto-hébergé',
      'paperwise ocr',
      'paperwise ollama',
      'gestion documentaire ia locale',
      'paperwise docker',
      'archive pdf auto-hébergée',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise est une archive documentaire auto-hébergée avec OCR, étiquetage automatique et réponses sourcées, pour qui sait faire tourner Docker.** **D’après notre lecture du code, l’OCR local Tesseract de la version 0.10.2 lit au plus trois pages par PDF.**',
    quickAnswerTop: {
      fr: {
        question: 'Mes documents restent-ils sur ma machine avec Paperwise ?',
        answer: 'Seulement si les connexions de modèles attribuées tournent sur votre matériel : le réglage OCR démarre sur le modèle de langage, et l’extraction comme les réponses exigent aussi un modèle.',
        bullets: [
          'Avec une connexion OpenAI ou Gemini, le contenu des documents part chez ce fournisseur.',
          'Ollama, LM Studio et llama.cpp passent par la connexion personnalisée compatible OpenAI.',
          'Selon le site du projet, l’application n’a pas de télémétrie.',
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
        label: 'Avant d’installer Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Paperwise ?',
        anchor: 'what-is',
      },
      {
        label: 'Obtenir Paperwise',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Fonctions annoncées',
        anchor: 'key-features',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas vérifié',
        anchor: 'who-should-not-use',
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
            text: 'Paperwise est une application web auto-hébergée qui transforme une pile de documents en archive étiquetée et interrogeable.',
          },
          {
            type: 'plain-terms',
            text: 'Vous la lancez dans Docker, déposez des fichiers, et le modèle de votre choix en extrait les informations et répond en citant les pages.',
          },
        ],
        items: [
          'Maintenance : la version 0.10.2 est datée du 27 novembre 2026, le projet a donc été mis à jour ces trois derniers mois.',
          'Licence : le site indique MIT, mais le dépôt ne contient aucun fichier LICENSE pour l’application.',
          'Installation : une pile Docker Compose avec API, worker, Redis et PostgreSQL.',
          'Modèles : choix séparés pour l’OCR, les métadonnées et les questions.',
          'Mobile : le serveur reprend assez de l’API Paperless pour l’application Paperless Mobile.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur le site, la documentation et le code source, consultés le 25 décembre 2026. PromptQuorum n’a pas installé ni exécuté Paperwise : la qualité de l’OCR, des réponses et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Paperwise',
        content: '**La page d’accueil met en avant l’OCR local et des fichiers qui ne quittent pas la machine ; vérifiez d’abord ces points.**',
        items: [
          'Non dit d’emblée : le [code d’analyse](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) lance Tesseract sur trois pages au plus par PDF, et la [sélection des pages](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) retient les pages 1, 2 et la dernière. Dans ce mode, l’index de recherche est construit à partir de ce texte.',
          'Réglage par défaut : le [code des préférences](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) place l’OCR sur le modèle de langage. Ce chemin rend aussi trois pages au plus en images. Avec la bascule automatique désactivée, les PDF dotés d’une bonne couche de texte restent indexés à partir du texte extrait.',
          'Limites connues : la page d’accueil évoque un dossier surveillé, mais nous n’avons trouvé aucun code de surveillance dans la version 0.10.2. La double authentification et le SSO sont des demandes ouvertes (tickets 34 et 33).',
          'Prudence : l’inscription est ouverte tant que PAPERWISE_DISABLE_SIGNUP n’est pas défini, et le [modèle de page](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) charge des polices Google Fonts ; votre navigateur contacte donc Google.',
          'Alternatives : [Docspell](/fr/power-local-llm/docspell-review) pour classer sans modèle de langage, [Kotaemon](/fr/power-local-llm/kotaemon-review) pour discuter avec vos documents.',
          'Ce que cette page ajoute : la limite de pages, le moteur par défaut et les points de confidentialité réunis.',
        ],
        note: 'Lu le 25 décembre 2026 dans le code source de la version 0.10.2 ; une version ultérieure peut modifier ces points.',
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Paperwise ?',
        content: [
          '**Paperwise est une plateforme documentaire au code publié qui exécute l’OCR et l’extraction de texte, classe les documents par type, correspondant, date et étiquettes, et répond avec des citations.** Elle est publiée par le compte GitHub [zellux](https://github.com/zellux).',
          'Le projet vise les papiers privés : factures, courriers d’assurance, avis d’impôt, contrats. Il accepte PDF, texte, Markdown, fichiers Office et OpenDocument, CSV et formats d’image courants.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Paperwise',
        content: [
          '**Paperwise s’installe avec Docker Compose ; le projet publie une image de conteneur et aucun installateur de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'Comment l’obtenir': '[Guide de démarrage](https://paperwise.dev/docs/getting-started/)',
          },
          {
            Option: 'Depuis le code',
            'Comment l’obtenir': '[Dépôt](https://github.com/zellux/paperwise), puis make setup et make dev-up',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page dédiée trouvée sur le site',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Aucune offre payante ; les modèles cloud facturent',
          },
        ],
        note: 'Version examinée : 0.10.2, dernière mise à jour du projet, datée du 27 novembre 2026. Remplacez le secret d’exemple du fichier compose avant le premier lancement.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Il faut Docker Engine ou Docker Desktop avec Compose, plus une connexion à un modèle pour l’extraction et les réponses.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Exécution',
            'Ce que disent les sources': 'Docker avec Compose',
          },
          {
            'Élément': 'Services',
            'Ce que disent les sources': 'API, worker, Redis 7, PostgreSQL 16',
          },
          {
            'Élément': 'Modèle',
            'Ce que disent les sources': 'OpenAI, Gemini ou point d’accès perso',
          },
          {
            'Élément': 'OCR local',
            'Ce que disent les sources': 'Tesseract et pdftoppm, inclus dans l’image',
          },
          {
            'Élément': 'RAM et GPU',
            'Ce que disent les sources': 'Aucun minimum publié',
          },
        ],
        note: 'Le [guide des modèles](https://paperwise.dev/docs/model-config/) rapporte que des utilisateurs emploient qwen3:8b pour l’extraction et les réponses et minicpm-v pour l’OCR via Ollama. Dans Docker, atteignez le serveur de l’hôte par host.docker.internal et non localhost.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Ce qui quitte votre machine dépend des connexions attribuées.** Avec un fournisseur hébergé, les images de pages ou le texte lui sont envoyés. Avec Tesseract et un serveur de modèles sur votre matériel, ces étapes restent locales.',
          'Documents et fiches sont stockés dans PostgreSQL et un volume local. Selon le README, la suppression est définitive, sans corbeille ; sauvegardez les deux volumes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points proviennent de la documentation et du code. PromptQuorum n’a pas inspecté le trafic réseau d’une instance en fonctionnement.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées',
        content: [
          '**Tout ce qui suit est annoncé par le projet et n’a pas été testé.**',
        ],
        items: [
          '**Réponses sourcées.** Les réponses citent les pages utilisées.',
          '**Classement propre.** Les catégories de tri sont modifiables.',
          '**Répartition des tâches.** Un petit modèle peut extraire, un plus fort répondre.',
          '**Bascule automatique.** L’OCR local est essayé d’abord ; si le résultat passe un contrôle de qualité, il remplace le texte, avec la même limite de trois pages.',
          '**Envoi de dossier.** La page d’envoi permet de choisir un dossier entier.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les adeptes de l’auto-hébergement** qui veulent des réponses sourcées et ont déjà un serveur de modèles.',
          '**Les foyers** dont les PDF contiennent surtout du texte, comme des relevés et factures téléchargés.',
          '**Les utilisateurs de Paperless Mobile** qui veulent essayer un autre serveur pour consulter et déposer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas vérifié',
        items: [
          '**Les longs scans avec l’OCR local.** Vu la limite de trois pages, contrôlez un scan de plusieurs pages avant de compter sur la recherche.',
          '**Les langues autres que l’anglais avec Tesseract.** Le code ne transmet aucune option de langue ; testez vos scans français avec accents.',
          '**La qualité de l’OCR et des réponses.** Aucun benchmark n’est publié et nous n’en avons pas mené.',
          '**Le texte de licence.** Le README renvoie à un fichier LICENSE absent du dépôt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Docspell](/fr/power-local-llm/docspell-review)',
            Plateformes: 'Auto-hébergé, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Classe les documents avec un classifieur entraîné',
          },
          {
            Application: '[Kotaemon](/fr/power-local-llm/kotaemon-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Interface de discussion documentaire et RAG',
          },
          {
            Application: '[DocsGPT](/fr/power-local-llm/docsgpt-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Assistant de connaissances avec offre cloud en option',
          },
        ],
        note: 'Vérifiez la licence et les limites actuelles de chaque projet ; aucun n’a été comparé par test à Paperwise.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Paperwise fonctionne-t-il entièrement hors ligne ?',
            a: 'La documentation décrit Tesseract en local et des serveurs de modèles auto-hébergés, mais nous n’avons pas testé d’installation coupée du réseau. L’interface demande aussi des polices à Google.',
          },
          {
            q: 'Paperwise marche-t-il avec Paperless Mobile ?',
            a: 'Oui pour les usages de base (consulter, chercher, filtrer, envoyer) selon le README. Ce n’est pas l’API Paperless-ngx complète.',
          },
          {
            q: 'Par quel modèle commencer en local ?',
            a: 'Le projet cite, sous Configuration requise ci-dessus, des modèles Ollama signalés par des utilisateurs comme points de départ, pas comme les seuls pris en charge.',
          },
          {
            q: 'Puis-je figer une version ?',
            a: 'Le guide montre une étiquette de version à la place de latest pour l’image ; les mises à jour n’arrivent alors pas sans prévenir.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Paperwise est une archive ciblée et entretenue pour les personnes à l’aise avec Docker qui veulent des réponses sourcées sur leurs propres papiers. Le bémol côté confidentialité : en version 0.10.2, la voie OCR entièrement locale ne lit que trois pages par PDF, tandis que la voie par défaut utilise le modèle connecté. Elle convient aux PDF textuels ; pour de longs scans, testez avec vos fichiers ou choisissez un outil qui traite chaque page.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[paperwise.dev](https://paperwise.dev), site du projet, consulté le 25 décembre 2026.',
          '[Démarrage](https://paperwise.dev/docs/getting-started/) et [configuration des modèles](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, fichier compose et versions.',
          '[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [sélection des pages](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [préférences](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) et [modèle web](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) en version 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Docspell](/fr/power-local-llm/docspell-review) : gestion documentaire auto-hébergée avec OCR.',
          '[Avis Kotaemon](/fr/power-local-llm/kotaemon-review) : discuter avec ses documents dans le navigateur.',
          '[Avis DocsGPT](/fr/power-local-llm/docsgpt-review) : assistant de connaissances auto-hébergé.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils répertoriés.',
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
    title: 'Reseña de Paperwise: el OCR local solo lee 3 páginas',
    seoTitle: 'Reseña de Paperwise: el OCR local lee 3 páginas por PDF',
    intro: '[Paperwise](https://paperwise.dev) es una aplicación web autoalojada que lee, etiqueta y responde preguntas sobre tus PDF y otros documentos. Esta reseña se basa en el sitio oficial, la documentación y el código fuente de la versión 0.10.2 (27 de noviembre de 2026), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Paperwise.',
    metaDescription: 'Paperwise es un archivo de PDF autoalojado con respuestas citadas. Por defecto, el OCR usa el modelo, no Tesseract. Instalación, límites y privacidad.',
    twitterDescription: 'Paperwise 0.10.2: el OCR local con Tesseract lee tres páginas por PDF y el motor OCR predeterminado es el modelo de lenguaje.',
    audience: 'Para quien quiere guardar escaneos, extractos y contratos en un archivo autoalojado y saber antes qué se queda de verdad en su equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Paperwise',
    targetKeywords: [
      'reseña paperwise',
      'paperwise autoalojado',
      'paperwise ocr',
      'paperwise ollama',
      'gestor documental con ia local',
      'paperwise docker',
      'archivo pdf autoalojado',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise es un archivo documental autoalojado con OCR, etiquetado automático y respuestas citadas, para quien sabe usar Docker.** **Según nuestra lectura del código, el OCR local con Tesseract de la versión 0.10.2 lee como máximo tres páginas de cada PDF.**',
    quickAnswerTop: {
      es: {
        question: '¿Se quedan mis documentos en mi equipo con Paperwise?',
        answer: 'Solo si las conexiones de modelo que asignes se ejecutan en tu hardware: el OCR empieza en el modelo de lenguaje, y la extracción y las respuestas también necesitan un modelo.',
        bullets: [
          'Con una conexión de OpenAI o Gemini, el contenido de los documentos va a ese proveedor.',
          'Ollama, LM Studio y llama.cpp se usan con la conexión personalizada compatible con OpenAI.',
          'Según el sitio del proyecto, la app no tiene telemetría.',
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
        label: 'Antes de instalar Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Paperwise?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Funciones según el proyecto',
        anchor: 'key-features',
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
            text: 'Paperwise es una aplicación web autoalojada que convierte un montón de documentos en un archivo etiquetado al que puedes preguntar.',
          },
          {
            type: 'plain-terms',
            text: 'La ejecutas en Docker, subes archivos y el modelo que elijas extrae los datos y responde citando las páginas.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.10.2 tiene fecha del 27 de noviembre de 2026, así que el proyecto se actualizó en los últimos tres meses.',
          'Licencia: el sitio indica MIT, pero el repositorio no contiene ningún archivo LICENSE de la aplicación.',
          'Montaje: un stack de Docker Compose con API, worker, Redis y PostgreSQL.',
          'Modelos: elección separada para OCR, metadatos y preguntas.',
          'Móvil: el servidor cubre lo suficiente de la API de Paperless para la app Paperless Mobile.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio, la documentación y el código fuente, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Paperwise, así que no evalúa la calidad del OCR, las respuestas ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Paperwise',
        content: '**La portada destaca el OCR local y que los archivos no salen de tu equipo; revisa antes estos puntos.**',
        items: [
          'No se dice de entrada: el [código de análisis](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) ejecuta Tesseract sobre tres páginas como máximo por PDF, y la [selección de páginas](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) toma la 1, la 2 y la última. En ese modo, el índice de búsqueda se crea con ese texto.',
          'Ajuste predeterminado: el [código de preferencias](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) fija el OCR en el modelo de lenguaje. Esa vía también convierte como máximo tres páginas en imágenes. Con el cambio automático desactivado, los PDF con buena capa de texto se siguen indexando con el texto extraído.',
          'Carencias conocidas: la portada habla de vigilar una carpeta, pero no encontramos código para ello en la versión 0.10.2. La verificación en dos pasos y el inicio de sesión único son peticiones abiertas (incidencias 34 y 33).',
          'Cuidado: el registro está abierto si no defines PAPERWISE_DISABLE_SIGNUP, y la [plantilla web](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) carga tipografías de Google Fonts, por lo que tu navegador contacta con Google.',
          'Alternativas: [Docspell](/es/power-local-llm/docspell-review) para archivar sin modelo de lenguaje, [Kotaemon](/es/power-local-llm/kotaemon-review) para chatear con documentos.',
          'Lo que añade esta página: el límite de páginas, el motor predeterminado y los puntos de privacidad juntos.',
        ],
        note: 'Leído el 25 de diciembre de 2026 en el código fuente de la versión 0.10.2; una versión posterior puede cambiar estos puntos.',
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Paperwise?',
        content: [
          '**Paperwise es una plataforma documental de código publicado que hace OCR y extracción de texto, ordena por tipo, remitente, fecha y etiquetas, y responde con citas.** La publica la cuenta de GitHub [zellux](https://github.com/zellux).',
          'El proyecto se orienta a papeles privados como facturas, cartas del seguro, avisos fiscales y contratos. Admite PDF, texto, Markdown, archivos Office y OpenDocument, CSV y formatos de imagen comunes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Paperwise se instala con Docker Compose; el proyecto publica una imagen de contenedor y ningún instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Docker Compose',
            'Cómo obtenerlo': '[Guía de inicio](https://paperwise.dev/docs/getting-started/)',
          },
          {
            Opción: 'Desde el código',
            'Cómo obtenerlo': '[Repositorio](https://github.com/zellux/paperwise), luego make setup y make dev-up',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            Opción: 'Privacidad',
            'Cómo obtenerlo': 'No se encontró una página propia en el sitio',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': 'Sin plan de pago; los modelos en la nube cobran',
          },
        ],
        note: 'Versión revisada: 0.10.2, la última actualización del proyecto, del 27 de noviembre de 2026. Cambia el secreto de ejemplo del archivo compose antes del primer arranque.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Necesitas Docker Engine o Docker Desktop con Compose y una conexión a un modelo para extraer y responder.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Entorno',
            'Lo que dicen las fuentes': 'Docker con Compose',
          },
          {
            Elemento: 'Servicios',
            'Lo que dicen las fuentes': 'API, worker, Redis 7, PostgreSQL 16',
          },
          {
            Elemento: 'Modelo',
            'Lo que dicen las fuentes': 'OpenAI, Gemini o endpoint propio',
          },
          {
            Elemento: 'OCR local',
            'Lo que dicen las fuentes': 'Tesseract y pdftoppm, incluidos en la imagen',
          },
          {
            Elemento: 'RAM y GPU',
            'Lo que dicen las fuentes': 'No se publica un mínimo',
          },
        ],
        note: 'La [guía de modelos](https://paperwise.dev/docs/model-config/) recoge que hay usuarios que usan qwen3:8b para extraer y responder y minicpm-v para OCR con Ollama. Dentro de Docker, llega al servidor del equipo con host.docker.internal y no con localhost.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Lo que sale de tu equipo depende de las conexiones que asignes.** Con un proveedor alojado, las imágenes de página o el texto van a él. Con Tesseract y un servidor de modelos en tu hardware, esos pasos se quedan en local.',
          'Documentos y registros se guardan en PostgreSQL y un volumen local. Según el README, el borrado es definitivo, sin papelera; haz copia de ambos volúmenes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos salen de la documentación y el código. PromptQuorum no ha inspeccionado el tráfico de red de una instancia en marcha.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según el proyecto',
        content: [
          '**Todo lo siguiente lo afirma el proyecto y no se ha probado.**',
        ],
        items: [
          '**Respuestas citadas.** Indican las páginas en las que se basan.',
          '**Clasificación propia.** Puedes ajustar las categorías.',
          '**Reparto de tareas.** Un modelo pequeño puede extraer y uno más potente responder.',
          '**Cambio automático.** Primero se prueba el OCR local; si el resultado supera un control de calidad, sustituye al texto, con el mismo límite de tres páginas.',
          '**Subida de carpetas.** La página de subida permite elegir una carpeta entera.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quien autoaloja** y quiere respuestas citadas sobre sus papeles y ya tiene un servidor de modelos.',
          '**Hogares** con PDF sobre todo de texto, como extractos y facturas descargados.',
          '**Usuarios de Paperless Mobile** que quieran probar otro servidor para consultar y subir.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Escaneos largos con OCR local.** Por el límite de tres páginas, comprueba un escaneo de varias páginas antes de fiarte de la búsqueda.',
          '**Idiomas distintos del inglés con Tesseract.** El código no le pasa ninguna opción de idioma; prueba antes tus escaneos en español.',
          '**Calidad del OCR y las respuestas.** No hay benchmark publicado y no hicimos ninguno.',
          '**Texto de la licencia.** El README remite a un archivo LICENSE que no está en el repositorio.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[Docspell](/es/power-local-llm/docspell-review)',
            Plataformas: 'Autoalojado, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Archiva documentos con un clasificador entrenado',
          },
          {
            Aplicación: '[Kotaemon](/es/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Interfaz de chat con documentos y RAG',
          },
          {
            Aplicación: '[DocsGPT](/es/power-local-llm/docsgpt-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Asistente de conocimiento con plan en la nube opcional',
          },
        ],
        note: 'Comprueba la licencia y los límites actuales de cada proyecto; ninguno se probó frente a Paperwise.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Paperwise totalmente sin conexión?',
            a: 'La documentación describe Tesseract local y servidores de modelos propios, pero no probamos un montaje sin red. La interfaz web también pide tipografías a Google.',
          },
          {
            q: '¿Funciona con Paperless Mobile?',
            a: 'Sí, para lo básico (consultar, buscar, filtrar y subir), según el README. No es la API completa de Paperless-ngx.',
          },
          {
            q: '¿Con qué modelo empiezo en local?',
            a: 'El proyecto cita en Requisitos, arriba, modelos de Ollama comunicados por usuarios como punto de partida, no como los únicos admitidos.',
          },
          {
            q: '¿Puedo fijar una versión?',
            a: 'La guía muestra una etiqueta de versión en lugar de latest en la imagen, para que no lleguen actualizaciones sin aviso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Paperwise es un archivo centrado y mantenido para quien se maneja con Docker y quiere respuestas citadas sobre sus propios papeles. La pega para quien cuida la privacidad: en la versión 0.10.2, la vía de OCR totalmente local solo lee tres páginas por PDF, y la predeterminada usa el modelo que conectes. Encaja con PDF de texto; para escaneos largos, prueba con tus archivos o elige una herramienta que procese todas las páginas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[paperwise.dev](https://paperwise.dev), sitio del proyecto, leído el 25 de diciembre de 2026.',
          '[Primeros pasos](https://paperwise.dev/docs/getting-started/) y [configuración de modelos](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, archivo compose y versiones.',
          '[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [selección de páginas](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [preferencias](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) y [plantilla web](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) en la versión 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Docspell](/es/power-local-llm/docspell-review): gestión documental autoalojada con OCR.',
          '[Reseña de Kotaemon](/es/power-local-llm/kotaemon-review): chat con documentos en el navegador.',
          '[Reseña de DocsGPT](/es/power-local-llm/docsgpt-review): asistente de conocimiento autoalojado.',
          '[Directorio de software de IA local](/es/directory): todas las herramientas listadas.',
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
    title: 'Análise do Paperwise: o OCR local lê só 3 páginas por PDF',
    seoTitle: 'Análise do Paperwise: OCR local lê só 3 páginas por PDF',
    intro: 'O [Paperwise](https://paperwise.dev) é um aplicativo web auto-hospedado que lê, etiqueta e responde perguntas sobre seus PDFs e outros documentos. Esta análise se baseia no site oficial, na documentação e no código-fonte da versão 0.10.2 (27 de novembro de 2026), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Paperwise.',
    metaDescription: 'O Paperwise é um arquivo de PDFs auto-hospedado com respostas citadas. Por padrão, o OCR usa o modelo, não o Tesseract. Instalação, limites e privacidade.',
    twitterDescription: 'Paperwise 0.10.2: o OCR local com Tesseract lê três páginas por PDF, e o mecanismo de OCR padrão é o modelo de linguagem.',
    audience: 'Para quem quer guardar digitalizações, extratos e contratos em um arquivo auto-hospedado e saber antes o que realmente fica na própria máquina.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Paperwise',
    targetKeywords: [
      'análise paperwise',
      'paperwise auto-hospedado',
      'paperwise ocr',
      'paperwise ollama',
      'gestão de documentos com ia local',
      'paperwise docker',
      'arquivo pdf auto-hospedado',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Paperwise é um arquivo de documentos auto-hospedado com OCR, etiquetagem automática e respostas citadas, para quem sabe rodar o Docker.** **Pela nossa leitura do código, o OCR local com Tesseract da versão 0.10.2 lê no máximo três páginas de cada PDF.**',
    quickAnswerTop: {
      pt: {
        question: 'Meus documentos ficam na minha máquina com o Paperwise?',
        answer: 'Só se as conexões de modelo atribuídas rodarem no seu hardware: o OCR começa no modelo de linguagem, e a extração e as respostas também precisam de um modelo.',
        bullets: [
          'Com uma conexão OpenAI ou Gemini, o conteúdo dos documentos vai para esse provedor.',
          'Ollama, LM Studio e llama.cpp entram pela conexão personalizada compatível com OpenAI.',
          'Segundo o site do projeto, o app não tem telemetria.',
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
        label: 'Antes de instalar o Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Paperwise?',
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
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Recursos segundo o projeto',
        anchor: 'key-features',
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
            text: 'O Paperwise é um aplicativo web auto-hospedado que transforma uma pilha de documentos em um arquivo etiquetado que você pode consultar.',
          },
          {
            type: 'plain-terms',
            text: 'Você o roda no Docker, envia os arquivos, e o modelo que escolher extrai os dados e responde citando as páginas.',
          },
        ],
        items: [
          'Manutenção: a versão 0.10.2 é de 27 de novembro de 2026, ou seja, o projeto foi atualizado nos últimos três meses.',
          'Licença: o site informa MIT, mas o repositório não tem um arquivo LICENSE do aplicativo.',
          'Montagem: uma pilha Docker Compose com API, worker, Redis e PostgreSQL.',
          'Modelos: escolhas separadas para OCR, metadados e perguntas.',
          'Celular: o servidor cobre o suficiente da API do Paperless para o app Paperless Mobile.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site, na documentação e no código-fonte, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem executou o Paperwise, portanto não avalia a qualidade do OCR, das respostas nem a velocidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Paperwise',
        content: '**A página inicial destaca o OCR local e arquivos que não saem da máquina; confira estes pontos antes.**',
        items: [
          'Não é dito de início: o [código de análise](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) roda o Tesseract em no máximo três páginas por PDF, e a [seleção de páginas](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) pega a 1, a 2 e a última. Nesse modo, o índice de busca é criado com esse texto.',
          'Padrão: o [código de preferências](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) define o OCR no modelo de linguagem. Esse caminho também renderiza no máximo três páginas como imagens. Com a troca automática desligada, PDFs com boa camada de texto continuam indexados pelo texto extraído.',
          'Lacunas conhecidas: a página inicial fala em monitorar uma pasta, mas não encontramos código para isso na versão 0.10.2. Autenticação em dois fatores e login único são pedidos em aberto (issues 34 e 33).',
          'Atenção: o cadastro fica aberto se PAPERWISE_DISABLE_SIGNUP não for definido, e o [modelo da página](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) carrega fontes do Google Fonts, então seu navegador contata o Google.',
          'Alternativas: [Docspell](/pt/power-local-llm/docspell-review) para arquivar sem modelo de linguagem, [Kotaemon](/pt/power-local-llm/kotaemon-review) para conversar com documentos.',
          'O que esta página acrescenta: o limite de páginas, o padrão e os pontos de privacidade reunidos.',
        ],
        note: 'Lido em 25 de dezembro de 2026 no código-fonte da versão 0.10.2; uma versão posterior pode mudar esses pontos.',
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Paperwise?',
        content: [
          '**O Paperwise é uma plataforma de documentos com código publicado que faz OCR e extração de texto, organiza por tipo, remetente, data e etiquetas, e responde com citações.** É publicada pela conta [zellux](https://github.com/zellux) no GitHub.',
          'O projeto mira a papelada pessoal, como contas, cartas de seguro, avisos fiscais e contratos. Aceita PDF, texto, Markdown, arquivos Office e OpenDocument, CSV e formatos de imagem comuns.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Paperwise é instalado com Docker Compose; o projeto publica uma imagem de contêiner e nenhum instalador de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Docker Compose',
            'Como obter': '[Guia inicial](https://paperwise.dev/docs/getting-started/)',
          },
          {
            Opção: 'Pelo código',
            'Como obter': '[Repositório](https://github.com/zellux/paperwise), depois make setup e make dev-up',
          },
          {
            Opção: 'Site',
            'Como obter': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': 'Nenhuma página própria encontrada no site',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Sem plano pago listado; modelos na nuvem cobram',
          },
        ],
        note: 'Versão analisada: 0.10.2, a última atualização do projeto, de 27 de novembro de 2026. Troque o segredo de exemplo do arquivo compose antes do primeiro início.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Você precisa do Docker Engine ou Docker Desktop com Compose e de uma conexão com um modelo para extração e respostas.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Ambiente',
            'O que dizem as fontes': 'Docker com Compose',
          },
          {
            Item: 'Serviços',
            'O que dizem as fontes': 'API, worker, Redis 7, PostgreSQL 16',
          },
          {
            Item: 'Modelo',
            'O que dizem as fontes': 'OpenAI, Gemini ou endpoint próprio',
          },
          {
            Item: 'OCR local',
            'O que dizem as fontes': 'Tesseract e pdftoppm, inclusos na imagem',
          },
          {
            Item: 'RAM e GPU',
            'O que dizem as fontes': 'Nenhum mínimo publicado',
          },
        ],
        note: 'O [guia de modelos](https://paperwise.dev/docs/model-config/) relata usuários que usam qwen3:8b para extração e respostas e minicpm-v para OCR pelo Ollama. Dentro do Docker, acesse o servidor do host por host.docker.internal, não por localhost.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O que sai da máquina depende das conexões atribuídas.** Com um provedor hospedado, imagens das páginas ou o texto vão para ele. Com Tesseract e um servidor de modelos no seu hardware, essas etapas ficam locais.',
          'Documentos e registros ficam no PostgreSQL e em um volume local. Segundo o README, a exclusão é permanente, sem lixeira; faça backup dos dois volumes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos vêm da documentação e do código. O PromptQuorum não inspecionou o tráfego de rede de uma instância em execução.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo o projeto',
        content: [
          '**Tudo abaixo é afirmado pelo projeto e não foi testado.**',
        ],
        items: [
          '**Respostas citadas.** Indicam as páginas usadas.',
          '**Organização própria.** Dá para ajustar as categorias.',
          '**Divisão de tarefas.** Um modelo pequeno pode extrair e um mais forte responder.',
          '**Troca automática.** O OCR local é tentado primeiro; se o resultado passa em um teste de qualidade, substitui o texto, com o mesmo limite de três páginas.',
          '**Envio de pasta.** A página de envio permite escolher uma pasta inteira.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem hospeda os próprios serviços** e quer respostas citadas sobre a papelada, já com um servidor de modelos.',
          '**Famílias** com PDFs principalmente de texto, como extratos e contas baixados.',
          '**Usuários do Paperless Mobile** que queiram experimentar outro servidor para consultar e enviar.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Digitalizações longas com OCR local.** Pelo limite de três páginas, confira uma digitalização com várias páginas antes de confiar na busca.',
          '**Idiomas além do inglês com Tesseract.** O código não passa opção de idioma; teste antes seus documentos em português.',
          '**Qualidade do OCR e das respostas.** Não há benchmark publicado e não fizemos nenhum.',
          '**Texto da licença.** O README aponta para um arquivo LICENSE que não está no repositório.',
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
            Aplicativo: '[Docspell](/pt/power-local-llm/docspell-review)',
            Plataformas: 'Auto-hospedado, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Arquiva documentos com classificador treinado',
          },
          {
            Aplicativo: '[Kotaemon](/pt/power-local-llm/kotaemon-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Interface de conversa com documentos e RAG',
          },
          {
            Aplicativo: '[DocsGPT](/pt/power-local-llm/docsgpt-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Assistente de conhecimento com plano na nuvem opcional',
          },
        ],
        note: 'Confira a licença e os limites atuais de cada projeto; nenhum foi testado contra o Paperwise.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Paperwise funciona totalmente offline?',
            a: 'A documentação descreve o Tesseract local e servidores de modelos próprios, mas não testamos uma instalação sem rede. A interface web também pede fontes ao Google.',
          },
          {
            q: 'Funciona com o Paperless Mobile?',
            a: 'Sim, para o básico (navegar, buscar, filtrar e enviar), segundo o README. Não é a API completa do Paperless-ngx.',
          },
          {
            q: 'Com qual modelo começar localmente?',
            a: 'O projeto cita em Requisitos, acima, modelos do Ollama relatados por usuários como ponto de partida, não como os únicos suportados.',
          },
          {
            q: 'Posso fixar uma versão?',
            a: 'O guia mostra uma tag de versão no lugar de latest na imagem, assim as atualizações não chegam sem aviso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Paperwise é um arquivo focado e mantido para quem se sente à vontade com o Docker e quer respostas citadas sobre os próprios documentos. O porém para quem preza a privacidade: na versão 0.10.2, o caminho de OCR totalmente local lê só três páginas por PDF, e o padrão usa o modelo conectado. Serve para PDFs de texto; para digitalizações longas, teste com seus arquivos ou escolha uma ferramenta que processe todas as páginas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[paperwise.dev](https://paperwise.dev), site do projeto, lido em 25 de dezembro de 2026.',
          '[Primeiros passos](https://paperwise.dev/docs/getting-started/) e [configuração de modelos](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, arquivo compose e versões.',
          '[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [seleção de páginas](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [preferências](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) e [modelo web](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) na versão 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Docspell](/pt/power-local-llm/docspell-review): gestão de documentos auto-hospedada com OCR.',
          '[Análise do Kotaemon](/pt/power-local-llm/kotaemon-review): conversa com documentos no navegador.',
          '[Análise do DocsGPT](/pt/power-local-llm/docsgpt-review): assistente de conhecimento auto-hospedado.',
          '[Diretório de software de IA local](/pt/directory): todas as ferramentas listadas.',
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
    title: 'Paperwiseレビュー：ローカルOCRはPDF3ページまで',
    seoTitle: 'Paperwiseレビュー：ローカルOCRはPDF3ページまで',
    intro: '[Paperwise](https://paperwise.dev)は、PDFなどの文書を読み取り、タグ付けし、質問に答えるセルフホスト型のWebアプリです。本レビューは公式サイト、ドキュメント、バージョン0.10.2（2026年11月27日）のソースコードを2026年12月25日に確認したもので、PromptQuorumはインストールも試用もしていません。',
    metaDescription: 'Paperwiseは出典付きで回答するセルフホスト型のPDF管理アプリ。OCRの初期設定はTesseractではなくモデルです。導入方法、制限、プライバシーを整理します。',
    twitterDescription: 'Paperwise 0.10.2では、ローカルのTesseract OCRはPDF1件につき3ページまで。OCRの初期設定は言語モデルです。',
    audience: 'スキャンや明細、契約書をセルフホストで保管したい方で、何が手元に残るのかを事前に知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperwise レビュー',
    targetKeywords: [
      'paperwise レビュー',
      'paperwise セルフホスト',
      'paperwise ocr',
      'paperwise ollama',
      '文書管理 ローカルai',
      'paperwise docker',
      'pdf 管理 セルフホスト',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwiseは、OCR、自動タグ付け、出典付き回答を備えたセルフホスト型の文書保管アプリで、Dockerを扱える方向けです。** **ソースコードを読む限り、バージョン0.10.2のローカルTesseract OCRはPDF1件につき最大3ページしか読みません。**',
    quickAnswerTop: {
      ja: {
        question: 'Paperwiseなら文書は自分のPCに残りますか？',
        answer: '割り当てるモデル接続がすべて自分の機器で動く場合に限ります。OCRの初期設定は言語モデルで、抽出と回答にもモデルが必要です。',
        bullets: [
          'OpenAIやGeminiを接続すると、文書の内容はその事業者に送られます。',
          'Ollama、LM Studio、llama.cppはOpenAI互換のカスタム接続で利用します。',
          '公式サイトは、アプリにテレメトリはないとしています。',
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
        label: 'Paperwise導入前の確認点',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperwiseとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '公式が挙げる機能',
        anchor: 'key-features',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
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
            text: 'Paperwiseは、たまった書類をタグ付きで検索・質問できる保管庫にするセルフホスト型Webアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'Dockerで動かしてファイルを入れると、選んだ言語モデルが内容を抽出し、ページを示して回答します。',
          },
        ],
        items: [
          '更新状況：バージョン0.10.2の日付は2026年11月27日で、直近3か月以内に更新されています。',
          'ライセンス：サイトはMITと表記していますが、リポジトリにアプリ本体のLICENSEファイルはありません。',
          '構成：API、ワーカー、Redis、PostgreSQLのDocker Composeです。',
          'モデル：OCR、メタデータ抽出、質問応答を別々に指定できます。',
          'モバイル：PaperlessのAPIの一部に対応し、Paperless Mobileが使えます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは公式サイト、ドキュメント、ソースコード（2026年12月25日確認）に基づきます。PromptQuorumはPaperwiseを実行していないため、OCR精度、回答品質、速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Paperwise導入前の確認点',
        content: '**公式トップはローカルOCRと「ファイルは外に出ない」ことを掲げています。先に次の点を確認してください。**',
        items: [
          '目立たない点：[解析コード](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py)がTesseractにかけるのはPDF1件につき最大3ページで、[ページ選択](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py)では1、2、最終ページが選ばれます。この方式では検索用索引もその文章から作られます。',
          '初期設定：[設定コード](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py)ではOCRは言語モデルです。こちらも画像化するのは最大3ページです。自動切り替えがオフなら、文字データが良好なPDFは抽出した文章で索引されます。',
          '既知の不足：トップページはフォルダ監視に触れていますが、0.10.2には該当コードが見つかりませんでした。二要素認証とシングルサインオンは未対応の要望です（Issue 34、33）。',
          '注意：PAPERWISE_DISABLE_SIGNUPを設定しないと新規登録は開いたままです。また[画面テンプレート](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html)はGoogle Fontsを読み込むため、ブラウザはGoogleに接続します。',
          '代替：言語モデルなしで整理するなら[Docspell](/ja/power-local-llm/docspell-review)、文書との対話なら[Kotaemon](/ja/power-local-llm/kotaemon-review)があります。',
          '本ページの付加情報：OCRのページ上限、初期設定、プライバシー上の点をまとめています。',
        ],
        note: '2026年12月25日にバージョン0.10.2のソースコードで確認した内容です。今後の版で変わる可能性があります。',
      },
      overview: {
        id: 'what-is',
        title: 'Paperwiseとは',
        content: [
          '**Paperwiseは、OCRと文章抽出を行い、種類・差出人・日付・タグで整理し、引用付きで答えるコード公開型の文書基盤です。** GitHubアカウント[zellux](https://github.com/zellux)が公開しています。',
          '請求書、保険の通知、税の書類、契約書などの私的な書類を想定しています。PDF、テキスト、Markdown、OfficeやOpenDocument、CSV、一般的な画像形式に対応します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**PaperwiseはDocker Composeで導入します。コンテナイメージは公開されていますが、デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'Docker Compose',
            '入手先': '[導入ガイド](https://paperwise.dev/docs/getting-started/)',
          },
          {
            '方法': 'ソースから',
            '入手先': '[リポジトリ](https://github.com/zellux/paperwise)で make setup と make dev-up',
          },
          {
            '方法': '公式サイト',
            '入手先': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': 'サイトに専用ページは見つかりません',
          },
          {
            '方法': '価格',
            '入手先': '有料プランの記載なし。クラウドモデルは別途課金',
          },
        ],
        note: '確認したバージョン：0.10.2。最終更新は2026年11月27日です。初回起動前にcomposeファイルの例示シークレットを置き換えてください。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Compose対応のDocker EngineかDocker Desktop、そして抽出と回答に使うモデル接続が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '実行環境',
            '情報源の記載': 'Docker（Compose対応）',
          },
          {
            '項目': 'サービス',
            '情報源の記載': 'API、ワーカー、Redis 7、PostgreSQL 16',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'OpenAI、Gemini、独自エンドポイント',
          },
          {
            '項目': 'ローカルOCR',
            '情報源の記載': 'Tesseractとpdftoppm（イメージに同梱）',
          },
          {
            '項目': 'RAMとGPU',
            '情報源の記載': '最低要件は公表なし',
          },
        ],
        note: '[モデル設定ガイド](https://paperwise.dev/docs/model-config/)には、Ollamaで抽出と回答にqwen3:8b、OCRにminicpm-vを使ったという利用者の報告があります。Dockerからホストのモデルサーバーへはlocalhostではなくhost.docker.internalを使います。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**何が外に出るかは割り当てた接続次第です。** クラウド事業者を使うと、ページ画像や文章が送られます。OCRにTesseract、モデルは自前のサーバーにすれば、これらの処理は手元で完結します。',
          '文書と記録はPostgreSQLとローカルのデータ領域に保存されます。READMEによると削除は完全削除でごみ箱はないため、両方をバックアップしてください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはドキュメントとコードに基づく内容です。PromptQuorumは稼働中の通信を調査していません。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '公式が挙げる機能',
        content: [
          '**以下はすべてプロジェクト側の記載で、未検証です。**',
        ],
        items: [
          '**引用付き回答。** 根拠となるページが示されます。',
          '**独自の分類。** 整理用のカテゴリを調整できます。',
          '**役割分担。** 抽出は小さなモデル、回答は強いモデルにできます。',
          '**自動切り替え。** まずローカルOCRを試し、品質チェックに通れば本文はその結果に置き換わります。3ページ上限は同じです。',
          '**フォルダ一括追加。** アップロード画面でフォルダごと選べます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自前で運用する方**で、書類への出典付き回答が欲しく、モデルサーバーがある方。',
          '**家庭の書類**が、ダウンロードした明細や請求書など文字データのPDF中心の場合。',
          '**Paperless Mobileの利用者**で、閲覧と追加に別のサーバーを試したい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**ローカルOCRでの長いスキャン。** 3ページ上限があるため、複数ページのスキャンで検索結果を先に確かめてください。',
          '**日本語の書類。** コードはTesseractに言語指定を渡していません。日本語スキャンをローカルOCRに任せる前に、自分の文書で確認してください。',
          '**OCRと回答の品質。** 公開されたベンチマークはなく、当サイトも測定していません。',
          '**ライセンス本文。** READMEはLICENSEファイルを参照していますが、リポジトリにありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Docspell](/ja/power-local-llm/docspell-review)',
            '対応環境': 'セルフホスト、Linux',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': '学習させた分類器で書類を整理',
          },
          {
            'アプリ': '[Kotaemon](/ja/power-local-llm/kotaemon-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': '文書対話の画面とRAG基盤',
          },
          {
            'アプリ': '[DocsGPT](/ja/power-local-llm/docsgpt-review)',
            '対応環境': 'Windows、macOS、Linux',
            '価格 / ライセンス': '一部有料 / MIT',
            '主な違い': '任意のクラウドプランがあるナレッジ支援',
          },
        ],
        note: '各プロジェクトの最新のライセンスと制限を確認してください。Paperwiseとの比較試験はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Paperwiseは完全にオフラインで動きますか？',
            a: 'ドキュメントはローカルTesseractと自前のモデルサーバーを説明していますが、ネットを切った構成は試していません。画面はGoogleのフォントも要求します。',
          },
          {
            q: 'Paperless Mobileは使えますか？',
            a: 'READMEによると、閲覧、検索、絞り込み、追加などの基本操作は可能です。Paperless-ngxの全APIではありません。',
          },
          {
            q: 'ローカルではどのモデルから始めるべきですか？',
            a: '上の動作要件で触れたOllamaのモデルは利用者報告に基づく出発点で、対応モデルがそれだけという意味ではありません。',
          },
          {
            q: 'バージョンを固定できますか？',
            a: '導入ガイドは、コンテナイメージのlatestをバージョンタグに置き換える方法を示しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Paperwiseは、Dockerに慣れていて、自分の書類に出典付きの回答が欲しい方に向く、更新が続く保管アプリです。注意点は、バージョン0.10.2では完全ローカルのOCR経路がPDF1件につき3ページまでで、初期設定の経路は接続したモデルを使うことです。文字データのPDFには合いますが、長いスキャンは自分のファイルで試すか、全ページを処理するツールを選んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[paperwise.dev](https://paperwise.dev)：公式サイト（2026年12月25日確認）。',
          '[導入ガイド](https://paperwise.dev/docs/getting-started/)と[モデル設定](https://paperwise.dev/docs/model-config/)。',
          '[zellux/paperwise](https://github.com/zellux/paperwise)：README、composeファイル、リリース。',
          'バージョン0.10.2の[parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py)、[ページ選択](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py)、[設定](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py)、[画面テンプレート](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Docspellレビュー](/ja/power-local-llm/docspell-review)：OCR付きのセルフホスト文書管理。',
          '[Kotaemonレビュー](/ja/power-local-llm/kotaemon-review)：ブラウザで文書と対話。',
          '[DocsGPTレビュー](/ja/power-local-llm/docsgpt-review)：セルフホスト型ナレッジ支援。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：掲載ツール全体。',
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
    title: 'Paperwise 评测：本地 OCR 每个 PDF 只读 3 页',
    seoTitle: 'Paperwise 评测：本地OCR每个PDF只读3页',
    intro: '[Paperwise](https://paperwise.dev) 是一款自托管网页应用，可读取、打标签并回答有关 PDF 等文档的问题。本评测基于 2026 年 12 月 25 日查阅的官网、文档和 0.10.2 版（2026 年 11 月 27 日）源代码；PromptQuorum 未安装或测试 Paperwise。',
    metaDescription: 'Paperwise 是带引用回答的自托管 PDF 文档库。OCR 默认使用语言模型而非 Tesseract。本文梳理安装方式、页数限制和隐私要点，内容来自官网与源代码。',
    twitterDescription: 'Paperwise 0.10.2：本地 Tesseract OCR 每个 PDF 只读三页，默认 OCR 引擎是语言模型。',
    audience: '适合想把扫描件、账单和合同放进自托管文档库，并希望事先弄清哪些内容真正留在本机的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperwise 评测',
    targetKeywords: [
      'paperwise 评测',
      'paperwise 自托管',
      'paperwise ocr',
      'paperwise ollama',
      '本地ai 文档管理',
      'paperwise docker',
      '自托管 pdf 文档库',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise 是自托管文档库，提供 OCR、自动打标签和带引用的回答，适合会运行 Docker 的用户。** **根据我们对源代码的阅读，0.10.2 版的本地 Tesseract OCR 每个 PDF 最多只读三页。**',
    quickAnswerTop: {
      zh: {
        question: '使用 Paperwise 时，文档会留在我自己的电脑上吗？',
        answer: '只有当你分配的模型连接都运行在自己的硬件上才会：OCR 默认使用语言模型，提取和问答同样需要模型。',
        bullets: [
          '接入 OpenAI 或 Gemini 时，文档内容会发送给该服务商。',
          'Ollama、LM Studio 和 llama.cpp 通过兼容 OpenAI 的自定义连接使用。',
          '项目官网称应用不含遥测。',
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
        label: '安装 Paperwise 前要知道',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperwise 是什么',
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
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '项目声明的功能',
        anchor: 'key-features',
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
            text: 'Paperwise 是把一堆文件变成带标签、可提问文档库的自托管网页应用。',
          },
          {
            type: 'plain-terms',
            text: '在 Docker 中运行并上传文件，由你选择的语言模型提取信息，并附页码回答。',
          },
        ],
        items: [
          '维护情况：0.10.2 版日期为 2026 年 11 月 27 日，近三个月内有更新。',
          '许可证：官网标注 MIT，但仓库中没有应用本身的 LICENSE 文件。',
          '部署：包含 API、worker、Redis 和 PostgreSQL 的 Docker Compose。',
          '模型：OCR、元数据提取和问答可分别指定。',
          '移动端：服务器兼容部分 Paperless API，可用 Paperless Mobile。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 2026 年 12 月 25 日查阅的官网、文档和源代码。PromptQuorum 未安装或运行 Paperwise，因此不评价 OCR 质量、回答质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Paperwise 前要知道',
        content: '**官网首页强调本地 OCR 和文件不出本机，安装前请先看以下几点。**',
        items: [
          '首页未明说：[解析代码](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py)对每个 PDF 最多只调用 Tesseract 处理三页，[页面选择](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py)取第 1 页、第 2 页和最后一页。该模式下搜索索引也由这些文字生成。',
          '默认设置：[偏好代码](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py)将 OCR 引擎设为语言模型。此路径同样最多把三页渲染成图片。 关闭自动切换时，文字层质量好的 PDF 仍按提取的文字建立索引。',
          '已知不足：首页提到监视文件夹，但我们在 0.10.2 版中未找到相应代码。双重验证和单点登录仍是未完成的需求（Issue 34、33）。',
          '需留意：不设置 PAPERWISE_DISABLE_SIGNUP 时开放注册；[网页模板](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html)会加载 Google Fonts，浏览器因此会连接 Google。',
          '替代方案：不用语言模型归档可看 [Docspell](/zh/power-local-llm/docspell-review)，与文档对话可看 [Kotaemon](/zh/power-local-llm/kotaemon-review)。',
          '本页补充：集中列出 OCR 页数限制、默认引擎和隐私要点。',
        ],
        note: '以上于 2026 年 12 月 25 日依据 0.10.2 版源代码阅读所得，后续版本可能改变。',
      },
      overview: {
        id: 'what-is',
        title: 'Paperwise 是什么',
        content: [
          '**Paperwise 是代码公开的文档平台，可做 OCR 和文字提取，按类型、往来方、日期和标签整理，并带引用回答问题。** 由 GitHub 账号 [zellux](https://github.com/zellux) 发布。',
          '项目面向账单、保险信件、税务通知、合同等私人文件。支持 PDF、纯文本、Markdown、Office 与 OpenDocument 文件、CSV 和常见图片格式。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Paperwise 通过 Docker Compose 安装；项目发布容器镜像，没有桌面安装程序。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'Docker Compose',
            '获取途径': '[入门指南](https://paperwise.dev/docs/getting-started/)',
          },
          {
            '方式': '源码运行',
            '获取途径': '[代码仓库](https://github.com/zellux/paperwise)，执行 make setup 和 make dev-up',
          },
          {
            '方式': '官网',
            '获取途径': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '官网未找到单独页面',
          },
          {
            '方式': '价格',
            '获取途径': '未列付费方案；云端模型另行计费',
          },
        ],
        note: '查阅版本：0.10.2，为项目最近一次更新，日期 2026 年 11 月 27 日。首次启动前请更换 compose 文件中的示例密钥。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**需要带 Compose 的 Docker Engine 或 Docker Desktop，以及用于提取和问答的模型连接。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '运行环境',
            '资料说明': 'Docker（含 Compose）',
          },
          {
            '项目': '服务',
            '资料说明': 'API、worker、Redis 7、PostgreSQL 16',
          },
          {
            '项目': '模型',
            '资料说明': 'OpenAI、Gemini 或自定义接口',
          },
          {
            '项目': '本地 OCR',
            '资料说明': 'Tesseract 与 pdftoppm，镜像内置',
          },
          {
            '项目': '内存与显卡',
            '资料说明': '未公布最低要求',
          },
        ],
        note: '[模型配置文档](https://paperwise.dev/docs/model-config/)提到有用户通过 Ollama 用 qwen3:8b 做提取和问答、用 minicpm-v 做 OCR。在 Docker 内访问宿主机模型服务器时，请用 host.docker.internal 而不是 localhost。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**哪些内容离开本机，取决于你分配的连接。** 使用托管服务商时，页面图片或文字会发给对方。OCR 用 Tesseract、模型放在自己硬件上，则这些步骤留在本地。',
          '文档和记录保存在 PostgreSQL 与本地数据卷。README 称删除是永久的，没有回收站，请同时备份两个数据卷。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自文档和代码。PromptQuorum 未检查运行实例的网络流量。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '项目声明的功能',
        content: [
          '**以下均为项目方说法，未经测试。**',
        ],
        items: [
          '**带引用问答。** 回答标明依据的页码。',
          '**自定义分类。** 可调整整理用的类别。',
          '**任务分工。** 小模型提取，强模型回答。',
          '**自动切换。** 先尝试本地 OCR；若结果通过质量检查，就会替换原文本，同样受三页限制。',
          '**整夹上传。** 上传页面可一次选择整个文件夹。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**自托管用户**：想要带引用的回答，且已有模型服务器。',
          '**家庭文件**：以下载的账单、对账单等文字型 PDF 为主。',
          '**Paperless Mobile 用户**：想换一个后端做浏览和上传。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**本地 OCR 处理长扫描件。** 由于三页限制，依赖搜索前请用多页扫描件核对。',
          '**中文等非英语文档。** 代码未向 Tesseract 传递语言参数，请先用自己的文件验证。',
          '**OCR 与回答质量。** 项目未公布基准测试，我们也未测。',
          '**许可证全文。** README 指向的 LICENSE 文件在仓库中并不存在。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Docspell](/zh/power-local-llm/docspell-review)',
            '平台': '自托管，Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '用训练的分类器归档文档',
          },
          {
            '应用': '[Kotaemon](/zh/power-local-llm/kotaemon-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '文档对话界面与 RAG 框架',
          },
          {
            '应用': '[DocsGPT](/zh/power-local-llm/docsgpt-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '部分收费 / MIT',
            '主要区别': '知识助手，云端方案可选',
          },
        ],
        note: '请核对各项目现行许可证与限制；均未与 Paperwise 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Paperwise 能完全离线运行吗？',
            a: '文档介绍了本地 Tesseract 和自托管模型服务器，但我们未测试断网部署。网页还会向 Google 请求字体。',
          },
          {
            q: '能配合 Paperless Mobile 吗？',
            a: 'README 称浏览、搜索、筛选和上传等核心操作可用，但并非完整的 Paperless-ngx API。',
          },
          {
            q: '本地使用先选哪个模型？',
            a: '上文运行要求中提到的 Ollama 模型来自用户反馈，仅作起点，并非唯一支持的模型。',
          },
          {
            q: '能固定版本吗？',
            a: '入门指南示范把镜像的 latest 换成版本标签，避免更新悄然到来。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Paperwise 功能聚焦、仍在更新，适合熟悉 Docker、希望对自己文件得到带引用回答的人。注重隐私者要注意：0.10.2 版完全本地的 OCR 路径每个 PDF 只读三页，默认路径则使用你接入的模型。它适合文字型 PDF；长扫描件请先用自己的文件测试，或选择处理全部页面的工具。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[paperwise.dev](https://paperwise.dev)：项目官网，2026 年 12 月 25 日查阅。',
          '[入门指南](https://paperwise.dev/docs/getting-started/)与[模型配置](https://paperwise.dev/docs/model-config/)。',
          '[zellux/paperwise](https://github.com/zellux/paperwise)：README、compose 文件与版本发布。',
          '0.10.2 版的 [parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py)、[页面选择](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py)、[偏好设置](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py)和[网页模板](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Docspell 评测](/zh/power-local-llm/docspell-review)：带 OCR 的自托管文档管理。',
          '[Kotaemon 评测](/zh/power-local-llm/kotaemon-review)：在浏览器里与文档对话。',
          '[DocsGPT 评测](/zh/power-local-llm/docsgpt-review)：自托管知识助手。',
          '[本地 AI 软件目录](/zh/directory)：全部收录工具。',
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
    title: 'مراجعة Paperwise: القراءة المحلية تقتصر على 3 صفحات',
    seoTitle: 'مراجعة Paperwise: ‏OCR المحلي يقرأ ثلاث صفحات فقط',
    intro: '[Paperwise](https://paperwise.dev) تطبيق ويب مستضاف ذاتيًا يقرأ ملفات PDF وغيرها ويوسمها ويجيب عن الأسئلة حولها. تستند هذه المراجعة إلى الموقع الرسمي والوثائق والشيفرة المصدرية للإصدار 0.10.2 (27 نوفمبر 2026)، بعد قراءتها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'Paperwise أرشيف PDF مستضاف ذاتيًا يجيب مع ذكر المصادر، ومحرك OCR الافتراضي فيه هو النموذج لا Tesseract. الإعداد والحدود والخصوصية.',
    twitterDescription: 'في الإصدار 0.10.2 من Paperwise يقرأ OCR المحلي ثلاث صفحات لكل ملف PDF، والمحرك الافتراضي هو النموذج اللغوي.',
    audience: 'لمن يريد حفظ المسوحات والكشوف والعقود في أرشيف مستضاف ذاتيًا ويحتاج إلى معرفة ما يبقى فعلًا على جهازه.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Paperwise',
    targetKeywords: [
      'مراجعة paperwise',
      'paperwise استضافة ذاتية',
      'paperwise ocr',
      'paperwise ollama',
      'إدارة المستندات بالذكاء الاصطناعي المحلي',
      'paperwise docker',
      'أرشيف pdf مستضاف ذاتيًا',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise أرشيف مستندات مستضاف ذاتيًا يضم OCR ووسمًا تلقائيًا وإجابات بمصادرها، لمن يستطيع تشغيل Docker.** **وبحسب قراءتنا للشيفرة، لا يقرأ Tesseract المحلي في الإصدار 0.10.2 أكثر من ثلاث صفحات من كل ملف PDF.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تبقى مستنداتي على جهازي مع Paperwise؟',
        answer: 'فقط إذا كانت اتصالات النماذج التي تعيّنها تعمل على عتادك: يبدأ إعداد OCR على النموذج اللغوي، ويحتاج الاستخراج والإجابة إلى نموذج أيضًا.',
        bullets: [
          'مع اتصال OpenAI أو Gemini تُرسل محتويات المستندات إلى ذلك المزوّد.',
          'يُستخدم Ollama وLM Studio وllama.cpp عبر الاتصال المخصص المتوافق مع OpenAI.',
          'يقول موقع المشروع إن التطبيق خالٍ من القياس عن بُعد.',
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
        label: 'قبل تثبيت Paperwise',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Paperwise؟',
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
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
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
            text: 'Paperwise تطبيق ويب مستضاف ذاتيًا يحوّل كومة المستندات إلى أرشيف موسوم يمكنك سؤاله.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله في Docker وترفع الملفات، فيستخرج النموذج الذي تختاره البيانات ويجيب مع أرقام الصفحات.',
          },
        ],
        items: [
          'الصيانة: يحمل الإصدار 0.10.2 تاريخ 27 نوفمبر 2026، أي أن المشروع حُدّث خلال الأشهر الثلاثة الأخيرة.',
          'الترخيص: يذكر الموقع MIT، لكن المستودع لا يحتوي ملف LICENSE للتطبيق نفسه.',
          'الإعداد: حزمة Docker Compose تضم خدمة API وعاملًا وRedis وPostgreSQL.',
          'النماذج: اختيار منفصل لـ OCR واستخراج البيانات والأسئلة.',
          'الهاتف: يدعم الخادم جزءًا من واجهة Paperless يكفي لتطبيق Paperless Mobile.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد المراجعة على موقع المشروع ووثائقه وشيفرته كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله، لذا لا تقيّم جودة OCR أو الإجابات أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Paperwise',
        content: '**تبرز الصفحة الرئيسية OCR المحلي وبقاء الملفات على الجهاز؛ تحقّق أولًا من النقاط التالية.**',
        items: [
          'ما لا يُذكر أولًا: [شيفرة التحليل](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) تشغّل Tesseract على ثلاث صفحات كحد أقصى لكل ملف، و[اختيار الصفحات](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) يأخذ الأولى والثانية والأخيرة. وفي هذا الوضع يُبنى فهرس البحث من ذلك النص.',
          'الإعداد الافتراضي: [شيفرة التفضيلات](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) تضبط OCR على النموذج اللغوي. وهذا المسار يحوّل أيضًا ثلاث صفحات على الأكثر إلى صور. عند إيقاف التبديل التلقائي تبقى ملفات PDF ذات النص الجيد مفهرسة من النص المستخرج.',
          'نواقص معروفة: تذكر الصفحة الرئيسية مراقبة مجلد، ولم نجد شيفرة لذلك في الإصدار 0.10.2. المصادقة الثنائية وتسجيل الدخول الموحد طلبات ميزات مفتوحة (34 و33).',
          'انتبه: التسجيل مفتوح ما لم تضبط PAPERWISE_DISABLE_SIGNUP، و[قالب الصفحة](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) يحمّل خطوطًا من Google Fonts، فيتصل متصفحك بـ Google.',
          'البدائل: [Docspell](/ar/power-local-llm/docspell-review) للأرشفة دون نموذج لغوي، و[Kotaemon](/ar/power-local-llm/kotaemon-review) للمحادثة مع المستندات.',
          'ما تضيفه هذه الصفحة: حد الصفحات والمحرك الافتراضي ونقاط الخصوصية في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026 من شيفرة الإصدار 0.10.2، وقد يغيّر إصدار لاحق هذه النقاط.',
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Paperwise؟',
        content: [
          '**Paperwise منصة مستندات منشورة الشيفرة تنفّذ OCR واستخراج النص وتصنّف حسب النوع والمرسِل والتاريخ والوسوم، وتجيب مع الاستشهادات.** ينشرها حساب GitHub [zellux](https://github.com/zellux).',
          'يستهدف المشروع الأوراق الخاصة كالفواتير ورسائل التأمين وإشعارات الضرائب والعقود. يقبل PDF والنص وMarkdown وملفات Office وOpenDocument وCSV وصيغ الصور الشائعة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**يُثبَّت Paperwise عبر Docker Compose؛ وينشر المشروع صورة حاوية دون مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Docker Compose',
            'طريقة الحصول': '[دليل البدء](https://paperwise.dev/docs/getting-started/)',
          },
          {
            'الخيار': 'من المصدر',
            'طريقة الحصول': '[المستودع](https://github.com/zellux/paperwise) ثم make setup وmake dev-up',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة مستقلة في الموقع',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'لا خطة مدفوعة؛ النماذج السحابية تُحاسَب',
          },
        ],
        note: 'الإصدار المُراجَع: 0.10.2، وهو آخر تحديث للمشروع بتاريخ 27 نوفمبر 2026. استبدل السر المثالي في ملف compose قبل التشغيل الأول.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تحتاج إلى Docker Engine أو Docker Desktop مع Compose، واتصال بنموذج للاستخراج والإجابة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'بيئة التشغيل',
            'ما تقوله المصادر': 'Docker مع Compose',
          },
          {
            'البند': 'الخدمات',
            'ما تقوله المصادر': 'API وعامل وRedis 7 وPostgreSQL 16',
          },
          {
            'البند': 'النموذج',
            'ما تقوله المصادر': 'OpenAI أو Gemini أو نقطة مخصصة',
          },
          {
            'البند': 'OCR المحلي',
            'ما تقوله المصادر': 'Tesseract وpdftoppm ضمن الصورة',
          },
          {
            'البند': 'الذاكرة والمعالج',
            'ما تقوله المصادر': 'لا حد أدنى منشور',
          },
        ],
        note: 'يذكر [دليل النماذج](https://paperwise.dev/docs/model-config/) أن مستخدمين يستعملون qwen3:8b للاستخراج والإجابة وminicpm-v للـ OCR عبر Ollama. من داخل Docker استخدم host.docker.internal بدل localhost للوصول إلى خادم النماذج.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**ما يغادر جهازك يعتمد على الاتصالات التي تعيّنها.** مع مزوّد مستضاف تُرسل صور الصفحات أو النص إليه. ومع Tesseract وخادم نماذج على عتادك تبقى هذه الخطوات محلية.',
          'تُحفظ المستندات والسجلات في PostgreSQL ووحدة تخزين محلية. ويقول ملف README إن الحذف نهائي دون سلة محذوفات، فانسخ الوحدتين احتياطيًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه النقاط من الوثائق والشيفرة. لم تفحص PromptQuorum حركة الشبكة لنسخة عاملة.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**كل ما يلي من أقوال المشروع ولم يُختبر.**',
        ],
        items: [
          '**إجابات موثقة.** تذكر الصفحات التي استندت إليها.',
          '**تصنيف خاص.** يمكنك تعديل فئات الفرز.',
          '**توزيع المهام.** نموذج صغير للاستخراج وأقوى للإجابة.',
          '**تبديل تلقائي.** يُجرَّب OCR المحلي أولًا، وإذا اجتازت نتيجته فحص الجودة حلّت محل النص، مع حد الصفحات الثلاث نفسه.',
          '**رفع مجلد.** تتيح صفحة الرفع اختيار مجلد كامل.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يستضيف خدماته** ويريد إجابات بمصادرها ولديه خادم نماذج.',
          '**الأسر** التي أغلب ملفاتها نصية ككشوف وفواتير منزّلة.',
          '**مستخدمو Paperless Mobile** الراغبون في تجربة خادم آخر للتصفح والرفع.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**المسوحات الطويلة مع OCR المحلي.** بسبب حد الصفحات الثلاث، اختبر مسحًا متعدد الصفحات قبل الاعتماد على البحث.',
          '**المستندات العربية وغير الإنجليزية مع Tesseract.** لا تمرّر الشيفرة خيار لغة، فجرّب ملفاتك أولًا.',
          '**جودة OCR والإجابات.** لا يوجد قياس منشور ولم نجرِ قياسًا.',
          '**نص الترخيص.** يحيل README إلى ملف LICENSE غير موجود في المستودع.',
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
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Docspell](/ar/power-local-llm/docspell-review)',
            'المنصات': 'استضافة ذاتية، Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'يؤرشف المستندات بمصنّف مدرَّب',
          },
          {
            'التطبيق': '[Kotaemon](/ar/power-local-llm/kotaemon-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'واجهة محادثة مع المستندات وإطار RAG',
          },
          {
            'التطبيق': '[DocsGPT](/ar/power-local-llm/docsgpt-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الترخيص': 'مجاني مع مدفوع / MIT',
            'الفرق الأساسي': 'مساعد معرفة بخطة سحابية اختيارية',
          },
        ],
        note: 'تحقّق من ترخيص كل مشروع وحدوده الحالية؛ لم يُختبر أي منها مقابل Paperwise.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Paperwise دون اتصال تمامًا؟',
            a: 'تصف الوثائق Tesseract المحلي وخوادم النماذج الذاتية، لكننا لم نختبر إعدادًا مقطوعًا عن الشبكة. كما تطلب الواجهة خطوطًا من Google.',
          },
          {
            q: 'هل يعمل مع Paperless Mobile؟',
            a: 'نعم للمهام الأساسية كالتصفح والبحث والتصفية والرفع وفق README، وليس واجهة Paperless-ngx كاملة.',
          },
          {
            q: 'بأي نموذج أبدأ محليًا؟',
            a: 'نماذج Ollama المذكورة في المتطلبات أعلاه نقاط بدء أبلغ عنها المستخدمون، وليست الوحيدة المدعومة.',
          },
          {
            q: 'هل يمكن تثبيت إصدار معيّن؟',
            a: 'يبيّن دليل البدء وضع وسم الإصدار بدل latest في صورة الحاوية حتى لا تصل التحديثات دون علمك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Paperwise أرشيف مركّز ومستمر التحديث لمن يتقن Docker ويريد إجابات موثقة عن أوراقه. والملاحظة المهمة للخصوصية: في الإصدار 0.10.2 يقرأ مسار OCR المحلي بالكامل ثلاث صفحات فقط من كل ملف، بينما يستخدم المسار الافتراضي النموذج الذي تربطه. يناسب ملفات PDF النصية؛ أما المسوحات الطويلة فاختبرها بملفاتك أو اختر أداة تعالج كل الصفحات.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[paperwise.dev](https://paperwise.dev)، موقع المشروع، قُرئ في 25 ديسمبر 2026.',
          '[دليل البدء](https://paperwise.dev/docs/getting-started/) و[إعداد النماذج](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise)، ملف README وملف compose والإصدارات.',
          'ملفات [parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py) و[اختيار الصفحات](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py) و[التفضيلات](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py) و[قالب الويب](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html) في الإصدار 0.10.2.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Docspell](/ar/power-local-llm/docspell-review): إدارة مستندات مستضافة ذاتيًا مع OCR.',
          '[مراجعة Kotaemon](/ar/power-local-llm/kotaemon-review): محادثة مع المستندات في المتصفح.',
          '[مراجعة DocsGPT](/ar/power-local-llm/docsgpt-review): مساعد معرفة مستضاف ذاتيًا.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): جميع الأدوات المدرجة.',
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
    title: 'Paperwise 리뷰: 로컬 OCR은 PDF당 3쪽만 읽습니다',
    seoTitle: 'Paperwise 리뷰: 로컬 OCR은 PDF당 3쪽만 읽습니다',
    intro: '[Paperwise](https://paperwise.dev)는 PDF 등의 문서를 읽고 태그를 달며 질문에 답하는 셀프 호스팅 웹 앱입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 문서, 0.10.2 버전(2026년 11월 27일) 소스 코드를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Paperwise는 출처를 달아 답하는 셀프 호스팅 PDF 보관함입니다. OCR 기본값은 Tesseract가 아니라 언어 모델입니다. 설치, 제한, 개인정보를 정리했습니다.',
    twitterDescription: 'Paperwise 0.10.2에서 로컬 Tesseract OCR은 PDF당 3쪽만 읽으며, 기본 OCR 엔진은 언어 모델입니다.',
    audience: '스캔본, 명세서, 계약서를 셀프 호스팅 보관함에 두고 싶고, 무엇이 내 컴퓨터에 남는지 먼저 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Paperwise 리뷰',
    targetKeywords: [
      'paperwise 리뷰',
      'paperwise 셀프 호스팅',
      'paperwise ocr',
      'paperwise ollama',
      '로컬 ai 문서 관리',
      'paperwise docker',
      '셀프 호스팅 pdf 보관',
    ],
    current_models_mentioned: [
      'qwen3:8b',
      'minicpm-v',
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Paperwise는 OCR, 자동 태그, 출처가 달린 답변을 제공하는 셀프 호스팅 문서 보관함으로, Docker를 운영할 수 있는 분에게 맞습니다.** **소스 코드를 읽어 본 결과, 0.10.2 버전의 로컬 Tesseract OCR은 PDF당 최대 3쪽만 읽습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Paperwise를 쓰면 문서가 내 컴퓨터에 남습니까?',
        answer: '지정한 모델 연결이 모두 직접 운영하는 장비에서 돌아갈 때만 그렇습니다. OCR은 처음에 언어 모델로 설정되어 있고, 추출과 답변에도 모델이 필요합니다.',
        bullets: [
          'OpenAI나 Gemini를 연결하면 문서 내용이 해당 업체로 전송됩니다.',
          'Ollama, LM Studio, llama.cpp는 OpenAI 호환 사용자 지정 연결로 사용합니다.',
          '프로젝트 사이트는 앱에 원격 수집 기능이 없다고 밝힙니다.',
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
        label: 'Paperwise 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Paperwise란',
        anchor: 'what-is',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '프로젝트가 밝힌 기능',
        anchor: 'key-features',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 항목',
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
            text: 'Paperwise는 쌓인 문서를 태그가 달리고 질문할 수 있는 보관함으로 바꾸는 셀프 호스팅 웹 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Docker에서 실행해 파일을 올리면, 선택한 언어 모델이 내용을 추출하고 쪽 번호와 함께 답합니다.',
          },
        ],
        items: [
          '유지 관리: 0.10.2 버전의 날짜는 2026년 11월 27일로, 최근 3개월 안에 업데이트되었습니다.',
          '라이선스: 사이트는 MIT라고 표기하지만 저장소에는 앱 자체의 LICENSE 파일이 없습니다.',
          '구성: API, 워커, Redis, PostgreSQL로 이루어진 Docker Compose입니다.',
          '모델: OCR, 메타데이터 추출, 질의응답을 따로 지정합니다.',
          '모바일: Paperless API 일부를 지원해 Paperless Mobile 앱을 쓸 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 확인한 사이트, 문서, 소스 코드에 근거합니다. PromptQuorum은 Paperwise를 실행하지 않았으므로 OCR 품질, 답변 품질, 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Paperwise 설치 전 확인',
        content: '**첫 화면은 로컬 OCR과 파일이 밖으로 나가지 않는다는 점을 강조합니다. 먼저 다음 사항을 확인하십시오.**',
        items: [
          '앞에서 말하지 않는 점: [분석 코드](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py)는 PDF당 최대 3쪽만 Tesseract로 처리하며, [쪽 선택](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py)은 1쪽, 2쪽, 마지막 쪽을 고릅니다. 이 방식에서는 검색 색인도 그 글로 만듭니다.',
          '기본 설정: [설정 코드](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py)는 OCR 엔진을 언어 모델로 둡니다. 이 경로도 최대 3쪽만 이미지로 만듭니다. 자동 전환을 끈 상태에서는 글자 정보가 좋은 PDF가 추출한 글로 색인됩니다.',
          '알려진 빈틈: 첫 화면은 폴더 감시를 언급하지만 0.10.2 버전에서는 해당 코드를 찾지 못했습니다. 2단계 인증과 SSO는 아직 열린 기능 요청입니다(이슈 34, 33).',
          '주의: PAPERWISE_DISABLE_SIGNUP을 설정하지 않으면 가입이 열려 있고, [화면 템플릿](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html)이 Google Fonts를 불러와 브라우저가 Google에 접속합니다.',
          '대안: 언어 모델 없이 정리하려면 [Docspell](/ko/power-local-llm/docspell-review), 문서와 대화하려면 [Kotaemon](/ko/power-local-llm/kotaemon-review)이 있습니다.',
          '이 페이지가 더하는 것: OCR 쪽수 제한, 기본 엔진, 개인정보 관련 사항을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 0.10.2 버전 소스 코드에서 확인했으며, 이후 버전에서는 달라질 수 있습니다.',
      },
      overview: {
        id: 'what-is',
        title: 'Paperwise란',
        content: [
          '**Paperwise는 OCR과 글 추출을 하고 유형, 발신처, 날짜, 태그로 정리하며 인용과 함께 답하는, 코드가 공개된 문서 플랫폼입니다.** GitHub 계정 [zellux](https://github.com/zellux)가 배포합니다.',
          '청구서, 보험 안내, 세금 고지, 계약서 같은 개인 서류를 대상으로 합니다. PDF, 텍스트, Markdown, Office와 OpenDocument, CSV, 일반 이미지 형식을 받습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Paperwise는 Docker Compose로 설치합니다. 컨테이너 이미지를 배포하며 데스크톱 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '방식',
          '받는 곳',
        ],
        rows: [
          {
            '방식': 'Docker Compose',
            '받는 곳': '[시작 가이드](https://paperwise.dev/docs/getting-started/)',
          },
          {
            '방식': '소스에서',
            '받는 곳': '[저장소](https://github.com/zellux/paperwise)에서 make setup, make dev-up',
          },
          {
            '방식': '웹사이트',
            '받는 곳': '[paperwise.dev](https://paperwise.dev)',
          },
          {
            '방식': '개인정보 처리방침',
            '받는 곳': '사이트에서 별도 페이지를 찾지 못함',
          },
          {
            '방식': '가격',
            '받는 곳': '유료 요금제 없음, 클라우드 모델은 별도 과금',
          },
        ],
        note: '확인한 버전: 0.10.2. 프로젝트의 마지막 업데이트로 2026년 11월 27일자입니다. 첫 실행 전에 compose 파일의 예시 비밀 값을 바꾸십시오.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Compose를 지원하는 Docker Engine 또는 Docker Desktop과, 추출과 답변에 쓸 모델 연결이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '실행 환경',
            '출처의 설명': 'Docker와 Compose',
          },
          {
            '항목': '서비스',
            '출처의 설명': 'API, 워커, Redis 7, PostgreSQL 16',
          },
          {
            '항목': '모델',
            '출처의 설명': 'OpenAI, Gemini 또는 자체 엔드포인트',
          },
          {
            '항목': '로컬 OCR',
            '출처의 설명': 'Tesseract, pdftoppm (이미지에 포함)',
          },
          {
            '항목': 'RAM과 GPU',
            '출처의 설명': '최소 사양 미공개',
          },
        ],
        note: '[모델 설정 문서](https://paperwise.dev/docs/model-config/)는 Ollama에서 추출과 답변에 qwen3:8b, OCR에 minicpm-v를 쓴 사용자 보고를 소개합니다. Docker 안에서 호스트의 모델 서버에 접속할 때는 localhost 대신 host.docker.internal을 쓰십시오.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**무엇이 밖으로 나가는지는 지정한 연결에 달려 있습니다.** 호스팅 업체를 쓰면 쪽 이미지나 글이 그곳으로 전송됩니다. OCR에 Tesseract를 쓰고 모델 서버를 직접 운영하면 이 과정은 로컬에 머뭅니다.',
          '문서와 기록은 PostgreSQL과 로컬 데이터 볼륨에 저장됩니다. README에 따르면 삭제는 영구적이며 휴지통이 없으므로 두 볼륨을 모두 백업하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 내용은 문서와 코드에 근거합니다. PromptQuorum은 실행 중인 서버의 네트워크 통신을 조사하지 않았습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**아래 항목은 모두 프로젝트가 밝힌 내용이며 시험하지 않았습니다.**',
        ],
        items: [
          '**출처가 달린 답변.** 근거가 된 쪽을 표시합니다.',
          '**자체 분류.** 정리용 분류를 조정할 수 있습니다.',
          '**작업 분담.** 작은 모델이 추출하고 강한 모델이 답할 수 있습니다.',
          '**자동 전환.** 먼저 로컬 OCR을 시도하고, 결과가 품질 검사를 통과하면 본문을 대체합니다. 3쪽 제한은 같습니다.',
          '**폴더 업로드.** 업로드 화면에서 폴더를 통째로 고를 수 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**셀프 호스팅 사용자** 중 출처 있는 답변을 원하고 모델 서버가 있는 분.',
          '**가정 서류**가 내려받은 명세서, 청구서 같은 글자 PDF 위주인 경우.',
          '**Paperless Mobile 사용자** 중 열람과 업로드용 다른 서버를 써 보려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 항목',
        items: [
          '**로컬 OCR의 긴 스캔본.** 3쪽 제한이 있으므로 검색을 믿기 전에 여러 쪽 스캔으로 확인하십시오.',
          '**한글 문서.** 코드는 Tesseract에 언어 옵션을 전달하지 않습니다. 한글 스캔을 로컬 OCR에 맡기기 전에 본인 문서로 확인하십시오.',
          '**OCR과 답변 품질.** 공개된 벤치마크가 없고 저희도 측정하지 않았습니다.',
          '**라이선스 전문.** README는 LICENSE 파일을 가리키지만 저장소에 없습니다.',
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
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Docspell](/ko/power-local-llm/docspell-review)',
            '플랫폼': '셀프 호스팅, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '학습한 분류기로 문서를 정리',
          },
          {
            '앱': '[Kotaemon](/ko/power-local-llm/kotaemon-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '문서 대화 화면과 RAG 프레임워크',
          },
          {
            '앱': '[DocsGPT](/ko/power-local-llm/docsgpt-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '선택형 클라우드 요금제가 있는 지식 도우미',
          },
        ],
        note: '각 프로젝트의 현재 라이선스와 제한을 확인하십시오. Paperwise와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Paperwise는 완전히 오프라인으로 작동합니까?',
            a: '문서는 로컬 Tesseract와 자체 모델 서버를 설명하지만, 네트워크를 끊은 구성은 시험하지 않았습니다. 화면은 Google 글꼴도 요청합니다.',
          },
          {
            q: 'Paperless Mobile과 함께 쓸 수 있습니까?',
            a: 'README에 따르면 열람, 검색, 필터, 업로드 같은 핵심 작업이 가능합니다. 전체 Paperless-ngx API는 아닙니다.',
          },
          {
            q: '로컬에서는 어떤 모델로 시작합니까?',
            a: '위 요구 사항에서 언급한 Ollama 모델은 사용자 보고에 따른 출발점이며, 지원 모델이 그것뿐이라는 뜻은 아닙니다.',
          },
          {
            q: '버전을 고정할 수 있습니까?',
            a: '시작 가이드는 컨테이너 이미지의 latest 대신 버전 태그를 쓰는 방법을 보여 줍니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Paperwise는 Docker에 익숙하고 자신의 서류에 대해 출처 있는 답을 원하는 분에게 맞는, 업데이트가 이어지는 보관함입니다. 개인정보를 중시한다면 0.10.2 버전의 완전 로컬 OCR 경로는 PDF당 3쪽만 읽고, 기본 경로는 연결한 모델을 쓴다는 점이 걸림돌입니다. 글자 PDF에는 적합하지만, 긴 스캔본은 본인 파일로 시험하거나 모든 쪽을 처리하는 도구를 고르십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[paperwise.dev](https://paperwise.dev), 프로젝트 사이트, 2026년 12월 25일 확인.',
          '[시작 가이드](https://paperwise.dev/docs/getting-started/)와 [모델 설정](https://paperwise.dev/docs/model-config/).',
          '[zellux/paperwise](https://github.com/zellux/paperwise), README, compose 파일, 릴리스.',
          '0.10.2 버전의 [parsing.py](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py), [쪽 선택](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing_support.py), [설정](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py), [웹 템플릿](https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Docspell 리뷰](/ko/power-local-llm/docspell-review): OCR을 갖춘 셀프 호스팅 문서 관리.',
          '[Kotaemon 리뷰](/ko/power-local-llm/kotaemon-review): 브라우저에서 문서와 대화.',
          '[DocsGPT 리뷰](/ko/power-local-llm/docsgpt-review): 셀프 호스팅 지식 도우미.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 등록된 모든 도구.',
        ],
      },
    },
  },
}
