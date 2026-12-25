// ECA (Editor Code Assistant) Review — editor-agnostic AI coding server; Ollama, LM Studio, llama.cpp
// Slug: eca-review
// Sources read 2026-12-25 (no hands-on testing): https://eca.dev/install, https://eca.dev/config/models/, https://eca.dev/features/, https://github.com/editor-code-assistant/eca-desktop#install, https://github.com/editor-code-assistant/eca/releases/latest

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
    originalSource: 'https://eca.dev',
    nugget: {
      angle: 'offline setups need a model data mirror',
      fact: 'ECA retrieves model capabilities and configuration from the models.dev API; air-gapped environments need ECA_MODELS_DEV_URL pointing at a mirror.',
      sourceUrl: 'https://eca.dev/config/models/',
      readDate: '2026-12-25',
    },
    title: 'ECA Review: Offline Setups Need a Model Data Mirror',
    seoTitle: 'ECA Review: Offline Setups Need a Model Data Mirror',
    intro: '[ECA](https://eca.dev/) (Editor Code Assistant) is a free, open-source AI pair programming server that plugs into several editors and can use local models through Ollama, LM Studio or llama.cpp. This review is based on the project’s own pages and code repository, read on 25 December 2026. PromptQuorum has not installed or tested ECA.',
    metaDescription: 'ECA is a free AI coding server for Emacs, VS Code, Neovim and IntelliJ. It runs local models, but fetches model data from models.dev. Limits.',
    twitterDescription: 'ECA is a free AI coding server for Emacs, VS Code, Neovim and IntelliJ. It runs local models, but fetches model data from models.dev. Limits.',
    audience: 'Developers who want one AI coding setup across editors and care about running models locally.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ECA Review',
    targetKeywords: [
      'eca review',
      'eca ollama',
      'eca local ai',
      'editor code assistant',
      'eca ai pair programming',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA gives several editors the same AI chat, rewrite and agent features, and can run them on local models.** **It looks up model capabilities on models.dev, so a fully offline setup needs a mirror set with `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      en: {
        question: 'Can ECA work with local models?',
        answer: 'Yes, by its documentation: it lists the models you pulled in Ollama and has configuration examples for LM Studio and llama.cpp.',
        bullets: [
          'You need a model that handles tools for agent work.',
          'Cloud providers are optional and need your own account or key.',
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
        label: 'What Is ECA?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits to Know',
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
            text: 'ECA is a server that editor plugins start in the background to connect your code to a language model.',
          },
          {
            type: 'plain-terms',
            text: 'Install a plugin in your editor, choose a model once, and chat, rewrite code or let an agent make changes you approve.',
          },
        ],
        items: [
          'Version 0.184.2; last upstream update 23 December 2026, so no stale-project warning applies.',
          'Editors: plugins for Emacs, VS Code, Neovim and IntelliJ, plus a desktop app and a terminal client.',
          'Local models: Ollama, LM Studio and llama.cpp are documented next to cloud providers.',
          'License and cost: Apache-2.0, free; hosted model use is billed by the provider.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**What you need:** a supported editor or the desktop app, and a local model server or a provider account.',
          '**Known limits:** inline code completion is labeled alpha in the documentation.',
          '**Be careful with:** agent tools can edit files and run shell commands; keep the approval prompts on.',
          '**When another tool fits better:** if you only use VS Code or JetBrains, a single editor extension may be simpler (see the alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is ECA?',
        content: [
          '**ECA is a server written in Clojure that speaks its own editor protocol, inspired by the Language Server Protocol.** Editor plugins download and start it, and one configuration file works across editors.',
          'It offers agent and plan modes, subagents, rewrite, inline chat, completion, skills, hooks, `AGENTS.md` context and MCP servers next to its built-in file and shell tools.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install an editor plugin or the desktop app; the server comes with it.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Download',
            'How to get it': 'Editor plugin (server downloads automatically), [install page](https://eca.dev/install) for script, Homebrew and mise, or [native server binaries](https://github.com/editor-code-assistant/eca/releases/latest) for macOS, Linux and Windows',
          },
          {
            Option: 'Website',
            'How to get it': '[eca.dev](https://eca.dev/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, Apache-2.0 license',
          },
          {
            Option: 'Privacy',
            'How to get it': 'No separate privacy page found; your provider choice decides where code is sent',
          },
        ],
        note: 'The desktop app is a separate project: its README says macOS builds are signed but temporarily not notarized and the Windows executable is not code-signed.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Prompts, file contents and tool results go to the provider you configure; with a local server such as Ollama the inference stays on your machine.** By default ECA asks for approval before non-read-only and MCP tools run.',
          'OpenTelemetry export is off unless you add an `otlp` configuration. Besides your model provider, ECA contacts models.dev for model data and MCP servers you add. PromptQuorum has not inspected the network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits to Know',
        items: [
          '**Small local models** can struggle with multi-step tool use; test on your own repository.',
          '**Unsigned desktop builds** trigger a first-launch warning on Windows and macOS.',
          '**Claude subscriptions** in ECA are not officially supported by Anthropic, the documentation warns.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Cline](/power-local-llm/cline-review)',
            License: 'Apache-2.0',
            'Key difference': 'Agent extension for VS Code and JetBrains with local model support.',
          },
          {
            App: '[OpenCode](/power-local-llm/opencode-review)',
            License: 'MIT',
            'Key difference': 'Terminal-first coding agent, also available as a desktop app.',
          },
          {
            App: '[Goose](/power-local-llm/goose-review)',
            License: 'Apache-2.0',
            'Key difference': 'General-purpose agent with desktop and command-line versions.',
          },
        ],
        note: 'Check each project’s current license and platforms on its own page; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I configure each editor separately?',
            a: 'No. The server reads shared global or local configuration files.',
          },
          {
            q: 'Can I use my GitHub Copilot account?',
            a: 'Paid Copilot plans can log in; the documentation says Free and Student plans are not usable from ECA.',
          },
          {
            q: 'Is there a plan mode without edits?',
            a: 'Yes. The `plan` agent previews changes before you let the `code` agent apply them.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ECA is a good choice for developers who switch editors or live in Emacs or Neovim and want one local or cloud model setup. Treat completion as early, keep approvals on, and if you work behind an air gap, plan the models.dev mirror before rollout.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — installation documentation, read 25 December 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — documentation on model providers, read 25 December 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — official website, read 25 December 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — README with features and install options, read 25 December 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — release list with version and date, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cline Review](/power-local-llm/cline-review) — Agent extension for VS Code and JetBrains with local model support.',
          '[OpenCode Review](/power-local-llm/opencode-review) — Terminal-first coding agent, also available as a desktop app.',
          '[Goose Review](/power-local-llm/goose-review) — General-purpose agent with desktop and command-line versions.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ECA Review: Offline Setups Need a Model Data Mirror',
      description: 'ECA is a free AI coding server for Emacs, VS Code, Neovim and IntelliJ. It runs local models, but fetches model data from models.dev. Limits.',
      url: 'https://www.promptquorum.com/power-local-llm/eca-review',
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
      proficiencyLevel: 'Intermediate',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'ECA',
          url: 'https://eca.dev',
          softwareVersion: '0.184.2',
          operatingSystem: 'Windows, macOS, Linux',
          license: 'Apache-2.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/eca-review',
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
          name: 'ECA Review',
          item: 'https://www.promptquorum.com/power-local-llm/eca-review',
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
    title: 'ECA im Test: Offline-Betrieb braucht einen Spiegel',
    seoTitle: 'ECA im Test: Offline-Betrieb braucht einen Spiegel',
    intro: '[ECA](https://eca.dev/) (Editor Code Assistant) ist ein kostenloser Open-Source-Server für KI-Pair-Programming, der mehrere Editoren anbindet und über Ollama, LM Studio oder llama.cpp lokale Modelle nutzen kann. Dieser Test stützt sich auf die Seiten und das Code-Repository des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat ECA nicht installiert oder getestet.',
    metaDescription: 'ECA ist ein kostenloser KI-Coding-Server für Emacs, VS Code, Neovim und IntelliJ. Lokale Modelle gehen, doch Modelldaten kommen von models.dev.',
    twitterDescription: 'ECA ist ein kostenloser KI-Coding-Server für Emacs, VS Code, Neovim und IntelliJ. Lokale Modelle gehen, doch Modelldaten kommen von models.dev.',
    audience: 'Entwickler, die ein KI-Coding-Setup für mehrere Editoren wollen und Modelle lokal betreiben möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ECA im Test',
    targetKeywords: [
      'eca review',
      'ECA im Test',
      'ECA Ollama',
      'ECA lokale KI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA bringt mehreren Editoren dieselben Funktionen für KI-Chat, Umschreiben und Agenten und kann sie mit lokalen Modellen ausführen.** **Modellfähigkeiten fragt es bei models.dev ab, ein komplett abgeschotteter Betrieb braucht daher einen Spiegel über `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert ECA mit lokalen Modellen?',
        answer: 'Laut Dokumentation ja: Es listet die in Ollama geladenen Modelle und hat Konfigurationsbeispiele für LM Studio und llama.cpp.',
        bullets: [
          'Für Agentenarbeit brauchen Sie ein Modell, das Tools beherrscht.',
          'Cloud-Anbieter sind optional und erfordern eigenes Konto oder Schlüssel.',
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
        label: 'Was ist ECA?',
        anchor: 'what-is',
      },
      {
        label: 'Herunterladen und installieren',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Einschränkungen',
        anchor: 'limits',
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
            text: 'ECA ist ein Server, den Editor-Plugins im Hintergrund starten, um Ihren Code mit einem Sprachmodell zu verbinden.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren ein Plugin im Editor, wählen einmal ein Modell und chatten, schreiben Code um oder lassen einen Agenten freigegebene Änderungen vornehmen.',
          },
        ],
        items: [
          'Version 0.184.2; letztes Update des Projekts am 23. Dezember 2026, daher keine Warnung wegen Inaktivität.',
          'Editoren: Plugins für Emacs, VS Code, Neovim und IntelliJ, dazu Desktop-App und Terminal-Client.',
          'Lokale Modelle: Ollama, LM Studio und llama.cpp sind neben Cloud-Anbietern dokumentiert.',
          'Lizenz und Kosten: Apache-2.0, kostenlos; gehostete Modelle rechnet der Anbieter ab.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Voraussetzungen:** ein unterstützter Editor oder die Desktop-App sowie ein lokaler Modellserver oder ein Anbieterkonto.',
          '**Bekannte Grenzen:** Die Inline-Codevervollständigung ist in der Doku als Alpha gekennzeichnet.',
          '**Vorsicht bei:** Agenten-Tools können Dateien ändern und Shell-Befehle ausführen; lassen Sie die Freigaben aktiv.',
          '**Wann ein anderes Tool besser passt:** Wer nur VS Code oder JetBrains nutzt, fährt mit einer einzelnen Erweiterung womöglich einfacher (siehe Alternativen).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist ECA?',
        content: [
          '**ECA ist ein in Clojure geschriebener Server mit eigenem Editor-Protokoll, angelehnt an das Language Server Protocol.** Plugins laden und starten ihn, und eine Konfiguration gilt für alle Editoren.',
          'Er bietet Agenten- und Planmodus, Subagenten, Umschreiben, Inline-Chat, Vervollständigung, Skills, Hooks, `AGENTS.md`-Kontext und MCP-Server neben eigenen Datei- und Shell-Tools.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Installieren Sie ein Editor-Plugin oder die Desktop-App; der Server kommt mit.**',
        ],
        columns: [
          'Option',
          'So geht es',
        ],
        rows: [
          {
            Option: 'Download',
            'So geht es': 'Editor-Plugin (Server wird automatisch geladen), [Installationsseite](https://eca.dev/install) für Skript, Homebrew und mise oder [native Server-Binaries](https://github.com/editor-code-assistant/eca/releases/latest) für macOS, Linux und Windows',
          },
          {
            Option: 'Website',
            'So geht es': '[eca.dev](https://eca.dev/)',
          },
          {
            Option: 'Quellcode',
            'So geht es': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            Option: 'Preis',
            'So geht es': 'Kostenlos, Lizenz Apache-2.0',
          },
          {
            Option: 'Datenschutz',
            'So geht es': 'Keine eigene Datenschutzseite gefunden; der Anbieter bestimmt, wohin Code geht',
          },
        ],
        note: 'Die Desktop-App ist ein eigenes Projekt: Laut README sind die macOS-Builds signiert, derzeit aber nicht notarisiert, und die Windows-Datei ist nicht signiert.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Prompts, Dateiinhalte und Tool-Ergebnisse gehen an den eingestellten Anbieter; mit einem lokalen Server wie Ollama bleibt die Inferenz auf Ihrem Rechner.** Standardmäßig verlangt ECA eine Freigabe vor schreibenden und MCP-Tools.',
          'OpenTelemetry-Export ist ohne `otlp`-Konfiguration aus. Neben dem Modellanbieter kontaktiert ECA models.dev für Modelldaten und von Ihnen eingetragene MCP-Server. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Einschränkungen',
        items: [
          '**Kleine lokale Modelle** tun sich mit mehrstufigen Tool-Aufrufen schwer; testen Sie am eigenen Repository.',
          '**Unsignierte Desktop-Builds** lösen beim ersten Start unter Windows und macOS eine Warnung aus.',
          '**Claude-Abos** in ECA werden laut Doku nicht offiziell von Anthropic unterstützt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Cline](/de/power-local-llm/cline-review)',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Agenten-Erweiterung für VS Code und JetBrains mit lokalen Modellen.',
          },
          {
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Coding-Agent fürs Terminal, auch als Desktop-App.',
          },
          {
            App: '[Goose](/de/power-local-llm/goose-review)',
            Lizenz: 'Apache-2.0',
            'Wichtigster Unterschied': 'Allzweck-Agent als Desktop- und Kommandozeilenversion.',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen auf der jeweiligen Projektseite; die Tools wurden nicht nebeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Muss ich jeden Editor separat einrichten?',
            a: 'Nein. Der Server liest gemeinsame globale oder lokale Konfigurationsdateien.',
          },
          {
            q: 'Geht mein GitHub-Copilot-Konto?',
            a: 'Bezahlte Copilot-Pläne lassen sich anmelden; laut Doku sind Free und Student in ECA nicht nutzbar.',
          },
          {
            q: 'Gibt es einen Planmodus ohne Änderungen?',
            a: 'Ja. Der Agent `plan` zeigt Änderungen vorab, bevor `code` sie anwendet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ECA passt zu Entwicklern, die Editoren wechseln oder in Emacs oder Neovim arbeiten und ein lokales oder Cloud-Setup für alles wollen. Behandeln Sie die Vervollständigung als früh, lassen Sie Freigaben an und planen Sie bei abgeschotteten Netzen den models.dev-Spiegel vorab.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — Installationsdokumentation, gelesen am 25. Dezember 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — Dokumentation zu Modellanbietern, gelesen am 25. Dezember 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — offizielle Website, gelesen am 25. Dezember 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — README mit Funktionen und Installationswegen, gelesen am 25. Dezember 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — Release-Liste mit Version und Datum, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Cline im Test](/de/power-local-llm/cline-review) — Agenten-Erweiterung für VS Code und JetBrains mit lokalen Modellen.',
          '[OpenCode im Test](/de/power-local-llm/opencode-review) — Coding-Agent fürs Terminal, auch als Desktop-App.',
          '[Goose im Test](/de/power-local-llm/goose-review) — Allzweck-Agent als Desktop- und Kommandozeilenversion.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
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
    title: 'Avis ECA : un miroir requis pour le hors ligne',
    seoTitle: 'Avis ECA : un miroir de données requis hors ligne',
    intro: '[ECA](https://eca.dev/) (Editor Code Assistant) est un serveur open source et gratuit de programmation en binôme avec l’IA, relié à plusieurs éditeurs, qui peut utiliser des modèles locaux via Ollama, LM Studio ou llama.cpp. Cet avis repose sur les pages et le dépôt de code du projet, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé ECA.',
    metaDescription: 'ECA est un serveur de code IA gratuit pour Emacs, VS Code, Neovim et IntelliJ. Il gère les modèles locaux mais lit les données de models.dev.',
    twitterDescription: 'ECA est un serveur de code IA gratuit pour Emacs, VS Code, Neovim et IntelliJ. Il gère les modèles locaux mais lit les données de models.dev.',
    audience: 'Développeurs qui veulent une seule configuration d’IA pour plusieurs éditeurs et faire tourner des modèles en local.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis sur ECA',
    targetKeywords: [
      'eca review',
      'Avis sur ECA',
      'ECA Ollama',
      'ECA IA locale',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA apporte à plusieurs éditeurs le même chat, la même réécriture et les mêmes agents, y compris avec des modèles locaux.** **Il consulte models.dev pour connaître les capacités des modèles : un poste totalement isolé a besoin d’un miroir défini par `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      fr: {
        question: 'ECA fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui, selon sa documentation : il liste les modèles téléchargés dans Ollama et fournit des exemples pour LM Studio et llama.cpp.',
        bullets: [
          'Le travail d’agent exige un modèle gérant les outils.',
          'Les fournisseurs cloud sont facultatifs et demandent votre compte ou votre clé.',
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
        label: 'Qu’est-ce que ECA ?',
        anchor: 'what-is',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites à connaître',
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
            text: 'ECA est un serveur que les extensions d’éditeur lancent en arrière-plan pour relier votre code à un modèle de langage.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une extension, choisissez un modèle une fois, puis discutez, réécrivez du code ou laissez un agent faire des changements que vous validez.',
          },
        ],
        items: [
          'Version 0.184.2 ; dernière mise à jour du projet le 23 décembre 2026, donc aucune alerte d’inactivité.',
          'Éditeurs : extensions pour Emacs, VS Code, Neovim et IntelliJ, plus une application de bureau et un client terminal.',
          'Modèles locaux : Ollama, LM Studio et llama.cpp sont documentés, à côté des services cloud.',
          'Licence et coût : Apache-2.0, gratuit ; les modèles hébergés sont facturés par le fournisseur.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Ce qu’il faut :** un éditeur pris en charge ou l’application de bureau, et un serveur de modèles local ou un compte fournisseur.',
          '**Limites connues :** la complétion en ligne est signalée alpha dans la documentation.',
          '**Prudence :** les outils d’agent peuvent modifier des fichiers et lancer des commandes ; gardez les validations actives.',
          '**Quand préférer un autre outil :** si vous n’utilisez que VS Code ou JetBrains, une seule extension peut suffire (voir les alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que ECA ?',
        content: [
          '**ECA est un serveur écrit en Clojure avec son propre protocole d’éditeur, inspiré du Language Server Protocol.** Les extensions le téléchargent et le lancent, et une seule configuration sert partout.',
          'Il propose modes agent et plan, sous-agents, réécriture, chat en ligne, complétion, skills, hooks, contexte `AGENTS.md` et serveurs MCP, en plus de ses outils de fichiers et de shell.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Installez une extension d’éditeur ou l’application de bureau ; le serveur vient avec.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': 'Extension d’éditeur (serveur téléchargé automatiquement), [page d’installation](https://eca.dev/install) pour script, Homebrew et mise, ou [binaires serveur natifs](https://github.com/editor-code-assistant/eca/releases/latest) pour macOS, Linux et Windows',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[eca.dev](https://eca.dev/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence Apache-2.0',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page de confidentialité dédiée ; le fournisseur choisi détermine la destination du code',
          },
        ],
        note: 'L’application de bureau est un projet distinct : son README indique des versions macOS signées mais provisoirement non notarisées et un exécutable Windows non signé.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Prompts, contenus de fichiers et résultats d’outils partent vers le fournisseur configuré ; avec un serveur local comme Ollama, l’inférence reste sur votre machine.** Par défaut, ECA demande une validation avant les outils d’écriture et MCP.',
          'L’export OpenTelemetry est inactif sans configuration `otlp`. Outre le fournisseur, ECA contacte models.dev pour les données de modèles et les serveurs MCP ajoutés. PromptQuorum n’a pas inspecté le trafic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites à connaître',
        items: [
          '**Les petits modèles locaux** peinent avec les enchaînements d’outils ; testez sur votre dépôt.',
          '**Les versions de bureau non signées** déclenchent un avertissement au premier lancement sous Windows et macOS.',
          '**Les abonnements Claude** dans ECA ne sont pas officiellement pris en charge par Anthropic, avertit la documentation.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Cline](/fr/power-local-llm/cline-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Extension agent pour VS Code et JetBrains, compatible modèles locaux.',
          },
          {
            Application: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Licence: 'MIT',
            'Différence principale': 'Agent de code en terminal, aussi en application de bureau.',
          },
          {
            Application: '[Goose](/fr/power-local-llm/goose-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Agent généraliste en version bureau et ligne de commande.',
          },
        ],
        note: 'Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun de ces outils n’a été testé côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il configurer chaque éditeur ?',
            a: 'Non. Le serveur lit des fichiers de configuration globaux ou locaux partagés.',
          },
          {
            q: 'Puis-je utiliser mon compte GitHub Copilot ?',
            a: 'Les offres Copilot payantes fonctionnent ; la documentation exclut les offres Free et Student.',
          },
          {
            q: 'Existe-t-il un mode plan sans modification ?',
            a: 'Oui. L’agent `plan` prévisualise les changements avant que `code` ne les applique.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ECA convient aux développeurs qui changent d’éditeur ou vivent dans Emacs ou Neovim et veulent une seule configuration locale ou cloud. Considérez la complétion comme jeune, gardez les validations et, en réseau isolé, préparez le miroir models.dev avant le déploiement.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — documentation d’installation, consulté le 25 décembre 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — documentation sur les fournisseurs de modèles, consulté le 25 décembre 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — site officiel, consulté le 25 décembre 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — README : fonctions et installation, consulté le 25 décembre 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — liste des versions avec dates, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Cline](/fr/power-local-llm/cline-review) — Extension agent pour VS Code et JetBrains, compatible modèles locaux.',
          '[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — Agent de code en terminal, aussi en application de bureau.',
          '[Avis sur Goose](/fr/power-local-llm/goose-review) — Agent généraliste en version bureau et ligne de commande.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Reseña de ECA: sin conexión hace falta un espejo',
    seoTitle: 'Reseña de ECA: sin conexión necesita un espejo de datos',
    intro: '[ECA](https://eca.dev/) (Editor Code Assistant) es un servidor gratuito y de código abierto para programar en pareja con IA, que se integra en varios editores y puede usar modelos locales con Ollama, LM Studio o llama.cpp. Esta reseña se basa en las páginas y el repositorio del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado ECA.',
    metaDescription: 'ECA es un servidor de código con IA gratuito para Emacs, VS Code, Neovim e IntelliJ. Usa modelos locales, pero lee datos de modelos en models.dev.',
    twitterDescription: 'ECA es un servidor de código con IA gratuito para Emacs, VS Code, Neovim e IntelliJ. Usa modelos locales, pero lee datos de modelos en models.dev.',
    audience: 'Desarrolladores que quieren una sola configuración de IA para varios editores y ejecutar modelos en local.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de ECA',
    targetKeywords: [
      'eca review',
      'Reseña de ECA',
      'ECA Ollama',
      'ECA IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA da a varios editores el mismo chat, reescritura y agentes, y puede usarlos con modelos locales.** **Consulta models.dev para saber las capacidades de cada modelo, así que un entorno totalmente aislado necesita un espejo definido con `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona ECA con modelos locales?',
        answer: 'Sí, según su documentación: lista los modelos descargados en Ollama y tiene ejemplos para LM Studio y llama.cpp.',
        bullets: [
          'Para el trabajo de agente necesitas un modelo que maneje herramientas.',
          'Los proveedores en la nube son opcionales y requieren tu cuenta o clave.',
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
        label: '¿Qué es ECA?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Limitaciones',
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
            text: 'ECA es un servidor que los complementos del editor arrancan en segundo plano para conectar tu código con un modelo de lenguaje.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas un complemento, eliges un modelo una vez y chateas, reescribes código o dejas que un agente haga cambios que apruebas.',
          },
        ],
        items: [
          'Versión 0.184.2; última actualización del proyecto el 23 de diciembre de 2026, por lo que no hay aviso de inactividad.',
          'Editores: complementos para Emacs, VS Code, Neovim e IntelliJ, además de app de escritorio y cliente de terminal.',
          'Modelos locales: se documentan Ollama, LM Studio y llama.cpp junto a proveedores en la nube.',
          'Licencia y coste: Apache-2.0, gratis; los modelos alojados los cobra el proveedor.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Qué necesitas:** un editor compatible o la app de escritorio, y un servidor de modelos local o una cuenta de proveedor.',
          '**Límites conocidos:** la documentación marca como alfa el autocompletado en línea.',
          '**Ten cuidado con:** las herramientas del agente pueden editar archivos y ejecutar comandos; mantén las aprobaciones activadas.',
          '**Cuándo conviene otra herramienta:** si solo usas VS Code o JetBrains, una sola extensión puede bastar (ver alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es ECA?',
        content: [
          '**ECA es un servidor escrito en Clojure con su propio protocolo de editor, inspirado en el Language Server Protocol.** Los complementos lo descargan y arrancan, y una sola configuración sirve en todos.',
          'Ofrece modos agente y plan, subagentes, reescritura, chat en línea, autocompletado, skills, hooks, contexto `AGENTS.md` y servidores MCP, además de herramientas propias de archivos y shell.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Instala un complemento de editor o la app de escritorio; el servidor viene incluido.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Descarga',
            'Cómo obtenerlo': 'Complemento de editor (el servidor se descarga solo), [página de instalación](https://eca.dev/install) para script, Homebrew y mise, o [binarios nativos del servidor](https://github.com/editor-code-assistant/eca/releases/latest) para macOS, Linux y Windows',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[eca.dev](https://eca.dev/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia Apache-2.0',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No se halló página de privacidad propia; el proveedor elegido decide adónde va el código',
          },
        ],
        note: 'La app de escritorio es un proyecto aparte: su README indica versiones de macOS firmadas pero temporalmente sin notarizar y un ejecutable de Windows sin firma.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Prompts, contenido de archivos y resultados de herramientas van al proveedor configurado; con un servidor local como Ollama la inferencia se queda en tu equipo.** Por defecto ECA pide aprobación antes de herramientas que escriben y de MCP.',
          'La exportación OpenTelemetry está desactivada sin una configuración `otlp`. Además del proveedor, ECA contacta con models.dev para datos de modelos y con los servidores MCP que añadas. PromptQuorum no ha inspeccionado el tráfico.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitaciones',
        items: [
          '**Los modelos locales pequeños** sufren con tareas de varias herramientas; prueba en tu repositorio.',
          '**Las versiones de escritorio sin firmar** muestran un aviso al primer arranque en Windows y macOS.',
          '**Las suscripciones de Claude** en ECA no tienen soporte oficial de Anthropic, advierte la documentación.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Cline](/es/power-local-llm/cline-review)',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Extensión de agente para VS Code y JetBrains con modelos locales.',
          },
          {
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Licencia: 'MIT',
            'Diferencia clave': 'Agente de código centrado en terminal, también como app de escritorio.',
          },
          {
            App: '[Goose](/es/power-local-llm/goose-review)',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Agente generalista con versiones de escritorio y línea de comandos.',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en la página de cada proyecto; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hay que configurar cada editor?',
            a: 'No. El servidor lee archivos de configuración globales o locales compartidos.',
          },
          {
            q: '¿Puedo usar mi cuenta de GitHub Copilot?',
            a: 'Los planes Copilot de pago funcionan; la documentación dice que Free y Student no sirven en ECA.',
          },
          {
            q: '¿Hay un modo de plan sin cambios?',
            a: 'Sí. El agente `plan` muestra los cambios antes de que `code` los aplique.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ECA encaja con quien cambia de editor o vive en Emacs o Neovim y quiere una sola configuración local o en la nube. Considera temprano el autocompletado, mantén las aprobaciones y, si trabajas aislado, prepara antes el espejo de models.dev.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — documentación de instalación, leído el 25 de diciembre de 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — documentación de proveedores de modelos, leído el 25 de diciembre de 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — sitio oficial, leído el 25 de diciembre de 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — README con funciones e instalación, leído el 25 de diciembre de 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — lista de versiones con fechas, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Cline](/es/power-local-llm/cline-review) — Extensión de agente para VS Code y JetBrains con modelos locales.',
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — Agente de código centrado en terminal, también como app de escritorio.',
          '[Reseña de Goose](/es/power-local-llm/goose-review) — Agente generalista con versiones de escritorio y línea de comandos.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Análise do ECA: uso offline exige um espelho de dados',
    seoTitle: 'Análise do ECA: uso offline exige espelho de modelos',
    intro: 'O [ECA](https://eca.dev/) (Editor Code Assistant) é um servidor gratuito e de código aberto para programação em par com IA, que se integra a vários editores e pode usar modelos locais com Ollama, LM Studio ou llama.cpp. Esta análise se baseia nas páginas e no repositório do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o ECA.',
    metaDescription: 'O ECA é um servidor de código com IA gratuito para Emacs, VS Code, Neovim e IntelliJ. Usa modelos locais, mas busca dados de modelos no models.dev.',
    twitterDescription: 'O ECA é um servidor de código com IA gratuito para Emacs, VS Code, Neovim e IntelliJ. Usa modelos locais, mas busca dados de modelos no models.dev.',
    audience: 'Desenvolvedores que querem uma só configuração de IA em vários editores e rodar modelos localmente.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do ECA',
    targetKeywords: [
      'eca review',
      'Análise do ECA',
      'ECA Ollama',
      'ECA IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O ECA leva a vários editores o mesmo chat, reescrita e agentes, e pode usá-los com modelos locais.** **Ele consulta o models.dev para saber as capacidades dos modelos, então um ambiente totalmente isolado precisa de um espelho definido em `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      pt: {
        question: 'O ECA funciona com modelos locais?',
        answer: 'Sim, segundo a documentação: ele lista os modelos baixados no Ollama e traz exemplos para LM Studio e llama.cpp.',
        bullets: [
          'Para trabalho de agente você precisa de um modelo que lide com ferramentas.',
          'Provedores na nuvem são opcionais e pedem sua conta ou chave.',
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
        label: 'O que é o ECA?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limitações',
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
            text: 'O ECA é um servidor que plugins de editor iniciam em segundo plano para ligar seu código a um modelo de linguagem.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um plugin, escolhe um modelo uma vez e conversa, reescreve código ou deixa um agente fazer mudanças que você aprova.',
          },
        ],
        items: [
          'Versão 0.184.2; última atualização do projeto em 23 de dezembro de 2026, portanto sem alerta de inatividade.',
          'Editores: plugins para Emacs, VS Code, Neovim e IntelliJ, além de app de desktop e cliente de terminal.',
          'Modelos locais: Ollama, LM Studio e llama.cpp são documentados junto aos provedores na nuvem.',
          'Licença e custo: Apache-2.0, gratuito; modelos hospedados são cobrados pelo provedor.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Do que você precisa:** um editor compatível ou o app de desktop, e um servidor de modelos local ou conta em um provedor.',
          '**Limites conhecidos:** o autocompletar em linha é marcado como alfa na documentação.',
          '**Cuidado com:** as ferramentas do agente editam arquivos e executam comandos; mantenha as aprovações ligadas.',
          '**Quando outra ferramenta serve melhor:** se você usa só VS Code ou JetBrains, uma única extensão pode bastar (veja as alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o ECA?',
        content: [
          '**O ECA é um servidor escrito em Clojure com protocolo próprio de editor, inspirado no Language Server Protocol.** Os plugins o baixam e iniciam, e uma só configuração vale para todos.',
          'Ele oferece modos agente e plano, subagentes, reescrita, chat em linha, autocompletar, skills, hooks, contexto `AGENTS.md` e servidores MCP, além de ferramentas próprias de arquivos e shell.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale um plugin de editor ou o app de desktop; o servidor vem junto.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Download',
            'Como obter': 'Plugin de editor (o servidor é baixado automaticamente), [página de instalação](https://eca.dev/install) para script, Homebrew e mise, ou [binários nativos do servidor](https://github.com/editor-code-assistant/eca/releases/latest) para macOS, Linux e Windows',
          },
          {
            'Opção': 'Site',
            'Como obter': '[eca.dev](https://eca.dev/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, licença Apache-2.0',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página de privacidade própria; o provedor escolhido define para onde o código vai',
          },
        ],
        note: 'O app de desktop é um projeto separado: o README diz que os builds de macOS são assinados, mas temporariamente não notarizados, e o executável de Windows não é assinado.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Prompts, conteúdo de arquivos e resultados de ferramentas vão ao provedor configurado; com um servidor local como o Ollama a inferência fica na sua máquina.** Por padrão, o ECA pede aprovação antes de ferramentas de escrita e MCP.',
          'A exportação OpenTelemetry fica desligada sem configuração `otlp`. Além do provedor, o ECA contata o models.dev para dados de modelos e os servidores MCP que você adicionar. O PromptQuorum não inspecionou o tráfego.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitações',
        items: [
          '**Modelos locais pequenos** sofrem com várias ferramentas em sequência; teste no seu repositório.',
          '**Builds de desktop sem assinatura** geram aviso na primeira abertura no Windows e no macOS.',
          '**Assinaturas do Claude** no ECA não têm suporte oficial da Anthropic, alerta a documentação.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Cline](/pt/power-local-llm/cline-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Extensão de agente para VS Code e JetBrains com modelos locais.',
          },
          {
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Agente de código voltado ao terminal, também como app de desktop.',
          },
          {
            App: '[Goose](/pt/power-local-llm/goose-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Agente de uso geral com versões desktop e linha de comando.',
          },
        ],
        note: 'Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso configurar cada editor?',
            a: 'Não. O servidor lê arquivos de configuração globais ou locais compartilhados.',
          },
          {
            q: 'Posso usar minha conta GitHub Copilot?',
            a: 'Planos pagos do Copilot funcionam; a documentação diz que Free e Student não podem ser usados no ECA.',
          },
          {
            q: 'Existe modo plano sem edições?',
            a: 'Sim. O agente `plan` mostra as mudanças antes de o `code` aplicá-las.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O ECA serve a quem troca de editor ou vive no Emacs ou Neovim e quer uma só configuração local ou na nuvem. Trate o autocompletar como inicial, mantenha as aprovações e, em rede isolada, prepare o espelho do models.dev antes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — documentação de instalação, lido em 25 de dezembro de 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — documentação sobre provedores de modelos, lido em 25 de dezembro de 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — site oficial, lido em 25 de dezembro de 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — README com recursos e instalação, lido em 25 de dezembro de 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — lista de versões com datas, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Cline](/pt/power-local-llm/cline-review) — Extensão de agente para VS Code e JetBrains com modelos locais.',
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — Agente de código voltado ao terminal, também como app de desktop.',
          '[Análise do Goose](/pt/power-local-llm/goose-review) — Agente de uso geral com versões desktop e linha de comando.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'ECAレビュー：オフライン運用にはミラーが必要',
    seoTitle: 'ECAレビュー：オフライン運用にはモデル情報のミラーが必要',
    intro: '[ECA](https://eca.dev/)（Editor Code Assistant）は複数のエディタにつながる無料・オープンソースのAIペアプログラミング用サーバーで、Ollama、LM Studio、llama.cppのローカルモデルも使えます。 本レビューは2026年12月25日に確認したプロジェクトの公式ページとリポジトリに基づきます。PromptQuorumはECAをインストールもテストもしていません。',
    metaDescription: 'ECAはEmacs、VS Code、Neovim、IntelliJ向けの無料AIコーディングサーバーです。ローカルモデル対応ですが、モデル情報はmodels.devから取得します。',
    twitterDescription: 'ECAはEmacs、VS Code、Neovim、IntelliJ向けの無料AIコーディングサーバーです。ローカルモデル対応ですが、モデル情報はmodels.devから取得します。',
    audience: '複数のエディタで同じAIコーディング環境を使い、モデルをローカルで動かしたい開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ECAレビュー',
    targetKeywords: [
      'eca review',
      'ECAレビュー',
      'ECA Ollama',
      'ECA ローカルAI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECAは複数のエディタに同じAIチャット、書き換え、エージェント機能を提供し、ローカルモデルでも動かせます。** **モデルの能力情報はmodels.devに問い合わせるため、完全な閉域環境では`ECA_MODELS_DEV_URL`でミラーを指定する必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'ECAはローカルモデルで使えますか？',
        answer: 'ドキュメントによれば可能です。Ollamaに取得したモデルを一覧表示し、LM Studioとllama.cppの設定例もあります。',
        bullets: [
          'エージェント作業にはツール対応のモデルが必要です。',
          'クラウドは任意で、自分のアカウントやキーが必要です。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'ECAとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '知っておきたい制限',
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
            text: 'ECAは、エディタのプラグインが裏で起動し、コードと言語モデルをつなぐサーバーです。',
          },
          {
            type: 'plain-terms',
            text: 'エディタにプラグインを入れてモデルを一度選び、チャット、コードの書き換え、承認付きのエージェント編集ができます。',
          },
        ],
        items: [
          'バージョン0.184.2。プロジェクトの最終更新は2026年12月23日のため、更新停止の警告はありません。',
          'エディタ：Emacs、VS Code、Neovim、IntelliJのプラグインと、デスクトップ版、ターミナル版があります。',
          'ローカルモデル：クラウドに加え、Ollama、LM Studio、llama.cppの手順があります。',
          'ライセンスと料金：Apache-2.0で無料。ホスト型モデルは提供元が課金します。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**必要なもの：** 対応エディタかデスクトップ版と、ローカルモデルサーバーまたは提供元のアカウント。',
          '**既知の制限：** インラインのコード補完はドキュメントでアルファ版とされています。',
          '**注意点：** エージェントのツールはファイル編集やコマンド実行が可能です。承認は有効のままにしてください。',
          '**他が向く場合：** VS CodeかJetBrainsだけなら、単独の拡張機能のほうが簡単かもしれません（下の代替参照）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ECAとは',
        content: [
          '**ECAはClojure製のサーバーで、Language Server Protocolを参考にした独自のエディタ向けプロトコルを使います。** プラグインがサーバーを取得して起動し、設定は全エディタで共通です。',
          'エージェントとプランの各モード、サブエージェント、書き換え、インラインチャット、補完、スキル、フック、`AGENTS.md`の文脈、MCPサーバー、内蔵のファイル・シェルツールを備えます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**エディタのプラグインかデスクトップ版を導入すればサーバーも付いてきます。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'ダウンロード',
            '入手先': 'エディタのプラグイン（サーバーは自動取得）、スクリプト・Homebrew・miseの[インストールページ](https://eca.dev/install)、またはmacOS・Linux・Windows向け[ネイティブバイナリ](https://github.com/editor-code-assistant/eca/releases/latest)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[eca.dev](https://eca.dev/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            '項目': '料金',
            '入手先': '無料、Apache-2.0ライセンス',
          },
          {
            '項目': 'プライバシー',
            '入手先': '専用のプライバシーページは見つからず、選ぶ提供元がコードの送信先を決めます',
          },
        ],
        note: 'デスクトップ版は別プロジェクトです。READMEによるとmacOS版は署名済みですが一時的に未公証で、Windows版は署名されていません。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロンプト、ファイル内容、ツール結果は設定した提供元に送られます。Ollamaのようなローカルサーバーなら推論は自分のマシン内です。** 既定では書き込み系とMCPのツールは承認を求めます。',
          'OpenTelemetry出力は`otlp`設定がなければ無効です。提供元のほか、モデル情報のためmodels.devと、追加したMCPサーバーに接続します。PromptQuorumは通信を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '知っておきたい制限',
        items: [
          '**小型のローカルモデル**は複数段階のツール利用が苦手なことがあります。自分のリポジトリで試してください。',
          '**未署名のデスクトップ版**はWindowsやmacOSで初回起動時に警告が出ます。',
          '**Claudeのサブスクリプション**利用はAnthropicの公式サポート外だとドキュメントが注意しています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Cline](/ja/power-local-llm/cline-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'ローカルモデル対応のVS Code・JetBrains向けエージェント拡張。',
          },
          {
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            'ライセンス': 'MIT',
            '主な違い': 'ターミナル中心のコーディングエージェント。デスクトップ版もあります。',
          },
          {
            'アプリ': '[Goose](/ja/power-local-llm/goose-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'デスクトップ版とCLI版がある汎用エージェント。',
          },
        ],
        note: 'ライセンスと対応OSは各プロジェクトのページで確認してください。並べて比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'エディタごとに設定が必要ですか？',
            a: 'いいえ。サーバーは共通のグローバルまたはローカル設定ファイルを読みます。',
          },
          {
            q: 'GitHub Copilotのアカウントは使えますか？',
            a: '有料プランはログインできます。FreeとStudentはECAから使えないとされています。',
          },
          {
            q: '変更せずに計画だけできますか？',
            a: 'はい。`plan`エージェントで変更を確認してから`code`エージェントに適用させます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'ECAは、エディタを使い分ける人やEmacs・Neovim中心の人が、ローカルでもクラウドでも一つの設定で使いたい場合に向きます。補完は初期段階と考え、承認は有効にし、閉域環境では導入前にmodels.devのミラーを用意してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — インストール手順のドキュメント, 2026年12月25日確認.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — モデルプロバイダーのドキュメント, 2026年12月25日確認.',
          '[eca.dev: Features](https://eca.dev/features/) — 公式サイト, 2026年12月25日確認.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 機能とインストール方法を記載したREADME, 2026年12月25日確認.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — バージョンと日付を示すリリース一覧, 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Clineレビュー](/ja/power-local-llm/cline-review) — ローカルモデル対応のVS Code・JetBrains向けエージェント拡張。',
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナル中心のコーディングエージェント。デスクトップ版もあります。',
          '[Gooseレビュー](/ja/power-local-llm/goose-review) — デスクトップ版とCLI版がある汎用エージェント。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ.',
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
    title: 'ECA 评测：离线使用需自建模型数据镜像',
    seoTitle: 'ECA 评测：完全离线环境需要自行搭建模型数据镜像',
    intro: '[ECA](https://eca.dev/)（Editor Code Assistant）是免费开源的 AI 结对编程服务器，可接入多种编辑器，并能通过 Ollama、LM Studio 或 llama.cpp 使用本地模型。 本文依据2026年12月25日查阅的项目官方页面和代码仓库撰写。PromptQuorum 没有安装或测试过 ECA。',
    metaDescription: 'ECA 是面向 Emacs、VS Code、Neovim 和 IntelliJ 的免费 AI 编程服务器。它支持本地模型，但模型信息取自 models.dev。本文列出限制。',
    twitterDescription: 'ECA 是面向 Emacs、VS Code、Neovim 和 IntelliJ 的免费 AI 编程服务器。它支持本地模型，但模型信息取自 models.dev。本文列出限制。',
    audience: '想在多个编辑器中共用一套 AI 编程配置、并在本地运行模型的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ECA 评测',
    targetKeywords: [
      'eca review',
      'ECA 评测',
      'ECA Ollama',
      'ECA 本地 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA 为多种编辑器提供相同的 AI 对话、改写和智能体功能，也可使用本地模型。** **它会向 models.dev 查询模型能力，因此完全隔离的环境需要用 `ECA_MODELS_DEV_URL` 指向镜像。**',
    quickAnswerTop: {
      zh: {
        question: 'ECA 能用本地模型吗？',
        answer: '按文档可以：它会列出 Ollama 中已拉取的模型，并给出 LM Studio 和 llama.cpp 的配置示例。',
        bullets: [
          '智能体任务需要支持工具调用的模型。',
          '云端服务为可选，需要你自己的账号或密钥。',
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
        label: 'ECA 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '需要了解的限制',
        anchor: 'limits',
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
            text: 'ECA 是由编辑器插件在后台启动、把代码与语言模型连接起来的服务器。',
          },
          {
            type: 'plain-terms',
            text: '在编辑器装插件、选一次模型，即可对话、改写代码，或让智能体做经你批准的修改。',
          },
        ],
        items: [
          '版本 0.184.2；项目最近更新于2026年12月23日，因此没有停更警告。',
          '编辑器：Emacs、VS Code、Neovim、IntelliJ 插件，另有桌面应用和终端客户端。',
          '本地模型：文档在云端服务之外还涵盖 Ollama、LM Studio 和 llama.cpp。',
          '许可与费用：Apache-2.0，免费；托管模型由提供方收费。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**需要什么：** 受支持的编辑器或桌面应用，以及本地模型服务或提供方账号。',
          '**已知限制：** 行内代码补全在文档中标注为 alpha。',
          '**需要留意：** 智能体工具可以改文件、执行命令，请保持审批提示开启。',
          '**何时换别的工具：** 如果只用 VS Code 或 JetBrains，单个编辑器扩展可能更简单（见下面的替代方案）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ECA 是什么？',
        content: [
          '**ECA 是用 Clojure 编写的服务器，使用借鉴 Language Server Protocol 的自有编辑器协议。** 插件会下载并启动它，一份配置适用于所有编辑器。',
          '它提供智能体与规划模式、子智能体、改写、行内对话、补全、skills、hooks、`AGENTS.md` 上下文和 MCP 服务器，以及内置的文件与 shell 工具。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装编辑器插件或桌面应用，服务器随之而来。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '下载',
            '获取方法': '编辑器插件（服务器自动下载）、含脚本、Homebrew、mise 方式的[安装页面](https://eca.dev/install)，或 macOS、Linux、Windows 的[原生服务器二进制](https://github.com/editor-code-assistant/eca/releases/latest)',
          },
          {
            '项目': '官网',
            '获取方法': '[eca.dev](https://eca.dev/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            '项目': '价格',
            '获取方法': '免费，Apache-2.0 许可证',
          },
          {
            '项目': '隐私',
            '获取方法': '未找到独立隐私页面；代码发往何处由你选的提供方决定',
          },
        ],
        note: '桌面应用是单独的项目：其 README 称 macOS 版已签名但暂未公证，Windows 可执行文件未做代码签名。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**提示词、文件内容和工具结果会发给你配置的提供方；使用 Ollama 等本地服务时推理留在本机。** 默认情况下，写入类工具和 MCP 工具执行前需要批准。',
          '未添加 `otlp` 配置时不导出 OpenTelemetry。除模型提供方外，ECA 还会为模型信息访问 models.dev，并连接你添加的 MCP 服务器。PromptQuorum 没有检查过网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '需要了解的限制',
        items: [
          '**小型本地模型**处理多步工具任务可能吃力，请在自己的仓库上测试。',
          '**未签名的桌面版**在 Windows 和 macOS 首次启动时会出现警告。',
          '**Claude 订阅**在 ECA 中的使用并非 Anthropic 官方支持，文档对此有提醒。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Cline](/zh/power-local-llm/cline-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '支持本地模型的 VS Code 与 JetBrains 智能体扩展。',
          },
          {
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '许可证': 'MIT',
            '主要区别': '以终端为主的编程智能体，也有桌面应用。',
          },
          {
            '应用': '[Goose](/zh/power-local-llm/goose-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '提供桌面版和命令行版的通用智能体。',
          },
        ],
        note: '请在各项目页面核对许可证和平台；我们没有对它们做并排测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '每个编辑器都要单独配置吗？',
            a: '不用。服务器读取共享的全局或项目配置文件。',
          },
          {
            q: '能用 GitHub Copilot 账号吗？',
            a: '付费 Copilot 方案可以登录；文档称 Free 和 Student 方案无法在 ECA 中使用。',
          },
          {
            q: '有只做规划不改文件的模式吗？',
            a: '有。`plan` 智能体先预览改动，再交给 `code` 智能体应用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ECA 适合常换编辑器或主用 Emacs、Neovim、希望本地或云端模型共用一套配置的开发者。把补全当作早期功能，保持审批开启；若在隔离网络中使用，部署前先准备好 models.dev 镜像。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — 安装文档, 2026年12月25日查阅.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — 模型提供方文档, 2026年12月25日查阅.',
          '[eca.dev: Features](https://eca.dev/features/) — 官方网站, 2026年12月25日查阅.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 包含功能和安装方式的 README, 2026年12月25日查阅.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — 含版本号和日期的发布列表, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cline 评测](/zh/power-local-llm/cline-review) — 支持本地模型的 VS Code 与 JetBrains 智能体扩展。',
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — 以终端为主的编程智能体，也有桌面应用。',
          '[Goose 评测](/zh/power-local-llm/goose-review) — 提供桌面版和命令行版的通用智能体。',
          '[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具目录.',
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
    title: 'مراجعة ECA: العمل دون اتصال يتطلب مرآة للبيانات',
    seoTitle: 'مراجعة ECA: العمل دون اتصال يتطلب مرآة لبيانات النماذج',
    intro: '[ECA](https://eca.dev/) (Editor Code Assistant) خادم مجاني ومفتوح المصدر للبرمجة الثنائية بالذكاء الاصطناعي، يتصل بعدة محرّرات ويمكنه استخدام نماذج محلية عبر Ollama أو LM Studio أو llama.cpp. تستند هذه المراجعة إلى صفحات المشروع ومستودع شيفرته كما قُرئت في 25 ديسمبر 2026. لم يقم PromptQuorum بتثبيت ECA أو اختباره.',
    metaDescription: 'ECA خادم برمجة مجاني بالذكاء الاصطناعي لمحرّرات Emacs وVS Code وNeovim وIntelliJ. يعمل بنماذج محلية لكنه يجلب بيانات النماذج من models.dev.',
    twitterDescription: 'ECA خادم برمجة مجاني بالذكاء الاصطناعي لمحرّرات Emacs وVS Code وNeovim وIntelliJ. يعمل بنماذج محلية لكنه يجلب بيانات النماذج من models.dev.',
    audience: 'المطورون الذين يريدون إعدادًا واحدًا للذكاء الاصطناعي عبر المحرّرات وتشغيل النماذج محليًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ECA',
    targetKeywords: [
      'eca review',
      'مراجعة ECA',
      'ECA Ollama',
      'ECA الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يمنح ECA عدة محرّرات المحادثة وإعادة الكتابة والوكلاء ذاتها، ويمكنه تشغيلها بنماذج محلية.** **لكنه يستعلم models.dev عن قدرات النماذج، فالبيئة المعزولة تمامًا تحتاج إلى مرآة تُضبط عبر `ECA_MODELS_DEV_URL`.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل ECA مع النماذج المحلية؟',
        answer: 'نعم بحسب توثيقه: يعرض النماذج المنزّلة في Ollama ويقدّم أمثلة إعداد لـ LM Studio وllama.cpp.',
        bullets: [
          'تحتاج أعمال الوكيل إلى نموذج يتقن استخدام الأدوات.',
          'المزوّدون السحابيون اختياريون ويتطلبون حسابك أو مفتاحك.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ECA؟',
        anchor: 'what-is',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'قيود ينبغي معرفتها',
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
        label: 'قراءة ذات صلة',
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
            text: 'ECA خادم تشغّله إضافات المحرّر في الخلفية ليربط شيفرتك بنموذج لغوي.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت إضافة في محرّرك وتختار نموذجًا مرة، ثم تحادث أو تعيد كتابة الشيفرة أو تترك وكيلًا يجري تغييرات توافق عليها.',
          },
        ],
        items: [
          'الإصدار 0.184.2؛ آخر تحديث للمشروع في 23 ديسمبر 2026، لذا لا ينطبق تحذير التوقف.',
          'المحرّرات: إضافات لـ Emacs وVS Code وNeovim وIntelliJ، مع تطبيق سطح مكتب وعميل طرفية.',
          'النماذج المحلية: Ollama وLM Studio وllama.cpp موثقة إلى جانب المزوّدين السحابيين.',
          'الرخصة والتكلفة: Apache-2.0 ومجاني؛ والنماذج المستضافة يحاسب عليها مزوّدها.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما تحتاجه:** محرّر مدعوم أو تطبيق سطح المكتب، وخادم نماذج محلي أو حساب لدى مزوّد.',
          '**قيود معروفة:** الإكمال المضمّن موسوم في التوثيق بأنه إصدار ألفا.',
          '**انتبه إلى:** أدوات الوكيل تعدّل الملفات وتنفّذ الأوامر، فأبقِ طلبات الموافقة مفعّلة.',
          '**متى تناسبك أداة أخرى:** إن كنت تستخدم VS Code أو JetBrains وحده فقد تكفي إضافة واحدة (انظر البدائل).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو ECA؟',
        content: [
          '**ECA خادم مكتوب بلغة Clojure يستخدم بروتوكولًا خاصًا للمحرّرات مستوحى من Language Server Protocol.** تنزّله الإضافات وتشغّله، ويسري إعداد واحد على جميعها.',
          'يقدّم وضعي الوكيل والتخطيط والوكلاء الفرعيين وإعادة الكتابة والمحادثة المضمّنة والإكمال والمهارات والخطافات وسياق `AGENTS.md` وخوادم MCP، مع أدوات مدمجة للملفات والأوامر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**ثبّت إضافة المحرّر أو تطبيق سطح المكتب، ويأتي الخادم معها.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'التنزيل',
            'طريقة الحصول': 'إضافة المحرّر (يُنزَّل الخادم تلقائيًا)، أو [صفحة التثبيت](https://eca.dev/install) للسكربت وHomebrew وmise، أو [ملفات الخادم الأصلية](https://github.com/editor-code-assistant/eca/releases/latest) لـ macOS وLinux وWindows',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[eca.dev](https://eca.dev/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، رخصة Apache-2.0',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لم توجد صفحة خصوصية مستقلة؛ المزوّد الذي تختاره يحدد وجهة الشيفرة',
          },
        ],
        note: 'تطبيق سطح المكتب مشروع منفصل: يقول README إن نسخ macOS موقّعة لكنها غير موثّقة مؤقتًا، وملف Windows غير موقّع.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تذهب المطالبات ومحتوى الملفات ونتائج الأدوات إلى المزوّد الذي تضبطه؛ ومع خادم محلي مثل Ollama يبقى الاستدلال على جهازك.** ويطلب ECA افتراضيًا الموافقة قبل أدوات الكتابة وأدوات MCP.',
          'تصدير OpenTelemetry متوقف ما لم تضف إعداد `otlp`. وإضافة إلى مزوّد النموذج يتصل ECA بـ models.dev لبيانات النماذج وبخوادم MCP التي تضيفها. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'قيود ينبغي معرفتها',
        items: [
          '**النماذج المحلية الصغيرة** قد تتعثر في المهام متعددة الأدوات؛ جرّبها على مستودعك.',
          '**نسخ سطح المكتب غير الموقّعة** تُظهر تحذيرًا عند أول تشغيل على Windows وmacOS.',
          '**اشتراكات Claude** في ECA غير مدعومة رسميًا من Anthropic، كما يحذّر التوثيق.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[Cline](/ar/power-local-llm/cline-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الأساسي': 'إضافة وكيل لـ VS Code وJetBrains تدعم النماذج المحلية.',
          },
          {
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'الرخصة': 'MIT',
            'الفرق الأساسي': 'وكيل برمجة يركّز على الطرفية، ويتوفر تطبيقًا لسطح المكتب.',
          },
          {
            'التطبيق': '[Goose](/ar/power-local-llm/goose-review)',
            'الرخصة': 'Apache-2.0',
            'الفرق الأساسي': 'وكيل عام بنسختي سطح المكتب وسطر الأوامر.',
          },
        ],
        note: 'تحقّق من الرخصة والمنصات في صفحة كل مشروع؛ لم تُختبر هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أضبط كل محرّر على حدة؟',
            a: 'لا. يقرأ الخادم ملفات إعداد عامة أو محلية مشتركة.',
          },
          {
            q: 'هل أستخدم حساب GitHub Copilot؟',
            a: 'تعمل خطط Copilot المدفوعة، ويقول التوثيق إن خطتي Free وStudent لا تعملان في ECA.',
          },
          {
            q: 'هل يوجد وضع تخطيط دون تعديل؟',
            a: 'نعم. يعرض الوكيل `plan` التغييرات قبل أن يطبّقها الوكيل `code`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب ECA من يتنقل بين المحرّرات أو يعمل في Emacs أو Neovim ويريد إعدادًا واحدًا محليًا أو سحابيًا. اعتبر الإكمال ميزة مبكرة وأبقِ الموافقات مفعّلة، وإن كنت في شبكة معزولة فجهّز مرآة models.dev قبل النشر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — توثيق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — توثيق مزوّدي النماذج, قُرئت في 25 ديسمبر 2026.',
          '[eca.dev: Features](https://eca.dev/features/) — الموقع الرسمي, قُرئت في 25 ديسمبر 2026.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — ملف README للميزات وطرق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — قائمة الإصدارات بأرقامها وتواريخها, قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة Cline](/ar/power-local-llm/cline-review) — إضافة وكيل لـ VS Code وJetBrains تدعم النماذج المحلية.',
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة يركّز على الطرفية، ويتوفر تطبيقًا لسطح المكتب.',
          '[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل عام بنسختي سطح المكتب وسطر الأوامر.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'ECA 리뷰: 오프라인에는 모델 데이터 미러가 필요',
    seoTitle: 'ECA 리뷰: 오프라인 환경에는 모델 데이터 미러가 필요',
    intro: '[ECA](https://eca.dev/)(Editor Code Assistant)는 여러 편집기에 연결되는 무료 오픈소스 AI 페어 프로그래밍 서버로, Ollama, LM Studio, llama.cpp를 통해 로컬 모델을 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 공식 페이지와 코드 저장소를 바탕으로 합니다. PromptQuorum은 ECA를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'ECA는 Emacs, VS Code, Neovim, IntelliJ용 무료 AI 코딩 서버입니다. 로컬 모델을 지원하지만 모델 정보는 models.dev에서 가져옵니다.',
    twitterDescription: 'ECA는 Emacs, VS Code, Neovim, IntelliJ용 무료 AI 코딩 서버입니다. 로컬 모델을 지원하지만 모델 정보는 models.dev에서 가져옵니다.',
    audience: '여러 편집기에서 하나의 AI 코딩 설정을 쓰고 모델을 로컬로 돌리려는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ECA 리뷰',
    targetKeywords: [
      'eca review',
      'ECA 리뷰',
      'ECA Ollama',
      'ECA 로컬 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**ECA는 여러 편집기에 같은 AI 채팅, 고쳐 쓰기, 에이전트 기능을 제공하며 로컬 모델로도 실행할 수 있습니다.** **모델 성능 정보를 models.dev에 조회하므로 완전히 격리된 환경에서는 `ECA_MODELS_DEV_URL`로 미러를 지정해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'ECA를 로컬 모델로 쓸 수 있습니까?',
        answer: '문서에 따르면 가능합니다. Ollama에 내려받은 모델을 목록으로 보여 주며 LM Studio와 llama.cpp 설정 예시가 있습니다.',
        bullets: [
          '에이전트 작업에는 도구를 다룰 수 있는 모델이 필요합니다.',
          '클라우드 제공자는 선택이며 본인 계정이나 키가 필요합니다.',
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
        label: 'ECA란?',
        anchor: 'what-is',
      },
      {
        label: '다운로드 및 설치',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '알아 둘 제한 사항',
        anchor: 'limits',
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
            text: 'ECA는 편집기 플러그인이 백그라운드에서 실행해 코드와 언어 모델을 연결하는 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: '편집기에 플러그인을 설치하고 모델을 한 번 고른 뒤 대화하고 코드를 고쳐 쓰거나 승인한 변경을 에이전트에게 맡깁니다.',
          },
        ],
        items: [
          '버전 0.184.2. 프로젝트의 마지막 업데이트는 2026년 12월 23일이므로 업데이트 중단 경고는 없습니다.',
          '편집기: Emacs, VS Code, Neovim, IntelliJ 플러그인과 데스크톱 앱, 터미널 클라이언트.',
          '로컬 모델: 클라우드 제공자와 함께 Ollama, LM Studio, llama.cpp가 문서화되어 있습니다.',
          '라이선스와 비용: Apache-2.0, 무료. 호스팅 모델은 제공자가 과금합니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**필요한 것:** 지원 편집기나 데스크톱 앱, 그리고 로컬 모델 서버나 제공자 계정.',
          '**알려진 제한:** 인라인 코드 자동완성은 문서에서 알파로 표시됩니다.',
          '**주의할 점:** 에이전트 도구는 파일을 수정하고 명령을 실행할 수 있으니 승인 확인을 켜 두십시오.',
          '**다른 도구가 나은 경우:** VS Code나 JetBrains만 쓴다면 단일 확장 프로그램이 더 간단할 수 있습니다(아래 대안 참조).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ECA란?',
        content: [
          '**ECA는 Clojure로 작성된 서버이며 Language Server Protocol에서 착안한 자체 편집기 프로토콜을 씁니다.** 플러그인이 내려받아 실행하며 설정 하나가 모든 편집기에 적용됩니다.',
          '에이전트와 계획 모드, 서브에이전트, 고쳐 쓰기, 인라인 채팅, 자동완성, 스킬, 훅, `AGENTS.md` 맥락, MCP 서버와 내장 파일·셸 도구를 제공합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**편집기 플러그인이나 데스크톱 앱을 설치하면 서버가 함께 옵니다.**',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '다운로드',
            '얻는 방법': '편집기 플러그인(서버 자동 다운로드), 스크립트·Homebrew·mise 방법이 있는 [설치 페이지](https://eca.dev/install), 또는 macOS·Linux·Windows용 [네이티브 서버 바이너리](https://github.com/editor-code-assistant/eca/releases/latest)',
          },
          {
            '항목': '공식 웹사이트',
            '얻는 방법': '[eca.dev](https://eca.dev/)',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료, Apache-2.0 라이선스',
          },
          {
            '항목': '개인정보',
            '얻는 방법': '별도 개인정보 페이지는 없으며 선택한 제공자가 코드 전송처를 정합니다',
          },
        ],
        note: '데스크톱 앱은 별도 프로젝트입니다. README에 따르면 macOS 빌드는 서명되었지만 당분간 공증되지 않았고 Windows 실행 파일은 서명이 없습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프롬프트, 파일 내용, 도구 결과는 설정한 제공자에게 전송됩니다. Ollama 같은 로컬 서버를 쓰면 추론은 자신의 PC에 남습니다.** 기본적으로 쓰기 도구와 MCP 도구는 실행 전 승인을 요청합니다.',
          '`otlp` 설정이 없으면 OpenTelemetry 내보내기는 꺼져 있습니다. 모델 제공자 외에 모델 정보용 models.dev와 직접 추가한 MCP 서버에 접속합니다. PromptQuorum은 트래픽을 점검하지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '알아 둘 제한 사항',
        items: [
          '**작은 로컬 모델**은 여러 단계의 도구 작업에 약할 수 있으니 자신의 저장소에서 시험하십시오.',
          '**서명 없는 데스크톱 빌드**는 Windows와 macOS에서 첫 실행 시 경고가 뜹니다.',
          '**Claude 구독**을 ECA에서 쓰는 것은 Anthropic이 공식 지원하지 않는다고 문서가 안내합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '라이선스',
          '주요 차이점',
        ],
        rows: [
          {
            '앱': '[Cline](/ko/power-local-llm/cline-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이점': '로컬 모델을 지원하는 VS Code·JetBrains 에이전트 확장.',
          },
          {
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '라이선스': 'MIT',
            '주요 차이점': '터미널 중심 코딩 에이전트로 데스크톱 앱도 있습니다.',
          },
          {
            '앱': '[Goose](/ko/power-local-llm/goose-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이점': '데스크톱과 명령줄 버전이 있는 범용 에이전트.',
          },
        ],
        note: '라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '편집기마다 따로 설정해야 합니까?',
            a: '아닙니다. 서버가 공용 전역 또는 로컬 설정 파일을 읽습니다.',
          },
          {
            q: 'GitHub Copilot 계정을 쓸 수 있습니까?',
            a: '유료 Copilot 요금제는 로그인할 수 있으며 Free와 Student는 ECA에서 쓸 수 없다고 안내합니다.',
          },
          {
            q: '수정 없이 계획만 볼 수 있습니까?',
            a: '예. `plan` 에이전트로 변경을 미리 본 뒤 `code` 에이전트가 적용합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ECA는 편집기를 바꿔 쓰거나 Emacs·Neovim을 주로 쓰며 로컬이든 클라우드든 하나의 설정을 원하는 개발자에게 맞습니다. 자동완성은 초기 기능으로 보고 승인은 켜 두며, 격리망이라면 도입 전에 models.dev 미러를 준비하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[eca.dev: Install](https://eca.dev/install) — 설치 문서, 2026년 12월 25일 확인.',
          '[eca.dev: Providers and models](https://eca.dev/config/models/) — 모델 제공자 문서, 2026년 12월 25일 확인.',
          '[eca.dev: Features](https://eca.dev/features/) — 공식 웹사이트, 2026년 12월 25일 확인.',
          '[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 기능과 설치 방법이 담긴 README, 2026년 12월 25일 확인.',
          '[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — 버전과 날짜가 있는 릴리스 목록, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Cline 리뷰](/ko/power-local-llm/cline-review) — 로컬 모델을 지원하는 VS Code·JetBrains 에이전트 확장.',
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널 중심 코딩 에이전트로 데스크톱 앱도 있습니다.',
          '[Goose 리뷰](/ko/power-local-llm/goose-review) — 데스크톱과 명령줄 버전이 있는 범용 에이전트.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
