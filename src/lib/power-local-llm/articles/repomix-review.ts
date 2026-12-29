// Repomix Review: pack a code repository into one file for a language model (CLI, web, MCP)
// Slug: repomix-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/yamadashy/repomix (README, package.json, releases, security
// advisories, issues 2060 and 2104), repomix.com/guide (privacy, security, mcp-server, code-compress, installation,
// remote-repository-processing), npm registry entry. Free and MIT: no prices, so no currency localisation. No founder badge.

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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-en.webp',
    originalSource: 'https://repomix.com',
    nugget: {"angle": "packs a codebase into one XML, Markdown, JSON or text file with token counts", "fact": "Repomix turns a folder of source code into a single XML, Markdown, JSON or text file with token counts, and its MIT-licensed command-line tool works offline with no telemetry, per its privacy page.", "sourceUrl": "https://repomix.com/guide/privacy", "readDate": "2026-12-25"},
    title: 'Repomix Review: Pack Your Codebase Into One AI-Ready File',
    seoTitle: 'Repomix Review: Pack Your Codebase Into One AI-Ready File',
    intro: 'Repomix is an MIT-licensed command-line tool that packs a code repository into one file you can give to a language model. It runs on your own computer, also works as a [web packer](https://repomix.com) and as an [MCP server](https://repomix.com/guide/mcp-server) for AI agents. This review is based on the official documentation and the [GitHub repository](https://github.com/yamadashy/repomix), read on 25 December 2026; PromptQuorum has not installed or tested Repomix.',
    metaDescription: 'Repomix turns a folder of source code into one XML, Markdown, JSON or text file with token counts. The MIT-licensed CLI works offline.',
    twitterDescription: 'Repomix turns a folder of source code into one XML, Markdown, JSON or text file with token counts. The MIT-licensed CLI works offline.',
    audience: 'Developers who want to feed a codebase to a local or hosted model and need to know what stays on their machine.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Repomix review',
    targetKeywords: [
      'repomix',
      'repomix review',
      'repomix mcp',
      'repomix sandbox',
      'repomix privacy',
      'pack codebase for llm',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix turns a folder of source code into a single XML, Markdown, JSON or text file with token counts, ready to paste into a model.** **If you connect it to an AI agent over MCP, add the sandbox flag, because by default it can read any path your user account can.**',
    quickAnswerTop: {
      en: {
        question: 'Does Repomix send my code anywhere?',
        answer: 'The command-line tool does not, according to its privacy page: it works offline after installation and collects no telemetry. The website is different, because files you upload there are processed on the maker\'s servers.',
        bullets: [
          'Free and open source under the MIT licence.',
          'Needs Node.js 22 or newer, or Docker.',
          'No AI model is included; you take the output to one.',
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
        label: 'Before You Install Repomix',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Repomix?',
        anchor: 'what-is-repomix',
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
        label: 'Main Features',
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
            text: 'Repomix is a free tool that packs a whole repository into one AI-readable file on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'Run one command in a project folder and you get a single file to hand to a chat model or a local model.',
          },
        ],
        items: [
          'Maintenance: version v1.19.0 was [released](https://github.com/yamadashy/repomix/releases/tag/v1.19.0) on 8 November 2026 and code was committed on 24 December 2026, so no stale-project warning applies.',
          'Secrets: a [Secretlint check](https://repomix.com/guide/security) leaves out files matching known credential formats.',
          'Size: an experimental `--compress` option keeps signatures and drops function bodies.',
          'Author: Kazuki Yamada, who lists Tokyo on GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project\'s own documentation and issue tracker. PromptQuorum has not run Repomix, so output quality and token savings are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Repomix',
        content: [
          '**Two defaults matter: what the MCP server may read, and where the website processes your files.**',
        ],
        items: [
          'What the front page does not lead with: the [MCP guide](https://repomix.com/guide/mcp-server) says the server can by default read any path the host user can. Start it with `repomix --mcp --sandbox` to confine it to one folder.',
          'Website uploads: per the [privacy policy](https://repomix.com/guide/privacy), ZIP files and folders are stored temporarily on Repomix servers and deleted after processing; the site uses Google Analytics and Cloudflare Turnstile.',
          'Be careful: GitHub lists [security advisories](https://github.com/yamadashy/repomix/security/advisories), including two rated high that were fixed in 1.14.1 and 1.18.1. Use a current version, especially on repositories you did not write.',
          'Known limits: open user reports say [`--compress` can drop multi-line Python functions](https://github.com/yamadashy/repomix/issues/2104) and [`--remove-comments` can cut Rust code](https://github.com/yamadashy/repomix/issues/2060).',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Repomix.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'What Is Repomix?',
        content: [
          '**Repomix collects the files of a project, respects `.gitignore`, and writes them into one document with a directory tree and token counts.** XML is the default format; Markdown, JSON and plain text are options.',
          'It does not answer questions about your code itself. You give the output to a model of your choice, which can be one running on your own machine, so check that the token count fits its context window. A `--token-budget` option makes the command fail when the output is larger than a limit you set.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The quickest start is one command in your project folder: `npx repomix@latest`.** The [installation guide](https://repomix.com/guide/installation) lists the permanent options.',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'npm',
            'How to get it': '`npm install -g repomix`',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install repomix`',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            Option: 'Website',
            'How to get it': '[repomix.com](https://repomix.com), no installation',
          },
          {
            Option: 'Source code',
            'How to get it': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Repomix privacy policy](https://repomix.com/guide/privacy)',
          },
        ],
        note: 'A terminal is needed for the command-line tool. Browser extensions add a button on GitHub repository pages.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: ['**Repomix is light, because it only reads and formats files.**'],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Runtime',
            'What the sources say': 'Node.js 22 or newer (npm package), or Docker',
          },
          {
            Item: 'AI model',
            'What the sources say': 'None included',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For installation and for packing remote repositories',
          },
          {
            Item: 'Remote packing',
            'What the sources say': 'Git must be installed',
          },
          {
            Item: 'GPU',
            'What the sources say': 'Not needed',
          },
        ],
        note: 'Memory and graphics requirements come from whichever model you feed the output to.',
      },
      features: {
        id: 'key-features',
        title: 'Main Features',
        content: ['**These are documented features; none was tested here.**'],
        items: [
          '**File selection:** include and ignore patterns, or a file list from standard input.',
          '**Git context:** options add diffs and commit logs to the output.',
          '**Remote repositories:** `--remote` clones and packs a GitHub repository; its config files are not trusted by default.',
          '**Compression:** `--compress` uses Tree-sitter to keep structure; the [docs](https://repomix.com/guide/code-compress) call it experimental.',
          '**Agent use:** MCP server mode and generation of Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the privacy page, the command-line tool processes locally, so your code goes elsewhere when you send the output, or when an AI agent using the MCP server passes it to a hosted model.** A hosted chat service receives whatever you paste into it, while a local model keeps it on your machine.',
          'The [security page](https://repomix.com/guide/security) describes the secret check as detection of sensitive data. It can miss secrets in unusual formats, so read the output before sharing it. The check can also be switched off with `--no-security-check`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The offline and no-telemetry statements are the maker\'s. PromptQuorum has not inspected the tool\'s network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who use chat models for code review** and want the whole project in one attachment.',
          '**Local model users** who need token counts before loading a codebase into a limited context.',
          '**Not for very large repositories in small context windows:** a coding agent that reads files on demand fits better.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Token savings:** no compression or size measurements were made here.',
          '**Secret detection:** we did not test which credentials the check catches.',
          '**Issue status:** the two bug reports above were open when read; a later release may fix them.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['Tool', 'What it does', 'Choose it when'],
        rows: [
          {
            Tool: '[Aider](/power-local-llm/aider-review)',
            'What it does': 'Terminal coding assistant that edits your repository',
            'Choose it when': 'you want changes made, not a file to paste',
          },
          {
            Tool: '[Cline](/power-local-llm/cline-review)',
            'What it does': 'Coding agent inside the editor',
            'Choose it when': 'you want the model to open files itself',
          },
          {
            Tool: '[opencode](/power-local-llm/opencode-review)',
            'What it does': 'Open-source coding agent for the terminal',
            'Choose it when': 'you work in the terminal with agents',
          },
        ],
        note: 'These are coding agents, a different approach from packing files. The project\'s README also points Python users to Gitingest.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Repomix free?',
            a: 'Yes. The code is published under the MIT licence.',
          },
          {
            q: 'Can I use Repomix with a local model?',
            a: 'Yes. The output is an ordinary file, so any local chat app that accepts text can take it, as long as it fits the context window.',
          },
          {
            q: 'Does --sandbox change the normal command line?',
            a: 'No. It applies to MCP mode, where it also disables remote packing, skill generation and attaching outside outputs.',
          },
          {
            q: 'Is there an editor extension?',
            a: 'The README lists Repomix Runner for VS Code, a community-maintained extension by another author.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Repomix is a small, focused tool for getting a codebase in front of a model. Use the command-line version for private code, sandbox the MCP server before connecting an agent, and read the output once before you share it. Skip the website for anything you may not upload to a third party.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repomix repository](https://github.com/yamadashy/repomix), README and licence.',
          '[Privacy policy](https://repomix.com/guide/privacy) and [security page](https://repomix.com/guide/security).',
          '[MCP server guide](https://repomix.com/guide/mcp-server) and [code compression guide](https://repomix.com/guide/code-compress).',
          '[Release v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), 8 November 2026.',
          '[Security advisories](https://github.com/yamadashy/repomix/security/advisories) on GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Aider Review](/power-local-llm/aider-review), a terminal coding assistant.',
          '[Cline Review](/power-local-llm/cline-review), an agent in the editor.',
          '[opencode Review](/power-local-llm/opencode-review), an open-source terminal agent.',
          '[Local AI Software Directory](/directory), more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Repomix Review: Pack Your Codebase Into One AI-Ready File',
      description: 'Repomix turns a folder of source code into one XML, Markdown, JSON or text file with token counts. The MIT-licensed CLI works offline.',
      url: 'https://www.promptquorum.com/power-local-llm/repomix-review',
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
        audienceType: 'Developers preparing a codebase for a language model',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Repomix',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Source code',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/repomix-review',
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
          name: 'Repomix Review',
          item: 'https://www.promptquorum.com/power-local-llm/repomix-review',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-de.webp',
    title: 'Repomix im Check: Ihre Codebasis als eine KI-fertige Datei',
    seoTitle: 'Repomix im Check: Ihre Codebasis als eine KI-fertige Datei',
    intro: 'Repomix ist ein Kommandozeilenwerkzeug unter MIT-Lizenz, das ein Code-Repository in eine einzige Datei für ein Sprachmodell packt. Es läuft auf Ihrem Rechner und gibt es auch als [Web-Packer](https://repomix.com/de) und als [MCP-Server](https://repomix.com/de/guide/mcp-server) für KI-Agenten. Diese Rezension stützt sich auf die offizielle Dokumentation und das [GitHub-Repository](https://github.com/yamadashy/repomix), gelesen am 25. Dezember 2026; PromptQuorum hat Repomix weder installiert noch getestet.',
    metaDescription: 'Repomix macht aus einem Quellcode-Ordner eine einzige XML-, Markdown-, JSON- oder Textdatei mit Token-Zählung. Die MIT-lizenzierte CLI arbeitet offline.',
    twitterDescription: 'Repomix macht aus einem Quellcode-Ordner eine einzige XML-, Markdown-, JSON- oder Textdatei mit Token-Zählung. Die MIT-lizenzierte CLI arbeitet offline.',
    audience: 'Entwickler, die eine Codebasis an ein lokales oder gehostetes Modell geben möchten und wissen wollen, was auf ihrem Rechner bleibt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Repomix Test',
    targetKeywords: [
      'repomix',
      'repomix deutsch',
      'repomix mcp',
      'repomix sandbox',
      'repomix datenschutz',
      'codebasis für llm packen',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix macht aus einem Ordner mit Quellcode eine einzige XML-, Markdown-, JSON- oder Textdatei mit Token-Zahlen, die Sie einem Modell geben können.** **Binden Sie es per MCP an einen KI-Agenten an, setzen Sie das Sandbox-Flag: Standardmäßig liest es jeden Pfad, den Ihr Benutzerkonto lesen darf.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt Repomix meinen Code irgendwohin?',
        answer: 'Das Kommandozeilenwerkzeug laut Datenschutzseite nicht: Nach der Installation arbeitet es offline und erhebt keine Telemetrie. Bei der Website ist es anders, dort hochgeladene Dateien werden auf Servern des Anbieters verarbeitet.',
        bullets: [
          'Kostenlos und quelloffen unter MIT-Lizenz.',
          'Benötigt Node.js 22 oder neuer oder Docker.',
          'Ein KI-Modell ist nicht enthalten; Sie geben die Ausgabe an eines weiter.',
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
        label: 'Bevor Sie Repomix installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Repomix?',
        anchor: 'what-is-repomix',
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
        label: 'Wichtigste Funktionen',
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
            text: 'Repomix ist ein kostenloses Werkzeug, das ein ganzes Repository auf Ihrem Rechner in eine KI-lesbare Datei packt.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Befehl im Projektordner liefert eine einzelne Datei für ein Chat-Modell oder ein lokales Modell.',
          },
        ],
        items: [
          'Pflege: Version v1.19.0 wurde am 8. November 2026 [veröffentlicht](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), Code wurde am 24. Dezember 2026 eingecheckt; eine Warnung wegen eines verwaisten Projekts entfällt.',
          'Geheimnisse: Eine [Secretlint-Prüfung](https://repomix.com/de/guide/security) lässt Dateien mit bekannten Zugangsdaten-Formaten weg.',
          'Größe: Die experimentelle Option `--compress` behält Signaturen und entfernt Funktionsrümpfe.',
          'Autor: Kazuki Yamada, der auf GitHub Tokio angibt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Issue-Tracker des Projekts. PromptQuorum hat Repomix nicht ausgeführt; Ausgabequalität und Token-Ersparnis sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Repomix installieren',
        content: [
          '**Zwei Voreinstellungen zählen: was der MCP-Server lesen darf und wo die Website Ihre Dateien verarbeitet.**',
        ],
        items: [
          'Was die Startseite nicht voranstellt: Laut [MCP-Anleitung](https://repomix.com/de/guide/mcp-server) kann der Server standardmäßig jeden Pfad lesen, den der Benutzer lesen darf. Starten Sie ihn mit `repomix --mcp --sandbox`, um ihn auf einen Ordner zu begrenzen.',
          'Uploads auf der Website: Laut [Datenschutzerklärung](https://repomix.com/de/guide/privacy) werden ZIP-Dateien und Ordner vorübergehend auf Repomix-Servern gespeichert und nach der Verarbeitung gelöscht; die Seite nutzt Google Analytics und Cloudflare Turnstile.',
          'Vorsicht: GitHub listet [Sicherheitshinweise](https://github.com/yamadashy/repomix/security/advisories), darunter zwei als hoch eingestufte, behoben in 1.14.1 und 1.18.1. Nutzen Sie eine aktuelle Version, vor allem bei fremden Repositories.',
          'Bekannte Grenzen: Offene Nutzermeldungen besagen, dass [`--compress` mehrzeilige Python-Funktionen verlieren](https://github.com/yamadashy/repomix/issues/2104) und [`--remove-comments` Rust-Code abschneiden](https://github.com/yamadashy/repomix/issues/2060) kann.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Repomix nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'Was ist Repomix?',
        content: [
          '**Repomix sammelt die Dateien eines Projekts, beachtet `.gitignore` und schreibt sie mit Verzeichnisbaum und Token-Zahlen in ein Dokument.** Standardformat ist XML; Markdown, JSON und Reintext sind möglich.',
          'Fragen zum Code beantwortet es selbst nicht. Die Ausgabe geben Sie an ein Modell Ihrer Wahl, das auch auf Ihrem Rechner laufen kann; prüfen Sie dann, ob die Token-Zahl ins Kontextfenster passt. Mit `--token-budget` schlägt der Befehl fehl, wenn die Ausgabe eine gesetzte Grenze überschreitet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Der schnellste Start ist ein Befehl im Projektordner: `npx repomix@latest`.** Die [Installationsanleitung](https://repomix.com/de/guide/installation) nennt die dauerhaften Wege.',
        ],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'npm',
            'So bekommen Sie es': '`npm install -g repomix`',
          },
          {
            Option: 'Homebrew',
            'So bekommen Sie es': '`brew install repomix`',
          },
          {
            Option: 'Docker',
            'So bekommen Sie es': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[repomix.com](https://repomix.com/de), ohne Installation',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            Option: 'Datenschutz',
            'So bekommen Sie es': '[Datenschutzerklärung](https://repomix.com/de/guide/privacy)',
          },
        ],
        note: 'Für das Kommandozeilenwerkzeug brauchen Sie ein Terminal. Browser-Erweiterungen fügen auf GitHub-Seiten eine Schaltfläche hinzu.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: ['**Repomix ist genügsam, weil es nur Dateien liest und formatiert.**'],
        columns: ['Punkt', 'Laut den Quellen'],
        rows: [
          {
            Punkt: 'Laufzeit',
            'Laut den Quellen': 'Node.js 22 oder neuer (npm-Paket) oder Docker',
          },
          {
            Punkt: 'KI-Modell',
            'Laut den Quellen': 'Nicht enthalten',
          },
          {
            Punkt: 'Internet',
            'Laut den Quellen': 'Für Installation und entfernte Repositories',
          },
          {
            Punkt: 'Entferntes Packen',
            'Laut den Quellen': 'Git muss installiert sein',
          },
          {
            Punkt: 'GPU',
            'Laut den Quellen': 'Nicht nötig',
          },
        ],
        note: 'Speicher- und Grafikanforderungen ergeben sich aus dem Modell, dem Sie die Ausgabe geben.',
      },
      features: {
        id: 'key-features',
        title: 'Wichtigste Funktionen',
        content: ['**Dokumentierte Funktionen; keine wurde hier getestet.**'],
        items: [
          '**Dateiauswahl:** Ein- und Ausschlussmuster oder eine Dateiliste über die Standardeingabe.',
          '**Git-Kontext:** Optionen ergänzen Diffs und Commit-Protokolle.',
          '**Entfernte Repositories:** `--remote` klont und packt ein GitHub-Repository; dessen Konfigurationsdateien gelten standardmäßig nicht als vertrauenswürdig.',
          '**Komprimierung:** `--compress` erhält mit Tree-sitter die Struktur; die [Doku](https://repomix.com/de/guide/code-compress) nennt das experimentell.',
          '**Agentennutzung:** MCP-Server-Modus und Erzeugung von Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzseite verarbeitet das Kommandozeilenwerkzeug lokal; Ihr Code geht also erst hinaus, wenn Sie die Ausgabe versenden oder ein KI-Agent mit dem MCP-Server sie an ein gehostetes Modell weitergibt.** Ein gehosteter Chatdienst erhält alles, was Sie dort einfügen; ein lokales Modell lässt es auf Ihrem Rechner.',
          'Die [Sicherheitsseite](https://repomix.com/de/guide/security) beschreibt die Prüfung als Erkennung sensibler Daten. Geheimnisse in ungewöhnlichen Formaten kann sie übersehen, lesen Sie die Ausgabe also vor dem Teilen. Mit `--no-security-check` lässt sich die Prüfung abschalten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Angaben zu Offline-Betrieb und fehlender Telemetrie stammen vom Anbieter. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die Chat-Modelle für Code-Reviews nutzen** und das ganze Projekt in einem Anhang wollen.',
          '**Nutzer lokaler Modelle,** die vor dem Laden in einen begrenzten Kontext die Token-Zahl brauchen.',
          '**Nicht für sehr große Repositories bei kleinem Kontext:** Ein Coding-Agent, der Dateien bei Bedarf liest, passt besser.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Token-Ersparnis:** Hier wurden weder Komprimierung noch Größen gemessen.',
          '**Geheimnis-Erkennung:** Welche Zugangsdaten die Prüfung findet, haben wir nicht getestet.',
          '**Stand der Fehler:** Die beiden Meldungen oben waren beim Lesen offen; eine spätere Version kann sie beheben.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['Werkzeug', 'Was es tut', 'Wählen Sie es, wenn'],
        rows: [
          {
            Werkzeug: '[Aider](/de/power-local-llm/aider-review)',
            'Was es tut': 'Coding-Assistent im Terminal, der Ihr Repository ändert',
            'Wählen Sie es, wenn': 'Sie Änderungen statt einer Datei wollen',
          },
          {
            Werkzeug: '[Cline](/de/power-local-llm/cline-review)',
            'Was es tut': 'Coding-Agent im Editor',
            'Wählen Sie es, wenn': 'das Modell Dateien selbst öffnen soll',
          },
          {
            Werkzeug: '[opencode](/de/power-local-llm/opencode-review)',
            'Was es tut': 'Quelloffener Coding-Agent fürs Terminal',
            'Wählen Sie es, wenn': 'Sie im Terminal mit Agenten arbeiten',
          },
        ],
        note: 'Das sind Coding-Agenten, ein anderer Ansatz als das Packen von Dateien. Die README verweist Python-Nutzer außerdem auf Gitingest.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Repomix kostenlos?',
            a: 'Ja. Der Code steht unter der MIT-Lizenz.',
          },
          {
            q: 'Kann ich Repomix mit einem lokalen Modell nutzen?',
            a: 'Ja. Die Ausgabe ist eine gewöhnliche Datei; jede lokale Chat-App, die Text annimmt, kann sie lesen, sofern sie ins Kontextfenster passt.',
          },
          {
            q: 'Ändert --sandbox die normale Kommandozeile?',
            a: 'Nein. Es gilt für den MCP-Modus und schaltet dort auch entferntes Packen, Skill-Erzeugung und das Anhängen fremder Ausgaben ab.',
          },
          {
            q: 'Gibt es eine Editor-Erweiterung?',
            a: 'Die README nennt Repomix Runner für VS Code, eine von der Community gepflegte Erweiterung eines anderen Autors.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Repomix ist ein kleines, klar umrissenes Werkzeug, um einem Modell eine Codebasis vorzulegen. Nutzen Sie für privaten Code die Kommandozeile, setzen Sie vor dem Anbinden eines Agenten die Sandbox und lesen Sie die Ausgabe einmal vor dem Teilen. Die Website ist nichts für Code, den Sie keinem Dritten hochladen dürfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repomix-Repository](https://github.com/yamadashy/repomix), README und Lizenz.',
          '[Datenschutzerklärung](https://repomix.com/de/guide/privacy) und [Sicherheitsseite](https://repomix.com/de/guide/security).',
          '[MCP-Anleitung](https://repomix.com/de/guide/mcp-server) und [Komprimierungs-Anleitung](https://repomix.com/de/guide/code-compress).',
          '[Release v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), 8. November 2026.',
          '[Sicherheitshinweise](https://github.com/yamadashy/repomix/security/advisories) auf GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Aider-Rezension](/de/power-local-llm/aider-review), ein Coding-Assistent im Terminal.',
          '[Cline-Rezension](/de/power-local-llm/cline-review), ein Agent im Editor.',
          '[opencode-Rezension](/de/power-local-llm/opencode-review), ein quelloffener Terminal-Agent.',
          '[Verzeichnis für lokale KI-Software](/de/directory), weitere Werkzeuge für lokale KI.',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-es.webp',
    title: 'Repomix: tu código en un solo archivo listo para IA',
    seoTitle: 'Repomix: tu código en un solo archivo listo para IA',
    intro: 'Repomix es una herramienta de línea de comandos con licencia MIT que empaqueta un repositorio de código en un solo archivo para un modelo de lenguaje. Se ejecuta en tu equipo y también existe como [empaquetador web](https://repomix.com/es) y como [servidor MCP](https://repomix.com/es/guide/mcp-server) para agentes de IA. Este análisis se basa en la documentación oficial y el [repositorio de GitHub](https://github.com/yamadashy/repomix), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Repomix.',
    metaDescription: 'Repomix convierte tu carpeta de código en un archivo XML, Markdown, JSON o texto con recuento de tokens. CLI con licencia MIT, sin conexión.',
    twitterDescription: 'Repomix convierte tu carpeta de código en un archivo XML, Markdown, JSON o texto con recuento de tokens. CLI con licencia MIT, sin conexión.',
    audience: 'Desarrolladores que quieren dar su código a un modelo local o alojado y necesitan saber qué se queda en su equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Repomix',
    targetKeywords: [
      'repomix',
      'repomix español',
      'repomix mcp',
      'repomix sandbox',
      'repomix privacidad',
      'empaquetar código para llm',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix convierte una carpeta de código en un único archivo XML, Markdown, JSON o de texto con recuento de tokens, listo para un modelo.** **Si lo conectas a un agente de IA por MCP, añade la opción sandbox, porque por defecto puede leer cualquier ruta que tu usuario pueda leer.**',
    quickAnswerTop: {
      es: {
        question: '¿Repomix envía mi código a algún sitio?',
        answer: 'La herramienta de línea de comandos no, según su página de privacidad: funciona sin conexión tras instalarse y no recoge telemetría. La web es distinta, porque lo que subes allí se procesa en servidores del autor.',
        bullets: [
          'Gratis y de código abierto con licencia MIT.',
          'Necesita Node.js 22 o posterior, o Docker.',
          'No incluye modelo de IA; tú llevas la salida a uno.',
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
        label: 'Antes de instalar Repomix',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Repomix?',
        anchor: 'what-is-repomix',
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
        label: 'Funciones principales',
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
            text: 'Repomix es una herramienta gratuita que empaqueta un repositorio entero en un archivo legible por IA en tu propio equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Ejecutas un comando en la carpeta del proyecto y obtienes un archivo para un chat o un modelo local.',
          },
        ],
        items: [
          'Mantenimiento: la versión v1.19.0 se [publicó](https://github.com/yamadashy/repomix/releases/tag/v1.19.0) el 8 de noviembre de 2026 y hay código del 24 de diciembre de 2026, así que no corresponde aviso de abandono.',
          'Secretos: una [comprobación con Secretlint](https://repomix.com/es/guide/security) excluye archivos con formatos de credenciales conocidos.',
          'Tamaño: la opción experimental `--compress` conserva las firmas y quita el cuerpo de las funciones.',
          'Autor: Kazuki Yamada, que indica Tokio en GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el registro de incidencias del proyecto. PromptQuorum no ha ejecutado Repomix, así que no valora la calidad de la salida ni el ahorro de tokens.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Repomix',
        content: [
          '**Importan dos ajustes por defecto: qué puede leer el servidor MCP y dónde procesa la web tus archivos.**',
        ],
        items: [
          'Lo que la portada no pone por delante: la [guía de MCP](https://repomix.com/es/guide/mcp-server) dice que el servidor puede leer por defecto cualquier ruta que pueda leer el usuario. Arráncalo con `repomix --mcp --sandbox` para limitarlo a una carpeta.',
          'Subidas a la web: según la [política de privacidad](https://repomix.com/es/guide/privacy), los ZIP y carpetas se guardan temporalmente en servidores de Repomix y se borran tras procesarlos; el sitio usa Google Analytics y Cloudflare Turnstile.',
          'Cuidado: GitHub lista [avisos de seguridad](https://github.com/yamadashy/repomix/security/advisories), entre ellos dos de gravedad alta corregidos en 1.14.1 y 1.18.1. Usa una versión actual, sobre todo con repositorios que no escribiste tú.',
          'Límites conocidos: informes de usuarios abiertos dicen que [`--compress` puede perder funciones de Python de varias líneas](https://github.com/yamadashy/repomix/issues/2104) y que [`--remove-comments` puede cortar código Rust](https://github.com/yamadashy/repomix/issues/2060).',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Repomix.',
      },
      overview: {
        id: 'what-is-repomix',
        title: '¿Qué es Repomix?',
        content: [
          '**Repomix reúne los archivos de un proyecto, respeta `.gitignore` y los escribe en un documento con árbol de directorios y recuento de tokens.** El formato por defecto es XML; también hay Markdown, JSON y texto plano.',
          'No responde preguntas sobre tu código. Entregas la salida al modelo que elijas, que puede ejecutarse en tu equipo; comprueba entonces que los tokens caben en su ventana de contexto. La opción `--token-budget` hace que el comando falle si la salida supera el límite que fijes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La forma más rápida es un comando en la carpeta del proyecto: `npx repomix@latest`.** La [guía de instalación](https://repomix.com/es/guide/installation) recoge las opciones permanentes.',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'npm',
            'Cómo obtenerlo': '`npm install -g repomix`',
          },
          {
            'Opción': 'Homebrew',
            'Cómo obtenerlo': '`brew install repomix`',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[repomix.com](https://repomix.com/es), sin instalar',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Política de privacidad](https://repomix.com/es/guide/privacy)',
          },
        ],
        note: 'La herramienta de línea de comandos requiere un terminal. Las extensiones de navegador añaden un botón en las páginas de GitHub.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**Repomix es ligero, porque solo lee y da formato a archivos.**'],
        columns: ['Elemento', 'Según las fuentes'],
        rows: [
          {
            Elemento: 'Entorno',
            'Según las fuentes': 'Node.js 22 o posterior (paquete npm), o Docker',
          },
          {
            Elemento: 'Modelo de IA',
            'Según las fuentes': 'No incluido',
          },
          {
            Elemento: 'Internet',
            'Según las fuentes': 'Para instalar y empaquetar repositorios remotos',
          },
          {
            Elemento: 'Empaquetado remoto',
            'Según las fuentes': 'Git debe estar instalado',
          },
          {
            Elemento: 'GPU',
            'Según las fuentes': 'No hace falta',
          },
        ],
        note: 'La memoria y la gráfica dependen del modelo al que entregues la salida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones principales',
        content: ['**Son funciones documentadas; aquí no se probó ninguna.**'],
        items: [
          '**Selección de archivos:** patrones de inclusión y exclusión, o una lista por la entrada estándar.',
          '**Contexto de Git:** opciones que añaden diffs e historial de commits.',
          '**Repositorios remotos:** `--remote` clona y empaqueta un repositorio de GitHub; sus archivos de configuración no se consideran de confianza por defecto.',
          '**Compresión:** `--compress` usa Tree-sitter para conservar la estructura; la [documentación](https://repomix.com/es/guide/code-compress) la llama experimental.',
          '**Uso con agentes:** modo servidor MCP y generación de Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la página de privacidad, la línea de comandos procesa en local; tu código sale cuando envías la salida o cuando un agente de IA que usa el servidor MCP la pasa a un modelo alojado.** Un chat alojado recibe lo que pegues en él; un modelo local lo mantiene en tu equipo.',
          'La [página de seguridad](https://repomix.com/es/guide/security) describe la comprobación como detección de datos sensibles. Puede pasar por alto secretos con formatos poco habituales, así que lee la salida antes de compartirla. También se puede desactivar con `--no-security-check`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las afirmaciones sobre uso sin conexión y ausencia de telemetría son del autor. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que revisan código con modelos de chat** y quieren el proyecto entero en un adjunto.',
          '**Usuarios de modelos locales** que necesitan contar tokens antes de cargar código en un contexto limitado.',
          '**No para repositorios enormes con poco contexto:** encaja mejor un agente que lea los archivos cuando haga falta.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Ahorro de tokens:** aquí no se midió la compresión ni el tamaño.',
          '**Detección de secretos:** no probamos qué credenciales detecta.',
          '**Estado de los fallos:** los dos informes anteriores estaban abiertos al leerlos; una versión posterior puede corregirlos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['Herramienta', 'Qué hace', 'Elígela cuando'],
        rows: [
          {
            Herramienta: '[Aider](/es/power-local-llm/aider-review)',
            'Qué hace': 'Asistente de código en terminal que edita tu repositorio',
            'Elígela cuando': 'quieras cambios, no un archivo',
          },
          {
            Herramienta: '[Cline](/es/power-local-llm/cline-review)',
            'Qué hace': 'Agente de código dentro del editor',
            'Elígela cuando': 'el modelo deba abrir archivos solo',
          },
          {
            Herramienta: '[opencode](/es/power-local-llm/opencode-review)',
            'Qué hace': 'Agente de código abierto para terminal',
            'Elígela cuando': 'trabajes con agentes en el terminal',
          },
        ],
        note: 'Son agentes de código, un enfoque distinto al de empaquetar archivos. El README remite además a los usuarios de Python a Gitingest.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Repomix es gratis?',
            a: 'Sí. El código se publica con licencia MIT.',
          },
          {
            q: '¿Puedo usar Repomix con un modelo local?',
            a: 'Sí. La salida es un archivo normal que acepta cualquier app de chat local que admita texto, si cabe en la ventana de contexto.',
          },
          {
            q: '¿--sandbox cambia la línea de comandos normal?',
            a: 'No. Afecta al modo MCP, donde además desactiva el empaquetado remoto, la generación de skills y adjuntar salidas externas.',
          },
          {
            q: '¿Hay extensión para el editor?',
            a: 'El README cita Repomix Runner para VS Code, una extensión mantenida por la comunidad y de otro autor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Repomix es una herramienta pequeña y concreta para poner un código base delante de un modelo. Usa la línea de comandos para código privado, activa el sandbox antes de conectar un agente y lee la salida una vez antes de compartirla. Deja la web de lado para lo que no puedas subir a un tercero.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de Repomix](https://github.com/yamadashy/repomix), README y licencia.',
          '[Política de privacidad](https://repomix.com/es/guide/privacy) y [página de seguridad](https://repomix.com/es/guide/security).',
          '[Guía del servidor MCP](https://repomix.com/es/guide/mcp-server) y [guía de compresión](https://repomix.com/es/guide/code-compress).',
          '[Versión v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), 8 de noviembre de 2026.',
          '[Avisos de seguridad](https://github.com/yamadashy/repomix/security/advisories) en GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Aider](/es/power-local-llm/aider-review), un asistente de código en terminal.',
          '[Análisis de Cline](/es/power-local-llm/cline-review), un agente en el editor.',
          '[Análisis de opencode](/es/power-local-llm/opencode-review), un agente abierto de terminal.',
          '[Directorio de software de IA local](/es/directory), más herramientas de IA local.',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-fr.webp',
    title: 'Repomix : tout votre code dans un fichier prêt pour l’IA',
    seoTitle: 'Repomix : tout votre code dans un fichier prêt pour l’IA',
    intro: 'Repomix est un outil en ligne de commande sous licence MIT qui regroupe un dépôt de code en un seul fichier destiné à un modèle de langage. Il tourne sur votre ordinateur et existe aussi en [version web](https://repomix.com/fr) et en [serveur MCP](https://repomix.com/fr/guide/mcp-server) pour agents IA. Cet avis repose sur la documentation officielle et le [dépôt GitHub](https://github.com/yamadashy/repomix), consultés le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Repomix.',
    metaDescription: 'Repomix transforme un dossier de code en un fichier XML, Markdown, JSON ou texte avec décompte de tokens. CLI sous licence MIT, hors ligne.',
    twitterDescription: 'Repomix transforme un dossier de code en un fichier XML, Markdown, JSON ou texte avec décompte de tokens. CLI sous licence MIT, hors ligne.',
    audience: 'Développeurs qui veulent confier leur code à un modèle local ou hébergé et savoir ce qui reste sur leur machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Repomix',
    targetKeywords: [
      'repomix',
      'repomix avis',
      'repomix mcp',
      'repomix sandbox',
      'repomix confidentialité',
      'regrouper du code pour llm',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix transforme un dossier de code source en un seul fichier XML, Markdown, JSON ou texte, avec le nombre de tokens, prêt pour un modèle.** **Si vous le reliez à un agent IA via MCP, ajoutez l\'option sandbox : par défaut, il peut lire tout chemin accessible à votre compte.**',
    quickAnswerTop: {
      fr: {
        question: 'Repomix envoie-t-il mon code quelque part ?',
        answer: 'Pas l\'outil en ligne de commande, selon sa page de confidentialité : il fonctionne hors ligne après installation et ne collecte aucune télémétrie. Le site web diffère, car les fichiers qu\'on y dépose sont traités sur les serveurs de l\'auteur.',
        bullets: [
          'Gratuit et open source sous licence MIT.',
          'Exige Node.js 22 ou plus récent, ou Docker.',
          'Aucun modèle d\'IA fourni ; vous lui apportez la sortie.',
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
        label: 'Avant d\'installer Repomix',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Repomix ?',
        anchor: 'what-is-repomix',
      },
      {
        label: 'L\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions principales',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s\'adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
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
            text: 'Repomix est un outil gratuit qui regroupe tout un dépôt en un fichier lisible par une IA, sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Une commande dans le dossier du projet produit un fichier unique à donner à un chat ou à un modèle local.',
          },
        ],
        items: [
          'Maintenance : la version v1.19.0 a été [publiée](https://github.com/yamadashy/repomix/releases/tag/v1.19.0) le 8 novembre 2026 et du code a été ajouté le 24 décembre 2026, aucun avertissement de délaissement ne s\'applique.',
          'Secrets : un [contrôle Secretlint](https://repomix.com/fr/guide/security) écarte les fichiers correspondant à des formats d\'identifiants connus.',
          'Taille : l\'option expérimentale `--compress` garde les signatures et retire le corps des fonctions.',
          'Auteur : Kazuki Yamada, qui indique Tokyo sur GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur la documentation et le suivi des tickets du projet. PromptQuorum n\'a pas exécuté Repomix : qualité de sortie et économie de tokens ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Repomix',
        content: [
          '**Deux réglages par défaut comptent : ce que le serveur MCP peut lire et où le site traite vos fichiers.**',
        ],
        items: [
          'Ce que l\'accueil ne met pas en avant : selon le [guide MCP](https://repomix.com/fr/guide/mcp-server), le serveur peut par défaut lire tout chemin accessible à l\'utilisateur. Lancez-le avec `repomix --mcp --sandbox` pour le limiter à un dossier.',
          'Envois sur le site : selon la [politique de confidentialité](https://repomix.com/fr/guide/privacy), les archives ZIP et dossiers sont stockés temporairement sur les serveurs Repomix puis supprimés après traitement ; le site utilise Google Analytics et Cloudflare Turnstile.',
          'Prudence : GitHub publie des [avis de sécurité](https://github.com/yamadashy/repomix/security/advisories), dont deux de gravité élevée corrigés en 1.14.1 et 1.18.1. Utilisez une version à jour, surtout sur des dépôts que vous n\'avez pas écrits.',
          'Limites connues : des signalements ouverts indiquent que [`--compress` peut perdre des fonctions Python sur plusieurs lignes](https://github.com/yamadashy/repomix/issues/2104) et que [`--remove-comments` peut tronquer du code Rust](https://github.com/yamadashy/repomix/issues/2060).',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Repomix.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'Qu\'est-ce que Repomix ?',
        content: [
          '**Repomix rassemble les fichiers d\'un projet, respecte `.gitignore` et les écrit dans un document avec arborescence et nombre de tokens.** XML est le format par défaut ; Markdown, JSON et texte brut sont possibles.',
          'Il ne répond pas aux questions sur votre code. Vous confiez la sortie au modèle de votre choix, éventuellement exécuté sur votre machine ; vérifiez alors que les tokens tiennent dans sa fenêtre de contexte. L\'option `--token-budget` fait échouer la commande si la sortie dépasse la limite fixée.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L\'obtenir',
        content: [
          '**Le plus rapide est une commande dans le dossier du projet : `npx repomix@latest`.** Le [guide d\'installation](https://repomix.com/fr/guide/installation) détaille les options permanentes.',
        ],
        columns: ['Option', 'Comment l\'obtenir'],
        rows: [
          {
            Option: 'npm',
            'Comment l\'obtenir': '`npm install -g repomix`',
          },
          {
            Option: 'Homebrew',
            'Comment l\'obtenir': '`brew install repomix`',
          },
          {
            Option: 'Docker',
            'Comment l\'obtenir': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[repomix.com](https://repomix.com/fr), sans installation',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': '[Politique de confidentialité](https://repomix.com/fr/guide/privacy)',
          },
        ],
        note: 'L\'outil en ligne de commande nécessite un terminal. Des extensions de navigateur ajoutent un bouton sur les pages GitHub.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Repomix est léger, car il ne fait que lire et mettre en forme des fichiers.**',
        ],
        columns: ['Élément', 'Selon les sources'],
        rows: [
          {
            'Élément': 'Environnement',
            'Selon les sources': 'Node.js 22 ou plus récent (paquet npm), ou Docker',
          },
          {
            'Élément': 'Modèle d\'IA',
            'Selon les sources': 'Non fourni',
          },
          {
            'Élément': 'Internet',
            'Selon les sources': 'Pour l\'installation et les dépôts distants',
          },
          {
            'Élément': 'Dépôts distants',
            'Selon les sources': 'Git doit être installé',
          },
          {
            'Élément': 'GPU',
            'Selon les sources': 'Inutile',
          },
        ],
        note: 'La mémoire et la carte graphique dépendent du modèle auquel vous donnez la sortie.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions principales',
        content: ['**Fonctions documentées ; aucune n\'a été testée ici.**'],
        items: [
          '**Choix des fichiers :** motifs d\'inclusion et d\'exclusion, ou liste via l\'entrée standard.',
          '**Contexte Git :** des options ajoutent les diffs et l\'historique des commits.',
          '**Dépôts distants :** `--remote` clone et regroupe un dépôt GitHub ; ses fichiers de configuration ne sont pas jugés fiables par défaut.',
          '**Compression :** `--compress` s\'appuie sur Tree-sitter pour garder la structure ; la [documentation](https://repomix.com/fr/guide/code-compress) la dit expérimentale.',
          '**Usage par agents :** mode serveur MCP et génération de Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la page de confidentialité, la ligne de commande travaille en local ; votre code sort quand vous envoyez la sortie, ou quand un agent IA utilisant le serveur MCP la transmet à un modèle hébergé.** Un chat hébergé reçoit ce que vous y collez ; un modèle local le garde chez vous.',
          'La [page sécurité](https://repomix.com/fr/guide/security) présente ce contrôle comme une détection de données sensibles. Des secrets au format inhabituel peuvent lui échapper : relisez la sortie avant de la partager. L\'option `--no-security-check` le désactive.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le fonctionnement hors ligne et l\'absence de télémétrie sont des déclarations de l\'auteur. PromptQuorum n\'a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Développeurs qui font relire du code par un modèle de chat** et veulent tout le projet en une pièce jointe.',
          '**Utilisateurs de modèles locaux** qui doivent compter les tokens avant de charger du code dans un contexte limité.',
          '**Pas pour d\'énormes dépôts avec peu de contexte :** un agent qui lit les fichiers à la demande convient mieux.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Économie de tokens :** ni compression ni taille n\'ont été mesurées ici.',
          '**Détection des secrets :** nous n\'avons pas testé quels identifiants sont repérés.',
          '**État des bogues :** les deux signalements ci-dessus étaient ouverts à la lecture ; une version ultérieure peut les corriger.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Outil', 'Ce qu\'il fait', 'À choisir si'],
        rows: [
          {
            Outil: '[Aider](/fr/power-local-llm/aider-review)',
            'Ce qu\'il fait': 'Assistant de code en terminal qui modifie le dépôt',
            'À choisir si': 'vous voulez des modifications',
          },
          {
            Outil: '[Cline](/fr/power-local-llm/cline-review)',
            'Ce qu\'il fait': 'Agent de code dans l\'éditeur',
            'À choisir si': 'le modèle doit ouvrir les fichiers lui-même',
          },
          {
            Outil: '[opencode](/fr/power-local-llm/opencode-review)',
            'Ce qu\'il fait': 'Agent de code open source en terminal',
            'À choisir si': 'vous travaillez avec des agents en terminal',
          },
        ],
        note: 'Ce sont des agents de code, une autre approche que le regroupement de fichiers. Le README oriente aussi les utilisateurs de Python vers Gitingest.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Repomix est-il gratuit ?',
            a: 'Oui. Le code est publié sous licence MIT.',
          },
          {
            q: 'Puis-je utiliser Repomix avec un modèle local ?',
            a: 'Oui. La sortie est un fichier ordinaire, accepté par toute application de chat locale qui lit du texte, s\'il tient dans la fenêtre de contexte.',
          },
          {
            q: '--sandbox change-t-il la ligne de commande normale ?',
            a: 'Non. Il concerne le mode MCP, où il désactive aussi les dépôts distants, la génération de skills et l\'ajout de sorties externes.',
          },
          {
            q: 'Existe-t-il une extension d\'éditeur ?',
            a: 'Le README cite Repomix Runner pour VS Code, une extension communautaire d\'un autre auteur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Repomix est un petit outil ciblé pour mettre une base de code sous les yeux d\'un modèle. Préférez la ligne de commande pour le code privé, activez le sandbox avant de brancher un agent et relisez la sortie avant de la partager. Évitez le site pour ce que vous n\'avez pas le droit de confier à un tiers.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt Repomix](https://github.com/yamadashy/repomix), README et licence.',
          '[Politique de confidentialité](https://repomix.com/fr/guide/privacy) et [page sécurité](https://repomix.com/fr/guide/security).',
          '[Guide du serveur MCP](https://repomix.com/fr/guide/mcp-server) et [guide de compression](https://repomix.com/fr/guide/code-compress).',
          '[Version v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), 8 novembre 2026.',
          '[Avis de sécurité](https://github.com/yamadashy/repomix/security/advisories) sur GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Aider](/fr/power-local-llm/aider-review), un assistant de code en terminal.',
          '[Avis sur Cline](/fr/power-local-llm/cline-review), un agent dans l\'éditeur.',
          '[Avis sur opencode](/fr/power-local-llm/opencode-review), un agent open source en terminal.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory), d\'autres outils d\'IA locale.',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-ja.webp',
    title: 'Repomix：コードベースをAI向け1ファイルに',
    seoTitle: 'Repomix：コードベースをAI向け1ファイルに',
    intro: 'RepomixはMITライセンスのコマンドラインツールで、コードのリポジトリを言語モデル向けの1ファイルにまとめます。自分のPCで動くほか、[Web版](https://repomix.com/ja)とAIエージェント向けの[MCPサーバー](https://repomix.com/ja/guide/mcp-server)もあります。本記事は公式ドキュメントと[GitHubリポジトリ](https://github.com/yamadashy/repomix)を2026年12月25日に確認して作成しました。PromptQuorumはRepomixをインストールも検証もしていません。',
    metaDescription: 'Repomixはソースコードのフォルダを、トークン数付きの1つのXML、Markdown、JSON、テキストファイルにまとめます。MITライセンスのCLIはオフラインで動きます。',
    twitterDescription: 'Repomixはソースコードのフォルダを、トークン数付きの1つのXML、Markdown、JSON、テキストファイルにまとめます。MITライセンスのCLIはオフラインで動きます。',
    audience: 'コードをローカルやホスト型のモデルに渡したく、何がPCに残るのかを知りたい開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Repomix レビュー',
    targetKeywords: ['repomix', 'repomix 使い方', 'repomix mcp', 'repomix sandbox', 'repomix セキュリティ', 'コードをllmに渡す'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomixはソースコードのフォルダを、トークン数付きのXML、Markdown、JSON、テキストの1ファイルに変換し、モデルに渡せるようにします。** **MCPでAIエージェントにつなぐときはsandboxオプションを付けてください。既定では、あなたのユーザーが読めるパスはすべて読めます。**',
    quickAnswerTop: {
      ja: {
        question: 'Repomixはコードをどこかに送信しますか？',
        answer: 'プライバシーページによると、コマンドライン版は送信しません。インストール後はオフラインで動き、テレメトリも収集しません。Web版は別で、アップロードしたファイルは作者側のサーバーで処理されます。',
        bullets: [
          'MITライセンスの無料オープンソースです。',
          'Node.js 22以降かDockerが必要です。',
          'AIモデルは同梱されず、出力を自分でモデルに渡します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Repomixを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Repomixとは',
        anchor: 'what-is-repomix',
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
        label: '競合と代替候補',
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
            text: 'Repomixは、リポジトリ全体をAIが読める1ファイルに自分のPC上でまとめる無料ツールです。',
          },
          {
            type: 'plain-terms',
            text: 'プロジェクトのフォルダでコマンドを1つ実行すると、チャットやローカルモデルに渡せるファイルができます。',
          },
        ],
        items: [
          '保守状況：v1.19.0は2026年11月8日に[公開](https://github.com/yamadashy/repomix/releases/tag/v1.19.0)され、2026年12月24日にもコミットがあり、放置の警告は該当しません。',
          '秘密情報：[Secretlintによる検査](https://repomix.com/ja/guide/security)が、既知の認証情報の形式に一致するファイルを除外します。',
          'サイズ：実験的な`--compress`は、シグネチャを残して関数の中身を省きます。',
          '作者：Kazuki Yamada氏。GitHubで所在地を東京としています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトのドキュメントと課題一覧に基づきます。PromptQuorumは実行していないため、出力の質やトークン削減量は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Repomixを入れる前に',
        content: ['**確認すべき既定値は2つ。MCPサーバーが読める範囲と、Web版がファイルを処理する場所です。**'],
        items: [
          'トップページが前面に出さない点：[MCPガイド](https://repomix.com/ja/guide/mcp-server)によると、サーバーは既定でホストのユーザーが読めるパスをすべて読めます。`repomix --mcp --sandbox` で起動すると1フォルダに制限できます。',
          'Web版へのアップロード：[プライバシーポリシー](https://repomix.com/ja/guide/privacy)によると、ZIPやフォルダはRepomixのサーバーに一時保存され、処理後に削除されます。サイトはGoogle AnalyticsとCloudflare Turnstileを使います。',
          '注意：GitHubには[セキュリティ勧告](https://github.com/yamadashy/repomix/security/advisories)があり、深刻度「高」の2件は1.14.1と1.18.1で修正されています。特に他人のリポジトリを扱う場合は最新版を使ってください。',
          '既知の制限：[`--compress`が複数行のPython関数を落とす](https://github.com/yamadashy/repomix/issues/2104)、[`--remove-comments`がRustのコードを削る](https://github.com/yamadashy/repomix/issues/2060)という利用者の報告が未解決です。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはRepomixをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'Repomixとは',
        content: [
          '**Repomixはプロジェクトのファイルを集め、`.gitignore`を尊重しながら、ディレクトリ構成とトークン数を付けた1つの文書に書き出します。** 既定はXMLで、Markdown、JSON、プレーンテキストも選べます。',
          'コードへの質問に自分で答えるツールではありません。出力は好きなモデルに渡します。日本語で使う場合も、公式の[日本語版サイト](https://repomix.com/ja)で手順を確認でき、自分のPCのモデルに渡すならトークン数がコンテキストに収まるかを確かめてください。`--token-budget`を指定すると、出力が上限を超えたときにコマンドが失敗します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**最も手軽なのは、プロジェクトのフォルダで `npx repomix@latest` を実行する方法です。** 常用する場合は[インストールガイド](https://repomix.com/ja/guide/installation)を参照してください。',
        ],
        columns: ['項目', '入手先'],
        rows: [
          {
            '項目': 'npm',
            '入手先': '`npm install -g repomix`',
          },
          {
            '項目': 'Homebrew',
            '入手先': '`brew install repomix`',
          },
          {
            '項目': 'Docker',
            '入手先': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            '項目': '公式サイト',
            '入手先': '[repomix.com](https://repomix.com/ja)、インストール不要',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[yamadashy/repomix](https://github.com/yamadashy/repomix)、MIT',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[プライバシーポリシー](https://repomix.com/ja/guide/privacy)',
          },
        ],
        note: 'コマンドライン版にはターミナルが必要です。ブラウザ拡張を使うとGitHubのページにボタンが追加されます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**ファイルを読んで整形するだけなので、Repomixは軽量です。**'],
        columns: ['項目', '公開情報の記載'],
        rows: [
          {
            '項目': '実行環境',
            '公開情報の記載': 'Node.js 22以降（npmパッケージ）またはDocker',
          },
          {
            '項目': 'AIモデル',
            '公開情報の記載': '同梱なし',
          },
          {
            '項目': 'インターネット',
            '公開情報の記載': 'インストールとリモートリポジトリの処理に必要',
          },
          {
            '項目': 'リモート処理',
            '公開情報の記載': 'Gitのインストールが必要',
          },
          {
            '項目': 'GPU',
            '公開情報の記載': '不要',
          },
        ],
        note: 'メモリやGPUの要件は、出力を渡すモデル次第です。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: ['**いずれもドキュメント記載の機能で、本記事では検証していません。**'],
        items: [
          '**ファイル選択：** 対象と除外のパターン指定、または標準入力でのファイル一覧。',
          '**Gitの文脈：** 差分やコミット履歴を出力に追加。',
          '**リモートリポジトリ：** `--remote`でGitHubのリポジトリを取得して処理。その設定ファイルは既定で信頼しません。',
          '**圧縮：** `--compress`はTree-sitterで構造を残します。[ドキュメント](https://repomix.com/ja/guide/code-compress)は実験的機能としています。',
          '**エージェント連携：** MCPサーバーモードとClaude Agent Skillsの生成。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーページによると、コマンドライン版はPC内で処理します。コードが外に出るのは、出力を送る場合や、MCPサーバーを使うAIエージェントがホスト型モデルに渡す場合です。** ホスト型のチャットに貼れば相手に届き、ローカルモデルならPC内にとどまります。',
          '[セキュリティページ](https://repomix.com/ja/guide/security)はこの検査を機密情報の検出と説明しています。珍しい形式の秘密情報は見逃す可能性があるため、共有前に出力を確認してください。`--no-security-check`で無効にもできます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'オフライン動作とテレメトリなしは作者の説明です。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**チャット型モデルでコードレビューをする開発者。** プロジェクト全体を1つの添付にしたい場合。',
          '**ローカルモデルの利用者。** 限られたコンテキストに読み込む前にトークン数を知りたい場合。',
          '**巨大なリポジトリと小さなコンテキストには不向き。** 必要なファイルを都度読むコーディングエージェントが適します。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**トークン削減：** 圧縮率やサイズは測定していません。',
          '**秘密情報の検出：** どの認証情報を検出できるかは試していません。',
          '**不具合の状況：** 上の2件は確認時点で未解決でした。今後の版で直る可能性があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: ['ツール', '内容', '選ぶ場面'],
        rows: [
          {
            'ツール': '[Aider](/ja/power-local-llm/aider-review)',
            '内容': 'リポジトリを編集する端末型コーディング支援',
            '選ぶ場面': 'ファイルでなく変更が欲しい',
          },
          {
            'ツール': '[Cline](/ja/power-local-llm/cline-review)',
            '内容': 'エディタ内のコーディングエージェント',
            '選ぶ場面': 'モデルに自分でファイルを開かせたい',
          },
          {
            'ツール': '[opencode](/ja/power-local-llm/opencode-review)',
            '内容': 'オープンソースの端末型エージェント',
            '選ぶ場面': '端末でエージェントを使う',
          },
        ],
        note: 'これらはファイルをまとめる方式とは異なるコーディングエージェントです。READMEはPython利用者にGitingestも案内しています。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Repomixは無料ですか？',
            a: 'はい。コードはMITライセンスで公開されています。',
          },
          {
            q: 'ローカルモデルで使えますか？',
            a: 'はい。出力は普通のファイルなので、コンテキストに収まればテキストを受け付けるローカルのチャットアプリで読み込めます。',
          },
          {
            q: '--sandboxは通常のコマンドにも影響しますか？',
            a: 'いいえ。MCPモード向けの指定で、有効にするとリモート処理、スキル生成、外部出力の添付も無効になります。',
          },
          {
            q: 'エディタ拡張はありますか？',
            a: 'READMEはVS Code向けのRepomix Runnerを紹介しています。別の作者によるコミュニティ保守の拡張です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Repomixは、コード全体をモデルに見せるための小さく目的の明確なツールです。非公開コードにはコマンドライン版を使い、エージェントをつなぐ前にsandboxを指定し、共有前に出力を一度読んでください。第三者にアップロードできないコードはWeb版に入れないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Repomixリポジトリ](https://github.com/yamadashy/repomix)：READMEとライセンス。',
          '[プライバシーポリシー](https://repomix.com/ja/guide/privacy)と[セキュリティページ](https://repomix.com/ja/guide/security)。',
          '[MCPサーバーガイド](https://repomix.com/ja/guide/mcp-server)と[圧縮ガイド](https://repomix.com/ja/guide/code-compress)。',
          '[リリースv1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0)：2026年11月8日。',
          'GitHubの[セキュリティ勧告](https://github.com/yamadashy/repomix/security/advisories)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Aiderレビュー](/ja/power-local-llm/aider-review)：端末型のコーディング支援。',
          '[Clineレビュー](/ja/power-local-llm/cline-review)：エディタ内のエージェント。',
          '[opencodeレビュー](/ja/power-local-llm/opencode-review)：オープンソースの端末型エージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：その他のローカルAIツール。',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-pt.webp',
    title: 'Repomix: todo o seu código em um arquivo pronto para IA',
    seoTitle: 'Repomix: todo o seu código em um arquivo pronto para IA',
    intro: 'O Repomix é uma ferramenta de linha de comando sob licença MIT que junta um repositório de código em um único arquivo para um modelo de linguagem. Roda no seu computador e também existe como [empacotador web](https://repomix.com/pt-br) e como [servidor MCP](https://repomix.com/pt-br/guide/mcp-server) para agentes de IA. Esta análise se baseia na documentação oficial e no [repositório no GitHub](https://github.com/yamadashy/repomix), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Repomix.',
    metaDescription: 'Repomix transforma uma pasta de código em um arquivo XML, Markdown, JSON ou texto com contagem de tokens. CLI com licença MIT, offline.',
    twitterDescription: 'Repomix transforma uma pasta de código em um arquivo XML, Markdown, JSON ou texto com contagem de tokens. CLI com licença MIT, offline.',
    audience: 'Desenvolvedores que querem entregar o código a um modelo local ou hospedado e saber o que fica na própria máquina.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Repomix',
    targetKeywords: [
      'repomix',
      'repomix português',
      'repomix mcp',
      'repomix sandbox',
      'repomix privacidade',
      'empacotar código para llm',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Repomix transforma uma pasta de código em um único arquivo XML, Markdown, JSON ou de texto, com contagem de tokens, pronto para um modelo.** **Se ligá-lo a um agente de IA via MCP, use a opção sandbox, pois por padrão ele lê qualquer caminho que o seu usuário consegue ler.**',
    quickAnswerTop: {
      pt: {
        question: 'O Repomix envia meu código para algum lugar?',
        answer: 'A ferramenta de linha de comando não, segundo a página de privacidade: funciona offline após a instalação e não coleta telemetria. No site é diferente, pois o que você envia é processado nos servidores do autor.',
        bullets: [
          'Grátis e de código aberto sob licença MIT.',
          'Precisa de Node.js 22 ou mais novo, ou Docker.',
          'Não traz modelo de IA; você leva a saída até um.',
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
        label: 'Antes de instalar o Repomix',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Repomix?',
        anchor: 'what-is-repomix',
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
        label: 'Principais recursos',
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
            text: 'O Repomix é uma ferramenta gratuita que junta um repositório inteiro em um arquivo legível por IA no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Um comando na pasta do projeto gera um único arquivo para um chat ou um modelo local.',
          },
        ],
        items: [
          'Manutenção: a versão v1.19.0 foi [lançada](https://github.com/yamadashy/repomix/releases/tag/v1.19.0) em 8 de novembro de 2026 e houve código em 24 de dezembro de 2026, então não cabe aviso de abandono.',
          'Segredos: uma [verificação com Secretlint](https://repomix.com/pt-br/guide/security) deixa de fora arquivos com formatos conhecidos de credenciais.',
          'Tamanho: a opção experimental `--compress` mantém as assinaturas e remove o corpo das funções.',
          'Autor: Kazuki Yamada, que indica Tóquio no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação e nas issues do projeto. O PromptQuorum não executou o Repomix, então não avalia a qualidade da saída nem a economia de tokens.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Repomix',
        content: [
          '**Dois padrões importam: o que o servidor MCP pode ler e onde o site processa seus arquivos.**',
        ],
        items: [
          'O que a página inicial não destaca: segundo o [guia de MCP](https://repomix.com/pt-br/guide/mcp-server), o servidor pode ler por padrão qualquer caminho que o usuário possa ler. Inicie com `repomix --mcp --sandbox` para restringi-lo a uma pasta.',
          'Envios ao site: segundo a [política de privacidade](https://repomix.com/pt-br/guide/privacy), arquivos ZIP e pastas ficam temporariamente nos servidores do Repomix e são apagados após o processamento; o site usa Google Analytics e Cloudflare Turnstile.',
          'Cuidado: o GitHub lista [alertas de segurança](https://github.com/yamadashy/repomix/security/advisories), incluindo dois de gravidade alta corrigidos nas versões 1.14.1 e 1.18.1. Use uma versão atual, principalmente em repositórios que não são seus.',
          'Limites conhecidos: relatos de usuários em aberto dizem que [`--compress` pode perder funções Python de várias linhas](https://github.com/yamadashy/repomix/issues/2104) e que [`--remove-comments` pode cortar código Rust](https://github.com/yamadashy/repomix/issues/2060).',
        ],
        note: 'Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Repomix.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'O que é o Repomix?',
        content: [
          '**O Repomix reúne os arquivos de um projeto, respeita o `.gitignore` e os grava em um documento com árvore de diretórios e contagem de tokens.** XML é o formato padrão; também há Markdown, JSON e texto simples.',
          'Ele não responde perguntas sobre o código. Você entrega a saída ao modelo que quiser, que pode rodar na sua máquina; confira então se os tokens cabem na janela de contexto. A opção `--token-budget` faz o comando falhar quando a saída passa do limite definido.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O jeito mais rápido é um comando na pasta do projeto: `npx repomix@latest`.** O [guia de instalação](https://repomix.com/pt-br/guide/installation) lista as opções permanentes.',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'npm',
            'Como obter': '`npm install -g repomix`',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install repomix`',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[repomix.com](https://repomix.com/pt-br), sem instalar',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política de privacidade](https://repomix.com/pt-br/guide/privacy)',
          },
        ],
        note: 'A ferramenta de linha de comando exige terminal. Extensões de navegador adicionam um botão nas páginas do GitHub.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**O Repomix é leve, porque apenas lê e formata arquivos.**'],
        columns: ['Item', 'Segundo as fontes'],
        rows: [
          {
            Item: 'Ambiente',
            'Segundo as fontes': 'Node.js 22 ou mais novo (pacote npm), ou Docker',
          },
          {
            Item: 'Modelo de IA',
            'Segundo as fontes': 'Não incluído',
          },
          {
            Item: 'Internet',
            'Segundo as fontes': 'Para instalar e empacotar repositórios remotos',
          },
          {
            Item: 'Empacotamento remoto',
            'Segundo as fontes': 'O Git precisa estar instalado',
          },
          {
            Item: 'GPU',
            'Segundo as fontes': 'Desnecessária',
          },
        ],
        note: 'Memória e placa de vídeo dependem do modelo que vai receber a saída.',
      },
      features: {
        id: 'key-features',
        title: 'Principais recursos',
        content: ['**São recursos documentados; nenhum foi testado aqui.**'],
        items: [
          '**Seleção de arquivos:** padrões de inclusão e exclusão, ou uma lista pela entrada padrão.',
          '**Contexto do Git:** opções acrescentam diffs e histórico de commits.',
          '**Repositórios remotos:** `--remote` clona e empacota um repositório do GitHub; os arquivos de configuração dele não são confiáveis por padrão.',
          '**Compressão:** `--compress` usa Tree-sitter para preservar a estrutura; a [documentação](https://repomix.com/pt-br/guide/code-compress) a chama de experimental.',
          '**Uso por agentes:** modo servidor MCP e geração de Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a página de privacidade, a linha de comando processa localmente; o código sai quando você envia a saída ou quando um agente de IA que usa o servidor MCP a repassa a um modelo hospedado.** Um chat hospedado recebe o que você cola nele; um modelo local mantém tudo na sua máquina.',
          'A [página de segurança](https://repomix.com/pt-br/guide/security) descreve a verificação como detecção de dados sensíveis. Segredos em formatos incomuns podem passar, então leia a saída antes de compartilhar. Dá para desligá-la com `--no-security-check`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'As afirmações sobre funcionamento offline e ausência de telemetria são do autor. O PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que revisam código com modelos de chat** e querem o projeto inteiro em um anexo.',
          '**Usuários de modelos locais** que precisam contar tokens antes de carregar código em um contexto limitado.',
          '**Não é para repositórios enormes com pouco contexto:** um agente que lê arquivos sob demanda serve melhor.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Economia de tokens:** não houve medição de compressão nem de tamanho aqui.',
          '**Detecção de segredos:** não testamos quais credenciais são encontradas.',
          '**Situação dos bugs:** os dois relatos acima estavam abertos na leitura; uma versão posterior pode corrigi-los.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['Ferramenta', 'O que faz', 'Escolha quando'],
        rows: [
          {
            Ferramenta: '[Aider](/pt/power-local-llm/aider-review)',
            'O que faz': 'Assistente de código no terminal que edita o repositório',
            'Escolha quando': 'quiser mudanças, não um arquivo',
          },
          {
            Ferramenta: '[Cline](/pt/power-local-llm/cline-review)',
            'O que faz': 'Agente de código dentro do editor',
            'Escolha quando': 'o modelo deva abrir arquivos sozinho',
          },
          {
            Ferramenta: '[opencode](/pt/power-local-llm/opencode-review)',
            'O que faz': 'Agente de código aberto para terminal',
            'Escolha quando': 'trabalhar com agentes no terminal',
          },
        ],
        note: 'São agentes de código, uma abordagem diferente de empacotar arquivos. O README também indica o Gitingest a quem usa Python.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Repomix é grátis?',
            a: 'Sim. O código é publicado sob a licença MIT.',
          },
          {
            q: 'Posso usar o Repomix com um modelo local?',
            a: 'Sim. A saída é um arquivo comum, aceito por qualquer app de chat local que leia texto, desde que caiba na janela de contexto.',
          },
          {
            q: 'O --sandbox muda a linha de comando normal?',
            a: 'Não. Ele vale para o modo MCP, onde também desativa o empacotamento remoto, a geração de skills e o anexo de saídas externas.',
          },
          {
            q: 'Existe extensão para editor?',
            a: 'O README cita o Repomix Runner para VS Code, extensão mantida pela comunidade e de outro autor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Repomix é uma ferramenta pequena e objetiva para colocar uma base de código diante de um modelo. Use a linha de comando para código privado, ative o sandbox antes de conectar um agente e leia a saída uma vez antes de compartilhar. Deixe o site de fora para o que não pode ser enviado a terceiros.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do Repomix](https://github.com/yamadashy/repomix), README e licença.',
          '[Política de privacidade](https://repomix.com/pt-br/guide/privacy) e [página de segurança](https://repomix.com/pt-br/guide/security).',
          '[Guia do servidor MCP](https://repomix.com/pt-br/guide/mcp-server) e [guia de compressão](https://repomix.com/pt-br/guide/code-compress).',
          '[Versão v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0), 8 de novembro de 2026.',
          '[Alertas de segurança](https://github.com/yamadashy/repomix/security/advisories) no GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Aider](/pt/power-local-llm/aider-review), um assistente de código no terminal.',
          '[Análise do Cline](/pt/power-local-llm/cline-review), um agente no editor.',
          '[Análise do opencode](/pt/power-local-llm/opencode-review), um agente aberto de terminal.',
          '[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local.',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-ar.webp',
    title: 'Repomix: اجمع شيفرتك في ملف واحد جاهز للذكاء الاصطناعي',
    seoTitle: 'Repomix: اجمع شيفرتك في ملف واحد جاهز للذكاء الاصطناعي',
    intro: 'Repomix أداة سطر أوامر برخصة MIT تجمع مستودع الشيفرة في ملف واحد يُقدَّم لنموذج لغوي. تعمل على حاسوبك، وتتوفر أيضًا كـ[أداة على الويب](https://repomix.com) وكـ[خادم MCP](https://repomix.com/guide/mcp-server) لوكلاء الذكاء الاصطناعي. تستند هذه المراجعة إلى التوثيق الرسمي و[مستودع GitHub](https://github.com/yamadashy/repomix) كما قُرئا في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أداة Repomix ولم يختبرها.',
    metaDescription: 'يحوّل Repomix مجلد الشيفرة المصدرية إلى ملف واحد بصيغة XML أو Markdown أو JSON أو نص مع عدّ الرموز. أداة سطر الأوامر بترخيص MIT تعمل دون إنترنت.',
    twitterDescription: 'يحوّل Repomix مجلد الشيفرة المصدرية إلى ملف واحد بصيغة XML أو Markdown أو JSON أو نص مع عدّ الرموز. أداة سطر الأوامر بترخيص MIT تعمل دون إنترنت.',
    audience: 'المطوّرون الذين يريدون تقديم شيفرتهم لنموذج محلي أو مستضاف ومعرفة ما يبقى على أجهزتهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Repomix',
    targetKeywords: [
      'repomix',
      'مراجعة repomix',
      'repomix mcp',
      'repomix sandbox',
      'خصوصية repomix',
      'تجميع الشيفرة للنماذج اللغوية',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**تحوّل Repomix مجلد الشيفرة إلى ملف واحد بصيغة XML أو Markdown أو JSON أو نص، مع عدد الرموز، جاهز للنموذج.** **إذا ربطتها بوكيل ذكاء اصطناعي عبر MCP فأضف خيار sandbox، لأنها تقرأ افتراضيًا أي مسار يستطيع حسابك قراءته.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ترسل Repomix شيفرتي إلى أي مكان؟',
        answer: 'أداة سطر الأوامر لا ترسلها بحسب صفحة الخصوصية: تعمل دون اتصال بعد التثبيت ولا تجمع قياسات. أما الموقع فمختلف، إذ تُعالَج الملفات المرفوعة إليه على خوادم المطوّر.',
        bullets: [
          'مجانية ومفتوحة المصدر برخصة MIT.',
          'تحتاج إلى Node.js 22 أو أحدث، أو Docker.',
          'لا تتضمن نموذج ذكاء اصطناعي؛ أنت تقدّم الناتج لنموذج.',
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
        label: 'قبل تثبيت Repomix',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هي Repomix؟',
        anchor: 'what-is-repomix',
      },
      {
        label: 'الحصول عليها',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'أبرز الميزات',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن تناسب',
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
            text: 'Repomix أداة مجانية تجمع المستودع كله في ملف يقرؤه الذكاء الاصطناعي على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'أمر واحد في مجلد المشروع ينتج ملفًا واحدًا تعطيه لنموذج محادثة أو نموذج محلي.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/yamadashy/repomix/releases/tag/v1.19.0) الإصدار v1.19.0 في 8 نوفمبر 2026 وأضيفت شيفرة في 24 ديسمبر 2026، فلا ينطبق تحذير التوقف.',
          'الأسرار: يستبعد [فحص Secretlint](https://repomix.com/guide/security) الملفات المطابقة لصيغ بيانات اعتماد معروفة.',
          'الحجم: يحتفظ الخيار التجريبي `--compress` بتوقيعات الدوال ويحذف أجسامها.',
          'المطوّر: Kazuki Yamada، ويذكر طوكيو في حسابه على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى توثيق المشروع ومتتبع المشكلات. لم يشغّل PromptQuorum أداة Repomix، لذا لا تقييم لجودة الناتج أو توفير الرموز.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Repomix',
        content: [
          '**إعدادان افتراضيان مهمان: ما يستطيع خادم MCP قراءته، وأين يعالج الموقع ملفاتك.**',
        ],
        items: [
          'ما لا تبرزه الصفحة الرئيسية: يذكر [دليل MCP](https://repomix.com/guide/mcp-server) أن الخادم يستطيع افتراضيًا قراءة أي مسار يقرؤه المستخدم. شغّله بالأمر `repomix --mcp --sandbox` لحصره في مجلد واحد.',
          'الرفع عبر الموقع: بحسب [سياسة الخصوصية](https://repomix.com/guide/privacy) تُخزَّن ملفات ZIP والمجلدات مؤقتًا على خوادم Repomix وتُحذف بعد المعالجة، ويستخدم الموقع Google Analytics وCloudflare Turnstile.',
          'تنبيه: يسرد GitHub [تنبيهات أمنية](https://github.com/yamadashy/repomix/security/advisories)، منها اثنان بدرجة عالية أُصلحا في 1.14.1 و1.18.1. استخدم إصدارًا حديثًا، خاصة مع مستودعات لم تكتبها.',
          'قيود معروفة: تفيد بلاغات مستخدمين مفتوحة بأن [`--compress` قد يُسقط دوال Python متعددة الأسطر](https://github.com/yamadashy/repomix/issues/2104) وأن [`--remove-comments` قد يقطع شيفرة Rust](https://github.com/yamadashy/repomix/issues/2060).',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum أداة Repomix ولم يختبرها.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'ما هي Repomix؟',
        content: [
          '**تجمع Repomix ملفات المشروع مع مراعاة `.gitignore` وتكتبها في مستند واحد مع شجرة المجلدات وعدد الرموز.** الصيغة الافتراضية XML، وتتوفر Markdown وJSON والنص العادي.',
          'لا تجيب الأداة نفسها عن أسئلة حول شيفرتك. تقدّم الناتج لأي نموذج تختاره، وقد يعمل على جهازك، وعندها تأكد من أن عدد الرموز يناسب نافذة السياق. ومع `--token-budget` يفشل الأمر إذا تجاوز الناتج الحد الذي تضعه.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليها',
        content: [
          '**أسرع بداية أمر واحد في مجلد المشروع: `npx repomix@latest`.** ويعرض [دليل التثبيت](https://repomix.com/guide/installation) الخيارات الدائمة.',
        ],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'npm',
            'طريقة الحصول': '`npm install -g repomix`',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install repomix`',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[repomix.com](https://repomix.com) دون تثبيت',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[yamadashy/repomix](https://github.com/yamadashy/repomix)، MIT',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[سياسة الخصوصية](https://repomix.com/guide/privacy)',
          },
        ],
        note: 'تحتاج أداة سطر الأوامر إلى طرفية. وتضيف إضافات المتصفح زرًا في صفحات GitHub.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: ['**Repomix خفيفة لأنها تقرأ الملفات وتنسقها فقط.**'],
        columns: ['البند', 'ما تذكره المصادر'],
        rows: [
          {
            'البند': 'بيئة التشغيل',
            'ما تذكره المصادر': 'Node.js 22 أو أحدث (حزمة npm) أو Docker',
          },
          {
            'البند': 'نموذج الذكاء الاصطناعي',
            'ما تذكره المصادر': 'غير مضمّن',
          },
          {
            'البند': 'الإنترنت',
            'ما تذكره المصادر': 'للتثبيت ومعالجة المستودعات البعيدة',
          },
          {
            'البند': 'المعالجة البعيدة',
            'ما تذكره المصادر': 'يجب تثبيت Git',
          },
          {
            'البند': 'GPU',
            'ما تذكره المصادر': 'غير مطلوبة',
          },
        ],
        note: 'متطلبات الذاكرة وبطاقة الرسوميات تعود للنموذج الذي يستقبل الناتج.',
      },
      features: {
        id: 'key-features',
        title: 'أبرز الميزات',
        content: ['**هذه ميزات موثقة ولم يُختبر أي منها هنا.**'],
        items: [
          '**اختيار الملفات:** أنماط للتضمين والتجاهل، أو قائمة ملفات عبر الإدخال القياسي.',
          '**سياق Git:** خيارات تضيف الفروقات وسجل الإيداعات.',
          '**المستودعات البعيدة:** يستنسخ `--remote` مستودع GitHub ويجمعه، ولا يثق افتراضيًا بملفات إعداده.',
          '**الضغط:** يستخدم `--compress` مكتبة Tree-sitter للحفاظ على البنية، ويصفه [التوثيق](https://repomix.com/guide/code-compress) بأنه تجريبي.',
          '**استخدام الوكلاء:** وضع خادم MCP وتوليد Claude Agent Skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب صفحة الخصوصية تعالج أداة سطر الأوامر الملفات محليًا، فتغادر شيفرتك الجهاز حين ترسل الناتج، أو حين يمرره وكيل يستخدم خادم MCP إلى نموذج مستضاف.** خدمة المحادثة المستضافة تتلقى ما تلصقه فيها، أما النموذج المحلي فيبقيه على جهازك.',
          'تصف [صفحة الأمان](https://repomix.com/guide/security) الفحص بأنه كشف للبيانات الحساسة. وقد يفوته سر بصيغة غير مألوفة، فاقرأ الناتج قبل مشاركته. ويمكن تعطيله بالخيار `--no-security-check`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'العمل دون اتصال وغياب القياس عن بُعد هما تصريحا المطوّر. ولم يفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب',
        items: [
          '**المطوّرون الذين يراجعون الشيفرة بنماذج المحادثة** ويريدون المشروع كله في مرفق واحد.',
          '**مستخدمو النماذج المحلية** الذين يحتاجون إلى عدد الرموز قبل تحميل الشيفرة في سياق محدود.',
          '**لا تناسب المستودعات الضخمة مع سياق صغير:** وكيل برمجة يقرأ الملفات عند الحاجة أنسب.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**توفير الرموز:** لم يُقَس الضغط أو الحجم هنا.',
          '**كشف الأسرار:** لم نختبر أي بيانات اعتماد يلتقطها الفحص.',
          '**حالة الأخطاء:** كان البلاغان أعلاه مفتوحين وقت القراءة، وقد يصلحهما إصدار لاحق.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['الأداة', 'ما تفعله', 'اخترها عندما'],
        rows: [
          {
            'الأداة': '[Aider](/ar/power-local-llm/aider-review)',
            'ما تفعله': 'مساعد برمجة في الطرفية يعدّل المستودع',
            'اخترها عندما': 'تريد تعديلات لا ملفًا',
          },
          {
            'الأداة': '[Cline](/ar/power-local-llm/cline-review)',
            'ما تفعله': 'وكيل برمجة داخل المحرر',
            'اخترها عندما': 'تريد أن يفتح النموذج الملفات بنفسه',
          },
          {
            'الأداة': '[opencode](/ar/power-local-llm/opencode-review)',
            'ما تفعله': 'وكيل برمجة مفتوح المصدر للطرفية',
            'اخترها عندما': 'تعمل مع الوكلاء في الطرفية',
          },
        ],
        note: 'هذه وكلاء برمجة، وهي نهج مختلف عن تجميع الملفات. ويوجّه ملف README مستخدمي Python أيضًا إلى Gitingest.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Repomix مجانية؟',
            a: 'نعم، الشيفرة منشورة برخصة MIT.',
          },
          {
            q: 'هل يمكن استخدامها مع نموذج محلي؟',
            a: 'نعم. الناتج ملف عادي يقبله أي تطبيق محادثة محلي يقرأ النص، ما دام يتسع له السياق.',
          },
          {
            q: 'هل يغيّر --sandbox سطر الأوامر العادي؟',
            a: 'لا. يخص وضع MCP، ويعطّل فيه أيضًا المعالجة البعيدة وتوليد المهارات وإرفاق النواتج الخارجية.',
          },
          {
            q: 'هل توجد إضافة للمحرر؟',
            a: 'يذكر README إضافة Repomix Runner لـ VS Code، وهي من مطوّر آخر ويصونها المجتمع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Repomix أداة صغيرة محددة الغرض لعرض قاعدة الشيفرة على نموذج. استخدم سطر الأوامر للشيفرة الخاصة، وفعّل sandbox قبل ربط وكيل، واقرأ الناتج مرة قبل مشاركته. ولا ترفع إلى الموقع ما لا يجوز تسليمه لطرف ثالث.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Repomix](https://github.com/yamadashy/repomix): ملف README والرخصة.',
          '[سياسة الخصوصية](https://repomix.com/guide/privacy) و[صفحة الأمان](https://repomix.com/guide/security).',
          '[دليل خادم MCP](https://repomix.com/guide/mcp-server) و[دليل الضغط](https://repomix.com/guide/code-compress).',
          '[الإصدار v1.19.0](https://github.com/yamadashy/repomix/releases/tag/v1.19.0): 8 نوفمبر 2026.',
          '[التنبيهات الأمنية](https://github.com/yamadashy/repomix/security/advisories) على GitHub.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Aider](/ar/power-local-llm/aider-review): مساعد برمجة في الطرفية.',
          '[مراجعة Cline](/ar/power-local-llm/cline-review): وكيل داخل المحرر.',
          '[مراجعة opencode](/ar/power-local-llm/opencode-review): وكيل مفتوح المصدر للطرفية.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي.',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-zh.webp',
    title: 'Repomix：把代码库打包成一个 AI 可用文件',
    seoTitle: 'Repomix：把代码库打包成一个 AI 可用文件',
    intro: 'Repomix 是 MIT 许可的命令行工具，把代码仓库打包成一个文件交给语言模型。它在你自己的电脑上运行，另有[网页版](https://repomix.com/zh-cn)以及面向 AI 智能体的 [MCP 服务器](https://repomix.com/zh-cn/guide/mcp-server)。本文依据官方文档和 [GitHub 仓库](https://github.com/yamadashy/repomix)撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装也未测试 Repomix。',
    metaDescription: 'Repomix 把源码文件夹整理成带 token 计数的单个 XML、Markdown、JSON 或文本文件。MIT 许可的 CLI 可离线使用。',
    twitterDescription: 'Repomix 把源码文件夹整理成带 token 计数的单个 XML、Markdown、JSON 或文本文件。MIT 许可的 CLI 可离线使用。',
    audience: '想把代码交给本地或托管模型、并需要知道哪些内容留在本机的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Repomix 评测',
    targetKeywords: ['repomix', 'repomix 使用', 'repomix mcp', 'repomix sandbox', 'repomix 隐私', '代码打包给大模型'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix 把源代码文件夹变成单个带 token 计数的 XML、Markdown、JSON 或文本文件，可直接交给模型。** **通过 MCP 连接 AI 智能体时请加沙箱参数，否则默认可读取你的账户能读的任何路径。**',
    quickAnswerTop: {
      zh: {
        question: 'Repomix 会把我的代码发到别处吗？',
        answer: '据其隐私页面，命令行工具不会：安装后可离线运行，也不收集遥测数据。网页版不同，上传的文件会在作者的服务器上处理。',
        bullets: ['MIT 许可，免费开源。', '需要 Node.js 22 或更新版本，或 Docker。', '不自带 AI 模型，需把输出交给模型。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Repomix 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Repomix 是什么',
        anchor: 'what-is-repomix',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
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
        label: '来源',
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
            text: 'Repomix 是一款免费工具，在你的电脑上把整个仓库打包成一个 AI 可读的文件。',
          },
          {
            type: 'plain-terms',
            text: '在项目文件夹里执行一条命令，就得到一个可交给聊天模型或本地模型的文件。',
          },
        ],
        items: [
          '维护状态：v1.19.0 于 2026年11月8日[发布](https://github.com/yamadashy/repomix/releases/tag/v1.19.0)，2026年12月24日仍有代码提交，不适用停滞警告。',
          '敏感信息：[Secretlint 检查](https://repomix.com/zh-cn/guide/security)会排除匹配已知凭据格式的文件。',
          '体积：实验性的 `--compress` 保留函数签名，省略函数体。',
          '作者：Kazuki Yamada，GitHub 资料写明所在地为东京。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目自身文档和问题追踪。PromptQuorum 未运行过 Repomix，因此不评价输出质量和节省的 token。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Repomix 之前',
        content: ['**两项默认行为很关键：MCP 服务器能读什么，网页版在哪里处理你的文件。**'],
        items: [
          '首页没有着重说明的是：[MCP 指南](https://repomix.com/zh-cn/guide/mcp-server)写明服务器默认可读取当前用户能读的任何路径。用 `repomix --mcp --sandbox` 启动可将其限制在一个文件夹内。',
          '网页版上传：据[隐私政策](https://repomix.com/zh-cn/guide/privacy)，ZIP 和文件夹会临时存放在 Repomix 服务器上，处理后删除；网站使用 Google Analytics 和 Cloudflare Turnstile。',
          '注意：GitHub 列有[安全公告](https://github.com/yamadashy/repomix/security/advisories)，其中两项高危已在 1.14.1 和 1.18.1 修复。请使用最新版本，尤其是处理他人仓库时。',
          '已知限制：尚未关闭的用户报告称 [`--compress` 可能丢失多行 Python 函数](https://github.com/yamadashy/repomix/issues/2104)，[`--remove-comments` 可能截断 Rust 代码](https://github.com/yamadashy/repomix/issues/2060)。',
        ],
        note: '查阅日期 2026年12月25日；PromptQuorum 未安装也未测试 Repomix。',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'Repomix 是什么',
        content: [
          '**Repomix 收集项目文件，遵循 `.gitignore`，写入一个带目录树和 token 计数的文档。** 默认格式为 XML，也可选 Markdown、JSON 和纯文本。',
          '它本身不回答关于代码的问题。输出交给你选择的模型，模型也可以跑在你自己的电脑上，此时请确认 token 数放得进上下文窗口。设置 `--token-budget` 后，输出超过上限时命令会报错退出。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**最快的方法是在项目文件夹里执行 `npx repomix@latest`。** 长期使用可参考[安装指南](https://repomix.com/zh-cn/guide/installation)。',
        ],
        columns: ['项目', '获取途径'],
        rows: [
          {
            '项目': 'npm',
            '获取途径': '`npm install -g repomix`',
          },
          {
            '项目': 'Homebrew',
            '获取途径': '`brew install repomix`',
          },
          {
            '项目': 'Docker',
            '获取途径': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            '项目': '官网',
            '获取途径': '[repomix.com](https://repomix.com/zh-cn)，无需安装',
          },
          {
            '项目': '源代码',
            '获取途径': '[yamadashy/repomix](https://github.com/yamadashy/repomix)，MIT',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[隐私政策](https://repomix.com/zh-cn/guide/privacy)',
          },
        ],
        note: '命令行工具需要使用终端。浏览器扩展会在 GitHub 仓库页面添加按钮。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: ['**Repomix 只读取和排版文件，因此很轻量。**'],
        columns: ['项目', '资料说明'],
        rows: [
          {
            '项目': '运行环境',
            '资料说明': 'Node.js 22 或更新版本（npm 包），或 Docker',
          },
          {
            '项目': 'AI 模型',
            '资料说明': '不附带',
          },
          {
            '项目': '网络',
            '资料说明': '安装和处理远程仓库时需要',
          },
          {
            '项目': '远程打包',
            '资料说明': '需要安装 Git',
          },
          {
            '项目': 'GPU',
            '资料说明': '不需要',
          },
        ],
        note: '内存和显卡要求取决于接收输出的模型。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: ['**以下均为文档所述功能，本文未做测试。**'],
        items: [
          '**文件筛选：** 包含与忽略规则，或从标准输入读取文件列表。',
          '**Git 上下文：** 可附加 diff 和提交记录。',
          '**远程仓库：** `--remote` 克隆并打包 GitHub 仓库，默认不信任其中的配置文件。',
          '**压缩：** `--compress` 用 Tree-sitter 保留结构，[文档](https://repomix.com/zh-cn/guide/code-compress)标明为实验功能。',
          '**智能体使用：** MCP 服务器模式，以及生成 Claude Agent Skills。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私页面，命令行工具在本机处理；当你发出输出，或使用 MCP 服务器的 AI 智能体把内容交给托管模型时，代码才会离开电脑。** 粘贴到托管聊天服务，对方就会收到；交给本地模型，则留在本机。',
          '[安全页面](https://repomix.com/zh-cn/guide/security)将该检查描述为敏感数据检测。格式少见的密钥可能漏检，分享前请通读输出。也可用 `--no-security-check` 关闭检查。',
        ],
        callouts: [
          {
            type: 'note',
            text: '离线运行和无遥测是作者的说法。PromptQuorum 未检查过其网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**用聊天模型做代码审查的开发者：** 希望整个项目作为一个附件。',
          '**本地模型用户：** 在载入有限上下文之前需要知道 token 数。',
          '**不适合超大仓库配小上下文：** 按需读取文件的编程智能体更合适。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**token 节省量：** 本文没有测量压缩效果或体积。',
          '**密钥检测：** 未测试它能识别哪些凭据。',
          '**问题状态：** 上述两个报告查阅时尚未关闭，后续版本可能修复。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['工具', '作用', '适用场景'],
        rows: [
          {
            '工具': '[Aider](/zh/power-local-llm/aider-review)',
            '作用': '直接修改仓库的终端编程助手',
            '适用场景': '要改动而不是一个文件',
          },
          {
            '工具': '[Cline](/zh/power-local-llm/cline-review)',
            '作用': '编辑器内的编程智能体',
            '适用场景': '让模型自己打开文件',
          },
          {
            '工具': '[opencode](/zh/power-local-llm/opencode-review)',
            '作用': '开源终端编程智能体',
            '适用场景': '在终端里使用智能体',
          },
        ],
        note: '它们是编程智能体，与打包文件是不同思路。README 还建议 Python 用户了解 Gitingest。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Repomix 免费吗？',
            a: '免费。代码以 MIT 许可发布。',
          },
          {
            q: '能配合本地模型使用吗？',
            a: '可以。输出是普通文件，只要放得进上下文窗口，任何接受文本的本地聊天应用都能读取。',
          },
          {
            q: '--sandbox 会影响普通命令行吗？',
            a: '不会。它用于 MCP 模式，开启后还会停用远程打包、技能生成和附加外部输出。',
          },
          {
            q: '有编辑器扩展吗？',
            a: 'README 提到 VS Code 的 Repomix Runner，由另一位作者开发、社区维护。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Repomix 是一个小而专注的工具，用来把代码库摆到模型面前。私有代码请用命令行版，连接智能体之前开启沙箱，分享之前把输出看一遍。不能上传给第三方的内容，不要放到网页版。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Repomix 仓库](https://github.com/yamadashy/repomix)：README 和许可证。',
          '[隐私政策](https://repomix.com/zh-cn/guide/privacy)与[安全页面](https://repomix.com/zh-cn/guide/security)。',
          '[MCP 服务器指南](https://repomix.com/zh-cn/guide/mcp-server)与[压缩指南](https://repomix.com/zh-cn/guide/code-compress)。',
          '[v1.19.0 版本](https://github.com/yamadashy/repomix/releases/tag/v1.19.0)：2026年11月8日。',
          'GitHub [安全公告](https://github.com/yamadashy/repomix/security/advisories)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Aider 评测](/zh/power-local-llm/aider-review)：终端编程助手。',
          '[Cline 评测](/zh/power-local-llm/cline-review)：编辑器内的智能体。',
          '[opencode 评测](/zh/power-local-llm/opencode-review)：开源终端智能体。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    theme: 'Coding Assistants',
    heroImage: '/images/repomix-review-hero-ko.webp',
    title: 'Repomix: 코드베이스를 AI용 파일 하나로',
    seoTitle: 'Repomix: 코드베이스를 AI용 파일 하나로',
    intro: 'Repomix는 코드 저장소를 언어 모델에 넘길 파일 하나로 묶는 MIT 라이선스 명령줄 도구입니다. 내 컴퓨터에서 실행되며 [웹 버전](https://repomix.com/ko)과 AI 에이전트용 [MCP 서버](https://repomix.com/ko/guide/mcp-server)로도 제공됩니다. 이 리뷰는 공식 문서와 [GitHub 저장소](https://github.com/yamadashy/repomix)를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 Repomix를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Repomix는 소스 코드 폴더를 토큰 수가 포함된 XML, Markdown, JSON, 텍스트 파일 하나로 묶어 줍니다. MIT 라이선스 CLI는 오프라인으로 동작합니다.',
    twitterDescription: 'Repomix는 소스 코드 폴더를 토큰 수가 포함된 XML, Markdown, JSON, 텍스트 파일 하나로 묶어 줍니다. MIT 라이선스 CLI는 오프라인으로 동작합니다.',
    audience: '코드를 로컬 또는 호스팅 모델에 넘기려 하며 무엇이 내 PC에 남는지 알아야 하는 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Repomix 리뷰',
    targetKeywords: ['repomix', 'repomix 사용법', 'repomix mcp', 'repomix sandbox', 'repomix 개인정보', '코드베이스 llm에 넣기'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Repomix는 소스 코드 폴더를 토큰 수가 포함된 XML, Markdown, JSON 또는 텍스트 파일 하나로 바꿔 모델에 넘길 수 있게 합니다.** **MCP로 AI 에이전트에 연결할 때는 sandbox 옵션을 추가하십시오. 기본값에서는 내 계정이 읽을 수 있는 모든 경로를 읽습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Repomix가 내 코드를 어딘가로 보냅니까?',
        answer: '개인정보 페이지에 따르면 명령줄 도구는 보내지 않습니다. 설치 후 오프라인으로 동작하며 원격 측정을 수집하지 않습니다. 웹사이트는 다르며, 업로드한 파일은 제작자 서버에서 처리됩니다.',
        bullets: [
          'MIT 라이선스의 무료 오픈 소스입니다.',
          'Node.js 22 이상 또는 Docker가 필요합니다.',
          'AI 모델은 포함되지 않으며, 결과를 모델에 직접 넘깁니다.',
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
        label: 'Repomix 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Repomix란',
        anchor: 'what-is-repomix',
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
        label: '확인하지 못한 사항',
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
            text: 'Repomix는 저장소 전체를 AI가 읽을 수 있는 파일 하나로 내 컴퓨터에서 묶는 무료 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '프로젝트 폴더에서 명령 하나를 실행하면 채팅 모델이나 로컬 모델에 줄 파일이 생깁니다.',
          },
        ],
        items: [
          '유지 관리: v1.19.0이 2026년 11월 8일에 [출시](https://github.com/yamadashy/repomix/releases/tag/v1.19.0)되었고 2026년 12월 24일에도 커밋이 있어 방치 경고는 해당하지 않습니다.',
          '비밀 정보: [Secretlint 검사](https://repomix.com/ko/guide/security)가 알려진 자격 증명 형식과 일치하는 파일을 제외합니다.',
          '크기: 실험적 `--compress` 옵션은 시그니처를 남기고 함수 본문을 생략합니다.',
          '제작자: Kazuki Yamada이며 GitHub에 소재지를 도쿄로 적었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서와 이슈 트래커에 근거합니다. PromptQuorum은 Repomix를 실행하지 않았으므로 출력 품질과 토큰 절감은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Repomix 설치 전 확인',
        content: ['**두 가지 기본값이 중요합니다. MCP 서버가 읽을 수 있는 범위와 웹사이트가 파일을 처리하는 곳입니다.**'],
        items: [
          '첫 화면이 앞세우지 않는 점: [MCP 안내](https://repomix.com/ko/guide/mcp-server)에 따르면 서버는 기본적으로 사용자가 읽을 수 있는 모든 경로를 읽습니다. `repomix --mcp --sandbox` 로 시작하면 폴더 하나로 제한됩니다.',
          '웹사이트 업로드: [개인정보 처리방침](https://repomix.com/ko/guide/privacy)에 따르면 ZIP과 폴더는 Repomix 서버에 임시 저장되고 처리 후 삭제되며, 사이트는 Google Analytics와 Cloudflare Turnstile을 사용합니다.',
          '주의: GitHub에 [보안 권고](https://github.com/yamadashy/repomix/security/advisories)가 있으며 심각도 높음 2건은 1.14.1과 1.18.1에서 수정되었습니다. 특히 남이 만든 저장소를 다룰 때는 최신 버전을 쓰십시오.',
          '알려진 한계: [`--compress`가 여러 줄 Python 함수를 누락](https://github.com/yamadashy/repomix/issues/2104)하거나 [`--remove-comments`가 Rust 코드를 잘라낼 수 있다](https://github.com/yamadashy/repomix/issues/2060)는 사용자 보고가 열려 있습니다.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 Repomix를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-repomix',
        title: 'Repomix란',
        content: [
          '**Repomix는 `.gitignore`를 따르며 프로젝트 파일을 모아 디렉터리 트리와 토큰 수가 있는 문서 하나로 씁니다.** 기본 형식은 XML이며 Markdown, JSON, 일반 텍스트도 선택할 수 있습니다.',
          '코드에 관한 질문에 직접 답하는 도구는 아닙니다. 결과는 원하는 모델에 넘기면 되고, 내 PC의 모델이라면 토큰 수가 컨텍스트 창에 들어가는지 확인하십시오. 한국어 안내는 [공식 한국어 페이지](https://repomix.com/ko)에서 볼 수 있습니다. `--token-budget`을 지정하면 출력이 한도를 넘을 때 명령이 실패합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**가장 빠른 방법은 프로젝트 폴더에서 `npx repomix@latest` 를 실행하는 것입니다.** 상시 설치 방법은 [설치 안내](https://repomix.com/ko/guide/installation)에 있습니다.',
        ],
        columns: ['항목', '받는 방법'],
        rows: [
          {
            '항목': 'npm',
            '받는 방법': '`npm install -g repomix`',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': '`brew install repomix`',
          },
          {
            '항목': 'Docker',
            '받는 방법': '`docker run -v .:/app -it --rm ghcr.io/yamadashy/repomix`',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[repomix.com](https://repomix.com/ko), 설치 불필요',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[yamadashy/repomix](https://github.com/yamadashy/repomix), MIT',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[개인정보 처리방침](https://repomix.com/ko/guide/privacy)',
          },
        ],
        note: '명령줄 도구는 터미널이 필요합니다. 브라우저 확장은 GitHub 저장소 페이지에 버튼을 추가합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: ['**파일을 읽고 정리하기만 하므로 Repomix는 가볍습니다.**'],
        columns: ['항목', '자료 내용'],
        rows: [
          {
            '항목': '실행 환경',
            '자료 내용': 'Node.js 22 이상(npm 패키지) 또는 Docker',
          },
          {
            '항목': 'AI 모델',
            '자료 내용': '포함되지 않음',
          },
          {
            '항목': '인터넷',
            '자료 내용': '설치와 원격 저장소 처리에 필요',
          },
          {
            '항목': '원격 패킹',
            '자료 내용': 'Git 설치 필요',
          },
          {
            '항목': 'GPU',
            '자료 내용': '필요 없음',
          },
        ],
        note: '메모리와 그래픽 요구 사항은 결과를 받는 모델에 따라 정해집니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: ['**문서에 나온 기능이며 여기서 테스트한 것은 없습니다.**'],
        items: [
          '**파일 선택:** 포함·제외 패턴 또는 표준 입력의 파일 목록.',
          '**Git 맥락:** diff와 커밋 기록을 출력에 추가.',
          '**원격 저장소:** `--remote`가 GitHub 저장소를 복제해 묶으며, 그 설정 파일은 기본적으로 신뢰하지 않습니다.',
          '**압축:** `--compress`는 Tree-sitter로 구조를 남기며 [문서](https://repomix.com/ko/guide/code-compress)는 실험 기능이라고 밝힙니다.',
          '**에이전트 활용:** MCP 서버 모드와 Claude Agent Skills 생성.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개인정보 페이지에 따르면 명령줄 도구는 로컬에서 처리합니다. 결과를 보내거나 MCP 서버를 쓰는 AI 에이전트가 호스팅 모델에 넘길 때 코드가 밖으로 나갑니다.** 호스팅 채팅 서비스에 붙여 넣으면 그 서비스가 받고, 로컬 모델이면 내 PC에 남습니다.',
          '[보안 페이지](https://repomix.com/ko/guide/security)는 이 검사를 민감 데이터 탐지로 설명합니다. 드문 형식의 비밀 정보는 놓칠 수 있으므로 공유 전에 결과를 읽어 보십시오. `--no-security-check`로 끌 수도 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '오프라인 동작과 원격 측정 없음은 제작자의 설명입니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**채팅 모델로 코드 리뷰를 하는 개발자:** 프로젝트 전체를 첨부 하나로 원할 때.',
          '**로컬 모델 사용자:** 제한된 컨텍스트에 넣기 전에 토큰 수가 필요할 때.',
          '**아주 큰 저장소와 작은 컨텍스트에는 부적합:** 필요할 때 파일을 읽는 코딩 에이전트가 낫습니다.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**토큰 절감:** 압축 효과나 크기를 측정하지 않았습니다.',
          '**비밀 정보 탐지:** 어떤 자격 증명을 잡아내는지 시험하지 않았습니다.',
          '**버그 상태:** 위 두 보고는 확인 당시 열려 있었으며 이후 버전에서 고쳐질 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['도구', '하는 일', '선택할 때'],
        rows: [
          {
            '도구': '[Aider](/ko/power-local-llm/aider-review)',
            '하는 일': '저장소를 수정하는 터미널 코딩 도우미',
            '선택할 때': '파일이 아니라 수정이 필요할 때',
          },
          {
            '도구': '[Cline](/ko/power-local-llm/cline-review)',
            '하는 일': '편집기 안의 코딩 에이전트',
            '선택할 때': '모델이 직접 파일을 열게 할 때',
          },
          {
            '도구': '[opencode](/ko/power-local-llm/opencode-review)',
            '하는 일': '오픈 소스 터미널 코딩 에이전트',
            '선택할 때': '터미널에서 에이전트를 쓸 때',
          },
        ],
        note: '파일을 묶는 방식과는 다른 코딩 에이전트들입니다. README는 Python 사용자에게 Gitingest도 안내합니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Repomix는 무료입니까?',
            a: '예. 코드는 MIT 라이선스로 공개되어 있습니다.',
          },
          {
            q: '로컬 모델과 함께 쓸 수 있습니까?',
            a: '예. 결과는 일반 파일이므로 컨텍스트에 들어가면 텍스트를 받는 로컬 채팅 앱에서 읽을 수 있습니다.',
          },
          {
            q: '--sandbox가 일반 명령줄에도 영향을 줍니까?',
            a: '아니요. MCP 모드용이며, 켜면 원격 패킹, 스킬 생성, 외부 출력 첨부도 비활성화됩니다.',
          },
          {
            q: '편집기 확장이 있습니까?',
            a: 'README는 VS Code용 Repomix Runner를 소개합니다. 다른 제작자가 만든 커뮤니티 확장입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Repomix는 코드베이스를 모델 앞에 놓기 위한 작고 목적이 분명한 도구입니다. 비공개 코드에는 명령줄 버전을 쓰고, 에이전트를 연결하기 전에 샌드박스를 켜고, 공유하기 전에 결과를 한 번 읽으십시오. 제3자에게 올릴 수 없는 코드는 웹사이트에 넣지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Repomix 저장소](https://github.com/yamadashy/repomix): README와 라이선스.',
          '[개인정보 처리방침](https://repomix.com/ko/guide/privacy)과 [보안 페이지](https://repomix.com/ko/guide/security).',
          '[MCP 서버 안내](https://repomix.com/ko/guide/mcp-server)와 [압축 안내](https://repomix.com/ko/guide/code-compress).',
          '[v1.19.0 릴리스](https://github.com/yamadashy/repomix/releases/tag/v1.19.0): 2026년 11월 8일.',
          'GitHub [보안 권고](https://github.com/yamadashy/repomix/security/advisories).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Aider 리뷰](/ko/power-local-llm/aider-review): 터미널 코딩 도우미.',
          '[Cline 리뷰](/ko/power-local-llm/cline-review): 편집기 안의 에이전트.',
          '[opencode 리뷰](/ko/power-local-llm/opencode-review): 오픈 소스 터미널 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
