// Promptfoo review — added 2026-12-25. Facts and sources: docs/name-search-facts/promptfoo.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://www.promptfoo.dev",
    nugget: {
      angle: "same test cases across local and hosted models",
      fact: "One config file lists Ollama and hosted providers and runs the same test cases and assertions against each, side by side.",
      sourceUrl: "https://www.promptfoo.dev/docs/providers/ollama/",
      readDate: "2027-01-01"
    },
    title: "Promptfoo Review: Compare Local and Hosted Models",
    seoTitle: "Promptfoo Review: Compare Local and Hosted Models",
    intro: "Promptfoo is an MIT-licensed command-line tool and library for testing prompts, comparing models and red-teaming LLM applications. This review covers setup, local model support, privacy switches and alternatives.",
    metaDescription: "Write test cases once and run them against Ollama and hosted models side by side. Setup steps, hardware needs, privacy switches and alternatives.",
    twitterDescription: "Write test cases once and run them against Ollama and hosted models side by side. Setup steps, hardware needs, privacy switches and alternatives.",
    audience: "Developers who want to test prompts and LLM apps, possibly with local models, and need to know which steps contact outside servers.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Promptfoo Review",
    targetKeywords: [
      "promptfoo review",
      "promptfoo ollama",
      "promptfoo red team local",
      "promptfoo telemetry disable",
      "is promptfoo open source",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo runs one set of test cases against local Ollama models and hosted models side by side, so you can see which answers pass your own rules.** It is an MIT-licensed command-line tool and library. For sensitive material, set the red-team, telemetry and sharing switches below.",
    quickAnswerTop: {
      en: {
        question: "Does Promptfoo run fully locally?",
        answer: "Evals can, with a local model as both target and grader. Red-team generation can use a Promptfoo-hosted service, for example when no OpenAI key is set, and telemetry is on until you disable it.",
        bullets: [
          "MIT licensed; free community version.",
          "Works with Ollama.",
          "The maker says it is now part of OpenAI."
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
        label: "Before You Install Promptfoo",
        anchor: "before-you-install"
      },
      {
        label: "What Is Promptfoo?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Promptfoo",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Features and Local Models",
        anchor: "key-features"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
        label: "Who Should Use It, and Who Should Not",
        anchor: "who-should-use"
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
            text: "Promptfoo is a test runner for AI: you write cases in a config file and it scores how models and prompts answer them."
          },
          {
            type: "plain-terms",
            text: "You list prompts, models and expected behaviour, run one command and compare the results in a table."
          }
        ],
        items: [
          "Standout: one config file compares local and hosted models on your own test cases.",
          "Interfaces: command line, Node library and a local web viewer.",
          "Latest version: 0.128.0 (13 December 2026).",
          "Price: free community version; a paid Enterprise platform sits alongside."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Promptfoo. This review reflects the maker's pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Promptfoo",
        content: "**Check these four points if your prompts are sensitive.**",
        items: [
          "Red teaming: the [documentation](https://www.promptfoo.dev/docs/red-team/configuration/) says routing depends on credentials, login, settings and plugin. Without local OpenAI credentials the Promptfoo-hosted service can be used; `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` stops those calls, and some plugins then produce no tests.",
          "Telemetry: [on by default](https://www.promptfoo.dev/docs/configuration/telemetry/); with account details in the local config it includes your email and user ID, but no prompts or outputs. `PROMPTFOO_DISABLE_TELEMETRY=1` disables it.",
          "Sharing: the [share command](https://www.promptfoo.dev/docs/usage/sharing/) uploads prompts, variables and outputs; `PROMPTFOO_DISABLE_SHARING=true` blocks it.",
          "Configs are code: the [security policy](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) says custom scripts run unsandboxed, so do not run a config you have not read."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "What Is Promptfoo?",
        content: [
          "**Promptfoo runs the same inputs through several prompts or models and checks each answer against your rules.** It also generates attack cases to probe an LLM application for security weaknesses.",
          "The code is at [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo), MIT licensed. In its [announcement](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) the company said it had agreed to be acquired by OpenAI and that the project stays open source."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install it with Node.js; there is no desktop installer.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            Option: "npm",
            "How to get it": "npm install -g promptfoo"
          },
          {
            Option: "Without installing",
            "How to get it": "npx promptfoo@latest"
          },
          {
            Option: "Homebrew (Mac, Linux)",
            "How to get it": "brew install promptfoo"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            Option: "License",
            "How to get it": "MIT"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Privacy notice](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "The [installation guide](https://www.promptfoo.dev/docs/installation/) requires Node.js 22.22.2 or newer in the 22 line, 24.15.0 or newer in the 24 line, or 26 and later."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Promptfoo",
        content: "**You need Node.js (Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) and, for local tests, a running Ollama.**",
        numberedItems: [
          "Install [Ollama](https://ollama.com) and pull a model, for example `ollama pull llama3.3`.",
          "Create a project with `npx promptfoo@latest init`.",
          "In `promptfooconfig.yaml`, set the provider, for example `ollama:chat:llama3.3`, and write your prompts, variables and assertions.",
          "Run the tests with `npx promptfoo@latest eval`.",
          "Open the results table with `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**Promptfoo itself states no minimum RAM, disk or operating system.**",
        items: [
          "Runtime: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "Local models: memory needs come from the model you run in Ollama, not from Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "Features and Local Models",
        content: [
          "**Tests are config files, so they can live next to your code.**"
        ],
        items: [
          "Declarative test cases with assertions and model-graded checks.",
          "Side-by-side comparison of prompts and providers, in the terminal or a web viewer.",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) for chat, completion and embedding models, for example ollama:chat:llama3.3.",
          "Red-team plugins and strategies, plus OpenTelemetry traces inside eval results.",
          "A [self-hosted server](https://www.promptfoo.dev/docs/usage/self-hosting/) stores and shares results; it has no built-in authentication and is not recommended for production."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**The [Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) covers chat, completion and embedding models.**",
        items: [
          "`ollama:chat:<model>` for chat prompts, `ollama:completion:<model>` for plain completion, `ollama:embeddings:<model>` for similarity checks.",
          "The server defaults to `http://localhost:11434`; `OLLAMA_BASE_URL` changes it.",
          "Model-graded checks need a grader: set a local one under `defaultTest.options.provider`, otherwise a hosted grader may be used."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical uses:**",
        items: [
          "**Pick a model.** List two Ollama models as providers and compare answers to the same questions.",
          "**Check local against hosted.** Add a hosted provider next to the Ollama one to see where the local model falls short.",
          "**Catch regressions.** Keep the config in your repository and run `eval` in CI.",
          "**Probe an app.** Use the red-team plugins on an application you are allowed to test."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Documented pitfalls:**",
        items: [
          "`ECONNREFUSED` with Ollama on localhost is often an IPv4/IPv6 mismatch; set `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "Assuming everything is local: a hosted grader or attack generator still receives data.",
          "“OpenAI API key is not set”: a model-graded check is using the default grader; set your own.",
          "Misspelled Ollama config keys are silently ignored, so check the spelling."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**An eval sends prompts to whichever provider you configure.** With a local model, the maker states that evals run locally. Hosted model APIs receive the text you test.",
          "Graders are separate models: if a check uses a hosted grader, outputs go there too. The [privacy notice](https://www.promptfoo.dev/privacy/) says shared inputs and outputs are stored at the shared location for two weeks."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It, and Who Should Not",
        items: [
          "**Good fit:** developers who want repeatable prompt tests in a repository and CI pipeline.",
          "**Good fit:** people comparing a local model with a hosted one on their own cases.",
          "**Think twice:** anyone who needs a point-and-click app; setup is a terminal and a YAML file.",
          "**Think twice:** teams that avoid tools owned by a model vendor, or need a multi-user server without buying the Enterprise product."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[ChainForge](/power-local-llm/chainforge-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Visual flows for comparing prompts"
          },
          {
            App: "[Langfuse](/power-local-llm/langfuse-review)",
            Platforms: "Self-hosted",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Traces and prompts from running apps"
          },
          {
            App: "[Agenta](/power-local-llm/agenta-review)",
            Platforms: "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Shared agents and prompts for teams"
          },
          {
            App: "[Kiln](/power-local-llm/kiln-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / mixed",
            "Key difference": "Desktop app for evals and fine-tuning"
          }
        ],
        note: "Check current terms on each project."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Promptfoo still open source after the OpenAI deal?",
            a: "Yes. The repository says it remains open source under the MIT license."
          },
          {
            q: "Can the red team run without the Promptfoo-hosted service?",
            a: "Set `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` and configure your own generator. Some plugins require remote generation and then produce no tests; `--strict` flags plugins with zero cases."
          },
          {
            q: "Where are results stored?",
            a: "Configuration, eval history and cache sit in the `.promptfoo` folder in your home directory, which uninstalling does not remove."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Promptfoo is a strong choice for developers who want prompt tests as files next to their code and a direct local-versus-hosted comparison. For sensitive material, point target, grader and attack generator at local models, switch off remote generation, telemetry and sharing, and read any config before running it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — project site",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — remote and local attack generation",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — what telemetry holds",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — what sharing uploads",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — server limits",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — local model setup",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — install and Node versions",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — privacy notice and retention",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — acquisition announcement",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — security model",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — release notes"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ChainForge Review](/power-local-llm/chainforge-review) — visual prompt comparison.",
          "[Langfuse Review](/power-local-llm/langfuse-review) — LLM observability you can self-host.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Promptfoo Review: Compare Local and Hosted Models",
      description: "Write test cases once and run them against Ollama and hosted models side by side. Setup steps, hardware needs, privacy switches and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/promptfoo-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers who test prompts and LLM apps from the command line"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
          url: "https://www.promptfoo.dev",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.128.0"
        },
        {
          "@type": "Thing",
          name: "LLM evaluation"
        },
        {
          "@type": "Thing",
          name: "LLM red teaming"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/promptfoo-review"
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
          name: "Promptfoo Review",
          item: "https://www.promptquorum.com/power-local-llm/promptfoo-review"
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
    theme: "Overview & Reference",
    title: "Promptfoo Rezension: lokale und gehostete Modelle testen",
    seoTitle: "Promptfoo Rezension: Lokale Modelle im Vergleich",
    intro: "Promptfoo ist ein Kommandozeilenwerkzeug und eine Bibliothek unter MIT-Lizenz zum Testen von Prompts, Vergleichen von Modellen und Red Teaming von LLM-Anwendungen. Diese Rezension behandelt Einrichtung, lokale Modelle, Datenschutz-Schalter und Alternativen.",
    metaDescription: "Testfälle einmal schreiben und gegen Ollama und gehostete Modelle laufen lassen. Einrichtung, Hardware, Datenschutz-Schalter und Alternativen.",
    twitterDescription: "Testfälle einmal schreiben und gegen Ollama und gehostete Modelle laufen lassen. Einrichtung, Hardware, Datenschutz-Schalter und Alternativen.",
    audience: "Für Entwickler, die Prompts und LLM-Apps auch mit lokalen Modellen testen und wissen müssen, welche Schritte externe Server kontaktieren.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Promptfoo Test",
    targetKeywords: [
      "promptfoo test",
      "promptfoo ollama",
      "promptfoo red teaming lokal",
      "promptfoo telemetrie abschalten",
      "promptfoo open source",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo lässt denselben Satz Testfälle gegen lokale Ollama-Modelle und gehostete Modelle nebeneinander laufen, sodass Sie sehen, welche Antworten Ihre Regeln erfüllen.** Es ist ein Kommandozeilenwerkzeug und eine Bibliothek unter MIT-Lizenz. Bei sensiblen Daten setzen Sie die unten genannten Schalter für Red Teaming, Telemetrie und Teilen.",
    quickAnswerTop: {
      de: {
        question: "Läuft Promptfoo vollständig lokal?",
        answer: "Evals können das, wenn Zielmodell und Bewerter lokal sind. Die Angriffserzeugung beim Red Teaming kann einen von Promptfoo gehosteten Dienst nutzen, etwa ohne OpenAI-Schlüssel, und die Telemetrie ist aktiv, bis Sie sie abschalten.",
        bullets: [
          "MIT-Lizenz; kostenlose Community-Version.",
          "Arbeitet mit Ollama.",
          "Laut Anbieter jetzt Teil von OpenAI."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Promptfoo installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Promptfoo?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Promptfoo einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Funktionen und lokale Modelle",
        anchor: "key-features"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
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
        label: "Für wen es passt und für wen nicht",
        anchor: "who-should-use"
      },
      {
        label: "Konkurrenz und Alternativen",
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
            text: "Promptfoo ist ein Testwerkzeug für KI: Sie beschreiben Fälle in einer Konfigurationsdatei, und es bewertet die Antworten von Modellen und Prompts."
          },
          {
            type: "plain-terms",
            text: "Sie listen Prompts, Modelle und erwartetes Verhalten auf, starten einen Befehl und vergleichen die Ergebnisse in einer Tabelle."
          }
        ],
        items: [
          "Besonderheit: Eine Konfigurationsdatei vergleicht lokale und gehostete Modelle an Ihren Testfällen.",
          "Bedienung: Kommandozeile, Node-Bibliothek und lokaler Web-Viewer.",
          "Neueste Version: 0.128.0 (13. Dezember 2026).",
          "Preis: kostenlose Community-Version; daneben eine kostenpflichtige Enterprise-Plattform."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Promptfoo nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Promptfoo installieren",
        content: "**Prüfen Sie diese vier Punkte, wenn Ihre Prompts sensibel sind.**",
        items: [
          "Red Teaming: Laut [Dokumentation](https://www.promptfoo.dev/docs/red-team/configuration/) hängt es von Zugangsdaten, Anmeldung, Einstellungen und Plugin ab, wo die Angriffe erzeugt werden. Ohne lokale OpenAI-Zugangsdaten kann der von Promptfoo gehostete Dienst genutzt werden; `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` unterbindet diese Aufrufe, manche Plugins erzeugen dann keine Tests.",
          "Telemetrie: [standardmäßig aktiv](https://www.promptfoo.dev/docs/configuration/telemetry/); mit Kontodaten in der lokalen Konfiguration enthält sie E-Mail und Nutzer-ID, aber keine Prompts oder Ausgaben. `PROMPTFOO_DISABLE_TELEMETRY=1` schaltet sie ab.",
          "Teilen: Der [share-Befehl](https://www.promptfoo.dev/docs/usage/sharing/) lädt Prompts, Variablen und Ausgaben hoch; `PROMPTFOO_DISABLE_SHARING=true` sperrt ihn.",
          "Konfigurationen sind Code: Laut [Sicherheitsrichtlinie](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) laufen eigene Skripte ohne Sandbox; führen Sie keine ungelesene Konfiguration aus."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "Was ist Promptfoo?",
        content: [
          "**Promptfoo schickt dieselben Eingaben durch mehrere Prompts oder Modelle und prüft jede Antwort gegen Ihre Regeln.** Außerdem erzeugt es Angriffsfälle, um eine LLM-Anwendung auf Sicherheitslücken zu testen.",
          "Der Code liegt unter MIT-Lizenz bei [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo). In seiner [Ankündigung](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) erklärte das Unternehmen, der Übernahme durch OpenAI zugestimmt zu haben und das Projekt quelloffen zu halten."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Installiert wird mit Node.js; einen Desktop-Installer gibt es nicht.**"
        ],
        columns: [
          "Option",
          "Bezugsweg"
        ],
        rows: [
          {
            Option: "Website",
            Bezugsweg: "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            Option: "npm",
            Bezugsweg: "npm install -g promptfoo"
          },
          {
            Option: "Ohne Installation",
            Bezugsweg: "npx promptfoo@latest"
          },
          {
            Option: "Homebrew (Mac, Linux)",
            Bezugsweg: "brew install promptfoo"
          },
          {
            Option: "Quellcode",
            Bezugsweg: "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            Option: "Lizenz",
            Bezugsweg: "MIT"
          },
          {
            Option: "Datenschutzerklärung",
            Bezugsweg: "[Datenschutzhinweise](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "Die [Installationsanleitung](https://www.promptfoo.dev/docs/installation/) verlangt Node.js ab 22.22.2 in der 22er-Linie, ab 24.15.0 in der 24er-Linie oder ab Version 26."
      },
      setup: {
        id: "setup",
        title: "Promptfoo einrichten",
        content: "**Sie brauchen Node.js (Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) und für lokale Tests ein laufendes Ollama.**",
        numberedItems: [
          "Installieren Sie [Ollama](https://ollama.com) und laden Sie ein Modell, z. B. `ollama pull llama3.3`.",
          "Legen Sie mit `npx promptfoo@latest init` ein Projekt an.",
          "Tragen Sie in `promptfooconfig.yaml` den Provider ein, z. B. `ollama:chat:llama3.3`, sowie Prompts, Variablen und Assertions.",
          "Starten Sie die Tests mit `npx promptfoo@latest eval`.",
          "Öffnen Sie die Ergebnistabelle mit `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Promptfoo selbst nennt keine Mindestwerte für RAM, Speicherplatz oder Betriebssystem.**",
        items: [
          "Laufzeit: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "Lokale Modelle: Der Speicherbedarf hängt vom Modell in Ollama ab, nicht von Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen und lokale Modelle",
        content: [
          "**Tests sind Konfigurationsdateien und können neben Ihrem Code liegen.**"
        ],
        items: [
          "Deklarative Testfälle mit Zusicherungen und modellbewerteten Prüfungen.",
          "Vergleich von Prompts und Anbietern im Terminal oder Web-Viewer.",
          "[Ollama-Provider](https://www.promptfoo.dev/docs/providers/ollama/) für Chat-, Completion- und Embedding-Modelle, etwa ollama:chat:llama3.3.",
          "Red-Team-Plugins und -Strategien sowie OpenTelemetry-Traces in den Ergebnissen.",
          "Ein [selbst gehosteter Server](https://www.promptfoo.dev/docs/usage/self-hosting/) speichert und teilt Ergebnisse; er hat keine eingebaute Anmeldung und wird nicht für den Produktivbetrieb empfohlen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Der [Ollama-Provider](https://www.promptfoo.dev/docs/providers/ollama/) deckt Chat-, Completion- und Embedding-Modelle ab.**",
        items: [
          "`ollama:chat:<model>` für Chat-Prompts, `ollama:completion:<model>` für reine Completion, `ollama:embeddings:<model>` für Ähnlichkeitsprüfungen.",
          "Der Server ist standardmäßig `http://localhost:11434`; `OLLAMA_BASE_URL` ändert das.",
          "Modellbewertete Prüfungen brauchen einen Bewerter: Setzen Sie einen lokalen unter `defaultTest.options.provider`, sonst kann ein gehosteter genutzt werden."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Einsätze:**",
        items: [
          "**Modell wählen.** Zwei Ollama-Modelle als Provider eintragen und Antworten auf dieselben Fragen vergleichen.",
          "**Lokal gegen gehostet.** Einen gehosteten Provider neben Ollama setzen und sehen, wo das lokale Modell zurückfällt.",
          "**Regressionen finden.** Konfiguration im Repository halten und `eval` in der CI ausführen.",
          "**App prüfen.** Red-Team-Plugins auf eine Anwendung anwenden, die Sie testen dürfen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Dokumentierte Stolpersteine:**",
        items: [
          "`ECONNREFUSED` bei Ollama auf localhost ist oft ein IPv4/IPv6-Konflikt; setzen Sie `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "Annehmen, alles sei lokal: Ein gehosteter Bewerter oder Angriffsgenerator erhält weiterhin Daten.",
          "„OpenAI API key is not set“: Eine modellbewertete Prüfung nutzt den Standardbewerter; setzen Sie einen eigenen.",
          "Falsch geschriebene Ollama-Konfigurationsschlüssel werden stillschweigend ignoriert."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Ein Eval sendet Prompts an den Anbieter, den Sie konfigurieren.** Mit lokalem Modell laufen Evals laut Hersteller lokal. Gehostete Modell-APIs erhalten den getesteten Text.",
          "Bewerter sind eigene Modelle: Nutzt eine Prüfung ein gehostetes Judge-Modell, gehen Ausgaben auch dorthin. Laut [Datenschutzhinweisen](https://www.promptfoo.dev/privacy/) werden geteilte Ein- und Ausgaben zwei Wochen am Freigabeort gespeichert."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt und für wen nicht",
        items: [
          "**Passt:** Entwickler, die wiederholbare Prompt-Tests im Repository und in der CI wollen.",
          "**Passt:** Wer ein lokales und ein gehostetes Modell an eigenen Fällen vergleicht.",
          "**Eher nicht:** Wer eine App zum Klicken sucht; die Einrichtung besteht aus Terminal und YAML-Datei.",
          "**Vorsicht:** Teams, die Werkzeuge im Besitz eines Modellanbieters meiden oder ohne Enterprise-Kauf einen Mehrnutzer-Server brauchen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenz und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[ChainForge](/de/power-local-llm/chainforge-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Visuelle Abläufe zum Prompt-Vergleich"
          },
          {
            App: "[Langfuse](/de/power-local-llm/langfuse-review)",
            Plattformen: "Selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Traces und Prompts laufender Apps"
          },
          {
            App: "[Agenta](/de/power-local-llm/agenta-review)",
            Plattformen: "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Gemeinsame Agenten und Prompts im Team"
          },
          {
            App: "[Kiln](/de/power-local-llm/kiln-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / gemischt",
            "Wichtigster Unterschied": "Desktop-App für Evals und Fine-Tuning"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Promptfoo nach dem OpenAI-Deal noch Open Source?",
            a: "Ja. Laut Repository bleibt es unter der MIT-Lizenz Open Source."
          },
          {
            q: "Läuft das Red Teaming ohne den von Promptfoo gehosteten Dienst?",
            a: "Setzen Sie `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` und konfigurieren Sie einen eigenen Generator. Manche Plugins brauchen die Fernerzeugung und liefern dann keine Tests; `--strict` meldet Plugins ohne Fälle."
          },
          {
            q: "Wo werden Ergebnisse gespeichert?",
            a: "Konfiguration, Eval-Verlauf und Cache liegen im Ordner `.promptfoo` im Benutzerverzeichnis, den die Deinstallation nicht entfernt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Promptfoo ist eine starke Wahl für Entwickler, die Prompt-Tests als Dateien neben dem Code wollen und lokal gegen gehostet direkt vergleichen. Bei sensiblen Daten richten Sie Zielmodell, Bewerter und Angriffsgenerator auf lokale Modelle, schalten Fernerzeugung, Telemetrie und Teilen ab und lesen jede Konfiguration vor dem Ausführen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — Projektseite",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — externe und lokale Angriffserzeugung",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — Inhalt der Telemetrie",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — Upload beim Teilen",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — Grenzen des Servers",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — Einrichtung lokaler Modelle",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — Installation und Node-Versionen",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — Datenschutz und Speicherdauer",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — Übernahmeankündigung",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — Sicherheitsmodell",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — Versionshinweise"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[ChainForge Rezension](/de/power-local-llm/chainforge-review) — visueller Prompt-Vergleich.",
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — LLM-Observability zum Selbsthosten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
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
    theme: "Overview & Reference",
    title: "Promptfoo Avis : comparer modèles locaux et hébergés",
    seoTitle: "Promptfoo Avis : comparer modèles locaux et hébergés",
    intro: "Promptfoo est un outil en ligne de commande et une bibliothèque sous licence MIT pour tester des prompts, comparer des modèles et éprouver des applications LLM. Cet avis traite de l'installation, des modèles locaux, des réglages de confidentialité et des alternatives.",
    metaDescription: "Écrivez vos cas de test une fois et comparez Ollama et modèles hébergés côte à côte. Installation, matériel, réglages de confidentialité et alternatives.",
    twitterDescription: "Écrivez vos cas de test une fois et comparez Ollama et modèles hébergés côte à côte. Installation, matériel, réglages de confidentialité et alternatives.",
    audience: "Développeurs qui testent prompts et applications LLM, parfois avec des modèles locaux, et veulent savoir quelles étapes contactent des serveurs externes.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Avis sur Promptfoo",
    targetKeywords: [
      "avis promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "désactiver télémétrie promptfoo",
      "promptfoo open source",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo exécute le même jeu de cas de test sur des modèles Ollama locaux et des modèles hébergés côte à côte, pour voir quelles réponses respectent vos règles.** C'est un outil en ligne de commande et une bibliothèque sous licence MIT. Avec des données sensibles, activez les réglages ci-dessous pour le red teaming, la télémétrie et le partage.",
    quickAnswerTop: {
      fr: {
        question: "Promptfoo fonctionne-t-il entièrement en local ?",
        answer: "Les évaluations le peuvent, avec un modèle local comme cible et comme évaluateur. La génération d'attaques peut passer par un service hébergé par Promptfoo, par exemple sans clé OpenAI, et la télémétrie est active tant que vous ne la coupez pas.",
        bullets: [
          "Licence MIT ; version communautaire gratuite.",
          "Compatible avec Ollama.",
          "Selon l'éditeur, il fait désormais partie d'OpenAI."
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
        label: "Avant d’installer Promptfoo",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Promptfoo ?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "Comment l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Promptfoo",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Fonctions et modèles locaux",
        anchor: "key-features"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d'utilisation",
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
        label: "Pour qui, et pour qui non",
        anchor: "who-should-use"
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
            text: "Promptfoo est un banc de test pour l’IA : vous décrivez des cas dans un fichier de configuration et il note les réponses des modèles et des prompts."
          },
          {
            type: "plain-terms",
            text: "Vous listez prompts, modèles et comportement attendu, lancez une commande et comparez les résultats dans un tableau."
          }
        ],
        items: [
          "Point fort : un seul fichier compare modèles locaux et hébergés sur vos cas de test.",
          "Interfaces : ligne de commande, bibliothèque Node et visionneuse web locale.",
          "Dernière version : 0.128.0 (13 décembre 2026).",
          "Prix : version communautaire gratuite ; une plateforme Enterprise payante existe aussi."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé Promptfoo en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Promptfoo",
        content: "**Vérifiez ces quatre points si vos prompts sont sensibles.**",
        items: [
          "Red teaming : selon la [documentation](https://www.promptfoo.dev/docs/red-team/configuration/), le routage dépend des identifiants, de la connexion, des réglages et du plugin. Sans identifiants OpenAI locaux, le service hébergé par Promptfoo peut être utilisé ; `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` bloque ces appels, et certains plugins ne produisent alors aucun test.",
          "Télémétrie : [active par défaut](https://www.promptfoo.dev/docs/configuration/telemetry/) ; avec un compte dans la configuration locale, elle inclut e-mail et identifiant utilisateur, mais ni prompts ni sorties. `PROMPTFOO_DISABLE_TELEMETRY=1` la désactive.",
          "Partage : la [commande share](https://www.promptfoo.dev/docs/usage/sharing/) envoie prompts, variables et sorties ; `PROMPTFOO_DISABLE_SHARING=true` la bloque.",
          "Les configurations sont du code : selon la [politique de sécurité](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md), les scripts personnalisés s'exécutent sans bac à sable ; ne lancez pas une configuration non lue."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "Qu’est-ce que Promptfoo ?",
        content: [
          "**Promptfoo passe les mêmes entrées dans plusieurs prompts ou modèles et vérifie chaque réponse selon vos règles.** Il génère aussi des attaques pour sonder la sécurité d’une application LLM.",
          "Le code est sur [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) sous licence MIT. Dans son [annonce](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), l’entreprise indique avoir accepté d’être acquise par OpenAI et maintenir le projet open source."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Comment l’obtenir",
        content: [
          "**L’installation passe par Node.js ; il n’y a pas d’installateur de bureau.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            Option: "npm",
            "Comment l’obtenir": "npm install -g promptfoo"
          },
          {
            Option: "Sans installation",
            "Comment l’obtenir": "npx promptfoo@latest"
          },
          {
            Option: "Homebrew (Mac, Linux)",
            "Comment l’obtenir": "brew install promptfoo"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            Option: "Licence",
            "Comment l’obtenir": "MIT"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Notice de confidentialité](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "Le [guide d’installation](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 ou plus dans la série 22, 24.15.0 ou plus dans la série 24, ou la version 26 et suivantes."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Promptfoo",
        content: "**Il faut Node.js (Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) et, pour les tests locaux, Ollama en marche.**",
        numberedItems: [
          "Installez [Ollama](https://ollama.com) et téléchargez un modèle, par exemple `ollama pull llama3.3`.",
          "Créez un projet avec `npx promptfoo@latest init`.",
          "Dans `promptfooconfig.yaml`, indiquez le fournisseur, par exemple `ollama:chat:llama3.3`, puis prompts, variables et assertions.",
          "Lancez les tests avec `npx promptfoo@latest eval`.",
          "Ouvrez le tableau des résultats avec `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**Promptfoo n'indique aucun minimum de RAM, de disque ou de système.**",
        items: [
          "Environnement : [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "Modèles locaux : la mémoire requise dépend du modèle exécuté dans Ollama, pas de Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions et modèles locaux",
        content: [
          "**Les tests sont des fichiers de configuration qui peuvent vivre à côté de votre code.**"
        ],
        items: [
          "Cas de test déclaratifs avec assertions et contrôles notés par un modèle.",
          "Comparaison de prompts et de fournisseurs dans le terminal ou la visionneuse web.",
          "[Fournisseur Ollama](https://www.promptfoo.dev/docs/providers/ollama/) pour le chat, la complétion et les embeddings, par exemple ollama:chat:llama3.3.",
          "Plugins et stratégies de red teaming, plus des traces OpenTelemetry dans les résultats.",
          "Un [serveur auto-hébergé](https://www.promptfoo.dev/docs/usage/self-hosting/) conserve et partage les résultats ; il n’a pas d’authentification intégrée et n’est pas recommandé en production."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Le [fournisseur Ollama](https://www.promptfoo.dev/docs/providers/ollama/) couvre les modèles de chat, de complétion et d'embeddings.**",
        items: [
          "`ollama:chat:<model>` pour le chat, `ollama:completion:<model>` pour la complétion, `ollama:embeddings:<model>` pour la similarité.",
          "Le serveur par défaut est `http://localhost:11434` ; `OLLAMA_BASE_URL` le modifie.",
          "Les contrôles notés par un modèle exigent un évaluateur : définissez-en un local sous `defaultTest.options.provider`, sinon un évaluateur hébergé peut servir."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Usages typiques :**",
        items: [
          "**Choisir un modèle.** Déclarez deux modèles Ollama et comparez leurs réponses aux mêmes questions.",
          "**Local contre hébergé.** Ajoutez un modèle hébergé à côté d'Ollama pour voir où le local s'en sort moins bien.",
          "**Détecter les régressions.** Gardez la configuration dans le dépôt et lancez `eval` en CI.",
          "**Sonder une application.** Appliquez les plugins de red teaming à une application que vous avez le droit de tester."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Pièges documentés :**",
        items: [
          "`ECONNREFUSED` avec Ollama sur localhost vient souvent d'un conflit IPv4/IPv6 ; définissez `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "Croire que tout est local : un évaluateur ou un générateur d'attaques hébergé reçoit toujours des données.",
          "« OpenAI API key is not set » : un contrôle noté utilise l'évaluateur par défaut ; définissez le vôtre.",
          "Les clés de configuration Ollama mal orthographiées sont ignorées sans message."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Une évaluation envoie les prompts au fournisseur que vous configurez.** Avec un modèle local, l’éditeur indique que les évaluations tournent en local. Une API hébergée reçoit le texte testé.",
          "Les juges sont des modèles à part : un juge hébergé reçoit aussi les réponses. La [notice](https://www.promptfoo.dev/privacy/) précise que les entrées et sorties partagées sont conservées deux semaines à l’emplacement partagé."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui non",
        items: [
          "**Adapté :** les développeurs qui veulent des tests de prompts reproductibles dans le dépôt et la CI.",
          "**Adapté :** pour comparer un modèle local et un modèle hébergé sur ses propres cas.",
          "**À éviter :** si vous cherchez une application à cliquer ; il faut un terminal et un fichier YAML.",
          "**Prudence :** les équipes qui évitent les outils détenus par un fournisseur de modèles ou veulent un serveur multi-utilisateur sans l’offre Enterprise."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[ChainForge](/fr/power-local-llm/chainforge-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Flux visuels de comparaison de prompts"
          },
          {
            Application: "[Langfuse](/fr/power-local-llm/langfuse-review)",
            Plateformes: "Auto-hébergé",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Traces et prompts d’applications en service"
          },
          {
            Application: "[Agenta](/fr/power-local-llm/agenta-review)",
            Plateformes: "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Agents et prompts partagés en équipe"
          },
          {
            Application: "[Kiln](/fr/power-local-llm/kiln-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / mixte",
            "Différence principale": "Application de bureau pour évaluations et fine-tuning"
          }
        ],
        note: "Vérifiez les conditions actuelles auprès de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Promptfoo reste-t-il open source après l'accord avec OpenAI ?",
            a: "Oui. Le dépôt indique qu'il reste open source sous licence MIT."
          },
          {
            q: "Le red teaming peut-il tourner sans le service hébergé par Promptfoo ?",
            a: "Définissez `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` et configurez votre propre générateur. Certains plugins exigent la génération distante et ne produisent alors rien ; `--strict` signale les plugins sans cas."
          },
          {
            q: "Où sont stockés les résultats ?",
            a: "La configuration, l'historique et le cache se trouvent dans le dossier `.promptfoo` de votre répertoire personnel, que la désinstallation ne supprime pas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Promptfoo est un très bon choix pour les développeurs qui veulent des tests de prompts en fichiers à côté du code et une comparaison directe entre local et hébergé. Pour des données sensibles, pointez cible, évaluateur et générateur d'attaques vers des modèles locaux, coupez génération distante, télémétrie et partage, et lisez toute configuration avant de l'exécuter."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — site du projet",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — génération d’attaques distante et locale",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — contenu de la télémétrie",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — données envoyées au partage",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — limites du serveur",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — modèles locaux",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — installation et versions de Node",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — confidentialité et conservation",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — annonce d’acquisition",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — modèle de sécurité",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — notes de version"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur ChainForge](/fr/power-local-llm/chainforge-review) — comparaison visuelle de prompts.",
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — observabilité LLM à héberger.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    theme: "Overview & Reference",
    title: "Promptfoo Reseña: compara modelos locales y alojados",
    seoTitle: "Promptfoo Reseña: compara modelos locales y alojados",
    intro: "Promptfoo es una herramienta de línea de comandos y biblioteca con licencia MIT para probar prompts, comparar modelos y hacer red teaming de aplicaciones LLM. Esta reseña trata la instalación, los modelos locales, los ajustes de privacidad y las alternativas.",
    metaDescription: "Escribe tus casos de prueba una vez y compara Ollama y modelos alojados lado a lado. Instalación, equipo, ajustes de privacidad y alternativas.",
    twitterDescription: "Escribe tus casos de prueba una vez y compara Ollama y modelos alojados lado a lado. Instalación, equipo, ajustes de privacidad y alternativas.",
    audience: "Para desarrolladores que prueban prompts y apps LLM, también con modelos locales, y necesitan saber qué pasos contactan con servidores externos.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análisis de Promptfoo",
    targetKeywords: [
      "análisis promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "desactivar telemetría promptfoo",
      "promptfoo código abierto",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo ejecuta el mismo conjunto de casos de prueba en modelos locales de Ollama y en modelos alojados, lado a lado, para ver qué respuestas cumplen tus reglas.** Es una herramienta de línea de comandos y una biblioteca con licencia MIT. Con datos sensibles, activa los ajustes de abajo para red teaming, telemetría y compartición.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Promptfoo totalmente en local?",
        answer: "Las evaluaciones sí, con un modelo local como objetivo y como evaluador. La generación de ataques puede usar un servicio alojado por Promptfoo, por ejemplo sin clave de OpenAI, y la telemetría está activa hasta que la desactives.",
        bullets: [
          "Licencia MIT; versión comunitaria gratuita.",
          "Funciona con Ollama.",
          "Según el desarrollador, ahora forma parte de OpenAI."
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
        label: "Antes de instalar Promptfoo",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Promptfoo?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Promptfoo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Funciones y modelos locales",
        anchor: "key-features"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es y para quién no",
        anchor: "who-should-use"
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
            text: "Promptfoo es un banco de pruebas para IA: describes casos en un archivo de configuración y puntúa las respuestas de modelos y prompts."
          },
          {
            type: "plain-terms",
            text: "Enumeras prompts, modelos y comportamiento esperado, ejecutas un comando y comparas los resultados en una tabla."
          }
        ],
        items: [
          "Destacado: un solo archivo compara modelos locales y alojados con tus casos de prueba.",
          "Interfaces: línea de comandos, biblioteca Node y visor web local.",
          "Última versión: 0.128.0 (13 de diciembre de 2026).",
          "Precio: versión comunitaria gratuita; además hay una plataforma Enterprise de pago."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Promptfoo de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Promptfoo",
        content: "**Revisa estos cuatro puntos si tus prompts son sensibles.**",
        items: [
          "Red teaming: según la [documentación](https://www.promptfoo.dev/docs/red-team/configuration/), el enrutamiento depende de credenciales, sesión, ajustes y plugin. Sin credenciales locales de OpenAI puede usarse el servicio alojado por Promptfoo; `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` detiene esas llamadas y algunos plugins no generan pruebas.",
          "Telemetría: [activada por defecto](https://www.promptfoo.dev/docs/configuration/telemetry/); con cuenta en la configuración local incluye correo e ID de usuario, pero no prompts ni salidas. `PROMPTFOO_DISABLE_TELEMETRY=1` la desactiva.",
          "Compartir: el [comando share](https://www.promptfoo.dev/docs/usage/sharing/) sube prompts, variables y salidas; `PROMPTFOO_DISABLE_SHARING=true` lo bloquea.",
          "Las configuraciones son código: según la [política de seguridad](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md), los scripts propios se ejecutan sin sandbox; no ejecutes una configuración que no hayas leído."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "¿Qué es Promptfoo?",
        content: [
          "**Promptfoo pasa las mismas entradas por varios prompts o modelos y comprueba cada respuesta con tus reglas.** También genera ataques para buscar fallos de seguridad en una aplicación LLM.",
          "El código está en [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) con licencia MIT. En su [anuncio](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), la empresa dijo haber acordado su adquisición por OpenAI y que el proyecto sigue siendo abierto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Se instala con Node.js; no hay instalador de escritorio.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "Opción": "npm",
            "Cómo obtenerlo": "npm install -g promptfoo"
          },
          {
            "Opción": "Sin instalar",
            "Cómo obtenerlo": "npx promptfoo@latest"
          },
          {
            "Opción": "Homebrew (Mac, Linux)",
            "Cómo obtenerlo": "brew install promptfoo"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Aviso de privacidad](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "La [guía de instalación](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 o superior en la serie 22, 24.15.0 o superior en la serie 24, o la 26 en adelante."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Promptfoo",
        content: "**Necesitas Node.js (Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) y, para pruebas locales, Ollama en marcha.**",
        numberedItems: [
          "Instala [Ollama](https://ollama.com) y descarga un modelo, por ejemplo `ollama pull llama3.3`.",
          "Crea un proyecto con `npx promptfoo@latest init`.",
          "En `promptfooconfig.yaml`, indica el proveedor, por ejemplo `ollama:chat:llama3.3`, y escribe prompts, variables y aserciones.",
          "Ejecuta las pruebas con `npx promptfoo@latest eval`.",
          "Abre la tabla de resultados con `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**Promptfoo no indica requisitos mínimos de RAM, disco o sistema operativo.**",
        items: [
          "Entorno: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "Modelos locales: la memoria depende del modelo que ejecutes en Ollama, no de Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones y modelos locales",
        content: [
          "**Las pruebas son archivos de configuración que pueden vivir junto a tu código.**"
        ],
        items: [
          "Casos de prueba declarativos con aserciones y comprobaciones puntuadas por un modelo.",
          "Comparación de prompts y proveedores en la terminal o en el visor web.",
          "[Proveedor Ollama](https://www.promptfoo.dev/docs/providers/ollama/) para chat, completado y embeddings, por ejemplo ollama:chat:llama3.3.",
          "Plugins y estrategias de red teaming, además de trazas OpenTelemetry en los resultados.",
          "Un [servidor autoalojado](https://www.promptfoo.dev/docs/usage/self-hosting/) guarda y comparte resultados; no tiene autenticación integrada y no se recomienda para producción."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**El [proveedor de Ollama](https://www.promptfoo.dev/docs/providers/ollama/) cubre modelos de chat, completado y embeddings.**",
        items: [
          "`ollama:chat:<model>` para chat, `ollama:completion:<model>` para completado, `ollama:embeddings:<model>` para similitud.",
          "El servidor por defecto es `http://localhost:11434`; `OLLAMA_BASE_URL` lo cambia.",
          "Las comprobaciones calificadas por un modelo necesitan un evaluador: define uno local en `defaultTest.options.provider`; si no, puede usarse uno alojado."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Elegir modelo.** Declara dos modelos de Ollama y compara sus respuestas a las mismas preguntas.",
          "**Local frente a alojado.** Añade un modelo alojado junto a Ollama para ver dónde se queda corto el local.",
          "**Detectar regresiones.** Guarda la configuración en el repositorio y ejecuta `eval` en CI.",
          "**Examinar una app.** Aplica los plugins de red teaming a una aplicación que tengas permiso de probar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Tropiezos documentados:**",
        items: [
          "`ECONNREFUSED` con Ollama en localhost suele ser un desajuste IPv4/IPv6; define `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "Dar por hecho que todo es local: un evaluador o generador de ataques alojado sigue recibiendo datos.",
          "“OpenAI API key is not set”: una comprobación calificada usa el evaluador por defecto; define el tuyo.",
          "Las claves de configuración de Ollama mal escritas se ignoran sin aviso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Una evaluación envía los prompts al proveedor que configures.** Con un modelo local, el fabricante afirma que las evaluaciones se ejecutan en local. Una API alojada recibe el texto probado.",
          "Los jueces son otros modelos: si usas uno alojado, las salidas también van allí. El [aviso de privacidad](https://www.promptfoo.dev/privacy/) dice que las entradas y salidas compartidas se guardan dos semanas en la ubicación compartida."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** desarrolladores que quieren pruebas de prompts repetibles en el repositorio y la CI.",
          "**Encaja:** quien compara un modelo local con uno alojado usando sus propios casos.",
          "**No encaja:** quien busque una app de clics; se trabaja con terminal y un archivo YAML.",
          "**Cuidado:** equipos que evitan herramientas propiedad de un proveedor de modelos o necesitan un servidor multiusuario sin comprar Enterprise."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[ChainForge](/es/power-local-llm/chainforge-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Flujos visuales para comparar prompts"
          },
          {
            "Aplicación": "[Langfuse](/es/power-local-llm/langfuse-review)",
            Plataformas: "Autoalojado",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Trazas y prompts de apps en marcha"
          },
          {
            "Aplicación": "[Agenta](/es/power-local-llm/agenta-review)",
            Plataformas: "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Agentes y prompts compartidos en equipo"
          },
          {
            "Aplicación": "[Kiln](/es/power-local-llm/kiln-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / mixta",
            "Diferencia principal": "App de escritorio para evaluaciones y fine-tuning"
          }
        ],
        note: "Comprueba las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Sigue siendo Promptfoo de código abierto tras el acuerdo con OpenAI?",
            a: "Sí. El repositorio indica que sigue siendo de código abierto con licencia MIT."
          },
          {
            q: "¿Puede ejecutarse el red teaming sin el servicio alojado por Promptfoo?",
            a: "Define `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` y configura tu propio generador. Algunos plugins requieren generación remota y entonces no crean pruebas; `--strict` señala plugins sin casos."
          },
          {
            q: "¿Dónde se guardan los resultados?",
            a: "La configuración, el historial y la caché están en la carpeta `.promptfoo` de tu directorio personal, que la desinstalación no borra."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Promptfoo es una opción sólida para quienes quieren pruebas de prompts como archivos junto al código y una comparación directa entre local y alojado. Con datos sensibles, apunta objetivo, evaluador y generador de ataques a modelos locales, desactiva generación remota, telemetría y compartición, y lee toda configuración antes de ejecutarla."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — web del proyecto",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — generación de ataques remota y local",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — qué contiene la telemetría",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — qué se sube al compartir",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — límites del servidor",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — modelos locales",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — instalación y versiones de Node",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — privacidad y conservación",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — anuncio de adquisición",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — modelo de seguridad",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — notas de la versión"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de ChainForge](/es/power-local-llm/chainforge-review) — comparación visual de prompts.",
          "[Análisis de Langfuse](/es/power-local-llm/langfuse-review) — observabilidad LLM autoalojada.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas de IA local."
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
    theme: "Overview & Reference",
    title: "Promptfoo Análise: compare modelos locais e hospedados",
    seoTitle: "Promptfoo Análise: compare modelos locais e hospedados",
    intro: "O Promptfoo é uma ferramenta de linha de comando e biblioteca sob licença MIT para testar prompts, comparar modelos e fazer red teaming de aplicações LLM. Esta análise aborda instalação, modelos locais, ajustes de privacidade e alternativas.",
    metaDescription: "Escreva seus casos de teste uma vez e compare Ollama e modelos hospedados lado a lado. Instalação, hardware, ajustes de privacidade e alternativas.",
    twitterDescription: "Escreva seus casos de teste uma vez e compare Ollama e modelos hospedados lado a lado. Instalação, hardware, ajustes de privacidade e alternativas.",
    audience: "Para desenvolvedores que testam prompts e apps de LLM, inclusive com modelos locais, e precisam saber quais etapas contatam servidores externos.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análise do Promptfoo",
    targetKeywords: [
      "análise promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "desativar telemetria promptfoo",
      "promptfoo código aberto",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Promptfoo executa o mesmo conjunto de casos de teste em modelos locais do Ollama e em modelos hospedados, lado a lado, para você ver quais respostas cumprem suas regras.** É uma ferramenta de linha de comando e uma biblioteca sob licença MIT. Com dados sensíveis, ative os ajustes abaixo para red teaming, telemetria e compartilhamento.",
    quickAnswerTop: {
      pt: {
        question: "O Promptfoo roda totalmente local?",
        answer: "As avaliações podem, com um modelo local como alvo e como avaliador. A geração de ataques pode usar um serviço hospedado pelo Promptfoo, por exemplo sem chave da OpenAI, e a telemetria fica ativa até você desativá-la.",
        bullets: [
          "Licença MIT; versão comunitária grátis.",
          "Funciona com Ollama.",
          "Segundo o desenvolvedor, agora faz parte da OpenAI."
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
        label: "Antes de instalar o Promptfoo",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Promptfoo?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Promptfoo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Recursos e modelos locais",
        anchor: "key-features"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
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
        label: "Para quem serve e para quem não",
        anchor: "who-should-use"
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
            text: "O Promptfoo é uma bancada de testes para IA: você descreve casos em um arquivo de configuração e ele pontua as respostas de modelos e prompts."
          },
          {
            type: "plain-terms",
            text: "Você lista prompts, modelos e o comportamento esperado, roda um comando e compara os resultados em uma tabela."
          }
        ],
        items: [
          "Destaque: um arquivo compara modelos locais e hospedados nos seus casos de teste.",
          "Interfaces: linha de comando, biblioteca Node e visualizador web local.",
          "Última versão: 0.128.0 (13 de dezembro de 2026).",
          "Preço: versão comunitária grátis; há também uma plataforma Enterprise paga."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou Promptfoo na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Promptfoo",
        content: "**Verifique estes quatro pontos se seus prompts são sensíveis.**",
        items: [
          "Red teaming: segundo a [documentação](https://www.promptfoo.dev/docs/red-team/configuration/), o roteamento depende de credenciais, login, configurações e plugin. Sem credenciais locais da OpenAI, o serviço hospedado pelo Promptfoo pode ser usado; `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` impede essas chamadas, e alguns plugins não geram testes.",
          "Telemetria: [ativa por padrão](https://www.promptfoo.dev/docs/configuration/telemetry/); com conta na configuração local inclui e-mail e ID de usuário, mas não prompts nem saídas. `PROMPTFOO_DISABLE_TELEMETRY=1` desativa.",
          "Compartilhamento: o [comando share](https://www.promptfoo.dev/docs/usage/sharing/) envia prompts, variáveis e saídas; `PROMPTFOO_DISABLE_SHARING=true` bloqueia.",
          "Configurações são código: segundo a [política de segurança](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md), scripts próprios rodam sem sandbox; não execute uma configuração que você não leu."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "O que é o Promptfoo?",
        content: [
          "**O Promptfoo passa as mesmas entradas por vários prompts ou modelos e confere cada resposta com as suas regras.** Ele também gera ataques para sondar falhas de segurança em uma aplicação de LLM.",
          "O código está em [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) sob licença MIT. No [anúncio](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), a empresa disse ter acordado a aquisição pela OpenAI e que o projeto continua aberto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A instalação é via Node.js; não há instalador para desktop.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "Opção": "npm",
            "Como obter": "npm install -g promptfoo"
          },
          {
            "Opção": "Sem instalar",
            "Como obter": "npx promptfoo@latest"
          },
          {
            "Opção": "Homebrew (Mac, Linux)",
            "Como obter": "brew install promptfoo"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "Opção": "Licença",
            "Como obter": "MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Aviso de privacidade](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "O [guia de instalação](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 ou superior na linha 22, 24.15.0 ou superior na linha 24, ou a versão 26 em diante."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Promptfoo",
        content: "**Você precisa do Node.js (Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) e, para testes locais, do Ollama em execução.**",
        numberedItems: [
          "Instale o [Ollama](https://ollama.com) e baixe um modelo, por exemplo `ollama pull llama3.3`.",
          "Crie um projeto com `npx promptfoo@latest init`.",
          "Em `promptfooconfig.yaml`, defina o provedor, por exemplo `ollama:chat:llama3.3`, e escreva prompts, variáveis e asserções.",
          "Rode os testes com `npx promptfoo@latest eval`.",
          "Abra a tabela de resultados com `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O Promptfoo não informa mínimos de RAM, disco ou sistema operacional.**",
        items: [
          "Ambiente: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "Modelos locais: a memória depende do modelo que você roda no Ollama, não do Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos e modelos locais",
        content: [
          "**Os testes são arquivos de configuração que podem ficar junto do seu código.**"
        ],
        items: [
          "Casos de teste declarativos com asserções e verificações pontuadas por modelo.",
          "Comparação de prompts e provedores no terminal ou no visualizador web.",
          "[Provedor Ollama](https://www.promptfoo.dev/docs/providers/ollama/) para chat, completion e embeddings, por exemplo ollama:chat:llama3.3.",
          "Plugins e estratégias de red teaming, além de rastros OpenTelemetry nos resultados.",
          "Um [servidor auto-hospedado](https://www.promptfoo.dev/docs/usage/self-hosting/) guarda e compartilha resultados; não tem autenticação embutida e não é recomendado para produção."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**O [provedor Ollama](https://www.promptfoo.dev/docs/providers/ollama/) cobre modelos de chat, completion e embeddings.**",
        items: [
          "`ollama:chat:<model>` para chat, `ollama:completion:<model>` para completion, `ollama:embeddings:<model>` para similaridade.",
          "O servidor padrão é `http://localhost:11434`; `OLLAMA_BASE_URL` altera.",
          "Verificações avaliadas por modelo precisam de um avaliador: defina um local em `defaultTest.options.provider`; caso contrário, um hospedado pode ser usado."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Escolher um modelo.** Declare dois modelos do Ollama e compare as respostas às mesmas perguntas.",
          "**Local contra hospedado.** Adicione um modelo hospedado ao lado do Ollama para ver onde o local fica atrás.",
          "**Pegar regressões.** Mantenha a configuração no repositório e rode `eval` no CI.",
          "**Testar um app.** Aplique os plugins de red teaming a uma aplicação que você tenha permissão para testar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Armadilhas documentadas:**",
        items: [
          "`ECONNREFUSED` com Ollama em localhost costuma ser conflito IPv4/IPv6; defina `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "Achar que tudo é local: um avaliador ou gerador de ataques hospedado continua recebendo dados.",
          "“OpenAI API key is not set”: uma verificação avaliada usa o avaliador padrão; defina o seu.",
          "Chaves de configuração do Ollama escritas errado são ignoradas sem aviso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Uma avaliação envia os prompts ao provedor que você configurar.** Com modelo local, o fabricante afirma que as avaliações rodam localmente. Uma API hospedada recebe o texto testado.",
          "Juízes são outros modelos: se um deles for hospedado, as saídas também vão para lá. O [aviso de privacidade](https://www.promptfoo.dev/privacy/) diz que entradas e saídas compartilhadas ficam duas semanas no local de compartilhamento."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não",
        items: [
          "**Serve:** desenvolvedores que querem testes de prompt repetíveis no repositório e na CI.",
          "**Serve:** quem compara um modelo local com um hospedado usando os próprios casos.",
          "**Não serve:** quem procura um app de cliques; o trabalho é em terminal e arquivo YAML.",
          "**Atenção:** equipes que evitam ferramentas de um fornecedor de modelos ou precisam de servidor multiusuário sem comprar o Enterprise."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[ChainForge](/pt/power-local-llm/chainforge-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Fluxos visuais para comparar prompts"
          },
          {
            Aplicativo: "[Langfuse](/pt/power-local-llm/langfuse-review)",
            Plataformas: "Auto-hospedado",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Rastros e prompts de apps em uso"
          },
          {
            Aplicativo: "[Agenta](/pt/power-local-llm/agenta-review)",
            Plataformas: "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Agentes e prompts compartilhados em equipe"
          },
          {
            Aplicativo: "[Kiln](/pt/power-local-llm/kiln-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / mista",
            "Principal diferença": "App de desktop para avaliações e fine-tuning"
          }
        ],
        note: "Confira os termos atuais em cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Promptfoo continua open source após o acordo com a OpenAI?",
            a: "Sim. O repositório informa que continua open source sob licença MIT."
          },
          {
            q: "O red teaming roda sem o serviço hospedado pelo Promptfoo?",
            a: "Defina `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` e configure seu próprio gerador. Alguns plugins exigem geração remota e então não criam testes; `--strict` aponta plugins sem casos."
          },
          {
            q: "Onde os resultados ficam?",
            a: "Configuração, histórico e cache ficam na pasta `.promptfoo` do seu diretório pessoal, que a desinstalação não remove."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Promptfoo é uma ótima escolha para quem quer testes de prompt como arquivos junto ao código e uma comparação direta entre local e hospedado. Com dados sensíveis, aponte alvo, avaliador e gerador de ataques para modelos locais, desative geração remota, telemetria e compartilhamento e leia qualquer configuração antes de executar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — site do projeto",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — geração de ataques remota e local",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — o que a telemetria contém",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — o que é enviado ao compartilhar",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — limites do servidor",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — modelos locais",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — instalação e versões do Node",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — privacidade e retenção",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — anúncio de aquisição",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — modelo de segurança",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — notas da versão"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do ChainForge](/pt/power-local-llm/chainforge-review) — comparação visual de prompts.",
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — observabilidade de LLM auto-hospedada.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas de IA local."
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
    theme: "Overview & Reference",
    title: "Promptfooレビュー：ローカルとクラウドのモデル比較",
    seoTitle: "Promptfooレビュー：ローカルとクラウドを比較",
    intro: "Promptfooは、プロンプトのテスト、モデル比較、LLMアプリのレッドチームを行うMITライセンスのコマンドラインツール兼ライブラリです。このレビューではセットアップ、ローカルモデル、プライバシー設定、代替ツールを扱います。",
    metaDescription: "テストケースを一度書けば、Ollamaとクラウドのモデルを並べて比較できます。セットアップ手順、必要な環境、プライバシー設定、代替ツールを解説。",
    twitterDescription: "テストケースを一度書けば、Ollamaとクラウドのモデルを並べて比較できます。セットアップ手順、必要な環境、プライバシー設定、代替ツールを解説。",
    audience: "ローカルモデルも使ってプロンプトやLLMアプリをテストし、どの処理が外部サーバーに接続するかを知りたい開発者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Promptfooレビュー",
    targetKeywords: [
      "promptfoo レビュー",
      "promptfoo ollama",
      "promptfoo レッドチーム ローカル",
      "promptfoo テレメトリ 無効化",
      "promptfoo オープンソース",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfooは、同じテストケースをローカルのOllamaモデルとクラウドのモデルに並べて実行し、どの回答が自分のルールを満たすかを確認できます。** MITライセンスのコマンドラインツール兼ライブラリです。機密データを扱う場合は、下記のレッドチーム、テレメトリ、共有の設定を行ってください。",
    quickAnswerTop: {
      ja: {
        question: "Promptfooは完全にローカルで動きますか？",
        answer: "対象モデルと採点モデルの両方がローカルなら、評価は手元で実行できます。攻撃文の生成は、OpenAIキーがない場合などにPromptfooのホスト型サービスを使うことがあり、テレメトリは無効にするまで有効です。",
        bullets: [
          "MITライセンス、無料のコミュニティ版があります。",
          "Ollamaに対応しています。",
          "開発元によると、現在はOpenAIの一部です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Promptfooをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Promptfooとは",
        anchor: "what-is-promptfoo"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Promptfooのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "機能とローカルモデル",
        anchor: "key-features"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人・向かない人",
        anchor: "who-should-use"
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
        label: "参考資料",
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
            text: "PromptfooはAI向けのテストツールで、設定ファイルにケースを書くと、モデルやプロンプトの回答を採点します。"
          },
          {
            type: "plain-terms",
            text: "プロンプト、モデル、期待する挙動を並べ、コマンドを1つ実行して表で比較します。"
          }
        ],
        items: [
          "特長：1つの設定ファイルで、ローカルとクラウドのモデルを自分のテストで比較できます。",
          "操作：コマンドライン、Nodeライブラリ、ローカルのWebビューアー。",
          "最新版：0.128.0（2026年12月13日）。",
          "価格：コミュニティ版は無料で、有料のEnterpriseプラットフォームもあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはPromptfooを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Promptfooをインストールする前に",
        content: "**機密性の高いプロンプトを扱うなら、次の4点を確認してください。**",
        items: [
          "レッドチーム：[ドキュメント](https://www.promptfoo.dev/docs/red-team/configuration/)によると、生成先は認証情報、ログイン、設定、プラグインで決まります。ローカルのOpenAI認証情報がないとPromptfooのホスト型サービスが使われることがあります。`PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true`でその呼び出しを止められますが、一部のプラグインはテストを生成しなくなります。",
          "テレメトリ：[既定で有効](https://www.promptfoo.dev/docs/configuration/telemetry/)です。ローカル設定にアカウント情報があるとメールとユーザーIDを含みますが、プロンプトや出力は含みません。`PROMPTFOO_DISABLE_TELEMETRY=1`で無効にできます。",
          "共有：[shareコマンド](https://www.promptfoo.dev/docs/usage/sharing/)はプロンプト、変数、出力をアップロードします。`PROMPTFOO_DISABLE_SHARING=true`で禁止できます。",
          "設定ファイルはコードです。[セキュリティポリシー](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)によると独自スクリプトはサンドボックスなしで実行されるため、読んでいない設定は実行しないでください。"
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "Promptfooとは",
        content: [
          "**Promptfooは同じ入力を複数のプロンプトやモデルに通し、各回答をルールで判定します。** LLMアプリの弱点を探る攻撃ケースも生成します。",
          "コードはMITライセンスで[promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)にあります。同社は[発表](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)で、OpenAIによる買収に合意し、オープンソースを継続すると述べています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Node.jsを使って導入します。デスクトップ用インストーラーはありません。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手方法": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "項目": "npm",
            "入手方法": "npm install -g promptfoo"
          },
          {
            "項目": "インストールせず実行",
            "入手方法": "npx promptfoo@latest"
          },
          {
            "項目": "Homebrew（Mac、Linux）",
            "入手方法": "brew install promptfoo"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[プライバシー通知](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "[インストールガイド](https://www.promptfoo.dev/docs/installation/)では、Node.jsは22系の22.22.2以上、24系の24.15.0以上、または26以降が必要です。"
      },
      setup: {
        id: "setup",
        title: "Promptfooのセットアップ手順",
        content: "**Node.js（Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+）と、ローカルテスト用の起動中のOllamaが必要です。**",
        numberedItems: [
          "[Ollama](https://ollama.com)を入れ、`ollama pull llama3.3`などでモデルを取得します。",
          "`npx promptfoo@latest init`でプロジェクトを作成します。",
          "`promptfooconfig.yaml`に`ollama:chat:llama3.3`などのプロバイダーと、プロンプト、変数、アサーションを書きます。",
          "`npx promptfoo@latest eval`でテストを実行します。",
          "`npx promptfoo@latest view`で結果の表を開きます。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作に必要なハードウェア",
        content: "**Promptfoo自体は、最低限のメモリ、ディスク、OSを示していません。**",
        items: [
          "実行環境：[Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/)。",
          "ローカルモデル：必要なメモリはOllamaで動かすモデルで決まり、Promptfooではありません。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能とローカルモデル",
        content: [
          "**テストは設定ファイルなので、コードと並べて管理できます。**"
        ],
        items: [
          "アサーションとモデル採点を使う宣言型テストケース。",
          "端末やWebビューアでのプロンプトと提供元の比較。",
          "[Ollamaプロバイダー](https://www.promptfoo.dev/docs/providers/ollama/)はチャット、補完、埋め込みに対応（例：ollama:chat:llama3.3）。",
          "レッドチーム用のプラグインと戦略、結果内のOpenTelemetryトレース。",
          "[セルフホストサーバー](https://www.promptfoo.dev/docs/usage/self-hosting/)で結果を保存・共有できますが、認証機能はなく、本番利用は推奨されていません。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**[Ollamaプロバイダー](https://www.promptfoo.dev/docs/providers/ollama/)はチャット、補完、埋め込みモデルに対応します。**",
        items: [
          "チャットは`ollama:chat:<model>`、補完は`ollama:completion:<model>`、類似度は`ollama:embeddings:<model>`です。",
          "既定のサーバーは`http://localhost:11434`で、`OLLAMA_BASE_URL`で変更できます。",
          "モデル採点には採点モデルが必要です。`defaultTest.options.provider`にローカルのものを指定しないと、クラウドの採点モデルが使われることがあります。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**主な使い方です。**",
        items: [
          "**モデル選び。** 2つのOllamaモデルを登録し、同じ質問への回答を比べます。",
          "**ローカルとクラウド。** Ollamaの隣にクラウドのモデルを置き、ローカルの弱点を確認します。",
          "**回帰の検出。** 設定をリポジトリに置き、CIで`eval`を実行します。",
          "**アプリの点検。** テストの許可があるアプリにレッドチームのプラグインを使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**ドキュメントにあるつまずきやすい点です。**",
        items: [
          "localhostのOllamaで`ECONNREFUSED`が出るのはIPv4/IPv6の不一致が多いです。`OLLAMA_BASE_URL=http://127.0.0.1:11434`を指定します。",
          "すべてローカルだと思い込まないこと。クラウドの採点や攻撃生成にはデータが送られます。",
          "「OpenAI API key is not set」は、モデル採点が既定の採点モデルを使っているためです。自分で指定します。",
          "Ollama設定のキー名を間違えると、警告なく無視されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**評価ではプロンプトが設定した提供元に送られます。** 開発元は、ローカルモデルなら評価はローカルで実行されると述べています。クラウドAPIはテスト文を受け取ります。",
          "採点役も別のモデルです。クラウドの評価モデルを使えば出力もそこへ送られます。[プライバシー通知](https://www.promptfoo.dev/privacy/)によると、共有した入出力は共有先に2週間保存されます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人・向かない人",
        items: [
          "**向いている：** 再現できるプロンプトテストをリポジトリとCIに置きたい開発者。",
          "**向いている：** 自分のケースでローカルモデルとクラウドモデルを比べたい人。",
          "**向かない：** クリック操作のアプリを探す人。端末とYAMLファイルで作業します。",
          "**注意：** モデル提供企業が所有するツールを避けるチームや、Enterprise版を買わずに複数人サーバーが必要な場合。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[ChainForge](/ja/power-local-llm/chainforge-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "プロンプト比較の視覚的フロー"
          },
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "稼働中アプリのトレースとプロンプト"
          },
          {
            "アプリ": "[Agenta](/ja/power-local-llm/agenta-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "チームで共有するエージェントとプロンプト"
          },
          {
            "アプリ": "[Kiln](/ja/power-local-llm/kiln-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "フリーミアム / 混在",
            "主な違い": "評価とファインチューニング用デスクトップアプリ"
          }
        ],
        note: "最新の条件は各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OpenAIとの合意後もPromptfooはオープンソースですか？",
            a: "はい。リポジトリによると、MITライセンスのオープンソースのままです。"
          },
          {
            q: "Promptfooのホスト型サービスなしでレッドチームできますか？",
            a: "`PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true`を設定し、自分の生成モデルを指定します。リモート生成が必須のプラグインはテストを作れません。`--strict`は0件のプラグインを知らせます。"
          },
          {
            q: "結果はどこに保存されますか？",
            a: "設定、評価履歴、キャッシュはホームディレクトリの`.promptfoo`フォルダーにあり、アンインストールしても残ります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "プロンプトのテストをコードと並ぶファイルで管理し、ローカルとクラウドを直接比べたい開発者に有力な選択肢です。機密データでは対象、採点、攻撃生成をローカルモデルに向け、リモート生成、テレメトリ、共有を無効にし、設定は実行前に必ず読んでください。"
      },
      sources: {
        id: "sources",
        title: "参考資料",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — 公式サイト",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — 攻撃文の外部生成とローカル生成",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — テレメトリの内容",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — 共有で送られる内容",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — サーバーの制限",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — ローカルモデル設定",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — 導入とNodeのバージョン",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — プライバシーと保存期間",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — 買収の発表",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — セキュリティモデル",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — リリースノート"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ChainForgeレビュー](/ja/power-local-llm/chainforge-review) — 視覚的なプロンプト比較。",
          "[Langfuseレビュー](/ja/power-local-llm/langfuse-review) — セルフホストできるLLM可観測性。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    theme: "Overview & Reference",
    title: "Promptfoo 评测：本地与云端模型并排比较",
    seoTitle: "Promptfoo 评测：本地与云端模型并排比较",
    intro: "Promptfoo 是一款 MIT 许可证的命令行工具兼程序库，用于测试提示词、比较模型以及对 LLM 应用做红队测试。本评测介绍安装、本地模型支持、隐私开关和替代工具。",
    metaDescription: "同一套测试用例写一次，即可让本地 Ollama 模型与云端模型并排对比，看哪些回答符合你的规则。本文介绍安装步骤、硬件要求、本地评分设置、隐私开关以及可替代的几款工具。",
    twitterDescription: "同一套测试用例写一次，即可让本地 Ollama 模型与云端模型并排对比，看哪些回答符合你的规则。本文介绍安装步骤、硬件要求、本地评分设置、隐私开关以及可替代的几款工具。",
    audience: "适合用本地模型等测试提示词和 LLM 应用、并想知道哪些步骤会连接外部服务器的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Promptfoo 评测",
    targetKeywords: [
      "promptfoo 评测",
      "promptfoo ollama",
      "promptfoo 红队 本地",
      "关闭 promptfoo 遥测",
      "promptfoo 开源",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo 用同一组测试用例并排运行本地 Ollama 模型和云端模型，让你看出哪些回答符合自己的规则。** 它是 MIT 许可证的命令行工具兼程序库。处理敏感数据时，请按下文设置红队、遥测和分享开关。",
    quickAnswerTop: {
      zh: {
        question: "Promptfoo 能完全在本地运行吗？",
        answer: "当被测模型和评分模型都是本地模型时，评测可以在本地完成。红队攻击生成可能使用 Promptfoo 托管的服务（例如没有 OpenAI 密钥时），遥测在关闭前处于开启状态。",
        bullets: [
          "MIT 许可证，社区版免费。",
          "支持 Ollama。",
          "开发者称其现已并入 OpenAI。"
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
        label: "安装 Promptfoo 之前",
        anchor: "before-you-install"
      },
      {
        label: "Promptfoo 是什么？",
        anchor: "what-is-promptfoo"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Promptfoo 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "功能与本地模型",
        anchor: "key-features"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合与不适合的人群",
        anchor: "who-should-use"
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
        label: "参考来源",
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
            text: "Promptfoo 是面向 AI 的测试工具：在配置文件中写好用例，它会为模型和提示词的回答评分。"
          },
          {
            type: "plain-terms",
            text: "列出提示词、模型和期望行为，运行一条命令，在表格中比较结果。"
          }
        ],
        items: [
          "亮点：一个配置文件即可用自己的用例比较本地与云端模型。",
          "界面：命令行、Node 库和本地网页查看器。",
          "最新版本：0.128.0（2026 年 12 月 13 日）。",
          "价格：社区版免费，另有付费 Enterprise 平台。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Promptfoo 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Promptfoo 之前",
        content: "**如果提示词涉及敏感信息，请检查这四点。**",
        items: [
          "红队：[文档](https://www.promptfoo.dev/docs/red-team/configuration/)称生成走向取决于凭据、登录、设置和插件。没有本地 OpenAI 凭据时可能使用 Promptfoo 托管服务；`PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` 可阻止这些调用，部分插件则不再生成用例。",
          "遥测：[默认开启](https://www.promptfoo.dev/docs/configuration/telemetry/)；本地配置含账户信息时会包含邮箱和用户 ID，但不含提示词或输出。用 `PROMPTFOO_DISABLE_TELEMETRY=1` 关闭。",
          "分享：[share 命令](https://www.promptfoo.dev/docs/usage/sharing/)会上传提示词、变量和输出；`PROMPTFOO_DISABLE_SHARING=true` 可禁止。",
          "配置即代码：[安全政策](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)称自定义脚本无沙箱运行，未读过的配置不要执行。"
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "Promptfoo 是什么？",
        content: [
          "**Promptfoo 把相同输入交给多个提示词或模型，并按你的规则检查每个回答。** 它还能生成攻击用例，探查 LLM 应用的安全弱点。",
          "代码以 MIT 许可发布在 [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)。公司在[公告](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)中表示已同意被 OpenAI 收购，项目继续开源。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**通过 Node.js 安装，没有桌面安装程序。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "项目": "npm",
            "获取方式": "npm install -g promptfoo"
          },
          {
            "项目": "免安装运行",
            "获取方式": "npx promptfoo@latest"
          },
          {
            "项目": "Homebrew（Mac、Linux）",
            "获取方式": "brew install promptfoo"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "项目": "许可证",
            "获取方式": "MIT"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[隐私声明](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "[安装指南](https://www.promptfoo.dev/docs/installation/)要求 Node.js 22 系列 22.22.2 及以上、24 系列 24.15.0 及以上，或 26 及更高版本。"
      },
      setup: {
        id: "setup",
        title: "Promptfoo 安装与设置步骤",
        content: "**需要 Node.js（Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+），本地测试还需运行中的 Ollama。**",
        numberedItems: [
          "安装 [Ollama](https://ollama.com) 并拉取模型，例如 `ollama pull llama3.3`。",
          "用 `npx promptfoo@latest init` 创建项目。",
          "在 `promptfooconfig.yaml` 中设置提供方，如 `ollama:chat:llama3.3`，并写入提示词、变量和断言。",
          "用 `npx promptfoo@latest eval` 运行测试。",
          "用 `npx promptfoo@latest view` 打开结果表。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**Promptfoo 本身未列出最低内存、磁盘或操作系统要求。**",
        items: [
          "运行环境：[Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/)。",
          "本地模型：内存需求由 Ollama 中运行的模型决定，而非 Promptfoo。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能与本地模型",
        content: [
          "**测试就是配置文件，可以和代码放在一起。**"
        ],
        items: [
          "声明式测试用例，支持断言和模型评分检查。",
          "在终端或网页查看器中对比提示词和提供方。",
          "[Ollama 提供方](https://www.promptfoo.dev/docs/providers/ollama/)支持对话、补全和嵌入模型，例如 ollama:chat:llama3.3。",
          "红队插件与策略，以及结果中的 OpenTelemetry 追踪。",
          "[自托管服务器](https://www.promptfoo.dev/docs/usage/self-hosting/)可保存和分享结果，但没有内置认证，不建议用于生产环境。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**[Ollama 提供方](https://www.promptfoo.dev/docs/providers/ollama/)支持对话、补全和嵌入模型。**",
        items: [
          "对话用 `ollama:chat:<model>`，补全用 `ollama:completion:<model>`，相似度用 `ollama:embeddings:<model>`。",
          "默认服务器为 `http://localhost:11434`，可用 `OLLAMA_BASE_URL` 修改。",
          "模型评分类检查需要评分模型：在 `defaultTest.options.provider` 指定本地模型，否则可能用到云端评分模型。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法：**",
        items: [
          "**选模型。** 登记两个 Ollama 模型，比较它们对同一问题的回答。",
          "**本地对比云端。** 在 Ollama 旁加一个云端模型，看本地模型差在哪里。",
          "**发现回退。** 把配置放进仓库，在 CI 中运行 `eval`。",
          "**检查应用。** 对你有权测试的应用使用红队插件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**文档记载的常见问题：**",
        items: [
          "连接本机 Ollama 出现 `ECONNREFUSED` 多为 IPv4/IPv6 不一致，设置 `OLLAMA_BASE_URL=http://127.0.0.1:11434`。",
          "以为一切都在本地：云端评分或攻击生成模型仍会收到数据。",
          "出现“OpenAI API key is not set”说明模型评分用了默认评分器，请自行指定。",
          "Ollama 配置键拼错会被静默忽略。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**评测会把提示词发送给你配置的提供方。** 厂商称使用本地模型时评测在本地运行。云端 API 会收到被测文本。",
          "评分者也是独立模型：如果使用云端评判模型，输出同样会发送过去。[隐私声明](https://www.promptfoo.dev/privacy/)称分享的输入和输出在分享位置保存两周。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合与不适合的人群",
        items: [
          "**适合：** 希望在代码仓库和 CI 中做可重复提示词测试的开发者。",
          "**适合：** 用自己的用例比较本地模型与云端模型的人。",
          "**不适合：** 想要点选式应用的人；需要使用终端和 YAML 文件。",
          "**注意：** 回避模型厂商旗下工具的团队，或不购买 Enterprise 却需要多人服务器的团队。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[ChainForge](/zh/power-local-llm/chainforge-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用可视化流程比较提示词"
          },
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "运行中应用的追踪与提示词"
          },
          {
            "应用": "[Agenta](/zh/power-local-llm/agenta-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "团队共享智能体与提示词"
          },
          {
            "应用": "[Kiln](/zh/power-local-llm/kiln-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / 混合",
            "主要区别": "用于评估和微调的桌面应用"
          }
        ],
        note: "请以各项目当前条款为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "并入 OpenAI 后 Promptfoo 还开源吗？",
            a: "是的。仓库说明它仍以 MIT 许可证开源。"
          },
          {
            q: "红队能不用 Promptfoo 托管服务吗？",
            a: "设置 `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` 并配置自己的生成模型。必须远程生成的插件将不产生用例；`--strict` 会标出零用例插件。"
          },
          {
            q: "结果保存在哪里？",
            a: "配置、评测历史和缓存位于主目录下的 `.promptfoo` 文件夹，卸载不会删除。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "对于希望把提示词测试作为文件与代码放在一起、并直接对比本地与云端模型的开发者，Promptfoo 是很好的选择。处理敏感数据时，请让被测、评分和攻击生成都指向本地模型，关闭远程生成、遥测和分享，运行前先读配置。"
      },
      sources: {
        id: "sources",
        title: "参考来源",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — 项目官网",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — 远程与本地攻击生成",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — 遥测内容",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — 分享时上传的数据",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — 服务器限制",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — 本地模型设置",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — 安装与 Node 版本",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — 隐私与保存期限",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — 收购公告",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — 安全模型",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — 版本说明"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[ChainForge 评测](/zh/power-local-llm/chainforge-review) — 可视化提示词对比。",
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 可自托管的 LLM 可观测性工具。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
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
    theme: "Overview & Reference",
    title: "مراجعة Promptfoo: قارن النماذج المحلية والسحابية",
    seoTitle: "مراجعة Promptfoo: قارن النماذج المحلية والسحابية",
    intro: "Promptfoo أداة سطر أوامر ومكتبة بترخيص MIT لاختبار الأوامر ومقارنة النماذج وفحص تطبيقات LLM بأسلوب الفريق الأحمر. تتناول هذه المراجعة الإعداد ودعم النماذج المحلية ومفاتيح الخصوصية والبدائل.",
    metaDescription: "اكتب حالات الاختبار مرة واحدة وقارن Ollama والنماذج السحابية جنبًا إلى جنب. خطوات الإعداد والعتاد وإعدادات الخصوصية والبدائل.",
    twitterDescription: "اكتب حالات الاختبار مرة واحدة وقارن Ollama والنماذج السحابية جنبًا إلى جنب. خطوات الإعداد والعتاد وإعدادات الخصوصية والبدائل.",
    audience: "للمطورين الذين يختبرون الأوامر وتطبيقات LLM، ومنها بالنماذج المحلية، ويريدون معرفة الخطوات التي تتصل بخوادم خارجية.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Promptfoo",
    targetKeywords: [
      "مراجعة promptfoo",
      "promptfoo ollama",
      "promptfoo فريق أحمر محلي",
      "تعطيل قياس promptfoo",
      "promptfoo مفتوح المصدر",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يشغّل Promptfoo مجموعة حالات الاختبار نفسها على نماذج Ollama المحلية والنماذج السحابية جنبًا إلى جنب، فترى أي الإجابات تستوفي قواعدك.** وهو أداة سطر أوامر ومكتبة بترخيص MIT. مع البيانات الحساسة اضبط المفاتيح أدناه للفريق الأحمر والقياس عن بُعد والمشاركة.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Promptfoo محليًا بالكامل؟",
        answer: "يمكن ذلك للتقييمات عندما يكون النموذج المستهدف والمقيِّم محليين. أما توليد الهجمات فقد يستخدم خدمة يستضيفها Promptfoo، مثلًا دون مفتاح OpenAI، والقياس عن بُعد مفعّل حتى توقفه.",
        bullets: [
          "ترخيص MIT ونسخة مجتمعية مجانية.",
          "يعمل مع Ollama.",
          "يقول المطوّر إنه بات جزءًا من OpenAI."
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
        label: "قبل تثبيت Promptfoo",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Promptfoo؟",
        anchor: "what-is-promptfoo"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد Promptfoo",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "الميزات والنماذج المحلية",
        anchor: "key-features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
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
        label: "لمن يناسب ولمن لا يناسب",
        anchor: "who-should-use"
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
        label: "قراءات ذات صلة",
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
            text: "Promptfoo أداة اختبار للذكاء الاصطناعي: تصف الحالات في ملف إعداد فيقيّم إجابات النماذج والأوامر."
          },
          {
            type: "plain-terms",
            text: "تسرد الأوامر والنماذج والسلوك المتوقع، وتشغّل أمرًا واحدًا، ثم تقارن النتائج في جدول."
          }
        ],
        items: [
          "الميزة البارزة: ملف إعداد واحد يقارن النماذج المحلية والسحابية على حالاتك.",
          "الواجهات: سطر الأوامر ومكتبة Node وعارض ويب محلي.",
          "أحدث إصدار: 0.128.0 (13 ديسمبر 2026).",
          "السعر: النسخة المجتمعية مجانية، وهناك منصة Enterprise مدفوعة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum Promptfoo عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Promptfoo",
        content: "**افحص هذه النقاط الأربع إذا كانت أوامرك حساسة.**",
        items: [
          "الفريق الأحمر: تقول [الوثائق](https://www.promptfoo.dev/docs/red-team/configuration/) إن التوجيه يعتمد على بيانات الاعتماد وتسجيل الدخول والإعدادات والإضافة. دون اعتماد OpenAI محلي قد تُستخدم خدمة Promptfoo المستضافة؛ ويمنع `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` هذه الطلبات، وعندها لا تولّد بعض الإضافات اختبارات.",
          "القياس عن بُعد: [مفعّل افتراضيًا](https://www.promptfoo.dev/docs/configuration/telemetry/)؛ ومع وجود حساب في الإعداد المحلي يتضمن بريدك ومعرّف المستخدم دون الأوامر أو المخرجات. أوقفه بـ `PROMPTFOO_DISABLE_TELEMETRY=1`.",
          "المشاركة: يرفع [أمر share](https://www.promptfoo.dev/docs/usage/sharing/) الأوامر والمتغيرات والمخرجات، ويمنعه `PROMPTFOO_DISABLE_SHARING=true`.",
          "ملفات الإعداد شيفرة: تقول [سياسة الأمان](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) إن البرامج النصية المخصصة تعمل دون عزل، فلا تشغّل إعدادًا لم تقرأه."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "ما هو Promptfoo؟",
        content: [
          "**يمرّر Promptfoo المدخلات نفسها عبر عدة أوامر أو نماذج ويفحص كل إجابة وفق قواعدك.** ويولّد أيضًا حالات هجوم لاستكشاف ثغرات تطبيق LLM.",
          "الشيفرة في [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) بترخيص MIT. وقالت الشركة في [إعلانها](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) إنها وافقت على استحواذ OpenAI وإن المشروع يبقى مفتوح المصدر."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت عبر Node.js، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "الخيار": "npm",
            "طريقة الحصول عليه": "npm install -g promptfoo"
          },
          {
            "الخيار": "دون تثبيت",
            "طريقة الحصول عليه": "npx promptfoo@latest"
          },
          {
            "الخيار": "Homebrew (Mac وLinux)",
            "طريقة الحصول عليه": "brew install promptfoo"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "الخيار": "الترخيص",
            "طريقة الحصول عليه": "MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[إشعار الخصوصية](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "يشترط [دليل التثبيت](https://www.promptfoo.dev/docs/installation/) إصدار Node.js 22.22.2 أو أحدث ضمن 22، أو 24.15.0 أو أحدث ضمن 24، أو 26 فما فوق."
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد Promptfoo",
        content: "**تحتاج إلى Node.js ‏(Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+) وإلى Ollama يعمل للاختبارات المحلية.**",
        numberedItems: [
          "ثبّت [Ollama](https://ollama.com) ونزّل نموذجًا، مثل `ollama pull llama3.3`.",
          "أنشئ مشروعًا بـ `npx promptfoo@latest init`.",
          "في `promptfooconfig.yaml` حدّد المزوّد مثل `ollama:chat:llama3.3` واكتب الأوامر والمتغيرات والتأكيدات.",
          "شغّل الاختبارات بـ `npx promptfoo@latest eval`.",
          "افتح جدول النتائج بـ `npx promptfoo@latest view`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**لا يذكر Promptfoo نفسه حدًا أدنى للذاكرة أو القرص أو نظام التشغيل.**",
        items: [
          "بيئة التشغيل: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "النماذج المحلية: تحددها ذاكرة النموذج الذي تشغّله في Ollama لا Promptfoo."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات والنماذج المحلية",
        content: [
          "**الاختبارات ملفات إعداد يمكن أن تبقى بجوار شيفرتك.**"
        ],
        items: [
          "حالات اختبار تصريحية مع شروط تحقق وفحوص يقيّمها نموذج.",
          "مقارنة الأوامر والمزوّدين في الطرفية أو عارض الويب.",
          "[مزوّد Ollama](https://www.promptfoo.dev/docs/providers/ollama/) لنماذج المحادثة والإكمال والتضمين، مثل ollama:chat:llama3.3.",
          "إضافات واستراتيجيات للفريق الأحمر، وآثار OpenTelemetry داخل النتائج.",
          "[خادم مستضاف ذاتيًا](https://www.promptfoo.dev/docs/usage/self-hosting/) يحفظ النتائج ويشاركها، دون مصادقة مدمجة ولا يُنصح به للإنتاج."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يغطي [مزوّد Ollama](https://www.promptfoo.dev/docs/providers/ollama/) نماذج المحادثة والإكمال والتضمين.**",
        items: [
          "`ollama:chat:<model>` للمحادثة و`ollama:completion:<model>` للإكمال و`ollama:embeddings:<model>` للتشابه.",
          "الخادم الافتراضي `http://localhost:11434` ويغيّره `OLLAMA_BASE_URL`.",
          "الفحوص التي يقيّمها نموذج تحتاج مقيِّمًا: عيّن محليًا تحت `defaultTest.options.provider` وإلا فقد يُستخدم مقيِّم سحابي."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استخدامات شائعة:**",
        items: [
          "**اختيار نموذج.** سجّل نموذجي Ollama وقارن إجاباتهما عن الأسئلة نفسها.",
          "**محلي مقابل سحابي.** أضف نموذجًا سحابيًا بجوار Ollama لترى أين يقصّر المحلي.",
          "**كشف التراجع.** احفظ الإعداد في المستودع وشغّل `eval` في CI.",
          "**فحص تطبيق.** طبّق إضافات الفريق الأحمر على تطبيق يُسمح لك باختباره."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**عثرات موثّقة:**",
        items: [
          "خطأ `ECONNREFUSED` مع Ollama على localhost يكون غالبًا تعارض IPv4/IPv6؛ عيّن `OLLAMA_BASE_URL=http://127.0.0.1:11434`.",
          "افتراض أن كل شيء محلي: المقيِّم أو مولّد الهجمات السحابي يظل يتلقى البيانات.",
          "رسالة “OpenAI API key is not set” تعني أن فحصًا يستخدم المقيِّم الافتراضي، فعيّن مقيِّمك.",
          "مفاتيح إعداد Ollama المكتوبة خطأً تُهمَل بصمت."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يرسل التقييم الأوامر إلى المزوّد الذي تضبطه.** ومع نموذج محلي يذكر المطوّر أن التقييمات تعمل محليًا. أما الواجهة المستضافة فتتلقى النص المختبَر.",
          "المقيِّمون نماذج مستقلة، فإن استخدمت نموذج تحكيم مستضافًا وصلته المخرجات أيضًا. ويذكر [إشعار الخصوصية](https://www.promptfoo.dev/privacy/) أن المدخلات والمخرجات المشارَكة تُحفظ أسبوعين في موقع المشاركة."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**مناسب:** للمطورين الذين يريدون اختبارات أوامر قابلة للتكرار في المستودع وخط CI.",
          "**مناسب:** لمن يقارن نموذجًا محليًا بآخر مستضاف على حالاته الخاصة.",
          "**غير مناسب:** لمن يبحث عن تطبيق بالنقر، فالعمل في الطرفية وملف YAML.",
          "**تنبيه:** للفرق التي تتجنب أدوات يملكها مزوّد نماذج، أو تحتاج خادمًا متعدد المستخدمين دون شراء Enterprise."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[ChainForge](/ar/power-local-llm/chainforge-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مسارات مرئية لمقارنة الأوامر"
          },
          {
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "مستضاف ذاتيًا",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "آثار وأوامر التطبيقات العاملة"
          },
          {
            "التطبيق": "[Agenta](/ar/power-local-llm/agenta-review)",
            "المنصات": "مستضاف ذاتيًا، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "وكلاء وأوامر مشتركة للفرق"
          },
          {
            "التطبيق": "[Kiln](/ar/power-local-llm/kiln-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني جزئيًا / مختلط",
            "الفرق الرئيسي": "تطبيق مكتبي للتقييم والضبط الدقيق"
          }
        ],
        note: "تحقق من الشروط الحالية لدى كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يبقى Promptfoo مفتوح المصدر بعد اتفاق OpenAI؟",
            a: "نعم. يذكر المستودع أنه يبقى مفتوح المصدر بترخيص MIT."
          },
          {
            q: "هل يعمل الفريق الأحمر دون خدمة Promptfoo المستضافة؟",
            a: "عيّن `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true` واضبط مولّدك الخاص. بعض الإضافات تتطلب توليدًا عن بُعد فلا تنتج اختبارات، و`--strict` يبلّغ عن الإضافات الخالية."
          },
          {
            q: "أين تُحفظ النتائج؟",
            a: "الإعدادات وسجل التقييم والذاكرة المؤقتة في مجلد `.promptfoo` بدليلك الرئيسي، ولا يحذفه إلغاء التثبيت."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Promptfoo خيار قوي للمطوّرين الذين يريدون اختبارات الأوامر ملفاتٍ بجوار الشيفرة ومقارنة مباشرة بين المحلي والسحابي. مع البيانات الحساسة وجّه النموذج المستهدف والمقيِّم ومولّد الهجمات إلى نماذج محلية، وأوقف التوليد عن بُعد والقياس والمشاركة، واقرأ أي إعداد قبل تشغيله."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — موقع المشروع",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — توليد الهجمات البعيد والمحلي",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — محتوى القياس",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — ما يُرفع عند المشاركة",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — حدود الخادم",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — إعداد النماذج المحلية",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — التثبيت وإصدارات Node",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — الخصوصية ومدة الحفظ",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — إعلان الاستحواذ",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — نموذج الأمان",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — ملاحظات الإصدار"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة ChainForge](/ar/power-local-llm/chainforge-review) — مقارنة مرئية للأوامر.",
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — مراقبة LLM باستضافة ذاتية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Overview & Reference",
    title: "Promptfoo 리뷰: 로컬·클라우드 모델 나란히 비교",
    seoTitle: "Promptfoo 리뷰: 로컬·클라우드 모델 나란히 비교",
    intro: "Promptfoo는 프롬프트 테스트, 모델 비교, LLM 앱 레드팀을 위한 MIT 라이선스 명령줄 도구이자 라이브러리입니다. 이 리뷰는 설치, 로컬 모델 지원, 개인정보 설정, 대안을 다룹니다.",
    metaDescription: "테스트 케이스를 한 번 작성해 Ollama와 클라우드 모델을 나란히 비교합니다. 설치 단계, 하드웨어, 개인정보 설정, 대안 도구를 정리했습니다.",
    twitterDescription: "테스트 케이스를 한 번 작성해 Ollama와 클라우드 모델을 나란히 비교합니다. 설치 단계, 하드웨어, 개인정보 설정, 대안 도구를 정리했습니다.",
    audience: "로컬 모델 등으로 프롬프트와 LLM 앱을 테스트하면서 어떤 단계가 외부 서버에 접속하는지 알아야 하는 개발자를 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Promptfoo 리뷰",
    targetKeywords: [
      "promptfoo 리뷰",
      "promptfoo ollama",
      "promptfoo 레드팀 로컬",
      "promptfoo 텔레메트리 끄기",
      "promptfoo 오픈소스",
      "promptfoo openai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Promptfoo는 같은 테스트 케이스를 로컬 Ollama 모델과 클라우드 모델에 나란히 실행해, 어떤 답이 내 규칙을 통과하는지 보여 줍니다.** MIT 라이선스의 명령줄 도구이자 라이브러리입니다. 민감한 데이터라면 아래의 레드팀, 원격 측정, 공유 설정을 적용하십시오.",
    quickAnswerTop: {
      ko: {
        question: "Promptfoo는 완전히 로컬에서 실행됩니까?",
        answer: "대상 모델과 채점 모델이 모두 로컬이면 평가는 로컬에서 할 수 있습니다. 공격 생성은 OpenAI 키가 없는 경우처럼 Promptfoo 호스팅 서비스를 쓸 수 있고, 원격 측정은 끄기 전까지 켜져 있습니다.",
        bullets: [
          "MIT 라이선스, 커뮤니티 버전은 무료입니다.",
          "Ollama와 함께 동작합니다.",
          "개발사에 따르면 현재 OpenAI의 일부입니다."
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
        label: "Promptfoo 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Promptfoo란 무엇입니까?",
        anchor: "what-is-promptfoo"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Promptfoo 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "기능과 로컬 모델",
        anchor: "key-features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사람과 그렇지 않은 사람",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "Promptfoo는 AI용 테스트 도구로, 설정 파일에 사례를 적으면 모델과 프롬프트의 답변을 채점합니다."
          },
          {
            type: "plain-terms",
            text: "프롬프트, 모델, 기대 동작을 나열하고 명령 하나를 실행해 표로 결과를 비교합니다."
          }
        ],
        items: [
          "특징: 설정 파일 하나로 로컬 모델과 클라우드 모델을 내 케이스로 비교합니다.",
          "인터페이스: 명령줄, Node 라이브러리, 로컬 웹 뷰어.",
          "최신 버전: 0.128.0(2026년 12월 13일).",
          "가격: 커뮤니티 버전은 무료이며 유료 Enterprise 플랫폼이 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Promptfoo 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Promptfoo 설치 전에",
        content: "**프롬프트가 민감하다면 다음 네 가지를 확인하십시오.**",
        items: [
          "레드팀: [문서](https://www.promptfoo.dev/docs/red-team/configuration/)에 따르면 생성 경로는 자격 증명, 로그인, 설정, 플러그인에 따라 달라집니다. 로컬 OpenAI 자격 증명이 없으면 Promptfoo 호스팅 서비스가 쓰일 수 있고, `PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true`로 호출을 막으면 일부 플러그인은 테스트를 만들지 않습니다.",
          "원격 측정: [기본적으로 켜져](https://www.promptfoo.dev/docs/configuration/telemetry/) 있으며, 로컬 설정에 계정 정보가 있으면 이메일과 사용자 ID가 포함되지만 프롬프트와 출력은 포함되지 않습니다. `PROMPTFOO_DISABLE_TELEMETRY=1`로 끕니다.",
          "공유: [share 명령](https://www.promptfoo.dev/docs/usage/sharing/)은 프롬프트, 변수, 출력을 업로드하며 `PROMPTFOO_DISABLE_SHARING=true`로 막습니다.",
          "설정 파일은 코드입니다. [보안 정책](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)에 따르면 사용자 스크립트는 샌드박스 없이 실행되므로 읽지 않은 설정은 실행하지 마십시오."
        ]
      },
      overview: {
        id: "what-is-promptfoo",
        title: "Promptfoo란 무엇입니까?",
        content: [
          "**Promptfoo는 같은 입력을 여러 프롬프트나 모델에 넣고 각 답변을 규칙에 따라 검사합니다.** LLM 애플리케이션의 보안 약점을 찾는 공격 사례도 생성합니다.",
          "코드는 MIT 라이선스로 [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)에 있습니다. 회사는 [발표](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)에서 OpenAI의 인수에 동의했으며 프로젝트는 오픈소스로 유지된다고 밝혔습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Node.js로 설치하며 데스크톱 설치 파일은 없습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "받는 방법": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "항목": "npm",
            "받는 방법": "npm install -g promptfoo"
          },
          {
            "항목": "설치 없이 실행",
            "받는 방법": "npx promptfoo@latest"
          },
          {
            "항목": "Homebrew (Mac, Linux)",
            "받는 방법": "brew install promptfoo"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[개인정보 고지](https://www.promptfoo.dev/privacy/)"
          }
        ],
        note: "[설치 안내](https://www.promptfoo.dev/docs/installation/)에 따르면 Node.js 22 계열은 22.22.2 이상, 24 계열은 24.15.0 이상, 또는 26 이상이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "Promptfoo 설정 방법",
        content: "**Node.js(Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+)와 로컬 테스트용 실행 중인 Ollama가 필요합니다.**",
        numberedItems: [
          "[Ollama](https://ollama.com)를 설치하고 `ollama pull llama3.3`처럼 모델을 받습니다.",
          "`npx promptfoo@latest init`로 프로젝트를 만듭니다.",
          "`promptfooconfig.yaml`에 `ollama:chat:llama3.3` 같은 프로바이더와 프롬프트, 변수, 검증 조건을 적습니다.",
          "`npx promptfoo@latest eval`로 테스트를 실행합니다.",
          "`npx promptfoo@latest view`로 결과 표를 엽니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**Promptfoo 자체는 최소 RAM, 디스크, 운영체제를 명시하지 않습니다.**",
        items: [
          "실행 환경: [Node.js 22.22.2+ (22.x), 24.15.0+ (24.x), 26+](https://www.promptfoo.dev/docs/installation/).",
          "로컬 모델: 필요한 메모리는 Promptfoo가 아니라 Ollama에서 돌리는 모델이 결정합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능과 로컬 모델",
        content: [
          "**테스트는 설정 파일이므로 코드와 함께 관리할 수 있습니다.**"
        ],
        items: [
          "단언과 모델 채점 검사를 쓰는 선언형 테스트 사례.",
          "터미널이나 웹 뷰어에서 프롬프트와 제공자 비교.",
          "[Ollama 제공자](https://www.promptfoo.dev/docs/providers/ollama/)는 채팅, 완성, 임베딩 모델을 지원합니다(예: ollama:chat:llama3.3).",
          "레드팀 플러그인과 전략, 결과 안의 OpenTelemetry 추적.",
          "[셀프 호스팅 서버](https://www.promptfoo.dev/docs/usage/self-hosting/)로 결과를 저장·공유할 수 있지만 내장 인증이 없고 운영 환경에는 권장되지 않습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**[Ollama 프로바이더](https://www.promptfoo.dev/docs/providers/ollama/)는 채팅, 완성, 임베딩 모델을 지원합니다.**",
        items: [
          "채팅은 `ollama:chat:<model>`, 완성은 `ollama:completion:<model>`, 유사도는 `ollama:embeddings:<model>`입니다.",
          "기본 서버는 `http://localhost:11434`이며 `OLLAMA_BASE_URL`로 바꿉니다.",
          "모델 채점 검사에는 채점 모델이 필요합니다. `defaultTest.options.provider`에 로컬 모델을 지정하지 않으면 클라우드 채점 모델이 쓰일 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**주요 사용법:**",
        items: [
          "**모델 선택.** Ollama 모델 두 개를 등록해 같은 질문의 답을 비교합니다.",
          "**로컬 대 클라우드.** Ollama 옆에 클라우드 모델을 두고 로컬 모델의 부족한 점을 확인합니다.",
          "**회귀 감지.** 설정을 저장소에 두고 CI에서 `eval`을 실행합니다.",
          "**앱 점검.** 테스트 권한이 있는 앱에 레드팀 플러그인을 적용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**문서에 나온 흔한 문제:**",
        items: [
          "localhost의 Ollama에서 `ECONNREFUSED`가 나면 대개 IPv4/IPv6 불일치이므로 `OLLAMA_BASE_URL=http://127.0.0.1:11434`를 지정합니다.",
          "모두 로컬이라고 가정하기: 클라우드 채점이나 공격 생성 모델은 데이터를 받습니다.",
          "“OpenAI API key is not set”은 채점 검사가 기본 채점 모델을 쓴다는 뜻이므로 직접 지정하십시오.",
          "Ollama 설정 키를 잘못 쓰면 알림 없이 무시됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**평가는 설정한 제공자에게 프롬프트를 보냅니다.** 개발사는 로컬 모델이면 평가가 로컬에서 실행된다고 밝힙니다. 호스팅 API는 테스트 문장을 받습니다.",
          "채점자는 별도 모델입니다. 호스팅 평가 모델을 쓰면 출력도 그곳으로 전송됩니다. [개인정보 고지](https://www.promptfoo.dev/privacy/)에 따르면 공유한 입력과 출력은 공유 위치에 2주간 저장됩니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사람과 그렇지 않은 사람",
        items: [
          "**적합:** 저장소와 CI에서 반복 가능한 프롬프트 테스트를 원하는 개발자.",
          "**적합:** 자신의 사례로 로컬 모델과 호스팅 모델을 비교하려는 사람.",
          "**부적합:** 클릭식 앱을 찾는 사람. 터미널과 YAML 파일로 작업합니다.",
          "**주의:** 모델 업체가 소유한 도구를 피하거나 Enterprise 없이 다중 사용자 서버가 필요한 팀."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[ChainForge](/ko/power-local-llm/chainforge-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "프롬프트를 비교하는 시각적 흐름"
          },
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "셀프 호스팅",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "실행 중인 앱의 추적과 프롬프트"
          },
          {
            "앱": "[Agenta](/ko/power-local-llm/agenta-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "팀이 공유하는 에이전트와 프롬프트"
          },
          {
            "앱": "[Kiln](/ko/power-local-llm/kiln-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / 혼합",
            "주요 차이": "평가와 파인튜닝용 데스크톱 앱"
          }
        ],
        note: "최신 조건은 각 프로젝트에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OpenAI 합의 이후에도 Promptfoo는 오픈 소스입니까?",
            a: "그렇습니다. 저장소에 따르면 MIT 라이선스 오픈 소스로 유지됩니다."
          },
          {
            q: "Promptfoo 호스팅 서비스 없이 레드팀을 돌릴 수 있습니까?",
            a: "`PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true`를 설정하고 자체 생성 모델을 지정하십시오. 원격 생성이 필수인 플러그인은 테스트를 만들지 않으며 `--strict`가 0건 플러그인을 알립니다."
          },
          {
            q: "결과는 어디에 저장됩니까?",
            a: "설정, 평가 이력, 캐시는 홈 디렉터리의 `.promptfoo` 폴더에 있으며 제거해도 남습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "프롬프트 테스트를 코드 옆 파일로 관리하고 로컬과 클라우드를 직접 비교하려는 개발자에게 좋은 선택입니다. 민감한 데이터라면 대상, 채점, 공격 생성을 로컬 모델로 지정하고 원격 생성, 원격 측정, 공유를 끄며 설정은 실행 전에 읽으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Promptfoo](https://www.promptfoo.dev/) — 프로젝트 웹사이트",
          "[Red team configuration](https://www.promptfoo.dev/docs/red-team/configuration/) — 원격 및 로컬 공격 생성",
          "[Telemetry](https://www.promptfoo.dev/docs/configuration/telemetry/) — 텔레메트리 내용",
          "[Sharing](https://www.promptfoo.dev/docs/usage/sharing/) — 공유 시 업로드 항목",
          "[Self-hosting](https://www.promptfoo.dev/docs/usage/self-hosting/) — 서버의 한계",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) — 로컬 모델 설정",
          "[Installation](https://www.promptfoo.dev/docs/installation/) — 설치와 Node 버전",
          "[Privacy notice](https://www.promptfoo.dev/privacy/) — 개인정보와 보관 기간",
          "[Promptfoo is joining OpenAI](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) — 인수 발표",
          "[SECURITY.md](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) — 보안 모델",
          "[Release 0.128.0](https://github.com/promptfoo/promptfoo/releases/tag/0.128.0) — 릴리스 노트"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[ChainForge 리뷰](/ko/power-local-llm/chainforge-review) — 시각적 프롬프트 비교.",
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 셀프 호스팅 LLM 관측 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
