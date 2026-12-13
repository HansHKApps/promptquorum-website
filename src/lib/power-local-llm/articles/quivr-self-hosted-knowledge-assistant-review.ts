// Power Local LLM — Quivr review (V2: self-hosted search and alerts engine)
// Slug: quivr-self-hosted-knowledge-assistant-review
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).
// Disambiguation note: this article covers github.com/The-Vibe-Company/quivr (formerly QuivrHQ/quivr).
// V2 replaced the V1 quivr-core library on main (2026); V1 is kept at the v1-final tag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-en.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating Quivr for search and alerts over incoming documents, and readers who still think of Quivr as a self-hosted "second brain" chat app',
    primaryTerm: 'Quivr',
    title: 'Quivr Review: The Former "Second Brain" Is Now a Search Engine',
    seoTitle: 'Quivr Review: V2 Is a Self-Hosted Search and Alerts Engine',
    intro: 'Many descriptions of Quivr still show a chat interface for your own files, or the quivr-core Python RAG library. The current repository is neither: Quivr V2 replaced that code and is now a self-hosted engine for search and alerts over a stream of content.',
    metaDescription: 'Quivr V2 is an MIT-licensed, self-hosted engine for document search and alerts, not a chat app or RAG library. Setup, limits and where V1 went.',
    readTime: '9 min read',
    targetKeywords: [
      'Quivr review',
      'what is Quivr',
      'is Quivr still maintained',
      'Quivr github',
      'Quivr self-hosted',
      'Quivr alternative',
    ],
    leadAnswerBlock: 'Quivr is an open-source (MIT) engine that makes incoming documents and images searchable and alerts your app when new content matches a rule. It is no longer a "second brain" chat app or the quivr-core Python library, and it is actively developed: the last commit is dated December 12, 2026.',
    quickAnswerTop: {
      en: {
        question: 'What is Quivr today?',
        answer: 'Quivr V2 is a self-hosted, MIT-licensed engine: you send documents through an HTTP API or connect a source, search them by keyword or meaning, and get alerts when new content matches a rule. The last commit is from December 12, 2026. The older quivr-core library (V1) is kept at the v1-final tag.',
        bullets: [
          'Self-hosted engine with an HTTP API, started with Docker Compose',
          'Keyword, semantic and hybrid search (hybrid is the default)',
          'Alerts on new content, delivered to your app as signed webhooks',
          'MIT license; latest release v2.29.1 (December 10, 2026)',
          'Last commit: December 12, 2026',
          'V1 (quivr-core, Apache 2.0) is preserved at the v1-final tag',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'TL;DR',
        anchor: 'tldr',
      },
      {
        label: 'Is Quivr Still Maintained?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'What Is Quivr?',
        anchor: 'what-is-quivr',
      },
      {
        label: 'What Does Quivr Support?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'How Do You Install and Self-Host Quivr?',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Who Should Use Quivr?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr vs. Alternatives',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'Common Mistakes',
        anchor: 'common-mistakes',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR — Quivr in 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr is a self-hosted, MIT-licensed engine for search and alerts over incoming documents and images; its last commit is dated December 12, 2026.',
          },
          {
            type: 'plain-terms',
            text: 'Older write-ups describe Quivr as a browser "second brain" or a Python RAG library. Today it is a server you run yourself and connect your own application, feeds or AI agent to.',
          },
        ],
        items: [
          'MIT license — the repository is [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr), where old QuivrHQ links redirect',
          'Actively developed: last commit December 12, 2026; latest release v2.29.1 on December 10, 2026',
          'V2 is a new code base: version 2.0.0 was released on October 29, 2026',
          'It returns matching passages and sends alerts; it is not a chat assistant that writes answers',
          'Running it takes Docker and several services, not a single pip install',
          'For a ready-to-use document chat app, look at AnythingLLM instead',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'If you want to upload files in a browser and chat with them, Quivr V2 is not built for that. PromptQuorum has not run Quivr V2; this review is based on its repository and documentation.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Is Quivr Still Maintained?',
        content: [
          'Yes. The GitHub repository is not archived, its last commit is dated December 12, 2026, and release v2.29.1 was published on December 10, 2026.',
          'What changed is the product. The V1 code, last committed on June 19, 2025, was replaced on the main branch by Quivr V2. The maker, The Vibe Company, keeps V1 at the [v1-final tag](https://github.com/The-Vibe-Company/quivr/tree/v1-final) and describes Quivr as its open-source engine.',
        ],
        itemHeadings: true,
        columns: [
          'Signal',
          'Finding',
        ],
        rows: [
          {
            Signal: 'Last commit to main branch',
            Finding: 'December 12, 2026',
          },
          {
            Signal: 'Latest release',
            Finding: 'v2.29.1, December 10, 2026',
          },
          {
            Signal: 'First stable V2 release',
            Finding: '2.0.0, October 29, 2026',
          },
          {
            Signal: 'License',
            Finding: 'MIT since September 28, 2026; V1 code is Apache 2.0',
          },
          {
            Signal: 'V1 code',
            Finding: 'Kept at the v1-final tag, last commit June 19, 2025',
          },
          {
            Signal: 'Old PyPI package',
            Finding: 'quivr-core 0.0.26, published December 10, 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Security fixes target only the newest 2.x release, and the security policy promises no response time. Plan to upgrade regularly.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'What Is Quivr?',
        content: 'Quivr is an open-source engine that turns a stream of documents and images into search and alerts. Your application sends content through an HTTP API, or a source plugin collects it, and Quivr indexes it so you can search it or be notified about it.',
        items: [
          'Sources: your own app through the API, RSS and Atom feeds, Microsoft 365 mail, X lists and object storage',
          'Search: keyword, meaning or both, returning the matching passage with its document and version',
          'Alerts: keyword rules run locally; rules described in plain language use a classifier service or local vectors',
          'Agents: an MCP server lets AI agents search your collections and cite passages',
          'History: corrected documents become new versions instead of overwriting the old text',
          'Stack: a Go API and worker with PostgreSQL, S3-compatible storage, Temporal and Weaviate',
        ],
        note: 'The Vibe Company states that Quivr began in 2023 and took its founders into Y Combinator (W24). quivr.com now redirects to the company\'s Quivr page.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'What Document Types, Models and Vector Stores Does Quivr Support?',
        content: 'Quivr reads plain text directly and uses plugins for PDF, NewsML-G2 and image metadata. Text is embedded with EmbeddingGemma 2 and indexed in Weaviate.',
        items: [
          'Text files are read directly; PDF text extraction covers selectable text only, with no OCR for scans',
          'Images: JPEG, PNG and WebP metadata; searching images by meaning needs a GPU embedding endpoint',
          'Audio: a transcription plugin exists but is not enabled by default and needs an OpenAI-compatible endpoint; no video search',
          'Embeddings: EmbeddingGemma 2, which runs on CPU for text in the standard setup',
          'Vector index: Weaviate; files live in S3-compatible storage and records in PostgreSQL',
          'Reranking: HTTP and Jev reranker plugins are experimental and not enabled by default',
        ],
        note: 'Documented limits: 1 MiB per document sent in a request, 100 documents or 10 MiB per batch, 1 GiB per uploaded file, 256 KiB of indexed text per version and 50 results per search.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'How Do You Install and Self-Host Quivr?',
        content: 'For a first try on your own computer you run Quivr from a checkout with Make and Docker. For a server, each release ships a Docker Compose bundle.',
        numberedItems: [
          'Use Linux x86-64 or an Apple Silicon Mac with Git, Make, Docker with Compose v2, the Go version in go.mod, Python 3.12, curl and jq. On a Mac, enable x86-64 emulation in Docker Desktop.',
          'Run git clone https://github.com/The-Vibe-Company/quivr.git, then cd quivr and make dev. The first start downloads about 1 GB and runs on a CPU.',
          'Load the local API address and key into your shell with eval "$(make -s env)".',
          'Create a collection with POST /v0/corpora, then send a document with POST /v0/records and check its receipt until it is searchable.',
          'Search with POST /v0/search in lexical, semantic or hybrid mode. Run make down to stop the stack and keep its data.',
          'For a server, take the Compose bundle from a GitHub release: Linux amd64, Compose 2.24 or later, at least 16 GiB RAM and 4 CPU cores. Run python3 setup.py init, python3 setup.py prepare and docker compose up -d.',
        ],
        faqs: [
          {
            q: 'Do I need a server or Docker to run Quivr?',
            a: 'You need Docker. Quivr V2 is an API, a worker and several storage and index services, started together with Docker Compose. A laptop is enough for a trial; the documentation describes the single-machine bundle as a setup for evaluation, without high availability.',
          },
          {
            q: 'Can Quivr run offline?',
            a: 'The documentation describes an offline setup: prepare the model and pull the images first, then set QUIVR_OFFLINE=1. Meaning alerts that use an external classifier need that service and will not work offline.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Who Should Use Quivr?',
        content: 'Quivr V2 fits teams that receive a steady flow of content and want to search it and be alerted to it from their own software. It is not an end-user app.',
        subsections: [
          {
            title: 'Use Quivr if',
            list: [
              'You collect news, mail, posts or files continuously and want one searchable index',
              'You want keyword or meaning alerts sent to your own system as webhooks',
              'You want an AI agent to search your documents through MCP and cite passages',
              'You can operate a multi-service Docker deployment',
            ],
          },
          {
            title: 'Avoid Quivr if',
            list: [
              'You want a ready-made chat with your documents in the browser',
              'You need OCR for scanned PDFs or search inside video',
              'You need user accounts, quotas or billing built in: your application has to provide them',
              'You want to keep a quivr-core integration unchanged: that is V1, not the current code',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr vs. Alternatives',
        content: 'The tools below solve a related problem with a different shape. AnythingLLM, Khoj and PrivateGPT are aimed at chatting with documents. Khoj\'s last commit is more than three months old.',
        columns: [
          'Tool',
          'Shape',
          'License',
          'Best For',
          'Last Commit',
        ],
        rows: [
          {
            Tool: '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            Shape: 'Search and alerts engine, API',
            License: 'MIT',
            'Best For': 'Search and alerts over incoming content',
            'Last Commit': 'December 12, 2026',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Shape: 'Chat app, desktop and Docker',
            License: 'MIT',
            'Best For': 'Ready-to-use document chat',
            'Last Commit': 'December 11, 2026',
          },
          {
            Tool: '[Khoj](https://khoj.dev)',
            Shape: 'Chat app with agents',
            License: 'AGPL-3.0',
            'Best For': 'Personal "second brain" with automations',
            'Last Commit': 'August 2, 2026',
          },
          {
            Tool: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            Shape: 'API and web UI',
            License: 'Apache 2.0',
            'Best For': 'Document Q&A with local models',
            'Last Commit': 'December 3, 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Evaluating Quivr Now',
        content: 'Most mistakes come from reading about one Quivr and installing another.',
        subsections: [
          {
            title: 'Mistake 1: Expecting a "second brain" chat app',
            content: 'The browser app with brains and chat that many articles describe is not what the main branch contains. Quivr V2 ships an API, a command line and an optional monitoring web demo.',
          },
          {
            title: 'Mistake 2: Following quivr-core tutorials against the current repository',
            content: 'pip install quivr-core still installs the V1 library from PyPI (version 0.0.26, Python 3.11 or later). Tutorials written for it do not apply to V2; use the v1-final tag for the matching source.',
          },
          {
            title: 'Mistake 3: Expecting alerts or search to cover everything',
            content: 'New alerts only judge documents that arrive after they are switched on, keyword alerts match whole words without stemming, and scanned PDFs need OCR before you upload them.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Quivr still maintained?',
            a: 'Yes. The last commit is dated December 12, 2026 and release v2.29.1 was published on December 10, 2026. The maintained product is Quivr V2, not the older quivr-core library.',
          },
          {
            q: 'Is Quivr a self-hosted "second brain" chat app?',
            a: 'Not any more. Quivr V2 is a self-hosted engine for search and alerts, used through an HTTP API. It returns passages from your documents rather than chatting with you. The web demo has an optional research agent that is off unless you configure a model endpoint.',
          },
          {
            q: 'What license is Quivr released under?',
            a: 'MIT for the current code. The V1 code at the v1-final tag is Apache 2.0.',
          },
          {
            q: 'Does Quivr need a local LLM or Ollama?',
            a: 'Search does not need an LLM. It uses the EmbeddingGemma 2 embedding model, which runs locally for text. The V2 documentation does not describe an Ollama integration.',
          },
          {
            q: 'What file types can Quivr ingest?',
            a: 'Plain text directly, and PDF with selectable text, NewsML-G2 and JPEG, PNG or WebP image metadata through plugins. Scanned PDFs need OCR first.',
          },
          {
            q: 'What vector database does Quivr use?',
            a: 'Weaviate, alongside PostgreSQL for records and S3-compatible storage for files. The PGVector and FAISS support often quoted belongs to V1.',
          },
          {
            q: 'How is Quivr different from AnythingLLM or Khoj?',
            a: 'AnythingLLM and Khoj are apps you open and chat with. Quivr is infrastructure: it collects content, indexes it and notifies your software when something matches.',
          },
          {
            q: 'Can I still use quivr-core?',
            a: 'Yes. The package is still on PyPI as version 0.0.26 and the V1 source is at the v1-final tag. New development happens in V2, and the security policy covers only the newest 2.x release.',
          },
          {
            q: 'Is Quivr V2 ready for production?',
            a: 'The two official sources differ. The documentation calls the HTTP API stable across 2.x releases, while the maker\'s Quivr page says V2 is at the evaluation stage. Test it on your own content and load before relying on it.',
          },
          {
            q: 'Does Quivr send my documents anywhere?',
            a: 'In the default local setup document text stays in your installation. Plugins you configure can send it out, for example meaning alerts judged by TypeSafe Jev or a remote embedding endpoint.',
          },
          {
            q: 'Is Quivr suitable for a small company?',
            a: 'Only with technical staff. Quivr has no user accounts and needs someone to run Docker services, backups and upgrades. For a ready-made document chat, AnythingLLM is the simpler starting point.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr on GitHub',
            description: 'The repository, README, changelog and MIT license.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Quivr documentation',
            description: 'Installation, search, alerts and plugins.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Quivr known limits',
            description: 'Supported formats, size limits and platforms.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (v1-final tag)',
            description: 'The preserved V1 code base.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core on PyPI',
            description: 'The V1 Python package and its release history.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'Quivr page by The Vibe Company',
            description: 'Maker\'s description, history and production status.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI for RAG](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — deployable self-hosted document chat platforms compared.',
          '[Chat With 1,000 PDFs Locally](/power-local-llm/chat-with-1000-pdfs-locally) — a document chat setup with a working interface.',
          '[Local AI Software Directory](/directory) — the catalog of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-de.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'Entwickler und Teams, die Quivr für Suche und Benachrichtigungen über eingehende Dokumente prüfen, sowie Leser, die Quivr noch für eine selbst gehostete „Second Brain“-Chat-App halten',
    primaryTerm: 'Quivr',
    title: 'Quivr-Rezension: Aus dem „Second Brain“ wurde eine Suchmaschine',
    seoTitle: 'Quivr-Rezension: V2 ist eine Engine für Suche und Alerts',
    intro: 'Viele Beschreibungen zeigen Quivr noch als Chat-Oberfläche für eigene Dateien oder als RAG-Bibliothek quivr-core. Das aktuelle Repository ist keines von beidem: Quivr V2 hat diesen Code ersetzt und ist heute eine selbst gehostete Engine für Suche und Alerts über einen Strom von Inhalten.',
    metaDescription: 'Quivr V2 ist eine selbst gehostete Engine unter MIT-Lizenz für Dokumentsuche und Alerts, keine Chat-App mehr. Installation, Grenzen und Verbleib von V1.',
    readTime: '10 Min. Lesezeit',
    targetKeywords: [
      'Quivr Test',
      'was ist Quivr',
      'wird Quivr noch gepflegt',
      'Quivr GitHub',
      'Quivr selbst hosten',
      'Quivr Alternative',
    ],
    leadAnswerBlock: 'Quivr ist eine quelloffene Engine (MIT), die eingehende Dokumente und Bilder durchsuchbar macht und Ihre Anwendung benachrichtigt, wenn neuer Inhalt zu einer Regel passt. Quivr ist weder mehr eine „Second Brain“-Chat-App noch die Python-Bibliothek quivr-core und wird aktiv entwickelt: Der letzte Commit stammt vom 12. Dezember 2026.',
    quickAnswerTop: {
      de: {
        question: 'Was ist Quivr heute?',
        answer: 'Quivr V2 ist eine selbst gehostete Engine unter MIT-Lizenz: Sie senden Dokumente über eine HTTP-API oder binden eine Quelle an, suchen nach Stichwort oder Bedeutung und erhalten Alerts, wenn neuer Inhalt zu einer Regel passt. Der letzte Commit ist vom 12. Dezember 2026. Die ältere Bibliothek quivr-core (V1) liegt unter dem Tag v1-final.',
        bullets: [
          'Selbst gehostete Engine mit HTTP-API, gestartet mit Docker Compose',
          'Stichwort-, semantische und hybride Suche (hybrid ist Standard)',
          'Alerts zu neuen Inhalten als signierte Webhooks an Ihre Anwendung',
          'MIT-Lizenz; neuestes Release v2.29.1 (10. Dezember 2026)',
          'Letzter Commit: 12. Dezember 2026',
          'V1 (quivr-core, Apache 2.0) bleibt unter dem Tag v1-final erhalten',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'tldr',
      },
      {
        label: 'Wird Quivr noch gepflegt?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'Was ist Quivr?',
        anchor: 'what-is-quivr',
      },
      {
        label: 'Was unterstützt Quivr?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'Wie installiert und hostet man Quivr selbst?',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Für wen eignet sich Quivr?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr vs. Alternativen',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'Häufige Fehler',
        anchor: 'common-mistakes',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung — Quivr im Jahr 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr ist eine selbst gehostete Engine unter MIT-Lizenz für Suche und Alerts über eingehende Dokumente und Bilder; der letzte Commit ist vom 12. Dezember 2026.',
          },
          {
            type: 'plain-terms',
            text: 'Ältere Beiträge beschreiben Quivr als „zweites Gehirn“ im Browser oder als Python-Bibliothek für RAG. Heute ist es ein Server, den Sie selbst betreiben und an den Sie eigene Anwendung, Feeds oder KI-Agenten anbinden.',
          },
        ],
        items: [
          'MIT-Lizenz — das Repository ist [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr), alte QuivrHQ-Links leiten dorthin weiter',
          'Aktiv entwickelt: letzter Commit 12. Dezember 2026; neuestes Release v2.29.1 vom 10. Dezember 2026',
          'V2 ist eine neue Codebasis: Version 2.0.0 erschien am 29. Oktober 2026',
          'Quivr liefert passende Textstellen und Alerts; es ist kein Chat-Assistent, der Antworten formuliert',
          'Der Betrieb braucht Docker und mehrere Dienste, kein einzelnes pip install',
          'Für eine fertige Dokumenten-Chat-App ist AnythingLLM die passendere Wahl',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Wenn Sie Dateien im Browser hochladen und mit ihnen chatten möchten: Dafür ist Quivr V2 nicht gebaut. PromptQuorum hat Quivr V2 nicht selbst betrieben; diese Rezension stützt sich auf Repository und Dokumentation.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Wird Quivr noch gepflegt?',
        content: [
          'Ja. Das GitHub-Repository ist nicht archiviert, der letzte Commit stammt vom 12. Dezember 2026, und Release v2.29.1 erschien am 10. Dezember 2026.',
          'Geändert hat sich das Produkt. Der V1-Code mit letztem Commit am 19. Juni 2025 wurde im Hauptzweig durch Quivr V2 ersetzt. Der Hersteller The Vibe Company bewahrt V1 unter dem [Tag v1-final](https://github.com/The-Vibe-Company/quivr/tree/v1-final) auf und bezeichnet Quivr als seine Open-Source-Engine.',
        ],
        itemHeadings: true,
        columns: [
          'Signal',
          'Befund',
        ],
        rows: [
          {
            Signal: 'Letzter Commit im Hauptzweig',
            Befund: '12. Dezember 2026',
          },
          {
            Signal: 'Neuestes Release',
            Befund: 'v2.29.1, 10. Dezember 2026',
          },
          {
            Signal: 'Erstes stabiles V2-Release',
            Befund: '2.0.0, 29. Oktober 2026',
          },
          {
            Signal: 'Lizenz',
            Befund: 'MIT seit 28. September 2026; V1-Code unter Apache 2.0',
          },
          {
            Signal: 'V1-Code',
            Befund: 'Unter dem Tag v1-final, letzter Commit 19. Juni 2025',
          },
          {
            Signal: 'Altes PyPI-Paket',
            Befund: 'quivr-core 0.0.26, veröffentlicht am 10. Dezember 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sicherheitskorrekturen gibt es nur für das neueste 2.x-Release, und die Sicherheitsrichtlinie sagt keine Reaktionszeit zu. Planen Sie regelmäßige Updates ein.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'Was ist Quivr?',
        content: 'Quivr ist eine quelloffene Engine, die aus einem Strom von Dokumenten und Bildern Suche und Alerts macht. Ihre Anwendung sendet Inhalte über eine HTTP-API, oder ein Quellen-Plugin sammelt sie ein, und Quivr indexiert sie zum Suchen und Benachrichtigen.',
        items: [
          'Quellen: eigene Anwendung über die API, RSS- und Atom-Feeds, Microsoft-365-Mail, X-Listen und Objektspeicher',
          'Suche: Stichwort, Bedeutung oder beides; Treffer mit Textstelle, Dokument und Version',
          'Alerts: Stichwortregeln laufen lokal; in Alltagssprache beschriebene Regeln nutzen einen Klassifikationsdienst oder lokale Vektoren',
          'Agenten: Über einen MCP-Server können KI-Agenten Ihre Sammlungen durchsuchen und Stellen zitieren',
          'Historie: Korrigierte Dokumente werden zu neuen Versionen, der alte Text wird nicht überschrieben',
          'Stack: API und Worker in Go mit PostgreSQL, S3-kompatiblem Speicher, Temporal und Weaviate',
        ],
        note: 'Laut The Vibe Company entstand Quivr 2023 und brachte die Gründer in den Y Combinator (W24). quivr.com leitet heute auf die Quivr-Seite des Unternehmens weiter.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Welche Dokumenttypen, Modelle und Vektorspeicher unterstützt Quivr?',
        content: 'Quivr liest Klartext direkt und nutzt Plugins für PDF, NewsML-G2 und Bildmetadaten. Texte werden mit EmbeddingGemma 2 eingebettet und in Weaviate indexiert.',
        items: [
          'Textdateien werden direkt gelesen; PDF-Extraktion erfasst nur markierbaren Text, ohne OCR für Scans',
          'Bilder: Metadaten aus JPEG, PNG und WebP; Bildsuche nach Bedeutung braucht einen GPU-Embedding-Endpunkt',
          'Audio: Ein Transkriptions-Plugin ist vorhanden, aber nicht standardmäßig aktiv und braucht einen OpenAI-kompatiblen Endpunkt; keine Videosuche',
          'Embeddings: EmbeddingGemma 2, im Standardaufbau für Text auf der CPU',
          'Vektorindex: Weaviate; Dateien liegen in S3-kompatiblem Speicher, Datensätze in PostgreSQL',
          'Reranking: HTTP- und Jev-Reranker-Plugins sind experimentell und nicht standardmäßig aktiv',
        ],
        note: 'Dokumentierte Grenzen: 1 MiB je Dokument in einer Anfrage, 100 Dokumente oder 10 MiB je Stapel, 1 GiB je hochgeladener Datei, 256 KiB indexierter Text je Version und 50 Treffer je Suche.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'Wie installiert und hostet man Quivr selbst?',
        content: 'Für einen ersten Test auf dem eigenen Rechner starten Sie Quivr aus einem Checkout mit Make und Docker. Für einen Server liefert jedes Release ein Docker-Compose-Paket.',
        numberedItems: [
          'Sie brauchen Linux x86-64 oder einen Mac mit Apple Silicon sowie Git, Make, Docker mit Compose v2, die Go-Version aus go.mod, Python 3.12, curl und jq. Auf dem Mac aktivieren Sie in Docker Desktop die x86-64-Emulation.',
          'Führen Sie git clone https://github.com/The-Vibe-Company/quivr.git aus, dann cd quivr und make dev. Der erste Start lädt etwa 1 GB und läuft auf der CPU.',
          'Laden Sie lokale API-Adresse und Schlüssel mit eval "$(make -s env)" in Ihre Shell.',
          'Legen Sie mit POST /v0/corpora eine Sammlung an, senden Sie mit POST /v0/records ein Dokument und prüfen Sie die Quittung, bis es durchsuchbar ist.',
          'Suchen Sie mit POST /v0/search im Modus lexical, semantic oder hybrid. make down stoppt den Stack und behält die Daten.',
          'Für einen Server nehmen Sie das Compose-Paket eines GitHub-Releases: Linux amd64, Compose 2.24 oder neuer, mindestens 16 GiB RAM und 4 CPU-Kerne. Dann python3 setup.py init, python3 setup.py prepare und docker compose up -d.',
        ],
        faqs: [
          {
            q: 'Braucht man einen Server oder Docker, um Quivr auszuführen?',
            a: 'Sie brauchen Docker. Quivr V2 besteht aus API, Worker und mehreren Speicher- und Indexdiensten, die gemeinsam mit Docker Compose starten. Für einen Test genügt ein Laptop; die Dokumentation beschreibt das Einzelrechner-Paket als Aufbau zur Evaluierung ohne Hochverfügbarkeit.',
          },
          {
            q: 'Kann Quivr offline laufen?',
            a: 'Die Dokumentation beschreibt einen Offline-Aufbau: erst Modell vorbereiten und Images laden, dann QUIVR_OFFLINE=1 setzen. Bedeutungs-Alerts mit externem Klassifikator brauchen diesen Dienst und funktionieren offline nicht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Für wen eignet sich Quivr?',
        content: 'Quivr V2 passt zu Teams mit einem stetigen Zustrom an Inhalten, die aus eigener Software darin suchen und benachrichtigt werden wollen. Eine Endnutzer-App ist es nicht.',
        subsections: [
          {
            title: 'Quivr nutzen, wenn',
            list: [
              'Sie laufend Nachrichten, Mails, Posts oder Dateien sammeln und einen durchsuchbaren Index brauchen',
              'Sie Stichwort- oder Bedeutungs-Alerts als Webhooks an Ihr eigenes System wollen',
              'ein KI-Agent Ihre Dokumente über MCP durchsuchen und Stellen zitieren soll',
              'Sie einen Docker-Betrieb mit mehreren Diensten leisten können',
            ],
          },
          {
            title: 'Quivr meiden, wenn',
            list: [
              'Sie einen fertigen Dokumenten-Chat im Browser wollen',
              'Sie OCR für gescannte PDFs oder Suche in Videos brauchen',
              'Sie Nutzerkonten, Kontingente oder Abrechnung benötigen: Das muss Ihre Anwendung liefern',
              'Sie eine quivr-core-Integration unverändert weiterführen wollen: Das ist V1, nicht der aktuelle Code',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr vs. Alternativen',
        content: 'Die folgenden Tools lösen ein verwandtes Problem in anderer Form. AnythingLLM, Khoj und PrivateGPT zielen auf den Chat mit Dokumenten. Der letzte Commit von Khoj ist mehr als drei Monate alt.',
        columns: [
          'Tool',
          'Form',
          'Lizenz',
          'Am besten für',
          'Letzter Commit',
        ],
        rows: [
          {
            Tool: '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            Form: 'Such- und Alert-Engine mit API',
            Lizenz: 'MIT',
            'Am besten für': 'Suche und Alerts über eingehende Inhalte',
            'Letzter Commit': '12. Dezember 2026',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Form: 'Chat-App, Desktop und Docker',
            Lizenz: 'MIT',
            'Am besten für': 'Fertiger Dokumenten-Chat',
            'Letzter Commit': '11. Dezember 2026',
          },
          {
            Tool: '[Khoj](https://khoj.dev)',
            Form: 'Chat-App mit Agenten',
            Lizenz: 'AGPL-3.0',
            'Am besten für': 'Persönliches „Second Brain“ mit Automatisierung',
            'Letzter Commit': '2. August 2026',
          },
          {
            Tool: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            Form: 'API und Web-Oberfläche',
            Lizenz: 'Apache 2.0',
            'Am besten für': 'Fragen an Dokumente mit lokalen Modellen',
            'Letzter Commit': '3. Dezember 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Bewertung von Quivr heute',
        content: 'Die meisten Fehler entstehen, wenn man über ein Quivr liest und ein anderes installiert.',
        subsections: [
          {
            title: 'Fehler 1: Eine „Second Brain“-Chat-App erwarten',
            content: 'Die Browser-App mit Brains und Chat, die viele Artikel beschreiben, steckt nicht im Hauptzweig. Quivr V2 liefert API, Kommandozeile und eine optionale Monitoring-Web-Demo.',
          },
          {
            title: 'Fehler 2: quivr-core-Anleitungen auf das aktuelle Repository anwenden',
            content: 'pip install quivr-core installiert weiterhin die V1-Bibliothek von PyPI (Version 0.0.26, Python ab 3.11). Anleitungen dafür gelten nicht für V2; der passende Quellcode liegt unter dem Tag v1-final.',
          },
          {
            title: 'Fehler 3: Erwarten, dass Alerts oder Suche alles abdecken',
            content: 'Neue Alerts bewerten nur Dokumente, die nach dem Einschalten eintreffen, Stichwort-Alerts treffen ganze Wörter ohne Stammformbildung, und gescannte PDFs brauchen vor dem Hochladen OCR.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wird Quivr noch gepflegt?',
            a: 'Ja. Der letzte Commit ist vom 12. Dezember 2026, und Release v2.29.1 erschien am 10. Dezember 2026. Gepflegt wird Quivr V2, nicht die ältere Bibliothek quivr-core.',
          },
          {
            q: 'Ist Quivr eine selbst gehostete „Second Brain“-Chat-App?',
            a: 'Nicht mehr. Quivr V2 ist eine selbst gehostete Engine für Suche und Alerts mit HTTP-API. Sie liefert Textstellen aus Ihren Dokumenten, statt mit Ihnen zu chatten. Die Web-Demo hat einen optionalen Recherche-Agenten, der ohne konfigurierten Modell-Endpunkt ausgeschaltet bleibt.',
          },
          {
            q: 'Unter welcher Lizenz steht Quivr?',
            a: 'Der aktuelle Code steht unter MIT. Der V1-Code unter dem Tag v1-final steht unter Apache 2.0.',
          },
          {
            q: 'Braucht Quivr ein lokales LLM oder Ollama?',
            a: 'Die Suche braucht kein LLM. Sie nutzt das Embedding-Modell EmbeddingGemma 2, das für Text lokal läuft. Die V2-Dokumentation beschreibt keine Ollama-Anbindung.',
          },
          {
            q: 'Welche Dateitypen kann Quivr verarbeiten?',
            a: 'Klartext direkt sowie PDF mit markierbarem Text, NewsML-G2 und Metadaten aus JPEG, PNG oder WebP über Plugins. Gescannte PDFs brauchen zuerst OCR.',
          },
          {
            q: 'Welche Vektordatenbank nutzt Quivr?',
            a: 'Weaviate, dazu PostgreSQL für Datensätze und S3-kompatiblen Speicher für Dateien. Die oft genannte Unterstützung für PGVector und FAISS gehört zu V1.',
          },
          {
            q: 'Wie unterscheidet sich Quivr von AnythingLLM oder Khoj?',
            a: 'AnythingLLM und Khoj sind Apps, die Sie öffnen und mit denen Sie chatten. Quivr ist Infrastruktur: Es sammelt Inhalte, indexiert sie und benachrichtigt Ihre Software bei Treffern.',
          },
          {
            q: 'Kann ich quivr-core noch verwenden?',
            a: 'Ja. Das Paket liegt weiterhin als Version 0.0.26 auf PyPI, der V1-Quellcode unter dem Tag v1-final. Neue Entwicklung findet in V2 statt, und die Sicherheitsrichtlinie deckt nur das neueste 2.x-Release ab.',
          },
          {
            q: 'Ist Quivr V2 produktionsreif?',
            a: 'Die beiden offiziellen Quellen weichen ab. Die Dokumentation nennt die HTTP-API über alle 2.x-Releases stabil, die Quivr-Seite des Herstellers führt V2 im Evaluierungsstadium. Testen Sie mit eigenen Inhalten und eigener Last, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Muss ich beim Einsatz von Quivr die DSGVO beachten?',
            a: 'Ja, sobald Sie personenbezogene Daten verarbeiten. Im lokalen Standardaufbau bleibt der Dokumenttext in Ihrer Installation; konfigurierte Plugins können ihn jedoch nach außen senden, etwa an TypeSafe Jev oder einen entfernten Embedding-Endpunkt. Dies ist keine Rechtsberatung; lassen Sie Ihren Anwendungsfall datenschutzrechtlich prüfen.',
          },
          {
            q: 'Eignet sich Quivr für den deutschen Mittelstand?',
            a: 'Nur mit technischem Personal. Quivr hat keine Nutzerkonten und braucht jemanden für Docker-Dienste, Backups und Updates. Für einen fertigen Dokumenten-Chat ist AnythingLLM der einfachere Einstieg.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr auf GitHub',
            description: 'Repository, README, Changelog und MIT-Lizenz.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Quivr-Dokumentation',
            description: 'Installation, Suche, Alerts und Plugins.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Bekannte Grenzen von Quivr',
            description: 'Unterstützte Formate, Größenlimits und Plattformen.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (Tag v1-final)',
            description: 'Die erhaltene V1-Codebasis.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core auf PyPI',
            description: 'Das V1-Python-Paket und seine Release-Historie.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'Quivr-Seite von The Vibe Company',
            description: 'Beschreibung, Geschichte und Produktionsstatus laut Hersteller.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI für RAG](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — bereitstellbare, selbst gehostete Plattformen für Dokumenten-Chat im Vergleich.',
          '[Mit 1.000 PDFs lokal chatten](/de/power-local-llm/chat-with-1000-pdfs-locally) — ein Dokumenten-Chat mit funktionierender Oberfläche.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Tools.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-fr.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'Développeurs et équipes évaluant Quivr pour la recherche et les alertes sur des documents entrants, et lecteurs qui voient encore Quivr comme une appli de chat « second cerveau » auto-hébergée',
    primaryTerm: 'Quivr',
    title: 'Avis Quivr : l\'ancien « second cerveau » est devenu un moteur',
    seoTitle: 'Avis Quivr : la V2 est un moteur de recherche et d\'alertes',
    intro: 'Beaucoup de descriptions montrent encore Quivr comme une interface de chat pour vos fichiers, ou comme la bibliothèque RAG quivr-core. Le dépôt actuel n\'est ni l\'un ni l\'autre : Quivr V2 a remplacé ce code et constitue désormais un moteur auto-hébergé de recherche et d\'alertes sur un flux de contenus.',
    metaDescription: 'Quivr V2 est un moteur auto-hébergé sous licence MIT pour la recherche de documents et les alertes, plus une appli de chat. Installation, limites et V1.',
    readTime: '9 min de lecture',
    targetKeywords: [
      'avis Quivr',
      'Quivr c\'est quoi',
      'Quivr est-il maintenu',
      'Quivr GitHub',
      'Quivr auto-hébergé',
      'alternative à Quivr',
    ],
    leadAnswerBlock: 'Quivr est un moteur open source (MIT) qui rend consultables les documents et images entrants et alerte votre application quand un nouveau contenu correspond à une règle. Ce n\'est plus une appli de chat « second cerveau » ni la bibliothèque Python quivr-core, et le projet est activement développé : le dernier commit date du 12 décembre 2026.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que Quivr aujourd\'hui ?',
        answer: 'Quivr V2 est un moteur auto-hébergé sous licence MIT : vous envoyez des documents via une API HTTP ou connectez une source, vous cherchez par mot-clé ou par le sens, et vous recevez des alertes quand un nouveau contenu correspond à une règle. Le dernier commit date du 12 décembre 2026. L\'ancienne bibliothèque quivr-core (V1) est conservée sous le tag v1-final.',
        bullets: [
          'Moteur auto-hébergé avec API HTTP, lancé avec Docker Compose',
          'Recherche par mots-clés, sémantique et hybride (hybride par défaut)',
          'Alertes sur les nouveaux contenus, envoyées à votre application par webhooks signés',
          'Licence MIT ; dernière version v2.29.1 (10 décembre 2026)',
          'Dernier commit : 12 décembre 2026',
          'La V1 (quivr-core, Apache 2.0) reste disponible sous le tag v1-final',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'En bref',
        anchor: 'tldr',
      },
      {
        label: 'Quivr est-il encore maintenu ?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'Qu\'est-ce que Quivr ?',
        anchor: 'what-is-quivr',
      },
      {
        label: 'Que prend en charge Quivr ?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'Comment installer et auto-héberger Quivr ?',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Pour qui Quivr est-il fait ?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr vs. alternatives',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'Erreurs fréquentes',
        anchor: 'common-mistakes',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref — Quivr en 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr est un moteur auto-hébergé sous licence MIT pour la recherche et les alertes sur les documents et images entrants ; son dernier commit date du 12 décembre 2026.',
          },
          {
            type: 'plain-terms',
            text: 'D\'anciens articles décrivent Quivr comme un « second cerveau » dans le navigateur ou comme une bibliothèque Python RAG. C\'est aujourd\'hui un serveur que vous exploitez vous-même et auquel vous reliez votre application, vos flux ou un agent IA.',
          },
        ],
        items: [
          'Licence MIT — le dépôt est [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr), vers lequel les anciens liens QuivrHQ redirigent',
          'Développement actif : dernier commit le 12 décembre 2026 ; dernière version v2.29.1 le 10 décembre 2026',
          'La V2 est une nouvelle base de code : la version 2.0.0 est sortie le 29 octobre 2026',
          'Quivr renvoie des passages et envoie des alertes ; ce n\'est pas un assistant qui rédige des réponses',
          'Son exploitation demande Docker et plusieurs services, pas un simple pip install',
          'Pour une appli de chat documentaire prête à l\'emploi, regardez plutôt AnythingLLM',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si vous voulez téléverser des fichiers dans un navigateur et discuter avec eux, Quivr V2 n\'est pas conçu pour cela. PromptQuorum n\'a pas exécuté Quivr V2 ; cet avis repose sur son dépôt et sa documentation.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Quivr est-il encore maintenu ?',
        content: [
          'Oui. Le dépôt GitHub n\'est pas archivé, son dernier commit date du 12 décembre 2026 et la version v2.29.1 est sortie le 10 décembre 2026.',
          'C\'est le produit qui a changé. Le code V1, dont le dernier commit remonte au 19 juin 2025, a été remplacé sur la branche principale par Quivr V2. L\'éditeur, The Vibe Company, conserve la V1 sous le [tag v1-final](https://github.com/The-Vibe-Company/quivr/tree/v1-final) et présente Quivr comme son moteur open source.',
        ],
        itemHeadings: true,
        columns: [
          'Signal',
          'Constat',
        ],
        rows: [
          {
            Signal: 'Dernier commit sur la branche principale',
            Constat: '12 décembre 2026',
          },
          {
            Signal: 'Dernière version',
            Constat: 'v2.29.1, 10 décembre 2026',
          },
          {
            Signal: 'Première version V2 stable',
            Constat: '2.0.0, 29 octobre 2026',
          },
          {
            Signal: 'Licence',
            Constat: 'MIT depuis le 28 septembre 2026 ; code V1 sous Apache 2.0',
          },
          {
            Signal: 'Code V1',
            Constat: 'Conservé sous le tag v1-final, dernier commit le 19 juin 2025',
          },
          {
            Signal: 'Ancien paquet PyPI',
            Constat: 'quivr-core 0.0.26, publié le 10 décembre 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les correctifs de sécurité ne visent que la dernière version 2.x, et la politique de sécurité ne garantit aucun délai de réponse. Prévoyez des mises à jour régulières.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'Qu\'est-ce que Quivr ?',
        content: 'Quivr est un moteur open source qui transforme un flux de documents et d\'images en recherche et en alertes. Votre application envoie des contenus via une API HTTP, ou un plugin source les collecte, puis Quivr les indexe pour les retrouver ou vous prévenir.',
        items: [
          'Sources : votre application via l\'API, flux RSS et Atom, messagerie Microsoft 365, listes X et stockage objet',
          'Recherche : mots-clés, sens ou les deux, avec le passage trouvé, son document et sa version',
          'Alertes : les règles par mots-clés tournent en local ; les règles décrites en langage courant utilisent un service de classification ou des vecteurs locaux',
          'Agents : un serveur MCP permet à des agents IA de chercher dans vos collections et de citer des passages',
          'Historique : un document corrigé devient une nouvelle version au lieu d\'écraser l\'ancien texte',
          'Pile : API et worker en Go avec PostgreSQL, stockage compatible S3, Temporal et Weaviate',
        ],
        note: 'Selon The Vibe Company, Quivr est né en 2023 et a fait entrer ses fondateurs chez Y Combinator (W24). quivr.com redirige désormais vers la page Quivr de l\'entreprise.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Quels documents, modèles et bases vectorielles Quivr prend-il en charge ?',
        content: 'Quivr lit directement le texte brut et passe par des plugins pour le PDF, le NewsML-G2 et les métadonnées d\'images. Le texte est vectorisé avec EmbeddingGemma 2 et indexé dans Weaviate.',
        items: [
          'Les fichiers texte sont lus directement ; l\'extraction PDF ne couvre que le texte sélectionnable, sans OCR pour les scans',
          'Images : métadonnées JPEG, PNG et WebP ; la recherche d\'images par le sens exige un point d\'accès d\'embedding sur GPU',
          'Audio : un plugin de transcription existe, désactivé par défaut, et demande un point d\'accès compatible OpenAI ; pas de recherche vidéo',
          'Embeddings : EmbeddingGemma 2, qui tourne sur CPU pour le texte dans l\'installation standard',
          'Index vectoriel : Weaviate ; fichiers dans un stockage compatible S3, enregistrements dans PostgreSQL',
          'Reranking : les plugins de reranking HTTP et Jev sont expérimentaux et désactivés par défaut',
        ],
        note: 'Limites documentées : 1 MiB par document envoyé dans une requête, 100 documents ou 10 MiB par lot, 1 GiB par fichier téléversé, 256 KiB de texte indexé par version et 50 résultats par recherche.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'Comment installer et auto-héberger Quivr ?',
        content: 'Pour un premier essai sur votre machine, lancez Quivr depuis un clone du dépôt avec Make et Docker. Pour un serveur, chaque version fournit un paquet Docker Compose.',
        numberedItems: [
          'Il faut Linux x86-64 ou un Mac Apple Silicon avec Git, Make, Docker avec Compose v2, la version de Go indiquée dans go.mod, Python 3.12, curl et jq. Sur Mac, activez l\'émulation x86-64 dans Docker Desktop.',
          'Exécutez git clone https://github.com/The-Vibe-Company/quivr.git, puis cd quivr et make dev. Le premier démarrage télécharge environ 1 Go et fonctionne sur CPU.',
          'Chargez l\'adresse et la clé de l\'API locale dans votre terminal avec eval "$(make -s env)".',
          'Créez une collection avec POST /v0/corpora, envoyez un document avec POST /v0/records et vérifiez son reçu jusqu\'à ce qu\'il soit consultable.',
          'Cherchez avec POST /v0/search en mode lexical, semantic ou hybrid. make down arrête la pile et conserve les données.',
          'Pour un serveur, prenez le paquet Compose d\'une version GitHub : Linux amd64, Compose 2.24 ou plus récent, au moins 16 GiB de RAM et 4 cœurs. Lancez python3 setup.py init, python3 setup.py prepare puis docker compose up -d.',
        ],
        faqs: [
          {
            q: 'Faut-il un serveur ou Docker pour exécuter Quivr ?',
            a: 'Il faut Docker. Quivr V2 comprend une API, un worker et plusieurs services de stockage et d\'index, démarrés ensemble avec Docker Compose. Un ordinateur portable suffit pour un essai ; la documentation présente le paquet mono-machine comme une installation d\'évaluation, sans haute disponibilité.',
          },
          {
            q: 'Quivr peut-il fonctionner hors ligne ?',
            a: 'La documentation décrit une installation hors ligne : préparez le modèle et téléchargez les images, puis définissez QUIVR_OFFLINE=1. Les alertes par le sens reposant sur un classificateur externe ont besoin de ce service et ne fonctionneront pas hors ligne.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Pour qui Quivr est-il fait ?',
        content: 'Quivr V2 convient aux équipes qui reçoivent un flux continu de contenus et veulent y chercher et être alertées depuis leurs propres logiciels. Ce n\'est pas une application pour utilisateur final.',
        subsections: [
          {
            title: 'Utilisez Quivr si',
            list: [
              'Vous collectez en continu actualités, e-mails, publications ou fichiers et voulez un index consultable',
              'Vous voulez des alertes par mots-clés ou par le sens envoyées à votre système par webhooks',
              'Vous voulez qu\'un agent IA cherche dans vos documents via MCP et cite des passages',
              'Vous savez exploiter un déploiement Docker à plusieurs services',
            ],
          },
          {
            title: 'Évitez Quivr si',
            list: [
              'Vous voulez un chat documentaire prêt à l\'emploi dans le navigateur',
              'Vous avez besoin d\'OCR pour des PDF scannés ou de recherche dans des vidéos',
              'Vous exigez des comptes, des quotas ou une facturation : c\'est à votre application de les fournir',
              'Vous voulez garder telle quelle une intégration quivr-core : c\'est la V1, pas le code actuel',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr vs. alternatives',
        content: 'Les outils ci-dessous répondent à un besoin voisin sous une autre forme. AnythingLLM, Khoj et PrivateGPT visent le chat avec des documents. Le dernier commit de Khoj a plus de trois mois.',
        columns: [
          'Outil',
          'Forme',
          'Licence',
          'Idéal pour',
          'Dernier commit',
        ],
        rows: [
          {
            Outil: '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            Forme: 'Moteur de recherche et d\'alertes, API',
            Licence: 'MIT',
            'Idéal pour': 'Recherche et alertes sur des contenus entrants',
            'Dernier commit': '12 décembre 2026',
          },
          {
            Outil: '[AnythingLLM](https://anythingllm.com)',
            Forme: 'Appli de chat, bureau et Docker',
            Licence: 'MIT',
            'Idéal pour': 'Chat documentaire prêt à l\'emploi',
            'Dernier commit': '11 décembre 2026',
          },
          {
            Outil: '[Khoj](https://khoj.dev)',
            Forme: 'Appli de chat avec agents',
            Licence: 'AGPL-3.0',
            'Idéal pour': '« Second cerveau » personnel avec automatisations',
            'Dernier commit': '2 août 2026',
          },
          {
            Outil: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            Forme: 'API et interface web',
            Licence: 'Apache 2.0',
            'Idéal pour': 'Questions sur documents avec modèles locaux',
            'Dernier commit': '3 décembre 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes en évaluant Quivr aujourd\'hui',
        content: 'La plupart des erreurs viennent de la lecture d\'un Quivr et de l\'installation d\'un autre.',
        subsections: [
          {
            title: 'Erreur 1 : attendre une appli de chat « second cerveau »',
            content: 'L\'application web avec « brains » et chat décrite par de nombreux articles n\'est pas dans la branche principale. Quivr V2 livre une API, une ligne de commande et une démo web de suivi facultative.',
          },
          {
            title: 'Erreur 2 : suivre des tutoriels quivr-core sur le dépôt actuel',
            content: 'pip install quivr-core installe toujours la bibliothèque V1 depuis PyPI (version 0.0.26, Python 3.11 ou plus). Ces tutoriels ne valent pas pour la V2 ; le code correspondant est sous le tag v1-final.',
          },
          {
            title: 'Erreur 3 : croire que les alertes ou la recherche couvrent tout',
            content: 'Une nouvelle alerte ne juge que les documents arrivés après son activation, les alertes par mots-clés portent sur des mots entiers sans racinisation, et les PDF scannés exigent un OCR avant l\'envoi.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quivr est-il toujours maintenu ?',
            a: 'Oui. Le dernier commit date du 12 décembre 2026 et la version v2.29.1 est sortie le 10 décembre 2026. C\'est Quivr V2 qui est maintenu, pas l\'ancienne bibliothèque quivr-core.',
          },
          {
            q: 'Quivr est-il une appli de chat « second cerveau » auto-hébergée ?',
            a: 'Plus maintenant. Quivr V2 est un moteur auto-hébergé de recherche et d\'alertes, utilisé via une API HTTP. Il renvoie des passages de vos documents au lieu de discuter avec vous. La démo web propose un agent de recherche facultatif, désactivé tant qu\'aucun point d\'accès de modèle n\'est configuré.',
          },
          {
            q: 'Sous quelle licence Quivr est-il publié ?',
            a: 'MIT pour le code actuel. Le code V1 sous le tag v1-final est sous Apache 2.0.',
          },
          {
            q: 'Quivr a-t-il besoin d\'un LLM local ou d\'Ollama ?',
            a: 'La recherche ne demande aucun LLM. Elle utilise le modèle d\'embedding EmbeddingGemma 2, qui tourne en local pour le texte. La documentation V2 ne décrit pas d\'intégration Ollama.',
          },
          {
            q: 'Quels types de fichiers Quivr accepte-t-il ?',
            a: 'Le texte brut directement, ainsi que les PDF à texte sélectionnable, le NewsML-G2 et les métadonnées d\'images JPEG, PNG ou WebP via des plugins. Les PDF scannés exigent d\'abord un OCR.',
          },
          {
            q: 'Quelle base vectorielle Quivr utilise-t-il ?',
            a: 'Weaviate, avec PostgreSQL pour les enregistrements et un stockage compatible S3 pour les fichiers. La prise en charge de PGVector et FAISS souvent citée concerne la V1.',
          },
          {
            q: 'En quoi Quivr diffère-t-il d\'AnythingLLM ou de Khoj ?',
            a: 'AnythingLLM et Khoj sont des applications qu\'on ouvre pour discuter. Quivr est une brique d\'infrastructure : il collecte des contenus, les indexe et prévient votre logiciel en cas de correspondance.',
          },
          {
            q: 'Peut-on encore utiliser quivr-core ?',
            a: 'Oui. Le paquet reste sur PyPI en version 0.0.26 et le code V1 est sous le tag v1-final. Les nouveautés arrivent dans la V2, et la politique de sécurité ne couvre que la dernière version 2.x.',
          },
          {
            q: 'Quivr V2 est-il prêt pour la production ?',
            a: 'Les deux sources officielles divergent. La documentation dit l\'API HTTP stable sur toutes les versions 2.x, tandis que la page Quivr de l\'éditeur indique que la V2 est au stade de l\'évaluation. Testez avec vos contenus et votre charge avant d\'en dépendre.',
          },
          {
            q: 'Quivr envoie-t-il mes documents ailleurs ?',
            a: 'Dans l\'installation locale par défaut, le texte reste chez vous. Des plugins configurés peuvent l\'envoyer à l\'extérieur, par exemple les alertes jugées par TypeSafe Jev ou un point d\'accès d\'embedding distant.',
          },
          {
            q: 'Quivr convient-il à une petite entreprise ?',
            a: 'Seulement avec des compétences techniques. Quivr n\'a pas de comptes utilisateurs et demande de gérer des services Docker, des sauvegardes et des mises à jour. Pour un chat documentaire prêt à l\'emploi, AnythingLLM est plus simple.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr sur GitHub',
            description: 'Dépôt, README, journal des versions et licence MIT.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Documentation de Quivr',
            description: 'Installation, recherche, alertes et plugins.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Limites connues de Quivr',
            description: 'Formats pris en charge, tailles maximales et plateformes.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (tag v1-final)',
            description: 'La base de code V1 conservée.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core sur PyPI',
            description: 'Le paquet Python V1 et son historique.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'Page Quivr de The Vibe Company',
            description: 'Description, histoire et statut de production selon l\'éditeur.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI pour le RAG](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — plateformes de chat documentaire auto-hébergées comparées.',
          '[Discuter en local avec 1 000 PDF](/fr/power-local-llm/chat-with-1000-pdfs-locally) — un chat documentaire avec une interface fonctionnelle.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) — le catalogue des outils d\'IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-ja.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: '受信文書の検索とアラートにQuivrを検討する開発者とチーム、そしてQuivrを今も自前ホストの「セカンドブレイン」チャットアプリだと考えている読者',
    primaryTerm: 'Quivr',
    title: 'Quivrレビュー：「セカンドブレイン」は検索エンジンに',
    seoTitle: 'Quivrレビュー：V2は検索とアラートのエンジン',
    intro: '今も多くの紹介記事が、Quivrを自分のファイル向けのチャット画面や、RAGライブラリquivr-coreとして説明しています。現在のリポジトリはそのどちらでもありません。Quivr V2がそのコードを置き換え、コンテンツの流れに対する検索とアラートの自前ホスト型エンジンになりました。',
    metaDescription: 'Quivr V2はMITライセンスの自前ホスト型エンジンで、文書の検索とアラートを担います。チャットアプリではありません。導入方法、制限、V1の行方を解説します。',
    readTime: '9分で読める',
    targetKeywords: [
      'Quivr レビュー',
      'Quivrとは',
      'Quivr メンテナンス',
      'Quivr GitHub',
      'Quivr セルフホスト',
      'Quivr 代替',
    ],
    leadAnswerBlock: 'Quivrは、届いた文書や画像を検索できるようにし、新しい内容がルールに合うとアプリに通知するオープンソース（MIT）のエンジンです。「セカンドブレイン」チャットアプリでもPythonライブラリquivr-coreでもなくなりました。開発は活発で、最新コミットは2026年12月12日です。',
    quickAnswerTop: {
      ja: {
        question: '今のQuivrは何ですか？',
        answer: 'Quivr V2はMITライセンスの自前ホスト型エンジンです。HTTP APIで文書を送るかソースを接続し、キーワードや意味で検索し、新しい内容がルールに合うとアラートを受け取ります。最新コミットは2026年12月12日です。旧ライブラリquivr-core（V1）はv1-finalタグに残っています。',
        bullets: [
          'Docker Composeで起動する、HTTP APIを持つ自前ホスト型エンジンです',
          'キーワード検索、意味検索、ハイブリッド検索に対応します（既定はハイブリッド）',
          '新着コンテンツのアラートを署名付きwebhookでアプリに届けます',
          'MITライセンス。最新リリースはv2.29.1（2026年12月10日）',
          '最新コミット：2026年12月12日',
          'V1（quivr-core、Apache 2.0）はv1-finalタグに保存されています',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: 'tldr',
      },
      {
        label: 'Quivrは今もメンテナンスされていますか？',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'Quivrとは何ですか？',
        anchor: 'what-is-quivr',
      },
      {
        label: 'Quivrは何に対応していますか？',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'Quivrの導入と自前ホストの方法',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Quivrはどんな人向けですか？',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivrと代替ツールの比較',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'よくある間違い',
        anchor: 'common-mistakes',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント — 2026年のQuivr',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivrは、届いた文書と画像の検索とアラートを行うMITライセンスの自前ホスト型エンジンで、最新コミットは2026年12月12日です。',
          },
          {
            type: 'plain-terms',
            text: '以前の記事はQuivrをブラウザの「第二の脳」やPythonのRAGライブラリとして紹介しています。現在は自分で動かすサーバーで、そこに自分のアプリ、フィード、AIエージェントを接続します。',
          },
        ],
        items: [
          'MITライセンス — リポジトリは[github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr)で、旧QuivrHQのリンクはここへ転送されます',
          '開発は活発です。最新コミットは2026年12月12日、最新リリースv2.29.1は2026年12月10日',
          'V2は新しいコードベースで、2.0.0は2026年10月29日に公開されました',
          '一致した箇所を返しアラートを送ります。回答を文章で作るチャットアシスタントではありません',
          '運用にはDockerと複数のサービスが必要で、pip installだけでは動きません',
          'すぐ使える文書チャットアプリが欲しい場合はAnythingLLMを検討してください',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'ブラウザでファイルをアップロードして会話したい用途には、Quivr V2は作られていません。PromptQuorumはQuivr V2を実行していません。本レビューはリポジトリとドキュメントに基づきます。',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Quivrは今もメンテナンスされていますか？',
        content: [
          'はい。GitHubリポジトリはアーカイブされておらず、最新コミットは2026年12月12日、リリースv2.29.1は2026年12月10日に公開されました。',
          '変わったのは製品そのものです。最終コミットが2025年6月19日のV1コードは、mainブランチ上でQuivr V2に置き換えられました。開発元のThe Vibe CompanyはV1を[v1-finalタグ](https://github.com/The-Vibe-Company/quivr/tree/v1-final)に保存し、Quivrを自社のオープンソースエンジンと位置付けています。',
        ],
        itemHeadings: true,
        columns: [
          '指標',
          '確認内容',
        ],
        rows: [
          {
            '指標': 'mainブランチの最新コミット',
            '確認内容': '2026年12月12日',
          },
          {
            '指標': '最新リリース',
            '確認内容': 'v2.29.1、2026年12月10日',
          },
          {
            '指標': 'V2の最初の安定版',
            '確認内容': '2.0.0、2026年10月29日',
          },
          {
            '指標': 'ライセンス',
            '確認内容': '2026年9月28日からMIT。V1コードはApache 2.0',
          },
          {
            '指標': 'V1コード',
            '確認内容': 'v1-finalタグに保存。最終コミットは2025年6月19日',
          },
          {
            '指標': '旧PyPIパッケージ',
            '確認内容': 'quivr-core 0.0.26、2024年12月10日公開（V1）',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'セキュリティ修正の対象は最新の2.xリリースのみで、セキュリティポリシーは応答時間を約束していません。定期的な更新を計画してください。',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'Quivrとは何ですか？',
        content: 'Quivrは、文書や画像の流れを検索とアラートに変えるオープンソースのエンジンです。アプリがHTTP APIで内容を送るか、ソースプラグインが収集し、Quivrが索引化して検索や通知を可能にします。',
        items: [
          'ソース：API経由の自分のアプリ、RSSとAtomフィード、Microsoft 365メール、Xのリスト、オブジェクトストレージ',
          '検索：キーワード、意味、またはその両方。一致箇所を文書とバージョン付きで返します',
          'アラート：キーワードルールはローカルで実行し、平易な文章で書くルールは分類サービスかローカルのベクトルを使います',
          'エージェント：MCPサーバーを通じ、AIエージェントがコレクションを検索して箇所を引用できます',
          '履歴：訂正された文書は古い本文を上書きせず、新しいバージョンになります',
          '構成：GoのAPIとワーカーに、PostgreSQL、S3互換ストレージ、Temporal、Weaviate',
        ],
        note: 'The Vibe Companyによると、Quivrは2023年に始まり、創業者はQuivrでY Combinator（W24）に参加しました。quivr.comは現在、同社のQuivrページに転送されます。',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Quivrはどの文書、モデル、ベクトルストアに対応しますか？',
        content: 'Quivrはプレーンテキストを直接読み込み、PDF、NewsML-G2、画像メタデータにはプラグインを使います。テキストはEmbeddingGemma 2で埋め込み、Weaviateに索引化します。',
        items: [
          'テキストファイルは直接読み込みます。PDF抽出は選択可能な文字のみで、スキャンのOCRはありません',
          '画像：JPEG、PNG、WebPのメタデータ。意味での画像検索にはGPUの埋め込みエンドポイントが必要です',
          '音声：文字起こしプラグインはありますが既定では無効で、OpenAI互換のエンドポイントが必要です。動画検索はありません',
          '埋め込み：EmbeddingGemma 2。標準構成ではテキストをCPUで処理します',
          'ベクトル索引：Weaviate。ファイルはS3互換ストレージ、レコードはPostgreSQLに保存します',
          '再ランキング：HTTPとJevの再ランクプラグインは実験的で、既定では無効です',
        ],
        note: '公表されている上限は、リクエストで送る1文書あたり1 MiB、1バッチ100文書または10 MiB、アップロード1ファイル1 GiB、1バージョンの索引テキスト256 KiB、1検索50件です。',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'Quivrの導入と自前ホストの方法は？',
        content: '手元のマシンで試すには、チェックアウトしたコードをMakeとDockerで起動します。サーバー向けには、各リリースにDocker Composeのバンドルがあります。',
        numberedItems: [
          'Linux x86-64かApple SiliconのMacに、Git、Make、Compose v2付きDocker、go.modに記載のGo、Python 3.12、curl、jqを用意します。MacではDocker Desktopのx86-64エミュレーションを有効にします。',
          'git clone https://github.com/The-Vibe-Company/quivr.git を実行し、cd quivr の後に make dev を実行します。初回は約1 GBをダウンロードし、CPUで動きます。',
          'eval "$(make -s env)" でローカルAPIのアドレスとキーをシェルに読み込みます。',
          'POST /v0/corporaでコレクションを作り、POST /v0/recordsで文書を送り、検索可能になるまで受付票を確認します。',
          'POST /v0/searchでlexical、semantic、hybridのいずれかで検索します。make downで停止し、データは保持されます。',
          'サーバーではGitHubリリースのComposeバンドルを使います。Linux amd64、Compose 2.24以降、16 GiB以上のRAM、4コア以上が目安です。python3 setup.py init、python3 setup.py prepare、docker compose up -d の順に実行します。',
        ],
        faqs: [
          {
            q: 'Quivrの実行にサーバーやDockerは必要ですか？',
            a: 'Dockerが必要です。Quivr V2はAPI、ワーカー、複数の保存・索引サービスで構成され、Docker Composeでまとめて起動します。試用はノートPCで足ります。ドキュメントは単一マシン用バンドルを、高可用性のない評価向け構成と説明しています。',
          },
          {
            q: 'Quivrはオフラインで動きますか？',
            a: 'ドキュメントにはオフライン構成の手順があります。先にモデルを準備してイメージを取得し、QUIVR_OFFLINE=1を設定します。外部の分類サービスを使う意味アラートはそのサービスが必要で、オフラインでは動きません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Quivrはどんな人向けですか？',
        content: 'Quivr V2は、コンテンツが継続的に届き、自社ソフトから検索や通知を行いたいチームに向いています。エンドユーザー向けアプリではありません。',
        subsections: [
          {
            title: 'Quivrが向いている場合',
            list: [
              'ニュース、メール、投稿、ファイルを継続的に集め、検索できる索引が欲しい',
              'キーワードや意味のアラートを自社システムにwebhookで送りたい',
              'AIエージェントにMCP経由で文書を検索させ、箇所を引用させたい',
              '複数サービスのDocker環境を運用できる',
            ],
          },
          {
            title: 'Quivrを避けた方がよい場合',
            list: [
              'ブラウザですぐ使える文書チャットが欲しい',
              'スキャンPDFのOCRや動画内の検索が必要',
              'ユーザーアカウント、利用枠、課金が必要（アプリ側で用意する必要があります）',
              'quivr-coreの連携をそのまま維持したい（それはV1で、現在のコードではありません）',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivrと代替ツールの比較',
        content: '以下のツールは近い課題を別の形で解決します。AnythingLLM、Khoj、PrivateGPTは文書とのチャット向けです。Khojの最新コミットは3か月以上前です。',
        columns: [
          'ツール',
          '形態',
          'ライセンス',
          '向いている用途',
          '最新コミット',
        ],
        rows: [
          {
            'ツール': '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            '形態': '検索・アラートエンジン（API）',
            'ライセンス': 'MIT',
            '向いている用途': '届くコンテンツの検索と通知',
            '最新コミット': '2026年12月12日',
          },
          {
            'ツール': '[AnythingLLM](https://anythingllm.com)',
            '形態': 'チャットアプリ（デスクトップ、Docker）',
            'ライセンス': 'MIT',
            '向いている用途': 'すぐ使える文書チャット',
            '最新コミット': '2026年12月11日',
          },
          {
            'ツール': '[Khoj](https://khoj.dev)',
            '形態': 'エージェント付きチャットアプリ',
            'ライセンス': 'AGPL-3.0',
            '向いている用途': '自動化できる個人の「第二の脳」',
            '最新コミット': '2026年8月2日',
          },
          {
            'ツール': '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            '形態': 'APIとWeb UI',
            'ライセンス': 'Apache 2.0',
            '向いている用途': 'ローカルモデルでの文書QA',
            '最新コミット': '2026年12月3日',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '現在のQuivrを評価する際のよくある間違い',
        content: '多くの間違いは、あるQuivrの説明を読んで別のQuivrを導入することから起こります。',
        subsections: [
          {
            title: '間違い1：「セカンドブレイン」チャットアプリを期待する',
            content: '多くの記事にある「brain」とチャットのWebアプリは、mainブランチにはありません。Quivr V2が提供するのはAPI、コマンドライン、任意の監視用Webデモです。',
          },
          {
            title: '間違い2：quivr-coreの手順を現在のリポジトリに当てはめる',
            content: 'pip install quivr-coreは今もPyPIからV1ライブラリ（0.0.26、Python 3.11以降）を入れます。その手順はV2には使えません。対応するコードはv1-finalタグにあります。',
          },
          {
            title: '間違い3：アラートや検索がすべてを網羅すると考える',
            content: '新しいアラートは有効化後に届いた文書だけを判定し、キーワードアラートは語形変化を吸収せず単語全体で照合します。スキャンPDFはアップロード前にOCRが必要です。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Quivrは今もメンテナンスされていますか？',
            a: 'はい。最新コミットは2026年12月12日で、v2.29.1は2026年12月10日に公開されました。メンテナンスされているのはQuivr V2で、旧ライブラリquivr-coreではありません。',
          },
          {
            q: 'Quivrは自前ホストの「セカンドブレイン」チャットアプリですか？',
            a: '現在は違います。Quivr V2はHTTP APIで使う検索・アラートのエンジンで、会話ではなく文書の該当箇所を返します。Webデモには任意の調査エージェントがありますが、モデルのエンドポイントを設定しない限り無効です。',
          },
          {
            q: 'Quivrのライセンスは何ですか？',
            a: '現在のコードはMITです。v1-finalタグのV1コードはApache 2.0です。',
          },
          {
            q: 'QuivrにはローカルLLMやOllamaが必要ですか？',
            a: '検索にLLMは不要です。テキストではローカルで動く埋め込みモデルEmbeddingGemma 2を使います。V2のドキュメントにOllama連携の記載はありません。',
          },
          {
            q: 'Quivrはどのファイル形式に対応しますか？',
            a: 'プレーンテキストは直接、選択可能な文字を含むPDF、NewsML-G2、JPEG・PNG・WebPの画像メタデータはプラグインで扱います。スキャンPDFは先にOCRが必要です。',
          },
          {
            q: 'Quivrはどのベクトルデータベースを使いますか？',
            a: 'Weaviateです。レコードはPostgreSQL、ファイルはS3互換ストレージに保存します。よく紹介されるPGVectorやFAISS対応はV1のものです。',
          },
          {
            q: 'QuivrはAnythingLLMやKhojと何が違いますか？',
            a: 'AnythingLLMとKhojは開いて会話するアプリです。Quivrは基盤で、コンテンツを集めて索引化し、一致があればソフトウェアに通知します。',
          },
          {
            q: 'quivr-coreはまだ使えますか？',
            a: 'はい。0.0.26がPyPIにあり、V1のソースはv1-finalタグにあります。新しい開発はV2で行われ、セキュリティポリシーの対象は最新の2.xのみです。',
          },
          {
            q: 'Quivr V2は本番利用できますか？',
            a: '公式の情報は分かれています。ドキュメントはHTTP APIを2.x全体で安定と説明し、開発元のQuivrページはV2を評価段階としています。依存する前に自分のデータと負荷で検証してください。',
          },
          {
            q: 'Quivrは文書を外部に送りますか？',
            a: '既定のローカル構成では本文は環境内にとどまります。設定したプラグインが外部に送る場合があります。TypeSafe Jevで判定するアラートや、リモートの埋め込みエンドポイントがその例です。',
          },
          {
            q: 'Quivrは小規模な会社に向いていますか？',
            a: '技術担当者がいる場合に限られます。ユーザーアカウントはなく、Dockerサービス、バックアップ、更新の管理が必要です。すぐ使える文書チャットならAnythingLLMの方が始めやすいです。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'GitHubのThe-Vibe-Company/quivr',
            description: 'リポジトリ、README、変更履歴、MITライセンス。',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Quivrドキュメント',
            description: '導入、検索、アラート、プラグイン。',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Quivrの既知の制限',
            description: '対応形式、サイズ上限、対応環境。',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1（v1-finalタグ）',
            description: '保存されたV1のコードベース。',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'PyPIのquivr-core',
            description: 'V1のPythonパッケージとリリース履歴。',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'The Vibe CompanyのQuivrページ',
            description: '開発元による説明、経緯、本番利用の状況。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AnythingLLM・PrivateGPT・Open WebUIのRAG比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 導入できる自前ホストの文書チャット基盤を比較します。',
          '[1,000件のPDFとローカルで会話する](/ja/power-local-llm/chat-with-1000-pdfs-locally) — 画面付きの文書チャット構成です。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-zh.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: '评估用 Quivr 做新进文档搜索与提醒的开发者和团队，以及仍把 Quivr 当作自托管“第二大脑”聊天应用的读者',
    primaryTerm: 'Quivr',
    title: 'Quivr评测：昔日的“第二大脑”已变成搜索引擎',
    seoTitle: 'Quivr评测：V2是自托管的文档搜索与提醒引擎',
    intro: '很多介绍仍把 Quivr 说成面向个人文件的聊天界面，或 RAG 库 quivr-core。当前代码仓库两者都不是：Quivr V2 替换了那套代码，现在是一个针对内容流做搜索与提醒的自托管引擎。',
    metaDescription: 'Quivr V2 是采用 MIT 许可证的自托管引擎，负责文档搜索和提醒，已不再是聊天应用。本文介绍安装方法、主要限制、许可证变化、当前版本情况以及旧版 V1 代码现在的去向。',
    readTime: '阅读约9分钟',
    targetKeywords: [
      'Quivr 评测',
      'Quivr 是什么',
      'Quivr 还在维护吗',
      'Quivr GitHub',
      'Quivr 自托管',
      'Quivr 替代品',
    ],
    leadAnswerBlock: 'Quivr 是一个开源（MIT）引擎，让新进的文档和图片可被搜索，并在新内容匹配规则时通知你的应用。它已不再是“第二大脑”聊天应用，也不是 Python 库 quivr-core，而且仍在积极开发：最近一次提交是 2026年12月12日。',
    quickAnswerTop: {
      zh: {
        question: '现在的 Quivr 是什么？',
        answer: 'Quivr V2 是采用 MIT 许可证的自托管引擎：通过 HTTP API 发送文档或接入数据源，按关键词或语义搜索，并在新内容匹配规则时收到提醒。最近一次提交是 2026年12月12日。旧的 quivr-core 库（V1）保存在 v1-final 标签下。',
        bullets: [
          '带 HTTP API 的自托管引擎，用 Docker Compose 启动',
          '支持关键词、语义和混合搜索（默认混合）',
          '新内容提醒以签名 webhook 发送给你的应用',
          'MIT 许可证；最新版本 v2.29.1（2026年12月10日）',
          '最近一次提交：2026年12月12日',
          'V1（quivr-core，Apache 2.0）保存在 v1-final 标签下',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: 'tldr',
      },
      {
        label: 'Quivr 还在维护吗？',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: '什么是 Quivr？',
        anchor: 'what-is-quivr',
      },
      {
        label: 'Quivr 支持什么？',
        anchor: 'what-does-quivr-support',
      },
      {
        label: '如何安装并自托管 Quivr？',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Quivr 适合谁？',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr 与替代方案对比',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: '常见误区',
        anchor: 'common-mistakes',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点 — 2026年的 Quivr',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr 是一个采用 MIT 许可证的自托管引擎，对新进文档和图片做搜索与提醒；最近一次提交是 2026年12月12日。',
          },
          {
            type: 'plain-terms',
            text: '旧文章把 Quivr 描述为浏览器里的“第二大脑”或 Python RAG 库。如今它是一台由你自己运行的服务器，用来接入你的应用、订阅源或 AI 智能体。',
          },
        ],
        items: [
          'MIT 许可证 — 仓库为 [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr)，旧的 QuivrHQ 链接会跳转到这里',
          '仍在积极开发：最近提交 2026年12月12日；最新版本 v2.29.1 发布于 2026年12月10日',
          'V2 是全新代码库：2.0.0 版发布于 2026年10月29日',
          '它返回匹配段落并发送提醒，并不是代写答案的聊天助手',
          '运行它需要 Docker 和多个服务，不是一条 pip install 就够',
          '如果要开箱即用的文档聊天应用，请看 AnythingLLM',
        ],
        callouts: [
          {
            type: 'warning',
            text: '如果你想在浏览器里上传文件并与之对话，Quivr V2 并非为此设计。PromptQuorum 尚未运行过 Quivr V2；本评测基于其代码仓库和文档。',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Quivr 还在维护吗？',
        content: [
          '是的。GitHub 仓库未归档，最近一次提交是 2026年12月12日，v2.29.1 版本发布于 2026年12月10日。',
          '变化的是产品本身。最后提交于 2025年6月19日的 V1 代码，已在主分支上被 Quivr V2 取代。开发商 The Vibe Company 将 V1 保存在 [v1-final 标签](https://github.com/The-Vibe-Company/quivr/tree/v1-final)下，并把 Quivr 称为其开源引擎。',
        ],
        itemHeadings: true,
        columns: [
          '指标',
          '情况',
        ],
        rows: [
          {
            '指标': '主分支最近提交',
            '情况': '2026年12月12日',
          },
          {
            '指标': '最新版本',
            '情况': 'v2.29.1，2026年12月10日',
          },
          {
            '指标': '首个 V2 稳定版',
            '情况': '2.0.0，2026年10月29日',
          },
          {
            '指标': '许可证',
            '情况': '2026年9月28日起为 MIT；V1 代码为 Apache 2.0',
          },
          {
            '指标': 'V1 代码',
            '情况': '保存在 v1-final 标签，最后提交 2025年6月19日',
          },
          {
            '指标': '旧 PyPI 包',
            '情况': 'quivr-core 0.0.26，发布于 2024年12月10日（V1）',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '安全修复只针对最新的 2.x 版本，安全政策也不承诺响应时间。请安排定期升级。',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: '什么是 Quivr？',
        content: 'Quivr 是一个开源引擎，把文档和图片流变成可搜索、可提醒的内容。你的应用通过 HTTP API 发送内容，或由数据源插件采集，Quivr 建立索引后即可搜索或接收通知。',
        items: [
          '来源：通过 API 接入自己的应用、RSS 和 Atom 订阅、Microsoft 365 邮件、X 列表和对象存储',
          '搜索：关键词、语义或两者结合，返回匹配段落及其文档和版本',
          '提醒：关键词规则在本地运行；用自然语言描述的规则需要分类服务或本地向量',
          '智能体：MCP 服务器让 AI 智能体搜索你的集合并引用段落',
          '历史：更正后的文档会成为新版本，不覆盖旧文本',
          '技术栈：Go 编写的 API 和 worker，配合 PostgreSQL、兼容 S3 的存储、Temporal 和 Weaviate',
        ],
        note: '据 The Vibe Company 介绍，Quivr 始于 2023 年，创始人凭它进入 Y Combinator（W24）。quivr.com 现在跳转到该公司的 Quivr 页面。',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Quivr 支持哪些文档、模型和向量库？',
        content: 'Quivr 直接读取纯文本，PDF、NewsML-G2 和图片元数据则通过插件处理。文本用 EmbeddingGemma 2 生成向量，并索引到 Weaviate。',
        items: [
          '文本文件直接读取；PDF 只提取可选中的文字，扫描件没有 OCR',
          '图片：读取 JPEG、PNG、WebP 元数据；按语义搜图需要 GPU 向量接口',
          '音频：有转写插件，但默认未启用，且需要兼容 OpenAI 的接口；不支持视频搜索',
          '向量模型：EmbeddingGemma 2，标准安装中文本可在 CPU 上处理',
          '向量索引：Weaviate；文件存于兼容 S3 的存储，记录存于 PostgreSQL',
          '重排序：HTTP 和 Jev 重排插件为实验性，默认未启用',
        ],
        note: '文档列出的上限：单次请求中每个文档 1 MiB，每批 100 个文档或 10 MiB，单个上传文件 1 GiB，每个版本索引文本 256 KiB，每次搜索 50 条结果。',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: '如何安装并自托管 Quivr？',
        content: '在自己电脑上试用时，从代码仓库用 Make 和 Docker 启动 Quivr。部署到服务器时，每个版本都提供 Docker Compose 安装包。',
        numberedItems: [
          '准备 Linux x86-64 或 Apple Silicon Mac，并安装 Git、Make、带 Compose v2 的 Docker、go.mod 指定的 Go、Python 3.12、curl 和 jq。Mac 需在 Docker Desktop 中开启 x86-64 模拟。',
          '执行 git clone https://github.com/The-Vibe-Company/quivr.git，然后 cd quivr 和 make dev。首次启动下载约 1 GB，可在 CPU 上运行。',
          '用 eval "$(make -s env)" 把本地 API 地址和密钥载入当前终端。',
          '用 POST /v0/corpora 创建集合，用 POST /v0/records 发送文档，并查看回执直到可搜索。',
          '用 POST /v0/search 以 lexical、semantic 或 hybrid 模式搜索。make down 停止服务并保留数据。',
          '服务器部署使用 GitHub 版本里的 Compose 包：Linux amd64、Compose 2.24 以上、至少 16 GiB 内存和 4 个 CPU 核心。依次运行 python3 setup.py init、python3 setup.py prepare 和 docker compose up -d。',
        ],
        faqs: [
          {
            q: '运行 Quivr 需要服务器或 Docker 吗？',
            a: '需要 Docker。Quivr V2 由 API、worker 和多个存储与索引服务组成，用 Docker Compose 一起启动。试用一台笔记本就够；文档称单机安装包是用于评估的配置，没有高可用。',
          },
          {
            q: 'Quivr 能离线运行吗？',
            a: '文档给出了离线配置方法：先准备模型并拉取镜像，再设置 QUIVR_OFFLINE=1。依赖外部分类服务的语义提醒需要该服务，离线时无法工作。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Quivr 适合谁？',
        content: 'Quivr V2 适合内容持续流入、希望用自家软件搜索并接收提醒的团队。它不是面向终端用户的应用。',
        subsections: [
          {
            title: '适合使用 Quivr 的情况',
            list: [
              '持续采集新闻、邮件、帖子或文件，需要统一的可搜索索引',
              '希望关键词或语义提醒以 webhook 发到自己的系统',
              '希望 AI 智能体通过 MCP 搜索文档并引用段落',
              '有能力运维多服务的 Docker 部署',
            ],
          },
          {
            title: '不适合使用 Quivr 的情况',
            list: [
              '想要浏览器里现成的文档聊天',
              '需要对扫描 PDF 做 OCR 或搜索视频内容',
              '需要内置用户账户、配额或计费（须由你的应用提供）',
              '想原样保留 quivr-core 集成（那是 V1，不是当前代码）',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr 与替代方案对比',
        content: '下列工具以不同形态解决相近问题。AnythingLLM、Khoj 和 PrivateGPT 面向文档对话。Khoj 最近一次提交已超过三个月。',
        columns: [
          '工具',
          '形态',
          '许可证',
          '适合场景',
          '最近提交',
        ],
        rows: [
          {
            '工具': '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            '形态': '搜索与提醒引擎（API）',
            '许可证': 'MIT',
            '适合场景': '对新进内容搜索和提醒',
            '最近提交': '2026年12月12日',
          },
          {
            '工具': '[AnythingLLM](https://anythingllm.com)',
            '形态': '聊天应用（桌面和 Docker）',
            '许可证': 'MIT',
            '适合场景': '开箱即用的文档聊天',
            '最近提交': '2026年12月11日',
          },
          {
            '工具': '[Khoj](https://khoj.dev)',
            '形态': '带智能体的聊天应用',
            '许可证': 'AGPL-3.0',
            '适合场景': '带自动化的个人“第二大脑”',
            '最近提交': '2026年8月2日',
          },
          {
            '工具': '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            '形态': 'API 和网页界面',
            '许可证': 'Apache 2.0',
            '适合场景': '用本地模型做文档问答',
            '最近提交': '2026年12月3日',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '现在评估 Quivr 的常见误区',
        content: '多数误区源于读的是一个 Quivr，装的却是另一个。',
        subsections: [
          {
            title: '误区一：期待“第二大脑”聊天应用',
            content: '许多文章描述的带 brain 和聊天的网页应用并不在主分支中。Quivr V2 提供 API、命令行和可选的监控网页演示。',
          },
          {
            title: '误区二：按 quivr-core 教程操作当前仓库',
            content: 'pip install quivr-core 装的仍是 PyPI 上的 V1 库（0.0.26，需 Python 3.11 以上）。这些教程不适用于 V2；对应源码在 v1-final 标签下。',
          },
          {
            title: '误区三：以为提醒和搜索能覆盖一切',
            content: '新提醒只判断启用之后到达的文档，关键词提醒按完整单词匹配、不做词形还原，扫描 PDF 上传前需要先做 OCR。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Quivr 还在维护吗？',
            a: '是的。最近一次提交是 2026年12月12日，v2.29.1 发布于 2026年12月10日。在维护的是 Quivr V2，不是旧的 quivr-core 库。',
          },
          {
            q: 'Quivr 是自托管的“第二大脑”聊天应用吗？',
            a: '现在不是了。Quivr V2 是通过 HTTP API 使用的搜索与提醒引擎，返回文档中的段落，而不是和你聊天。网页演示带有一个可选的研究智能体，未配置模型接口时处于关闭状态。',
          },
          {
            q: 'Quivr 使用什么许可证？',
            a: '当前代码为 MIT。v1-final 标签下的 V1 代码为 Apache 2.0。',
          },
          {
            q: 'Quivr 需要本地 LLM 或 Ollama 吗？',
            a: '搜索不需要 LLM。它使用向量模型 EmbeddingGemma 2，文本处理在本地运行。V2 文档没有介绍 Ollama 集成。',
          },
          {
            q: 'Quivr 支持哪些文件类型？',
            a: '纯文本可直接读取；带可选文字的 PDF、NewsML-G2 以及 JPEG、PNG、WebP 图片元数据通过插件处理。扫描 PDF 需先做 OCR。',
          },
          {
            q: 'Quivr 用什么向量数据库？',
            a: 'Weaviate，另用 PostgreSQL 保存记录、兼容 S3 的存储保存文件。常被提到的 PGVector 和 FAISS 支持属于 V1。',
          },
          {
            q: 'Quivr 和 AnythingLLM、Khoj 有什么区别？',
            a: 'AnythingLLM 和 Khoj 是打开即可对话的应用。Quivr 是基础设施：采集内容、建立索引，匹配时通知你的软件。',
          },
          {
            q: '还能使用 quivr-core 吗？',
            a: '可以。0.0.26 版仍在 PyPI 上，V1 源码在 v1-final 标签下。新开发都在 V2，安全政策只覆盖最新的 2.x 版本。',
          },
          {
            q: 'Quivr V2 可以用于生产环境吗？',
            a: '两个官方来源说法不同。文档称 HTTP API 在所有 2.x 版本中稳定，而开发商的 Quivr 页面称 V2 处于评估阶段。依赖之前请用自己的内容和负载测试。',
          },
          {
            q: 'Quivr 会把我的文档发到别处吗？',
            a: '默认本地安装中，文档文本留在你的环境里。你配置的插件可能向外发送，例如由 TypeSafe Jev 判断的提醒或远程向量接口。',
          },
          {
            q: 'Quivr 适合小公司吗？',
            a: '只有在具备技术人员时才适合。Quivr 没有用户账户，需要有人维护 Docker 服务、备份和升级。若要现成的文档聊天，AnythingLLM 上手更简单。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'GitHub 上的 The-Vibe-Company/quivr',
            description: '代码仓库、README、更新日志和 MIT 许可证。',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Quivr 文档',
            description: '安装、搜索、提醒和插件。',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Quivr 已知限制',
            description: '支持的格式、大小限制和平台。',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1（v1-final 标签）',
            description: '保留的 V1 代码库。',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'PyPI 上的 quivr-core',
            description: 'V1 Python 包及其发布历史。',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'The Vibe Company 的 Quivr 页面',
            description: '开发商对产品、历史和生产状态的说明。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AnythingLLM、PrivateGPT 与 Open WebUI 的 RAG 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 比较可部署的自托管文档聊天平台。',
          '[在本地与 1,000 份 PDF 对话](/zh/power-local-llm/chat-with-1000-pdfs-locally) — 带可用界面的文档聊天方案。',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具清单。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-es.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores y equipos que evalúan Quivr para búsqueda y alertas sobre documentos entrantes, y lectores que aún ven Quivr como una app de chat «segundo cerebro» autoalojada',
    primaryTerm: 'Quivr',
    title: 'Reseña de Quivr: el antiguo «segundo cerebro» es un buscador',
    seoTitle: 'Reseña de Quivr: la V2 es un motor de búsqueda y alertas',
    intro: 'Muchas descripciones siguen mostrando Quivr como una interfaz de chat para tus archivos, o como la librería RAG quivr-core. El repositorio actual no es ninguna de las dos: Quivr V2 sustituyó ese código y hoy es un motor autoalojado de búsqueda y alertas sobre un flujo de contenidos.',
    metaDescription: 'Quivr V2 es un motor autoalojado con licencia MIT para buscar documentos y recibir alertas, ya no una app de chat. Instalación, límites y qué fue de V1.',
    readTime: '9 min de lectura',
    targetKeywords: [
      'reseña de Quivr',
      'qué es Quivr',
      'Quivr sigue mantenido',
      'Quivr GitHub',
      'Quivr autoalojado',
      'alternativa a Quivr',
    ],
    leadAnswerBlock: 'Quivr es un motor de código abierto (MIT) que hace consultables los documentos e imágenes que van llegando y avisa a tu aplicación cuando un contenido nuevo cumple una regla. Ya no es una app de chat «segundo cerebro» ni la librería Python quivr-core, y se desarrolla activamente: el último commit es del 12 de diciembre de 2026.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es Quivr hoy?',
        answer: 'Quivr V2 es un motor autoalojado con licencia MIT: envías documentos por una API HTTP o conectas una fuente, buscas por palabra clave o por significado y recibes alertas cuando un contenido nuevo cumple una regla. El último commit es del 12 de diciembre de 2026. La antigua librería quivr-core (V1) se conserva en la etiqueta v1-final.',
        bullets: [
          'Motor autoalojado con API HTTP, que arranca con Docker Compose',
          'Búsqueda por palabras clave, semántica e híbrida (híbrida por defecto)',
          'Alertas sobre contenido nuevo enviadas a tu aplicación como webhooks firmados',
          'Licencia MIT; última versión v2.29.1 (10 de diciembre de 2026)',
          'Último commit: 12 de diciembre de 2026',
          'La V1 (quivr-core, Apache 2.0) se conserva en la etiqueta v1-final',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'tldr',
      },
      {
        label: '¿Quivr sigue mantenido?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: '¿Qué es Quivr?',
        anchor: 'what-is-quivr',
      },
      {
        label: '¿Qué admite Quivr?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: '¿Cómo instalar y autoalojar Quivr?',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: '¿Para quién es Quivr?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr frente a las alternativas',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'Errores comunes',
        anchor: 'common-mistakes',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave — Quivr en 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr es un motor autoalojado con licencia MIT para buscar y recibir alertas sobre documentos e imágenes entrantes; su último commit es del 12 de diciembre de 2026.',
          },
          {
            type: 'plain-terms',
            text: 'Los artículos antiguos describen Quivr como un «segundo cerebro» en el navegador o como una librería Python de RAG. Hoy es un servidor que tú mismo ejecutas y al que conectas tu aplicación, tus feeds o un agente de IA.',
          },
        ],
        items: [
          'Licencia MIT — el repositorio es [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr), adonde redirigen los enlaces antiguos de QuivrHQ',
          'Desarrollo activo: último commit el 12 de diciembre de 2026; última versión v2.29.1 el 10 de diciembre de 2026',
          'La V2 es un código nuevo: la versión 2.0.0 salió el 29 de octubre de 2026',
          'Devuelve fragmentos coincidentes y envía alertas; no es un asistente que redacte respuestas',
          'Ejecutarlo requiere Docker y varios servicios, no un simple pip install',
          'Si quieres una app lista para chatear con documentos, mira AnythingLLM',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Si quieres subir archivos en el navegador y chatear con ellos, Quivr V2 no está pensado para eso. PromptQuorum no ha ejecutado Quivr V2; esta reseña se basa en su repositorio y documentación.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: '¿Quivr sigue mantenido?',
        content: [
          'Sí. El repositorio de GitHub no está archivado, su último commit es del 12 de diciembre de 2026 y la versión v2.29.1 se publicó el 10 de diciembre de 2026.',
          'Lo que cambió es el producto. El código V1, con último commit el 19 de junio de 2025, fue sustituido en la rama principal por Quivr V2. El fabricante, The Vibe Company, conserva la V1 en la [etiqueta v1-final](https://github.com/The-Vibe-Company/quivr/tree/v1-final) y describe Quivr como su motor de código abierto.',
        ],
        itemHeadings: true,
        columns: [
          'Señal',
          'Hallazgo',
        ],
        rows: [
          {
            Señal: 'Último commit en la rama principal',
            Hallazgo: '12 de diciembre de 2026',
          },
          {
            Señal: 'Última versión',
            Hallazgo: 'v2.29.1, 10 de diciembre de 2026',
          },
          {
            Señal: 'Primera V2 estable',
            Hallazgo: '2.0.0, 29 de octubre de 2026',
          },
          {
            Señal: 'Licencia',
            Hallazgo: 'MIT desde el 28 de septiembre de 2026; código V1 en Apache 2.0',
          },
          {
            Señal: 'Código V1',
            Hallazgo: 'En la etiqueta v1-final, último commit el 19 de junio de 2025',
          },
          {
            Señal: 'Paquete antiguo en PyPI',
            Hallazgo: 'quivr-core 0.0.26, publicado el 10 de diciembre de 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las correcciones de seguridad solo se aplican a la versión 2.x más reciente y la política de seguridad no promete plazos de respuesta. Prevé actualizar con regularidad.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: '¿Qué es Quivr?',
        content: 'Quivr es un motor de código abierto que convierte un flujo de documentos e imágenes en búsqueda y alertas. Tu aplicación envía contenido por una API HTTP, o un plugin de fuente lo recoge, y Quivr lo indexa para que puedas buscarlo o recibir avisos.',
        items: [
          'Fuentes: tu aplicación vía API, feeds RSS y Atom, correo de Microsoft 365, listas de X y almacenamiento de objetos',
          'Búsqueda: palabras clave, significado o ambos, con el fragmento, su documento y su versión',
          'Alertas: las reglas por palabras clave corren en local; las descritas en lenguaje natural usan un servicio clasificador o vectores locales',
          'Agentes: un servidor MCP permite que agentes de IA busquen en tus colecciones y citen fragmentos',
          'Historial: un documento corregido pasa a ser una versión nueva en lugar de sobrescribir el texto anterior',
          'Pila: API y worker en Go con PostgreSQL, almacenamiento compatible con S3, Temporal y Weaviate',
        ],
        note: 'Según The Vibe Company, Quivr nació en 2023 y llevó a sus fundadores a Y Combinator (W24). quivr.com redirige ahora a la página de Quivr de la empresa.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: '¿Qué documentos, modelos y bases vectoriales admite Quivr?',
        content: 'Quivr lee texto plano directamente y usa plugins para PDF, NewsML-G2 y metadatos de imágenes. El texto se vectoriza con EmbeddingGemma 2 y se indexa en Weaviate.',
        items: [
          'Los archivos de texto se leen directamente; la extracción de PDF cubre solo texto seleccionable, sin OCR para escaneos',
          'Imágenes: metadatos de JPEG, PNG y WebP; buscar imágenes por significado requiere un endpoint de embeddings con GPU',
          'Audio: hay un plugin de transcripción, desactivado por defecto, que necesita un endpoint compatible con OpenAI; no busca en vídeo',
          'Embeddings: EmbeddingGemma 2, que funciona en CPU para texto en la instalación estándar',
          'Índice vectorial: Weaviate; los archivos van en almacenamiento compatible con S3 y los registros en PostgreSQL',
          'Reranking: los plugins de reranking HTTP y Jev son experimentales y no vienen activados',
        ],
        note: 'Límites documentados: 1 MiB por documento enviado en una petición, 100 documentos o 10 MiB por lote, 1 GiB por archivo subido, 256 KiB de texto indexado por versión y 50 resultados por búsqueda.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: '¿Cómo instalar y autoalojar Quivr?',
        content: 'Para una primera prueba en tu equipo, ejecutas Quivr desde un clon del repositorio con Make y Docker. Para un servidor, cada versión incluye un paquete de Docker Compose.',
        numberedItems: [
          'Necesitas Linux x86-64 o un Mac con Apple Silicon, con Git, Make, Docker con Compose v2, la versión de Go indicada en go.mod, Python 3.12, curl y jq. En Mac, activa la emulación x86-64 en Docker Desktop.',
          'Ejecuta git clone https://github.com/The-Vibe-Company/quivr.git, después cd quivr y make dev. El primer arranque descarga alrededor de 1 GB y funciona en CPU.',
          'Carga la dirección y la clave de la API local en tu terminal con eval "$(make -s env)".',
          'Crea una colección con POST /v0/corpora, envía un documento con POST /v0/records y revisa su recibo hasta que se pueda buscar.',
          'Busca con POST /v0/search en modo lexical, semantic o hybrid. make down detiene la pila y conserva los datos.',
          'Para un servidor, usa el paquete Compose de una versión de GitHub: Linux amd64, Compose 2.24 o posterior, al menos 16 GiB de RAM y 4 núcleos. Ejecuta python3 setup.py init, python3 setup.py prepare y docker compose up -d.',
        ],
        faqs: [
          {
            q: '¿Necesito un servidor o Docker para ejecutar Quivr?',
            a: 'Necesitas Docker. Quivr V2 es una API, un worker y varios servicios de almacenamiento e índice que arrancan juntos con Docker Compose. Un portátil basta para probar; la documentación describe el paquete de una sola máquina como instalación de evaluación, sin alta disponibilidad.',
          },
          {
            q: '¿Puede Quivr funcionar sin conexión?',
            a: 'La documentación describe una instalación sin conexión: prepara el modelo y descarga las imágenes, y luego define QUIVR_OFFLINE=1. Las alertas por significado que usan un clasificador externo necesitan ese servicio y no funcionarán sin red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: '¿Para quién es Quivr?',
        content: 'Quivr V2 encaja con equipos que reciben un flujo constante de contenido y quieren buscar en él y recibir avisos desde su propio software. No es una app para usuarios finales.',
        subsections: [
          {
            title: 'Usa Quivr si',
            list: [
              'Recoges de forma continua noticias, correo, publicaciones o archivos y quieres un índice consultable',
              'Quieres alertas por palabras clave o significado enviadas a tu sistema como webhooks',
              'Quieres que un agente de IA busque en tus documentos vía MCP y cite fragmentos',
              'Puedes operar un despliegue Docker con varios servicios',
            ],
          },
          {
            title: 'Evita Quivr si',
            list: [
              'Quieres un chat con tus documentos listo para usar en el navegador',
              'Necesitas OCR para PDF escaneados o buscar dentro de vídeos',
              'Necesitas cuentas de usuario, cuotas o facturación: tu aplicación tiene que aportarlas',
              'Quieres mantener sin cambios una integración con quivr-core: eso es V1, no el código actual',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr frente a las alternativas',
        content: 'Estas herramientas resuelven un problema parecido con otra forma. AnythingLLM, Khoj y PrivateGPT se centran en chatear con documentos. El último commit de Khoj tiene más de tres meses.',
        columns: [
          'Herramienta',
          'Forma',
          'Licencia',
          'Ideal para',
          'Último commit',
        ],
        rows: [
          {
            Herramienta: '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            Forma: 'Motor de búsqueda y alertas, API',
            Licencia: 'MIT',
            'Ideal para': 'Búsqueda y alertas sobre contenido entrante',
            'Último commit': '12 de diciembre de 2026',
          },
          {
            Herramienta: '[AnythingLLM](https://anythingllm.com)',
            Forma: 'App de chat, escritorio y Docker',
            Licencia: 'MIT',
            'Ideal para': 'Chat de documentos listo para usar',
            'Último commit': '11 de diciembre de 2026',
          },
          {
            Herramienta: '[Khoj](https://khoj.dev)',
            Forma: 'App de chat con agentes',
            Licencia: 'AGPL-3.0',
            'Ideal para': '«Segundo cerebro» personal con automatizaciones',
            'Último commit': '2 de agosto de 2026',
          },
          {
            Herramienta: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            Forma: 'API e interfaz web',
            Licencia: 'Apache 2.0',
            'Ideal para': 'Preguntas sobre documentos con modelos locales',
            'Último commit': '3 de diciembre de 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al evaluar Quivr ahora',
        content: 'Casi todos los errores vienen de leer sobre un Quivr e instalar otro.',
        subsections: [
          {
            title: 'Error 1: esperar una app de chat «segundo cerebro»',
            content: 'La app web con «brains» y chat que describen muchos artículos no está en la rama principal. Quivr V2 incluye una API, una línea de comandos y una demo web de monitorización opcional.',
          },
          {
            title: 'Error 2: seguir tutoriales de quivr-core con el repositorio actual',
            content: 'pip install quivr-core sigue instalando la librería V1 desde PyPI (versión 0.0.26, Python 3.11 o posterior). Esos tutoriales no sirven para V2; el código correspondiente está en la etiqueta v1-final.',
          },
          {
            title: 'Error 3: creer que las alertas o la búsqueda lo cubren todo',
            content: 'Una alerta nueva solo evalúa los documentos que llegan después de activarla, las alertas por palabras clave comparan palabras completas sin lematización y los PDF escaneados necesitan OCR antes de subirlos.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Quivr sigue mantenido?',
            a: 'Sí. El último commit es del 12 de diciembre de 2026 y la versión v2.29.1 salió el 10 de diciembre de 2026. Lo que se mantiene es Quivr V2, no la antigua librería quivr-core.',
          },
          {
            q: '¿Quivr es una app de chat «segundo cerebro» autoalojada?',
            a: 'Ya no. Quivr V2 es un motor autoalojado de búsqueda y alertas que se usa mediante una API HTTP. Devuelve fragmentos de tus documentos en lugar de conversar contigo. La demo web tiene un agente de investigación opcional, desactivado si no configuras un endpoint de modelo.',
          },
          {
            q: '¿Bajo qué licencia se publica Quivr?',
            a: 'MIT para el código actual. El código V1 de la etiqueta v1-final está bajo Apache 2.0.',
          },
          {
            q: '¿Quivr necesita un LLM local u Ollama?',
            a: 'La búsqueda no necesita un LLM. Usa el modelo de embeddings EmbeddingGemma 2, que funciona en local para texto. La documentación de V2 no describe una integración con Ollama.',
          },
          {
            q: '¿Qué tipos de archivo admite Quivr?',
            a: 'Texto plano directamente, y mediante plugins PDF con texto seleccionable, NewsML-G2 y metadatos de imágenes JPEG, PNG o WebP. Los PDF escaneados necesitan OCR antes.',
          },
          {
            q: '¿Qué base de datos vectorial usa Quivr?',
            a: 'Weaviate, junto a PostgreSQL para los registros y almacenamiento compatible con S3 para los archivos. El soporte de PGVector y FAISS que suele citarse corresponde a V1.',
          },
          {
            q: '¿En qué se diferencia Quivr de AnythingLLM o Khoj?',
            a: 'AnythingLLM y Khoj son apps que abres para chatear. Quivr es infraestructura: recoge contenido, lo indexa y avisa a tu software cuando algo coincide.',
          },
          {
            q: '¿Puedo seguir usando quivr-core?',
            a: 'Sí. El paquete sigue en PyPI como versión 0.0.26 y el código V1 está en la etiqueta v1-final. El desarrollo nuevo ocurre en V2 y la política de seguridad solo cubre la versión 2.x más reciente.',
          },
          {
            q: '¿Está Quivr V2 listo para producción?',
            a: 'Las dos fuentes oficiales difieren. La documentación afirma que la API HTTP es estable en todas las versiones 2.x, mientras que la página de Quivr del fabricante dice que V2 está en fase de evaluación. Pruébalo con tu contenido y tu carga antes de depender de él.',
          },
          {
            q: '¿Quivr envía mis documentos a algún sitio?',
            a: 'En la instalación local por defecto, el texto se queda en tu instalación. Los plugins que configures pueden enviarlo fuera, por ejemplo las alertas evaluadas por TypeSafe Jev o un endpoint de embeddings remoto.',
          },
          {
            q: '¿Es Quivr adecuado para una pequeña empresa?',
            a: 'Solo si cuenta con personal técnico. Quivr no tiene cuentas de usuario y requiere a alguien que gestione servicios Docker, copias de seguridad y actualizaciones. Para un chat de documentos listo para usar, AnythingLLM es un comienzo más sencillo.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr en GitHub',
            description: 'Repositorio, README, registro de cambios y licencia MIT.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Documentación de Quivr',
            description: 'Instalación, búsqueda, alertas y plugins.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Límites conocidos de Quivr',
            description: 'Formatos admitidos, límites de tamaño y plataformas.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (etiqueta v1-final)',
            description: 'El código V1 conservado.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core en PyPI',
            description: 'El paquete Python V1 y su historial de versiones.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'Página de Quivr de The Vibe Company',
            description: 'Descripción, historia y estado de producción según el fabricante.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI para RAG](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — plataformas autoalojadas de chat con documentos, comparadas.',
          '[Chatea en local con 1.000 PDF](/es/power-local-llm/chat-with-1000-pdfs-locally) — un chat de documentos con interfaz funcional.',
          '[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-pt.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores e equipes avaliando o Quivr para busca e alertas sobre documentos que chegam, e leitores que ainda veem o Quivr como um app de chat “segundo cérebro” auto-hospedado',
    primaryTerm: 'Quivr',
    title: 'Análise do Quivr: o antigo “segundo cérebro” virou um motor',
    seoTitle: 'Análise do Quivr: a V2 é um motor de busca e alertas',
    intro: 'Muitas descrições ainda mostram o Quivr como uma interface de chat para seus arquivos, ou como a biblioteca RAG quivr-core. O repositório atual não é nenhum dos dois: o Quivr V2 substituiu esse código e hoje é um motor auto-hospedado de busca e alertas sobre um fluxo de conteúdo.',
    metaDescription: 'O Quivr V2 é um motor auto-hospedado com licença MIT para buscar documentos e receber alertas, não mais um app de chat. Instalação, limites e a V1.',
    readTime: '9 min de leitura',
    targetKeywords: [
      'análise do Quivr',
      'o que é Quivr',
      'Quivr ainda é mantido',
      'Quivr GitHub',
      'Quivr auto-hospedado',
      'alternativa ao Quivr',
    ],
    leadAnswerBlock: 'O Quivr é um motor de código aberto (MIT) que torna pesquisáveis os documentos e imagens que chegam e avisa sua aplicação quando um conteúdo novo atende a uma regra. Ele não é mais um app de chat “segundo cérebro” nem a biblioteca Python quivr-core, e segue em desenvolvimento ativo: o último commit é de 12 de dezembro de 2026.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o Quivr hoje?',
        answer: 'O Quivr V2 é um motor auto-hospedado com licença MIT: você envia documentos por uma API HTTP ou conecta uma fonte, busca por palavra-chave ou por significado e recebe alertas quando um conteúdo novo atende a uma regra. O último commit é de 12 de dezembro de 2026. A antiga biblioteca quivr-core (V1) está preservada na tag v1-final.',
        bullets: [
          'Motor auto-hospedado com API HTTP, iniciado com Docker Compose',
          'Busca por palavra-chave, semântica e híbrida (híbrida por padrão)',
          'Alertas sobre conteúdo novo enviados à sua aplicação como webhooks assinados',
          'Licença MIT; versão mais recente v2.29.1 (10 de dezembro de 2026)',
          'Último commit: 12 de dezembro de 2026',
          'A V1 (quivr-core, Apache 2.0) está preservada na tag v1-final',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'tldr',
      },
      {
        label: 'O Quivr ainda é mantido?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'O que é o Quivr?',
        anchor: 'what-is-quivr',
      },
      {
        label: 'O que o Quivr suporta?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'Como instalar e auto-hospedar o Quivr?',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Para quem é o Quivr?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr vs. alternativas',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'Erros comuns',
        anchor: 'common-mistakes',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais — Quivr em 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Quivr é um motor auto-hospedado com licença MIT para busca e alertas sobre documentos e imagens que chegam; o último commit é de 12 de dezembro de 2026.',
          },
          {
            type: 'plain-terms',
            text: 'Textos antigos descrevem o Quivr como um “segundo cérebro” no navegador ou como uma biblioteca Python de RAG. Hoje ele é um servidor que você mesmo executa e ao qual conecta sua aplicação, seus feeds ou um agente de IA.',
          },
        ],
        items: [
          'Licença MIT — o repositório é [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr), para onde os links antigos da QuivrHQ redirecionam',
          'Desenvolvimento ativo: último commit em 12 de dezembro de 2026; versão mais recente v2.29.1 em 10 de dezembro de 2026',
          'A V2 é uma base de código nova: a versão 2.0.0 saiu em 29 de outubro de 2026',
          'Ele devolve trechos correspondentes e envia alertas; não é um assistente que escreve respostas',
          'Executá-lo exige Docker e vários serviços, não um simples pip install',
          'Para um app pronto de chat com documentos, veja o AnythingLLM',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Se você quer enviar arquivos pelo navegador e conversar com eles, o Quivr V2 não foi feito para isso. A PromptQuorum não executou o Quivr V2; esta análise se baseia no repositório e na documentação.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'O Quivr ainda é mantido?',
        content: [
          'Sim. O repositório no GitHub não está arquivado, o último commit é de 12 de dezembro de 2026 e a versão v2.29.1 foi publicada em 10 de dezembro de 2026.',
          'O que mudou foi o produto. O código V1, com último commit em 19 de junho de 2025, foi substituído na branch principal pelo Quivr V2. A desenvolvedora, The Vibe Company, preserva a V1 na [tag v1-final](https://github.com/The-Vibe-Company/quivr/tree/v1-final) e descreve o Quivr como seu motor de código aberto.',
        ],
        itemHeadings: true,
        columns: [
          'Sinal',
          'Constatação',
        ],
        rows: [
          {
            Sinal: 'Último commit na branch principal',
            Constatação: '12 de dezembro de 2026',
          },
          {
            Sinal: 'Versão mais recente',
            Constatação: 'v2.29.1, 10 de dezembro de 2026',
          },
          {
            Sinal: 'Primeira V2 estável',
            Constatação: '2.0.0, 29 de outubro de 2026',
          },
          {
            Sinal: 'Licença',
            Constatação: 'MIT desde 28 de setembro de 2026; código V1 em Apache 2.0',
          },
          {
            Sinal: 'Código V1',
            Constatação: 'Na tag v1-final, último commit em 19 de junho de 2025',
          },
          {
            Sinal: 'Pacote antigo no PyPI',
            Constatação: 'quivr-core 0.0.26, publicado em 10 de dezembro de 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Correções de segurança valem só para a versão 2.x mais recente, e a política de segurança não promete prazo de resposta. Planeje atualizar com regularidade.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'O que é o Quivr?',
        content: 'O Quivr é um motor de código aberto que transforma um fluxo de documentos e imagens em busca e alertas. Sua aplicação envia conteúdo por uma API HTTP, ou um plugin de fonte o coleta, e o Quivr o indexa para você pesquisar ou ser avisado.',
        items: [
          'Fontes: sua aplicação via API, feeds RSS e Atom, e-mail do Microsoft 365, listas do X e armazenamento de objetos',
          'Busca: palavra-chave, significado ou ambos, com o trecho, o documento e a versão',
          'Alertas: regras por palavra-chave rodam localmente; regras descritas em linguagem comum usam um serviço classificador ou vetores locais',
          'Agentes: um servidor MCP permite que agentes de IA busquem nas suas coleções e citem trechos',
          'Histórico: um documento corrigido vira uma nova versão em vez de sobrescrever o texto antigo',
          'Stack: API e worker em Go com PostgreSQL, armazenamento compatível com S3, Temporal e Weaviate',
        ],
        note: 'Segundo a The Vibe Company, o Quivr surgiu em 2023 e levou os fundadores à Y Combinator (W24). O quivr.com agora redireciona para a página do Quivr no site da empresa.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Quais documentos, modelos e bancos vetoriais o Quivr suporta?',
        content: 'O Quivr lê texto puro diretamente e usa plugins para PDF, NewsML-G2 e metadados de imagem. O texto é vetorizado com EmbeddingGemma 2 e indexado no Weaviate.',
        items: [
          'Arquivos de texto são lidos diretamente; a extração de PDF cobre apenas texto selecionável, sem OCR para digitalizações',
          'Imagens: metadados de JPEG, PNG e WebP; buscar imagens por significado exige um endpoint de embeddings com GPU',
          'Áudio: há um plugin de transcrição, desativado por padrão, que precisa de um endpoint compatível com OpenAI; não há busca em vídeo',
          'Embeddings: EmbeddingGemma 2, que roda em CPU para texto na instalação padrão',
          'Índice vetorial: Weaviate; arquivos em armazenamento compatível com S3 e registros no PostgreSQL',
          'Reranking: os plugins de reranking HTTP e Jev são experimentais e vêm desativados',
        ],
        note: 'Limites documentados: 1 MiB por documento enviado em uma requisição, 100 documentos ou 10 MiB por lote, 1 GiB por arquivo enviado, 256 KiB de texto indexado por versão e 50 resultados por busca.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'Como instalar e auto-hospedar o Quivr?',
        content: 'Para um primeiro teste no seu computador, você executa o Quivr a partir de um clone do repositório com Make e Docker. Para um servidor, cada versão traz um pacote Docker Compose.',
        numberedItems: [
          'Você precisa de Linux x86-64 ou de um Mac com Apple Silicon, com Git, Make, Docker com Compose v2, a versão de Go indicada no go.mod, Python 3.12, curl e jq. No Mac, ative a emulação x86-64 no Docker Desktop.',
          'Execute git clone https://github.com/The-Vibe-Company/quivr.git, depois cd quivr e make dev. A primeira inicialização baixa cerca de 1 GB e roda em CPU.',
          'Carregue o endereço e a chave da API local no terminal com eval "$(make -s env)".',
          'Crie uma coleção com POST /v0/corpora, envie um documento com POST /v0/records e confira o recibo até ele ficar pesquisável.',
          'Busque com POST /v0/search no modo lexical, semantic ou hybrid. make down para a stack e mantém os dados.',
          'Para um servidor, use o pacote Compose de uma versão no GitHub: Linux amd64, Compose 2.24 ou mais recente, pelo menos 16 GiB de RAM e 4 núcleos. Rode python3 setup.py init, python3 setup.py prepare e docker compose up -d.',
        ],
        faqs: [
          {
            q: 'Preciso de um servidor ou de Docker para rodar o Quivr?',
            a: 'Você precisa de Docker. O Quivr V2 é uma API, um worker e vários serviços de armazenamento e índice, iniciados juntos com Docker Compose. Um notebook basta para testar; a documentação descreve o pacote de máquina única como instalação de avaliação, sem alta disponibilidade.',
          },
          {
            q: 'O Quivr funciona offline?',
            a: 'A documentação descreve uma instalação offline: prepare o modelo e baixe as imagens antes, depois defina QUIVR_OFFLINE=1. Alertas por significado que usam um classificador externo dependem desse serviço e não funcionam offline.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Para quem é o Quivr?',
        content: 'O Quivr V2 serve a equipes que recebem um fluxo constante de conteúdo e querem pesquisar e ser avisadas a partir do próprio software. Não é um app para usuário final.',
        subsections: [
          {
            title: 'Use o Quivr se',
            list: [
              'Você coleta continuamente notícias, e-mails, postagens ou arquivos e quer um índice pesquisável',
              'Você quer alertas por palavra-chave ou significado enviados ao seu sistema como webhooks',
              'Você quer que um agente de IA busque nos seus documentos via MCP e cite trechos',
              'Você consegue operar uma implantação Docker com vários serviços',
            ],
          },
          {
            title: 'Evite o Quivr se',
            list: [
              'Você quer um chat com documentos pronto no navegador',
              'Você precisa de OCR para PDFs digitalizados ou de busca dentro de vídeos',
              'Você precisa de contas de usuário, cotas ou cobrança: sua aplicação tem de fornecê-las',
              'Você quer manter sem mudanças uma integração com quivr-core: isso é a V1, não o código atual',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr vs. alternativas',
        content: 'As ferramentas abaixo resolvem um problema parecido em outro formato. AnythingLLM, Khoj e PrivateGPT focam em conversar com documentos. O último commit do Khoj tem mais de três meses.',
        columns: [
          'Ferramenta',
          'Formato',
          'Licença',
          'Melhor para',
          'Último commit',
        ],
        rows: [
          {
            Ferramenta: '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            Formato: 'Motor de busca e alertas, API',
            Licença: 'MIT',
            'Melhor para': 'Busca e alertas sobre conteúdo que chega',
            'Último commit': '12 de dezembro de 2026',
          },
          {
            Ferramenta: '[AnythingLLM](https://anythingllm.com)',
            Formato: 'App de chat, desktop e Docker',
            Licença: 'MIT',
            'Melhor para': 'Chat com documentos pronto para usar',
            'Último commit': '11 de dezembro de 2026',
          },
          {
            Ferramenta: '[Khoj](https://khoj.dev)',
            Formato: 'App de chat com agentes',
            Licença: 'AGPL-3.0',
            'Melhor para': '“Segundo cérebro” pessoal com automações',
            'Último commit': '2 de agosto de 2026',
          },
          {
            Ferramenta: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            Formato: 'API e interface web',
            Licença: 'Apache 2.0',
            'Melhor para': 'Perguntas sobre documentos com modelos locais',
            'Último commit': '3 de dezembro de 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao avaliar o Quivr agora',
        content: 'A maioria dos erros vem de ler sobre um Quivr e instalar outro.',
        subsections: [
          {
            title: 'Erro 1: esperar um app de chat “segundo cérebro”',
            content: 'O app web com “brains” e chat descrito em muitos artigos não está na branch principal. O Quivr V2 traz uma API, linha de comando e uma demo web de monitoramento opcional.',
          },
          {
            title: 'Erro 2: seguir tutoriais do quivr-core no repositório atual',
            content: 'pip install quivr-core continua instalando a biblioteca V1 do PyPI (versão 0.0.26, Python 3.11 ou mais recente). Esses tutoriais não valem para a V2; o código correspondente está na tag v1-final.',
          },
          {
            title: 'Erro 3: achar que alertas ou busca cobrem tudo',
            content: 'Um alerta novo só avalia documentos que chegam depois de ativado, alertas por palavra-chave comparam palavras inteiras sem lematização, e PDFs digitalizados precisam de OCR antes do envio.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Quivr ainda é mantido?',
            a: 'Sim. O último commit é de 12 de dezembro de 2026 e a versão v2.29.1 saiu em 10 de dezembro de 2026. O que é mantido é o Quivr V2, não a antiga biblioteca quivr-core.',
          },
          {
            q: 'O Quivr é um app de chat “segundo cérebro” auto-hospedado?',
            a: 'Não mais. O Quivr V2 é um motor auto-hospedado de busca e alertas, usado por uma API HTTP. Ele devolve trechos dos seus documentos em vez de conversar com você. A demo web tem um agente de pesquisa opcional, desligado enquanto você não configurar um endpoint de modelo.',
          },
          {
            q: 'Qual é a licença do Quivr?',
            a: 'MIT para o código atual. O código V1 na tag v1-final é Apache 2.0.',
          },
          {
            q: 'O Quivr precisa de um LLM local ou do Ollama?',
            a: 'A busca não precisa de LLM. Ela usa o modelo de embeddings EmbeddingGemma 2, que roda localmente para texto. A documentação da V2 não descreve integração com Ollama.',
          },
          {
            q: 'Que tipos de arquivo o Quivr aceita?',
            a: 'Texto puro diretamente e, por plugins, PDF com texto selecionável, NewsML-G2 e metadados de imagens JPEG, PNG ou WebP. PDFs digitalizados precisam de OCR antes.',
          },
          {
            q: 'Qual banco de dados vetorial o Quivr usa?',
            a: 'Weaviate, além de PostgreSQL para os registros e armazenamento compatível com S3 para os arquivos. O suporte a PGVector e FAISS muito citado é da V1.',
          },
          {
            q: 'Qual a diferença entre o Quivr e o AnythingLLM ou o Khoj?',
            a: 'AnythingLLM e Khoj são apps que você abre para conversar. O Quivr é infraestrutura: coleta conteúdo, indexa e avisa seu software quando algo corresponde.',
          },
          {
            q: 'Ainda posso usar o quivr-core?',
            a: 'Sim. O pacote continua no PyPI na versão 0.0.26 e o código V1 está na tag v1-final. O desenvolvimento novo acontece na V2, e a política de segurança cobre apenas a versão 2.x mais recente.',
          },
          {
            q: 'O Quivr V2 está pronto para produção?',
            a: 'As duas fontes oficiais divergem. A documentação diz que a API HTTP é estável em todas as versões 2.x, enquanto a página do Quivr da desenvolvedora diz que a V2 está em fase de avaliação. Teste com seu conteúdo e sua carga antes de depender dele.',
          },
          {
            q: 'O Quivr envia meus documentos para algum lugar?',
            a: 'Na instalação local padrão, o texto fica na sua instalação. Plugins que você configurar podem enviá-lo para fora, como alertas avaliados pelo TypeSafe Jev ou um endpoint remoto de embeddings.',
          },
          {
            q: 'O Quivr serve para uma pequena empresa?',
            a: 'Só com equipe técnica. O Quivr não tem contas de usuário e precisa de alguém para cuidar de serviços Docker, backups e atualizações. Para um chat com documentos pronto, o AnythingLLM é um começo mais simples.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr no GitHub',
            description: 'Repositório, README, changelog e licença MIT.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Documentação do Quivr',
            description: 'Instalação, busca, alertas e plugins.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Limites conhecidos do Quivr',
            description: 'Formatos aceitos, limites de tamanho e plataformas.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (tag v1-final)',
            description: 'O código V1 preservado.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core no PyPI',
            description: 'O pacote Python V1 e seu histórico de versões.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'Página do Quivr da The Vibe Company',
            description: 'Descrição, história e status de produção segundo a desenvolvedora.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI para RAG](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — plataformas auto-hospedadas de chat com documentos comparadas.',
          '[Converse localmente com 1.000 PDFs](/pt/power-local-llm/chat-with-1000-pdfs-locally) — um chat com documentos com interface funcionando.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-ar.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: 'المطورون والفرق الذين يقيّمون Quivr للبحث والتنبيهات على المستندات الواردة، والقراء الذين ما زالوا يرونه تطبيق دردشة "دماغاً ثانياً" مستضافاً ذاتياً',
    primaryTerm: 'Quivr',
    title: 'مراجعة Quivr: "الدماغ الثاني" صار محرك بحث وتنبيهات',
    seoTitle: 'مراجعة Quivr: الإصدار V2 محرك بحث وتنبيهات',
    intro: 'ما زالت أوصاف كثيرة تعرض Quivr كواجهة دردشة لملفاتك أو كمكتبة RAG باسم quivr-core. المستودع الحالي ليس أياً منهما: حلّ Quivr V2 محل ذلك الكود وصار محركاً مستضافاً ذاتياً للبحث والتنبيهات على تدفق من المحتوى.',
    metaDescription: 'أصبح Quivr V2 محركاً مستضافاً ذاتياً برخصة MIT للبحث في المستندات والتنبيهات، لا تطبيق دردشة. نشرح التثبيت والقيود ومصير الإصدار V1.',
    readTime: '9 دقائق للقراءة',
    targetKeywords: [
      'مراجعة Quivr',
      'ما هو Quivr',
      'هل Quivr مُصان',
      'Quivr على GitHub',
      'Quivr مستضاف ذاتياً',
      'بديل Quivr',
    ],
    leadAnswerBlock: 'Quivr محرك مفتوح المصدر (MIT) يجعل المستندات والصور الواردة قابلة للبحث وينبّه تطبيقك عندما يطابق محتوى جديد قاعدة محددة. لم يعد تطبيق دردشة "دماغاً ثانياً" ولا مكتبة Python باسم quivr-core، وتطويره نشط: آخر التزام بتاريخ 12 ديسمبر 2026.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو Quivr اليوم؟',
        answer: 'Quivr V2 محرك مستضاف ذاتياً برخصة MIT: ترسل المستندات عبر واجهة HTTP API أو تربط مصدراً، ثم تبحث بالكلمات أو بالمعنى، وتتلقى تنبيهات عندما يطابق محتوى جديد قاعدة. آخر التزام بتاريخ 12 ديسمبر 2026. مكتبة quivr-core القديمة (V1) محفوظة تحت الوسم v1-final.',
        bullets: [
          'محرك مستضاف ذاتياً مع HTTP API، يعمل عبر Docker Compose',
          'بحث بالكلمات المفتاحية وبالمعنى وبحث هجين (الهجين هو الافتراضي)',
          'تنبيهات بالمحتوى الجديد تصل إلى تطبيقك عبر webhooks موقّعة',
          'رخصة MIT؛ أحدث إصدار v2.29.1 (10 ديسمبر 2026)',
          'آخر التزام: 12 ديسمبر 2026',
          'الإصدار V1 (quivr-core، Apache 2.0) محفوظ تحت الوسم v1-final',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'tldr',
      },
      {
        label: 'هل ما زال Quivr مُصاناً؟',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'ما هو Quivr؟',
        anchor: 'what-is-quivr',
      },
      {
        label: 'ماذا يدعم Quivr؟',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'كيف تثبّت Quivr وتستضيفه بنفسك؟',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'لمن يصلح Quivr؟',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr مقابل البدائل',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: 'أخطاء شائعة',
        anchor: 'common-mistakes',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية — Quivr في 2026',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr محرك مستضاف ذاتياً برخصة MIT للبحث والتنبيهات على المستندات والصور الواردة، وآخر التزام فيه بتاريخ 12 ديسمبر 2026.',
          },
          {
            type: 'plain-terms',
            text: 'تصف المقالات القديمة Quivr بأنه "دماغ ثانٍ" في المتصفح أو مكتبة RAG بلغة Python. أما اليوم فهو خادم تشغّله بنفسك وتربط به تطبيقك أو خلاصاتك أو وكيل ذكاء اصطناعي.',
          },
        ],
        items: [
          'رخصة MIT — المستودع هو [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr)، وإليه تُحوَّل روابط QuivrHQ القديمة',
          'تطوير نشط: آخر التزام 12 ديسمبر 2026، وأحدث إصدار v2.29.1 بتاريخ 10 ديسمبر 2026',
          'الإصدار V2 قاعدة كود جديدة: صدر 2.0.0 في 29 أكتوبر 2026',
          'يعيد المقاطع المطابقة ويرسل التنبيهات، وليس مساعد دردشة يصوغ الإجابات',
          'تشغيله يتطلب Docker وعدة خدمات، ولا يكفي أمر pip install واحد',
          'إن أردت تطبيقاً جاهزاً للدردشة مع المستندات فانظر في AnythingLLM',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'إن أردت رفع ملفات في المتصفح والدردشة معها، فإن Quivr V2 لم يُصمَّم لذلك. لم تشغّل PromptQuorum الإصدار Quivr V2؛ تستند هذه المراجعة إلى المستودع والوثائق.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'هل ما زال Quivr مُصاناً؟',
        content: [
          'نعم. مستودع GitHub غير مؤرشف، وآخر التزام فيه بتاريخ 12 ديسمبر 2026، ونُشر الإصدار v2.29.1 في 10 ديسمبر 2026.',
          'الذي تغيّر هو المنتج. كود V1، الذي كان آخر التزام فيه في 19 يونيو 2025، حلّ محله Quivr V2 على الفرع الرئيسي. تحتفظ الشركة المطوّرة The Vibe Company بالإصدار V1 تحت [الوسم v1-final](https://github.com/The-Vibe-Company/quivr/tree/v1-final) وتصف Quivr بأنه محركها مفتوح المصدر.',
        ],
        itemHeadings: true,
        columns: [
          'المؤشر',
          'النتيجة',
        ],
        rows: [
          {
            'المؤشر': 'آخر التزام على الفرع الرئيسي',
            'النتيجة': '12 ديسمبر 2026',
          },
          {
            'المؤشر': 'أحدث إصدار',
            'النتيجة': 'v2.29.1، 10 ديسمبر 2026',
          },
          {
            'المؤشر': 'أول إصدار V2 مستقر',
            'النتيجة': '2.0.0، 29 أكتوبر 2026',
          },
          {
            'المؤشر': 'الرخصة',
            'النتيجة': 'MIT منذ 28 سبتمبر 2026؛ كود V1 برخصة Apache 2.0',
          },
          {
            'المؤشر': 'كود V1',
            'النتيجة': 'محفوظ تحت الوسم v1-final، آخر التزام 19 يونيو 2025',
          },
          {
            'المؤشر': 'حزمة PyPI القديمة',
            'النتيجة': 'quivr-core 0.0.26، نُشرت في 10 ديسمبر 2024 (V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقتصر إصلاحات الأمان على أحدث إصدار 2.x، ولا تَعِد سياسة الأمان بزمن استجابة. خطّط للترقية بانتظام.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'ما هو Quivr؟',
        content: 'Quivr محرك مفتوح المصدر يحوّل تدفق المستندات والصور إلى بحث وتنبيهات. يرسل تطبيقك المحتوى عبر HTTP API أو يجمعه ملحق مصدر، ثم يفهرسه Quivr لتبحث فيه أو تُنبَّه بشأنه.',
        items: [
          'المصادر: تطبيقك عبر API، وخلاصات RSS وAtom، وبريد Microsoft 365، وقوائم X، وتخزين الكائنات',
          'البحث: بالكلمات أو بالمعنى أو كليهما، مع المقطع المطابق ومستنده وإصداره',
          'التنبيهات: قواعد الكلمات تعمل محلياً، أما القواعد المكتوبة بلغة عادية فتستخدم خدمة تصنيف أو متجهات محلية',
          'الوكلاء: خادم MCP يتيح لوكلاء الذكاء الاصطناعي البحث في مجموعاتك والاستشهاد بالمقاطع',
          'السجل: المستند المصحَّح يصبح إصداراً جديداً بدل الكتابة فوق النص القديم',
          'المكوّنات: API وworker بلغة Go مع PostgreSQL وتخزين متوافق مع S3 وTemporal وWeaviate',
        ],
        note: 'وفق The Vibe Company بدأ Quivr عام 2023 وأوصل مؤسسيه إلى Y Combinator (W24). يحوّل quivr.com الآن إلى صفحة Quivr لدى الشركة.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'ما أنواع المستندات والنماذج وقواعد المتجهات التي يدعمها Quivr؟',
        content: 'يقرأ Quivr النص العادي مباشرة، ويستخدم ملحقات لملفات PDF وNewsML-G2 والبيانات الوصفية للصور. تُحوَّل النصوص إلى متجهات بنموذج EmbeddingGemma 2 وتُفهرس في Weaviate.',
        items: [
          'تُقرأ الملفات النصية مباشرة؛ واستخراج PDF يشمل النص القابل للتحديد فقط دون OCR للملفات الممسوحة',
          'الصور: بيانات JPEG وPNG وWebP الوصفية؛ والبحث في الصور بالمعنى يحتاج إلى نقطة تضمين تعمل على GPU',
          'الصوت: يوجد ملحق تفريغ صوتي غير مفعّل افتراضياً ويحتاج إلى نقطة متوافقة مع OpenAI؛ ولا بحث في الفيديو',
          'التضمين: EmbeddingGemma 2، ويعمل للنص على CPU في الإعداد القياسي',
          'فهرس المتجهات: Weaviate؛ الملفات في تخزين متوافق مع S3 والسجلات في PostgreSQL',
          'إعادة الترتيب: ملحقا HTTP وJev تجريبيان وغير مفعّلين افتراضياً',
        ],
        note: 'الحدود الموثقة: 1 MiB لكل مستند في الطلب، و100 مستند أو 10 MiB لكل دفعة، و1 GiB لكل ملف مرفوع، و256 KiB من النص المفهرس لكل إصدار، و50 نتيجة لكل بحث.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'كيف تثبّت Quivr وتستضيفه بنفسك؟',
        content: 'للتجربة الأولى على جهازك تشغّل Quivr من نسخة من المستودع باستخدام Make وDocker. وللخوادم يتضمن كل إصدار حزمة Docker Compose.',
        numberedItems: [
          'تحتاج إلى Linux x86-64 أو Mac بمعالج Apple Silicon مع Git وMake وDocker مع Compose v2 وإصدار Go المحدد في go.mod وPython 3.12 وcurl وjq. على Mac فعّل محاكاة x86-64 في Docker Desktop.',
          'نفّذ git clone https://github.com/The-Vibe-Company/quivr.git ثم cd quivr و make dev. ينزّل التشغيل الأول نحو 1 GB ويعمل على CPU.',
          'حمّل عنوان API المحلي ومفتاحه إلى الطرفية بالأمر eval "$(make -s env)".',
          'أنشئ مجموعة عبر POST /v0/corpora، ثم أرسل مستنداً عبر POST /v0/records وتحقق من إيصاله حتى يصبح قابلاً للبحث.',
          'ابحث عبر POST /v0/search بوضع lexical أو semantic أو hybrid. يوقف make down الخدمات ويحتفظ بالبيانات.',
          'للخادم استخدم حزمة Compose من إصدار على GitHub: ‏Linux amd64 وCompose 2.24 أو أحدث و16 GiB RAM و4 أنوية على الأقل. نفّذ python3 setup.py init ثم python3 setup.py prepare ثم docker compose up -d.',
        ],
        faqs: [
          {
            q: 'هل أحتاج إلى خادم أو Docker لتشغيل Quivr؟',
            a: 'تحتاج إلى Docker. يتكون Quivr V2 من API وworker وعدة خدمات تخزين وفهرسة تبدأ معاً عبر Docker Compose. يكفي حاسوب محمول للتجربة، وتصف الوثائق حزمة الجهاز الواحد بأنها إعداد للتقييم دون إتاحة عالية.',
          },
          {
            q: 'هل يعمل Quivr دون اتصال بالإنترنت؟',
            a: 'تشرح الوثائق إعداداً دون اتصال: جهّز النموذج ونزّل الصور أولاً ثم اضبط QUIVR_OFFLINE=1. أما تنبيهات المعنى التي تعتمد على مصنِّف خارجي فتحتاج إلى تلك الخدمة ولن تعمل دون اتصال.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'لمن يصلح Quivr؟',
        content: 'يناسب Quivr V2 الفرق التي يصلها محتوى متواصل وتريد البحث فيه وتلقي التنبيهات من برمجياتها. وهو ليس تطبيقاً للمستخدم النهائي.',
        subsections: [
          {
            title: 'استخدم Quivr إذا',
            list: [
              'كنت تجمع باستمرار أخباراً أو بريداً أو منشورات أو ملفات وتريد فهرساً قابلاً للبحث',
              'أردت تنبيهات بالكلمات أو بالمعنى تُرسل إلى نظامك عبر webhooks',
              'أردت أن يبحث وكيل ذكاء اصطناعي في مستنداتك عبر MCP ويستشهد بالمقاطع',
              'كنت قادراً على تشغيل نشر Docker متعدد الخدمات',
            ],
          },
          {
            title: 'تجنّب Quivr إذا',
            list: [
              'أردت دردشة جاهزة مع مستنداتك في المتصفح',
              'احتجت إلى OCR لملفات PDF الممسوحة أو البحث داخل الفيديو',
              'احتجت إلى حسابات مستخدمين أو حصص أو فوترة: على تطبيقك توفيرها',
              'أردت إبقاء تكامل quivr-core كما هو: ذاك V1 وليس الكود الحالي',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr مقابل البدائل',
        content: 'تعالج الأدوات التالية مشكلة قريبة بشكل مختلف. يستهدف AnythingLLM وKhoj وPrivateGPT الدردشة مع المستندات. وقد مضى على آخر التزام في Khoj أكثر من ثلاثة أشهر.',
        columns: [
          'الأداة',
          'الشكل',
          'الرخصة',
          'الأنسب لـ',
          'آخر التزام',
        ],
        rows: [
          {
            'الأداة': '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            'الشكل': 'محرك بحث وتنبيهات عبر API',
            'الرخصة': 'MIT',
            'الأنسب لـ': 'البحث والتنبيه على المحتوى الوارد',
            'آخر التزام': '12 ديسمبر 2026',
          },
          {
            'الأداة': '[AnythingLLM](https://anythingllm.com)',
            'الشكل': 'تطبيق دردشة لسطح المكتب وDocker',
            'الرخصة': 'MIT',
            'الأنسب لـ': 'دردشة جاهزة مع المستندات',
            'آخر التزام': '11 ديسمبر 2026',
          },
          {
            'الأداة': '[Khoj](https://khoj.dev)',
            'الشكل': 'تطبيق دردشة مع وكلاء',
            'الرخصة': 'AGPL-3.0',
            'الأنسب لـ': '"دماغ ثانٍ" شخصي مع أتمتة',
            'آخر التزام': '2 أغسطس 2026',
          },
          {
            'الأداة': '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            'الشكل': 'API وواجهة ويب',
            'الرخصة': 'Apache 2.0',
            'الأنسب لـ': 'أسئلة على المستندات بنماذج محلية',
            'آخر التزام': '3 ديسمبر 2026',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة عند تقييم Quivr الآن',
        content: 'تنشأ معظم الأخطاء من القراءة عن Quivr وتثبيت Quivr آخر.',
        subsections: [
          {
            title: 'الخطأ 1: توقّع تطبيق دردشة "دماغ ثانٍ"',
            content: 'تطبيق الويب ذو الـ brains والدردشة الذي تصفه مقالات كثيرة ليس في الفرع الرئيسي. يقدّم Quivr V2 واجهة API وسطر أوامر وعرض ويب اختيارياً للمراقبة.',
          },
          {
            title: 'الخطأ 2: اتباع دروس quivr-core على المستودع الحالي',
            content: 'ما زال pip install quivr-core يثبّت مكتبة V1 من PyPI (الإصدار 0.0.26، ويتطلب Python 3.11 أو أحدث). لا تنطبق تلك الدروس على V2، والكود المقابل تحت الوسم v1-final.',
          },
          {
            title: 'الخطأ 3: توقّع أن تغطي التنبيهات أو البحث كل شيء',
            content: 'التنبيه الجديد لا يقيّم إلا المستندات الواردة بعد تفعيله، وتنبيهات الكلمات تطابق الكلمة كاملة دون اشتقاق، وملفات PDF الممسوحة تحتاج إلى OCR قبل رفعها.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ما زال Quivr مُصاناً؟',
            a: 'نعم. آخر التزام بتاريخ 12 ديسمبر 2026، وصدر v2.29.1 في 10 ديسمبر 2026. المُصان هو Quivr V2 وليس مكتبة quivr-core القديمة.',
          },
          {
            q: 'هل Quivr تطبيق دردشة "دماغ ثانٍ" مستضاف ذاتياً؟',
            a: 'لم يعد كذلك. Quivr V2 محرك بحث وتنبيهات يُستخدم عبر HTTP API، ويعيد مقاطع من مستنداتك بدل الدردشة معك. يتضمن عرض الويب وكيل بحث اختيارياً يبقى معطلاً ما لم تضبط نقطة نموذج.',
          },
          {
            q: 'ما رخصة Quivr؟',
            a: 'الكود الحالي برخصة MIT، وكود V1 تحت الوسم v1-final برخصة Apache 2.0.',
          },
          {
            q: 'هل يحتاج Quivr إلى LLM محلي أو Ollama؟',
            a: 'البحث لا يحتاج إلى LLM. يستخدم نموذج التضمين EmbeddingGemma 2 الذي يعمل محلياً للنص. ولا تذكر وثائق V2 تكاملاً مع Ollama.',
          },
          {
            q: 'ما أنواع الملفات التي يقبلها Quivr؟',
            a: 'النص العادي مباشرة، وعبر ملحقات: PDF بنص قابل للتحديد وNewsML-G2 وبيانات صور JPEG وPNG وWebP الوصفية. ملفات PDF الممسوحة تحتاج إلى OCR أولاً.',
          },
          {
            q: 'ما قاعدة المتجهات التي يستخدمها Quivr؟',
            a: 'Weaviate، مع PostgreSQL للسجلات وتخزين متوافق مع S3 للملفات. أما دعم PGVector وFAISS المتداول فيخص V1.',
          },
          {
            q: 'ما الفرق بين Quivr وAnythingLLM أو Khoj؟',
            a: 'AnythingLLM وKhoj تطبيقان تفتحهما للدردشة. أما Quivr فبنية تحتية: يجمع المحتوى ويفهرسه وينبّه برمجياتك عند التطابق.',
          },
          {
            q: 'هل يمكنني استخدام quivr-core بعد؟',
            a: 'نعم. الحزمة ما زالت على PyPI بالإصدار 0.0.26، وكود V1 تحت الوسم v1-final. التطوير الجديد في V2، وسياسة الأمان تغطي أحدث 2.x فقط.',
          },
          {
            q: 'هل Quivr V2 جاهز للإنتاج؟',
            a: 'المصدران الرسميان مختلفان. تقول الوثائق إن HTTP API مستقرة عبر إصدارات 2.x، بينما تقول صفحة Quivr لدى المطوّر إن V2 في مرحلة التقييم. اختبره بمحتواك وحِملك قبل الاعتماد عليه.',
          },
          {
            q: 'هل يرسل Quivr مستنداتي إلى أي جهة؟',
            a: 'في الإعداد المحلي الافتراضي يبقى نص المستند داخل تثبيتك. وقد ترسله ملحقات تضبطها إلى الخارج، مثل تنبيهات يقيّمها TypeSafe Jev أو نقطة تضمين بعيدة.',
          },
          {
            q: 'هل يناسب Quivr شركة صغيرة؟',
            a: 'فقط مع وجود كادر تقني. لا يوفر Quivr حسابات مستخدمين ويحتاج إلى من يدير خدمات Docker والنسخ الاحتياطي والترقيات. للدردشة الجاهزة مع المستندات يعد AnythingLLM بداية أبسط.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'The-Vibe-Company/quivr على GitHub',
            description: 'المستودع وملف README وسجل التغييرات ورخصة MIT.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'وثائق Quivr',
            description: 'التثبيت والبحث والتنبيهات والملحقات.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'القيود المعروفة في Quivr',
            description: 'الصيغ المدعومة وحدود الحجم والمنصات.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1 (الوسم v1-final)',
            description: 'قاعدة كود V1 المحفوظة.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'quivr-core على PyPI',
            description: 'حزمة Python للإصدار V1 وسجل إصداراتها.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'صفحة Quivr لدى The Vibe Company',
            description: 'وصف المطوّر وتاريخ المشروع وحالة الإنتاج.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[AnythingLLM وPrivateGPT وOpen WebUI في RAG](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة منصات دردشة مستندات قابلة للاستضافة الذاتية.',
          '[الدردشة محلياً مع 1,000 ملف PDF](/ar/power-local-llm/chat-with-1000-pdfs-locally) — إعداد دردشة مع المستندات بواجهة عاملة.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/quivr-self-hosted-knowledge-assistant-review-hero-ko.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Intermediate',
    audience: '들어오는 문서의 검색과 알림에 Quivr를 검토하는 개발자와 팀, 그리고 Quivr를 아직 자체 호스팅 "세컨드 브레인" 채팅 앱으로 알고 있는 독자',
    primaryTerm: 'Quivr',
    title: 'Quivr 리뷰: "세컨드 브레인"은 이제 검색 엔진입니다',
    seoTitle: 'Quivr 리뷰: V2는 자체 호스팅 검색·알림 엔진입니다',
    intro: '많은 소개 글이 아직도 Quivr를 내 파일용 채팅 화면이나 RAG 라이브러리 quivr-core로 설명합니다. 현재 저장소는 둘 다 아닙니다. Quivr V2가 그 코드를 대체했으며, 지금은 콘텐츠 흐름을 검색하고 알림을 보내는 자체 호스팅 엔진입니다.',
    metaDescription: 'Quivr V2는 MIT 라이선스의 자체 호스팅 엔진으로, 문서 검색과 알림을 담당하며 채팅 앱이 아닙니다. 설치 방법과 제한, V1 코드의 현재 위치를 정리합니다.',
    readTime: '9분 읽기',
    targetKeywords: [
      'Quivr 리뷰',
      'Quivr란',
      'Quivr 유지보수',
      'Quivr GitHub',
      'Quivr 셀프 호스팅',
      'Quivr 대안',
    ],
    leadAnswerBlock: 'Quivr는 들어오는 문서와 이미지를 검색할 수 있게 하고, 새 콘텐츠가 규칙에 맞으면 애플리케이션에 알리는 오픈 소스(MIT) 엔진입니다. 더 이상 "세컨드 브레인" 채팅 앱도, Python 라이브러리 quivr-core도 아니며 개발이 활발합니다. 마지막 커밋은 2026년 12월 12일입니다.',
    quickAnswerTop: {
      ko: {
        question: '지금 Quivr는 무엇입니까?',
        answer: 'Quivr V2는 MIT 라이선스의 자체 호스팅 엔진입니다. HTTP API로 문서를 보내거나 소스를 연결하고, 키워드나 의미로 검색하며, 새 콘텐츠가 규칙에 맞으면 알림을 받습니다. 마지막 커밋은 2026년 12월 12일입니다. 이전 라이브러리 quivr-core(V1)는 v1-final 태그에 보존되어 있습니다.',
        bullets: [
          'Docker Compose로 시작하는 HTTP API 기반 자체 호스팅 엔진입니다',
          '키워드, 의미, 하이브리드 검색을 지원합니다(기본값은 하이브리드)',
          '새 콘텐츠 알림을 서명된 webhook으로 애플리케이션에 보냅니다',
          'MIT 라이선스, 최신 릴리스 v2.29.1(2026년 12월 10일)',
          '마지막 커밋: 2026년 12월 12일',
          'V1(quivr-core, Apache 2.0)은 v1-final 태그에 보존되어 있습니다',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: 'tldr',
      },
      {
        label: 'Quivr는 아직 유지보수됩니까?',
        anchor: 'is-quivr-still-maintained',
      },
      {
        label: 'Quivr란 무엇입니까?',
        anchor: 'what-is-quivr',
      },
      {
        label: 'Quivr는 무엇을 지원합니까?',
        anchor: 'what-does-quivr-support',
      },
      {
        label: 'Quivr를 설치하고 자체 호스팅하는 방법',
        anchor: 'how-to-self-host-quivr',
      },
      {
        label: 'Quivr는 누구에게 맞습니까?',
        anchor: 'who-should-use-quivr',
      },
      {
        label: 'Quivr와 대안 비교',
        anchor: 'quivr-vs-alternatives',
      },
      {
        label: '흔한 실수',
        anchor: 'common-mistakes',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용 — 2026년의 Quivr',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Quivr는 들어오는 문서와 이미지를 검색하고 알림을 보내는 MIT 라이선스 자체 호스팅 엔진이며, 마지막 커밋은 2026년 12월 12일입니다.',
          },
          {
            type: 'plain-terms',
            text: '예전 글은 Quivr를 브라우저의 "세컨드 브레인"이나 Python RAG 라이브러리로 설명합니다. 지금은 직접 운영하는 서버이며, 여기에 애플리케이션, 피드, AI 에이전트를 연결합니다.',
          },
        ],
        items: [
          'MIT 라이선스 — 저장소는 [github.com/The-Vibe-Company/quivr](https://github.com/The-Vibe-Company/quivr)이며, 이전 QuivrHQ 링크는 이곳으로 연결됩니다',
          '개발이 활발합니다. 마지막 커밋 2026년 12월 12일, 최신 릴리스 v2.29.1은 2026년 12월 10일입니다',
          'V2는 새 코드베이스이며 2.0.0은 2026년 10월 29일에 나왔습니다',
          '일치하는 구절을 돌려주고 알림을 보낼 뿐, 답변을 작성하는 채팅 도우미가 아닙니다',
          '운영에는 Docker와 여러 서비스가 필요하며 pip install 한 번으로 끝나지 않습니다',
          '바로 쓰는 문서 채팅 앱을 원하면 AnythingLLM을 검토하십시오',
        ],
        callouts: [
          {
            type: 'warning',
            text: '브라우저에서 파일을 올리고 대화하려는 용도라면 Quivr V2는 그렇게 설계되지 않았습니다. PromptQuorum은 Quivr V2를 실행해 보지 않았으며, 이 리뷰는 저장소와 문서를 바탕으로 합니다.',
          },
        ],
      },
      maintenance: {
        id: 'is-quivr-still-maintained',
        title: 'Quivr는 아직 유지보수됩니까?',
        content: [
          '그렇습니다. GitHub 저장소는 보관 처리되지 않았고, 마지막 커밋은 2026년 12월 12일이며, v2.29.1 릴리스는 2026년 12월 10일에 공개되었습니다.',
          '달라진 것은 제품입니다. 마지막 커밋이 2025년 6월 19일인 V1 코드는 main 브랜치에서 Quivr V2로 대체되었습니다. 개발사 The Vibe Company는 V1을 [v1-final 태그](https://github.com/The-Vibe-Company/quivr/tree/v1-final)에 보존하고, Quivr를 자사의 오픈 소스 엔진이라고 설명합니다.',
        ],
        itemHeadings: true,
        columns: [
          '지표',
          '확인 내용',
        ],
        rows: [
          {
            '지표': 'main 브랜치 마지막 커밋',
            '확인 내용': '2026년 12월 12일',
          },
          {
            '지표': '최신 릴리스',
            '확인 내용': 'v2.29.1, 2026년 12월 10일',
          },
          {
            '지표': '첫 V2 안정 버전',
            '확인 내용': '2.0.0, 2026년 10월 29일',
          },
          {
            '지표': '라이선스',
            '확인 내용': '2026년 9월 28일부터 MIT, V1 코드는 Apache 2.0',
          },
          {
            '지표': 'V1 코드',
            '확인 내용': 'v1-final 태그에 보존, 마지막 커밋 2025년 6월 19일',
          },
          {
            '지표': '이전 PyPI 패키지',
            '확인 내용': 'quivr-core 0.0.26, 2024년 12월 10일 게시(V1)',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '보안 수정은 최신 2.x 릴리스만 대상으로 하며, 보안 정책은 응답 시간을 약속하지 않습니다. 정기적인 업그레이드를 계획하십시오.',
          },
        ],
      },
      overview: {
        id: 'what-is-quivr',
        title: 'Quivr란 무엇입니까?',
        content: 'Quivr는 문서와 이미지의 흐름을 검색과 알림으로 바꾸는 오픈 소스 엔진입니다. 애플리케이션이 HTTP API로 콘텐츠를 보내거나 소스 플러그인이 수집하면, Quivr가 색인하여 검색하거나 알림을 받을 수 있게 합니다.',
        items: [
          '소스: API를 통한 자체 애플리케이션, RSS와 Atom 피드, Microsoft 365 메일, X 목록, 객체 저장소',
          '검색: 키워드, 의미 또는 둘 다를 지원하며 일치 구절을 문서·버전과 함께 반환합니다',
          '알림: 키워드 규칙은 로컬에서 실행되고, 일상어로 쓴 규칙은 분류 서비스나 로컬 벡터를 사용합니다',
          '에이전트: MCP 서버를 통해 AI 에이전트가 컬렉션을 검색하고 구절을 인용합니다',
          '이력: 정정된 문서는 이전 본문을 덮어쓰지 않고 새 버전이 됩니다',
          '구성: Go로 만든 API와 worker, PostgreSQL, S3 호환 저장소, Temporal, Weaviate',
        ],
        note: 'The Vibe Company에 따르면 Quivr는 2023년에 시작되었고 창업자들은 Quivr로 Y Combinator(W24)에 참여했습니다. quivr.com은 현재 이 회사의 Quivr 페이지로 연결됩니다.',
      },
      dataSupport: {
        id: 'what-does-quivr-support',
        title: 'Quivr는 어떤 문서, 모델, 벡터 저장소를 지원합니까?',
        content: 'Quivr는 일반 텍스트를 직접 읽고, PDF, NewsML-G2, 이미지 메타데이터는 플러그인으로 처리합니다. 텍스트는 EmbeddingGemma 2로 임베딩해 Weaviate에 색인합니다.',
        items: [
          '텍스트 파일은 직접 읽습니다. PDF는 선택 가능한 글자만 추출하며 스캔본 OCR은 없습니다',
          '이미지: JPEG, PNG, WebP 메타데이터를 읽습니다. 의미 기반 이미지 검색에는 GPU 임베딩 엔드포인트가 필요합니다',
          '오디오: 전사 플러그인이 있지만 기본 비활성화이며 OpenAI 호환 엔드포인트가 필요합니다. 동영상 검색은 없습니다',
          '임베딩: EmbeddingGemma 2이며 표준 설치에서 텍스트는 CPU에서 처리합니다',
          '벡터 색인: Weaviate. 파일은 S3 호환 저장소, 레코드는 PostgreSQL에 저장합니다',
          '재순위화: HTTP와 Jev 재순위 플러그인은 실험 단계이며 기본 비활성화입니다',
        ],
        note: '문서에 명시된 한도는 요청당 문서 1 MiB, 배치당 100개 또는 10 MiB, 업로드 파일당 1 GiB, 버전당 색인 텍스트 256 KiB, 검색당 결과 50개입니다.',
      },
      setupGuide: {
        id: 'how-to-self-host-quivr',
        title: 'Quivr는 어떻게 설치하고 자체 호스팅합니까?',
        content: '내 컴퓨터에서 처음 시험할 때는 저장소를 받아 Make와 Docker로 실행합니다. 서버용으로는 릴리스마다 Docker Compose 번들이 제공됩니다.',
        numberedItems: [
          'Linux x86-64 또는 Apple Silicon Mac에 Git, Make, Compose v2가 포함된 Docker, go.mod에 명시된 Go, Python 3.12, curl, jq를 준비합니다. Mac에서는 Docker Desktop의 x86-64 에뮬레이션을 켭니다.',
          'git clone https://github.com/The-Vibe-Company/quivr.git 을 실행한 뒤 cd quivr, make dev를 실행합니다. 첫 시작 때 약 1 GB를 내려받으며 CPU에서 동작합니다.',
          'eval "$(make -s env)" 로 로컬 API 주소와 키를 셸에 불러옵니다.',
          'POST /v0/corpora로 컬렉션을 만들고 POST /v0/records로 문서를 보낸 뒤, 검색 가능해질 때까지 접수 결과를 확인합니다.',
          'POST /v0/search를 lexical, semantic, hybrid 모드로 호출합니다. make down은 서비스를 중지하고 데이터는 유지합니다.',
          '서버에는 GitHub 릴리스의 Compose 번들을 사용합니다. Linux amd64, Compose 2.24 이상, RAM 16 GiB와 CPU 4코어 이상이 필요합니다. python3 setup.py init, python3 setup.py prepare, docker compose up -d 순으로 실행합니다.',
        ],
        faqs: [
          {
            q: 'Quivr를 실행하려면 서버나 Docker가 필요합니까?',
            a: 'Docker가 필요합니다. Quivr V2는 API, worker, 여러 저장·색인 서비스로 구성되며 Docker Compose로 함께 시작합니다. 시험용으로는 노트북이면 충분합니다. 문서는 단일 머신 번들을 고가용성이 없는 평가용 구성으로 설명합니다.',
          },
          {
            q: 'Quivr는 오프라인에서 동작합니까?',
            a: '문서에 오프라인 구성 방법이 있습니다. 먼저 모델을 준비하고 이미지를 받은 뒤 QUIVR_OFFLINE=1을 설정합니다. 외부 분류기를 쓰는 의미 알림은 해당 서비스가 필요하므로 오프라인에서는 동작하지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-quivr',
        title: 'Quivr는 누구에게 맞습니까?',
        content: 'Quivr V2는 콘텐츠가 계속 들어오고, 자체 소프트웨어에서 검색하고 알림을 받으려는 팀에 맞습니다. 최종 사용자용 앱은 아닙니다.',
        subsections: [
          {
            title: 'Quivr가 맞는 경우',
            list: [
              '뉴스, 메일, 게시물, 파일을 계속 수집해 검색 가능한 색인이 필요한 경우',
              '키워드나 의미 알림을 webhook으로 자체 시스템에 보내려는 경우',
              'AI 에이전트가 MCP로 문서를 검색하고 구절을 인용하게 하려는 경우',
              '여러 서비스로 된 Docker 배포를 운영할 수 있는 경우',
            ],
          },
          {
            title: 'Quivr를 피할 경우',
            list: [
              '브라우저에서 바로 쓰는 문서 채팅을 원하는 경우',
              '스캔 PDF의 OCR이나 동영상 내용 검색이 필요한 경우',
              '사용자 계정, 할당량, 과금이 필요한 경우(애플리케이션이 제공해야 합니다)',
              'quivr-core 연동을 그대로 유지하려는 경우(그것은 V1이며 현재 코드가 아닙니다)',
            ],
          },
        ],
      },
      comparisonTable: {
        id: 'quivr-vs-alternatives',
        title: 'Quivr와 대안 비교',
        content: '아래 도구는 비슷한 문제를 다른 형태로 해결합니다. AnythingLLM, Khoj, PrivateGPT는 문서와 대화하는 용도입니다. Khoj의 마지막 커밋은 3개월이 넘었습니다.',
        columns: [
          '도구',
          '형태',
          '라이선스',
          '적합한 용도',
          '마지막 커밋',
        ],
        rows: [
          {
            '도구': '[Quivr](https://github.com/The-Vibe-Company/quivr)',
            '형태': '검색·알림 엔진(API)',
            '라이선스': 'MIT',
            '적합한 용도': '들어오는 콘텐츠의 검색과 알림',
            '마지막 커밋': '2026년 12월 12일',
          },
          {
            '도구': '[AnythingLLM](https://anythingllm.com)',
            '형태': '채팅 앱(데스크톱, Docker)',
            '라이선스': 'MIT',
            '적합한 용도': '바로 쓰는 문서 채팅',
            '마지막 커밋': '2026년 12월 11일',
          },
          {
            '도구': '[Khoj](https://khoj.dev)',
            '형태': '에이전트를 갖춘 채팅 앱',
            '라이선스': 'AGPL-3.0',
            '적합한 용도': '자동화가 되는 개인 "세컨드 브레인"',
            '마지막 커밋': '2026년 8월 2일',
          },
          {
            '도구': '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
            '형태': 'API와 웹 UI',
            '라이선스': 'Apache 2.0',
            '적합한 용도': '로컬 모델을 이용한 문서 질의응답',
            '마지막 커밋': '2026년 12월 3일',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '지금 Quivr를 평가할 때의 흔한 실수',
        content: '대부분의 실수는 한 Quivr를 읽고 다른 Quivr를 설치하는 데서 생깁니다.',
        subsections: [
          {
            title: '실수 1: "세컨드 브레인" 채팅 앱을 기대하기',
            content: '많은 글에 나오는 brain과 채팅이 있는 웹 앱은 main 브랜치에 없습니다. Quivr V2는 API, 명령줄, 선택형 모니터링 웹 데모를 제공합니다.',
          },
          {
            title: '실수 2: quivr-core 튜토리얼을 현재 저장소에 적용하기',
            content: 'pip install quivr-core는 여전히 PyPI의 V1 라이브러리(0.0.26, Python 3.11 이상)를 설치합니다. 해당 튜토리얼은 V2에 적용되지 않으며, 맞는 소스는 v1-final 태그에 있습니다.',
          },
          {
            title: '실수 3: 알림이나 검색이 모든 것을 다룬다고 생각하기',
            content: '새 알림은 켠 뒤에 도착한 문서만 판단하고, 키워드 알림은 어간 처리 없이 단어 전체를 비교하며, 스캔 PDF는 올리기 전에 OCR이 필요합니다.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Quivr는 아직 유지보수됩니까?',
            a: '그렇습니다. 마지막 커밋은 2026년 12월 12일이며 v2.29.1은 2026년 12월 10일에 나왔습니다. 유지보수되는 것은 Quivr V2이고 이전 quivr-core 라이브러리가 아닙니다.',
          },
          {
            q: 'Quivr는 자체 호스팅 "세컨드 브레인" 채팅 앱입니까?',
            a: '이제는 아닙니다. Quivr V2는 HTTP API로 사용하는 검색·알림 엔진이며, 대화하는 대신 문서의 구절을 돌려줍니다. 웹 데모에는 선택형 리서치 에이전트가 있으며 모델 엔드포인트를 설정하지 않으면 꺼져 있습니다.',
          },
          {
            q: 'Quivr의 라이선스는 무엇입니까?',
            a: '현재 코드는 MIT입니다. v1-final 태그의 V1 코드는 Apache 2.0입니다.',
          },
          {
            q: 'Quivr에는 로컬 LLM이나 Ollama가 필요합니까?',
            a: '검색에는 LLM이 필요 없습니다. 텍스트는 로컬에서 동작하는 임베딩 모델 EmbeddingGemma 2를 사용합니다. V2 문서에는 Ollama 연동 설명이 없습니다.',
          },
          {
            q: 'Quivr는 어떤 파일 형식을 받습니까?',
            a: '일반 텍스트는 직접, 선택 가능한 글자가 있는 PDF, NewsML-G2, JPEG·PNG·WebP 이미지 메타데이터는 플러그인으로 처리합니다. 스캔 PDF는 먼저 OCR이 필요합니다.',
          },
          {
            q: 'Quivr는 어떤 벡터 데이터베이스를 사용합니까?',
            a: 'Weaviate를 사용하며 레코드는 PostgreSQL, 파일은 S3 호환 저장소에 둡니다. 자주 언급되는 PGVector와 FAISS 지원은 V1에 해당합니다.',
          },
          {
            q: 'Quivr는 AnythingLLM이나 Khoj와 어떻게 다릅니까?',
            a: 'AnythingLLM과 Khoj는 열어서 대화하는 앱입니다. Quivr는 콘텐츠를 수집하고 색인한 뒤 일치하면 소프트웨어에 알리는 인프라입니다.',
          },
          {
            q: 'quivr-core를 아직 쓸 수 있습니까?',
            a: '그렇습니다. 0.0.26 버전이 PyPI에 남아 있고 V1 소스는 v1-final 태그에 있습니다. 새 개발은 V2에서 이뤄지며 보안 정책은 최신 2.x만 다룹니다.',
          },
          {
            q: 'Quivr V2는 운영 환경에 쓸 수 있습니까?',
            a: '공식 출처 두 곳의 설명이 다릅니다. 문서는 HTTP API가 2.x 릴리스 전반에서 안정적이라고 하고, 개발사의 Quivr 페이지는 V2가 평가 단계라고 합니다. 의존하기 전에 자체 콘텐츠와 부하로 시험하십시오.',
          },
          {
            q: 'Quivr는 내 문서를 외부로 보냅니까?',
            a: '기본 로컬 설치에서는 문서 본문이 설치 환경에 남습니다. 설정한 플러그인이 외부로 보낼 수 있으며, TypeSafe Jev가 판단하는 알림이나 원격 임베딩 엔드포인트가 그 예입니다.',
          },
          {
            q: 'Quivr는 작은 회사에 적합합니까?',
            a: '기술 인력이 있을 때만 그렇습니다. 사용자 계정 기능이 없고 Docker 서비스, 백업, 업그레이드를 관리할 사람이 필요합니다. 바로 쓰는 문서 채팅이라면 AnythingLLM이 시작하기 쉽습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://github.com/The-Vibe-Company/quivr',
            title: 'GitHub의 The-Vibe-Company/quivr',
            description: '저장소, README, 변경 기록, MIT 라이선스.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co',
            title: 'Quivr 문서',
            description: '설치, 검색, 알림, 플러그인.',
          },
          {
            url: 'https://docs.quivr.thevibecompany.co/reference/known-limits',
            title: 'Quivr의 알려진 제한',
            description: '지원 형식, 크기 한도, 플랫폼.',
          },
          {
            url: 'https://github.com/The-Vibe-Company/quivr/tree/v1-final',
            title: 'Quivr V1(v1-final 태그)',
            description: '보존된 V1 코드베이스.',
          },
          {
            url: 'https://pypi.org/project/quivr-core/',
            title: 'PyPI의 quivr-core',
            description: 'V1 Python 패키지와 릴리스 이력.',
          },
          {
            url: 'https://www.thevibecompany.co/en/portfolio/quivr',
            title: 'The Vibe Company의 Quivr 페이지',
            description: '개발사의 설명, 연혁, 운영 단계 안내.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[AnythingLLM·PrivateGPT·Open WebUI RAG 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 배포 가능한 자체 호스팅 문서 채팅 플랫폼을 비교합니다.',
          '[PDF 1,000개와 로컬에서 대화하기](/ko/power-local-llm/chat-with-1000-pdfs-locally) — 화면이 있는 문서 채팅 구성입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다.',
        ],
      },
    },
  },
}
