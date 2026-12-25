// Promptfoo review — added 2026-12-25. Facts and sources: docs/name-search-facts/promptfoo.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://www.promptfoo.dev",
    "nugget": {
      "angle": "red teaming uses a remote service by default",
      "fact": "The red-team documentation says Promptfoo uses a remote service to generate adversarial inputs by default; PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true turns it off.",
      "sourceUrl": "https://www.promptfoo.dev/docs/red-team/configuration/",
      "readDate": "2026-12-25"
    },
    "title": "Promptfoo Red Teaming Uses a Remote Service by Default",
    "seoTitle": "Promptfoo Red Teaming Uses a Remote Service by Default",
    "intro": "Promptfoo is an MIT-licensed command-line tool and library for testing prompts, comparing models and red-teaming LLM applications. This review is based on the project site, its documentation and privacy notice and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested Promptfoo.",
    "metaDescription": "Promptfoo evals can use local models, but red-team attacks come from a remote service unless you switch it off. What else leaves your machine.",
    "twitterDescription": "Promptfoo evals can use local models, but red-team attacks come from a remote service unless you switch it off. What else leaves your machine.",
    "audience": "Developers who want to test prompts and LLM apps, possibly with local models, and need to know which steps contact outside servers.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Promptfoo Review",
    "targetKeywords": [
      "promptfoo review",
      "promptfoo ollama",
      "promptfoo red team local",
      "promptfoo telemetry disable",
      "is promptfoo open source",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo tests prompts and LLM apps from your terminal, including with local models.** **Its red-team feature asks a remote service to write the attacks unless you turn that off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Promptfoo run fully locally?",
        "answer": "It can for evals against a local model. Red-team generation is remote by default, and telemetry is on until you disable it.",
        "bullets": [
          "MIT licensed; free community use.",
          "Works with Ollama.",
          "Part of OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Promptfoo",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Promptfoo?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features and Local Models",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It, and Who Should Not",
        "anchor": "who-should-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo is a test runner for AI: you write cases in a config file and it scores how models and prompts answer them."
          },
          {
            "type": "plain-terms",
            "text": "You list prompts, models and expected behaviour, run one command and compare the results in a table."
          }
        ],
        "items": [
          "Maintenance: version 0.128.0 was released on 13 December 2026, so no stale-project warning applies.",
          "Owner: the company announced that OpenAI agreed to acquire it; the site now says it is part of OpenAI.",
          "Interfaces: command line, Node library and a local web viewer.",
          "Paid side: an Enterprise platform alongside the free community version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; test quality and attack coverage were not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Promptfoo",
        "content": "**Check these four points if your prompts are sensitive.**",
        "items": [
          "Red teaming: the [documentation](https://www.promptfoo.dev/docs/red-team/configuration/) says a remote service generates adversarial inputs by default. Set PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true for local generation, which the maker says is generally weaker.",
          "Telemetry: [on by default](https://www.promptfoo.dev/docs/configuration/telemetry/); it includes your email and user ID if the local config holds account details, but not prompts or outputs. PROMPTFOO_DISABLE_TELEMETRY=1 disables it.",
          "Sharing: the [share command](https://www.promptfoo.dev/docs/usage/sharing/) uploads prompts, variables and outputs; PROMPTFOO_DISABLE_SHARING=true blocks it.",
          "Configs are code: the [security policy](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) says custom scripts run unsandboxed, so do not run a config you have not read."
        ],
        "note": "These settings come from the documentation and were not verified by inspecting traffic."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "What Is Promptfoo?",
        "content": [
          "**Promptfoo runs the same inputs through several prompts or models and checks each answer against your rules.** It also generates attack cases to probe an LLM application for security weaknesses.",
          "The code is at [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo), MIT licensed. In its [announcement](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) the company said it had agreed to be acquired by OpenAI and that the project stays open source."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it with Node.js; there is no desktop installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "Option": "npm",
            "How to get it": "npm install -g promptfoo"
          },
          {
            "Option": "Without installing",
            "How to get it": "npx promptfoo@latest"
          },
          {
            "Option": "Homebrew (Mac, Linux)",
            "How to get it": "brew install promptfoo"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "Option": "License",
            "How to get it": "MIT"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy notice](https://www.promptfoo.dev/privacy/)"
          }
        ],
        "note": "The [installation guide](https://www.promptfoo.dev/docs/installation/) requires Node.js 22.22.2 or newer in the 22 line, 24.15.0 or newer in the 24 line, or 26 and later."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**The list below comes from the documentation.**"
        ],
        "items": [
          "Declarative test cases with assertions and model-graded checks.",
          "Side-by-side comparison of prompts and providers, in the terminal or a web viewer.",
          "[Ollama provider](https://www.promptfoo.dev/docs/providers/ollama/) for chat, completion and embedding models, for example ollama:chat:llama3.3.",
          "Red-team plugins and strategies, plus OpenTelemetry traces inside eval results.",
          "A [self-hosted server](https://www.promptfoo.dev/docs/usage/self-hosting/) stores and shares results; it has no built-in authentication and is not recommended for production."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**An eval sends prompts to whichever provider you configure.** With a local model, the maker states that evals run locally. Hosted model APIs receive the text you test.",
          "Graders are separate models: if a check uses a hosted grader, outputs go there too. The [privacy notice](https://www.promptfoo.dev/privacy/) says shared inputs and outputs are stored at the shared location for two weeks."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Statements are taken from the maker; PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It, and Who Should Not",
        "items": [
          "**Good fit:** developers who want repeatable prompt tests in a repository and CI pipeline.",
          "**Good fit:** people comparing a local model with a hosted one on their own cases.",
          "**Think twice:** anyone who needs a point-and-click app; setup is a terminal and a YAML file.",
          "**Think twice:** teams that avoid tools owned by a model vendor, or need a multi-user server without buying the Enterprise product."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[ChainForge](/power-local-llm/chainforge-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Visual flows for comparing prompts"
          },
          {
            "App": "[Langfuse](/power-local-llm/langfuse-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Traces and prompts from running apps"
          },
          {
            "App": "[Agenta](/power-local-llm/agenta-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Shared agents and prompts for teams"
          },
          {
            "App": "[Kiln](/power-local-llm/kiln-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / mixed",
            "Key difference": "Desktop app for evals and fine-tuning"
          }
        ],
        "note": "Check current terms on each project; none was tested against Promptfoo."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Promptfoo still open source after the OpenAI deal?",
            "a": "Yes. The announcement and the repository state that it remains open source under the MIT license."
          },
          {
            "q": "Can the red team run without any remote service?",
            "a": "The documentation offers the environment variable for local generation and says some plugins require remote generation, so those produce no tests when it is off."
          },
          {
            "q": "Where are results stored?",
            "a": "Configuration, eval history and cache sit in the .promptfoo folder in your home directory, which uninstalling does not remove."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Promptfoo is a strong candidate for developers who want prompt tests as files next to their code. For sensitive material, point both the target and the grader at local models, switch off remote red-team generation, telemetry and sharing, and read any config before running it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ChainForge Review](/power-local-llm/chainforge-review) — visual prompt comparison.",
          "[Langfuse Review](/power-local-llm/langfuse-review) — LLM observability you can self-host.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Promptfoo Red Teaming Uses a Remote Service by Default",
      "description": "Promptfoo evals can use local models, but red-team attacks come from a remote service unless you switch it off. What else leaves your machine.",
      "url": "https://www.promptquorum.com/power-local-llm/promptfoo-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who test prompts and LLM apps from the command line"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Promptfoo",
          "url": "https://www.promptfoo.dev",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.128.0"
        },
        {
          "@type": "Thing",
          "name": "LLM evaluation"
        },
        {
          "@type": "Thing",
          "name": "LLM red teaming"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/promptfoo-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Promptfoo Review",
          "item": "https://www.promptquorum.com/power-local-llm/promptfoo-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo: Red Teaming nutzt standardmäßig Server",
    "seoTitle": "Promptfoo: Red Teaming nutzt standardmäßig Server",
    "intro": "Promptfoo ist ein MIT-lizenziertes Kommandozeilenwerkzeug samt Bibliothek, mit dem Sie Prompts testen, Modelle vergleichen und LLM-Anwendungen auf Schwachstellen prüfen. Dieser Testbericht stützt sich auf Projektseite, Dokumentation, Datenschutzhinweise und GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Promptfoo nicht installiert oder getestet.",
    "metaDescription": "Promptfoo-Evals laufen lokal, doch Angriffstests erzeugt standardmäßig ein externer Dienst. Was sonst Ihren Rechner verlässt und abschaltbar ist.",
    "twitterDescription": "Promptfoo-Evals laufen lokal, doch Angriffstests erzeugt standardmäßig ein externer Dienst. Was sonst Ihren Rechner verlässt und abschaltbar ist.",
    "audience": "Für Entwickler, die Prompts und LLM-Apps auch mit lokalen Modellen testen und wissen müssen, welche Schritte externe Server kontaktieren.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Promptfoo Test",
    "targetKeywords": [
      "promptfoo test",
      "promptfoo ollama",
      "promptfoo red teaming lokal",
      "promptfoo telemetrie abschalten",
      "promptfoo open source",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo testet Prompts und LLM-Apps im Terminal, auch mit lokalen Modellen.** **Beim Red Teaming schreibt jedoch ein externer Dienst die Angriffe, solange Sie das nicht abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Promptfoo vollständig lokal?",
        "answer": "Bei Evals gegen ein lokales Modell ist das möglich. Die Red-Team-Erzeugung läuft standardmäßig extern, und Telemetrie ist bis zum Abschalten aktiv.",
        "bullets": [
          "MIT-Lizenz; Community-Nutzung kostenlos.",
          "Arbeitet mit Ollama.",
          "Gehört zu OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Promptfoo installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Promptfoo?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen und lokale Modelle",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenz und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo ist ein Testwerkzeug für KI: Sie beschreiben Fälle in einer Konfigurationsdatei, und es bewertet die Antworten von Modellen und Prompts."
          },
          {
            "type": "plain-terms",
            "text": "Sie listen Prompts, Modelle und erwartetes Verhalten auf, starten einen Befehl und vergleichen die Ergebnisse in einer Tabelle."
          }
        ],
        "items": [
          "Pflege: Version 0.128.0 erschien am 13. Dezember 2026, daher gilt keine Warnung vor einem verwaisten Projekt.",
          "Eigentümer: Das Unternehmen gab bekannt, dass OpenAI die Übernahme vereinbart hat; die Website nennt Promptfoo Teil von OpenAI.",
          "Bedienung: Kommandozeile, Node-Bibliothek und lokaler Web-Viewer.",
          "Bezahlangebot: eine Enterprise-Plattform neben der kostenlosen Community-Version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; Testqualität und Angriffsabdeckung wurden nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Promptfoo installieren",
        "content": "**Prüfen Sie diese vier Punkte, wenn Ihre Prompts sensibel sind.**",
        "items": [
          "Red Teaming: Laut [Dokumentation](https://www.promptfoo.dev/docs/red-team/configuration/) erzeugt standardmäßig ein externer Dienst die Angriffseingaben. Mit PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true erzeugen Sie lokal, laut Hersteller meist schwächer.",
          "Telemetrie: [standardmäßig an](https://www.promptfoo.dev/docs/configuration/telemetry/); sie enthält E-Mail und Nutzer-ID, wenn die lokale Konfiguration Kontodaten führt, aber keine Prompts oder Ausgaben. PROMPTFOO_DISABLE_TELEMETRY=1 schaltet sie ab.",
          "Teilen: Der [Share-Befehl](https://www.promptfoo.dev/docs/usage/sharing/) lädt Prompts, Variablen und Ausgaben hoch; PROMPTFOO_DISABLE_SHARING=true sperrt ihn.",
          "Konfigurationen sind Code: Laut [Sicherheitsrichtlinie](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) laufen eigene Skripte ohne Sandbox. Starten Sie keine ungelesene Konfiguration."
        ],
        "note": "Die Einstellungen stammen aus der Dokumentation und wurden nicht per Netzwerkanalyse geprüft."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "Was ist Promptfoo?",
        "content": [
          "**Promptfoo schickt dieselben Eingaben durch mehrere Prompts oder Modelle und prüft jede Antwort gegen Ihre Regeln.** Außerdem erzeugt es Angriffsfälle, um eine LLM-Anwendung auf Sicherheitslücken zu testen.",
          "Der Code liegt unter MIT-Lizenz bei [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo). In seiner [Ankündigung](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) erklärte das Unternehmen, der Übernahme durch OpenAI zugestimmt zu haben und das Projekt quelloffen zu halten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Installiert wird mit Node.js; einen Desktop-Installer gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "Option": "npm",
            "Bezugsweg": "npm install -g promptfoo"
          },
          {
            "Option": "Ohne Installation",
            "Bezugsweg": "npx promptfoo@latest"
          },
          {
            "Option": "Homebrew (Mac, Linux)",
            "Bezugsweg": "brew install promptfoo"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "Option": "Lizenz",
            "Bezugsweg": "MIT"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsweg": "[Datenschutzhinweise](https://www.promptfoo.dev/privacy/)"
          }
        ],
        "note": "Die [Installationsanleitung](https://www.promptfoo.dev/docs/installation/) verlangt Node.js ab 22.22.2 in der 22er-Linie, ab 24.15.0 in der 24er-Linie oder ab Version 26."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Die folgende Liste stammt aus der Dokumentation.**"
        ],
        "items": [
          "Deklarative Testfälle mit Zusicherungen und modellbewerteten Prüfungen.",
          "Vergleich von Prompts und Anbietern im Terminal oder Web-Viewer.",
          "[Ollama-Provider](https://www.promptfoo.dev/docs/providers/ollama/) für Chat-, Completion- und Embedding-Modelle, etwa ollama:chat:llama3.3.",
          "Red-Team-Plugins und -Strategien sowie OpenTelemetry-Traces in den Ergebnissen.",
          "Ein [selbst gehosteter Server](https://www.promptfoo.dev/docs/usage/self-hosting/) speichert und teilt Ergebnisse; er hat keine eingebaute Anmeldung und wird nicht für den Produktivbetrieb empfohlen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ein Eval sendet Prompts an den Anbieter, den Sie konfigurieren.** Mit lokalem Modell laufen Evals laut Hersteller lokal. Gehostete Modell-APIs erhalten den getesteten Text.",
          "Bewerter sind eigene Modelle: Nutzt eine Prüfung ein gehostetes Judge-Modell, gehen Ausgaben auch dorthin. Laut [Datenschutzhinweisen](https://www.promptfoo.dev/privacy/) werden geteilte Ein- und Ausgaben zwei Wochen am Freigabeort gespeichert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Aussagen stammen vom Hersteller; PromptQuorum hat den Netzverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** Entwickler, die wiederholbare Prompt-Tests im Repository und in der CI wollen.",
          "**Passt:** Wer ein lokales und ein gehostetes Modell an eigenen Fällen vergleicht.",
          "**Eher nicht:** Wer eine App zum Klicken sucht; die Einrichtung besteht aus Terminal und YAML-Datei.",
          "**Vorsicht:** Teams, die Werkzeuge im Besitz eines Modellanbieters meiden oder ohne Enterprise-Kauf einen Mehrnutzer-Server brauchen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[ChainForge](/de/power-local-llm/chainforge-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Visuelle Abläufe zum Prompt-Vergleich"
          },
          {
            "App": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Plattformen": "Selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Traces und Prompts laufender Apps"
          },
          {
            "App": "[Agenta](/de/power-local-llm/agenta-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Gemeinsame Agenten und Prompts im Team"
          },
          {
            "App": "[Kiln](/de/power-local-llm/kiln-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / gemischt",
            "Wichtigster Unterschied": "Desktop-App für Evals und Fine-Tuning"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen je Projekt; keines wurde gegen Promptfoo getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Bleibt Promptfoo nach der OpenAI-Vereinbarung quelloffen?",
            "a": "Ja. Ankündigung und Repository nennen weiterhin Open Source unter MIT-Lizenz."
          },
          {
            "q": "Geht Red Teaming ganz ohne externen Dienst?",
            "a": "Die Dokumentation bietet die Umgebungsvariable für lokale Erzeugung an und nennt Plugins, die externe Erzeugung brauchen; diese liefern dann keine Tests."
          },
          {
            "q": "Wo liegen die Ergebnisse?",
            "a": "Konfiguration, Eval-Verlauf und Cache liegen im Ordner .promptfoo im Benutzerverzeichnis, der bei der Deinstallation bleibt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Promptfoo ist ein starker Kandidat, wenn Prompt-Tests als Dateien neben dem Code liegen sollen. Bei sensiblem Material richten Sie Ziel und Bewerter auf lokale Modelle, schalten externe Angriffserzeugung, Telemetrie und Teilen ab und lesen jede Konfiguration vor dem Start."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ChainForge Test](/de/power-local-llm/chainforge-review) — visueller Prompt-Vergleich.",
          "[Langfuse Test](/de/power-local-llm/langfuse-review) — LLM-Observability zum Selbsthosten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo : le red teaming passe par un service distant",
    "seoTitle": "Promptfoo : le red teaming passe par un service distant",
    "intro": "Promptfoo est un outil en ligne de commande et une bibliothèque sous licence MIT pour tester des prompts, comparer des modèles et éprouver la sécurité d’applications LLM. Cet avis s’appuie sur le site du projet, sa documentation, sa notice de confidentialité et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Promptfoo.",
    "metaDescription": "Promptfoo évalue des modèles locaux, mais les attaques de red teaming viennent d’un service distant par défaut. Voici ce qui sort de votre poste.",
    "twitterDescription": "Promptfoo évalue des modèles locaux, mais les attaques de red teaming viennent d’un service distant par défaut. Voici ce qui sort de votre poste.",
    "audience": "Développeurs qui testent prompts et applications LLM, parfois avec des modèles locaux, et veulent savoir quelles étapes contactent des serveurs externes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis sur Promptfoo",
    "targetKeywords": [
      "avis promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "désactiver télémétrie promptfoo",
      "promptfoo open source",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo teste des prompts et des applications LLM depuis le terminal, y compris avec des modèles locaux.** **Pour le red teaming, un service distant rédige les attaques tant que vous ne le désactivez pas.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Promptfoo fonctionne-t-il entièrement en local ?",
        "answer": "C’est possible pour les évaluations sur un modèle local. La génération d’attaques est distante par défaut et la télémétrie reste active tant qu’elle n’est pas coupée.",
        "bullets": [
          "Licence MIT ; usage communautaire gratuit.",
          "Fonctionne avec Ollama.",
          "Fait partie d’OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Promptfoo",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Promptfoo ?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui, et pour qui non",
        "anchor": "who-should-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo est un banc de test pour l’IA : vous décrivez des cas dans un fichier de configuration et il note les réponses des modèles et des prompts."
          },
          {
            "type": "plain-terms",
            "text": "Vous listez prompts, modèles et comportement attendu, lancez une commande et comparez les résultats dans un tableau."
          }
        ],
        "items": [
          "Maintenance : la version 0.128.0 date du 13 décembre 2026, aucun avertissement de projet abandonné.",
          "Propriétaire : l’entreprise a annoncé qu’OpenAI avait convenu de l’acquérir ; le site la dit désormais membre d’OpenAI.",
          "Interfaces : ligne de commande, bibliothèque Node et visionneuse web locale.",
          "Offre payante : une plateforme Enterprise à côté de la version communautaire gratuite."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; ni la qualité des tests ni la couverture des attaques n’ont été évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Promptfoo",
        "content": "**Vérifiez ces quatre points si vos prompts sont sensibles.**",
        "items": [
          "Red teaming : selon la [documentation](https://www.promptfoo.dev/docs/red-team/configuration/), un service distant génère les entrées adverses par défaut. PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true passe en local, avec une qualité généralement moindre d’après l’éditeur.",
          "Télémétrie : [active par défaut](https://www.promptfoo.dev/docs/configuration/telemetry/) ; elle contient l’e-mail et l’identifiant si la configuration locale comporte un compte, mais ni prompts ni réponses. PROMPTFOO_DISABLE_TELEMETRY=1 la désactive.",
          "Partage : la [commande share](https://www.promptfoo.dev/docs/usage/sharing/) envoie prompts, variables et réponses ; PROMPTFOO_DISABLE_SHARING=true la bloque.",
          "La configuration est du code : la [politique de sécurité](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) précise que les scripts personnalisés tournent sans bac à sable. Lisez toute configuration avant de la lancer."
        ],
        "note": "Ces réglages viennent de la documentation et n’ont pas été vérifiés par analyse du trafic."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "Qu’est-ce que Promptfoo ?",
        "content": [
          "**Promptfoo passe les mêmes entrées dans plusieurs prompts ou modèles et vérifie chaque réponse selon vos règles.** Il génère aussi des attaques pour sonder la sécurité d’une application LLM.",
          "Le code est sur [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) sous licence MIT. Dans son [annonce](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), l’entreprise indique avoir accepté d’être acquise par OpenAI et maintenir le projet open source."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**L’installation passe par Node.js ; il n’y a pas d’installateur de bureau.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[promptfoo.dev](https://www.promptfoo.dev/)"
          },
          {
            "Option": "npm",
            "Comment l’obtenir": "npm install -g promptfoo"
          },
          {
            "Option": "Sans installation",
            "Comment l’obtenir": "npx promptfoo@latest"
          },
          {
            "Option": "Homebrew (Mac, Linux)",
            "Comment l’obtenir": "brew install promptfoo"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/promptfoo/promptfoo)"
          },
          {
            "Option": "Licence",
            "Comment l’obtenir": "MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Notice de confidentialité](https://www.promptfoo.dev/privacy/)"
          }
        ],
        "note": "Le [guide d’installation](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 ou plus dans la série 22, 24.15.0 ou plus dans la série 24, ou la version 26 et suivantes."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**La liste suivante vient de la documentation.**"
        ],
        "items": [
          "Cas de test déclaratifs avec assertions et contrôles notés par un modèle.",
          "Comparaison de prompts et de fournisseurs dans le terminal ou la visionneuse web.",
          "[Fournisseur Ollama](https://www.promptfoo.dev/docs/providers/ollama/) pour le chat, la complétion et les embeddings, par exemple ollama:chat:llama3.3.",
          "Plugins et stratégies de red teaming, plus des traces OpenTelemetry dans les résultats.",
          "Un [serveur auto-hébergé](https://www.promptfoo.dev/docs/usage/self-hosting/) conserve et partage les résultats ; il n’a pas d’authentification intégrée et n’est pas recommandé en production."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Une évaluation envoie les prompts au fournisseur que vous configurez.** Avec un modèle local, l’éditeur indique que les évaluations tournent en local. Une API hébergée reçoit le texte testé.",
          "Les juges sont des modèles à part : un juge hébergé reçoit aussi les réponses. La [notice](https://www.promptfoo.dev/privacy/) précise que les entrées et sorties partagées sont conservées deux semaines à l’emplacement partagé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces indications viennent de l’éditeur ; PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui non",
        "items": [
          "**Adapté :** les développeurs qui veulent des tests de prompts reproductibles dans le dépôt et la CI.",
          "**Adapté :** pour comparer un modèle local et un modèle hébergé sur ses propres cas.",
          "**À éviter :** si vous cherchez une application à cliquer ; il faut un terminal et un fichier YAML.",
          "**Prudence :** les équipes qui évitent les outils détenus par un fournisseur de modèles ou veulent un serveur multi-utilisateur sans l’offre Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[ChainForge](/fr/power-local-llm/chainforge-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Flux visuels de comparaison de prompts"
          },
          {
            "Application": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Traces et prompts d’applications en service"
          },
          {
            "Application": "[Agenta](/fr/power-local-llm/agenta-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Agents et prompts partagés en équipe"
          },
          {
            "Application": "[Kiln](/fr/power-local-llm/kiln-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / mixte",
            "Différence principale": "Application de bureau pour évaluations et fine-tuning"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet ; aucun n’a été comparé en test à Promptfoo."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Promptfoo reste-t-il open source après l’accord avec OpenAI ?",
            "a": "Oui. L’annonce et le dépôt indiquent qu’il reste open source sous licence MIT."
          },
          {
            "q": "Le red teaming peut-il se passer de tout service distant ?",
            "a": "La documentation propose la variable pour la génération locale et signale que certains plugins exigent la génération distante ; ils ne produisent alors aucun test."
          },
          {
            "q": "Où sont stockés les résultats ?",
            "a": "Configuration, historique et cache se trouvent dans le dossier .promptfoo du répertoire personnel, que la désinstallation ne supprime pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Promptfoo est un bon candidat pour garder des tests de prompts sous forme de fichiers à côté du code. Pour des données sensibles, orientez cible et juge vers des modèles locaux, coupez la génération distante, la télémétrie et le partage, et lisez chaque configuration avant de la lancer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur ChainForge](/fr/power-local-llm/chainforge-review) — comparaison visuelle de prompts.",
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — observabilité LLM à héberger.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo usa un servicio remoto para el red teaming",
    "seoTitle": "Promptfoo usa un servicio remoto para el red teaming",
    "intro": "Promptfoo es una herramienta de línea de comandos y biblioteca con licencia MIT para probar prompts, comparar modelos y atacar de forma controlada aplicaciones LLM. Este análisis se basa en la web del proyecto, su documentación, su aviso de privacidad y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Promptfoo.",
    "metaDescription": "Promptfoo evalúa modelos locales, pero los ataques de red teaming los genera por defecto un servicio remoto. Qué más sale de tu equipo y cómo evitarlo.",
    "twitterDescription": "Promptfoo evalúa modelos locales, pero los ataques de red teaming los genera por defecto un servicio remoto. Qué más sale de tu equipo y cómo evitarlo.",
    "audience": "Para desarrolladores que prueban prompts y apps LLM, también con modelos locales, y necesitan saber qué pasos contactan con servidores externos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Promptfoo",
    "targetKeywords": [
      "análisis promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "desactivar telemetría promptfoo",
      "promptfoo código abierto",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo prueba prompts y apps LLM desde la terminal, también con modelos locales.** **En el red teaming, un servicio remoto redacta los ataques mientras no lo desactives.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Promptfoo funciona totalmente en local?",
        "answer": "Puede hacerlo en evaluaciones contra un modelo local. La generación de ataques es remota por defecto y la telemetría sigue activa hasta que la apagues.",
        "bullets": [
          "Licencia MIT; uso comunitario gratuito.",
          "Funciona con Ollama.",
          "Forma parte de OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Promptfoo",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Promptfoo?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones y modelos locales",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es y para quién no",
        "anchor": "who-should-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo es un banco de pruebas para IA: describes casos en un archivo de configuración y puntúa las respuestas de modelos y prompts."
          },
          {
            "type": "plain-terms",
            "text": "Enumeras prompts, modelos y comportamiento esperado, ejecutas un comando y comparas los resultados en una tabla."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.128.0 salió el 13 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Propietario: la empresa anunció que OpenAI había acordado adquirirla; la web dice ahora que forma parte de OpenAI.",
          "Interfaces: línea de comandos, biblioteca de Node y visor web local.",
          "Parte de pago: una plataforma Enterprise junto a la versión comunitaria gratuita."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; no se evaluaron la calidad de las pruebas ni la cobertura de ataques."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Promptfoo",
        "content": "**Revisa estos cuatro puntos si tus prompts son sensibles.**",
        "items": [
          "Red teaming: la [documentación](https://www.promptfoo.dev/docs/red-team/configuration/) dice que por defecto un servicio remoto genera las entradas adversas. Con PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true se generan en local, por lo general con peor calidad según el fabricante.",
          "Telemetría: [activada por defecto](https://www.promptfoo.dev/docs/configuration/telemetry/); incluye tu correo e ID si la configuración local tiene datos de cuenta, pero no prompts ni salidas. PROMPTFOO_DISABLE_TELEMETRY=1 la desactiva.",
          "Compartir: el [comando share](https://www.promptfoo.dev/docs/usage/sharing/) sube prompts, variables y salidas; PROMPTFOO_DISABLE_SHARING=true lo bloquea.",
          "La configuración es código: la [política de seguridad](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) indica que los scripts propios se ejecutan sin sandbox. No ejecutes una configuración que no hayas leído."
        ],
        "note": "Estos ajustes proceden de la documentación y no se han verificado analizando el tráfico."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "¿Qué es Promptfoo?",
        "content": [
          "**Promptfoo pasa las mismas entradas por varios prompts o modelos y comprueba cada respuesta con tus reglas.** También genera ataques para buscar fallos de seguridad en una aplicación LLM.",
          "El código está en [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) con licencia MIT. En su [anuncio](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), la empresa dijo haber acordado su adquisición por OpenAI y que el proyecto sigue siendo abierto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Se instala con Node.js; no hay instalador de escritorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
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
        "note": "La [guía de instalación](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 o superior en la serie 22, 24.15.0 o superior en la serie 24, o la 26 en adelante."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**La lista sale de la documentación.**"
        ],
        "items": [
          "Casos de prueba declarativos con aserciones y comprobaciones puntuadas por un modelo.",
          "Comparación de prompts y proveedores en la terminal o en el visor web.",
          "[Proveedor Ollama](https://www.promptfoo.dev/docs/providers/ollama/) para chat, completado y embeddings, por ejemplo ollama:chat:llama3.3.",
          "Plugins y estrategias de red teaming, además de trazas OpenTelemetry en los resultados.",
          "Un [servidor autoalojado](https://www.promptfoo.dev/docs/usage/self-hosting/) guarda y comparte resultados; no tiene autenticación integrada y no se recomienda para producción."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Una evaluación envía los prompts al proveedor que configures.** Con un modelo local, el fabricante afirma que las evaluaciones se ejecutan en local. Una API alojada recibe el texto probado.",
          "Los jueces son otros modelos: si usas uno alojado, las salidas también van allí. El [aviso de privacidad](https://www.promptfoo.dev/privacy/) dice que las entradas y salidas compartidas se guardan dos semanas en la ubicación compartida."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del fabricante; PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** desarrolladores que quieren pruebas de prompts repetibles en el repositorio y la CI.",
          "**Encaja:** quien compara un modelo local con uno alojado usando sus propios casos.",
          "**No encaja:** quien busque una app de clics; se trabaja con terminal y un archivo YAML.",
          "**Cuidado:** equipos que evitan herramientas propiedad de un proveedor de modelos o necesitan un servidor multiusuario sin comprar Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[ChainForge](/es/power-local-llm/chainforge-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Flujos visuales para comparar prompts"
          },
          {
            "Aplicación": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Trazas y prompts de apps en marcha"
          },
          {
            "Aplicación": "[Agenta](/es/power-local-llm/agenta-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Agentes y prompts compartidos en equipo"
          },
          {
            "Aplicación": "[Kiln](/es/power-local-llm/kiln-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / mixta",
            "Diferencia principal": "App de escritorio para evaluaciones y fine-tuning"
          }
        ],
        "note": "Comprueba las condiciones actuales de cada proyecto; ninguno se ha probado frente a Promptfoo."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sigue siendo abierto Promptfoo tras el acuerdo con OpenAI?",
            "a": "Sí. El anuncio y el repositorio indican que sigue siendo código abierto con licencia MIT."
          },
          {
            "q": "¿Puede el red teaming prescindir de todo servicio remoto?",
            "a": "La documentación ofrece la variable para generar en local y señala plugins que requieren generación remota, que entonces no producen pruebas."
          },
          {
            "q": "¿Dónde se guardan los resultados?",
            "a": "Configuración, historial y caché están en la carpeta .promptfoo de tu directorio personal, que no se borra al desinstalar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Promptfoo es un buen candidato para tener las pruebas de prompts como archivos junto al código. Con material sensible, apunta objetivo y juez a modelos locales, apaga la generación remota, la telemetría y el uso compartido, y lee cada configuración antes de ejecutarla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de ChainForge](/es/power-local-llm/chainforge-review) — comparación visual de prompts.",
          "[Análisis de Langfuse](/es/power-local-llm/langfuse-review) — observabilidad LLM autoalojada.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo usa serviço remoto no red teaming por padrão",
    "seoTitle": "Promptfoo usa serviço remoto no red teaming por padrão",
    "intro": "O Promptfoo é uma ferramenta de linha de comando e biblioteca sob licença MIT para testar prompts, comparar modelos e fazer red teaming em aplicações de LLM. Esta análise se baseia no site do projeto, na documentação, no aviso de privacidade e no repositório no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Promptfoo.",
    "metaDescription": "As avaliações do Promptfoo rodam com modelos locais, mas os ataques de red teaming vêm de um serviço remoto por padrão. Veja o que mais sai da máquina.",
    "twitterDescription": "As avaliações do Promptfoo rodam com modelos locais, mas os ataques de red teaming vêm de um serviço remoto por padrão. Veja o que mais sai da máquina.",
    "audience": "Para desenvolvedores que testam prompts e apps de LLM, inclusive com modelos locais, e precisam saber quais etapas contatam servidores externos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Promptfoo",
    "targetKeywords": [
      "análise promptfoo",
      "promptfoo ollama",
      "promptfoo red team local",
      "desativar telemetria promptfoo",
      "promptfoo código aberto",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Promptfoo testa prompts e apps de LLM pelo terminal, inclusive com modelos locais.** **No red teaming, um serviço remoto escreve os ataques enquanto você não desligar essa opção.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Promptfoo roda totalmente local?",
        "answer": "Pode, em avaliações contra um modelo local. A geração de ataques é remota por padrão e a telemetria fica ativa até ser desligada.",
        "bullets": [
          "Licença MIT; uso comunitário gratuito.",
          "Funciona com Ollama.",
          "Faz parte da OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Promptfoo",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Promptfoo?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos e modelos locais",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve e para quem não",
        "anchor": "who-should-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Promptfoo é uma bancada de testes para IA: você descreve casos em um arquivo de configuração e ele pontua as respostas de modelos e prompts."
          },
          {
            "type": "plain-terms",
            "text": "Você lista prompts, modelos e o comportamento esperado, roda um comando e compara os resultados em uma tabela."
          }
        ],
        "items": [
          "Manutenção: a versão 0.128.0 saiu em 13 de dezembro de 2026, portanto não há aviso de projeto parado.",
          "Dono: a empresa anunciou que a OpenAI havia acordado adquiri-la; o site agora diz que faz parte da OpenAI.",
          "Interfaces: linha de comando, biblioteca Node e visualizador web local.",
          "Parte paga: uma plataforma Enterprise ao lado da versão comunitária gratuita."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; qualidade dos testes e cobertura de ataques não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Promptfoo",
        "content": "**Confira estes quatro pontos se seus prompts forem sensíveis.**",
        "items": [
          "Red teaming: a [documentação](https://www.promptfoo.dev/docs/red-team/configuration/) diz que um serviço remoto gera as entradas adversariais por padrão. Com PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true a geração é local, em geral mais fraca segundo o fabricante.",
          "Telemetria: [ligada por padrão](https://www.promptfoo.dev/docs/configuration/telemetry/); inclui e-mail e ID se a configuração local tiver dados de conta, mas não prompts nem saídas. PROMPTFOO_DISABLE_TELEMETRY=1 desativa.",
          "Compartilhamento: o [comando share](https://www.promptfoo.dev/docs/usage/sharing/) envia prompts, variáveis e saídas; PROMPTFOO_DISABLE_SHARING=true bloqueia.",
          "Configuração é código: a [política de segurança](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) informa que scripts próprios rodam sem sandbox. Não execute uma configuração que você não leu."
        ],
        "note": "Os ajustes vêm da documentação e não foram verificados por inspeção de tráfego."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "O que é o Promptfoo?",
        "content": [
          "**O Promptfoo passa as mesmas entradas por vários prompts ou modelos e confere cada resposta com as suas regras.** Ele também gera ataques para sondar falhas de segurança em uma aplicação de LLM.",
          "O código está em [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) sob licença MIT. No [anúncio](https://www.promptfoo.dev/blog/promptfoo-joining-openai/), a empresa disse ter acordado a aquisição pela OpenAI e que o projeto continua aberto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A instalação é via Node.js; não há instalador para desktop.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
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
        "note": "O [guia de instalação](https://www.promptfoo.dev/docs/installation/) exige Node.js 22.22.2 ou superior na linha 22, 24.15.0 ou superior na linha 24, ou a versão 26 em diante."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**A lista vem da documentação.**"
        ],
        "items": [
          "Casos de teste declarativos com asserções e verificações pontuadas por modelo.",
          "Comparação de prompts e provedores no terminal ou no visualizador web.",
          "[Provedor Ollama](https://www.promptfoo.dev/docs/providers/ollama/) para chat, completion e embeddings, por exemplo ollama:chat:llama3.3.",
          "Plugins e estratégias de red teaming, além de rastros OpenTelemetry nos resultados.",
          "Um [servidor auto-hospedado](https://www.promptfoo.dev/docs/usage/self-hosting/) guarda e compartilha resultados; não tem autenticação embutida e não é recomendado para produção."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Uma avaliação envia os prompts ao provedor que você configurar.** Com modelo local, o fabricante afirma que as avaliações rodam localmente. Uma API hospedada recebe o texto testado.",
          "Juízes são outros modelos: se um deles for hospedado, as saídas também vão para lá. O [aviso de privacidade](https://www.promptfoo.dev/privacy/) diz que entradas e saídas compartilhadas ficam duas semanas no local de compartilhamento."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante; a PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não",
        "items": [
          "**Serve:** desenvolvedores que querem testes de prompt repetíveis no repositório e na CI.",
          "**Serve:** quem compara um modelo local com um hospedado usando os próprios casos.",
          "**Não serve:** quem procura um app de cliques; o trabalho é em terminal e arquivo YAML.",
          "**Atenção:** equipes que evitam ferramentas de um fornecedor de modelos ou precisam de servidor multiusuário sem comprar o Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[ChainForge](/pt/power-local-llm/chainforge-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Fluxos visuais para comparar prompts"
          },
          {
            "Aplicativo": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Rastros e prompts de apps em uso"
          },
          {
            "Aplicativo": "[Agenta](/pt/power-local-llm/agenta-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Agentes e prompts compartilhados em equipe"
          },
          {
            "Aplicativo": "[Kiln](/pt/power-local-llm/kiln-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / mista",
            "Principal diferença": "App de desktop para avaliações e fine-tuning"
          }
        ],
        "note": "Confira as condições atuais de cada projeto; nenhum foi testado contra o Promptfoo."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Promptfoo continua aberto depois do acordo com a OpenAI?",
            "a": "Sim. O anúncio e o repositório dizem que segue de código aberto sob licença MIT."
          },
          {
            "q": "O red teaming pode dispensar qualquer serviço remoto?",
            "a": "A documentação oferece a variável para gerar localmente e aponta plugins que exigem geração remota, que então não produzem testes."
          },
          {
            "q": "Onde ficam os resultados?",
            "a": "Configuração, histórico e cache ficam na pasta .promptfoo do seu diretório pessoal, que não é apagada na desinstalação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Promptfoo é um bom candidato para manter testes de prompt como arquivos ao lado do código. Com material sensível, aponte alvo e juiz para modelos locais, desligue geração remota, telemetria e compartilhamento e leia cada configuração antes de rodar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do ChainForge](/pt/power-local-llm/chainforge-review) — comparação visual de prompts.",
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — observabilidade de LLM auto-hospedada.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfooのレッドチームは既定で外部生成",
    "seoTitle": "Promptfooのレッドチームは既定で外部生成",
    "intro": "Promptfooは、プロンプトのテスト、モデル比較、LLMアプリのレッドチーム検査を行うMITライセンスのコマンドラインツール兼ライブラリです。本記事は公式サイト、ドキュメント、プライバシー通知、GitHubリポジトリを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Promptfooの評価はローカルモデルで実行できますが、レッドチームの攻撃文は既定で外部サービスが生成します。外部に送られる情報と停止方法を整理します。",
    "twitterDescription": "Promptfooの評価はローカルモデルで実行できますが、レッドチームの攻撃文は既定で外部サービスが生成します。外部に送られる情報と停止方法を整理します。",
    "audience": "ローカルモデルも使ってプロンプトやLLMアプリをテストし、どの処理が外部サーバーに接続するかを知りたい開発者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Promptfooレビュー",
    "targetKeywords": [
      "promptfoo レビュー",
      "promptfoo ollama",
      "promptfoo レッドチーム ローカル",
      "promptfoo テレメトリ 無効化",
      "promptfoo オープンソース",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfooは端末からプロンプトとLLMアプリをテストでき、ローカルモデルにも対応します。** **ただしレッドチームの攻撃文は、無効化しない限り外部サービスが生成します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Promptfooは完全にローカルで動きますか？",
        "answer": "ローカルモデルへの評価なら可能です。攻撃文の生成は既定で外部、テレメトリも停止するまで有効です。",
        "bullets": [
          "MITライセンスでコミュニティ版は無料。",
          "Ollamaに対応。",
          "現在はOpenAI傘下。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Promptfooを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Promptfooとは",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人・向かない人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "参考資料",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PromptfooはAI向けのテストツールで、設定ファイルにケースを書くと、モデルやプロンプトの回答を採点します。"
          },
          {
            "type": "plain-terms",
            "text": "プロンプト、モデル、期待する挙動を並べ、コマンドを1つ実行して表で比較します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.128.0は2026年12月13日公開のため、放置プロジェクトの警告は対象外です。",
          "運営：同社はOpenAIによる買収に合意したと発表し、現在のサイトはOpenAIの一員と記載しています。",
          "操作方法：コマンドライン、Nodeライブラリ、ローカルのWebビューア。",
          "有料部分：無料のコミュニティ版のほかにEnterprise版があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日時点の情報で、テスト品質や攻撃の網羅性は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Promptfooを入れる前に",
        "content": "**機密性のあるプロンプトを扱うなら、次の4点を確認してください。**",
        "items": [
          "レッドチーム：[ドキュメント](https://www.promptfoo.dev/docs/red-team/configuration/)によると、攻撃入力は既定で外部サービスが生成します。PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=trueでローカル生成になりますが、品質は概して下がると開発元は述べています。",
          "テレメトリ：[既定で有効](https://www.promptfoo.dev/docs/configuration/telemetry/)です。ローカル設定にアカウント情報があるとメールアドレスとIDも含みますが、プロンプトや出力は含みません。PROMPTFOO_DISABLE_TELEMETRY=1で停止できます。",
          "共有：[shareコマンド](https://www.promptfoo.dev/docs/usage/sharing/)はプロンプト、変数、出力をアップロードします。PROMPTFOO_DISABLE_SHARING=trueで禁止できます。",
          "設定はコードです：[セキュリティポリシー](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)によると独自スクリプトはサンドボックスなしで動きます。読んでいない設定は実行しないでください。"
        ],
        "note": "ドキュメントに基づく情報で、通信解析による確認はしていません。"
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "Promptfooとは",
        "content": [
          "**Promptfooは同じ入力を複数のプロンプトやモデルに通し、各回答をルールで判定します。** LLMアプリの弱点を探る攻撃ケースも生成します。",
          "コードはMITライセンスで[promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)にあります。同社は[発表](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)で、OpenAIによる買収に合意し、オープンソースを継続すると述べています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Node.jsを使って導入します。デスクトップ用インストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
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
        "note": "[インストールガイド](https://www.promptfoo.dev/docs/installation/)では、Node.jsは22系の22.22.2以上、24系の24.15.0以上、または26以降が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**以下はドキュメントに基づきます。**"
        ],
        "items": [
          "アサーションとモデル採点を使う宣言型テストケース。",
          "端末やWebビューアでのプロンプトと提供元の比較。",
          "[Ollamaプロバイダー](https://www.promptfoo.dev/docs/providers/ollama/)はチャット、補完、埋め込みに対応（例：ollama:chat:llama3.3）。",
          "レッドチーム用のプラグインと戦略、結果内のOpenTelemetryトレース。",
          "[セルフホストサーバー](https://www.promptfoo.dev/docs/usage/self-hosting/)で結果を保存・共有できますが、認証機能はなく、本番利用は推奨されていません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**評価ではプロンプトが設定した提供元に送られます。** 開発元は、ローカルモデルなら評価はローカルで実行されると述べています。クラウドAPIはテスト文を受け取ります。",
          "採点役も別のモデルです。クラウドの評価モデルを使えば出力もそこへ送られます。[プライバシー通知](https://www.promptfoo.dev/privacy/)によると、共有した入出力は共有先に2週間保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元の説明に基づくもので、通信内容は調査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向かない人",
        "items": [
          "**向いている：** 再現できるプロンプトテストをリポジトリとCIに置きたい開発者。",
          "**向いている：** 自分のケースでローカルモデルとクラウドモデルを比べたい人。",
          "**向かない：** クリック操作のアプリを探す人。端末とYAMLファイルで作業します。",
          "**注意：** モデル提供企業が所有するツールを避けるチームや、Enterprise版を買わずに複数人サーバーが必要な場合。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "各プロジェクトの最新条件を確認してください。Promptfooとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenAIとの合意後もオープンソースですか？",
            "a": "はい。発表とリポジトリは、MITライセンスのオープンソースを継続すると記しています。"
          },
          {
            "q": "外部サービスなしでレッドチームできますか？",
            "a": "ローカル生成用の環境変数がありますが、一部のプラグインは外部生成が必須で、無効時はテストが作られません。"
          },
          {
            "q": "結果はどこに保存されますか？",
            "a": "設定、評価履歴、キャッシュはホームの.promptfooフォルダーにあり、アンインストールしても残ります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "プロンプトテストをコードと並ぶファイルで管理したい開発者には有力な候補です。機密情報を扱う場合は、対象と評価役の両方をローカルモデルにし、外部生成・テレメトリ・共有を止め、設定を読んでから実行してください。"
      },
      "sources": {
        "id": "sources",
        "title": "参考資料",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ChainForgeレビュー](/ja/power-local-llm/chainforge-review) — 視覚的なプロンプト比較。",
          "[Langfuseレビュー](/ja/power-local-llm/langfuse-review) — セルフホストできるLLM可観測性。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo 红队测试默认调用远程服务生成攻击",
    "seoTitle": "Promptfoo 红队测试默认调用远程服务生成攻击",
    "intro": "Promptfoo 是一款采用 MIT 许可证的命令行工具和库，用于测试提示词、比较模型以及对 LLM 应用做红队测试。本文依据项目官网、文档、隐私声明和 GitHub 仓库整理，阅读日期为2026年12月25日；PromptQuorum 未安装也未测试 Promptfoo。",
    "metaDescription": "Promptfoo 的评测可以使用本地模型，但红队攻击语句默认由远程服务生成。本文说明还有哪些数据会离开本机，以及对应的关闭方法和适用人群。",
    "twitterDescription": "Promptfoo 的评测可以使用本地模型，但红队攻击语句默认由远程服务生成。本文说明还有哪些数据会离开本机，以及对应的关闭方法和适用人群。",
    "audience": "适合用本地模型等测试提示词和 LLM 应用、并想知道哪些步骤会连接外部服务器的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Promptfoo 评测",
    "targetKeywords": [
      "promptfoo 评测",
      "promptfoo ollama",
      "promptfoo 红队 本地",
      "关闭 promptfoo 遥测",
      "promptfoo 开源",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo 在终端里测试提示词和 LLM 应用，也支持本地模型。** **但红队攻击语句默认由远程服务生成，需要手动关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Promptfoo 能完全本地运行吗？",
        "answer": "针对本地模型的评测可以。红队生成默认走远程，遥测在关闭前一直开启。",
        "bullets": [
          "MIT 许可，社区版免费。",
          "支持 Ollama。",
          "现属 OpenAI。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Promptfoo 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Promptfoo 是什么？",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能与本地模型",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合与不适合的人群",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "参考来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo 是面向 AI 的测试工具：在配置文件中写好用例，它会为模型和提示词的回答评分。"
          },
          {
            "type": "plain-terms",
            "text": "列出提示词、模型和期望行为，运行一条命令，在表格中比较结果。"
          }
        ],
        "items": [
          "维护状态：0.128.0 版于2026年12月13日发布，因此不需要停更警告。",
          "归属：公司宣布已同意被 OpenAI 收购，官网现称其为 OpenAI 的一部分。",
          "使用方式：命令行、Node 库和本地网页查看器。",
          "付费部分：免费社区版之外另有 Enterprise 平台。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "信息读取于2026年12月25日，未评估测试质量和攻击覆盖面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Promptfoo 之前",
        "content": "**如果提示词内容敏感，请先确认以下四点。**",
        "items": [
          "红队测试：[文档](https://www.promptfoo.dev/docs/red-team/configuration/)说明默认由远程服务生成对抗输入。设置 PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true 改为本地生成，厂商称质量通常较低。",
          "遥测：[默认开启](https://www.promptfoo.dev/docs/configuration/telemetry/)；如本地配置含账户信息，会包含邮箱和用户 ID，但不含提示词和输出。PROMPTFOO_DISABLE_TELEMETRY=1 可关闭。",
          "分享：[share 命令](https://www.promptfoo.dev/docs/usage/sharing/)会上传提示词、变量和输出；PROMPTFOO_DISABLE_SHARING=true 可禁止。",
          "配置即代码：[安全策略](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)指出自定义脚本没有沙箱。未读过的配置不要运行。"
        ],
        "note": "以上设置来自文档，未通过抓包验证。"
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "Promptfoo 是什么？",
        "content": [
          "**Promptfoo 把相同输入交给多个提示词或模型，并按你的规则检查每个回答。** 它还能生成攻击用例，探查 LLM 应用的安全弱点。",
          "代码以 MIT 许可发布在 [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)。公司在[公告](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)中表示已同意被 OpenAI 收购，项目继续开源。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 Node.js 安装，没有桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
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
        "note": "[安装指南](https://www.promptfoo.dev/docs/installation/)要求 Node.js 22 系列 22.22.2 及以上、24 系列 24.15.0 及以上，或 26 及更高版本。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**以下内容来自文档。**"
        ],
        "items": [
          "声明式测试用例，支持断言和模型评分检查。",
          "在终端或网页查看器中对比提示词和提供方。",
          "[Ollama 提供方](https://www.promptfoo.dev/docs/providers/ollama/)支持对话、补全和嵌入模型，例如 ollama:chat:llama3.3。",
          "红队插件与策略，以及结果中的 OpenTelemetry 追踪。",
          "[自托管服务器](https://www.promptfoo.dev/docs/usage/self-hosting/)可保存和分享结果，但没有内置认证，不建议用于生产环境。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**评测会把提示词发送给你配置的提供方。** 厂商称使用本地模型时评测在本地运行。云端 API 会收到被测文本。",
          "评分者也是独立模型：如果使用云端评判模型，输出同样会发送过去。[隐私声明](https://www.promptfoo.dev/privacy/)称分享的输入和输出在分享位置保存两周。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为厂商说明，PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人群",
        "items": [
          "**适合：** 希望在代码仓库和 CI 中做可重复提示词测试的开发者。",
          "**适合：** 用自己的用例比较本地模型与云端模型的人。",
          "**不适合：** 想要点选式应用的人；需要使用终端和 YAML 文件。",
          "**注意：** 回避模型厂商旗下工具的团队，或不购买 Enterprise 却需要多人服务器的团队。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "请以各项目当前条款为准；未与 Promptfoo 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "与 OpenAI 达成协议后还开源吗？",
            "a": "是的。公告和仓库都说明继续以 MIT 许可开源。"
          },
          {
            "q": "红队测试能完全不用远程服务吗？",
            "a": "文档提供本地生成的环境变量，但部分插件必须远程生成，关闭后这些插件不会产生测试。"
          },
          {
            "q": "结果保存在哪里？",
            "a": "配置、评测历史和缓存位于用户目录下的 .promptfoo 文件夹，卸载后仍会保留。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果想把提示词测试作为文件与代码一起管理，Promptfoo 是有力的选择。处理敏感内容时，请让被测目标和评判模型都使用本地模型，关闭远程生成、遥测和分享，并在运行前阅读配置。"
      },
      "sources": {
        "id": "sources",
        "title": "参考来源",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ChainForge 评测](/zh/power-local-llm/chainforge-review) — 可视化提示词对比。",
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 可自托管的 LLM 可观测性工具。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo: اختبار الهجمات يمر بخدمة بعيدة افتراضيًا",
    "seoTitle": "Promptfoo: اختبار الهجمات يمر بخدمة بعيدة افتراضيًا",
    "intro": "Promptfoo أداة سطر أوامر ومكتبة بترخيص MIT لاختبار الأوامر ومقارنة النماذج واختبار تطبيقات LLM بهجمات محاكاة. تستند هذه المراجعة إلى موقع المشروع ووثائقه وإشعار الخصوصية ومستودع GitHub، وقد قُرئت في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت Promptfoo أو اختباره.",
    "metaDescription": "تعمل تقييمات Promptfoo مع النماذج المحلية، لكن هجمات الفريق الأحمر تولّدها خدمة بعيدة افتراضيًا. إليك ما يغادر جهازك أيضًا وكيف توقفه.",
    "twitterDescription": "تعمل تقييمات Promptfoo مع النماذج المحلية، لكن هجمات الفريق الأحمر تولّدها خدمة بعيدة افتراضيًا. إليك ما يغادر جهازك أيضًا وكيف توقفه.",
    "audience": "للمطورين الذين يختبرون الأوامر وتطبيقات LLM، ومنها بالنماذج المحلية، ويريدون معرفة الخطوات التي تتصل بخوادم خارجية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Promptfoo",
    "targetKeywords": [
      "مراجعة promptfoo",
      "promptfoo ollama",
      "promptfoo فريق أحمر محلي",
      "تعطيل قياس promptfoo",
      "promptfoo مفتوح المصدر",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يختبر Promptfoo الأوامر وتطبيقات LLM من الطرفية، ويدعم النماذج المحلية.** **لكن خدمة بعيدة تكتب هجمات الفريق الأحمر ما لم توقف ذلك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Promptfoo محليًا بالكامل؟",
        "answer": "يمكن ذلك في التقييم على نموذج محلي. أما توليد الهجمات فبعيد افتراضيًا، والقياس مفعّل حتى توقفه.",
        "bullets": [
          "ترخيص MIT، واستخدام المجتمع مجاني.",
          "يعمل مع Ollama.",
          "جزء من OpenAI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Promptfoo",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Promptfoo؟",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo أداة اختبار للذكاء الاصطناعي: تصف الحالات في ملف إعداد فيقيّم إجابات النماذج والأوامر."
          },
          {
            "type": "plain-terms",
            "text": "تسرد الأوامر والنماذج والسلوك المتوقع، وتشغّل أمرًا واحدًا، ثم تقارن النتائج في جدول."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.128.0 في 13 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "المالك: أعلنت الشركة أن OpenAI وافقت على الاستحواذ عليها، ويذكر الموقع الآن أنها جزء من OpenAI.",
          "طرق الاستخدام: سطر الأوامر ومكتبة Node وعارض ويب محلي.",
          "الجانب المدفوع: منصة Enterprise إلى جانب النسخة المجتمعية المجانية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المعلومات في 25 ديسمبر 2026، ولم تُقيَّم جودة الاختبارات أو تغطية الهجمات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Promptfoo",
        "content": "**تحقّق من هذه النقاط الأربع إذا كانت أوامرك حساسة.**",
        "items": [
          "الفريق الأحمر: تذكر [الوثائق](https://www.promptfoo.dev/docs/red-team/configuration/) أن خدمة بعيدة تولّد المدخلات العدائية افتراضيًا. اضبط PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true للتوليد محليًا، وهو أضعف عادةً بحسب المطوّر.",
          "القياس عن بُعد: [مفعّل افتراضيًا](https://www.promptfoo.dev/docs/configuration/telemetry/)، ويشمل بريدك ومعرّفك إن احتوى الإعداد المحلي على بيانات حساب، دون الأوامر أو المخرجات. يوقفه PROMPTFOO_DISABLE_TELEMETRY=1.",
          "المشاركة: يرفع [أمر share](https://www.promptfoo.dev/docs/usage/sharing/) الأوامر والمتغيرات والمخرجات، ويمنعه PROMPTFOO_DISABLE_SHARING=true.",
          "ملفات الإعداد شيفرة: تنص [سياسة الأمان](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md) على أن السكربتات المخصصة تعمل دون عزل، فلا تشغّل إعدادًا لم تقرأه."
        ],
        "note": "هذه الإعدادات من الوثائق ولم يُتحقق منها بفحص حركة الشبكة."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "ما هو Promptfoo؟",
        "content": [
          "**يمرّر Promptfoo المدخلات نفسها عبر عدة أوامر أو نماذج ويفحص كل إجابة وفق قواعدك.** ويولّد أيضًا حالات هجوم لاستكشاف ثغرات تطبيق LLM.",
          "الشيفرة في [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) بترخيص MIT. وقالت الشركة في [إعلانها](https://www.promptfoo.dev/blog/promptfoo-joining-openai/) إنها وافقت على استحواذ OpenAI وإن المشروع يبقى مفتوح المصدر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت عبر Node.js، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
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
        "note": "يشترط [دليل التثبيت](https://www.promptfoo.dev/docs/installation/) إصدار Node.js 22.22.2 أو أحدث ضمن 22، أو 24.15.0 أو أحدث ضمن 24، أو 26 فما فوق."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**القائمة التالية مأخوذة من الوثائق.**"
        ],
        "items": [
          "حالات اختبار تصريحية مع شروط تحقق وفحوص يقيّمها نموذج.",
          "مقارنة الأوامر والمزوّدين في الطرفية أو عارض الويب.",
          "[مزوّد Ollama](https://www.promptfoo.dev/docs/providers/ollama/) لنماذج المحادثة والإكمال والتضمين، مثل ollama:chat:llama3.3.",
          "إضافات واستراتيجيات للفريق الأحمر، وآثار OpenTelemetry داخل النتائج.",
          "[خادم مستضاف ذاتيًا](https://www.promptfoo.dev/docs/usage/self-hosting/) يحفظ النتائج ويشاركها، دون مصادقة مدمجة ولا يُنصح به للإنتاج."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يرسل التقييم الأوامر إلى المزوّد الذي تضبطه.** ومع نموذج محلي يذكر المطوّر أن التقييمات تعمل محليًا. أما الواجهة المستضافة فتتلقى النص المختبَر.",
          "المقيِّمون نماذج مستقلة، فإن استخدمت نموذج تحكيم مستضافًا وصلته المخرجات أيضًا. ويذكر [إشعار الخصوصية](https://www.promptfoo.dev/privacy/) أن المدخلات والمخرجات المشارَكة تُحفظ أسبوعين في موقع المشاركة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المطوّر، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**مناسب:** للمطورين الذين يريدون اختبارات أوامر قابلة للتكرار في المستودع وخط CI.",
          "**مناسب:** لمن يقارن نموذجًا محليًا بآخر مستضاف على حالاته الخاصة.",
          "**غير مناسب:** لمن يبحث عن تطبيق بالنقر، فالعمل في الطرفية وملف YAML.",
          "**تنبيه:** للفرق التي تتجنب أدوات يملكها مزوّد نماذج، أو تحتاج خادمًا متعدد المستخدمين دون شراء Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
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
        "note": "تحقّق من الشروط الحالية لكل مشروع، فلم يُختبر أي منها مقابل Promptfoo."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يبقى Promptfoo مفتوح المصدر بعد الاتفاق مع OpenAI؟",
            "a": "نعم. ينص الإعلان والمستودع على استمراره مفتوح المصدر بترخيص MIT."
          },
          {
            "q": "هل يمكن للفريق الأحمر العمل دون أي خدمة بعيدة؟",
            "a": "تتيح الوثائق متغيرًا للتوليد المحلي، وتذكر إضافات تتطلب التوليد البعيد فلا تنتج اختبارات عند إيقافه."
          },
          {
            "q": "أين تُحفظ النتائج؟",
            "a": "الإعداد وسجل التقييمات والذاكرة المؤقتة في مجلد .promptfoo بمجلدك الرئيسي، ولا يحذفه إلغاء التثبيت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يُعد Promptfoo مرشحًا قويًا لمن يريد اختبارات الأوامر ملفاتٍ بجانب الشيفرة. ومع المواد الحساسة وجّه الهدف والمقيِّم إلى نماذج محلية، وأوقف التوليد البعيد والقياس والمشاركة، واقرأ كل إعداد قبل تشغيله."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ChainForge](/ar/power-local-llm/chainforge-review) — مقارنة مرئية للأوامر.",
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — مراقبة LLM باستضافة ذاتية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Promptfoo 레드팀은 기본으로 원격 생성 사용",
    "seoTitle": "Promptfoo 레드팀은 기본으로 원격 생성 사용",
    "intro": "Promptfoo는 프롬프트를 테스트하고 모델을 비교하며 LLM 애플리케이션을 레드팀 검사하는 MIT 라이선스 명령줄 도구이자 라이브러리입니다. 이 리뷰는 프로젝트 웹사이트, 문서, 개인정보 고지, GitHub 저장소를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 Promptfoo를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Promptfoo 평가는 로컬 모델로 돌릴 수 있지만 레드팀 공격 문장은 기본적으로 원격 서비스가 만듭니다. 외부로 나가는 정보와 끄는 방법을 정리했습니다.",
    "twitterDescription": "Promptfoo 평가는 로컬 모델로 돌릴 수 있지만 레드팀 공격 문장은 기본적으로 원격 서비스가 만듭니다. 외부로 나가는 정보와 끄는 방법을 정리했습니다.",
    "audience": "로컬 모델 등으로 프롬프트와 LLM 앱을 테스트하면서 어떤 단계가 외부 서버에 접속하는지 알아야 하는 개발자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Promptfoo 리뷰",
    "targetKeywords": [
      "promptfoo 리뷰",
      "promptfoo ollama",
      "promptfoo 레드팀 로컬",
      "promptfoo 텔레메트리 끄기",
      "promptfoo 오픈소스",
      "promptfoo openai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Promptfoo는 터미널에서 프롬프트와 LLM 앱을 테스트하며 로컬 모델도 지원합니다.** **다만 레드팀 공격 문장은 끄지 않으면 원격 서비스가 작성합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Promptfoo는 완전히 로컬로 동작합니까?",
        "answer": "로컬 모델 평가라면 가능합니다. 레드팀 생성은 기본이 원격이고 텔레메트리는 끄기 전까지 켜져 있습니다.",
        "bullets": [
          "MIT 라이선스, 커뮤니티 사용은 무료입니다.",
          "Ollama를 지원합니다.",
          "현재 OpenAI 소속입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Promptfoo를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Promptfoo란 무엇입니까?",
        "anchor": "what-is-promptfoo"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사람과 그렇지 않은 사람",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Promptfoo는 AI용 테스트 도구로, 설정 파일에 사례를 적으면 모델과 프롬프트의 답변을 채점합니다."
          },
          {
            "type": "plain-terms",
            "text": "프롬프트, 모델, 기대 동작을 나열하고 명령 하나를 실행해 표로 결과를 비교합니다."
          }
        ],
        "items": [
          "유지보수: 0.128.0 버전이 2026년 12월 13일에 출시되어 방치 프로젝트 경고는 해당하지 않습니다.",
          "소유: 회사는 OpenAI의 인수에 합의했다고 발표했고, 웹사이트는 현재 OpenAI의 일부라고 밝힙니다.",
          "사용 방식: 명령줄, Node 라이브러리, 로컬 웹 뷰어.",
          "유료 부분: 무료 커뮤니티 버전 외에 Enterprise 플랫폼이 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 내용이며 테스트 품질과 공격 범위는 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Promptfoo를 설치하기 전에",
        "content": "**프롬프트가 민감하다면 다음 네 가지를 확인하십시오.**",
        "items": [
          "레드팀: [문서](https://www.promptfoo.dev/docs/red-team/configuration/)에 따르면 적대적 입력은 기본적으로 원격 서비스가 생성합니다. PROMPTFOO_DISABLE_REDTEAM_REMOTE_GENERATION=true로 로컬 생성이 가능하지만 개발사는 품질이 대체로 낮다고 설명합니다.",
          "텔레메트리: [기본으로 켜져](https://www.promptfoo.dev/docs/configuration/telemetry/) 있습니다. 로컬 설정에 계정 정보가 있으면 이메일과 사용자 ID가 포함되지만 프롬프트와 출력은 포함되지 않습니다. PROMPTFOO_DISABLE_TELEMETRY=1로 끕니다.",
          "공유: [share 명령](https://www.promptfoo.dev/docs/usage/sharing/)은 프롬프트, 변수, 출력을 업로드합니다. PROMPTFOO_DISABLE_SHARING=true로 막을 수 있습니다.",
          "설정은 코드입니다: [보안 정책](https://github.com/promptfoo/promptfoo/blob/main/SECURITY.md)에 따르면 사용자 스크립트는 샌드박스 없이 실행됩니다. 읽지 않은 설정은 실행하지 마십시오."
        ],
        "note": "문서에 근거한 설정이며 트래픽 분석으로 확인하지는 않았습니다."
      },
      "overview": {
        "id": "what-is-promptfoo",
        "title": "Promptfoo란 무엇입니까?",
        "content": [
          "**Promptfoo는 같은 입력을 여러 프롬프트나 모델에 넣고 각 답변을 규칙에 따라 검사합니다.** LLM 애플리케이션의 보안 약점을 찾는 공격 사례도 생성합니다.",
          "코드는 MIT 라이선스로 [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)에 있습니다. 회사는 [발표](https://www.promptfoo.dev/blog/promptfoo-joining-openai/)에서 OpenAI의 인수에 동의했으며 프로젝트는 오픈소스로 유지된다고 밝혔습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Node.js로 설치하며 데스크톱 설치 파일은 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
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
        "note": "[설치 안내](https://www.promptfoo.dev/docs/installation/)에 따르면 Node.js 22 계열은 22.22.2 이상, 24 계열은 24.15.0 이상, 또는 26 이상이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**아래 목록은 문서에 근거합니다.**"
        ],
        "items": [
          "단언과 모델 채점 검사를 쓰는 선언형 테스트 사례.",
          "터미널이나 웹 뷰어에서 프롬프트와 제공자 비교.",
          "[Ollama 제공자](https://www.promptfoo.dev/docs/providers/ollama/)는 채팅, 완성, 임베딩 모델을 지원합니다(예: ollama:chat:llama3.3).",
          "레드팀 플러그인과 전략, 결과 안의 OpenTelemetry 추적.",
          "[셀프 호스팅 서버](https://www.promptfoo.dev/docs/usage/self-hosting/)로 결과를 저장·공유할 수 있지만 내장 인증이 없고 운영 환경에는 권장되지 않습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**평가는 설정한 제공자에게 프롬프트를 보냅니다.** 개발사는 로컬 모델이면 평가가 로컬에서 실행된다고 밝힙니다. 호스팅 API는 테스트 문장을 받습니다.",
          "채점자는 별도 모델입니다. 호스팅 평가 모델을 쓰면 출력도 그곳으로 전송됩니다. [개인정보 고지](https://www.promptfoo.dev/privacy/)에 따르면 공유한 입력과 출력은 공유 위치에 2주간 저장됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명이며 PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사람과 그렇지 않은 사람",
        "items": [
          "**적합:** 저장소와 CI에서 반복 가능한 프롬프트 테스트를 원하는 개발자.",
          "**적합:** 자신의 사례로 로컬 모델과 호스팅 모델을 비교하려는 사람.",
          "**부적합:** 클릭식 앱을 찾는 사람. 터미널과 YAML 파일로 작업합니다.",
          "**주의:** 모델 업체가 소유한 도구를 피하거나 Enterprise 없이 다중 사용자 서버가 필요한 팀."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "각 프로젝트의 최신 조건을 확인하십시오. Promptfoo와 비교 테스트한 것은 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenAI와 합의한 뒤에도 오픈소스입니까?",
            "a": "그렇습니다. 발표문과 저장소는 MIT 라이선스 오픈소스로 유지된다고 밝힙니다."
          },
          {
            "q": "원격 서비스 없이 레드팀이 가능합니까?",
            "a": "문서는 로컬 생성용 환경 변수를 안내하며, 일부 플러그인은 원격 생성이 필수라 끄면 테스트가 만들어지지 않습니다."
          },
          {
            "q": "결과는 어디에 저장됩니까?",
            "a": "설정, 평가 기록, 캐시는 홈 디렉터리의 .promptfoo 폴더에 있고 제거해도 남습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "프롬프트 테스트를 코드 옆 파일로 관리하려는 개발자에게 Promptfoo는 유력한 후보입니다. 민감한 자료는 대상과 채점 모델을 모두 로컬로 지정하고 원격 생성, 텔레메트리, 공유를 끄며 설정을 읽은 뒤 실행하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ChainForge 리뷰](/ko/power-local-llm/chainforge-review) — 시각적 프롬프트 비교.",
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 셀프 호스팅 LLM 관측 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
