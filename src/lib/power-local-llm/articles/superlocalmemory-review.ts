// SuperLocalMemory Review
// Slug: superlocalmemory-review
// Companion to: mem0-review, basic-memory-review, agentmemory-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/qualixar/superlocalmemory (README, PRIVACY.md, COMMERCIAL-LICENSE.md, release v4.2.46, open issues), superlocalmemory.com (home, modes, install), qualixar.com (privacy, terms).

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
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://www.superlocalmemory.com',
    nugget: {
      angle: 'default behaviour',
      fact: 'By default SuperLocalMemory leaves one memory out at random in about 1 in 10 session starts to measure whether memory helps.',
      sourceUrl: 'https://github.com/qualixar/superlocalmemory',
      readDate: '2026-12-25',
    },
    title: 'SuperLocalMemory Review: A Random Memory Test Is On by Default',
    seoTitle: 'SuperLocalMemory Review: A Random Test Is On by Default',
    intro: 'SuperLocalMemory is an open-source memory layer for AI agents that runs on your own computer, made by Varun Pratap Bhardwaj under the name Qualixar. This review covers version 4.2.46, released on 22 December 2026, and rests on the [project README](https://github.com/qualixar/superlocalmemory), its privacy policy and the official site, read on 25 December 2026. PromptQuorum has not installed or tested it.',
    metaDescription: 'SuperLocalMemory review: local memory for AI agents over MCP. It drops a memory at random by default to measure itself. Modes, limits, privacy.',
    twitterDescription: 'SuperLocalMemory review: a local memory layer for AI agents, with a self-measurement that is on by default and how to switch it off.',
    audience: 'Developers and agent users who want a memory that stays on their own computer and want to know what it does by default before connecting it.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SuperLocalMemory review',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'local ai agent memory',
      'superlocalmemory measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory gives coding agents and chat assistants one shared long-term memory, stored on your own machine.** **By default it also measures whether memory helps: in about 1 in 10 session starts it leaves one memory out at random.**',
    quickAnswerTop: {
      en: {
        question: 'Does SuperLocalMemory send your memories anywhere?',
        answer: 'The project says no by default: its privacy policy states that the software sends no usage data or crash reports to Qualixar, and that memory text only leaves your computer through features you switch on.',
        bullets: [
          'Core recall needs no language model and no API key.',
          'Runs on Apple Silicon Macs, 64-bit Windows and 64-bit Linux.',
          'Free under AGPL-3.0, with a commercial licence on request.',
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
        label: 'What Is SuperLocalMemory?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Confirmed by the Sources',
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
        anchor: 'not-verified',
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
            text: 'SuperLocalMemory is an MCP memory server that saves what your agents learn in a local database and hands it back before later prompts.',
          },
          {
            type: 'plain-terms',
            text: 'Your assistant forgets everything between sessions; this program keeps notes for it on your computer and reminds it when the notes are relevant.',
          },
        ],
        items: [
          'Three modes: no language model, a local model, or a cloud provider of your choice.',
          'The default test can be switched off with `slm measurement off`.',
          'Latest version checked: 4.2.46 of 22 December 2026, so no stale-project warning applies.',
          'Intel Macs and 32-bit Windows have no prebuilt install.',
          'Maker: Varun Pratap Bhardwaj (Qualixar), who states he is a sole proprietor in India.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not run SuperLocalMemory. Behaviour, speed and benchmark figures below are the maker\'s statements.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**It changes what your agent sees.** According to the README, about 1 in 20 recalls also swap two neighbouring results. Pinned and standing rules are never withheld. `slm measurement off --receipts` stops the local receipts as well.',
          '**Requirements.** Node 18 or later for the npm route, or Python 3.12 to 3.14 for pip. Models are downloaded from Hugging Face on first use.',
          '**Optional extras cost memory.** Searching pictures and PDFs needs 16 GB of RAM and about 1.5 GB of downloads. On Apple Silicon, an on-device answer check of about 1.1 GB is installed by default; `slm setup --no-laya` skips it.',
          '**Setup edits other tools.** `slm connect` and the plugins add MCP entries and hooks to your agent; the hooks record session and tool activity locally.',
          '**Releases move fast.** Versions 4.2.43 to 4.2.46 appeared between 18 and 22 December 2026, so re-read the changelog before upgrading.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'What Is SuperLocalMemory?',
        content: [
          '**SuperLocalMemory (command `slm`) is long-term memory that several agents can share, reached over MCP or a command line.** The README names Claude Code, Codex, Cursor, VS Code Copilot, Antigravity and Hermes, plus adapters for frameworks such as LangChain and LlamaIndex.',
          'Mode A, the default, uses rules and a small local embedding model (nomic-embed-text). Mode B adds a local language model through Ollama, where Gemma 3 4B is the default, or any local OpenAI-compatible server. Mode C sends queries and memory text to a provider you pick.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install it from a terminal; there is no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'npm',
            'How to get it': '`npm install -g superlocalmemory`, then `slm setup` and `slm connect claude-code`',
          },
          {
            Option: 'pip / uv',
            'How to get it': '`pipx install superlocalmemory` or `uv tool install superlocalmemory`',
          },
          {
            Option: 'Website',
            'How to get it': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub repository](https://github.com/qualixar/superlocalmemory)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'The README also offers a shell script for macOS and Linux that brings its own Python. Read a script before you run it.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**All items come from the README; none was tested here.**',
        ],
        items: [
          '**Three answer tiers.** A recall returns a supported answer, the closest memories with a label, or a plain statement that the memory holds nothing.',
          '**Lessons.** A correction you give one agent is shown again before an agent repeats that action.',
          '**Imports with undo.** ChatGPT and Claude exports, Mem0, Letta files and Markdown such as AGENTS.md can be previewed, imported and rolled back.',
          '**Governance.** Roles, workspaces, erasure and a hash-chained audit trail; the project says these support compliance work and are not a certification.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The [privacy policy](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md), effective 15 October 2026, says memories stay in a database under `~/.superlocalmemory`.** Qualixar says it runs no service that receives them.',
          'Data leaves only with optional features: the online answer check Jev, Mode C or a remote model, encrypted backup to GitHub or Google Drive, the agent mesh, and Web access for chat apps such as ChatGPT. Each then falls under that provider\'s terms.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s declarations. The source is public, but PromptQuorum has not audited it or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who switch between several agents** and want one memory on their own machine.',
          '**Privacy-minded users** who are happy in a terminal and will check the settings first.',
          '**Teams under AGPL-friendly policies**; closed products that embed it need the commercial licence.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy.** The project reports 74.8% on the LoCoMo benchmark in Mode A when GPT-4.1-mini writes the answers, and 60.4% with no language model. PromptQuorum did not reproduce either.',
          '**Speed and memory use** on your hardware.',
          '**Open user reports** on 25 December 2026 include [unretryable dead-letter entries](https://github.com/qualixar/superlocalmemory/issues/325) and [Windows timeouts on 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319); whether later releases fix them was not checked.',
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
            App: '[Mem0](/power-local-llm/mem0-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free code (Apache-2.0) / paid hosted',
            'Key difference': 'Better if you build your own agent; its defaults call OpenAI',
          },
          {
            App: '[Basic Memory](/power-local-llm/basic-memory-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Free local (AGPL-3.0) / paid cloud',
            'Key difference': 'Better if you want memory as Markdown files you can read',
          },
          {
            App: '[agentmemory](/power-local-llm/agentmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free (Apache-2.0)',
            'Key difference': 'A simpler local memory server aimed at coding agents',
          },
        ],
        note: 'Check each project page before choosing; none was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How do I stop the random withholding?',
            a: 'Run `slm measurement off` or use the dashboard setting "Help SLM measure what works"; `slm measurement status` shows the current state.',
          },
          {
            q: 'Can I use it without Ollama or an API key?',
            a: 'Yes. Mode A runs no language model; only embedding models run locally.',
          },
          {
            q: 'Does it work with ChatGPT in the browser?',
            a: 'Through the optional Web access feature, read-only or read and save. Tool calls then travel from the web app to your computer.',
          },
          {
            q: 'Can I delete everything?',
            a: 'The policy names `slm gdpr export`, `slm gdpr erase`, `slm forget` or removing the data folder.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SuperLocalMemory is a detailed and openly documented local memory system with an unusually clear list of what leaves your computer. The point to decide before installing is the self-measurement, which is on by default and alters some of what your agent receives. It suits terminal users who want one memory across agents; if you want something small or a graphical installer, look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — features, install, measurement, platforms; read 25 December 2026',
          '[Privacy policy, effective 15 October 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[Modes page](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — release of 22 December 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — operator and country',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Mem0 Review](/power-local-llm/mem0-review) — a memory library for your own agent.',
          '[Basic Memory Review](/power-local-llm/basic-memory-review) — memory kept as Markdown files.',
          '[agentmemory Review](/power-local-llm/agentmemory-review) — a local memory server for coding agents.',
          '[Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SuperLocalMemory Review: A Random Memory Test Is On by Default',
      description: 'SuperLocalMemory review: local memory for AI agents over MCP. It drops a memory at random by default to measure itself. Modes, limits, privacy.',
      url: 'https://www.promptquorum.com/power-local-llm/superlocalmemory-review',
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
        audienceType: 'Developers adding local memory to AI agents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SuperLocalMemory',
        },
        {
          '@type': 'Thing',
          name: 'AI agent memory',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Qualixar',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/superlocalmemory-review',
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
          name: 'SuperLocalMemory Review',
          item: 'https://www.promptquorum.com/power-local-llm/superlocalmemory-review',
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
    title: 'SuperLocalMemory-Rezension: Ein Zufallstest läuft ab Werk mit',
    seoTitle: 'SuperLocalMemory-Rezension: Zufallstest ab Werk aktiv',
    intro: 'SuperLocalMemory ist eine quelloffene Gedächtnisschicht für KI-Agenten, die auf dem eigenen Rechner läuft; entwickelt wird sie von Varun Pratap Bhardwaj unter dem Namen Qualixar. Diese Rezension betrifft Version 4.2.46 vom 22. Dezember 2026 und stützt sich auf die [README des Projekts](https://github.com/qualixar/superlocalmemory), die Datenschutzerklärung und die offizielle Website, gelesen am 25. Dezember 2026. PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'SuperLocalMemory-Rezension: lokales Gedächtnis für KI-Agenten per MCP. Ab Werk lässt es zur Selbstmessung zufällig Einträge weg. Modi, Grenzen, Daten.',
    twitterDescription: 'SuperLocalMemory-Rezension: lokales Gedächtnis für KI-Agenten mit einer ab Werk aktiven Selbstmessung und wie man sie abschaltet.',
    audience: 'Entwickler und Agenten-Nutzer, die ein Gedächtnis auf dem eigenen Rechner wollen und vorher wissen möchten, was es ab Werk tut.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SuperLocalMemory Rezension',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'lokales gedächtnis für ki agenten',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory gibt Coding-Agenten und Chat-Assistenten ein gemeinsames Langzeitgedächtnis auf Ihrem eigenen Rechner.** **Ab Werk misst es außerdem, ob das Gedächtnis hilft: In etwa 1 von 10 Sitzungsstarts wird zufällig eine Erinnerung weggelassen.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt SuperLocalMemory Ihre Erinnerungen irgendwohin?',
        answer: 'Laut Projekt ab Werk nicht: Die Datenschutzerklärung sagt, dass die Software keine Nutzungsdaten oder Absturzberichte an Qualixar meldet und Erinnerungstext den Rechner nur über Funktionen verlässt, die Sie einschalten.',
        bullets: [
          'Das Abrufen braucht im Kern weder Sprachmodell noch API-Schlüssel.',
          'Läuft auf Apple-Silicon-Macs sowie 64-Bit-Windows und 64-Bit-Linux.',
          'Kostenlos unter AGPL-3.0, kommerzielle Lizenz auf Anfrage.',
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
        label: 'Was ist SuperLocalMemory?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'not-verified',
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
            text: 'SuperLocalMemory ist ein MCP-Gedächtnisserver, der das Gelernte Ihrer Agenten in einer lokalen Datenbank speichert und vor späteren Prompts zurückgibt.',
          },
          {
            type: 'plain-terms',
            text: 'Ihr Assistent vergisst zwischen den Sitzungen alles; dieses Programm führt auf Ihrem Rechner Notizen für ihn und erinnert ihn, wenn sie passen.',
          },
        ],
        items: [
          'Drei Modi: ohne Sprachmodell, mit lokalem Modell oder mit einem Cloud-Anbieter Ihrer Wahl.',
          'Der voreingestellte Test lässt sich mit `slm measurement off` abschalten.',
          'Geprüfter Stand: 4.2.46 vom 22. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.',
          'Für Intel-Macs und 32-Bit-Windows gibt es keine fertige Installation.',
          'Hersteller: Varun Pratap Bhardwaj (Qualixar), nach eigenen Angaben Einzelunternehmer in Indien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat SuperLocalMemory nicht ausgeführt. Verhalten, Tempo und Benchmarkwerte sind Angaben des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Es verändert, was Ihr Agent sieht.** Laut README werden außerdem bei etwa 1 von 20 Abrufen zwei benachbarte Treffer vertauscht. Angeheftete und dauerhafte Regeln werden nie weggelassen. `slm measurement off --receipts` stoppt auch die lokalen Protokolle.',
          '**Voraussetzungen.** Node 18 oder neuer für den npm-Weg, Python 3.12 bis 3.14 für pip. Modelle werden beim ersten Gebrauch von Hugging Face geladen.',
          '**Zusatzfunktionen kosten Speicher.** Die Suche in Bildern und PDFs braucht 16 GB RAM und etwa 1,5 GB Download. Auf Apple Silicon wird ab Werk eine lokale Antwortprüfung von etwa 1,1 GB installiert; `slm setup --no-laya` überspringt sie.',
          '**Die Einrichtung ändert andere Werkzeuge.** `slm connect` und die Plugins tragen MCP-Einträge und Hooks in Ihren Agenten ein; die Hooks zeichnen Sitzungs- und Werkzeugaktivität lokal auf.',
          '**Die Versionen folgen dicht.** 4.2.43 bis 4.2.46 erschienen zwischen dem 18. und 22. Dezember 2026; lesen Sie vor einem Update das Änderungsprotokoll.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'Was ist SuperLocalMemory?',
        content: [
          '**SuperLocalMemory (Befehl `slm`) ist ein Langzeitgedächtnis, das sich mehrere Agenten teilen, erreichbar über MCP oder die Kommandozeile.** Die README nennt Claude Code, Codex, Cursor, VS Code Copilot, Antigravity und Hermes sowie Adapter für Frameworks wie LangChain und LlamaIndex.',
          'Modus A, die Voreinstellung, arbeitet mit Regeln und einem kleinen lokalen Embedding-Modell (nomic-embed-text). Modus B ergänzt ein lokales Sprachmodell über Ollama, voreingestellt Gemma 3 4B, oder einen beliebigen lokalen OpenAI-kompatiblen Server. Modus C sendet Anfragen und Erinnerungstext an einen Anbieter Ihrer Wahl.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Installation erfolgt im Terminal; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'npm',
            Bezug: '`npm install -g superlocalmemory`, danach `slm setup` und `slm connect claude-code`',
          },
          {
            Option: 'pip / uv',
            Bezug: '`pipx install superlocalmemory` oder `uv tool install superlocalmemory`',
          },
          {
            Option: 'Website',
            Bezug: '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub-Repository](https://github.com/qualixar/superlocalmemory)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'Die README bietet zudem ein Shell-Skript für macOS und Linux, das ein eigenes Python mitbringt. Lesen Sie ein Skript, bevor Sie es ausführen.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle Punkte stammen aus der README; keiner wurde hier getestet.**',
        ],
        items: [
          '**Drei Antwortstufen.** Ein Abruf liefert eine gestützte Antwort, die nächstliegenden Erinnerungen mit Kennzeichnung oder die klare Aussage, dass nichts vorliegt.',
          '**Lektionen.** Eine Korrektur an einem Agenten wird erneut eingeblendet, bevor ein Agent die Handlung wiederholt.',
          '**Import mit Rückgängig.** Exporte aus ChatGPT und Claude, Mem0, Letta-Dateien und Markdown wie AGENTS.md lassen sich prüfen, importieren und zurücksetzen.',
          '**Verwaltung.** Rollen, Arbeitsbereiche, Löschung und eine verkettete Prüfspur; laut Projekt unterstützt das die Compliance-Arbeit, ist aber keine Zertifizierung.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die [Datenschutzerklärung](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md), gültig ab 15. Oktober 2026, sagt, dass Erinnerungen in einer Datenbank unter `~/.superlocalmemory` bleiben.** Qualixar betreibt demnach keinen Dienst, der sie empfängt.',
          'Daten verlassen den Rechner nur durch Zusatzfunktionen: die Online-Antwortprüfung Jev, Modus C oder ein entferntes Modell, verschlüsselte Sicherung zu GitHub oder Google Drive, das Agenten-Mesh und den Webzugriff für Chat-Apps wie ChatGPT. Dann gelten die Bedingungen des jeweiligen Anbieters.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. Der Quellcode ist öffentlich, PromptQuorum hat ihn jedoch nicht geprüft und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Entwickler, die zwischen mehreren Agenten wechseln** und ein Gedächtnis auf dem eigenen Rechner wollen.',
          '**Datenschutzbewusste Nutzer**, die mit dem Terminal zurechtkommen und zuerst die Einstellungen prüfen.',
          '**Teams, bei denen AGPL erlaubt ist**; geschlossene Produkte, die es einbetten, brauchen die kommerzielle Lizenz.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Trefferqualität.** Das Projekt nennt 74,8 % im LoCoMo-Benchmark in Modus A, wenn GPT-4.1-mini die Antworten schreibt, und 60,4 % ohne Sprachmodell. PromptQuorum hat keinen der Werte nachgestellt.',
          '**Tempo und Speicherbedarf** auf Ihrer Hardware.',
          '**Offene Nutzerberichte** am 25. Dezember 2026 betreffen unter anderem [nicht wiederholbare Fehlereinträge](https://github.com/qualixar/superlocalmemory/issues/325) und [Zeitüberschreitungen unter Windows mit 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319); ob spätere Versionen sie beheben, wurde nicht geprüft.',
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
            App: '[Mem0](/de/power-local-llm/mem0-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Code frei (Apache-2.0) / Hosting kostet',
            'Wichtigster Unterschied': 'Besser für eigene Agenten; ruft ab Werk OpenAI auf',
          },
          {
            App: '[Basic Memory](/de/power-local-llm/basic-memory-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Lokal frei (AGPL-3.0) / Cloud kostet',
            'Wichtigster Unterschied': 'Besser, wenn das Gedächtnis lesbares Markdown sein soll',
          },
          {
            App: '[agentmemory](/de/power-local-llm/agentmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos (Apache-2.0)',
            'Wichtigster Unterschied': 'Schlichterer lokaler Gedächtnisserver für Coding-Agenten',
          },
        ],
        note: 'Prüfen Sie vor der Wahl die jeweilige Projektseite; ein direkter Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie schalte ich das zufällige Weglassen ab?',
            a: 'Mit `slm measurement off` oder in den Einstellungen unter „Help SLM measure what works“; `slm measurement status` zeigt den Zustand.',
          },
          {
            q: 'Geht es ohne Ollama und API-Schlüssel?',
            a: 'Ja. Modus A nutzt kein Sprachmodell, nur Embedding-Modelle laufen lokal.',
          },
          {
            q: 'Funktioniert es mit ChatGPT im Browser?',
            a: 'Über den optionalen Webzugriff, nur lesend oder lesend und speichernd. Die Werkzeugaufrufe laufen dann von der Web-App zu Ihrem Rechner.',
          },
          {
            q: 'Kann ich alles löschen?',
            a: 'Die Erklärung nennt `slm gdpr export`, `slm gdpr erase`, `slm forget` oder das Löschen des Datenordners.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'SuperLocalMemory ist ein ausführlich und offen dokumentiertes lokales Gedächtnissystem mit einer ungewöhnlich klaren Liste dessen, was den Rechner verlässt. Vor der Installation sollten Sie über die Selbstmessung entscheiden: Sie ist ab Werk aktiv und verändert einen Teil dessen, was Ihr Agent erhält. Es passt zu Terminal-Nutzern mit mehreren Agenten; wer etwas Kleines oder einen grafischen Installer sucht, sollte sich anderswo umsehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — Funktionen, Installation, Messung, Plattformen; gelesen am 25. Dezember 2026',
          '[Datenschutzerklärung, gültig ab 15. Oktober 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[Seite zu den Modi](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — Version vom 22. Dezember 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — Betreiber und Land',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Mem0 Review](/de/power-local-llm/mem0-review) — Gedächtnisbibliothek für eigene Agenten.',
          '[Basic Memory Review](/de/power-local-llm/basic-memory-review) — Gedächtnis als Markdown-Dateien.',
          '[agentmemory Review](/de/power-local-llm/agentmemory-review) — lokaler Gedächtnisserver für Coding-Agenten.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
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
    title: 'Avis SuperLocalMemory : un test aléatoire actif par défaut',
    seoTitle: 'Avis SuperLocalMemory : un test aléatoire par défaut',
    intro: 'SuperLocalMemory est une couche de mémoire open source pour agents IA qui fonctionne sur votre ordinateur, développée par Varun Pratap Bhardwaj sous le nom Qualixar. Cet avis porte sur la version 4.2.46 du 22 décembre 2026 et s’appuie sur le [README du projet](https://github.com/qualixar/superlocalmemory), sa politique de confidentialité et le site officiel, lus le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Avis SuperLocalMemory : mémoire locale pour agents IA via MCP. Par défaut, elle omet un souvenir au hasard pour se mesurer. Modes, limites, données.',
    twitterDescription: 'Avis SuperLocalMemory : une mémoire locale pour agents IA, avec une auto-mesure active par défaut et la façon de la couper.',
    audience: 'Développeurs et utilisateurs d’agents qui veulent une mémoire conservée sur leur machine et savoir ce qu’elle fait par défaut.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis SuperLocalMemory',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'mémoire locale agent ia',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory donne aux agents de code et aux assistants une mémoire à long terme commune, stockée sur votre machine.** **Par défaut, il mesure aussi l’utilité de la mémoire : environ 1 démarrage de session sur 10 omet un souvenir au hasard.**',
    quickAnswerTop: {
      fr: {
        question: 'SuperLocalMemory envoie-t-il vos souvenirs quelque part ?',
        answer: 'Par défaut non, selon le projet : la politique de confidentialité indique que le logiciel ne transmet ni données d’usage ni rapports de plantage à Qualixar, et que le texte ne sort que par des fonctions que vous activez.',
        bullets: [
          'Le rappel de base n’exige ni modèle de langage ni clé d’API.',
          'Fonctionne sur Mac Apple Silicon, Windows 64 bits et Linux 64 bits.',
          'Gratuit sous AGPL-3.0, licence commerciale sur demande.',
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
        label: 'Avant l’installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SuperLocalMemory ?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'not-verified',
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
            text: 'SuperLocalMemory est un serveur de mémoire MCP qui enregistre ce qu’apprennent vos agents dans une base locale et le leur restitue avant les prompts suivants.',
          },
          {
            type: 'plain-terms',
            text: 'Votre assistant oublie tout d’une session à l’autre ; ce programme prend des notes pour lui sur votre ordinateur et les lui rappelle au bon moment.',
          },
        ],
        items: [
          'Trois modes : sans modèle de langage, avec un modèle local ou avec un fournisseur cloud au choix.',
          'Le test par défaut se désactive avec `slm measurement off`.',
          'Version vérifiée : 4.2.46 du 22 décembre 2026, aucun avertissement de projet délaissé ne s’applique.',
          'Aucune installation précompilée pour les Mac Intel ni Windows 32 bits.',
          'Auteur : Varun Pratap Bhardwaj (Qualixar), qui se déclare entrepreneur individuel en Inde.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas exécuté SuperLocalMemory. Comportement, vitesse et scores ci-dessous sont les déclarations de l’auteur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant l’installation',
        items: [
          '**Ce que voit votre agent change.** Selon le README, environ 1 rappel sur 20 intervertit aussi deux résultats voisins. Les règles épinglées ou permanentes ne sont jamais omises. `slm measurement off --receipts` arrête aussi les reçus locaux.',
          '**Prérequis.** Node 18 ou plus pour npm, Python 3.12 à 3.14 pour pip. Les modèles sont téléchargés depuis Hugging Face au premier usage.',
          '**Les options prennent de la mémoire.** La recherche dans les images et PDF demande 16 Go de RAM et environ 1,5 Go de téléchargement. Sur Apple Silicon, une vérification locale des réponses d’environ 1,1 Go est installée par défaut ; `slm setup --no-laya` l’écarte.',
          '**L’installation modifie d’autres outils.** `slm connect` et les extensions ajoutent des entrées MCP et des hooks à votre agent ; les hooks consignent localement l’activité des sessions et des outils.',
          '**Les versions se suivent vite.** Les 4.2.43 à 4.2.46 sont sorties entre le 18 et le 22 décembre 2026 ; relisez le journal avant de mettre à jour.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'Qu’est-ce que SuperLocalMemory ?',
        content: [
          '**SuperLocalMemory (commande `slm`) est une mémoire à long terme partagée entre plusieurs agents, accessible par MCP ou en ligne de commande.** Le README cite Claude Code, Codex, Cursor, VS Code Copilot, Antigravity et Hermes, plus des adaptateurs pour LangChain ou LlamaIndex.',
          'Le mode A, par défaut, utilise des règles et un petit modèle d’embedding local (nomic-embed-text). Le mode B ajoute un modèle de langage local via Ollama, Gemma 3 4B par défaut, ou tout serveur local compatible OpenAI. Le mode C envoie requêtes et texte mémorisé au fournisseur choisi.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**L’installation se fait dans un terminal ; il n’existe pas d’installateur graphique.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'npm',
            'Comment l’obtenir': '`npm install -g superlocalmemory`, puis `slm setup` et `slm connect claude-code`',
          },
          {
            Option: 'pip / uv',
            'Comment l’obtenir': '`pipx install superlocalmemory` ou `uv tool install superlocalmemory`',
          },
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[dépôt GitHub](https://github.com/qualixar/superlocalmemory)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'Le README propose aussi un script shell pour macOS et Linux qui embarque son propre Python. Lisez un script avant de le lancer.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tous les points viennent du README ; aucun n’a été testé ici.**',
        ],
        items: [
          '**Trois niveaux de réponse.** Un rappel donne une réponse étayée, les souvenirs les plus proches signalés comme tels, ou indique clairement qu’il n’a rien.',
          '**Leçons.** Une correction donnée à un agent réapparaît avant qu’un agent ne répète l’action.',
          '**Imports annulables.** Exports ChatGPT et Claude, Mem0, fichiers Letta et Markdown comme AGENTS.md : aperçu, import et retour arrière.',
          '**Gouvernance.** Rôles, espaces de travail, effacement et piste d’audit chaînée ; le projet précise que cela aide la conformité sans être une certification.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La [politique de confidentialité](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md), en vigueur depuis le 15 octobre 2026, indique que les souvenirs restent dans une base sous `~/.superlocalmemory`.** Qualixar dit n’exploiter aucun service qui les reçoive.',
          'Des données ne sortent qu’avec des options : la vérification en ligne Jev, le mode C ou un modèle distant, la sauvegarde chiffrée vers GitHub ou Google Drive, le réseau d’agents et l’accès web pour des applications comme ChatGPT. Les conditions du fournisseur s’appliquent alors.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. Le code est public, mais PromptQuorum ne l’a pas audité ni analysé le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les développeurs qui passent d’un agent à l’autre** et veulent une seule mémoire sur leur machine.',
          '**Les utilisateurs soucieux de confidentialité**, à l’aise dans un terminal et prêts à vérifier les réglages.',
          '**Les équipes autorisant l’AGPL** ; un produit fermé qui l’intègre doit prendre la licence commerciale.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision.** Le projet annonce 74,8 % au benchmark LoCoMo en mode A lorsque GPT-4.1-mini rédige les réponses, et 60,4 % sans modèle de langage. PromptQuorum n’a reproduit aucun de ces chiffres.',
          '**Vitesse et mémoire** sur votre matériel.',
          '**Des signalements d’utilisateurs restaient ouverts** le 25 décembre 2026, dont [des entrées en échec impossibles à relancer](https://github.com/qualixar/superlocalmemory/issues/325) et [des délais dépassés sous Windows en 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319) ; leur correction ultérieure n’a pas été vérifiée.',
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
            Application: '[Mem0](/fr/power-local-llm/mem0-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Code libre (Apache-2.0) / hébergé payant',
            'Différence principale': 'Mieux pour votre propre agent ; OpenAI par défaut',
          },
          {
            Application: '[Basic Memory](/fr/power-local-llm/basic-memory-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Local libre (AGPL-3.0) / cloud payant',
            'Différence principale': 'Mieux pour une mémoire en Markdown lisible',
          },
          {
            Application: '[agentmemory](/fr/power-local-llm/agentmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit (Apache-2.0)',
            'Différence principale': 'Serveur local plus simple pour agents de code',
          },
        ],
        note: 'Consultez chaque page de projet avant de choisir ; aucun test comparatif n’a été mené.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Comment arrêter l’omission aléatoire ?',
            a: 'Avec `slm measurement off` ou le réglage « Help SLM measure what works » ; `slm measurement status` affiche l’état.',
          },
          {
            q: 'Peut-on l’utiliser sans Ollama ni clé d’API ?',
            a: 'Oui. Le mode A n’emploie aucun modèle de langage, seulement des embeddings locaux.',
          },
          {
            q: 'Fonctionne-t-il avec ChatGPT dans le navigateur ?',
            a: 'Par l’accès web optionnel, en lecture seule ou avec enregistrement. Les appels d’outils vont alors de l’application web à votre ordinateur.',
          },
          {
            q: 'Peut-on tout supprimer ?',
            a: 'La politique cite `slm gdpr export`, `slm gdpr erase`, `slm forget` ou la suppression du dossier de données.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'SuperLocalMemory est un système de mémoire locale très documenté, avec une liste inhabituellement claire de ce qui quitte votre ordinateur. La question à trancher avant de l’installer est l’auto-mesure, active par défaut, qui modifie une partie de ce que reçoit votre agent. Il convient aux habitués du terminal qui utilisent plusieurs agents ; pour un outil léger ou un installateur graphique, mieux vaut chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — fonctions, installation, mesure, plateformes ; lu le 25 décembre 2026',
          '[Politique de confidentialité, en vigueur depuis le 15 octobre 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[Page des modes](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — version du 22 décembre 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — exploitant et pays',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Mem0 Review](/fr/power-local-llm/mem0-review) — bibliothèque de mémoire pour votre agent.',
          '[Basic Memory Review](/fr/power-local-llm/basic-memory-review) — mémoire en fichiers Markdown.',
          '[agentmemory Review](/fr/power-local-llm/agentmemory-review) — serveur de mémoire local pour agents de code.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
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
    title: 'Reseña de SuperLocalMemory: una prueba al azar viene activada',
    seoTitle: 'SuperLocalMemory, reseña: una prueba al azar activada',
    intro: 'SuperLocalMemory es una capa de memoria de código abierto para agentes de IA que funciona en tu propio equipo, creada por Varun Pratap Bhardwaj con el nombre Qualixar. Esta reseña se refiere a la versión 4.2.46, del 22 de diciembre de 2026, y se basa en el [README del proyecto](https://github.com/qualixar/superlocalmemory), su política de privacidad y el sitio oficial, leídos el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Reseña de SuperLocalMemory: memoria local para agentes de IA vía MCP. Por defecto omite un recuerdo al azar para medirse. Modos, límites y datos.',
    twitterDescription: 'Reseña de SuperLocalMemory: memoria local para agentes de IA, con una automedición activada por defecto y cómo apagarla.',
    audience: 'Desarrolladores y usuarios de agentes que quieren una memoria en su propio equipo y saber qué hace por defecto antes de conectarla.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña SuperLocalMemory',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'memoria local agentes ia',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory da a los agentes de programación y asistentes una memoria a largo plazo compartida, guardada en tu equipo.** **Por defecto también mide si la memoria ayuda: en cerca de 1 de cada 10 inicios de sesión omite un recuerdo al azar.**',
    quickAnswerTop: {
      es: {
        question: '¿Envía SuperLocalMemory tus recuerdos a algún sitio?',
        answer: 'Según el proyecto, no por defecto: su política de privacidad dice que el programa no envía datos de uso ni informes de fallos a Qualixar y que el texto solo sale del equipo mediante funciones que tú activas.',
        bullets: [
          'La recuperación básica no necesita modelo de lenguaje ni clave de API.',
          'Funciona en Mac con Apple Silicon, Windows de 64 bits y Linux de 64 bits.',
          'Gratis bajo AGPL-3.0, con licencia comercial a petición.',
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
        label: '¿Qué es SuperLocalMemory?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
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
        anchor: 'not-verified',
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
            text: 'SuperLocalMemory es un servidor de memoria MCP que guarda lo que aprenden tus agentes en una base local y se lo devuelve antes de prompts posteriores.',
          },
          {
            type: 'plain-terms',
            text: 'Tu asistente lo olvida todo entre sesiones; este programa toma notas para él en tu equipo y se las recuerda cuando vienen al caso.',
          },
        ],
        items: [
          'Tres modos: sin modelo de lenguaje, con modelo local o con un proveedor en la nube a tu elección.',
          'La prueba activada por defecto se apaga con `slm measurement off`.',
          'Versión revisada: 4.2.46 del 22 de diciembre de 2026, así que no procede aviso de proyecto abandonado.',
          'No hay instalación precompilada para Mac Intel ni Windows de 32 bits.',
          'Autor: Varun Pratap Bhardwaj (Qualixar), que se declara empresario individual en India.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha ejecutado SuperLocalMemory. El comportamiento, la velocidad y las cifras de benchmark son afirmaciones del autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Cambia lo que ve tu agente.** Según el README, cerca de 1 de cada 20 recuperaciones además intercambia dos resultados contiguos. Las reglas fijadas o permanentes nunca se omiten. `slm measurement off --receipts` detiene también los registros locales.',
          '**Requisitos.** Node 18 o posterior para la vía npm, o Python 3.12 a 3.14 para pip. Los modelos se descargan de Hugging Face la primera vez.',
          '**Los extras consumen memoria.** Buscar en imágenes y PDF exige 16 GB de RAM y cerca de 1,5 GB de descarga. En Apple Silicon se instala por defecto una comprobación local de respuestas de unos 1,1 GB; `slm setup --no-laya` la omite.',
          '**La configuración modifica otras herramientas.** `slm connect` y los plugins añaden entradas MCP y hooks a tu agente; los hooks registran localmente la actividad de sesiones y herramientas.',
          '**Las versiones van deprisa.** De la 4.2.43 a la 4.2.46 salieron entre el 18 y el 22 de diciembre de 2026; revisa los cambios antes de actualizar.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: '¿Qué es SuperLocalMemory?',
        content: [
          '**SuperLocalMemory (comando `slm`) es una memoria a largo plazo que comparten varios agentes, accesible por MCP o por línea de comandos.** El README cita Claude Code, Codex, Cursor, VS Code Copilot, Antigravity y Hermes, además de adaptadores para LangChain o LlamaIndex.',
          'El modo A, el predeterminado, usa reglas y un pequeño modelo de embeddings local (nomic-embed-text). El modo B añade un modelo de lenguaje local mediante Ollama, con Gemma 3 4B por defecto, o cualquier servidor local compatible con OpenAI. El modo C envía consultas y texto memorizado al proveedor que elijas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala desde una terminal; no hay instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'npm',
            'Cómo obtenerlo': '`npm install -g superlocalmemory`, luego `slm setup` y `slm connect claude-code`',
          },
          {
            'Opción': 'pip / uv',
            'Cómo obtenerlo': '`pipx install superlocalmemory` o `uv tool install superlocalmemory`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[repositorio en GitHub](https://github.com/qualixar/superlocalmemory)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'El README ofrece también un script de shell para macOS y Linux que trae su propio Python. Lee un script antes de ejecutarlo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todos los puntos salen del README; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Tres niveles de respuesta.** Una consulta devuelve una respuesta respaldada, los recuerdos más cercanos señalados como tales o dice claramente que no tiene nada.',
          '**Lecciones.** Una corrección dada a un agente reaparece antes de que un agente repita la acción.',
          '**Importación reversible.** Exportaciones de ChatGPT y Claude, Mem0, archivos Letta y Markdown como AGENTS.md: vista previa, importación y marcha atrás.',
          '**Gobernanza.** Roles, espacios de trabajo, borrado y registro de auditoría encadenado; el proyecto aclara que ayuda al cumplimiento pero no es una certificación.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [política de privacidad](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md), vigente desde el 15 de octubre de 2026, dice que los recuerdos permanecen en una base en `~/.superlocalmemory`.** Qualixar afirma no operar ningún servicio que los reciba.',
          'Solo salen datos con funciones opcionales: la comprobación en línea Jev, el modo C o un modelo remoto, la copia cifrada a GitHub o Google Drive, la malla de agentes y el acceso web para apps como ChatGPT. Entonces rigen las condiciones de cada proveedor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto. El código es público, pero PromptQuorum no lo ha auditado ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que alternan entre agentes** y quieren una sola memoria en su equipo.',
          '**Usuarios preocupados por la privacidad**, cómodos con la terminal y dispuestos a revisar los ajustes.',
          '**Equipos que admiten AGPL**; un producto cerrado que lo integre necesita la licencia comercial.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión.** El proyecto declara un 74,8 % en el benchmark LoCoMo en modo A cuando GPT-4.1-mini redacta las respuestas y un 60,4 % sin modelo de lenguaje. PromptQuorum no reprodujo ninguna cifra.',
          '**Velocidad y consumo de memoria** en tu hardware.',
          '**Había informes de usuarios abiertos** el 25 de diciembre de 2026, como [entradas fallidas que no se pueden reintentar](https://github.com/qualixar/superlocalmemory/issues/325) y [tiempos de espera en Windows con la 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319); no se comprobó si versiones posteriores los corrigen.',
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
            'Aplicación': '[Mem0](/es/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Código libre (Apache-2.0) / alojado de pago',
            'Diferencia principal': 'Mejor para tu propio agente; usa OpenAI por defecto',
          },
          {
            'Aplicación': '[Basic Memory](/es/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Local gratis (AGPL-3.0) / nube de pago',
            'Diferencia principal': 'Mejor si quieres memoria en Markdown legible',
          },
          {
            'Aplicación': '[agentmemory](/es/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis (Apache-2.0)',
            'Diferencia principal': 'Servidor local más sencillo para agentes de código',
          },
        ],
        note: 'Consulta la página de cada proyecto antes de elegir; no se hizo ninguna prueba comparativa.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cómo detengo la omisión al azar?',
            a: 'Con `slm measurement off` o el ajuste «Help SLM measure what works»; `slm measurement status` muestra el estado.',
          },
          {
            q: '¿Funciona sin Ollama ni clave de API?',
            a: 'Sí. El modo A no usa modelo de lenguaje, solo embeddings locales.',
          },
          {
            q: '¿Sirve con ChatGPT en el navegador?',
            a: 'Con el acceso web opcional, de solo lectura o con guardado. Las llamadas viajan entonces de la app web a tu equipo.',
          },
          {
            q: '¿Puedo borrarlo todo?',
            a: 'La política menciona `slm gdpr export`, `slm gdpr erase`, `slm forget` o eliminar la carpeta de datos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'SuperLocalMemory es un sistema de memoria local muy documentado, con una lista inusualmente clara de lo que sale de tu equipo. Antes de instalarlo conviene decidir sobre la automedición, activada por defecto, que altera parte de lo que recibe tu agente. Encaja con usuarios de terminal que manejan varios agentes; si buscas algo pequeño o un instalador gráfico, mira otras opciones.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — funciones, instalación, medición, plataformas; leído el 25 de diciembre de 2026',
          '[Política de privacidad, vigente desde el 15 de octubre de 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[Página de modos](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — versión del 22 de diciembre de 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — operador y país',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mem0 Review](/es/power-local-llm/mem0-review) — biblioteca de memoria para tu agente.',
          '[Basic Memory Review](/es/power-local-llm/basic-memory-review) — memoria en archivos Markdown.',
          '[agentmemory Review](/es/power-local-llm/agentmemory-review) — servidor de memoria local para agentes de código.',
          '[Directorio de software LLM local](/es/directory) — más herramientas de IA local.',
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
    title: 'Análise do SuperLocalMemory: um teste aleatório vem ligado',
    seoTitle: 'SuperLocalMemory, análise: teste aleatório vem ligado',
    intro: 'O SuperLocalMemory é uma camada de memória de código aberto para agentes de IA que roda no seu computador, criada por Varun Pratap Bhardwaj sob o nome Qualixar. Esta análise trata da versão 4.2.46, de 22 de dezembro de 2026, e se baseia no [README do projeto](https://github.com/qualixar/superlocalmemory), na política de privacidade e no site oficial, lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'Análise do SuperLocalMemory: memória local para agentes de IA via MCP. Por padrão, omite uma lembrança ao acaso para se medir. Modos, limites, dados.',
    twitterDescription: 'Análise do SuperLocalMemory: memória local para agentes de IA, com uma automedição ligada por padrão e como desligá-la.',
    audience: 'Desenvolvedores e usuários de agentes que querem a memória no próprio computador e saber o que ela faz por padrão.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise SuperLocalMemory',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'memória local para agentes de ia',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O SuperLocalMemory dá a agentes de código e assistentes uma memória de longo prazo compartilhada, guardada no seu computador.** **Por padrão, ele também mede se a memória ajuda: em cerca de 1 a cada 10 inícios de sessão, omite uma lembrança ao acaso.**',
    quickAnswerTop: {
      pt: {
        question: 'O SuperLocalMemory envia suas lembranças para algum lugar?',
        answer: 'Segundo o projeto, por padrão não: a política de privacidade diz que o software não envia dados de uso nem relatórios de falha à Qualixar, e o texto só sai do computador por recursos que você ativa.',
        bullets: [
          'A recuperação básica não exige modelo de linguagem nem chave de API.',
          'Roda em Mac com Apple Silicon, Windows 64 bits e Linux 64 bits.',
          'Gratuito sob AGPL-3.0, com licença comercial sob consulta.',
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
        label: 'O que é o SuperLocalMemory?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos confirmados pelas fontes',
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
        label: 'O que não conseguimos verificar',
        anchor: 'not-verified',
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
            text: 'O SuperLocalMemory é um servidor de memória MCP que grava o que seus agentes aprendem em um banco local e devolve isso antes dos próximos prompts.',
          },
          {
            type: 'plain-terms',
            text: 'Seu assistente esquece tudo entre as sessões; este programa anota por ele no seu computador e lembra quando as notas vêm ao caso.',
          },
        ],
        items: [
          'Três modos: sem modelo de linguagem, com modelo local ou com um provedor de nuvem à sua escolha.',
          'O teste ligado por padrão pode ser desativado com `slm measurement off`.',
          'Versão conferida: 4.2.46 de 22 de dezembro de 2026, portanto não cabe aviso de projeto parado.',
          'Não há instalação pronta para Mac Intel nem Windows 32 bits.',
          'Autor: Varun Pratap Bhardwaj (Qualixar), que se declara empresário individual na Índia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não executou o SuperLocalMemory. Comportamento, velocidade e números de benchmark são afirmações do autor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Muda o que o seu agente vê.** Segundo o README, cerca de 1 a cada 20 consultas também troca dois resultados vizinhos. Regras fixadas ou permanentes nunca são omitidas. `slm measurement off --receipts` também interrompe os registros locais.',
          '**Requisitos.** Node 18 ou superior para npm, ou Python 3.12 a 3.14 para pip. Os modelos são baixados do Hugging Face no primeiro uso.',
          '**Extras consomem memória.** Buscar em imagens e PDFs pede 16 GB de RAM e cerca de 1,5 GB de download. No Apple Silicon, uma verificação local de respostas de cerca de 1,1 GB vem instalada por padrão; `slm setup --no-laya` a dispensa.',
          '**A configuração altera outras ferramentas.** `slm connect` e os plugins adicionam entradas MCP e hooks ao seu agente; os hooks registram localmente a atividade de sessões e ferramentas.',
          '**As versões saem em sequência rápida.** Da 4.2.43 à 4.2.46 foram entre 18 e 22 de dezembro de 2026; leia as mudanças antes de atualizar.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'O que é o SuperLocalMemory?',
        content: [
          '**O SuperLocalMemory (comando `slm`) é uma memória de longo prazo compartilhada por vários agentes, acessada por MCP ou linha de comando.** O README cita Claude Code, Codex, Cursor, VS Code Copilot, Antigravity e Hermes, além de adaptadores para LangChain ou LlamaIndex.',
          'O modo A, padrão, usa regras e um pequeno modelo de embeddings local (nomic-embed-text). O modo B acrescenta um modelo de linguagem local pelo Ollama, com Gemma 3 4B por padrão, ou qualquer servidor local compatível com OpenAI. O modo C envia consultas e texto memorizado ao provedor escolhido.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é feita no terminal; não há instalador gráfico.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'npm',
            'Como obter': '`npm install -g superlocalmemory`, depois `slm setup` e `slm connect claude-code`',
          },
          {
            'Opção': 'pip / uv',
            'Como obter': '`pipx install superlocalmemory` ou `uv tool install superlocalmemory`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[repositório no GitHub](https://github.com/qualixar/superlocalmemory)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'O README também oferece um script de shell para macOS e Linux que traz o próprio Python. Leia um script antes de executá-lo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Todos os itens vêm do README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Três níveis de resposta.** A consulta devolve uma resposta sustentada, as lembranças mais próximas identificadas como tais ou avisa que não há nada.',
          '**Lições.** Uma correção feita a um agente volta a aparecer antes que um agente repita a ação.',
          '**Importação reversível.** Exportações do ChatGPT e do Claude, Mem0, arquivos Letta e Markdown como AGENTS.md: prévia, importação e desfazer.',
          '**Governança.** Papéis, espaços de trabalho, exclusão e trilha de auditoria encadeada; o projeto diz que apoia a conformidade, mas não é certificação.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [política de privacidade](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md), em vigor desde 15 de outubro de 2026, diz que as lembranças ficam em um banco em `~/.superlocalmemory`.** A Qualixar afirma não operar serviço que as receba.',
          'Dados só saem com recursos opcionais: a verificação on-line Jev, o modo C ou um modelo remoto, o backup criptografado no GitHub ou Google Drive, a malha de agentes e o acesso web para apps como o ChatGPT. Valem então os termos de cada provedor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. O código é público, mas a PromptQuorum não o auditou nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que alternam entre agentes** e querem uma única memória no próprio computador.',
          '**Usuários atentos à privacidade**, à vontade no terminal e dispostos a revisar os ajustes.',
          '**Equipes que aceitam AGPL**; um produto fechado que o incorpore precisa da licença comercial.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão.** O projeto informa 74,8% no benchmark LoCoMo no modo A quando o GPT-4.1-mini escreve as respostas, e 60,4% sem modelo de linguagem. A PromptQuorum não reproduziu nenhum dos valores.',
          '**Velocidade e uso de memória** no seu hardware.',
          '**Havia relatos de usuários abertos** em 25 de dezembro de 2026, como [entradas com falha que não podem ser reprocessadas](https://github.com/qualixar/superlocalmemory/issues/325) e [tempo esgotado no Windows com a 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319); não foi verificado se versões posteriores os corrigem.',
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
            Aplicativo: '[Mem0](/pt/power-local-llm/mem0-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Código livre (Apache-2.0) / hospedado pago',
            'Principal diferença': 'Melhor para o seu próprio agente; usa OpenAI por padrão',
          },
          {
            Aplicativo: '[Basic Memory](/pt/power-local-llm/basic-memory-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Local grátis (AGPL-3.0) / nuvem paga',
            'Principal diferença': 'Melhor se quiser memória em Markdown legível',
          },
          {
            Aplicativo: '[agentmemory](/pt/power-local-llm/agentmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito (Apache-2.0)',
            'Principal diferença': 'Servidor local mais simples para agentes de código',
          },
        ],
        note: 'Consulte a página de cada projeto antes de escolher; não houve teste comparativo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Como paro a omissão aleatória?',
            a: 'Com `slm measurement off` ou o ajuste "Help SLM measure what works"; `slm measurement status` mostra o estado.',
          },
          {
            q: 'Funciona sem Ollama e sem chave de API?',
            a: 'Sim. O modo A não usa modelo de linguagem, só embeddings locais.',
          },
          {
            q: 'Funciona com o ChatGPT no navegador?',
            a: 'Pelo acesso web opcional, somente leitura ou com gravação. As chamadas passam então do app web ao seu computador.',
          },
          {
            q: 'Posso apagar tudo?',
            a: 'A política cita `slm gdpr export`, `slm gdpr erase`, `slm forget` ou a remoção da pasta de dados.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O SuperLocalMemory é um sistema de memória local bem documentado, com uma lista incomumente clara do que sai do computador. Antes de instalar, decida sobre a automedição, ligada por padrão, que altera parte do que o seu agente recebe. Serve a quem usa o terminal e vários agentes; para algo pequeno ou um instalador gráfico, procure outra opção.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — recursos, instalação, medição, plataformas; lido em 25 de dezembro de 2026',
          '[Política de privacidade, em vigor desde 15 de outubro de 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[Página dos modos](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — versão de 22 de dezembro de 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — operador e país',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Mem0 Review](/pt/power-local-llm/mem0-review) — biblioteca de memória para o seu agente.',
          '[Basic Memory Review](/pt/power-local-llm/basic-memory-review) — memória em arquivos Markdown.',
          '[agentmemory Review](/pt/power-local-llm/agentmemory-review) — servidor de memória local para agentes de código.',
          '[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local.',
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
    title: 'SuperLocalMemoryレビュー：記憶を無作為に抜く計測が初期設定でオン',
    seoTitle: 'SuperLocalMemoryレビュー：無作為テストが初期オン',
    intro: 'SuperLocalMemoryは、自分のパソコンで動くAIエージェント向けのオープンソース記憶レイヤーで、Varun Pratap Bhardwaj氏がQualixarの名で開発しています。本レビューは2026年12月22日公開のバージョン4.2.46を対象に、[プロジェクトのREADME](https://github.com/qualixar/superlocalmemory)、プライバシーポリシー、公式サイトを2026年12月25日に確認してまとめました。PromptQuorumはインストールも動作確認もしていません。',
    metaDescription: 'SuperLocalMemoryレビュー。MCPで使うAIエージェント向けローカル記憶。初期設定では効果測定のため記憶を時々抜きます。モード、制限、データの扱いを解説。',
    twitterDescription: 'SuperLocalMemoryレビュー。ローカルで動くエージェント用の記憶と、初期設定で有効な自己計測の止め方。',
    audience: '記憶を手元のパソコンに置きたく、接続前に初期設定の挙動を知りたい開発者とエージェント利用者。',
    readTime: '読了目安6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SuperLocalMemory レビュー',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'ローカルAIエージェント 記憶',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemoryは、コーディングエージェントやチャット型アシスタントが共有する長期記憶を自分のパソコンに保存します。** **初期設定では記憶の効果も計測しており、セッション開始の約10回に1回、記憶を1件無作為に抜きます。**',
    quickAnswerTop: {
      ja: {
        question: 'SuperLocalMemoryは記憶をどこかに送信しますか？',
        answer: 'プロジェクトによれば初期設定では送りません。プライバシーポリシーには、利用状況やクラッシュ報告をQualixarに送らないこと、記憶の本文が外に出るのは利用者が有効にした機能だけであることが書かれています。',
        bullets: [
          '基本の呼び出しには言語モデルもAPIキーも不要です。',
          'Apple Silicon Mac、64ビット版のWindowsとLinuxで動きます。',
          'AGPL-3.0で無料。商用ライセンスは問い合わせ制です。',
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
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'SuperLocalMemoryとは',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '情報源で確認できた機能',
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
        anchor: 'not-verified',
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
        label: '総合評価',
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
            text: 'SuperLocalMemoryは、エージェントが学んだことをローカルのデータベースに保存し、後のプロンプトの前に返すMCPメモリサーバーです。',
          },
          {
            type: 'plain-terms',
            text: 'アシスタントはセッションをまたぐと忘れます。このプログラムは手元にメモを取り、関係があるときに思い出させます。',
          },
        ],
        items: [
          'モードは3つ。言語モデルなし、ローカルモデル、任意のクラウド事業者です。',
          '初期設定の計測は`slm measurement off`で停止できます。',
          '確認した版は2026年12月22日の4.2.46で、更新停滞の警告は該当しません。',
          'Intel Macと32ビット版Windows向けのビルド済みインストールはありません。',
          '開発者はVarun Pratap Bhardwaj氏（Qualixar）で、インドの個人事業主と表明しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはSuperLocalMemoryを実行していません。挙動、速度、ベンチマーク値は開発者の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**エージェントに渡る内容が変わります。** READMEによると、呼び出しの約20回に1回は隣り合う2件の順序も入れ替えます。固定した記憶や常設ルールは抜かれません。`slm measurement off --receipts`でローカルの記録も止まります。',
          '**必要環境。** npm版はNode 18以上、pip版はPython 3.12〜3.14が必要です。モデルは初回利用時にHugging Faceから取得します。',
          '**追加機能はメモリを使います。** 画像やPDFの検索には16GBのRAMと約1.5GBのダウンロードが必要です。Apple Siliconでは約1.1GBの端末内回答チェックが標準で入ります。`slm setup --no-laya`で省けます。',
          '**ほかのツールの設定を書き換えます。** `slm connect`やプラグインはエージェントにMCP設定とフックを追加し、フックはセッションやツールの動作をローカルに記録します。',
          '**更新が速いです。** 4.2.43から4.2.46は2026年12月18日〜22日に公開されました。更新前に変更履歴を確認してください。',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'SuperLocalMemoryとは',
        content: [
          '**SuperLocalMemory（コマンド名`slm`）は、複数のエージェントがMCPやコマンドラインから共有する長期記憶です。** READMEはClaude Code、Codex、Cursor、VS Code Copilot、Antigravity、Hermesのほか、LangChainやLlamaIndex向けアダプターを挙げています。',
          '初期設定のモードAはルールと小型のローカル埋め込みモデル（nomic-embed-text）を使います。モードBはOllama（既定はGemma 3 4B）やOpenAI互換のローカルサーバーで言語モデルを追加します。モードCは問い合わせと記憶の本文を選んだ事業者へ送ります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ターミナルから導入します。デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'npm',
            '入手方法': '`npm install -g superlocalmemory`の後に`slm setup`と`slm connect claude-code`',
          },
          {
            '項目': 'pip / uv',
            '入手方法': '`pipx install superlocalmemory`または`uv tool install superlocalmemory`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHubリポジトリ](https://github.com/qualixar/superlocalmemory)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'READMEにはPythonを同梱するmacOS・Linux向けシェルスクリプトもあります。実行前に中身を読んでください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**すべてREADMEの記載で、ここでは検証していません。**',
        ],
        items: [
          '**3段階の回答。** 裏付けのある答え、ラベル付きの近い記憶、または「該当なし」のいずれかを返します。',
          '**レッスン機能。** あるエージェントへの訂正が、同じ操作を繰り返す前に再表示されます。',
          '**取り消せる取り込み。** ChatGPTやClaudeのエクスポート、Mem0、Letta、AGENTS.mdなどのMarkdownを確認して取り込み、元に戻せます。',
          '**管理機能。** 役割、ワークスペース、消去、ハッシュで連結した監査記録を備えます。準拠作業の支援であり認証ではないと説明されています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年10月15日発効の[プライバシーポリシー](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)は、記憶が`~/.superlocalmemory`配下のデータベースに残ると述べています。** Qualixarはそれを受け取るサービスを運営していないとしています。',
          'データが外に出るのは任意機能を使う場合です。オンライン回答チェックのJev、モードCや別マシンのモデル、GitHubやGoogle Driveへの暗号化バックアップ、エージェント間メッシュ、ChatGPTなどからのWebアクセスです。その場合は各事業者の規約が適用されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクト側の説明です。ソースは公開されていますが、PromptQuorumは監査も通信の確認もしていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**複数のエージェントを使い分ける開発者**で、記憶を手元に一本化したい人。',
          '**プライバシーを重視する利用者**で、ターミナルに慣れ、先に設定を確認できる人。',
          '**AGPLを利用できるチーム。** 非公開製品に組み込むには商用ライセンスが必要です。',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '確認できなかったこと',
        items: [
          '**精度。** プロジェクトはLoCoMoベンチマークで、GPT-4.1-miniが回答を書くモードAは74.8%、言語モデルなしは60.4%と公表しています。PromptQuorumは再現していません。',
          '**速度とメモリ使用量**は環境次第で、未確認です。',
          '**利用者からの未解決の報告**が2026年12月25日時点で残っています。例は[再試行できない失敗エントリ](https://github.com/qualixar/superlocalmemory/issues/325)と[4.2.13のWindowsでのタイムアウト](https://github.com/qualixar/superlocalmemory/issues/319)です。後の版で直ったかは確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Mem0](/ja/power-local-llm/mem0-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'コードは無料（Apache-2.0）／ホスト版有料',
            '主な違い': '自作エージェント向き。初期設定はOpenAI',
          },
          {
            'アプリ': '[Basic Memory](/ja/power-local-llm/basic-memory-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            '価格／ライセンス': 'ローカル無料（AGPL-3.0）／クラウド有料',
            '主な違い': '読めるMarkdownで残したい場合に',
          },
          {
            'アプリ': '[agentmemory](/ja/power-local-llm/agentmemory-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料（Apache-2.0）',
            '主な違い': 'コーディング向けのより簡素な記憶サーバー',
          },
        ],
        note: '選ぶ前に各公式ページを確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無作為の抜き取りを止めるには？',
            a: '`slm measurement off`を実行するか、設定の「Help SLM measure what works」を切ります。状態は`slm measurement status`で確認できます。',
          },
          {
            q: 'OllamaやAPIキーなしで使えますか？',
            a: '使えます。モードAは言語モデルを使わず、埋め込みモデルだけがローカルで動きます。',
          },
          {
            q: 'ブラウザ版ChatGPTでも使えますか？',
            a: '任意のWebアクセス機能で、読み取り専用か読み書きを選べます。ツール呼び出しはWebアプリから手元のパソコンに届きます。',
          },
          {
            q: 'すべて削除できますか？',
            a: 'ポリシーは`slm gdpr export`、`slm gdpr erase`、`slm forget`、データフォルダーの削除を挙げています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総合評価',
        content: 'SuperLocalMemoryは文書が充実したローカル記憶システムで、何が外に出るかが分かりやすく示されています。導入前に判断したいのは自己計測です。初期設定で有効になっており、エージェントが受け取る内容の一部が変わります。複数のエージェントを使うターミナル利用者に向き、軽いツールや画面操作での導入を望むなら別の選択肢が合います。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — 機能、導入、計測、対応環境。2026年12月25日確認',
          '[プライバシーポリシー（2026年10月15日発効）](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[モードの解説ページ](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — 2026年12月22日のリリース',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — 運営者と所在国',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Mem0 Review](/ja/power-local-llm/mem0-review) — 自作エージェント向けの記憶ライブラリ。',
          '[Basic Memory Review](/ja/power-local-llm/basic-memory-review) — Markdownファイルで残す記憶。',
          '[agentmemory Review](/ja/power-local-llm/agentmemory-review) — コーディングエージェント向けのローカル記憶サーバー。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。',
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
    title: 'SuperLocalMemory评测：默认开启随机抽掉记忆的测试',
    seoTitle: 'SuperLocalMemory评测：默认开启随机记忆测试',
    intro: 'SuperLocalMemory 是一个在本机运行的开源 AI 智能体记忆层，由 Varun Pratap Bhardwaj 以 Qualixar 名义开发。本文针对 2026年12月22日发布的 4.2.46 版，依据[项目 README](https://github.com/qualixar/superlocalmemory)、隐私政策和官方网站写成，阅读日期为 2026年12月25日。PromptQuorum 没有安装或测试过它。',
    metaDescription: 'SuperLocalMemory评测：通过MCP使用的本地AI智能体记忆。默认会为自我测量随机漏掉记忆。本文梳理运行模式、硬件限制、数据外传情况与关闭该测试的方法。',
    twitterDescription: 'SuperLocalMemory评测：本地运行的智能体记忆，默认开启自我测量，以及如何关闭。',
    audience: '希望记忆留在自己电脑上、并想在接入前了解默认行为的开发者和智能体用户。',
    readTime: '阅读时间约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SuperLocalMemory 评测',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      '本地AI智能体记忆',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory 让编程智能体和聊天助手共用一份保存在你电脑上的长期记忆。** **默认情况下它还会测量记忆是否有用：大约每 10 次会话启动中有 1 次会随机漏掉一条记忆。**',
    quickAnswerTop: {
      zh: {
        question: 'SuperLocalMemory 会把记忆发到别处吗？',
        answer: '项目称默认不会：隐私政策说明软件不向 Qualixar 发送使用数据或崩溃报告，记忆文本只会通过你开启的功能离开电脑。',
        bullets: [
          '基础检索不需要语言模型，也不需要 API 密钥。',
          '支持 Apple Silicon Mac、64 位 Windows 和 64 位 Linux。',
          '以 AGPL-3.0 免费发布，可另行申请商业许可。',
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
        label: 'SuperLocalMemory是什么',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源中确认的功能',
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
        label: '我们未能核实的内容',
        anchor: 'not-verified',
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
        label: '延伸阅读',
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
            text: 'SuperLocalMemory 是一个 MCP 记忆服务器，把智能体学到的内容存进本地数据库，并在之后的提示词前交还给它。',
          },
          {
            type: 'plain-terms',
            text: '助手一换会话就全忘了；这个程序在你电脑上替它记笔记，用得上时再提醒它。',
          },
        ],
        items: [
          '三种模式：不用语言模型、使用本地模型，或使用你选择的云服务商。',
          '默认开启的测试可用 `slm measurement off` 关闭。',
          '核对版本为 2026年12月22日的 4.2.46，不适用项目停更警告。',
          'Intel Mac 和 32 位 Windows 没有预编译安装包。',
          '作者 Varun Pratap Bhardwaj（Qualixar）自称是印度的个体经营者。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未运行过 SuperLocalMemory。下文的行为、速度和跑分均为作者的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**它会改变智能体看到的内容。** README 称，大约每 20 次检索还有 1 次会调换相邻两条结果。置顶和常驻规则不会被漏掉。`slm measurement off --receipts` 还会停止本地记录。',
          '**环境要求。** npm 安装需要 Node 18 以上，pip 安装需要 Python 3.12 至 3.14。模型在首次使用时从 Hugging Face 下载。',
          '**附加功能占内存。** 搜索图片和 PDF 需要 16GB 内存和约 1.5GB 下载。Apple Silicon 上默认安装约 1.1GB 的本机答案检查模型，`slm setup --no-laya` 可跳过。',
          '**安装会改动其他工具。** `slm connect` 和插件会向智能体添加 MCP 条目和钩子，钩子在本地记录会话与工具活动。',
          '**版本更新很快。** 4.2.43 至 4.2.46 在 2026年12月18日到22日之间发布，升级前请看更新日志。',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'SuperLocalMemory是什么',
        content: [
          '**SuperLocalMemory（命令名 `slm`）是多个智能体经由 MCP 或命令行共用的长期记忆。** README 列出 Claude Code、Codex、Cursor、VS Code Copilot、Antigravity 和 Hermes，并提供 LangChain、LlamaIndex 等框架适配器。',
          '默认的 A 模式使用规则和一个小型本地嵌入模型（nomic-embed-text）。B 模式通过 Ollama（默认 Gemma 3 4B）或任意 OpenAI 兼容的本地服务器加入语言模型。C 模式会把查询和记忆文本发给你选定的服务商。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**需要在终端里安装，没有桌面安装程序。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'npm',
            '获取方式': '`npm install -g superlocalmemory`，再运行 `slm setup` 和 `slm connect claude-code`',
          },
          {
            '项目': 'pip / uv',
            '获取方式': '`pipx install superlocalmemory` 或 `uv tool install superlocalmemory`',
          },
          {
            '项目': '官网',
            '获取方式': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub 仓库](https://github.com/qualixar/superlocalmemory)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'README 还提供一个自带 Python 的 macOS 与 Linux 安装脚本。运行前请先读一遍脚本。',
      },
      features: {
        id: 'key-features',
        title: '来源中确认的功能',
        content: [
          '**以下均出自 README，本文未做测试。**',
        ],
        items: [
          '**三档回答。** 检索返回有依据的答案、带标注的最接近记忆，或直接说明没有相关内容。',
          '**经验教训。** 你对某个智能体的纠正，会在智能体重复该操作前再次出现。',
          '**可撤销导入。** ChatGPT 与 Claude 导出文件、Mem0、Letta 文件以及 AGENTS.md 等 Markdown 可预览、导入并回滚。',
          '**治理功能。** 角色、工作区、删除和哈希链审计记录；项目说明这些用于辅助合规，并非认证。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**2026年10月15日生效的[隐私政策](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)称，记忆保存在 `~/.superlocalmemory` 下的数据库中。** Qualixar 表示没有运营任何接收这些记忆的服务。',
          '只有使用可选功能时数据才会外传：在线答案检查 Jev、C 模式或远程模型、备份到 GitHub 或 Google Drive 的加密文件、智能体网络，以及供 ChatGPT 等应用访问的网页接入。此时适用相应服务商的条款。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方声明。源代码公开，但 PromptQuorum 未做审计，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**在多个智能体间切换的开发者**，希望本机只保留一份记忆。',
          '**重视隐私的用户**，熟悉终端，并愿意先检查设置。',
          '**可以接受 AGPL 的团队**；嵌入闭源产品需要商业许可。',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '我们未能核实的内容',
        items: [
          '**准确度。** 项目公布的 LoCoMo 跑分为：A 模式由 GPT-4.1-mini 撰写答案时 74.8%，完全不用语言模型时 60.4%。PromptQuorum 未复现。',
          '**速度和内存占用**取决于硬件，未核实。',
          '截至 2026年12月25日仍有**未关闭的用户报告**，例如[无法重试的失败条目](https://github.com/qualixar/superlocalmemory/issues/325)和 [4.2.13 在 Windows 上超时](https://github.com/qualixar/superlocalmemory/issues/319)；后续版本是否修复未核实。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Mem0](/zh/power-local-llm/mem0-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '代码免费（Apache-2.0）／托管版收费',
            '主要区别': '适合自建智能体；默认调用 OpenAI',
          },
          {
            '应用': '[Basic Memory](/zh/power-local-llm/basic-memory-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '价格／许可证': '本地免费（AGPL-3.0）／云版收费',
            '主要区别': '适合想用可读 Markdown 保存记忆的人',
          },
          {
            '应用': '[agentmemory](/zh/power-local-llm/agentmemory-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费（Apache-2.0）',
            '主要区别': '面向编程智能体的更简单记忆服务器',
          },
        ],
        note: '选择前请查看各项目页面；本文未做横向测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '怎样关闭随机漏掉记忆？',
            a: '运行 `slm measurement off`，或在设置中关闭“Help SLM measure what works”；`slm measurement status` 可查看状态。',
          },
          {
            q: '不装 Ollama、没有 API 密钥能用吗？',
            a: '可以。A 模式不使用语言模型，只在本地运行嵌入模型。',
          },
          {
            q: '网页版 ChatGPT 能用吗？',
            a: '可通过可选的网页接入功能，选择只读或读写。此时工具调用会从网页应用发到你的电脑。',
          },
          {
            q: '能全部删除吗？',
            a: '政策列出 `slm gdpr export`、`slm gdpr erase`、`slm forget`，或直接删除数据文件夹。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'SuperLocalMemory 是一个文档详尽的本地记忆系统，对哪些数据会离开电脑交代得很清楚。安装前最需要决定的是自我测量：它默认开启，会改变智能体收到的部分内容。它适合习惯终端、同时使用多个智能体的人；想要轻量工具或图形安装程序的话，应另寻选择。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — 功能、安装、测量、平台；2026年12月25日阅读',
          '[隐私政策，2026年10月15日生效](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[模式说明页面](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — 2026年12月22日发布',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — 运营者与所在国家',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Mem0 Review](/zh/power-local-llm/mem0-review) — 给自建智能体用的记忆库。',
          '[Basic Memory Review](/zh/power-local-llm/basic-memory-review) — 以 Markdown 文件保存的记忆。',
          '[agentmemory Review](/zh/power-local-llm/agentmemory-review) — 面向编程智能体的本地记忆服务器。',
          '[本地 LLM 软件目录](/zh/directory)——更多本地 AI 工具。',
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
    title: 'مراجعة SuperLocalMemory: اختبار عشوائي مفعّل افتراضياً',
    seoTitle: 'مراجعة SuperLocalMemory: اختبار عشوائي مفعّل تلقائياً',
    intro: 'SuperLocalMemory طبقة ذاكرة مفتوحة المصدر لوكلاء الذكاء الاصطناعي تعمل على جهازك، يطوّرها Varun Pratap Bhardwaj باسم Qualixar. تتناول هذه المراجعة الإصدار 4.2.46 الصادر في 22 ديسمبر 2026، وتستند إلى [ملف README للمشروع](https://github.com/qualixar/superlocalmemory) وسياسة الخصوصية والموقع الرسمي، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'مراجعة SuperLocalMemory: ذاكرة محلية لوكلاء الذكاء الاصطناعي عبر MCP. تحذف ذكرى عشوائياً بشكل افتراضي لقياس أثرها. الأوضاع والحدود والبيانات.',
    twitterDescription: 'مراجعة SuperLocalMemory: ذاكرة محلية للوكلاء مع قياس ذاتي مفعّل افتراضياً وطريقة إيقافه.',
    audience: 'المطورون ومستخدمو الوكلاء الذين يريدون ذاكرة على أجهزتهم ويريدون معرفة سلوكها الافتراضي قبل ربطها.',
    readTime: '6 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SuperLocalMemory',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      'ذاكرة محلية لوكلاء الذكاء الاصطناعي',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يمنح SuperLocalMemory وكلاء البرمجة ومساعدي المحادثة ذاكرة طويلة المدى مشتركة محفوظة على جهازك.** **ويقيس افتراضياً أيضاً مدى فائدة الذاكرة: ففي نحو مرة من كل 10 بدايات جلسة تُحجب ذكرى واحدة عشوائياً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل SuperLocalMemory ذكرياتك إلى أي جهة؟',
        answer: 'يقول المشروع إنه لا يفعل افتراضياً: تنص سياسة الخصوصية على أن البرنامج لا يرسل بيانات استخدام أو تقارير أعطال إلى Qualixar، وأن النص لا يغادر الجهاز إلا عبر ميزات تفعّلها أنت.',
        bullets: [
          'الاسترجاع الأساسي لا يحتاج إلى نموذج لغوي ولا مفتاح API.',
          'يعمل على أجهزة Mac بمعالج Apple Silicon وعلى Windows وLinux بمعمارية 64 بت.',
          'مجاني برخصة AGPL-3.0 مع ترخيص تجاري عند الطلب.',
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
        label: 'ما هو SuperLocalMemory؟',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات تؤكدها المصادر',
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
        anchor: 'not-verified',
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
        label: 'مقالات ذات صلة',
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
            text: 'SuperLocalMemory خادم ذاكرة MCP يحفظ ما يتعلمه وكلاؤك في قاعدة بيانات محلية ويعيده إليهم قبل المطالبات اللاحقة.',
          },
          {
            type: 'plain-terms',
            text: 'ينسى مساعدك كل شيء بين الجلسات؛ وهذا البرنامج يدوّن له ملاحظات على جهازك ويذكّره بها عند الحاجة.',
          },
        ],
        items: [
          'ثلاثة أوضاع: دون نموذج لغوي، أو بنموذج محلي، أو عبر مزود سحابي تختاره.',
          'يمكن إيقاف الاختبار الافتراضي بالأمر `slm measurement off`.',
          'الإصدار المفحوص 4.2.46 بتاريخ 22 ديسمبر 2026، لذا لا ينطبق تحذير المشاريع المتوقفة.',
          'لا يوجد تثبيت جاهز لأجهزة Mac بمعالج Intel ولا لنظام Windows بمعمارية 32 بت.',
          'المطوّر Varun Pratap Bhardwaj (Qualixar)، ويعرّف نفسه بأنه صاحب عمل فردي في الهند.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يشغّل PromptQuorum البرنامج. السلوك والسرعة وأرقام المقاييس أدناه هي أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**يغيّر ما يراه وكيلك.** بحسب README، تتبدّل أيضاً نتيجتان متجاورتان في نحو عملية استرجاع من كل 20. القواعد المثبّتة أو الدائمة لا تُحجب أبداً. والأمر `slm measurement off --receipts` يوقف السجلات المحلية أيضاً.',
          '**المتطلبات.** Node 18 أو أحدث لمسار npm، أو Python من 3.12 إلى 3.14 لمسار pip. تُنزَّل النماذج من Hugging Face عند أول استخدام.',
          '**الإضافات تستهلك الذاكرة.** البحث في الصور وملفات PDF يتطلب 16 GB من الذاكرة ونحو 1.5 GB من التنزيل. وعلى Apple Silicon يُثبَّت افتراضياً فاحص إجابات محلي بحجم نحو 1.1 GB، ويتخطاه `slm setup --no-laya`.',
          '**الإعداد يعدّل أدوات أخرى.** يضيف `slm connect` والإضافات إدخالات MCP وخطافات إلى وكيلك، وتسجّل الخطافات نشاط الجلسات والأدوات محلياً.',
          '**الإصدارات متتابعة بسرعة.** صدرت النسخ 4.2.43 إلى 4.2.46 بين 18 و22 ديسمبر 2026، فاقرأ سجل التغييرات قبل التحديث.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'ما هو SuperLocalMemory؟',
        content: [
          '**SuperLocalMemory (الأمر `slm`) ذاكرة طويلة المدى يتشاركها عدة وكلاء عبر MCP أو سطر الأوامر.** يذكر README‏ Claude Code وCodex وCursor وVS Code Copilot وAntigravity وHermes، إضافة إلى محوّلات لأطر مثل LangChain وLlamaIndex.',
          'الوضع A الافتراضي يعتمد على قواعد ونموذج تضمين محلي صغير (nomic-embed-text). ويضيف الوضع B نموذجاً لغوياً محلياً عبر Ollama، وافتراضيه Gemma 3 4B، أو أي خادم محلي متوافق مع OpenAI. أما الوضع C فيرسل الاستعلامات ونص الذاكرة إلى المزود الذي تختاره.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت من الطرفية، ولا يوجد مثبّت رسومي.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'npm',
            'طريقة الحصول': '`npm install -g superlocalmemory` ثم `slm setup` و`slm connect claude-code`',
          },
          {
            'الخيار': 'pip / uv',
            'طريقة الحصول': '`pipx install superlocalmemory` أو `uv tool install superlocalmemory`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/qualixar/superlocalmemory)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'يعرض README أيضاً سكربت shell لنظامي macOS وLinux يأتي بنسخة Python خاصة به. اقرأ أي سكربت قبل تشغيله.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل البنود مأخوذة من README ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**ثلاث درجات للإجابة.** يعيد الاسترجاع إجابة مدعومة، أو أقرب الذكريات مع وسمها، أو يصرّح بأنه لا يملك شيئاً.',
          '**الدروس.** يظهر تصحيحك لأحد الوكلاء مجدداً قبل أن يكرر وكيل الإجراء نفسه.',
          '**استيراد قابل للتراجع.** ملفات تصدير ChatGPT وClaude وMem0 وLetta وملفات Markdown مثل AGENTS.md: معاينة ثم استيراد ثم تراجع.',
          '**الحوكمة.** أدوار ومساحات عمل ومحو وسجل تدقيق متسلسل؛ ويقول المشروع إنها تدعم أعمال الامتثال وليست شهادة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تنص [سياسة الخصوصية](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md) السارية منذ 15 أكتوبر 2026 على أن الذكريات تبقى في قاعدة بيانات ضمن `~/.superlocalmemory`.** وتقول Qualixar إنها لا تشغّل خدمة تستقبلها.',
          'لا تغادر البيانات إلا مع ميزات اختيارية: فاحص الإجابات الشبكي Jev، أو الوضع C أو نموذج على جهاز آخر، أو النسخ الاحتياطي المشفّر إلى GitHub أو Google Drive، أو شبكة الوكلاء، أو الوصول من الويب لتطبيقات مثل ChatGPT. وعندها تسري شروط كل مزود.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع. الشيفرة منشورة، لكن PromptQuorum لم يدققها ولم يفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون المتنقلون بين عدة وكلاء** ويريدون ذاكرة واحدة على أجهزتهم.',
          '**المهتمون بالخصوصية** المرتاحون للطرفية والمستعدون لمراجعة الإعدادات أولاً.',
          '**الفرق التي تقبل AGPL**؛ أما المنتجات المغلقة التي تدمجه فتحتاج إلى الترخيص التجاري.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة.** يعلن المشروع 74.8% في مقياس LoCoMo في الوضع A حين يكتب GPT-4.1-mini الإجابات، و60.4% دون أي نموذج لغوي. لم يُعد PromptQuorum إنتاج أي منهما.',
          '**السرعة واستهلاك الذاكرة** على عتادك.',
          '**بلاغات مستخدمين مفتوحة** في 25 ديسمبر 2026، منها [إدخالات فاشلة لا يمكن إعادة محاولتها](https://github.com/qualixar/superlocalmemory/issues/325) و[انتهاء المهلة على Windows في 4.2.13](https://github.com/qualixar/superlocalmemory/issues/319)؛ ولم يُتحقق من إصلاحها لاحقاً.',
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
            'التطبيق': '[Mem0](/ar/power-local-llm/mem0-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'شيفرة مجانية (Apache-2.0) / استضافة مدفوعة',
            'الفرق الأساسي': 'أنسب لبناء وكيلك؛ يستدعي OpenAI افتراضياً',
          },
          {
            'التطبيق': '[Basic Memory](/ar/power-local-llm/basic-memory-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'السعر / الترخيص': 'محلي مجاني (AGPL-3.0) / سحابة مدفوعة',
            'الفرق الأساسي': 'أنسب إن أردت ذاكرة بملفات Markdown مقروءة',
          },
          {
            'التطبيق': '[agentmemory](/ar/power-local-llm/agentmemory-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني (Apache-2.0)',
            'الفرق الأساسي': 'خادم ذاكرة محلي أبسط لوكلاء البرمجة',
          },
        ],
        note: 'راجع صفحة كل مشروع قبل الاختيار؛ لم يُجرَ اختبار مقارن.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كيف أوقف الحجب العشوائي؟',
            a: 'بالأمر `slm measurement off` أو من الإعداد "Help SLM measure what works"، ويعرض `slm measurement status` الحالة.',
          },
          {
            q: 'هل يعمل دون Ollama ومفتاح API؟',
            a: 'نعم. الوضع A لا يستخدم نموذجاً لغوياً، وتعمل نماذج التضمين فقط محلياً.',
          },
          {
            q: 'هل يعمل مع ChatGPT في المتصفح؟',
            a: 'عبر ميزة الوصول من الويب الاختيارية، للقراءة فقط أو للقراءة والحفظ. وعندها تنتقل استدعاءات الأدوات من تطبيق الويب إلى جهازك.',
          },
          {
            q: 'هل يمكنني حذف كل شيء؟',
            a: 'تذكر السياسة `slm gdpr export` و`slm gdpr erase` و`slm forget` أو حذف مجلد البيانات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'SuperLocalMemory نظام ذاكرة محلي موثّق بالتفصيل، وفيه قائمة واضحة بشكل لافت لما يغادر جهازك. ما ينبغي حسمه قبل التثبيت هو القياس الذاتي، فهو مفعّل افتراضياً ويغيّر جزءاً مما يتلقاه وكيلك. يناسب مستخدمي الطرفية الذين يعملون بعدة وكلاء؛ أما من يريد أداة صغيرة أو مثبّتاً رسومياً فليبحث في مكان آخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — الميزات والتثبيت والقياس والمنصات؛ قُرئ في 25 ديسمبر 2026',
          '[سياسة الخصوصية، سارية منذ 15 أكتوبر 2026](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[صفحة الأوضاع](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — إصدار 22 ديسمبر 2026',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — المشغّل وبلده',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Mem0 Review](/ar/power-local-llm/mem0-review) — مكتبة ذاكرة لوكيلك الخاص.',
          '[Basic Memory Review](/ar/power-local-llm/basic-memory-review) — ذاكرة محفوظة في ملفات Markdown.',
          '[agentmemory Review](/ar/power-local-llm/agentmemory-review) — خادم ذاكرة محلي لوكلاء البرمجة.',
          '[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي.',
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
    title: 'SuperLocalMemory 리뷰: 무작위 기억 테스트가 기본으로 켜짐',
    seoTitle: 'SuperLocalMemory 리뷰: 무작위 테스트 기본 켜짐',
    intro: 'SuperLocalMemory는 내 컴퓨터에서 실행되는 AI 에이전트용 오픈소스 메모리 계층으로, Varun Pratap Bhardwaj가 Qualixar라는 이름으로 개발합니다. 이 리뷰는 2026년 12월 22일에 나온 4.2.46 버전을 대상으로, [프로젝트 README](https://github.com/qualixar/superlocalmemory)와 개인정보 처리방침, 공식 사이트를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'SuperLocalMemory 리뷰: MCP로 쓰는 AI 에이전트용 로컬 메모리. 기본 설정에서는 효과 측정을 위해 기억을 무작위로 뺍니다. 모드, 제한, 데이터 처리 정리.',
    twitterDescription: 'SuperLocalMemory 리뷰: 로컬 에이전트 메모리와 기본으로 켜진 자체 측정, 끄는 방법.',
    audience: '기억을 내 컴퓨터에 두고 싶고, 연결 전에 기본 동작을 알고 싶은 개발자와 에이전트 사용자.',
    readTime: '읽는 시간 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SuperLocalMemory 리뷰',
    targetKeywords: [
      'superlocalmemory',
      'superlocalmemory review',
      'superlocalmemory mcp',
      '로컬 AI 에이전트 메모리',
      'slm measurement off',
      'qualixar slm',
      'superlocalmemory ollama',
    ],
    current_models_mentioned: [
      'Gemma',
      'nomic-embed-text',
      'EmbeddingGemma',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**SuperLocalMemory는 코딩 에이전트와 챗 어시스턴트가 함께 쓰는 장기 기억을 내 컴퓨터에 저장합니다.** **기본 설정에서는 기억이 도움이 되는지도 측정하며, 세션 시작 약 10번 중 1번은 기억 하나를 무작위로 뺍니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SuperLocalMemory는 기억을 외부로 보내나요?',
        answer: '프로젝트에 따르면 기본적으로는 보내지 않습니다. 개인정보 처리방침은 사용 데이터나 오류 보고를 Qualixar에 보내지 않으며, 기억 텍스트는 사용자가 켠 기능을 통해서만 밖으로 나간다고 밝힙니다.',
        bullets: [
          '기본 검색에는 언어 모델도 API 키도 필요 없습니다.',
          'Apple Silicon Mac, 64비트 Windows와 64비트 Linux에서 동작합니다.',
          'AGPL-3.0으로 무료이며 상용 라이선스는 요청제입니다.',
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
        label: '설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'SuperLocalMemory란?',
        anchor: 'what-is-superlocalmemory',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처에서 확인한 기능',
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
        label: '확인하지 못한 사항',
        anchor: 'not-verified',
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
            text: 'SuperLocalMemory는 에이전트가 배운 내용을 로컬 데이터베이스에 저장했다가 이후 프롬프트 전에 돌려주는 MCP 메모리 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: '어시스턴트는 세션이 바뀌면 모두 잊습니다. 이 프로그램은 내 컴퓨터에 메모를 남기고 필요할 때 알려 줍니다.',
          },
        ],
        items: [
          '세 가지 모드: 언어 모델 없이, 로컬 모델로, 또는 원하는 클라우드 업체로.',
          '기본으로 켜진 테스트는 `slm measurement off`로 끌 수 있습니다.',
          '확인한 버전은 2026년 12월 22일의 4.2.46이며, 업데이트 중단 경고 대상이 아닙니다.',
          'Intel Mac과 32비트 Windows용 사전 빌드 설치는 없습니다.',
          '개발자 Varun Pratap Bhardwaj(Qualixar)는 인도의 개인사업자라고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 SuperLocalMemory를 실행하지 않았습니다. 동작, 속도, 벤치마크 수치는 개발자의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에 확인할 점',
        items: [
          '**에이전트가 받는 내용이 달라집니다.** README에 따르면 검색 약 20번 중 1번은 인접한 결과 두 개의 순서도 바꿉니다. 고정하거나 상시 적용하는 규칙은 빠지지 않습니다. `slm measurement off --receipts`는 로컬 기록까지 중단합니다.',
          '**요구 사항.** npm 설치는 Node 18 이상, pip 설치는 Python 3.12~3.14가 필요합니다. 모델은 처음 사용할 때 Hugging Face에서 내려받습니다.',
          '**부가 기능은 메모리를 씁니다.** 이미지·PDF 검색에는 RAM 16GB와 약 1.5GB 다운로드가 필요합니다. Apple Silicon에는 약 1.1GB의 기기 내 답변 검사기가 기본 설치되며 `slm setup --no-laya`로 건너뜁니다.',
          '**설치가 다른 도구를 수정합니다.** `slm connect`와 플러그인은 에이전트에 MCP 항목과 훅을 추가하고, 훅은 세션과 도구 활동을 로컬에 기록합니다.',
          '**버전이 빠르게 올라갑니다.** 4.2.43부터 4.2.46까지 2026년 12월 18~22일에 나왔으니 업데이트 전에 변경 내역을 확인하세요.',
        ],
      },
      overview: {
        id: 'what-is-superlocalmemory',
        title: 'SuperLocalMemory란?',
        content: [
          '**SuperLocalMemory(명령어 `slm`)는 여러 에이전트가 MCP나 명령줄로 함께 쓰는 장기 기억입니다.** README는 Claude Code, Codex, Cursor, VS Code Copilot, Antigravity, Hermes와 LangChain, LlamaIndex용 어댑터를 소개합니다.',
          '기본 모드 A는 규칙과 작은 로컬 임베딩 모델(nomic-embed-text)을 씁니다. 모드 B는 Ollama(기본 Gemma 3 4B)나 OpenAI 호환 로컬 서버로 언어 모델을 더합니다. 모드 C는 질의와 기억 텍스트를 선택한 업체로 보냅니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**터미널에서 설치하며 데스크톱 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'npm',
            '설치 방법': '`npm install -g superlocalmemory` 후 `slm setup`, `slm connect claude-code`',
          },
          {
            '항목': 'pip / uv',
            '설치 방법': '`pipx install superlocalmemory` 또는 `uv tool install superlocalmemory`',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[superlocalmemory.com](https://www.superlocalmemory.com)',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GitHub 저장소](https://github.com/qualixar/superlocalmemory)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '[PRIVACY.md](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          },
        ],
        note: 'README는 Python을 함께 설치하는 macOS·Linux용 셸 스크립트도 제공합니다. 실행 전에 스크립트를 읽어 보세요.',
      },
      features: {
        id: 'key-features',
        title: '출처에서 확인한 기능',
        content: [
          '**모두 README의 설명이며 여기서는 테스트하지 않았습니다.**',
        ],
        items: [
          '**세 단계 답변.** 근거 있는 답, 표시가 붙은 가장 가까운 기억, 또는 해당 내용이 없다는 말 중 하나를 돌려줍니다.',
          '**교훈 기능.** 한 에이전트에 준 정정이 같은 동작을 반복하기 전에 다시 나타납니다.',
          '**되돌릴 수 있는 가져오기.** ChatGPT·Claude 내보내기, Mem0, Letta 파일, AGENTS.md 같은 Markdown을 미리 보고 가져온 뒤 되돌릴 수 있습니다.',
          '**거버넌스.** 역할, 작업 공간, 삭제, 해시로 연결한 감사 기록을 제공합니다. 규정 준수를 돕는 기능이며 인증은 아니라고 설명합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**2026년 10월 15일부터 적용되는 [개인정보 처리방침](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)은 기억이 `~/.superlocalmemory` 아래 데이터베이스에 남는다고 밝힙니다.** Qualixar는 이를 받는 서비스를 운영하지 않는다고 합니다.',
          '선택 기능을 쓸 때만 데이터가 나갑니다. 온라인 답변 검사 Jev, 모드 C나 원격 모델, GitHub·Google Drive 암호화 백업, 에이전트 메시, ChatGPT 같은 앱을 위한 웹 접근이 해당됩니다. 이때는 각 업체의 약관이 적용됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 설명입니다. 소스는 공개되어 있지만 PromptQuorum은 감사하거나 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**여러 에이전트를 번갈아 쓰는 개발자** 중 기억을 내 컴퓨터 한곳에 두려는 사람.',
          '**개인정보를 중시하는 사용자** 중 터미널에 익숙하고 설정을 먼저 확인할 사람.',
          '**AGPL 사용이 가능한 팀.** 비공개 제품에 넣으려면 상용 라이선스가 필요합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        items: [
          '**정확도.** 프로젝트는 LoCoMo 벤치마크에서 GPT-4.1-mini가 답을 작성하는 모드 A는 74.8%, 언어 모델 없이는 60.4%라고 밝힙니다. PromptQuorum은 재현하지 않았습니다.',
          '**속도와 메모리 사용량**은 하드웨어에 따라 다르며 확인하지 않았습니다.',
          '2026년 12월 25일 기준 **열려 있는 사용자 보고**로 [재시도할 수 없는 실패 항목](https://github.com/qualixar/superlocalmemory/issues/325)과 [4.2.13의 Windows 시간 초과](https://github.com/qualixar/superlocalmemory/issues/319)가 있습니다. 이후 버전의 수정 여부는 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '지원 환경',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Mem0](/ko/power-local-llm/mem0-review)',
            '지원 환경': 'Mac, Windows, Linux',
            '가격 / 라이선스': '코드 무료(Apache-2.0) / 호스팅 유료',
            '주요 차이': '직접 에이전트를 만들 때. 기본값은 OpenAI',
          },
          {
            '앱': '[Basic Memory](/ko/power-local-llm/basic-memory-review)',
            '지원 환경': 'Mac, Windows, Linux, 웹',
            '가격 / 라이선스': '로컬 무료(AGPL-3.0) / 클라우드 유료',
            '주요 차이': '읽을 수 있는 Markdown 기억을 원할 때',
          },
          {
            '앱': '[agentmemory](/ko/power-local-llm/agentmemory-review)',
            '지원 환경': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료(Apache-2.0)',
            '주요 차이': '코딩 에이전트용 더 단순한 로컬 서버',
          },
        ],
        note: '선택 전에 각 프로젝트 페이지를 확인하세요. 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무작위 제외를 끄려면?',
            a: '`slm measurement off`를 실행하거나 설정의 "Help SLM measure what works"를 끕니다. 상태는 `slm measurement status`로 확인합니다.',
          },
          {
            q: 'Ollama와 API 키 없이 되나요?',
            a: '됩니다. 모드 A는 언어 모델을 쓰지 않고 임베딩 모델만 로컬에서 실행합니다.',
          },
          {
            q: '브라우저의 ChatGPT에서도 쓸 수 있나요?',
            a: '선택 기능인 웹 접근으로 읽기 전용 또는 읽기·저장을 고를 수 있습니다. 이때 도구 호출은 웹 앱에서 내 컴퓨터로 전달됩니다.',
          },
          {
            q: '전부 삭제할 수 있나요?',
            a: '처리방침은 `slm gdpr export`, `slm gdpr erase`, `slm forget` 또는 데이터 폴더 삭제를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'SuperLocalMemory는 문서가 충실한 로컬 메모리 시스템으로, 무엇이 컴퓨터 밖으로 나가는지 분명하게 정리해 둡니다. 설치 전에 결정할 점은 자체 측정입니다. 기본으로 켜져 있고 에이전트가 받는 내용 일부를 바꿉니다. 여러 에이전트를 쓰는 터미널 사용자에게 맞으며, 가벼운 도구나 그래픽 설치를 원하면 다른 선택이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/qualixar/superlocalmemory) — 기능, 설치, 측정, 지원 환경. 2026년 12월 25일 확인',
          '[개인정보 처리방침, 2026년 10월 15일 적용](https://github.com/qualixar/superlocalmemory/blob/main/PRIVACY.md)',
          '[모드 안내 페이지](https://www.superlocalmemory.com/modes)',
          '[v4.2.46](https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46) — 2026년 12월 22일 릴리스',
          '[qualixar.com/privacy](https://qualixar.com/privacy) — 운영자와 국가',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Mem0 Review](/ko/power-local-llm/mem0-review) — 직접 만드는 에이전트용 메모리 라이브러리.',
          '[Basic Memory Review](/ko/power-local-llm/basic-memory-review) — Markdown 파일로 남기는 기억.',
          '[agentmemory Review](/ko/power-local-llm/agentmemory-review) — 코딩 에이전트용 로컬 메모리 서버.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
