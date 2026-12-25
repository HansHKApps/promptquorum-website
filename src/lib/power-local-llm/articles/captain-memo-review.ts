// Captain Memo Review: shared local memory for coding agents
// Slug: captain-memo-review
// Sources (all read 2026-12-25, no hands-on testing): captain-memo.ispcq.com, github.com/kalinbogatzevski/captain-memo
// (README, PRIVACY.md dated 2026-12-11, LICENSE, release v1.0.2 / CHANGELOG, GitHub API).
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
    originalSource: 'https://captain-memo.ispcq.com/',
    nugget: {
      angle: 'some defaults use cloud services',
      fact: 'With no summarizer set and a Claude Code login present the worker uses claude-oauth, and a headless install with no embedder flag picks hosted Voyage AI, so text leaves the machine unless these are changed.',
      sourceUrl: 'https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md',
      readDate: '2026-12-25',
    },
    title: 'Captain Memo Review: Some Defaults Use Cloud Services',
    seoTitle: 'Captain Memo Review: Some Defaults Use Cloud Services',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) is an Apache-2.0 memory layer that lets Claude Code, Codex, Gemini CLI, Cursor and other coding agents on one machine share notes, session summaries and skills. Kalin Bogatzevski builds it. This review rests on the project site, the README, the privacy policy and the release notes; PromptQuorum has not installed or tested it.',
    metaDescription: 'Captain Memo keeps a shared coding-agent memory on your machine, but some defaults send text to cloud services. What to change before you install it.',
    twitterDescription: 'Captain Memo: shared local memory for coding agents. Some default settings still send text to cloud services.',
    audience: 'Developers who run several coding agents and want shared memory, and need to know what leaves their computer with Captain Memo.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'captain memo review',
    targetKeywords: [
      'captain memo review',
      'captain memo claude code',
      'captain memo local memory',
      'captain memo privacy',
      'coding agent shared memory',
      'claude code memory plugin local',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo gives the coding agents on one computer a shared, searchable memory stored locally.** **The catch: depending on how you install it, the default summarizer and embedder are cloud services, so text leaves the machine unless you choose local ones.**',
    quickAnswerTop: {
      en: {
        question: 'Can Captain Memo run fully locally?',
        answer: 'Yes, according to its privacy policy and README: point the summarizer at a local OpenAI-compatible server such as Ollama, and use the local embedding sidecar or keyword-only search.',
        bullets: [
          'Open source under Apache-2.0; single-machine use is free with no account.',
          'Installed from a terminal and needs Bun 1.1.14 or later.',
          'Runs on Linux, macOS and Windows x64.',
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
        label: 'Before You Install Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Captain Memo?',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'Install and Requirements',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'data',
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
            text: 'Captain Memo is a local memory store that several AI coding tools read and write through MCP and hooks.',
          },
          {
            type: 'plain-terms',
            text: 'What one assistant learned about your project yesterday, another can find today.',
          },
        ],
        items: [
          'Latest release: 1.0.2, dated 24 December 2026, a security fix so that local tools reach the worker at 127.0.0.1 and not through a proxy.',
          'The installer wires up other AI tools it finds and pre-approves its own tools in several of them.',
          'A separate commercial relay, Captain Fleet, covers several machines.',
          'Maker: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review: PromptQuorum did not run Captain Memo, so retrieval quality, speed and resource use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Captain Memo',
        content: '**Read the privacy policy and choose the summarizer and embedder yourself.**',
        items: [
          'Cloud defaults: the [privacy policy](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) lists three cases in which data goes out unless you change them; details are under Data Flow.',
          'Other tools: the installer edits settings of the AI tools it detects; in opencode it also adds an agent that runs without asking for approval. Use the flag `--no-cross-ai` to skip this.',
          'Removal: a plain uninstall keeps the data folder (`--purge` deletes it) and does not undo those settings changes.',
          'Local embedder: the offline sidecar is not offered on macOS.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'What Is Captain Memo?',
        content: [
          '**Captain Memo runs a small worker on your computer with a SQLite database, a vector index and a keyword index.** Claude Code gets it as a plugin; Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains and the Claude Desktop app connect to the same MCP server, though capture and automatic recall differ by tool.',
          'Beyond notes it mirrors your installed skill files, keeps a list of idea and to-do items, and runs a work board that warns or blocks when two sessions touch the same file. The full description is in the [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Install and Requirements',
        content: [
          '**Installation happens in a terminal, with a wizard that asks which summarizer and embedder to use.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Install',
            Details: '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            Item: 'Runtime',
            Details: 'Bun 1.1.14 or later, plus git',
          },
          {
            Item: 'System',
            Details: 'Linux with systemd, macOS or Windows x64',
          },
          {
            Item: 'macOS extra',
            Details: '`brew install sqlite` is required',
          },
          {
            Item: 'Disk',
            Details: 'About 50 MB plus the memory corpus',
          },
          {
            Item: 'Local embedder',
            Details: 'Python 3.11+, 4 GB RAM, about 6 GB disk',
          },
          {
            Item: 'Price and licence',
            Details: 'Free, Apache-2.0',
          },
          {
            Item: 'Website',
            Details: '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            Item: 'Privacy policy',
            Details: '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            Item: 'Source code',
            Details: '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'Figures come from the requirements table in the [README](https://github.com/kalinbogatzevski/captain-memo#readme). Cloud summarizer options use your existing Claude, ChatGPT or Google login, or an API key.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Data Flow and Privacy',
        content: [
          '**The [privacy policy](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) says the author runs no server, collects no telemetry or analytics, and that the stored memory stays on your machine.** What leaves it goes to the summarizer and embedder written in the configuration file.',
          'Three defaults send data: with no summarizer set, a present Claude Code login is used to summarize through Anthropic; a headless install without an embedder choice uses hosted Voyage AI; and a headless install without a summarizer choice picks the first logged-in option among Claude, Codex (OpenAI) and Antigravity (Google). Text sent to a hosted embedder is not redacted unless you switch that on. Memory recalled into a prompt also reaches that coding tool\'s own provider.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements from the project\'s own documents. PromptQuorum has not inspected its code paths or network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who switch between coding agents** and want one memory on their own machine.',
          '**People who need everything offline** can use it, if they set local models up deliberately and accept keyword-only search on macOS unless they run another local embedding server.',
          '**If you use only one agent** and want the least setup, a simpler tool may be enough.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / licence',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Claude-Mem](/power-local-llm/claude-mem-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / licence': 'Freemium / Apache-2.0',
            'Key difference': 'Memory plugin with optional paid cloud services',
          },
          {
            Tool: '[LongMemory](/power-local-llm/longmemory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / licence': 'Free / Apache-2.0',
            'Key difference': 'Self-hosted memory store for several AI tools',
          },
          {
            Tool: '[SpecStory](/power-local-llm/specstory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / licence': 'Freemium / Apache-2.0 CLI',
            'Key difference': 'Saves agent sessions as Markdown next to your code',
          },
        ],
        note: 'These were not tested against each other; check each project\'s own documentation before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Captain Memo free?',
            a: 'The project says one machine is free with everything included. [Captain Fleet](https://fleet.ispcq.com), which lets machines query each other, is a separate commercial product.',
          },
          {
            q: 'Does it search notes in other languages?',
            a: 'The README says the default search is multilingual, naming Bulgarian and English. Other languages were not checked here.',
          },
          {
            q: 'Can I turn off the work board blocking?',
            a: 'Yes: setting CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 in the AI tool\'s environment turns blocking into warnings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Captain Memo suits developers who juggle several coding agents and are comfortable configuring a local service. Before installing, decide where summaries and embeddings are computed, and check what the installer changes in your other tools. It reached version 1.0 recently, has one author, and none of its recall or speed claims was tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Captain Memo website](https://captain-memo.ispcq.com/): overview and install command.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): features, requirements and providers.',
          '[Privacy policy](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): data handling and defaults, dated 11 December 2026.',
          '[Release v1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): security fix, 24 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Claude-Mem Review](/power-local-llm/claude-mem-review): persistent memory for coding sessions.',
          '[LongMemory Review](/power-local-llm/longmemory-review): a self-hosted memory store.',
          '[SpecStory Review](/power-local-llm/specstory-review): coding sessions saved as files.',
          '[Local AI Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Captain Memo Review: Some Defaults Use Cloud Services',
      description: 'Captain Memo keeps a shared coding-agent memory on your machine, but some defaults send text to cloud services. What to change before you install it.',
      url: 'https://www.promptquorum.com/power-local-llm/captain-memo-review',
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
        audienceType: 'Developers who run several coding agents and want shared memory, and need to know what leaves their computer with Captain Memo.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Captain Memo',
        },
        {
          '@type': 'Thing',
          name: 'Coding agent memory',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/captain-memo-review',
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
          name: 'Captain Memo Review',
          item: 'https://www.promptquorum.com/power-local-llm/captain-memo-review',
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
    title: 'Captain Memo Test: Manche Voreinstellung nutzt Cloud',
    seoTitle: 'Captain Memo Test: Manche Voreinstellung nutzt Cloud',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) ist eine Gedächtnisschicht unter Apache-2.0, mit der Claude Code, Codex, Gemini CLI, Cursor und andere Coding-Agenten auf einem Rechner Notizen, Sitzungszusammenfassungen und Skills teilen. Entwickelt wird sie von Kalin Bogatzevski. Grundlage sind die Projektseite, das README, die Datenschutzerklärung und die Versionshinweise; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Captain Memo legt ein gemeinsames Agenten-Gedächtnis lokal ab, doch manche Voreinstellungen senden Text an Cloud-Dienste. Was vorher zu ändern ist.',
    twitterDescription: 'Captain Memo: gemeinsames lokales Gedächtnis für Coding-Agenten. Manche Voreinstellungen senden trotzdem Text in die Cloud.',
    audience: 'Entwickler, die mehrere Coding-Agenten nutzen, ein gemeinsames Gedächtnis wollen und wissen müssen, was bei Captain Memo den Rechner verlässt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'captain memo test',
    targetKeywords: [
      'captain memo test',
      'captain memo claude code',
      'captain memo lokales gedächtnis',
      'captain memo datenschutz',
      'gemeinsames gedächtnis coding agenten',
      'claude code gedächtnis plugin lokal',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo gibt den Coding-Agenten eines Rechners ein gemeinsames, durchsuchbares Gedächtnis, das lokal gespeichert wird.** **Der Haken: Je nach Installationsweg sind Zusammenfasser und Embedder standardmäßig Cloud-Dienste, Text verlässt den Rechner also, wenn Sie keine lokalen wählen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Captain Memo vollständig lokal laufen?',
        answer: 'Ja, laut Datenschutzerklärung und README: Richten Sie den Zusammenfasser auf einen lokalen OpenAI-kompatiblen Server wie Ollama und nutzen Sie den lokalen Embedding-Dienst oder die reine Stichwortsuche.',
        bullets: [
          'Quelloffen unter Apache-2.0; auf einem Rechner kostenlos und ohne Konto.',
          'Wird im Terminal installiert und braucht Bun ab 1.1.14.',
          'Läuft unter Linux, macOS und Windows x64.',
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
        label: 'Vor der Installation von Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Captain Memo?',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'Installation und Voraussetzungen',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'data',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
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
            text: 'Captain Memo ist ein lokaler Gedächtnisspeicher, den mehrere KI-Coding-Werkzeuge über MCP und Hooks lesen und beschreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Was ein Assistent gestern über Ihr Projekt gelernt hat, findet heute ein anderer.',
          },
        ],
        items: [
          'Neuestes Release: 1.0.2 vom 24. Dezember 2026, eine Sicherheitskorrektur, damit lokale Werkzeuge den Worker unter 127.0.0.1 und nicht über einen Proxy erreichen.',
          'Der Installer bindet gefundene KI-Werkzeuge ein und genehmigt in mehreren davon seine eigenen Tools vorab.',
          'Für mehrere Rechner gibt es mit Captain Fleet ein separates kommerzielles Relay.',
          'Autor: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierter Bericht: PromptQuorum hat Captain Memo nicht ausgeführt; Trefferqualität, Tempo und Ressourcenbedarf sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Captain Memo',
        content: '**Lesen Sie die Datenschutzerklärung und wählen Sie Zusammenfasser und Embedder selbst.**',
        items: [
          'Cloud-Voreinstellungen: Die [Datenschutzerklärung](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) nennt drei Fälle, in denen Daten hinausgehen, wenn Sie nichts ändern; Details unter Datenfluss.',
          'Andere Werkzeuge: Der Installer ändert Einstellungen erkannter KI-Tools; in opencode legt er zusätzlich einen Agenten an, der ohne Rückfrage arbeitet. Mit `--no-cross-ai` überspringen Sie das.',
          'Entfernen: Die einfache Deinstallation behält den Datenordner (`--purge` löscht ihn) und macht diese Einstellungsänderungen nicht rückgängig.',
          'Lokaler Embedder: Der Offline-Dienst wird unter macOS nicht angeboten.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'Was ist Captain Memo?',
        content: [
          '**Captain Memo betreibt auf Ihrem Rechner einen kleinen Hintergrunddienst mit SQLite-Datenbank, Vektor- und Stichwortindex.** Claude Code erhält ihn als Plugin; Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains und die Claude-Desktop-App nutzen denselben MCP-Server, wobei Erfassung und automatischer Abruf je nach Werkzeug abweichen.',
          'Neben Notizen spiegelt er installierte Skill-Dateien, führt eine Liste für Ideen und Aufgaben und ein Arbeitsbrett, das warnt oder blockiert, wenn zwei Sitzungen dieselbe Datei anfassen. Die ganze Beschreibung steht im [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Installation und Voraussetzungen',
        content: [
          '**Installiert wird im Terminal; ein Assistent fragt, welcher Zusammenfasser und welcher Embedder genutzt werden sollen.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Installation',
            Angaben: '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            Punkt: 'Laufzeit',
            Angaben: 'Bun ab 1.1.14 sowie git',
          },
          {
            Punkt: 'System',
            Angaben: 'Linux mit systemd, macOS oder Windows x64',
          },
          {
            Punkt: 'Zusatz für macOS',
            Angaben: '`brew install sqlite` ist nötig',
          },
          {
            Punkt: 'Speicherplatz',
            Angaben: 'etwa 50 MB plus Gedächtnisbestand',
          },
          {
            Punkt: 'Lokaler Embedder',
            Angaben: 'Python 3.11+, 4 GB RAM, rund 6 GB Speicher',
          },
          {
            Punkt: 'Preis und Lizenz',
            Angaben: 'kostenlos, Apache-2.0',
          },
          {
            Punkt: 'Website',
            Angaben: '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            Punkt: 'Datenschutz',
            Angaben: '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'Die Angaben stammen aus der Anforderungstabelle im [README](https://github.com/kalinbogatzevski/captain-memo#readme). Cloud-Zusammenfasser nutzen Ihre vorhandene Claude-, ChatGPT- oder Google-Anmeldung oder einen API-Schlüssel.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) betreibt der Autor keinen Server, erhebt keine Telemetrie oder Analysen, und das gespeicherte Gedächtnis bleibt auf Ihrem Rechner.** Hinaus geht, was an den in der Konfiguration eingetragenen Zusammenfasser und Embedder gesendet wird.',
          'Drei Voreinstellungen senden Daten: Ohne eingestellten Zusammenfasser wird eine vorhandene Claude-Code-Anmeldung genutzt, also über Anthropic zusammengefasst; eine unbeaufsichtigte Installation ohne Embedder-Wahl nimmt das gehostete Voyage AI; ohne Zusammenfasser-Wahl wählt sie die erste angemeldete Option aus Claude, Codex (OpenAI) und Antigravity (Google). Text an einen gehosteten Embedder wird nur geschwärzt, wenn Sie das einschalten. In Prompts eingefügte Erinnerungen erreichen außerdem den Anbieter des jeweiligen Coding-Werkzeugs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben aus den Dokumenten des Projekts. PromptQuorum hat weder Codepfade noch Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die zwischen Coding-Agenten wechseln** und ein Gedächtnis auf dem eigenen Rechner wollen.',
          '**Wer alles offline braucht**, kann es einsetzen, sofern lokale Modelle bewusst eingerichtet werden und unter macOS ohne eigenen Embedding-Server nur die Stichwortsuche bleibt.',
          '**Wer nur einen Agenten nutzt** und wenig einrichten will, kommt womöglich mit einem einfacheren Werkzeug aus.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtiger Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[Claude-Mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wichtiger Unterschied': 'Gedächtnis-Plugin mit optionalen Cloud-Diensten gegen Geld',
          },
          {
            Werkzeug: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'kostenlos / Apache-2.0',
            'Wichtiger Unterschied': 'Selbst gehosteter Speicher für mehrere KI-Tools',
          },
          {
            Werkzeug: '[SpecStory](/de/power-local-llm/specstory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0-CLI',
            'Wichtiger Unterschied': 'Sichert Agentensitzungen als Markdown neben dem Code',
          },
        ],
        note: 'Diese Werkzeuge wurden nicht gegeneinander getestet; prüfen Sie die jeweilige Dokumentation.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Captain Memo kostenlos?',
            a: 'Laut Projekt ist ein Rechner kostenlos und ohne Einschränkungen. [Captain Fleet](https://fleet.ispcq.com), das Rechner untereinander abfragen lässt, ist ein separates kommerzielles Produkt.',
          },
          {
            q: 'Findet die Suche Notizen in anderen Sprachen?',
            a: 'Laut README ist die Standardsuche mehrsprachig, genannt werden Bulgarisch und Englisch. Andere Sprachen wurden hier nicht geprüft.',
          },
          {
            q: 'Lässt sich die Blockade im Arbeitsbrett abschalten?',
            a: 'Ja: CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 in der Umgebung des KI-Werkzeugs macht aus Blockaden Warnungen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Captain Memo passt zu Entwicklern, die mehrere Coding-Agenten jonglieren und einen lokalen Dienst einrichten können. Legen Sie vor der Installation fest, wo Zusammenfassungen und Embeddings berechnet werden, und prüfen Sie, was der Installer an anderen Werkzeugen ändert. Version 1.0 ist jung, es gibt einen Autor, und weder Abruf- noch Tempoangaben wurden hier getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Captain Memo](https://captain-memo.ispcq.com/): Überblick und Installationsbefehl.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): Funktionen, Voraussetzungen und Anbieter.',
          '[Datenschutzerklärung](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): Umgang mit Daten und Voreinstellungen, Stand 11. Dezember 2026.',
          '[Release v1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): Sicherheitskorrektur, 24. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Claude-Mem im Test](/de/power-local-llm/claude-mem-review): dauerhaftes Gedächtnis für Coding-Sitzungen.',
          '[LongMemory im Test](/de/power-local-llm/longmemory-review): selbst gehosteter Gedächtnisspeicher.',
          '[SpecStory im Test](/de/power-local-llm/specstory-review): Sitzungen als Dateien sichern.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog lokaler KI-Werkzeuge.',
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
    title: 'Test Captain Memo : certains réglages vont au cloud',
    seoTitle: 'Test Captain Memo : certains réglages vont au cloud',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) est une couche de mémoire sous licence Apache-2.0 qui permet à Claude Code, Codex, Gemini CLI, Cursor et d’autres agents de code d’une même machine de partager notes, résumés de session et skills. Kalin Bogatzevski la développe. Ce test repose sur le site du projet, le README, la politique de confidentialité et les notes de version ; PromptQuorum ne l’a ni installée ni essayée.',
    metaDescription: 'Captain Memo garde la mémoire de vos agents de code en local, mais certains réglages par défaut envoient du texte au cloud. Quoi changer avant.',
    twitterDescription: 'Captain Memo : mémoire locale partagée entre agents de code. Certains réglages par défaut envoient quand même du texte au cloud.',
    audience: 'Développeurs qui utilisent plusieurs agents de code, veulent une mémoire commune et savoir ce qui quitte leur ordinateur avec Captain Memo.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test captain memo',
    targetKeywords: [
      'test captain memo',
      'captain memo claude code',
      'captain memo mémoire locale',
      'captain memo confidentialité',
      'mémoire partagée agents de code',
      'plugin mémoire claude code local',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo donne aux agents de code d’un ordinateur une mémoire commune, consultable et stockée en local.** **Le hic : selon la méthode d’installation, le résumeur et le moteur d’embeddings par défaut sont des services cloud ; du texte quitte donc la machine si vous n’en choisissez pas des locaux.**',
    quickAnswerTop: {
      fr: {
        question: 'Captain Memo peut-il fonctionner entièrement en local ?',
        answer: 'Oui, d’après la politique de confidentialité et le README : dirigez le résumeur vers un serveur local compatible OpenAI, par exemple Ollama, et utilisez le service d’embeddings local ou la recherche par mots-clés seule.',
        bullets: [
          'Open source sous Apache-2.0 ; gratuit sur une machine, sans compte.',
          'S’installe en ligne de commande et demande Bun 1.1.14 ou plus.',
          'Fonctionne sous Linux, macOS et Windows x64.',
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
        label: 'Avant d’installer Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Captain Memo ?',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'Installation et configuration',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'data',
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
            text: 'Captain Memo est une mémoire locale que plusieurs outils de code à IA lisent et alimentent via MCP et des hooks.',
          },
          {
            type: 'plain-terms',
            text: 'Ce qu’un assistant a appris hier sur votre projet, un autre le retrouve aujourd’hui.',
          },
        ],
        items: [
          'Dernière version : 1.0.2, datée du 24 décembre 2026, un correctif de sécurité pour que les outils locaux joignent le service sur 127.0.0.1 et sans passer par un proxy.',
          'L’installeur raccorde les outils d’IA détectés et préautorise ses propres outils dans plusieurs d’entre eux.',
          'Pour plusieurs machines, un relais commercial distinct, Captain Fleet, existe.',
          'Auteur : Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Test fondé sur les sources : PromptQuorum n’a pas exécuté Captain Memo ; qualité de recherche, vitesse et consommation ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Captain Memo',
        content: '**Lisez la politique de confidentialité et choisissez vous-même le résumeur et le moteur d’embeddings.**',
        items: [
          'Réglages cloud : la [politique de confidentialité](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) énumère trois cas où des données sortent si vous ne changez rien ; voir la partie sur les flux.',
          'Autres outils : l’installeur modifie les réglages des outils d’IA détectés ; dans opencode, il ajoute aussi un agent qui agit sans demander d’accord. L’option `--no-cross-ai` évite cela.',
          'Désinstallation : par défaut, elle conserve le dossier de données (`--purge` le supprime) et n’annule pas ces modifications.',
          'Embeddings locaux : le service hors ligne n’est pas proposé sur macOS.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'Qu’est-ce que Captain Memo ?',
        content: [
          '**Captain Memo fait tourner sur votre ordinateur un petit service avec une base SQLite, un index vectoriel et un index par mots-clés.** Claude Code l’installe en plugin ; Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains et l’application Claude Desktop partagent le même serveur MCP, avec une capture et un rappel automatique variables selon l’outil.',
          'Au-delà des notes, il reproduit vos fichiers de skills, tient une liste d’idées et de tâches et un tableau de travail qui avertit ou bloque quand deux sessions touchent le même fichier. La description complète est dans le [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Installation et configuration',
        content: [
          '**L’installation se fait dans un terminal, avec un assistant qui demande quel résumeur et quel moteur d’embeddings utiliser.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Installation',
            Détails: '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            'Élément': 'Environnement',
            Détails: 'Bun 1.1.14 ou plus, et git',
          },
          {
            'Élément': 'Système',
            Détails: 'Linux avec systemd, macOS ou Windows x64',
          },
          {
            'Élément': 'En plus sur macOS',
            Détails: '`brew install sqlite` est obligatoire',
          },
          {
            'Élément': 'Espace disque',
            Détails: 'environ 50 Mo, plus le corpus',
          },
          {
            'Élément': 'Embeddings locaux',
            Détails: 'Python 3.11+, 4 Go de RAM, environ 6 Go de disque',
          },
          {
            'Élément': 'Prix et licence',
            Détails: 'gratuit, Apache-2.0',
          },
          {
            'Élément': 'Site web',
            Détails: '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            'Élément': 'Confidentialité',
            Détails: '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            'Élément': 'Code source',
            Détails: '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'Ces chiffres viennent du tableau des prérequis du [README](https://github.com/kalinbogatzevski/captain-memo#readme). Les résumeurs cloud utilisent votre connexion Claude, ChatGPT ou Google existante, ou une clé d’API.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Flux de données et confidentialité',
        content: [
          '**La [politique de confidentialité](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) indique que l’auteur n’exploite aucun serveur, ne collecte ni télémétrie ni statistiques, et que la mémoire stockée reste sur votre machine.** Ce qui sort part vers le résumeur et le moteur d’embeddings inscrits dans le fichier de configuration.',
          'Trois réglages par défaut envoient des données : sans résumeur défini, une connexion Claude Code présente sert à résumer via Anthropic ; une installation sans interaction et sans choix d’embeddings prend Voyage AI hébergé ; sans choix de résumeur, elle retient la première option connectée parmi Claude, Codex (OpenAI) et Antigravity (Google). Le texte envoyé à un moteur d’embeddings hébergé n’est masqué que si vous l’activez. La mémoire réinjectée dans une requête parvient aussi au fournisseur de l’outil de code.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit des déclarations des documents du projet. PromptQuorum n’a inspecté ni le code ni le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les développeurs qui passent d’un agent de code à l’autre** et veulent une mémoire sur leur machine.',
          '**Pour un usage totalement hors ligne**, c’est possible à condition de configurer des modèles locaux et d’accepter, sur macOS sans serveur d’embeddings propre, la seule recherche par mots-clés.',
          '**Avec un seul agent** et peu d’envie de configurer, un outil plus simple peut suffire.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Claude-Mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'freemium / Apache-2.0',
            'Différence principale': 'Plugin de mémoire avec services cloud payants en option',
          },
          {
            Outil: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'gratuit / Apache-2.0',
            'Différence principale': 'Mémoire auto-hébergée pour plusieurs outils d’IA',
          },
          {
            Outil: '[SpecStory](/fr/power-local-llm/specstory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'freemium / CLI Apache-2.0',
            'Différence principale': 'Enregistre les sessions en Markdown près du code',
          },
        ],
        note: 'Ces outils n’ont pas été comparés entre eux ; consultez la documentation de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Captain Memo est-il gratuit ?',
            a: 'Le projet indique qu’une machine est gratuite et complète. [Captain Fleet](https://fleet.ispcq.com), qui permet à des machines de s’interroger, est un produit commercial distinct.',
          },
          {
            q: 'La recherche fonctionne-t-elle dans d’autres langues ?',
            a: 'Le README présente la recherche par défaut comme multilingue et cite le bulgare et l’anglais. Les autres langues n’ont pas été vérifiées ici.',
          },
          {
            q: 'Peut-on désactiver le blocage du tableau de travail ?',
            a: 'Oui : la variable CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 dans l’environnement de l’outil transforme les blocages en avertissements.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Captain Memo convient aux développeurs qui jonglent avec plusieurs agents de code et savent configurer un service local. Avant l’installation, décidez où sont calculés résumés et embeddings, et vérifiez ce que l’installeur modifie dans vos autres outils. La version 1.0 est récente, l’auteur est seul, et aucune promesse de rappel ou de vitesse n’a été testée ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Captain Memo](https://captain-memo.ispcq.com/) : présentation et commande d’installation.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme) : fonctions, prérequis et fournisseurs.',
          '[Politique de confidentialité](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) : données et réglages par défaut, datée du 11 décembre 2026.',
          '[Version 1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2) : correctif de sécurité, 24 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Claude-Mem](/fr/power-local-llm/claude-mem-review) : mémoire persistante des sessions de code.',
          '[Test de LongMemory](/fr/power-local-llm/longmemory-review) : mémoire auto-hébergée.',
          '[Test de SpecStory](/fr/power-local-llm/specstory-review) : sessions enregistrées en fichiers.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tout le catalogue d’outils d’IA locale.',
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
    title: 'Análisis de Captain Memo: ajustes que usan la nube',
    seoTitle: 'Análisis de Captain Memo: ajustes que usan la nube',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) es una capa de memoria con licencia Apache-2.0 que permite a Claude Code, Codex, Gemini CLI, Cursor y otros agentes de programación de un mismo equipo compartir notas, resúmenes de sesión y skills. La desarrolla Kalin Bogatzevski. Este análisis se basa en la web, el README, la política de privacidad y las notas de versión; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Captain Memo guarda en local la memoria de tus agentes de código, pero algunos ajustes por defecto envían texto a la nube. Qué cambiar antes.',
    twitterDescription: 'Captain Memo: memoria local compartida entre agentes de código. Algunos ajustes por defecto envían texto a la nube.',
    audience: 'Desarrolladores que usan varios agentes de código, quieren memoria compartida y saber qué sale de su equipo con Captain Memo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis captain memo',
    targetKeywords: [
      'análisis captain memo',
      'captain memo claude code',
      'captain memo memoria local',
      'captain memo privacidad',
      'memoria compartida agentes de código',
      'plugin de memoria claude code local',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo da a los agentes de programación de un equipo una memoria común, consultable y guardada en local.** **La pega: según cómo se instale, el resumidor y el motor de embeddings por defecto son servicios en la nube, así que sale texto del equipo si no eliges otros locales.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Captain Memo funcionar totalmente en local?',
        answer: 'Sí, según la política de privacidad y el README: apunta el resumidor a un servidor local compatible con OpenAI, como Ollama, y usa el servicio local de embeddings o la búsqueda solo por palabras clave.',
        bullets: [
          'Código abierto bajo Apache-2.0; gratis en un equipo y sin cuenta.',
          'Se instala desde la terminal y necesita Bun 1.1.14 o posterior.',
          'Funciona en Linux, macOS y Windows x64.',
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
        label: 'Antes de instalar Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Captain Memo?',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'Instalación y requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'data',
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
            text: 'Captain Memo es un almacén de memoria local que varias herramientas de programación con IA leen y alimentan mediante MCP y hooks.',
          },
          {
            type: 'plain-terms',
            text: 'Lo que un asistente aprendió ayer sobre tu proyecto, otro lo encuentra hoy.',
          },
        ],
        items: [
          'Última versión: 1.0.2, con fecha 24 de diciembre de 2026, una corrección de seguridad para que las herramientas locales lleguen al servicio por 127.0.0.1 y sin pasar por un proxy.',
          'El instalador conecta las herramientas de IA que detecta y preaprueba sus propias funciones en varias de ellas.',
          'Para varios equipos existe un relé comercial aparte, Captain Fleet.',
          'Autor: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes: PromptQuorum no ejecutó Captain Memo; la calidad de recuperación, la velocidad y el consumo no están evaluados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Captain Memo',
        content: '**Lee la política de privacidad y elige tú el resumidor y el motor de embeddings.**',
        items: [
          'Ajustes en la nube: la [política de privacidad](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) enumera tres casos en los que salen datos si no cambias nada; los detalles están en el apartado de flujo de datos.',
          'Otras herramientas: el instalador modifica la configuración de las herramientas de IA que detecta; en opencode añade además un agente que actúa sin pedir aprobación. La opción `--no-cross-ai` lo evita.',
          'Desinstalación: la normal conserva la carpeta de datos (`--purge` la borra) y no revierte esos cambios.',
          'Embeddings locales: el servicio sin conexión no se ofrece en macOS.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: '¿Qué es Captain Memo?',
        content: [
          '**Captain Memo ejecuta en tu equipo un pequeño servicio con una base SQLite, un índice vectorial y otro de palabras clave.** Claude Code lo recibe como plugin; Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains y la app Claude Desktop usan el mismo servidor MCP, aunque la captura y la recuperación automática varían según la herramienta.',
          'Además de notas, replica tus archivos de skills, guarda una lista de ideas y tareas y un tablero de trabajo que avisa o bloquea cuando dos sesiones tocan el mismo archivo. La descripción completa está en el [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalación y requisitos',
        content: [
          '**La instalación se hace en una terminal, con un asistente que pregunta qué resumidor y qué motor de embeddings usar.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Instalación',
            Detalles: '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            Elemento: 'Entorno',
            Detalles: 'Bun 1.1.14 o posterior y git',
          },
          {
            Elemento: 'Sistema',
            Detalles: 'Linux con systemd, macOS o Windows x64',
          },
          {
            Elemento: 'Extra en macOS',
            Detalles: '`brew install sqlite` es obligatorio',
          },
          {
            Elemento: 'Disco',
            Detalles: 'unos 50 MB más el corpus',
          },
          {
            Elemento: 'Embeddings locales',
            Detalles: 'Python 3.11+, 4 GB de RAM, unos 6 GB de disco',
          },
          {
            Elemento: 'Precio y licencia',
            Detalles: 'gratis, Apache-2.0',
          },
          {
            Elemento: 'Web',
            Detalles: '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            Elemento: 'Privacidad',
            Detalles: '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            Elemento: 'Código fuente',
            Detalles: '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'Las cifras salen de la tabla de requisitos del [README](https://github.com/kalinbogatzevski/captain-memo#readme). Los resumidores en la nube usan tu sesión de Claude, ChatGPT o Google, o una clave de API.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [política de privacidad](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) dice que el autor no tiene servidor, no recoge telemetría ni analíticas y que la memoria guardada se queda en tu equipo.** Lo que sale va al resumidor y al motor de embeddings indicados en el archivo de configuración.',
          'Tres ajustes por defecto envían datos: sin resumidor definido, se usa una sesión de Claude Code existente para resumir a través de Anthropic; una instalación desatendida sin elegir embeddings usa Voyage AI alojado; y sin elegir resumidor toma la primera opción con sesión entre Claude, Codex (OpenAI) y Antigravity (Google). El texto enviado a un motor alojado no se censura salvo que lo actives. La memoria insertada en una petición llega además al proveedor de la herramienta de código.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los documentos del proyecto. PromptQuorum no ha inspeccionado el código ni el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que alternan agentes de código** y quieren una memoria en su propio equipo.',
          '**Quien necesite todo sin conexión** puede usarlo si configura modelos locales y acepta, en macOS sin servidor propio de embeddings, solo la búsqueda por palabras clave.',
          '**Si usas un único agente** y quieres configurar poco, puede bastar algo más sencillo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            Herramienta: '[Claude-Mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'freemium / Apache-2.0',
            'Diferencia clave': 'Plugin de memoria con servicios en la nube de pago opcionales',
          },
          {
            Herramienta: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'gratis / Apache-2.0',
            'Diferencia clave': 'Memoria autoalojada para varias herramientas de IA',
          },
          {
            Herramienta: '[SpecStory](/es/power-local-llm/specstory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'freemium / CLI Apache-2.0',
            'Diferencia clave': 'Guarda las sesiones en Markdown junto al código',
          },
        ],
        note: 'No se han probado entre sí; consulta la documentación de cada proyecto antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Captain Memo es gratis?',
            a: 'El proyecto dice que un equipo es gratis y completo. [Captain Fleet](https://fleet.ispcq.com), que permite que los equipos se consulten, es un producto comercial aparte.',
          },
          {
            q: '¿Busca notas en otros idiomas?',
            a: 'El README describe la búsqueda por defecto como multilingüe y cita el búlgaro y el inglés. Aquí no se han comprobado otros idiomas.',
          },
          {
            q: '¿Se puede desactivar el bloqueo del tablero de trabajo?',
            a: 'Sí: CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 en el entorno de la herramienta convierte los bloqueos en avisos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Captain Memo encaja con desarrolladores que alternan varios agentes de código y saben configurar un servicio local. Antes de instalarlo, decide dónde se calculan resúmenes y embeddings y revisa qué cambia el instalador en tus otras herramientas. La versión 1.0 es reciente, hay un solo autor y aquí no se probaron las promesas de recuperación ni de velocidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Captain Memo](https://captain-memo.ispcq.com/): resumen y orden de instalación.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): funciones, requisitos y proveedores.',
          '[Política de privacidad](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): datos y ajustes por defecto, con fecha 11 de diciembre de 2026.',
          '[Versión 1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): corrección de seguridad, 24 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Claude-Mem](/es/power-local-llm/claude-mem-review): memoria persistente para sesiones de código.',
          '[Análisis de LongMemory](/es/power-local-llm/longmemory-review): memoria autoalojada.',
          '[Análisis de SpecStory](/es/power-local-llm/specstory-review): sesiones guardadas en archivos.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do Captain Memo: há padrões que usam a nuvem',
    seoTitle: 'Análise do Captain Memo: há padrões que usam a nuvem',
    intro: 'O [Captain Memo](https://captain-memo.ispcq.com/) é uma camada de memória sob licença Apache-2.0 que permite a Claude Code, Codex, Gemini CLI, Cursor e outros agentes de código de um mesmo computador compartilhar notas, resumos de sessão e skills. Quem desenvolve é Kalin Bogatzevski. Esta análise se baseia no site, no README, na política de privacidade e nas notas de versão; o PromptQuorum não instalou nem testou o software.',
    metaDescription: 'O Captain Memo guarda localmente a memória dos seus agentes de código, mas alguns padrões enviam texto para a nuvem. Veja o que mudar antes.',
    twitterDescription: 'Captain Memo: memória local compartilhada entre agentes de código. Alguns padrões ainda enviam texto para a nuvem.',
    audience: 'Desenvolvedores que usam vários agentes de código, querem memória compartilhada e saber o que sai do computador com o Captain Memo.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise captain memo',
    targetKeywords: [
      'análise captain memo',
      'captain memo claude code',
      'captain memo memória local',
      'captain memo privacidade',
      'memória compartilhada agentes de código',
      'plugin de memória claude code local',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**O Captain Memo dá aos agentes de código de um computador uma memória comum, pesquisável e armazenada localmente.** **O porém: dependendo de como for instalado, o resumidor e o motor de embeddings padrão são serviços em nuvem, então há texto saindo da máquina se você não escolher opções locais.**',
    quickAnswerTop: {
      pt: {
        question: 'O Captain Memo pode rodar totalmente local?',
        answer: 'Sim, segundo a política de privacidade e o README: aponte o resumidor para um servidor local compatível com OpenAI, como o Ollama, e use o serviço local de embeddings ou a busca só por palavras-chave.',
        bullets: [
          'Código aberto sob Apache-2.0; grátis em um computador e sem conta.',
          'Instala pelo terminal e exige Bun 1.1.14 ou mais novo.',
          'Roda em Linux, macOS e Windows x64.',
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
        label: 'Antes de instalar o Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Captain Memo?',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'Instalação e requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'data',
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
            text: 'O Captain Memo é um repositório de memória local que várias ferramentas de código com IA leem e alimentam via MCP e hooks.',
          },
          {
            type: 'plain-terms',
            text: 'O que um assistente aprendeu ontem sobre o seu projeto, outro encontra hoje.',
          },
        ],
        items: [
          'Versão mais recente: 1.0.2, datada de 24 de dezembro de 2026, uma correção de segurança para que as ferramentas locais acessem o serviço em 127.0.0.1 e sem passar por proxy.',
          'O instalador conecta as ferramentas de IA que encontra e pré-aprova as próprias funções em várias delas.',
          'Para vários computadores há um relay comercial separado, o Captain Fleet.',
          'Autor: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes: o PromptQuorum não executou o Captain Memo; qualidade de busca, velocidade e consumo não foram avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Captain Memo',
        content: '**Leia a política de privacidade e escolha você mesmo o resumidor e o motor de embeddings.**',
        items: [
          'Padrões em nuvem: a [política de privacidade](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) lista três casos em que dados saem se nada for alterado; os detalhes estão na seção de fluxo de dados.',
          'Outras ferramentas: o instalador altera configurações das ferramentas de IA detectadas; no opencode ainda cria um agente que age sem pedir aprovação. A opção `--no-cross-ai` evita isso.',
          'Remoção: a desinstalação simples mantém a pasta de dados (`--purge` a apaga) e não desfaz essas alterações.',
          'Embeddings locais: o serviço offline não é oferecido no macOS.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'O que é o Captain Memo?',
        content: [
          '**O Captain Memo mantém no seu computador um pequeno serviço com banco SQLite, índice vetorial e índice de palavras-chave.** O Claude Code o recebe como plugin; Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains e o app Claude Desktop usam o mesmo servidor MCP, com captura e recuperação automática diferentes em cada ferramenta.',
          'Além de notas, ele espelha seus arquivos de skills, guarda uma lista de ideias e tarefas e um quadro de trabalho que avisa ou bloqueia quando duas sessões mexem no mesmo arquivo. A descrição completa está no [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalação e requisitos',
        content: [
          '**A instalação é feita no terminal, com um assistente que pergunta qual resumidor e qual motor de embeddings usar.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Instalação',
            Detalhes: '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            Item: 'Ambiente',
            Detalhes: 'Bun 1.1.14 ou mais novo e git',
          },
          {
            Item: 'Sistema',
            Detalhes: 'Linux com systemd, macOS ou Windows x64',
          },
          {
            Item: 'Extra no macOS',
            Detalhes: '`brew install sqlite` é obrigatório',
          },
          {
            Item: 'Disco',
            Detalhes: 'cerca de 50 MB mais o acervo',
          },
          {
            Item: 'Embeddings locais',
            Detalhes: 'Python 3.11+, 4 GB de RAM, cerca de 6 GB de disco',
          },
          {
            Item: 'Preço e licença',
            Detalhes: 'grátis, Apache-2.0',
          },
          {
            Item: 'Site',
            Detalhes: '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            Item: 'Privacidade',
            Detalhes: '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'Os números vêm da tabela de requisitos do [README](https://github.com/kalinbogatzevski/captain-memo#readme). Os resumidores em nuvem usam seu login do Claude, ChatGPT ou Google, ou uma chave de API.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [política de privacidade](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) diz que o autor não mantém servidor, não coleta telemetria nem análises e que a memória armazenada fica no seu computador.** O que sai vai para o resumidor e o motor de embeddings definidos no arquivo de configuração.',
          'Três padrões enviam dados: sem resumidor definido, um login existente do Claude Code é usado para resumir via Anthropic; uma instalação sem interação e sem escolha de embeddings usa o Voyage AI hospedado; e sem escolha de resumidor ela pega a primeira opção logada entre Claude, Codex (OpenAI) e Antigravity (Google). O texto enviado a um motor hospedado não é mascarado, a menos que você ative. A memória inserida em um prompt também chega ao provedor da ferramenta de código.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações dos documentos do projeto. O PromptQuorum não inspecionou o código nem o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que alternam entre agentes de código** e querem a memória no próprio computador.',
          '**Quem precisa de tudo offline** pode usar, desde que configure modelos locais e aceite, no macOS sem servidor próprio de embeddings, apenas a busca por palavras-chave.',
          '**Se você usa um único agente** e quer pouca configuração, algo mais simples pode bastar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Claude-Mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'freemium / Apache-2.0',
            'Principal diferença': 'Plugin de memória com serviços pagos opcionais em nuvem',
          },
          {
            Ferramenta: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'grátis / Apache-2.0',
            'Principal diferença': 'Memória auto-hospedada para várias ferramentas de IA',
          },
          {
            Ferramenta: '[SpecStory](/pt/power-local-llm/specstory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'freemium / CLI Apache-2.0',
            'Principal diferença': 'Salva as sessões em Markdown junto do código',
          },
        ],
        note: 'Essas ferramentas não foram testadas entre si; consulte a documentação de cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Captain Memo é grátis?',
            a: 'O projeto afirma que um computador é grátis e completo. O [Captain Fleet](https://fleet.ispcq.com), que permite que máquinas se consultem, é um produto comercial separado.',
          },
          {
            q: 'Ele encontra notas em outros idiomas?',
            a: 'O README descreve a busca padrão como multilíngue e cita búlgaro e inglês. Outros idiomas não foram verificados aqui.',
          },
          {
            q: 'Dá para desligar o bloqueio do quadro de trabalho?',
            a: 'Sim: CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 no ambiente da ferramenta transforma os bloqueios em avisos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Captain Memo serve a desenvolvedores que lidam com vários agentes de código e sabem configurar um serviço local. Antes de instalar, decida onde resumos e embeddings serão calculados e veja o que o instalador altera nas outras ferramentas. A versão 1.0 é recente, há um único autor e nenhuma promessa de recuperação ou velocidade foi testada aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Captain Memo](https://captain-memo.ispcq.com/): visão geral e comando de instalação.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): recursos, requisitos e provedores.',
          '[Política de privacidade](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): dados e padrões, datada de 11 de dezembro de 2026.',
          '[Versão 1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): correção de segurança, 24 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Claude-Mem](/pt/power-local-llm/claude-mem-review): memória persistente para sessões de código.',
          '[Análise do LongMemory](/pt/power-local-llm/longmemory-review): memória auto-hospedada.',
          '[Análise do SpecStory](/pt/power-local-llm/specstory-review): sessões salvas em arquivos.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'Captain Memoレビュー：一部の初期設定はクラウド利用',
    seoTitle: 'Captain Memoレビュー：一部の初期設定はクラウド利用',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/)は、同じマシンのClaude Code、Codex、Gemini CLI、Cursorなどのコーディングエージェントが、メモ、セッション要約、スキルを共有できるApache-2.0の記憶レイヤーです。開発者はKalin Bogatzevski氏です。本レビューは公式サイト、README、プライバシーポリシー、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Captain Memoはコーディングエージェントの記憶をローカルに保存しますが、初期設定の一部は文章をクラウドへ送ります。導入前に変える点を解説します。',
    twitterDescription: 'Captain Memo：コーディングエージェント向けの共有ローカル記憶。一部の初期設定はクラウドへ文章を送ります。',
    audience: '複数のコーディングエージェントを使い、記憶を共有したい開発者で、Captain Memoが何を外部に送るかを知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'captain memo レビュー',
    targetKeywords: [
      'captain memo レビュー',
      'captain memo claude code',
      'captain memo ローカル 記憶',
      'captain memo プライバシー',
      'コーディングエージェント 記憶共有',
      'claude code メモリ プラグイン ローカル',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memoは、1台のPC上のコーディングエージェントに、ローカル保存の検索できる共有記憶を与えます。** **注意点は、導入方法によっては要約役と埋め込み役の初期値がクラウドサービスになり、ローカルを選ばないと文章が外に出ることです。**',
    quickAnswerTop: {
      ja: {
        question: 'Captain Memoは完全にローカルで動かせますか？',
        answer: 'プライバシーポリシーとREADMEによれば可能です。要約役をOllamaなどのローカルなOpenAI互換サーバーに向け、ローカル埋め込みサービスかキーワード検索のみを使います。',
        bullets: [
          'Apache-2.0のオープンソース。1台なら無料でアカウント不要。',
          'ターミナルから導入し、Bun 1.1.14以上が必要。',
          'Linux、macOS、Windows x64で動作。',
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
        label: 'Captain Memoを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Captain Memoとは',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'インストールと動作要件',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'data',
      },
      {
        label: 'どんな人向けか',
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
            text: 'Captain Memoは、複数のAIコーディングツールがMCPとフックを通じて読み書きするローカル記憶ストアです。',
          },
          {
            type: 'plain-terms',
            text: 'あるアシスタントが昨日あなたのプロジェクトで学んだことを、今日は別のアシスタントが引き出せます。',
          },
        ],
        items: [
          '最新版は2026年12月24日付の1.0.2で、ローカルのツールがプロキシを経由せず127.0.0.1でワーカーに接続するようにするセキュリティ修正です。',
          'インストーラーは検出したAIツールと接続し、いくつかのツールでは自身の機能をあらかじめ許可します。',
          '複数台向けには、別の商用中継サービスCaptain Fleetがあります。',
          '開発者：Kalin Bogatzevski氏。',
        ],
        callouts: [
          {
            type: 'note',
            text: '資料に基づくレビューです。PromptQuorumはCaptain Memoを実行しておらず、検索の質、速度、リソース使用量は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Captain Memoを入れる前に',
        content: '**プライバシーポリシーを読み、要約役と埋め込み役を自分で選んでください。**',
        items: [
          'クラウドの初期値：[プライバシーポリシー](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)は、変更しないとデータが外に出る3つの場合を挙げています。詳しくはデータの流れの項を参照してください。',
          '他のツール：インストーラーは検出したAIツールの設定を書き換え、opencodeには承認を求めずに動くエージェントも追加します。`--no-cross-ai`で省略できます。',
          '削除：通常のアンインストールではデータフォルダーが残り（`--purge`で削除）、これらの設定変更は元に戻りません。',
          'ローカル埋め込み：オフライン用サービスはmacOSでは提供されていません。',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'Captain Memoとは',
        content: [
          '**Captain Memoは、SQLiteデータベースとベクトル索引、キーワード索引を持つ小さな常駐プロセスをPCで動かします。** Claude Codeにはプラグインとして入り、Codex、Gemini CLI、Antigravity、goose、Cursor、opencode、Mistral Vibe、Kimi CLI、VS Code、JetBrains、Claude Desktopアプリも同じMCPサーバーを使います。ただし記録と自動呼び出しの範囲はツールごとに異なります。',
          'メモのほか、インストール済みのスキルファイルの複製、アイデアやTODOの一覧、2つのセッションが同じファイルに触れると警告またはブロックする作業ボードもあります。全体の説明は[README](https://github.com/kalinbogatzevski/captain-memo#readme)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'インストールと動作要件',
        content: [
          '**導入はターミナルで行い、ウィザードが要約役と埋め込み役を尋ねます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'インストール',
            '内容': '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            '項目': '実行環境',
            '内容': 'Bun 1.1.14以上とgit',
          },
          {
            '項目': 'OS',
            '内容': 'systemdのLinux、macOS、Windows x64',
          },
          {
            '項目': 'macOSの追加要件',
            '内容': '`brew install sqlite`が必須',
          },
          {
            '項目': 'ディスク',
            '内容': '約50MBと記憶データ分',
          },
          {
            '項目': 'ローカル埋め込み',
            '内容': 'Python 3.11以上、RAM 4GB、ディスク約6GB',
          },
          {
            '項目': '価格とライセンス',
            '内容': '無料、Apache-2.0',
          },
          {
            '項目': 'ウェブサイト',
            '内容': '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: '数値は[README](https://github.com/kalinbogatzevski/captain-memo#readme)の要件表によるものです。クラウドの要約役は、手元のClaude、ChatGPT、Googleのログイン、またはAPIキーを使います。',
      },
      dataPrivacy: {
        id: 'data',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)は、作者はサーバーを運営せず、テレメトリーや解析も収集せず、保存した記憶はPC内に残るとしています。** 外に出るのは、設定ファイルに書かれた要約役と埋め込み役に送る内容です。',
          'データを送る初期設定は3つあります。要約役が未設定だと、Claude Codeのログインがあればそれを使いAnthropicで要約します。埋め込みを指定しない非対話インストールはホスト型のVoyage AIを使います。要約役を指定しない非対話インストールは、Claude、Codex（OpenAI）、Antigravity（Google）のうち最初にログイン済みのものを選びます。ホスト型の埋め込みに送る文章は、有効化しない限り伏せ字になりません。プロンプトに差し込まれた記憶は、そのコーディングツールの提供元にも届きます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクトの文書の記述です。PromptQuorumはコードや通信を調査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'どんな人向けか',
        items: [
          '**複数のコーディングエージェントを使い分ける開発者**で、記憶を自分のPCに置きたい人。',
          '**すべてオフラインにしたい人**も使えますが、ローカルモデルを意図的に設定する必要があります。macOSでは自前の埋め込みサーバーがなければキーワード検索のみになります。',
          '**使うエージェントが1つだけ**で設定を減らしたい人は、より単純なツールで足りる場合があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Claude-Mem](/ja/power-local-llm/claude-mem-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／Apache-2.0',
            '主な違い': '任意の有料クラウド機能を持つ記憶プラグイン',
          },
          {
            'ツール': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': '複数のAIツール向けの自己ホスト型記憶',
          },
          {
            'ツール': '[SpecStory](/ja/power-local-llm/specstory-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／CLIはApache-2.0',
            '主な違い': 'セッションをコードの隣にMarkdownで保存',
          },
        ],
        note: '相互の比較テストはしていません。選ぶ前に各プロジェクトの文書を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Captain Memoは無料ですか？',
            a: 'プロジェクトは、1台なら全機能が無料だとしています。マシン同士が問い合わせ合える[Captain Fleet](https://fleet.ispcq.com)は別の商用製品です。',
          },
          {
            q: '他の言語のメモも検索できますか？',
            a: 'READMEは標準の検索を多言語対応とし、ブルガリア語と英語を挙げています。日本語などその他の言語はここでは確認していません。',
          },
          {
            q: '作業ボードのブロックは解除できますか？',
            a: 'はい。AIツールの環境でCAPTAIN_MEMO_WORKBOARD_ENFORCE=0を設定すると、ブロックは警告になります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Captain Memoは、複数のコーディングエージェントを使い分け、ローカルサービスを設定できる開発者に向いています。導入前に要約と埋め込みをどこで処理するかを決め、インストーラーが他のツールの何を変えるかを確認してください。1.0系は出たばかりで作者は一人、検索や速度の主張はここでは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Captain Memo公式サイト](https://captain-memo.ispcq.com/)：概要とインストール手順。',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme)：機能、要件、提供元。',
          '[プライバシーポリシー](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)：データの扱いと初期設定（2026年12月11日付）。',
          '[リリースv1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2)：セキュリティ修正（2026年12月24日）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Claude-Memレビュー](/ja/power-local-llm/claude-mem-review)：コーディングの永続記憶。',
          '[LongMemoryレビュー](/ja/power-local-llm/longmemory-review)：自己ホスト型の記憶ストア。',
          '[SpecStoryレビュー](/ja/power-local-llm/specstory-review)：セッションをファイルに保存。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。',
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
    title: 'Captain Memo 评测：部分默认设置使用云服务',
    seoTitle: 'Captain Memo 评测：部分默认设置使用云服务',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) 是一个采用 Apache-2.0 许可证的记忆层，让同一台电脑上的 Claude Code、Codex、Gemini CLI、Cursor 等编程代理共享笔记、会话摘要和技能。作者是 Kalin Bogatzevski。本评测依据项目网站、README、隐私政策和版本说明；PromptQuorum 没有安装或测试过它。',
    metaDescription: 'Captain Memo 把编程代理的记忆保存在本地，但部分默认设置会把文本发送到云端服务。本文说明安装前应该检查和修改哪些摘要与嵌入选项。',
    twitterDescription: 'Captain Memo：编程代理共享的本地记忆。部分默认设置仍会把文本发到云端。',
    audience: '同时使用多个编程代理、希望共享记忆，并想知道 Captain Memo 会把什么发出本机的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'captain memo 评测',
    targetKeywords: [
      'captain memo 评测',
      'captain memo claude code',
      'captain memo 本地记忆',
      'captain memo 隐私',
      '编程代理共享记忆',
      'claude code 记忆插件 本地',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo 为同一台电脑上的编程代理提供可搜索、本地存储的共享记忆。** **需要注意：视安装方式而定，默认的摘要器和嵌入器是云服务，如果不改为本地方案，文本会离开本机。**',
    quickAnswerTop: {
      zh: {
        question: 'Captain Memo 能完全本地运行吗？',
        answer: '按隐私政策和 README，可以：把摘要器指向本地的 OpenAI 兼容服务器（如 Ollama），嵌入使用本地侧车服务或仅用关键词检索。',
        bullets: [
          'Apache-2.0 开源；单机免费，无需账号。',
          '在终端安装，需要 Bun 1.1.14 或更高版本。',
          '支持 Linux、macOS 和 Windows x64。',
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
        label: '安装 Captain Memo 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Captain Memo 是什么',
        anchor: 'what-is-captain-memo',
      },
      {
        label: '安装与系统要求',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'data',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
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
            text: 'Captain Memo 是一个本地记忆库，多个 AI 编程工具通过 MCP 和钩子读写它。',
          },
          {
            type: 'plain-terms',
            text: '一个助手昨天在你项目里学到的东西，另一个今天可以查到。',
          },
        ],
        items: [
          '最新版本为 2026 年 12 月 24 日的 1.0.2，是一项安全修复：本地工具改用 127.0.0.1 访问后台进程，并且不经过代理。',
          '安装程序会接入它检测到的 AI 工具，并在其中几个工具里预先批准自己的功能。',
          '多台机器可使用单独的商业中继服务 Captain Fleet。',
          '作者：Kalin Bogatzevski。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于公开资料：PromptQuorum 没有运行 Captain Memo，未评估检索质量、速度和资源占用。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Captain Memo 之前',
        content: '**先读隐私政策，并自己选择摘要器和嵌入器。**',
        items: [
          '云端默认值：[隐私政策](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)列出了三种不做修改就会发出数据的情况，详见数据流向部分。',
          '其他工具：安装程序会修改所检测到的 AI 工具设置；在 opencode 中还会添加一个无需请求批准即可运行的代理。用 `--no-cross-ai` 可跳过。',
          '卸载：普通卸载会保留数据文件夹（`--purge` 才会删除），也不会撤销上述设置改动。',
          '本地嵌入：离线侧车服务不支持 macOS。',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'Captain Memo 是什么',
        content: [
          '**Captain Memo 在你的电脑上运行一个小型后台进程，带有 SQLite 数据库、向量索引和关键词索引。** Claude Code 以插件方式使用它；Codex、Gemini CLI、Antigravity、goose、Cursor、opencode、Mistral Vibe、Kimi CLI、VS Code、JetBrains 和 Claude Desktop 应用连接同一个 MCP 服务器，但各工具的记录和自动召回能力不同。',
          '除笔记外，它还会镜像已安装的技能文件、保存想法与待办清单，并提供工作看板：两个会话改同一文件时发出警告或阻止。完整说明见 [README](https://github.com/kalinbogatzevski/captain-memo#readme)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '安装与系统要求',
        content: [
          '**安装在终端中进行，向导会询问使用哪个摘要器和嵌入器。**',
        ],
        columns: [
          '项目',
          '内容',
        ],
        rows: [
          {
            '项目': '安装',
            '内容': '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            '项目': '运行环境',
            '内容': 'Bun 1.1.14 或更高版本，以及 git',
          },
          {
            '项目': '系统',
            '内容': '带 systemd 的 Linux、macOS 或 Windows x64',
          },
          {
            '项目': 'macOS 额外要求',
            '内容': '必须执行 `brew install sqlite`',
          },
          {
            '项目': '磁盘',
            '内容': '约 50 MB，外加记忆数据',
          },
          {
            '项目': '本地嵌入器',
            '内容': 'Python 3.11+、4 GB 内存、约 6 GB 磁盘',
          },
          {
            '项目': '价格与许可证',
            '内容': '免费，Apache-2.0',
          },
          {
            '项目': '网站',
            '内容': '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            '项目': '隐私政策',
            '内容': '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            '项目': '源代码',
            '内容': '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: '数据来自 [README](https://github.com/kalinbogatzevski/captain-memo#readme) 的要求表。云端摘要器使用你现有的 Claude、ChatGPT 或 Google 登录，或 API 密钥。',
      },
      dataPrivacy: {
        id: 'data',
        title: '数据流向与隐私',
        content: [
          '**[隐私政策](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)称作者不运营服务器，不收集遥测或分析数据，已存储的记忆留在你的电脑上。** 离开本机的内容发往配置文件里指定的摘要器和嵌入器。',
          '有三种默认设置会发送数据：未设置摘要器时，若存在 Claude Code 登录，就通过 Anthropic 做摘要；无人值守安装且未指定嵌入器时使用托管的 Voyage AI；未指定摘要器时，会在 Claude、Codex（OpenAI）和 Antigravity（Google）中选第一个已登录的。发给托管嵌入器的文本默认不脱敏，需手动开启。插入提示词的记忆也会到达该编程工具自己的服务商。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目自身的文档。PromptQuorum 没有检查其代码路径或网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**在多个编程代理之间切换的开发者**，并希望记忆保存在自己的电脑上。',
          '**需要全程离线的用户**也能使用，但必须主动配置本地模型；在 macOS 上若没有自建嵌入服务器，只能用关键词检索。',
          '**只用一个代理**且不想多做配置的人，更简单的工具可能就够了。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Claude-Mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／Apache-2.0',
            '主要区别': '记忆插件，可选付费云服务',
          },
          {
            '工具': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '面向多种 AI 工具的自托管记忆库',
          },
          {
            '工具': '[SpecStory](/zh/power-local-llm/specstory-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／CLI 为 Apache-2.0',
            '主要区别': '把会话以 Markdown 保存在代码旁',
          },
        ],
        note: '以上工具未做相互测试，选择前请查看各项目文档。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Captain Memo 免费吗？',
            a: '项目称单机免费且功能完整。让多台机器互相查询的 [Captain Fleet](https://fleet.ispcq.com) 是单独的商业产品。',
          },
          {
            q: '能检索其他语言的笔记吗？',
            a: 'README 称默认检索支持多语言，并举了保加利亚语和英语。中文等其他语言本文未核实。',
          },
          {
            q: '可以关闭工作看板的阻止功能吗？',
            a: '可以：在 AI 工具的环境中设置 CAPTAIN_MEMO_WORKBOARD_ENFORCE=0，阻止会变为警告。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Captain Memo 适合同时使用多个编程代理、会配置本地服务的开发者。安装前请先决定摘要和嵌入在哪里计算，并查看安装程序会改动其他工具的哪些设置。1.0 版发布不久，作者只有一人，本文未测试其召回与速度方面的说法。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Captain Memo 网站](https://captain-memo.ispcq.com/)：概览与安装命令。',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme)：功能、要求和服务商。',
          '[隐私政策](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)：数据处理与默认设置（2026 年 12 月 11 日）。',
          '[v1.0.2 版本](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2)：安全修复（2026 年 12 月 24 日）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Claude-Mem 评测](/zh/power-local-llm/claude-mem-review)：编程会话的持久记忆。',
          '[LongMemory 评测](/zh/power-local-llm/longmemory-review)：自托管记忆库。',
          '[SpecStory 评测](/zh/power-local-llm/specstory-review)：把会话保存为文件。',
          '[本地 AI 软件目录](/zh/directory)：完整的本地 AI 工具清单。',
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
    title: 'مراجعة Captain Memo: بعض الإعدادات تستخدم السحابة',
    seoTitle: 'مراجعة Captain Memo: بعض الإعدادات تستخدم السحابة',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/) طبقة ذاكرة برخصة Apache-2.0 تتيح لـ Claude Code وCodex وGemini CLI وCursor وغيرها من وكلاء البرمجة على الجهاز نفسه مشاركة الملاحظات وملخصات الجلسات والمهارات. يطوّرها Kalin Bogatzevski. تستند هذه المراجعة إلى الموقع وملف README وسياسة الخصوصية وملاحظات الإصدار، ولم يثبّتها PromptQuorum ولم يختبرها.',
    metaDescription: 'يحفظ Captain Memo ذاكرة وكلاء البرمجة على جهازك، لكن بعض الإعدادات الافتراضية ترسل النص إلى خدمات سحابية. إليك ما يجب تغييره قبل التثبيت.',
    twitterDescription: 'Captain Memo: ذاكرة محلية مشتركة لوكلاء البرمجة. بعض الإعدادات الافتراضية ترسل النص إلى السحابة.',
    audience: 'المطوّرون الذين يستخدمون عدة وكلاء برمجة ويريدون ذاكرة مشتركة ومعرفة ما يغادر أجهزتهم مع Captain Memo.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة captain memo',
    targetKeywords: [
      'مراجعة captain memo',
      'captain memo claude code',
      'captain memo ذاكرة محلية',
      'captain memo الخصوصية',
      'ذاكرة مشتركة لوكلاء البرمجة',
      'إضافة ذاكرة claude code محلية',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**يمنح Captain Memo وكلاء البرمجة على الحاسوب الواحد ذاكرة مشتركة قابلة للبحث ومحفوظة محلياً.** **والمأخذ أن المُلخِّص ومحرك التضمين الافتراضيين خدمتان سحابيتان بحسب طريقة التثبيت، فيغادر النص الجهاز ما لم تختر بدائل محلية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل Captain Memo محلياً بالكامل؟',
        answer: 'نعم وفق سياسة الخصوصية وملف README: وجّه المُلخِّص إلى خادم محلي متوافق مع OpenAI مثل Ollama، واستخدم خدمة التضمين المحلية أو البحث بالكلمات المفتاحية وحدها.',
        bullets: [
          'مفتوح المصدر برخصة Apache-2.0، ومجاني على جهاز واحد دون حساب.',
          'يُثبَّت من الطرفية ويتطلب Bun 1.1.14 أو أحدث.',
          'يعمل على Linux وmacOS وWindows x64.',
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
        label: 'قبل تثبيت Captain Memo',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Captain Memo؟',
        anchor: 'what-is-captain-memo',
      },
      {
        label: 'التثبيت والمتطلبات',
        anchor: 'get-it',
      },
      {
        label: 'تدفّق البيانات والخصوصية',
        anchor: 'data',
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
            text: 'Captain Memo مخزن ذاكرة محلي تقرأ منه وتكتب فيه عدة أدوات برمجة بالذكاء الاصطناعي عبر MCP والخطافات.',
          },
          {
            type: 'plain-terms',
            text: 'ما تعلّمه مساعد أمس عن مشروعك يجده مساعد آخر اليوم.',
          },
        ],
        items: [
          'أحدث إصدار: 1.0.2 بتاريخ 24 ديسمبر 2026، وهو إصلاح أمني يجعل الأدوات المحلية تصل إلى العملية الخلفية على 127.0.0.1 دون المرور بوكيل شبكة.',
          'يربط المثبّت أدوات الذكاء الاصطناعي التي يكتشفها، ويمنح أدواته موافقة مسبقة في عدد منها.',
          'لعدة أجهزة توجد خدمة ترحيل تجارية منفصلة هي Captain Fleet.',
          'المطوّر: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر: لم يشغّل PromptQuorum الأداة، ولم تُقيَّم جودة الاسترجاع أو السرعة أو استهلاك الموارد.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Captain Memo',
        content: '**اقرأ سياسة الخصوصية واختر المُلخِّص ومحرك التضمين بنفسك.**',
        items: [
          'الإعدادات السحابية: تعدّد [سياسة الخصوصية](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) ثلاث حالات تغادر فيها البيانات إن لم تغيّر شيئاً، وتفاصيلها في قسم تدفّق البيانات.',
          'الأدوات الأخرى: يعدّل المثبّت إعدادات الأدوات التي يكتشفها، ويضيف في opencode وكيلاً يعمل دون طلب موافقة. يتخطّى الخيار `--no-cross-ai` ذلك.',
          'الإزالة: يبقى مجلد البيانات بعد إلغاء التثبيت العادي (ويحذفه الخيار `--purge`) ولا تُلغى تلك التعديلات.',
          'التضمين المحلي: الخدمة غير المتصلة غير متوفرة على macOS.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'ما هو Captain Memo؟',
        content: [
          '**يشغّل Captain Memo على حاسوبك عملية صغيرة فيها قاعدة SQLite وفهرس متجهي وفهرس كلمات مفتاحية.** يحصل عليه Claude Code إضافةً، وتتصل بخادم MCP نفسه أدوات Codex وGemini CLI وAntigravity وgoose وCursor وopencode وMistral Vibe وKimi CLI وVS Code وJetBrains وتطبيق Claude Desktop، مع اختلاف التسجيل والاستدعاء التلقائي من أداة لأخرى.',
          'وإلى جانب الملاحظات ينسخ ملفات المهارات المثبّتة، ويحفظ قائمة أفكار ومهام، ويوفّر لوحة عمل تحذّر أو تمنع حين تلمس جلستان الملف نفسه. الوصف الكامل في [README](https://github.com/kalinbogatzevski/captain-memo#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التثبيت والمتطلبات',
        content: [
          '**يجري التثبيت في الطرفية، ويسأل معالج الإعداد عن المُلخِّص ومحرك التضمين.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'التثبيت',
            'التفاصيل': '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            'البند': 'بيئة التشغيل',
            'التفاصيل': 'Bun 1.1.14 أو أحدث، مع git',
          },
          {
            'البند': 'النظام',
            'التفاصيل': 'Linux مع systemd أو macOS أو Windows x64',
          },
          {
            'البند': 'إضافة على macOS',
            'التفاصيل': 'الأمر `brew install sqlite` إلزامي',
          },
          {
            'البند': 'القرص',
            'التفاصيل': 'نحو 50 MB إضافة إلى بيانات الذاكرة',
          },
          {
            'البند': 'التضمين المحلي',
            'التفاصيل': 'Python 3.11+ وذاكرة 4 GB ونحو 6 GB من القرص',
          },
          {
            'البند': 'السعر والرخصة',
            'التفاصيل': 'مجاني، Apache-2.0',
          },
          {
            'البند': 'الموقع',
            'التفاصيل': '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            'البند': 'الخصوصية',
            'التفاصيل': '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: 'الأرقام من جدول المتطلبات في [README](https://github.com/kalinbogatzevski/captain-memo#readme). تستخدم المُلخِّصات السحابية حسابك الحالي في Claude أو ChatGPT أو Google، أو مفتاح API.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'تدفّق البيانات والخصوصية',
        content: [
          '**تقول [سياسة الخصوصية](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md) إن المؤلف لا يشغّل خادماً ولا يجمع قياسات أو تحليلات، وإن الذاكرة المخزّنة تبقى على جهازك.** وما يغادر يذهب إلى المُلخِّص ومحرك التضمين المدوَّنين في ملف الإعدادات.',
          'ثلاثة إعدادات افتراضية ترسل البيانات: إن لم يُحدَّد مُلخِّص استُخدم تسجيل دخول Claude Code الموجود للتلخيص عبر Anthropic؛ والتثبيت غير التفاعلي دون اختيار تضمين يستخدم Voyage AI المستضاف؛ ودون اختيار مُلخِّص يأخذ أول خيار مسجَّل الدخول من Claude أو Codex (OpenAI) أو Antigravity (Google). ولا يُحجب النص المرسل إلى محرك تضمين مستضاف إلا إن فعّلت ذلك. كما تصل الذاكرة المُدرجة في الطلب إلى مزوّد أداة البرمجة نفسها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات من وثائق المشروع. لم يفحص PromptQuorum مسارات الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطوّرون الذين يتنقلون بين وكلاء البرمجة** ويريدون ذاكرة على أجهزتهم.',
          '**من يحتاج العمل دون اتصال كلياً** يستطيع استخدامه إن ضبط نماذج محلية عن قصد، وقبِل على macOS دون خادم تضمين خاص البحث بالكلمات المفتاحية فقط.',
          '**من يستخدم وكيلاً واحداً** ويريد إعداداً أقل قد تكفيه أداة أبسط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'الأنظمة',
          'السعر / الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'الأداة': '[Claude-Mem](/ar/power-local-llm/claude-mem-review)',
            'الأنظمة': 'Mac، Windows، Linux',
            'السعر / الرخصة': 'مجاني مع ميزات مدفوعة / Apache-2.0',
            'الفرق الأساسي': 'إضافة ذاكرة مع خدمات سحابية مدفوعة اختيارية',
          },
          {
            'الأداة': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'الأنظمة': 'Mac، Windows، Linux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'ذاكرة ذاتية الاستضافة لعدة أدوات',
          },
          {
            'الأداة': '[SpecStory](/ar/power-local-llm/specstory-review)',
            'الأنظمة': 'Mac، Windows، Linux',
            'السعر / الرخصة': 'مجاني مع ميزات مدفوعة / CLI برخصة Apache-2.0',
            'الفرق الأساسي': 'يحفظ الجلسات ملفات Markdown بجوار الشيفرة',
          },
        ],
        note: 'لم تُختبر هذه الأدوات مقارنةً ببعضها؛ راجع وثائق كل مشروع قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Captain Memo مجاني؟',
            a: 'يقول المشروع إن الجهاز الواحد مجاني بكل الميزات. أما [Captain Fleet](https://fleet.ispcq.com) الذي يتيح للأجهزة سؤال بعضها فمنتج تجاري منفصل.',
          },
          {
            q: 'هل يبحث في ملاحظات بلغات أخرى؟',
            a: 'يصف ملف README البحث الافتراضي بأنه متعدد اللغات ويذكر البلغارية والإنجليزية. لم تُتحقق هنا لغات أخرى ومنها العربية.',
          },
          {
            q: 'هل يمكن تعطيل المنع في لوحة العمل؟',
            a: 'نعم: ضبط CAPTAIN_MEMO_WORKBOARD_ENFORCE=0 في بيئة الأداة يحوّل المنع إلى تحذير.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Captain Memo المطوّرين الذين يستخدمون عدة وكلاء برمجة ويستطيعون إعداد خدمة محلية. قبل التثبيت حدّد أين تُحسب الملخصات والتضمينات، وتحقّق مما يغيّره المثبّت في أدواتك الأخرى. الإصدار 1.0 حديث والمطوّر واحد، ولم تُختبر هنا ادعاءات الاسترجاع أو السرعة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Captain Memo](https://captain-memo.ispcq.com/): نظرة عامة وأمر التثبيت.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): الميزات والمتطلبات والمزوّدون.',
          '[سياسة الخصوصية](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): البيانات والإعدادات الافتراضية، بتاريخ 11 ديسمبر 2026.',
          '[الإصدار v1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): إصلاح أمني، 24 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Claude-Mem](/ar/power-local-llm/claude-mem-review): ذاكرة دائمة لجلسات البرمجة.',
          '[مراجعة LongMemory](/ar/power-local-llm/longmemory-review): مخزن ذاكرة ذاتي الاستضافة.',
          '[مراجعة SpecStory](/ar/power-local-llm/specstory-review): حفظ الجلسات في ملفات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Captain Memo 리뷰: 일부 기본 설정은 클라우드 사용',
    seoTitle: 'Captain Memo 리뷰: 일부 기본 설정은 클라우드 사용',
    intro: '[Captain Memo](https://captain-memo.ispcq.com/)는 한 컴퓨터의 Claude Code, Codex, Gemini CLI, Cursor 등 코딩 에이전트가 노트, 세션 요약, 스킬을 함께 쓰게 해 주는 Apache-2.0 메모리 계층입니다. 개발자는 Kalin Bogatzevski입니다. 이 리뷰는 프로젝트 사이트, README, 개인정보 처리방침, 릴리스 노트를 근거로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Captain Memo는 코딩 에이전트의 기억을 로컬에 저장하지만 일부 기본 설정은 텍스트를 클라우드 서비스로 보냅니다. 설치 전에 바꿀 항목을 정리합니다.',
    twitterDescription: 'Captain Memo: 코딩 에이전트를 위한 공유 로컬 메모리. 일부 기본 설정은 텍스트를 클라우드로 보냅니다.',
    audience: '여러 코딩 에이전트를 쓰며 메모리를 공유하고 싶고, Captain Memo가 무엇을 밖으로 보내는지 알아야 하는 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'captain memo 리뷰',
    targetKeywords: [
      'captain memo 리뷰',
      'captain memo claude code',
      'captain memo 로컬 메모리',
      'captain memo 개인정보',
      '코딩 에이전트 공유 메모리',
      'claude code 메모리 플러그인 로컬',
      'captain memo ollama',
    ],
    current_models_mentioned: [
      'voyage-4-nano',
    ],
    current_hardware_mentioned: [
      'Linux',
      'macOS',
      'Windows',
    ],
    leadAnswerBlock: '**Captain Memo는 한 컴퓨터의 코딩 에이전트에 로컬에 저장되는 검색 가능한 공유 기억을 제공합니다.** **주의할 점은 설치 방식에 따라 요약기와 임베더의 기본값이 클라우드 서비스여서, 로컬 옵션을 고르지 않으면 텍스트가 컴퓨터 밖으로 나간다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Captain Memo를 완전히 로컬로 실행할 수 있습니까?',
        answer: '개인정보 처리방침과 README에 따르면 가능합니다. 요약기를 Ollama 같은 로컬 OpenAI 호환 서버로 지정하고, 로컬 임베딩 사이드카나 키워드 검색만 사용하면 됩니다.',
        bullets: [
          'Apache-2.0 오픈소스이며 한 대에서는 계정 없이 무료입니다.',
          '터미널에서 설치하며 Bun 1.1.14 이상이 필요합니다.',
          'Linux, macOS, Windows x64에서 동작합니다.',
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
        label: 'Captain Memo 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Captain Memo란 무엇입니까',
        anchor: 'what-is-captain-memo',
      },
      {
        label: '설치와 요구 사항',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'data',
      },
      {
        label: '어떤 사람에게 맞습니까',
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
            text: 'Captain Memo는 여러 AI 코딩 도구가 MCP와 훅으로 읽고 쓰는 로컬 메모리 저장소입니다.',
          },
          {
            type: 'plain-terms',
            text: '한 도우미가 어제 프로젝트에서 배운 내용을 오늘 다른 도우미가 찾아 쓸 수 있습니다.',
          },
        ],
        items: [
          '최신 릴리스는 2026년 12월 24일자 1.0.2이며, 로컬 도구가 프록시를 거치지 않고 127.0.0.1로 워커에 접속하도록 한 보안 수정입니다.',
          '설치 프로그램은 감지한 AI 도구를 연결하고, 여러 도구에서 자체 기능을 미리 승인합니다.',
          '여러 대를 위한 별도의 상용 중계 서비스 Captain Fleet이 있습니다.',
          '개발자: Kalin Bogatzevski.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료에 근거한 리뷰입니다. PromptQuorum은 Captain Memo를 실행하지 않았으며 검색 품질, 속도, 자원 사용량은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Captain Memo 설치 전 확인',
        content: '**개인정보 처리방침을 읽고 요약기와 임베더를 직접 고르십시오.**',
        items: [
          '클라우드 기본값: [개인정보 처리방침](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)은 바꾸지 않으면 데이터가 나가는 세 가지 경우를 열거합니다. 자세한 내용은 데이터 흐름 항목에 있습니다.',
          '다른 도구: 설치 프로그램은 감지한 AI 도구의 설정을 수정하며, opencode에는 승인 없이 실행되는 에이전트도 추가합니다. `--no-cross-ai` 옵션으로 건너뛸 수 있습니다.',
          '제거: 일반 삭제는 데이터 폴더를 남기며(`--purge`로 삭제) 이러한 설정 변경은 되돌려지지 않습니다.',
          '로컬 임베더: 오프라인 사이드카는 macOS에서 제공되지 않습니다.',
        ],
      },
      overview: {
        id: 'what-is-captain-memo',
        title: 'Captain Memo란 무엇입니까',
        content: [
          '**Captain Memo는 컴퓨터에서 SQLite 데이터베이스, 벡터 색인, 키워드 색인을 갖춘 작은 워커를 실행합니다.** Claude Code에는 플러그인으로 들어가며 Codex, Gemini CLI, Antigravity, goose, Cursor, opencode, Mistral Vibe, Kimi CLI, VS Code, JetBrains, Claude Desktop 앱도 같은 MCP 서버를 씁니다. 다만 기록과 자동 회상 범위는 도구마다 다릅니다.',
          '노트 외에도 설치된 스킬 파일을 복제하고, 아이디어와 할 일 목록을 보관하며, 두 세션이 같은 파일을 건드리면 경고하거나 차단하는 작업 보드를 제공합니다. 전체 설명은 [README](https://github.com/kalinbogatzevski/captain-memo#readme)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치와 요구 사항',
        content: [
          '**설치는 터미널에서 하며, 마법사가 사용할 요약기와 임베더를 묻습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '설치',
            '내용': '`git clone https://github.com/kalinbogatzevski/captain-memo`, `bun install`, `./bin/captain-memo install`',
          },
          {
            '항목': '실행 환경',
            '내용': 'Bun 1.1.14 이상과 git',
          },
          {
            '항목': '시스템',
            '내용': 'systemd 기반 Linux, macOS 또는 Windows x64',
          },
          {
            '항목': 'macOS 추가 사항',
            '내용': '`brew install sqlite` 필수',
          },
          {
            '항목': '디스크',
            '내용': '약 50 MB와 메모리 데이터',
          },
          {
            '항목': '로컬 임베더',
            '내용': 'Python 3.11+, RAM 4 GB, 디스크 약 6 GB',
          },
          {
            '항목': '가격과 라이선스',
            '내용': '무료, Apache-2.0',
          },
          {
            '항목': '웹사이트',
            '내용': '[captain-memo.ispcq.com](https://captain-memo.ispcq.com/)',
          },
          {
            '항목': '개인정보',
            '내용': '[PRIVACY.md](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/kalinbogatzevski/captain-memo)',
          },
        ],
        note: '수치는 [README](https://github.com/kalinbogatzevski/captain-memo#readme)의 요구 사항 표에서 가져왔습니다. 클라우드 요약기는 기존 Claude, ChatGPT, Google 로그인 또는 API 키를 사용합니다.',
      },
      dataPrivacy: {
        id: 'data',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md)에 따르면 개발자는 서버를 운영하지 않고 텔레메트리나 분석을 수집하지 않으며, 저장된 기억은 사용자 컴퓨터에 남습니다.** 밖으로 나가는 것은 설정 파일에 지정한 요약기와 임베더로 보내는 내용입니다.',
          '데이터를 보내는 기본값은 세 가지입니다. 요약기를 지정하지 않으면 기존 Claude Code 로그인을 써서 Anthropic으로 요약합니다. 임베더를 고르지 않은 비대화형 설치는 호스팅 Voyage AI를 씁니다. 요약기를 고르지 않으면 Claude, Codex(OpenAI), Antigravity(Google) 중 먼저 로그인된 것을 선택합니다. 호스팅 임베더로 보내는 텍스트는 켜지 않으면 가려지지 않습니다. 프롬프트에 넣은 기억은 해당 코딩 도구의 제공업체에도 전달됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 문서의 설명입니다. PromptQuorum은 코드 경로나 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어떤 사람에게 맞습니까',
        items: [
          '**여러 코딩 에이전트를 오가는 개발자** 중 기억을 자기 컴퓨터에 두고 싶은 분.',
          '**완전한 오프라인이 필요한 분**도 쓸 수 있지만 로컬 모델을 직접 설정해야 하며, macOS에서 별도 임베딩 서버가 없으면 키워드 검색만 가능합니다.',
          '**에이전트를 하나만 쓰고** 설정을 줄이고 싶다면 더 단순한 도구로 충분할 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Claude-Mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / Apache-2.0',
            '주요 차이': '선택형 유료 클라우드가 있는 메모리 플러그인',
          },
          {
            '도구': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '여러 AI 도구용 자체 호스팅 메모리',
          },
          {
            '도구': '[SpecStory](/ko/power-local-llm/specstory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / CLI는 Apache-2.0',
            '주요 차이': '세션을 코드 옆에 Markdown으로 저장',
          },
        ],
        note: '서로 비교 테스트하지 않았습니다. 선택 전에 각 프로젝트 문서를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Captain Memo는 무료입니까?',
            a: '프로젝트는 한 대에서는 모든 기능이 무료라고 밝힙니다. 여러 대가 서로 질의하는 [Captain Fleet](https://fleet.ispcq.com)은 별도의 상용 제품입니다.',
          },
          {
            q: '다른 언어의 노트도 검색됩니까?',
            a: 'README는 기본 검색이 다국어를 지원한다며 불가리아어와 영어를 예로 듭니다. 한국어를 포함한 다른 언어는 여기서 확인하지 않았습니다.',
          },
          {
            q: '작업 보드의 차단을 끌 수 있습니까?',
            a: '예. AI 도구 환경에 CAPTAIN_MEMO_WORKBOARD_ENFORCE=0을 설정하면 차단이 경고로 바뀝니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Captain Memo는 여러 코딩 에이전트를 함께 쓰고 로컬 서비스를 설정할 수 있는 개발자에게 맞습니다. 설치 전에 요약과 임베딩을 어디에서 계산할지 정하고, 설치 프로그램이 다른 도구에서 무엇을 바꾸는지 확인하십시오. 1.0 버전은 갓 나왔고 개발자는 한 명이며, 회상이나 속도에 대한 설명은 여기서 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Captain Memo 웹사이트](https://captain-memo.ispcq.com/): 개요와 설치 명령.',
          '[README](https://github.com/kalinbogatzevski/captain-memo#readme): 기능, 요구 사항, 제공업체.',
          '[개인정보 처리방침](https://github.com/kalinbogatzevski/captain-memo/blob/master/PRIVACY.md): 데이터 처리와 기본값(2026년 12월 11일자).',
          '[릴리스 v1.0.2](https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2): 보안 수정(2026년 12월 24일).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Claude-Mem 리뷰](/ko/power-local-llm/claude-mem-review): 코딩 세션의 지속 메모리.',
          '[LongMemory 리뷰](/ko/power-local-llm/longmemory-review): 자체 호스팅 메모리 저장소.',
          '[SpecStory 리뷰](/ko/power-local-llm/specstory-review): 세션을 파일로 저장.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
