// ECA (Editor Code Assistant) Review — editor-agnostic AI coding server; Ollama, LM Studio, llama.cpp
// Slug: eca-review
// Sources read 2026-12-25 (no hands-on testing): https://eca.dev/install, https://eca.dev/config/models/, https://eca.dev/features/, https://github.com/editor-code-assistant/eca-desktop#install, https://github.com/editor-code-assistant/eca/releases/latest

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    originalSource: "https://eca.dev",
    nugget: {
      angle: "one configuration across editors, lists models pulled in Ollama",
      fact: "One configuration file works across the editor plugins and desktop app; the Ollama provider lists locally pulled models.",
      sourceUrl: "https://github.com/editor-code-assistant/eca#readme",
      readDate: "2027-01-01"
    },
    title: "ECA Review: One AI Coding Setup for Emacs, VS Code, Neovim",
    seoTitle: "ECA Review: One AI Coding Setup for Emacs, VS Code, Neovim",
    intro: "[ECA](https://eca.dev/) (Editor Code Assistant) is a free, open-source AI pair programming server that plugs into several editors and can use local models through Ollama, LM Studio or llama.cpp. The latest server release is 0.184.2, and the main branch had a commit on 30 December 2026.",
    metaDescription: "ECA is a free AI coding server for Emacs, VS Code, Neovim, IntelliJ and a desktop app. One configuration covers them, with Ollama and other local models.",
    twitterDescription: "ECA is a free AI coding server: one configuration for Emacs, VS Code, Neovim and IntelliJ, with local or cloud models.",
    audience: "Developers who want one AI coding setup across editors and care about running models locally.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ECA Review",
    targetKeywords: [
      "eca review",
      "eca ollama",
      "eca local ai",
      "editor code assistant",
      "eca ai pair programming"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ECA's strength: one configuration serves Emacs, VS Code, Neovim, IntelliJ and a desktop app, and it lists the models you have pulled in Ollama.** Chat, rewrite, completion and agents come from the same server, with local models or a provider account.",
    quickAnswerTop: {
      en: {
        question: "Can ECA work with local models?",
        answer: "Yes: it lists the models you pulled in Ollama, and its documentation has configuration examples for LM Studio and llama.cpp.",
        bullets: [
          "For agent work, choose a model that handles tool calls.",
          "Cloud providers are optional and need your own account or key."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is ECA?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Getting Started With ECA",
        anchor: "getting-started"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA is a server that editor plugins start in the background to connect your code to a language model."
          },
          {
            type: "plain-terms",
            text: "Install a plugin in your editor, choose a model once, and chat, rewrite code or let an agent make changes you approve."
          }
        ],
        items: [
          "Version 0.184.2; last upstream update 30 December 2026.",
          "Editors: plugins for Emacs, VS Code, Neovim and IntelliJ, plus a desktop app and a terminal client.",
          "Local models: Ollama, LM Studio and llama.cpp are documented next to cloud providers.",
          "License and cost: Apache-2.0, free; hosted model use is billed by the provider."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested ECA. This review draws on the project’s documentation, READMEs, source code and release pages, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Desktop builds:** the [desktop README](https://github.com/editor-code-assistant/eca-desktop#install) says macOS builds are signed but temporarily not notarized and the Windows executable is not code-signed, so expect a first-launch warning.",
          "**Known limits:** inline code completion is labeled alpha in the documentation.",
          "**Be careful with:** agent tools can edit files and run shell commands; keep the approval prompts on.",
          "**When another tool fits better:** if you only use VS Code or JetBrains, a single editor extension may be simpler (see the alternatives)."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is ECA?",
        content: [
          "**ECA is a server written in Clojure that speaks its own editor protocol, inspired by the Language Server Protocol.** Editor plugins download and start it, and one configuration file works across editors.",
          "It offers agent and plan modes, subagents, rewrite, inline chat, completion, skills, hooks, `AGENTS.md` context and MCP servers next to its built-in file and shell tools."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install an editor plugin or the desktop app; the server comes with it.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Download",
            "How to get it": "Editor plugin (server downloads automatically), [install page](https://eca.dev/install) for script, Homebrew and mise, or [native server binaries](https://github.com/editor-code-assistant/eca/releases/latest) for macOS, Linux and Windows"
          },
          {
            Option: "Website",
            "How to get it": "[eca.dev](https://eca.dev/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            Option: "Price",
            "How to get it": "Free, Apache-2.0 license"
          },
          {
            Option: "Privacy",
            "How to get it": "Your chosen model provider decides where code is sent"
          }
        ],
        note: "Releases after 0.184.1 are immutable and can be checked with `gh attestation verify <file> -R editor-code-assistant/eca`, per the [install page](https://eca.dev/install)."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With ECA",
        content: "**Install a plugin, pick a model, then chat.**",
        numberedItems: [
          "Install the ECA plugin for your editor, or the desktop app. In Emacs: `M-x package-install eca` from MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "Start ECA (in Emacs: `M-x eca`). The plugin downloads the server if it is not on your PATH.",
          "For a local model, pull it in Ollama first; for a provider, run `/login` or add your key to the configuration.",
          "Choose the model with `/model`.",
          "Start with the `plan` agent to preview changes, then switch to `code` to apply them."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: "**An editor or the desktop app, plus a model.**",
        items: [
          "Editors: Emacs, VS Code, Vim or Neovim, IntelliJ, or the desktop app and command line.",
          "Server: native binaries for macOS, Linux and Windows; on macOS or Linux also `brew install editor-code-assistant/brew/eca`.",
          "Models: a local server (Ollama, LM Studio, llama.cpp) or a provider account or key.",
          "For agent work the model has to handle tool calls."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Commands and modes from the [feature documentation](https://eca.dev/features/).**",
        items: [
          "Run `/init` to have ECA write an `AGENTS.md` file that describes your project.",
          "Select code and use rewrite to change only that part.",
          "Ask in chat why a test fails and let the agent read the files; it asks before tools that change something.",
          "Use the `plan` agent for a larger refactor and review the preview before applying."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the project’s docs that are easy to miss.**",
        items: [
          "Working behind an air gap without a mirror: ECA reads model capabilities from models.dev, so set `ECA_MODELS_DEV_URL`.",
          "Expecting small local models to handle long tool chains; try yours on your own repository first.",
          "Logging in with GitHub Copilot Free or Student: the docs say those plans are not usable from ECA.",
          "Relying on a Claude subscription: the docs warn that Anthropic does not officially support it in ECA.",
          "Sharing `--log-level debug` output unchecked: logs can contain prompts, source code and tool output."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Prompts, file contents and tool results go to the provider you configure; with a local server such as Ollama the inference stays on your machine.** By default ECA asks for approval before non-read-only and MCP tools run.",
          "OpenTelemetry export is off unless you add an `otlp` configuration. Besides your model provider, ECA contacts models.dev for model data and the MCP servers you add."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Cline](/power-local-llm/cline-review)",
            License: "Apache-2.0",
            "Key difference": "Agent extension for VS Code and JetBrains with local model support."
          },
          {
            App: "[OpenCode](/power-local-llm/opencode-review)",
            License: "MIT",
            "Key difference": "Terminal-first coding agent, also available as a desktop app."
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            License: "Apache-2.0",
            "Key difference": "General-purpose agent with desktop and command-line versions."
          }
        ],
        note: "Check each project’s current license and platforms on its own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I configure each editor separately?",
            a: "No. The server reads shared global or local configuration files."
          },
          {
            q: "Can I use my GitHub Copilot account?",
            a: "Paid Copilot plans can log in; the documentation says Free and Student plans are not usable from ECA."
          },
          {
            q: "Is there a plan mode without edits?",
            a: "Yes. The `plan` agent previews changes before you let the `code` agent apply them."
          },
          {
            q: "Does ECA work offline?",
            a: "Yes, if you prepare it: use a local model server, point `ECA_MODELS_DEV_URL` at a mirror of the model data and install the server binary manually, because ECA otherwise reads model data from models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ECA is a good choice for developers who switch editors or live in Emacs or Neovim: one setup carries local or cloud models, agents and MCP servers across them. Treat completion as early (alpha) and keep the approval prompts on."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — installation documentation, read 1 January 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — documentation on model providers, read 1 January 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — feature documentation, read 1 January 2027.",
          "[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — install options and signing, read 1 January 2027.",
          "[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — release list with version and date, read 1 January 2027.",
          "[eca-emacs README](https://github.com/editor-code-assistant/eca-emacs) and [Ollama provider code](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Cline Review](/power-local-llm/cline-review) — Agent extension for VS Code and JetBrains with local model support.",
          "[OpenCode Review](/power-local-llm/opencode-review) — Terminal-first coding agent, also available as a desktop app.",
          "[Goose Review](/power-local-llm/goose-review) — General-purpose agent with desktop and command-line versions.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "ECA Review: One AI Coding Setup for Emacs, VS Code, Neovim",
      description: "ECA is a free AI coding server for Emacs, VS Code, Neovim, IntelliJ and a desktop app. One configuration covers them, with Ollama and other local models.",
      url: "https://www.promptquorum.com/power-local-llm/eca-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "ECA",
          url: "https://eca.dev",
          softwareVersion: "0.184.2",
          operatingSystem: "Windows, macOS, Linux",
          license: "Apache-2.0"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/eca-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ECA Review",
          item: "https://www.promptquorum.com/power-local-llm/eca-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "ECA Review: Ein KI-Setup für Emacs, VS Code und Neovim",
    seoTitle: "ECA Review: Ein KI-Setup für Emacs, VS Code und Neovim",
    intro: "[ECA](https://eca.dev/) (Editor Code Assistant) ist ein kostenloser Open-Source-Server für KI-Pair-Programming, der sich in mehrere Editoren einklinkt und lokale Modelle über Ollama, LM Studio oder llama.cpp nutzen kann. Das neueste Server-Release ist 0.184.2, der Hauptzweig hatte am 30. Dezember 2026 einen Commit.",
    metaDescription: "ECA ist ein kostenloser KI-Coding-Server für Emacs, VS Code, Neovim, IntelliJ und Desktop. Eine Konfiguration genügt, auch für Ollama und lokale Modelle.",
    twitterDescription: "ECA ist ein kostenloser KI-Coding-Server: eine Konfiguration für Emacs, VS Code, Neovim und IntelliJ, mit lokalen oder Cloud-Modellen.",
    audience: "Entwickler, die ein KI-Coding-Setup für mehrere Editoren wollen und Modelle lokal betreiben möchten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ECA im Test",
    targetKeywords: [
      "eca review",
      "ECA im Test",
      "ECA Ollama",
      "ECA lokale KI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Die Stärke von ECA: Eine Konfiguration bedient Emacs, VS Code, Neovim, IntelliJ und eine Desktop-App, und es listet die in Ollama geladenen Modelle.** Chat, Umschreiben, Vervollständigung und Agenten kommen vom selben Server, mit lokalen Modellen oder einem Anbieterkonto.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert ECA mit lokalen Modellen?",
        answer: "Ja: Es listet die in Ollama geladenen Modelle, und die Dokumentation enthält Konfigurationsbeispiele für LM Studio und llama.cpp.",
        bullets: [
          "Wählen Sie für Agentenaufgaben ein Modell, das Tool-Aufrufe beherrscht.",
          "Cloud-Anbieter sind optional und brauchen ein eigenes Konto oder einen Schlüssel."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist ECA?",
        anchor: "what-is"
      },
      {
        label: "Herunterladen und installieren",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit ECA",
        anchor: "getting-started"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA ist ein Server, den Editor-Plugins im Hintergrund starten, um Ihren Code mit einem Sprachmodell zu verbinden."
          },
          {
            type: "plain-terms",
            text: "Sie installieren ein Plugin im Editor, wählen einmal ein Modell und chatten, schreiben Code um oder lassen einen Agenten freigegebene Änderungen vornehmen."
          }
        ],
        items: [
          "Version 0.184.2; letztes Update des Projekts am 30. Dezember 2026.",
          "Editoren: Plugins für Emacs, VS Code, Neovim und IntelliJ, dazu Desktop-App und Terminal-Client.",
          "Lokale Modelle: Ollama, LM Studio und llama.cpp sind neben Cloud-Anbietern dokumentiert.",
          "Lizenz und Kosten: Apache-2.0, kostenlos; gehostete Modelle rechnet der Anbieter ab."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat ECA nicht selbst getestet. Grundlage sind Dokumentation, READMEs, Quellcode und Release-Seiten des Projekts, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Desktop-Builds:** Laut [Desktop-README](https://github.com/editor-code-assistant/eca-desktop#install) sind die macOS-Builds signiert, aber vorübergehend nicht notarisiert, und die Windows-Datei ist nicht signiert; rechnen Sie beim ersten Start mit einer Warnung.",
          "**Bekannte Grenzen:** Die Inline-Codevervollständigung ist in der Doku als Alpha gekennzeichnet.",
          "**Vorsicht bei:** Agenten-Tools können Dateien ändern und Shell-Befehle ausführen; lassen Sie die Freigaben aktiv.",
          "**Wann ein anderes Tool besser passt:** Wer nur VS Code oder JetBrains nutzt, fährt mit einer einzelnen Erweiterung womöglich einfacher (siehe Alternativen)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist ECA?",
        content: [
          "**ECA ist ein in Clojure geschriebener Server mit eigenem Editor-Protokoll, angelehnt an das Language Server Protocol.** Plugins laden und starten ihn, und eine Konfiguration gilt für alle Editoren.",
          "Er bietet Agenten- und Planmodus, Subagenten, Umschreiben, Inline-Chat, Vervollständigung, Skills, Hooks, `AGENTS.md`-Kontext und MCP-Server neben eigenen Datei- und Shell-Tools."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Herunterladen und installieren",
        content: [
          "**Installieren Sie ein Editor-Plugin oder die Desktop-App; der Server kommt mit.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Download",
            "So geht es": "Editor-Plugin (Server wird automatisch geladen), [Installationsseite](https://eca.dev/install) für Skript, Homebrew und mise oder [native Server-Binaries](https://github.com/editor-code-assistant/eca/releases/latest) für macOS, Linux und Windows"
          },
          {
            Option: "Website",
            "So geht es": "[eca.dev](https://eca.dev/)"
          },
          {
            Option: "Quellcode",
            "So geht es": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos, Lizenz Apache-2.0"
          },
          {
            Option: "Datenschutz",
            "So geht es": "Ihr gewählter Modellanbieter bestimmt, wohin Code geht"
          }
        ],
        note: "Releases nach 0.184.1 sind unveränderlich und lassen sich laut [Installationsseite](https://eca.dev/install) mit `gh attestation verify <file> -R editor-code-assistant/eca` prüfen."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit ECA",
        content: "**Plugin installieren, Modell wählen, chatten.**",
        numberedItems: [
          "Installieren Sie das ECA-Plugin für Ihren Editor oder die Desktop-App. In Emacs: `M-x package-install eca` aus MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "Starten Sie ECA (in Emacs: `M-x eca`). Das Plugin lädt den Server, falls er nicht im PATH liegt.",
          "Für ein lokales Modell laden Sie es zuerst in Ollama; für einen Anbieter führen Sie `/login` aus oder tragen den Schlüssel in die Konfiguration ein.",
          "Wählen Sie das Modell mit `/model`.",
          "Beginnen Sie mit dem Agenten `plan`, um Änderungen vorab zu sehen, und wechseln Sie zum Anwenden zu `code`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        content: "**Ein Editor oder die Desktop-App und ein Modell.**",
        items: [
          "Editoren: Emacs, VS Code, Vim oder Neovim, IntelliJ, oder Desktop-App und Kommandozeile.",
          "Server: native Binärdateien für macOS, Linux und Windows; unter macOS oder Linux auch `brew install editor-code-assistant/brew/eca`.",
          "Modelle: ein lokaler Server (Ollama, LM Studio, llama.cpp) oder Anbieterkonto bzw. Schlüssel.",
          "Für Agentenaufgaben muss das Modell Tool-Aufrufe beherrschen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Befehle und Modi aus der [Funktionsdokumentation](https://eca.dev/features/).**",
        items: [
          "Mit `/init` lassen Sie ECA eine `AGENTS.md` schreiben, die Ihr Projekt beschreibt.",
          "Code markieren und mit Umschreiben nur diesen Teil ändern.",
          "Im Chat fragen, warum ein Test fehlschlägt, und den Agenten die Dateien lesen lassen; vor verändernden Tools fragt er nach.",
          "Für ein größeres Refactoring den Agenten `plan` nutzen und die Vorschau vor dem Anwenden prüfen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Punkte aus der Projektdoku, die leicht untergehen.**",
        items: [
          "Im abgeschotteten Netz ohne Spiegel arbeiten: ECA liest Modellfähigkeiten von models.dev, setzen Sie daher `ECA_MODELS_DEV_URL`.",
          "Von kleinen lokalen Modellen lange Tool-Ketten erwarten; testen Sie Ihres zuerst am eigenen Repository.",
          "Sich mit GitHub Copilot Free oder Student anmelden: Laut Doku sind diese Pläne in ECA nicht nutzbar.",
          "Auf ein Claude-Abo bauen: Laut Doku unterstützt Anthropic das in ECA nicht offiziell.",
          "Ausgaben von `--log-level debug` ungeprüft teilen: Logs können Prompts, Quellcode und Tool-Ausgaben enthalten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Prompts, Dateiinhalte und Tool-Ergebnisse gehen an den eingestellten Anbieter; mit einem lokalen Server wie Ollama bleibt die Inferenz auf Ihrem Rechner.** Standardmäßig verlangt ECA eine Freigabe vor schreibenden und MCP-Tools.",
          "Der OpenTelemetry-Export ist aus, solange Sie keine `otlp`-Konfiguration anlegen. Neben Ihrem Modellanbieter kontaktiert ECA models.dev für Modelldaten und die von Ihnen eingebundenen MCP-Server."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Cline](/de/power-local-llm/cline-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Agenten-Erweiterung für VS Code und JetBrains mit lokalen Modellen."
          },
          {
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Coding-Agent fürs Terminal, auch als Desktop-App."
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Allzweck-Agent als Desktop- und Kommandozeilenversion."
          }
        ],
        note: "Prüfen Sie Lizenz und Plattformen jedes Projekts auf dessen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Muss ich jeden Editor separat einrichten?",
            a: "Nein. Der Server liest gemeinsame globale oder lokale Konfigurationsdateien."
          },
          {
            q: "Geht mein GitHub-Copilot-Konto?",
            a: "Bezahlte Copilot-Pläne lassen sich anmelden; laut Doku sind Free und Student in ECA nicht nutzbar."
          },
          {
            q: "Gibt es einen Planmodus ohne Änderungen?",
            a: "Ja. Der Agent `plan` zeigt Änderungen vorab, bevor `code` sie anwendet."
          },
          {
            q: "Funktioniert ECA offline?",
            a: "Ja, mit Vorbereitung: Nutzen Sie einen lokalen Modellserver, richten Sie `ECA_MODELS_DEV_URL` auf einen Spiegel der Modelldaten und installieren Sie die Server-Binärdatei manuell, denn sonst liest ECA Modelldaten von models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "ECA passt gut, wenn Sie Editoren wechseln oder in Emacs oder Neovim arbeiten: Ein Setup trägt lokale oder Cloud-Modelle, Agenten und MCP-Server durch alle. Betrachten Sie die Vervollständigung als früh (Alpha) und lassen Sie die Freigabeabfragen an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — Installationsdokumentation, gelesen am 1. Januar 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — Dokumentation zu Modellanbietern, gelesen am 1. Januar 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — Funktionsdokumentation, gelesen am 1. Januar 2027.",
          "[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — Installationswege und Signatur, gelesen am 1. Januar 2027.",
          "[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — Release-Liste mit Version und Datum, gelesen am 1. Januar 2027.",
          "[README von eca-emacs](https://github.com/editor-code-assistant/eca-emacs) und [Code des Ollama-Anbieters](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Cline Review](/de/power-local-llm/cline-review) — Agenten-Erweiterung für VS Code und JetBrains mit lokalen Modellen.",
          "[OpenCode Review](/de/power-local-llm/opencode-review) — Coding-Agent fürs Terminal, auch als Desktop-App.",
          "[Goose Review](/de/power-local-llm/goose-review) — Allzweck-Agent als Desktop- und Kommandozeilenversion.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Avis ECA : un seul assistant pour Emacs, VS Code, Neovim",
    seoTitle: "Avis ECA : un seul assistant pour Emacs, VS Code, Neovim",
    intro: "[ECA](https://eca.dev/) (Editor Code Assistant) est un serveur de programmation en binôme avec l’IA, gratuit et open source, qui se branche sur plusieurs éditeurs et peut utiliser des modèles locaux via Ollama, LM Studio ou llama.cpp. La dernière version du serveur est la 0.184.2 et la branche principale a reçu un commit le 30 décembre 2026.",
    metaDescription: "ECA est un serveur IA gratuit pour coder dans Emacs, VS Code, Neovim, IntelliJ et une appli de bureau. Une seule configuration, avec Ollama en local.",
    twitterDescription: "ECA est un serveur IA gratuit pour coder : une configuration pour Emacs, VS Code, Neovim et IntelliJ, avec des modèles locaux ou cloud.",
    audience: "Développeurs qui veulent une seule configuration d’IA pour plusieurs éditeurs et faire tourner des modèles en local.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Avis sur ECA",
    targetKeywords: [
      "eca review",
      "Avis sur ECA",
      "ECA Ollama",
      "ECA IA locale"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**L’atout d’ECA : une seule configuration sert Emacs, VS Code, Neovim, IntelliJ et une application de bureau, et il liste les modèles téléchargés dans Ollama.** Chat, réécriture, complétion et agents viennent du même serveur, avec des modèles locaux ou un compte fournisseur.",
    quickAnswerTop: {
      fr: {
        question: "ECA fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui : il liste les modèles téléchargés dans Ollama, et sa documentation donne des exemples de configuration pour LM Studio et llama.cpp.",
        bullets: [
          "Pour le travail d’agent, choisissez un modèle qui gère les appels d’outils.",
          "Les fournisseurs cloud sont facultatifs et demandent votre compte ou votre clé."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que ECA ?",
        anchor: "what-is"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Premiers pas avec ECA",
        anchor: "getting-started"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA est un serveur que les extensions d’éditeur lancent en arrière-plan pour relier votre code à un modèle de langage."
          },
          {
            type: "plain-terms",
            text: "Vous installez une extension, choisissez un modèle une fois, puis discutez, réécrivez du code ou laissez un agent faire des changements que vous validez."
          }
        ],
        items: [
          "Version 0.184.2 ; dernière mise à jour du projet le 30 décembre 2026.",
          "Éditeurs : extensions pour Emacs, VS Code, Neovim et IntelliJ, plus une application de bureau et un client terminal.",
          "Modèles locaux : Ollama, LM Studio et llama.cpp sont documentés, à côté des services cloud.",
          "Licence et coût : Apache-2.0, gratuit ; les modèles hébergés sont facturés par le fournisseur."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé ECA. Cet avis s’appuie sur la documentation, les README, le code source et les pages de versions du projet, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Versions de bureau :** le [README de bureau](https://github.com/editor-code-assistant/eca-desktop#install) indique que les versions macOS sont signées mais temporairement non notarisées et que l’exécutable Windows n’est pas signé ; attendez un avertissement au premier lancement.",
          "**Limites connues :** la complétion en ligne est signalée alpha dans la documentation.",
          "**Prudence :** les outils d’agent peuvent modifier des fichiers et lancer des commandes ; gardez les validations actives.",
          "**Quand préférer un autre outil :** si vous n’utilisez que VS Code ou JetBrains, une seule extension peut suffire (voir les alternatives)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que ECA ?",
        content: [
          "**ECA est un serveur écrit en Clojure avec son propre protocole d’éditeur, inspiré du Language Server Protocol.** Les extensions le téléchargent et le lancent, et une seule configuration sert partout.",
          "Il propose modes agent et plan, sous-agents, réécriture, chat en ligne, complétion, skills, hooks, contexte `AGENTS.md` et serveurs MCP, en plus de ses outils de fichiers et de shell."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Installez une extension d’éditeur ou l’application de bureau ; le serveur vient avec.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Téléchargement",
            "Comment l’obtenir": "Extension d’éditeur (serveur téléchargé automatiquement), [page d’installation](https://eca.dev/install) pour script, Homebrew et mise, ou [binaires serveur natifs](https://github.com/editor-code-assistant/eca/releases/latest) pour macOS, Linux et Windows"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[eca.dev](https://eca.dev/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit, licence Apache-2.0"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "Le fournisseur de modèles choisi détermine la destination du code"
          }
        ],
        note: "Les versions postérieures à la 0.184.1 sont immuables et vérifiables avec `gh attestation verify <file> -R editor-code-assistant/eca`, selon la [page d’installation](https://eca.dev/install)."
      },
      setup: {
        id: "getting-started",
        title: "Premiers pas avec ECA",
        content: "**Installez un plugin, choisissez un modèle, puis discutez.**",
        numberedItems: [
          "Installez le plugin ECA de votre éditeur ou l’application de bureau. Dans Emacs : `M-x package-install eca` depuis MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "Lancez ECA (dans Emacs : `M-x eca`). Le plugin télécharge le serveur s’il n’est pas dans votre PATH.",
          "Pour un modèle local, téléchargez-le d’abord dans Ollama ; pour un fournisseur, exécutez `/login` ou ajoutez la clé à la configuration.",
          "Choisissez le modèle avec `/model`.",
          "Commencez avec l’agent `plan` pour prévisualiser les changements, puis passez à `code` pour les appliquer."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Prérequis",
        content: "**Un éditeur ou l’application de bureau, et un modèle.**",
        items: [
          "Éditeurs : Emacs, VS Code, Vim ou Neovim, IntelliJ, ou l’application de bureau et la ligne de commande.",
          "Serveur : binaires natifs pour macOS, Linux et Windows ; sous macOS ou Linux aussi `brew install editor-code-assistant/brew/eca`.",
          "Modèles : un serveur local (Ollama, LM Studio, llama.cpp) ou un compte ou une clé fournisseur.",
          "Pour le travail d’agent, le modèle doit gérer les appels d’outils."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Commandes et modes tirés de la [documentation des fonctions](https://eca.dev/features/).**",
        items: [
          "Lancez `/init` pour qu’ECA rédige un `AGENTS.md` décrivant votre projet.",
          "Sélectionnez du code et utilisez la réécriture pour ne modifier que cette partie.",
          "Demandez dans le chat pourquoi un test échoue et laissez l’agent lire les fichiers ; il demande avant les outils qui modifient quelque chose.",
          "Utilisez l’agent `plan` pour un gros refactoring et relisez l’aperçu avant d’appliquer."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points de la documentation faciles à manquer.**",
        items: [
          "Travailler sur un réseau isolé sans miroir : ECA lit les capacités des modèles sur models.dev, définissez donc `ECA_MODELS_DEV_URL`.",
          "Attendre de petits modèles locaux de longues chaînes d’outils ; essayez le vôtre sur votre dépôt d’abord.",
          "Se connecter avec GitHub Copilot Free ou Student : selon la documentation, ces offres sont inutilisables depuis ECA.",
          "Compter sur un abonnement Claude : la documentation prévient qu’Anthropic ne le prend pas officiellement en charge dans ECA.",
          "Partager sans relecture la sortie de `--log-level debug` : les journaux peuvent contenir prompts, code source et sorties d’outils."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Prompts, contenus de fichiers et résultats d’outils partent vers le fournisseur configuré ; avec un serveur local comme Ollama, l’inférence reste sur votre machine.** Par défaut, ECA demande une validation avant les outils d’écriture et MCP.",
          "L’export OpenTelemetry est désactivé tant que vous n’ajoutez pas de configuration `otlp`. En plus de votre fournisseur de modèles, ECA contacte models.dev pour les données de modèles et les serveurs MCP que vous ajoutez."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Cline](/fr/power-local-llm/cline-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Extension agent pour VS Code et JetBrains, compatible modèles locaux."
          },
          {
            Application: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Licence: "MIT",
            "Différence principale": "Agent de code en terminal, aussi en application de bureau."
          },
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Agent généraliste en version bureau et ligne de commande."
          }
        ],
        note: "Vérifiez la licence et les plateformes de chaque projet sur sa propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il configurer chaque éditeur ?",
            a: "Non. Le serveur lit des fichiers de configuration globaux ou locaux partagés."
          },
          {
            q: "Puis-je utiliser mon compte GitHub Copilot ?",
            a: "Les offres Copilot payantes fonctionnent ; la documentation exclut les offres Free et Student."
          },
          {
            q: "Existe-t-il un mode plan sans modification ?",
            a: "Oui. L’agent `plan` prévisualise les changements avant que `code` ne les applique."
          },
          {
            q: "ECA fonctionne-t-il hors ligne ?",
            a: "Oui, avec un peu de préparation : utilisez un serveur de modèles local, pointez `ECA_MODELS_DEV_URL` vers un miroir des données de modèles et installez le binaire du serveur à la main, sinon ECA lit ces données sur models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "ECA convient bien si vous changez d’éditeur ou travaillez dans Emacs ou Neovim : une configuration transporte modèles locaux ou cloud, agents et serveurs MCP partout. Considérez la complétion comme précoce (alpha) et laissez les validations activées."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — documentation d’installation, consulté le 1er janvier 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — documentation sur les fournisseurs de modèles, consulté le 1er janvier 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — documentation des fonctions, consulté le 1er janvier 2027.",
          "[README d’ECA Desktop](https://github.com/editor-code-assistant/eca-desktop#install) — options d’installation et signature, consulté le 1er janvier 2027.",
          "[Versions](https://github.com/editor-code-assistant/eca/releases/latest) — liste des versions avec numéro et date, consulté le 1er janvier 2027.",
          "[README d’eca-emacs](https://github.com/editor-code-assistant/eca-emacs) et [code du fournisseur Ollama](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Cline](/fr/power-local-llm/cline-review) — Extension agent pour VS Code et JetBrains, compatible modèles locaux.",
          "[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — Agent de code en terminal, aussi en application de bureau.",
          "[Avis sur Goose](/fr/power-local-llm/goose-review) — Agent généraliste en version bureau et ligne de commande.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Reseña de ECA: un mismo asistente para Emacs y VS Code",
    seoTitle: "Reseña de ECA: un mismo asistente para Emacs y VS Code",
    intro: "[ECA](https://eca.dev/) (Editor Code Assistant) es un servidor gratuito y de código abierto para programar en pareja con IA que se conecta a varios editores y puede usar modelos locales mediante Ollama, LM Studio o llama.cpp. La última versión del servidor es la 0.184.2 y la rama principal tuvo un commit el 30 de diciembre de 2026.",
    metaDescription: "ECA es un servidor de IA gratuito para programar en Emacs, VS Code, Neovim, IntelliJ y escritorio. Una sola configuración, con Ollama y modelos locales.",
    twitterDescription: "ECA es un servidor de IA gratuito para programar: una configuración para Emacs, VS Code, Neovim e IntelliJ, con modelos locales o en la nube.",
    audience: "Desarrolladores que quieren una sola configuración de IA para varios editores y ejecutar modelos en local.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Reseña de ECA",
    targetKeywords: [
      "eca review",
      "Reseña de ECA",
      "ECA Ollama",
      "ECA IA local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El punto fuerte de ECA: una sola configuración sirve para Emacs, VS Code, Neovim, IntelliJ y una app de escritorio, y muestra los modelos que descargaste en Ollama.** Chat, reescritura, autocompletado y agentes salen del mismo servidor, con modelos locales o una cuenta de proveedor.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona ECA con modelos locales?",
        answer: "Sí: muestra los modelos que descargaste en Ollama y su documentación tiene ejemplos de configuración para LM Studio y llama.cpp.",
        bullets: [
          "Para tareas de agente, elige un modelo que maneje llamadas a herramientas.",
          "Los proveedores en la nube son opcionales y requieren tu cuenta o clave."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es ECA?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con ECA",
        anchor: "getting-started"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA es un servidor que los complementos del editor arrancan en segundo plano para conectar tu código con un modelo de lenguaje."
          },
          {
            type: "plain-terms",
            text: "Instalas un complemento, eliges un modelo una vez y chateas, reescribes código o dejas que un agente haga cambios que apruebas."
          }
        ],
        items: [
          "Versión 0.184.2; última actualización del proyecto el 30 de diciembre de 2026.",
          "Editores: complementos para Emacs, VS Code, Neovim e IntelliJ, además de app de escritorio y cliente de terminal.",
          "Modelos locales: se documentan Ollama, LM Studio y llama.cpp junto a proveedores en la nube.",
          "Licencia y coste: Apache-2.0, gratis; los modelos alojados los cobra el proveedor."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado ECA. La reseña se basa en la documentación, los README, el código fuente y las páginas de versiones del proyecto, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Versiones de escritorio:** el [README de escritorio](https://github.com/editor-code-assistant/eca-desktop#install) dice que las de macOS están firmadas pero temporalmente sin notarizar y que el ejecutable de Windows no está firmado; espera un aviso al abrirlo por primera vez.",
          "**Límites conocidos:** la documentación marca como alfa el autocompletado en línea.",
          "**Ten cuidado con:** las herramientas del agente pueden editar archivos y ejecutar comandos; mantén las aprobaciones activadas.",
          "**Cuándo conviene otra herramienta:** si solo usas VS Code o JetBrains, una sola extensión puede bastar (ver alternativas)."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es ECA?",
        content: [
          "**ECA es un servidor escrito en Clojure con su propio protocolo de editor, inspirado en el Language Server Protocol.** Los complementos lo descargan y arrancan, y una sola configuración sirve en todos.",
          "Ofrece modos agente y plan, subagentes, reescritura, chat en línea, autocompletado, skills, hooks, contexto `AGENTS.md` y servidores MCP, además de herramientas propias de archivos y shell."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Instala un complemento de editor o la app de escritorio; el servidor viene incluido.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "Complemento de editor (el servidor se descarga solo), [página de instalación](https://eca.dev/install) para script, Homebrew y mise, o [binarios nativos del servidor](https://github.com/editor-code-assistant/eca/releases/latest) para macOS, Linux y Windows"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[eca.dev](https://eca.dev/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, licencia Apache-2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "El proveedor de modelos elegido decide adónde va el código"
          }
        ],
        note: "Las versiones posteriores a la 0.184.1 son inmutables y se pueden verificar con `gh attestation verify <file> -R editor-code-assistant/eca`, según la [página de instalación](https://eca.dev/install)."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con ECA",
        content: "**Instala un plugin, elige un modelo y chatea.**",
        numberedItems: [
          "Instala el plugin de ECA para tu editor o la app de escritorio. En Emacs: `M-x package-install eca` desde MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "Inicia ECA (en Emacs: `M-x eca`). El plugin descarga el servidor si no está en tu PATH.",
          "Para un modelo local, descárgalo antes en Ollama; para un proveedor, ejecuta `/login` o añade la clave a la configuración.",
          "Elige el modelo con `/model`.",
          "Empieza con el agente `plan` para previsualizar cambios y pasa a `code` para aplicarlos."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: "**Un editor o la app de escritorio, y un modelo.**",
        items: [
          "Editores: Emacs, VS Code, Vim o Neovim, IntelliJ, o la app de escritorio y la línea de comandos.",
          "Servidor: binarios nativos para macOS, Linux y Windows; en macOS o Linux también `brew install editor-code-assistant/brew/eca`.",
          "Modelos: un servidor local (Ollama, LM Studio, llama.cpp) o una cuenta o clave de proveedor.",
          "Para tareas de agente, el modelo debe manejar llamadas a herramientas."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Comandos y modos de la [documentación de funciones](https://eca.dev/features/).**",
        items: [
          "Ejecuta `/init` para que ECA escriba un `AGENTS.md` que describa tu proyecto.",
          "Selecciona código y usa la reescritura para cambiar solo esa parte.",
          "Pregunta en el chat por qué falla una prueba y deja que el agente lea los archivos; pregunta antes de las herramientas que modifican algo.",
          "Usa el agente `plan` para una refactorización grande y revisa la vista previa antes de aplicar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: "**Puntos de la documentación que es fácil pasar por alto.**",
        items: [
          "Trabajar en una red aislada sin réplica: ECA lee las capacidades de models.dev, así que define `ECA_MODELS_DEV_URL`.",
          "Esperar que modelos locales pequeños encadenen muchas herramientas; prueba el tuyo antes en tu repositorio.",
          "Iniciar sesión con GitHub Copilot Free o Student: según la documentación, esos planes no se pueden usar desde ECA.",
          "Depender de una suscripción a Claude: la documentación advierte que Anthropic no la admite oficialmente en ECA.",
          "Compartir sin revisar la salida de `--log-level debug`: los registros pueden contener prompts, código y salidas de herramientas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Prompts, contenido de archivos y resultados de herramientas van al proveedor configurado; con un servidor local como Ollama la inferencia se queda en tu equipo.** Por defecto ECA pide aprobación antes de herramientas que escriben y de MCP.",
          "La exportación OpenTelemetry está desactivada salvo que añadas una configuración `otlp`. Además de tu proveedor de modelos, ECA contacta con models.dev para los datos de modelos y con los servidores MCP que añadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Cline](/es/power-local-llm/cline-review)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Extensión de agente para VS Code y JetBrains con modelos locales."
          },
          {
            App: "[OpenCode](/es/power-local-llm/opencode-review)",
            Licencia: "MIT",
            "Diferencia clave": "Agente de código centrado en terminal, también como app de escritorio."
          },
          {
            App: "[Goose](/es/power-local-llm/goose-review)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Agente generalista con versiones de escritorio y línea de comandos."
          }
        ],
        note: "Comprueba la licencia y las plataformas de cada proyecto en su propia página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Hay que configurar cada editor?",
            a: "No. El servidor lee archivos de configuración globales o locales compartidos."
          },
          {
            q: "¿Puedo usar mi cuenta de GitHub Copilot?",
            a: "Los planes Copilot de pago funcionan; la documentación dice que Free y Student no sirven en ECA."
          },
          {
            q: "¿Hay un modo de plan sin cambios?",
            a: "Sí. El agente `plan` muestra los cambios antes de que `code` los aplique."
          },
          {
            q: "¿Funciona ECA sin conexión?",
            a: "Sí, si lo preparas: usa un servidor de modelos local, apunta `ECA_MODELS_DEV_URL` a una réplica de los datos de modelos e instala el binario del servidor a mano, porque si no ECA lee esos datos de models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "ECA es una buena opción si cambias de editor o trabajas en Emacs o Neovim: una configuración lleva modelos locales o en la nube, agentes y servidores MCP a todos ellos. Considera el autocompletado como temprano (alfa) y mantén las aprobaciones activadas."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — documentación de instalación, leído el 1 de enero de 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — documentación sobre proveedores de modelos, leído el 1 de enero de 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — documentación de funciones, leído el 1 de enero de 2027.",
          "[README de ECA Desktop](https://github.com/editor-code-assistant/eca-desktop#install) — opciones de instalación y firma, leído el 1 de enero de 2027.",
          "[Versiones](https://github.com/editor-code-assistant/eca/releases/latest) — lista de versiones con número y fecha, leído el 1 de enero de 2027.",
          "[README de eca-emacs](https://github.com/editor-code-assistant/eca-emacs) y [código del proveedor Ollama](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), leídos el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Cline](/es/power-local-llm/cline-review) — Extensión de agente para VS Code y JetBrains con modelos locales.",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — Agente de código centrado en terminal, también como app de escritorio.",
          "[Reseña de Goose](/es/power-local-llm/goose-review) — Agente generalista con versiones de escritorio y línea de comandos.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Análise do ECA: um só assistente para Emacs e VS Code",
    seoTitle: "Análise do ECA: um só assistente para Emacs e VS Code",
    intro: "O [ECA](https://eca.dev/) (Editor Code Assistant) é um servidor gratuito e de código aberto para programação em par com IA, que se conecta a vários editores e pode usar modelos locais por meio do Ollama, LM Studio ou llama.cpp. A versão mais recente do servidor é a 0.184.2, e o branch principal recebeu um commit em 30 de dezembro de 2026.",
    metaDescription: "O ECA é um servidor de IA gratuito para programar no Emacs, VS Code, Neovim, IntelliJ e app desktop. Uma só configuração, com Ollama e modelos locais.",
    twitterDescription: "O ECA é um servidor de IA gratuito para programar: uma configuração para Emacs, VS Code, Neovim e IntelliJ, com modelos locais ou na nuvem.",
    audience: "Desenvolvedores que querem uma só configuração de IA em vários editores e rodar modelos localmente.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análise do ECA",
    targetKeywords: [
      "eca review",
      "Análise do ECA",
      "ECA Ollama",
      "ECA IA local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O ponto forte do ECA: uma única configuração atende Emacs, VS Code, Neovim, IntelliJ e um app desktop, e ele lista os modelos que você baixou no Ollama.** Chat, reescrita, autocompletar e agentes vêm do mesmo servidor, com modelos locais ou conta em um provedor.",
    quickAnswerTop: {
      pt: {
        question: "O ECA funciona com modelos locais?",
        answer: "Sim: ele lista os modelos que você baixou no Ollama, e a documentação traz exemplos de configuração para LM Studio e llama.cpp.",
        bullets: [
          "Para trabalho de agente, escolha um modelo que lide com chamadas de ferramentas.",
          "Provedores na nuvem são opcionais e exigem sua conta ou chave."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o ECA?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o ECA",
        anchor: "getting-started"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O ECA é um servidor que plugins de editor iniciam em segundo plano para ligar seu código a um modelo de linguagem."
          },
          {
            type: "plain-terms",
            text: "Você instala um plugin, escolhe um modelo uma vez e conversa, reescreve código ou deixa um agente fazer mudanças que você aprova."
          }
        ],
        items: [
          "Versão 0.184.2; última atualização do projeto em 30 de dezembro de 2026.",
          "Editores: plugins para Emacs, VS Code, Neovim e IntelliJ, além de app de desktop e cliente de terminal.",
          "Modelos locais: Ollama, LM Studio e llama.cpp são documentados junto aos provedores na nuvem.",
          "Licença e custo: Apache-2.0, gratuito; modelos hospedados são cobrados pelo provedor."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o ECA. A análise se baseia na documentação, nos READMEs, no código-fonte e nas páginas de versões do projeto, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Versões desktop:** o [README do desktop](https://github.com/editor-code-assistant/eca-desktop#install) diz que as versões para macOS são assinadas, mas temporariamente sem notarização, e que o executável do Windows não é assinado; espere um aviso na primeira abertura.",
          "**Limites conhecidos:** o autocompletar em linha é marcado como alfa na documentação.",
          "**Cuidado com:** as ferramentas do agente editam arquivos e executam comandos; mantenha as aprovações ligadas.",
          "**Quando outra ferramenta serve melhor:** se você usa só VS Code ou JetBrains, uma única extensão pode bastar (veja as alternativas)."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o ECA?",
        content: [
          "**O ECA é um servidor escrito em Clojure com protocolo próprio de editor, inspirado no Language Server Protocol.** Os plugins o baixam e iniciam, e uma só configuração vale para todos.",
          "Ele oferece modos agente e plano, subagentes, reescrita, chat em linha, autocompletar, skills, hooks, contexto `AGENTS.md` e servidores MCP, além de ferramentas próprias de arquivos e shell."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instale um plugin de editor ou o app de desktop; o servidor vem junto.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Download",
            "Como obter": "Plugin de editor (o servidor é baixado automaticamente), [página de instalação](https://eca.dev/install) para script, Homebrew e mise, ou [binários nativos do servidor](https://github.com/editor-code-assistant/eca/releases/latest) para macOS, Linux e Windows"
          },
          {
            "Opção": "Site",
            "Como obter": "[eca.dev](https://eca.dev/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, licença Apache-2.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "O provedor de modelos escolhido define para onde o código vai"
          }
        ],
        note: "Versões posteriores à 0.184.1 são imutáveis e podem ser verificadas com `gh attestation verify <file> -R editor-code-assistant/eca`, segundo a [página de instalação](https://eca.dev/install)."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o ECA",
        content: "**Instale um plugin, escolha um modelo e converse.**",
        numberedItems: [
          "Instale o plugin do ECA no seu editor ou o app desktop. No Emacs: `M-x package-install eca` pelo MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "Inicie o ECA (no Emacs: `M-x eca`). O plugin baixa o servidor se ele não estiver no PATH.",
          "Para um modelo local, baixe-o antes no Ollama; para um provedor, execute `/login` ou adicione a chave à configuração.",
          "Escolha o modelo com `/model`.",
          "Comece com o agente `plan` para ver as mudanças antes e passe para `code` para aplicá-las."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: "**Um editor ou o app desktop, e um modelo.**",
        items: [
          "Editores: Emacs, VS Code, Vim ou Neovim, IntelliJ, ou o app desktop e a linha de comando.",
          "Servidor: binários nativos para macOS, Linux e Windows; no macOS ou Linux também `brew install editor-code-assistant/brew/eca`.",
          "Modelos: um servidor local (Ollama, LM Studio, llama.cpp) ou conta ou chave de provedor.",
          "Para trabalho de agente, o modelo precisa lidar com chamadas de ferramentas."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Comandos e modos da [documentação de recursos](https://eca.dev/features/).**",
        items: [
          "Execute `/init` para o ECA escrever um `AGENTS.md` que descreve o projeto.",
          "Selecione código e use a reescrita para mudar só aquele trecho.",
          "Pergunte no chat por que um teste falha e deixe o agente ler os arquivos; ele pergunta antes de ferramentas que alteram algo.",
          "Use o agente `plan` em uma refatoração grande e revise a prévia antes de aplicar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos da documentação fáceis de passar despercebidos.**",
        items: [
          "Trabalhar em rede isolada sem espelho: o ECA lê as capacidades no models.dev, então defina `ECA_MODELS_DEV_URL`.",
          "Esperar que modelos locais pequenos façam longas cadeias de ferramentas; teste o seu no próprio repositório antes.",
          "Entrar com GitHub Copilot Free ou Student: segundo a documentação, esses planos não funcionam no ECA.",
          "Depender de uma assinatura do Claude: a documentação avisa que a Anthropic não a suporta oficialmente no ECA.",
          "Compartilhar sem revisar a saída de `--log-level debug`: os logs podem conter prompts, código-fonte e saídas de ferramentas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Prompts, conteúdo de arquivos e resultados de ferramentas vão ao provedor configurado; com um servidor local como o Ollama a inferência fica na sua máquina.** Por padrão, o ECA pede aprovação antes de ferramentas de escrita e MCP.",
          "A exportação OpenTelemetry fica desligada a menos que você adicione uma configuração `otlp`. Além do seu provedor de modelos, o ECA contata o models.dev para dados de modelos e os servidores MCP que você adicionar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Cline](/pt/power-local-llm/cline-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Extensão de agente para VS Code e JetBrains com modelos locais."
          },
          {
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Licença": "MIT",
            "Principal diferença": "Agente de código voltado ao terminal, também como app de desktop."
          },
          {
            App: "[Goose](/pt/power-local-llm/goose-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente de uso geral com versões desktop e linha de comando."
          }
        ],
        note: "Confira a licença e as plataformas de cada projeto na própria página."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso configurar cada editor?",
            a: "Não. O servidor lê arquivos de configuração globais ou locais compartilhados."
          },
          {
            q: "Posso usar minha conta GitHub Copilot?",
            a: "Planos pagos do Copilot funcionam; a documentação diz que Free e Student não podem ser usados no ECA."
          },
          {
            q: "Existe modo plano sem edições?",
            a: "Sim. O agente `plan` mostra as mudanças antes de o `code` aplicá-las."
          },
          {
            q: "O ECA funciona offline?",
            a: "Sim, com preparação: use um servidor de modelos local, aponte `ECA_MODELS_DEV_URL` para um espelho dos dados de modelos e instale o binário do servidor manualmente, pois do contrário o ECA lê esses dados no models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O ECA é uma boa escolha para quem alterna editores ou vive no Emacs ou Neovim: uma configuração leva modelos locais ou na nuvem, agentes e servidores MCP a todos. Trate o autocompletar como inicial (alfa) e mantenha as aprovações ligadas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — documentação de instalação, lido em 1º de janeiro de 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — documentação sobre provedores de modelos, lido em 1º de janeiro de 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — documentação de recursos, lido em 1º de janeiro de 2027.",
          "[README do ECA Desktop](https://github.com/editor-code-assistant/eca-desktop#install) — opções de instalação e assinatura, lido em 1º de janeiro de 2027.",
          "[Versões](https://github.com/editor-code-assistant/eca/releases/latest) — lista de versões com número e data, lido em 1º de janeiro de 2027.",
          "[README do eca-emacs](https://github.com/editor-code-assistant/eca-emacs) e [código do provedor Ollama](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Cline](/pt/power-local-llm/cline-review) — Extensão de agente para VS Code e JetBrains com modelos locais.",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — Agente de código voltado ao terminal, também como app de desktop.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — Agente de uso geral com versões desktop e linha de comando.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "ECAレビュー：複数エディタを一つの設定で",
    seoTitle: "ECAレビュー：複数エディタを一つの設定で",
    intro: "[ECA](https://eca.dev/)（Editor Code Assistant）は、複数のエディタに接続できる無料のオープンソースAIペアプログラミングサーバーで、Ollama、LM Studio、llama.cpp経由のローカルモデルを使えます。サーバーの最新リリースは0.184.2で、メインブランチには2026年12月30日にコミットがありました。",
    metaDescription: "ECAは無料のAIコーディングサーバーです。Emacs、VS Code、Neovim、IntelliJ、デスクトップアプリで一つの設定を共有し、Ollamaなどのローカルモデルを使えます。",
    twitterDescription: "ECAは無料のAIコーディングサーバーです。一つの設定をEmacs、VS Code、Neovim、IntelliJで共有し、ローカルにもクラウドにも対応します。",
    audience: "複数のエディタで同じAIコーディング環境を使い、モデルをローカルで動かしたい開発者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ECAレビュー",
    targetKeywords: [
      "eca review",
      "ECAレビュー",
      "ECA Ollama",
      "ECA ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ECAの強み：一つの設定がEmacs、VS Code、Neovim、IntelliJ、デスクトップアプリで使え、Ollamaに取得済みのモデルが一覧に出ます。** チャット、書き換え、補完、エージェントは同じサーバーが提供し、ローカルモデルでも提供元アカウントでも動きます。",
    quickAnswerTop: {
      ja: {
        question: "ECAはローカルモデルで使えますか？",
        answer: "はい。Ollamaに取得済みのモデルが一覧に出ます。LM Studioとllama.cppは設定例が公式ドキュメントにあります。",
        bullets: [
          "エージェント作業には、ツール呼び出しに対応したモデルを選びます。",
          "クラウドの提供元は任意で、自分のアカウントかキーが必要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "ECAとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ECAを使い始める",
        anchor: "getting-started"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECAは、エディタのプラグインが裏で起動し、コードと言語モデルをつなぐサーバーです。"
          },
          {
            type: "plain-terms",
            text: "エディタにプラグインを入れてモデルを一度選び、チャット、コードの書き換え、承認付きのエージェント編集ができます。"
          }
        ],
        items: [
          "バージョン0.184.2。プロジェクトの最終更新は2026年12月30日です。",
          "エディタ：Emacs、VS Code、Neovim、IntelliJのプラグインと、デスクトップ版、ターミナル版があります。",
          "ローカルモデル：クラウドに加え、Ollama、LM Studio、llama.cppの手順があります。",
          "ライセンスと料金：Apache-2.0で無料。ホスト型モデルは提供元が課金します。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはECAを実機で試していません。本レビューは2027年1月1日に確認したドキュメント、README、ソースコード、リリースページに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**デスクトップ版：**[デスクトップ版README](https://github.com/editor-code-assistant/eca-desktop#install)によると、macOS版は署名済みですが一時的に公証されておらず、Windowsの実行ファイルはコード署名がありません。初回起動時に警告が出ます。",
          "**既知の制限：** インラインのコード補完はドキュメントでアルファ版とされています。",
          "**注意点：** エージェントのツールはファイル編集やコマンド実行が可能です。承認は有効のままにしてください。",
          "**他が向く場合：** VS CodeかJetBrainsだけなら、単独の拡張機能のほうが簡単かもしれません（下の代替参照）。"
        ]
      },
      overview: {
        id: "what-is",
        title: "ECAとは",
        content: [
          "**ECAはClojure製のサーバーで、Language Server Protocolを参考にした独自のエディタ向けプロトコルを使います。** プラグインがサーバーを取得して起動し、設定は全エディタで共通です。",
          "エージェントとプランの各モード、サブエージェント、書き換え、インラインチャット、補完、スキル、フック、`AGENTS.md`の文脈、MCPサーバー、内蔵のファイル・シェルツールを備えます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**エディタのプラグインかデスクトップ版を導入すればサーバーも付いてきます。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "ダウンロード",
            "入手先": "エディタのプラグイン（サーバーは自動取得）、スクリプト・Homebrew・miseの[インストールページ](https://eca.dev/install)、またはmacOS・Linux・Windows向け[ネイティブバイナリ](https://github.com/editor-code-assistant/eca/releases/latest)"
          },
          {
            "項目": "公式サイト",
            "入手先": "[eca.dev](https://eca.dev/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "項目": "料金",
            "入手先": "無料、Apache-2.0ライセンス"
          },
          {
            "項目": "プライバシー",
            "入手先": "選んだモデル提供元によってコードの送信先が決まります"
          }
        ],
        note: "[インストールページ](https://eca.dev/install)によると、0.184.1より後のリリースは変更不可で、`gh attestation verify <file> -R editor-code-assistant/eca`で検証できます。"
      },
      setup: {
        id: "getting-started",
        title: "ECAを使い始める",
        content: "**プラグインを入れ、モデルを選んで、チャットします。**",
        numberedItems: [
          "エディタ用のECAプラグインかデスクトップアプリを入れます。EmacsではMELPAから`M-x package-install eca`を実行します（[eca-emacs](https://github.com/editor-code-assistant/eca-emacs)）。",
          "ECAを起動します（Emacsでは`M-x eca`）。サーバーがPATHにない場合はプラグインがダウンロードします。",
          "ローカルモデルは先にOllamaで取得します。提供元を使う場合は`/login`を実行するか、設定にキーを追加します。",
          "`/model`でモデルを選びます。",
          "まず`plan`エージェントで変更を事前確認し、適用するときに`code`へ切り替えます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: "**エディタかデスクトップアプリと、モデルが必要です。**",
        items: [
          "エディタ：Emacs、VS Code、VimまたはNeovim、IntelliJ。デスクトップアプリとコマンドラインもあります。",
          "サーバー：macOS、Linux、Windows向けのネイティブバイナリがあり、macOSとLinuxでは`brew install editor-code-assistant/brew/eca`も使えます。",
          "モデル：ローカルサーバー（Ollama、LM Studio、llama.cpp）か、提供元のアカウントまたはキー。",
          "エージェント作業には、ツール呼び出しに対応したモデルが必要です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: "**[機能ドキュメント](https://eca.dev/features/)にあるコマンドとモードです。**",
        items: [
          "`/init`を実行すると、プロジェクトを説明する`AGENTS.md`をECAが作成します。",
          "コードを選択して書き換え機能を使うと、その部分だけを変更できます。",
          "テストが失敗する理由をチャットで尋ね、エージェントにファイルを読ませます。変更を伴うツールは実行前に確認されます。",
          "大きなリファクタリングは`plan`エージェントを使い、プレビューを確認してから適用します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        content: "**ドキュメントで見落としやすい点です。**",
        items: [
          "閉域網でミラーを用意しないこと。ECAはモデルの対応機能をmodels.devから読むため、`ECA_MODELS_DEV_URL`を設定します。",
          "小さなローカルモデルに長いツール連鎖を期待すること。まず自分のリポジトリで試します。",
          "GitHub CopilotのFreeやStudentでログインすること。ドキュメントによると、これらのプランはECAでは使えません。",
          "Claudeのサブスクリプションに頼ること。Anthropicは公式に対応していないとドキュメントが注意しています。",
          "`--log-level debug`の出力を確認せず共有すること。ログにはプロンプト、ソースコード、ツール出力が含まれることがあります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロンプト、ファイル内容、ツール結果は設定した提供元に送られます。Ollamaのようなローカルサーバーなら推論は自分のマシン内です。** 既定では書き込み系とMCPのツールは承認を求めます。",
          "OpenTelemetryのエクスポートは`otlp`設定を追加しない限り無効です。ECAはモデル提供元のほか、モデル情報を得るためにmodels.devへ接続し、追加したMCPサーバーにも接続します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Cline](/ja/power-local-llm/cline-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "ローカルモデル対応のVS Code・JetBrains向けエージェント拡張。"
          },
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "ライセンス": "MIT",
            "主な違い": "ターミナル中心のコーディングエージェント。デスクトップ版もあります。"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "デスクトップ版とCLI版がある汎用エージェント。"
          }
        ],
        note: "各プロジェクトのライセンスと対応環境は、それぞれの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "エディタごとに設定が必要ですか？",
            a: "いいえ。サーバーは共通のグローバルまたはローカル設定ファイルを読みます。"
          },
          {
            q: "GitHub Copilotのアカウントは使えますか？",
            a: "有料プランはログインできます。FreeとStudentはECAから使えないとされています。"
          },
          {
            q: "変更せずに計画だけできますか？",
            a: "はい。`plan`エージェントで変更を確認してから`code`エージェントに適用させます。"
          },
          {
            q: "ECAはオフラインで使えますか？",
            a: "はい、準備すれば使えます。ローカルのモデルサーバーを用意し、`ECA_MODELS_DEV_URL`をモデル情報のミラーに向け、サーバーのバイナリを手動で配置します。設定しないとECAはmodels.devからモデル情報を読みます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "ECAは、エディタを使い分ける人やEmacs・Neovimを中心に使う開発者に向いています。一つの設定で、ローカルやクラウドのモデル、エージェント、MCPサーバーをどのエディタでも使えます。補完は初期段階（アルファ）と考え、承認の確認は有効にしておきます。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — インストール手順のドキュメント、2027年1月1日確認。",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — モデル提供元のドキュメント、2027年1月1日確認。",
          "[eca.dev: Features](https://eca.dev/features/) — 機能ドキュメント、2027年1月1日確認。",
          "[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 導入方法と署名、2027年1月1日確認。",
          "[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — バージョンと日付のある一覧、2027年1月1日確認。",
          "[eca-emacsのREADME](https://github.com/editor-code-assistant/eca-emacs)と[Ollama提供元のコード](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj)、2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Clineレビュー](/ja/power-local-llm/cline-review) — ローカルモデル対応のVS Code・JetBrains向けエージェント拡張。",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナル中心のコーディングエージェント。デスクトップ版もあります。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — デスクトップ版とCLI版がある汎用エージェント。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "ECA评测解读：一套配置通用多款编辑器",
    seoTitle: "ECA评测解读：一套配置通用多款编辑器",
    intro: "[ECA](https://eca.dev/)（Editor Code Assistant）是免费开源的 AI 结对编程服务器，可接入多款编辑器，并通过 Ollama、LM Studio 或 llama.cpp 使用本地模型。服务器最新版本为 0.184.2，主分支在2026年12月30日有提交。",
    metaDescription: "ECA 是免费的 AI 编程服务器，Emacs、VS Code、Neovim、IntelliJ 和桌面应用共用一套配置，可使用 Ollama 等本地模型，也可接入云端服务。",
    twitterDescription: "ECA 是免费的 AI 编程服务器：Emacs、VS Code、Neovim、IntelliJ 共用一套配置，支持本地或云端模型。",
    audience: "想在多个编辑器中共用一套 AI 编程配置、并在本地运行模型的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ECA 评测",
    targetKeywords: [
      "eca review",
      "ECA 评测",
      "ECA Ollama",
      "ECA 本地 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ECA 的优势：一套配置即可用于 Emacs、VS Code、Neovim、IntelliJ 和桌面应用，并能列出你在 Ollama 中下载的模型。** 对话、改写、补全和智能体都来自同一个服务器，可用本地模型或服务商账号。",
    quickAnswerTop: {
      zh: {
        question: "ECA 能用本地模型吗？",
        answer: "能。它会列出你在 Ollama 中下载的模型，官方文档还给出了 LM Studio 和 llama.cpp 的配置示例。",
        bullets: [
          "做智能体任务时，请选择支持工具调用的模型。",
          "云端服务商为可选项，需要你自己的账号或密钥。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "ECA 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "ECA 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA 是由编辑器插件在后台启动、把代码与语言模型连接起来的服务器。"
          },
          {
            type: "plain-terms",
            text: "在编辑器装插件、选一次模型，即可对话、改写代码，或让智能体做经你批准的修改。"
          }
        ],
        items: [
          "版本 0.184.2；项目最近更新于2026年12月30日。",
          "编辑器：Emacs、VS Code、Neovim、IntelliJ 插件，另有桌面应用和终端客户端。",
          "本地模型：文档在云端服务之外还涵盖 Ollama、LM Studio 和 llama.cpp。",
          "许可与费用：Apache-2.0，免费；托管模型由提供方收费。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 ECA。本文依据项目文档、README、源代码和发布页面，均于2027年1月1日查阅。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**桌面版：**[桌面版 README](https://github.com/editor-code-assistant/eca-desktop#install) 称 macOS 版本已签名但暂时未公证，Windows 可执行文件没有代码签名，首次启动时会出现警告。",
          "**已知限制：** 行内代码补全在文档中标注为 alpha。",
          "**需要留意：** 智能体工具可以改文件、执行命令，请保持审批提示开启。",
          "**何时换别的工具：** 如果只用 VS Code 或 JetBrains，单个编辑器扩展可能更简单（见下面的替代方案）。"
        ]
      },
      overview: {
        id: "what-is",
        title: "ECA 是什么？",
        content: [
          "**ECA 是用 Clojure 编写的服务器，使用借鉴 Language Server Protocol 的自有编辑器协议。** 插件会下载并启动它，一份配置适用于所有编辑器。",
          "它提供智能体与规划模式、子智能体、改写、行内对话、补全、skills、hooks、`AGENTS.md` 上下文和 MCP 服务器，以及内置的文件与 shell 工具。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装编辑器插件或桌面应用，服务器随之而来。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "下载",
            "获取方法": "编辑器插件（服务器自动下载）、含脚本、Homebrew、mise 方式的[安装页面](https://eca.dev/install)，或 macOS、Linux、Windows 的[原生服务器二进制](https://github.com/editor-code-assistant/eca/releases/latest)"
          },
          {
            "项目": "官网",
            "获取方法": "[eca.dev](https://eca.dev/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "项目": "价格",
            "获取方法": "免费，Apache-2.0 许可证"
          },
          {
            "项目": "隐私",
            "获取方法": "代码发往何处由你选择的模型服务商决定"
          }
        ],
        note: "据[安装页面](https://eca.dev/install)，0.184.1 之后的版本不可变更，可用 `gh attestation verify <file> -R editor-code-assistant/eca` 校验。"
      },
      setup: {
        id: "getting-started",
        title: "ECA 上手步骤",
        content: "**安装插件，选择模型，开始对话。**",
        numberedItems: [
          "安装编辑器对应的 ECA 插件或桌面应用。Emacs 中通过 MELPA 执行 `M-x package-install eca`（[eca-emacs](https://github.com/editor-code-assistant/eca-emacs)）。",
          "启动 ECA（Emacs 中为 `M-x eca`）。若 PATH 中没有服务器，插件会自动下载。",
          "使用本地模型时先在 Ollama 中下载；使用服务商时执行 `/login` 或把密钥写入配置。",
          "用 `/model` 选择模型。",
          "先用 `plan` 智能体预览改动，再切换到 `code` 应用。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        content: "**需要一款编辑器或桌面应用，以及一个模型。**",
        items: [
          "编辑器：Emacs、VS Code、Vim 或 Neovim、IntelliJ，也可用桌面应用和命令行。",
          "服务器：提供 macOS、Linux 和 Windows 原生二进制文件；macOS 和 Linux 还可用 `brew install editor-code-assistant/brew/eca`。",
          "模型：本地服务（Ollama、LM Studio、llama.cpp），或服务商账号或密钥。",
          "做智能体任务时，模型需支持工具调用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**来自[功能文档](https://eca.dev/features/)的命令和模式。**",
        items: [
          "执行 `/init`，让 ECA 写出描述项目的 `AGENTS.md`。",
          "选中代码后使用改写功能，只修改这一部分。",
          "在对话中询问测试为何失败，让智能体读取文件；涉及改动的工具会先征求同意。",
          "大型重构先用 `plan` 智能体，检查预览后再应用。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**文档中容易忽略的几点。**",
        items: [
          "隔离网络中不配置镜像：ECA 从 models.dev 读取模型能力，因此要设置 `ECA_MODELS_DEV_URL`。",
          "指望小型本地模型完成很长的工具链；先在自己的仓库上试一下。",
          "用 GitHub Copilot Free 或 Student 登录：据文档，这些套餐无法在 ECA 中使用。",
          "依赖 Claude 订阅：文档提醒，Anthropic 并未正式支持在 ECA 中使用。",
          "未经检查就分享 `--log-level debug` 的输出：日志可能包含提示词、源代码和工具输出。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**提示词、文件内容和工具结果会发给你配置的提供方；使用 Ollama 等本地服务时推理留在本机。** 默认情况下，写入类工具和 MCP 工具执行前需要批准。",
          "除非添加 `otlp` 配置，OpenTelemetry 导出处于关闭状态。除模型服务商外，ECA 还会连接 models.dev 获取模型数据，并连接你添加的 MCP 服务器。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Cline](/zh/power-local-llm/cline-review)",
            "许可证": "Apache-2.0",
            "主要区别": "支持本地模型的 VS Code 与 JetBrains 智能体扩展。"
          },
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "许可证": "MIT",
            "主要区别": "以终端为主的编程智能体，也有桌面应用。"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "许可证": "Apache-2.0",
            "主要区别": "提供桌面版和命令行版的通用智能体。"
          }
        ],
        note: "各项目的许可证和支持平台，请以其官方页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "每个编辑器都要单独配置吗？",
            a: "不用。服务器读取共享的全局或项目配置文件。"
          },
          {
            q: "能用 GitHub Copilot 账号吗？",
            a: "付费 Copilot 方案可以登录；文档称 Free 和 Student 方案无法在 ECA 中使用。"
          },
          {
            q: "有只做规划不改文件的模式吗？",
            a: "有。`plan` 智能体先预览改动，再交给 `code` 智能体应用。"
          },
          {
            q: "ECA 能离线使用吗？",
            a: "能，但需要事先准备：使用本地模型服务，把 `ECA_MODELS_DEV_URL` 指向模型数据镜像，并手动部署服务器二进制文件，否则 ECA 会从 models.dev 读取模型数据。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "ECA 适合经常切换编辑器或以 Emacs、Neovim 为主的开发者：一套配置即可把本地或云端模型、智能体和 MCP 服务器带到各个编辑器。补全功能仍处早期（alpha），请保持审批提示开启。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — 安装文档，2027年1月1日查阅。",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — 模型服务商文档，2027年1月1日查阅。",
          "[eca.dev: Features](https://eca.dev/features/) — 功能文档，2027年1月1日查阅。",
          "[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 安装方式与签名，2027年1月1日查阅。",
          "[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — 含版本号和日期的发布列表，2027年1月1日查阅。",
          "[eca-emacs README](https://github.com/editor-code-assistant/eca-emacs) 和 [Ollama 服务商代码](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj)，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Cline 评测](/zh/power-local-llm/cline-review) — 支持本地模型的 VS Code 与 JetBrains 智能体扩展。",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 以终端为主的编程智能体，也有桌面应用。",
          "[Goose 评测](/zh/power-local-llm/goose-review) — 提供桌面版和命令行版的通用智能体。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具目录."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "مراجعة ECA: إعداد واحد للبرمجة في عدة محررات",
    seoTitle: "مراجعة ECA: إعداد واحد للبرمجة في عدة محررات",
    intro: "[ECA](https://eca.dev/) (Editor Code Assistant) خادم مجاني ومفتوح المصدر للبرمجة الثنائية بالذكاء الاصطناعي، يتصل بعدة محررات ويستطيع استخدام النماذج المحلية عبر Ollama أو LM Studio أو llama.cpp. أحدث إصدار للخادم هو 0.184.2، وقد شهد الفرع الرئيسي commit في 30 ديسمبر 2026.",
    metaDescription: "خادم ECA المجاني للبرمجة بالذكاء الاصطناعي يعمل مع Emacs وVS Code وNeovim وIntelliJ وتطبيق مكتبي، بإعداد واحد ونماذج محلية عبر Ollama وغيره.",
    twitterDescription: "ECA خادم برمجة مجاني: إعداد واحد لـ Emacs وVS Code وNeovim وIntelliJ مع نماذج محلية أو سحابية.",
    audience: "المطورون الذين يريدون إعدادًا واحدًا للذكاء الاصطناعي عبر المحرّرات وتشغيل النماذج محليًا.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة ECA",
    targetKeywords: [
      "eca review",
      "مراجعة ECA",
      "ECA Ollama",
      "ECA الذكاء الاصطناعي المحلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**قوة ECA: إعداد واحد يخدم Emacs وVS Code وNeovim وIntelliJ وتطبيقًا مكتبيًا، ويعرض النماذج التي نزّلتها في Ollama.** الدردشة وإعادة الكتابة والإكمال والوكلاء تأتي من الخادم نفسه، مع نماذج محلية أو حساب لدى مزوّد.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل ECA مع النماذج المحلية؟",
        answer: "نعم: يعرض النماذج التي نزّلتها في Ollama، وتتضمن وثائقه أمثلة إعداد لـ LM Studio وllama.cpp.",
        bullets: [
          "لمهام الوكيل اختر نموذجًا يجيد استدعاء الأدوات.",
          "المزوّدون السحابيون اختياريون ويحتاجون إلى حسابك أو مفتاحك."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو ECA؟",
        anchor: "what-is"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "البدء مع ECA",
        anchor: "getting-started"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءة ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA خادم تشغّله إضافات المحرّر في الخلفية ليربط شيفرتك بنموذج لغوي."
          },
          {
            type: "plain-terms",
            text: "تثبّت إضافة في محرّرك وتختار نموذجًا مرة، ثم تحادث أو تعيد كتابة الشيفرة أو تترك وكيلًا يجري تغييرات توافق عليها."
          }
        ],
        items: [
          "الإصدار 0.184.2؛ آخر تحديث للمشروع في 30 ديسمبر 2026.",
          "المحرّرات: إضافات لـ Emacs وVS Code وNeovim وIntelliJ، مع تطبيق سطح مكتب وعميل طرفية.",
          "النماذج المحلية: Ollama وLM Studio وllama.cpp موثقة إلى جانب المزوّدين السحابيين.",
          "الرخصة والتكلفة: Apache-2.0 ومجاني؛ والنماذج المستضافة يحاسب عليها مزوّدها."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum أداة ECA بنفسها. تستند المراجعة إلى وثائق المشروع وملفات README والشيفرة المصدرية وصفحات الإصدارات، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**إصدارات سطح المكتب:** يذكر [ملف README لسطح المكتب](https://github.com/editor-code-assistant/eca-desktop#install) أن إصدارات macOS موقّعة لكنها غير موثّقة من Apple مؤقتًا، وأن ملف Windows التنفيذي غير موقّع؛ توقّع تحذيرًا عند أول تشغيل.",
          "**قيود معروفة:** الإكمال المضمّن موسوم في التوثيق بأنه إصدار ألفا.",
          "**انتبه إلى:** أدوات الوكيل تعدّل الملفات وتنفّذ الأوامر، فأبقِ طلبات الموافقة مفعّلة.",
          "**متى تناسبك أداة أخرى:** إن كنت تستخدم VS Code أو JetBrains وحده فقد تكفي إضافة واحدة (انظر البدائل)."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو ECA؟",
        content: [
          "**ECA خادم مكتوب بلغة Clojure يستخدم بروتوكولًا خاصًا للمحرّرات مستوحى من Language Server Protocol.** تنزّله الإضافات وتشغّله، ويسري إعداد واحد على جميعها.",
          "يقدّم وضعي الوكيل والتخطيط والوكلاء الفرعيين وإعادة الكتابة والمحادثة المضمّنة والإكمال والمهارات والخطافات وسياق `AGENTS.md` وخوادم MCP، مع أدوات مدمجة للملفات والأوامر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**ثبّت إضافة المحرّر أو تطبيق سطح المكتب، ويأتي الخادم معها.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول": "إضافة المحرّر (يُنزَّل الخادم تلقائيًا)، أو [صفحة التثبيت](https://eca.dev/install) للسكربت وHomebrew وmise، أو [ملفات الخادم الأصلية](https://github.com/editor-code-assistant/eca/releases/latest) لـ macOS وLinux وWindows"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[eca.dev](https://eca.dev/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، رخصة Apache-2.0"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "مزوّد النماذج الذي تختاره يحدد وجهة الشيفرة"
          }
        ],
        note: "الإصدارات التي بعد 0.184.1 غير قابلة للتعديل ويمكن التحقق منها بالأمر `gh attestation verify <file> -R editor-code-assistant/eca` بحسب [صفحة التثبيت](https://eca.dev/install)."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع ECA",
        content: "**ثبّت الإضافة، اختر نموذجًا، ثم ابدأ الدردشة.**",
        numberedItems: [
          "ثبّت إضافة ECA لمحررك أو تطبيق سطح المكتب. في Emacs نفّذ `M-x package-install eca` من MELPA ([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "شغّل ECA (في Emacs: `M-x eca`). تنزّل الإضافة الخادم إن لم يكن في PATH.",
          "للنموذج المحلي نزّله أولًا في Ollama؛ وللمزوّد نفّذ `/login` أو أضف المفتاح إلى الإعداد.",
          "اختر النموذج بالأمر `/model`.",
          "ابدأ بوكيل `plan` لمعاينة التغييرات، ثم انتقل إلى `code` لتطبيقها."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: "**محرر أو تطبيق سطح المكتب، ونموذج.**",
        items: [
          "المحررات: Emacs وVS Code وVim أو Neovim وIntelliJ، أو تطبيق سطح المكتب وسطر الأوامر.",
          "الخادم: ملفات ثنائية أصلية لأنظمة macOS وLinux وWindows؛ وعلى macOS أو Linux أيضًا `brew install editor-code-assistant/brew/eca`.",
          "النماذج: خادم محلي (Ollama أو LM Studio أو llama.cpp) أو حساب أو مفتاح لدى مزوّد.",
          "لمهام الوكيل يجب أن يجيد النموذج استدعاء الأدوات."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        content: "**أوامر وأوضاع من [وثائق الميزات](https://eca.dev/features/).**",
        items: [
          "نفّذ `/init` ليكتب ECA ملف `AGENTS.md` يصف مشروعك.",
          "حدّد جزءًا من الشيفرة واستخدم إعادة الكتابة لتغيير ذلك الجزء وحده.",
          "اسأل في الدردشة لماذا يفشل اختبار ودع الوكيل يقرأ الملفات؛ ويستأذنك قبل الأدوات التي تغيّر شيئًا.",
          "استخدم وكيل `plan` لإعادة هيكلة كبيرة وراجع المعاينة قبل التطبيق."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من وثائق المشروع يسهل إغفالها.**",
        items: [
          "العمل في شبكة معزولة دون مرآة: يقرأ ECA قدرات النماذج من models.dev، لذا اضبط `ECA_MODELS_DEV_URL`.",
          "توقّع سلاسل أدوات طويلة من نماذج محلية صغيرة؛ جرّب نموذجك على مستودعك أولًا.",
          "تسجيل الدخول بخطة GitHub Copilot Free أو Student: تفيد الوثائق بأنها غير قابلة للاستخدام من ECA.",
          "الاعتماد على اشتراك Claude: تحذّر الوثائق من أن Anthropic لا تدعمه رسميًا في ECA.",
          "مشاركة مخرجات `--log-level debug` دون مراجعة: قد تحتوي السجلات على المطالبات والشيفرة ومخرجات الأدوات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تذهب المطالبات ومحتوى الملفات ونتائج الأدوات إلى المزوّد الذي تضبطه؛ ومع خادم محلي مثل Ollama يبقى الاستدلال على جهازك.** ويطلب ECA افتراضيًا الموافقة قبل أدوات الكتابة وأدوات MCP.",
          "تصدير OpenTelemetry متوقف ما لم تضف إعداد `otlp`. وإلى جانب مزوّد النماذج، يتصل ECA بموقع models.dev للحصول على بيانات النماذج وبخوادم MCP التي تضيفها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Cline](/ar/power-local-llm/cline-review)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "إضافة وكيل لـ VS Code وJetBrains تدعم النماذج المحلية."
          },
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "الرخصة": "MIT",
            "الفرق الأساسي": "وكيل برمجة يركّز على الطرفية، ويتوفر تطبيقًا لسطح المكتب."
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "وكيل عام بنسختي سطح المكتب وسطر الأوامر."
          }
        ],
        note: "تحقق من رخصة كل مشروع ومنصاته في صفحته الخاصة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أضبط كل محرّر على حدة؟",
            a: "لا. يقرأ الخادم ملفات إعداد عامة أو محلية مشتركة."
          },
          {
            q: "هل أستخدم حساب GitHub Copilot؟",
            a: "تعمل خطط Copilot المدفوعة، ويقول التوثيق إن خطتي Free وStudent لا تعملان في ECA."
          },
          {
            q: "هل يوجد وضع تخطيط دون تعديل؟",
            a: "نعم. يعرض الوكيل `plan` التغييرات قبل أن يطبّقها الوكيل `code`."
          },
          {
            q: "هل يعمل ECA دون إنترنت؟",
            a: "نعم، بعد التحضير: استخدم خادم نماذج محليًا، ووجّه `ECA_MODELS_DEV_URL` إلى مرآة لبيانات النماذج، وثبّت الملف الثنائي للخادم يدويًا، وإلا قرأ ECA هذه البيانات من models.dev."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "ECA خيار جيد لمن يتنقل بين المحررات أو يعمل في Emacs أو Neovim: إعداد واحد ينقل النماذج المحلية أو السحابية والوكلاء وخوادم MCP إليها كلها. اعتبر الإكمال ميزة مبكرة (alpha) وأبقِ طلبات الموافقة مفعّلة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — توثيق التثبيت، قُرئت في 1 يناير 2027.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — توثيق مزوّدي النماذج، قُرئت في 1 يناير 2027.",
          "[eca.dev: Features](https://eca.dev/features/) — توثيق الميزات، قُرئت في 1 يناير 2027.",
          "[README لتطبيق ECA Desktop](https://github.com/editor-code-assistant/eca-desktop#install) — خيارات التثبيت والتوقيع، قُرئ في 1 يناير 2027.",
          "[الإصدارات](https://github.com/editor-code-assistant/eca/releases/latest) — قائمة الإصدارات بأرقامها وتواريخها، قُرئت في 1 يناير 2027.",
          "[README لإضافة eca-emacs](https://github.com/editor-code-assistant/eca-emacs) و[شيفرة مزوّد Ollama](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj)، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[مراجعة Cline](/ar/power-local-llm/cline-review) — إضافة وكيل لـ VS Code وJetBrains تدعم النماذج المحلية.",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة يركّز على الطرفية، ويتوفر تطبيقًا لسطح المكتب.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل عام بنسختي سطح المكتب وسطر الأوامر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "ECA 리뷰: 여러 편집기를 하나의 설정으로",
    seoTitle: "ECA 리뷰: 여러 편집기를 하나의 설정으로",
    intro: "[ECA](https://eca.dev/)(Editor Code Assistant)는 여러 편집기에 연결되는 무료 오픈소스 AI 페어 프로그래밍 서버로, Ollama, LM Studio, llama.cpp를 통해 로컬 모델을 사용할 수 있습니다. 서버의 최신 버전은 0.184.2이며, 메인 브랜치에는 2026년 12월 30일 커밋이 있었습니다.",
    metaDescription: "ECA는 무료 AI 코딩 서버입니다. Emacs, VS Code, Neovim, IntelliJ, 데스크톱 앱이 하나의 설정을 공유하며 Ollama 등 로컬 모델을 쓸 수 있습니다.",
    twitterDescription: "ECA는 무료 AI 코딩 서버입니다. Emacs, VS Code, Neovim, IntelliJ가 하나의 설정을 쓰며 로컬·클라우드 모델을 지원합니다.",
    audience: "여러 편집기에서 하나의 AI 코딩 설정을 쓰고 모델을 로컬로 돌리려는 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ECA 리뷰",
    targetKeywords: [
      "eca review",
      "ECA 리뷰",
      "ECA Ollama",
      "ECA 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**ECA의 강점: 하나의 설정으로 Emacs, VS Code, Neovim, IntelliJ, 데스크톱 앱을 모두 쓰며, Ollama에 내려받은 모델이 목록에 나타납니다.** 채팅, 다시 쓰기, 자동 완성, 에이전트가 같은 서버에서 제공되며 로컬 모델이나 제공업체 계정으로 동작합니다.",
    quickAnswerTop: {
      ko: {
        question: "ECA를 로컬 모델로 쓸 수 있습니까?",
        answer: "예. Ollama에 내려받은 모델이 목록에 나타나며, 문서에 LM Studio와 llama.cpp 설정 예시가 있습니다.",
        bullets: [
          "에이전트 작업에는 도구 호출을 지원하는 모델을 고릅니다.",
          "클라우드 제공업체는 선택 사항이며 본인 계정이나 키가 필요합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "ECA란?",
        anchor: "what-is"
      },
      {
        label: "다운로드 및 설치",
        anchor: "get-it"
      },
      {
        label: "ECA 시작하기",
        anchor: "getting-started"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "ECA는 편집기 플러그인이 백그라운드에서 실행해 코드와 언어 모델을 연결하는 서버입니다."
          },
          {
            type: "plain-terms",
            text: "편집기에 플러그인을 설치하고 모델을 한 번 고른 뒤 대화하고 코드를 고쳐 쓰거나 승인한 변경을 에이전트에게 맡깁니다."
          }
        ],
        items: [
          "버전 0.184.2. 프로젝트의 마지막 업데이트는 2026년 12월 30일입니다.",
          "편집기: Emacs, VS Code, Neovim, IntelliJ 플러그인과 데스크톱 앱, 터미널 클라이언트.",
          "로컬 모델: 클라우드 제공자와 함께 Ollama, LM Studio, llama.cpp가 문서화되어 있습니다.",
          "라이선스와 비용: Apache-2.0, 무료. 호스팅 모델은 제공자가 과금합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 ECA를 직접 테스트하지 않았습니다. 이 리뷰는 2027년 1월 1일에 확인한 프로젝트 문서, README, 소스 코드, 릴리스 페이지를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**데스크톱 빌드:** [데스크톱 README](https://github.com/editor-code-assistant/eca-desktop#install)에 따르면 macOS 빌드는 서명되었지만 일시적으로 공증되지 않았고 Windows 실행 파일은 코드 서명이 없어, 처음 실행할 때 경고가 나타납니다.",
          "**알려진 제한:** 인라인 코드 자동완성은 문서에서 알파로 표시됩니다.",
          "**주의할 점:** 에이전트 도구는 파일을 수정하고 명령을 실행할 수 있으니 승인 확인을 켜 두십시오.",
          "**다른 도구가 나은 경우:** VS Code나 JetBrains만 쓴다면 단일 확장 프로그램이 더 간단할 수 있습니다(아래 대안 참조)."
        ]
      },
      overview: {
        id: "what-is",
        title: "ECA란?",
        content: [
          "**ECA는 Clojure로 작성된 서버이며 Language Server Protocol에서 착안한 자체 편집기 프로토콜을 씁니다.** 플러그인이 내려받아 실행하며 설정 하나가 모든 편집기에 적용됩니다.",
          "에이전트와 계획 모드, 서브에이전트, 고쳐 쓰기, 인라인 채팅, 자동완성, 스킬, 훅, `AGENTS.md` 맥락, MCP 서버와 내장 파일·셸 도구를 제공합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드 및 설치",
        content: [
          "**편집기 플러그인이나 데스크톱 앱을 설치하면 서버가 함께 옵니다.**"
        ],
        columns: [
          "항목",
          "얻는 방법"
        ],
        rows: [
          {
            "항목": "다운로드",
            "얻는 방법": "편집기 플러그인(서버 자동 다운로드), 스크립트·Homebrew·mise 방법이 있는 [설치 페이지](https://eca.dev/install), 또는 macOS·Linux·Windows용 [네이티브 서버 바이너리](https://github.com/editor-code-assistant/eca/releases/latest)"
          },
          {
            "항목": "공식 웹사이트",
            "얻는 방법": "[eca.dev](https://eca.dev/)"
          },
          {
            "항목": "소스 코드",
            "얻는 방법": "[GitHub: editor-code-assistant/eca](https://github.com/editor-code-assistant/eca)"
          },
          {
            "항목": "가격",
            "얻는 방법": "무료, Apache-2.0 라이선스"
          },
          {
            "항목": "개인정보",
            "얻는 방법": "선택한 모델 제공업체가 코드 전송처를 결정합니다"
          }
        ],
        note: "[설치 페이지](https://eca.dev/install)에 따르면 0.184.1 이후 릴리스는 변경할 수 없으며 `gh attestation verify <file> -R editor-code-assistant/eca`로 검증할 수 있습니다."
      },
      setup: {
        id: "getting-started",
        title: "ECA 시작하기",
        content: "**플러그인을 설치하고 모델을 고른 뒤 대화합니다.**",
        numberedItems: [
          "편집기용 ECA 플러그인이나 데스크톱 앱을 설치합니다. Emacs에서는 MELPA에서 `M-x package-install eca`를 실행합니다([eca-emacs](https://github.com/editor-code-assistant/eca-emacs)).",
          "ECA를 시작합니다(Emacs에서는 `M-x eca`). PATH에 서버가 없으면 플러그인이 내려받습니다.",
          "로컬 모델은 먼저 Ollama에서 내려받고, 제공업체를 쓰려면 `/login`을 실행하거나 설정에 키를 추가합니다.",
          "`/model`로 모델을 선택합니다.",
          "`plan` 에이전트로 변경 내용을 미리 본 뒤 `code`로 바꿔 적용합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        content: "**편집기나 데스크톱 앱, 그리고 모델이 필요합니다.**",
        items: [
          "편집기: Emacs, VS Code, Vim 또는 Neovim, IntelliJ, 또는 데스크톱 앱과 명령줄.",
          "서버: macOS, Linux, Windows용 네이티브 바이너리가 있으며 macOS와 Linux에서는 `brew install editor-code-assistant/brew/eca`도 쓸 수 있습니다.",
          "모델: 로컬 서버(Ollama, LM Studio, llama.cpp) 또는 제공업체 계정이나 키.",
          "에이전트 작업에는 모델이 도구 호출을 지원해야 합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**[기능 문서](https://eca.dev/features/)의 명령과 모드입니다.**",
        items: [
          "`/init`을 실행하면 ECA가 프로젝트를 설명하는 `AGENTS.md`를 작성합니다.",
          "코드를 선택하고 다시 쓰기를 사용해 그 부분만 바꿉니다.",
          "채팅에서 테스트가 실패하는 이유를 묻고 에이전트가 파일을 읽게 합니다. 무언가를 바꾸는 도구는 실행 전에 확인을 받습니다.",
          "큰 리팩터링은 `plan` 에이전트를 사용하고 미리보기를 확인한 뒤 적용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: "**문서에서 놓치기 쉬운 점입니다.**",
        items: [
          "폐쇄망에서 미러 없이 쓰는 것. ECA는 models.dev에서 모델 기능을 읽으므로 `ECA_MODELS_DEV_URL`을 설정합니다.",
          "작은 로컬 모델에 긴 도구 연쇄를 기대하는 것. 먼저 본인 저장소에서 시험합니다.",
          "GitHub Copilot Free나 Student로 로그인하는 것. 문서에 따르면 이 요금제는 ECA에서 사용할 수 없습니다.",
          "Claude 구독에 의존하는 것. 문서는 Anthropic이 ECA에서의 사용을 공식 지원하지 않는다고 알립니다.",
          "`--log-level debug` 출력을 확인 없이 공유하는 것. 로그에는 프롬프트, 소스 코드, 도구 출력이 담길 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프롬프트, 파일 내용, 도구 결과는 설정한 제공자에게 전송됩니다. Ollama 같은 로컬 서버를 쓰면 추론은 자신의 PC에 남습니다.** 기본적으로 쓰기 도구와 MCP 도구는 실행 전 승인을 요청합니다.",
          "OpenTelemetry 내보내기는 `otlp` 설정을 추가하지 않으면 꺼져 있습니다. ECA는 모델 제공업체 외에 모델 데이터를 위해 models.dev와 사용자가 추가한 MCP 서버에 연결합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "라이선스",
          "주요 차이점"
        ],
        rows: [
          {
            "앱": "[Cline](/ko/power-local-llm/cline-review)",
            "라이선스": "Apache-2.0",
            "주요 차이점": "로컬 모델을 지원하는 VS Code·JetBrains 에이전트 확장."
          },
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "라이선스": "MIT",
            "주요 차이점": "터미널 중심 코딩 에이전트로 데스크톱 앱도 있습니다."
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "라이선스": "Apache-2.0",
            "주요 차이점": "데스크톱과 명령줄 버전이 있는 범용 에이전트."
          }
        ],
        note: "각 프로젝트의 라이선스와 지원 플랫폼은 해당 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "편집기마다 따로 설정해야 합니까?",
            a: "아닙니다. 서버가 공용 전역 또는 로컬 설정 파일을 읽습니다."
          },
          {
            q: "GitHub Copilot 계정을 쓸 수 있습니까?",
            a: "유료 Copilot 요금제는 로그인할 수 있으며 Free와 Student는 ECA에서 쓸 수 없다고 안내합니다."
          },
          {
            q: "수정 없이 계획만 볼 수 있습니까?",
            a: "예. `plan` 에이전트로 변경을 미리 본 뒤 `code` 에이전트가 적용합니다."
          },
          {
            q: "ECA를 오프라인에서 쓸 수 있습니까?",
            a: "예, 준비하면 가능합니다. 로컬 모델 서버를 쓰고 `ECA_MODELS_DEV_URL`을 모델 데이터 미러로 지정한 뒤 서버 바이너리를 직접 설치하십시오. 그렇지 않으면 ECA는 models.dev에서 모델 데이터를 읽습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "ECA는 편집기를 오가거나 Emacs, Neovim을 주로 쓰는 개발자에게 잘 맞습니다. 하나의 설정으로 로컬·클라우드 모델, 에이전트, MCP 서버를 모든 편집기에서 씁니다. 자동 완성은 초기 단계(알파)로 보고 승인 확인은 켜 두십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[eca.dev: Install](https://eca.dev/install) — 설치 문서, 2027년 1월 1일 확인.",
          "[eca.dev: Providers and models](https://eca.dev/config/models/) — 모델 제공업체 문서, 2027년 1월 1일 확인.",
          "[eca.dev: Features](https://eca.dev/features/) — 기능 문서, 2027년 1월 1일 확인.",
          "[ECA Desktop README](https://github.com/editor-code-assistant/eca-desktop#install) — 설치 방법과 서명, 2027년 1월 1일 확인.",
          "[Releases](https://github.com/editor-code-assistant/eca/releases/latest) — 버전과 날짜가 있는 목록, 2027년 1월 1일 확인.",
          "[eca-emacs README](https://github.com/editor-code-assistant/eca-emacs)와 [Ollama 제공업체 코드](https://github.com/editor-code-assistant/eca/blob/master/src/eca/modules/providers/ollama.clj), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Cline 리뷰](/ko/power-local-llm/cline-review) — 로컬 모델을 지원하는 VS Code·JetBrains 에이전트 확장.",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널 중심 코딩 에이전트로 데스크톱 앱도 있습니다.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 데스크톱과 명령줄 버전이 있는 범용 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
