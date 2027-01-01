// Kiln Review: free AI workbench for evals, synthetic data and fine-tuning, local or cloud
// Slug: kiln-review
// 2027-01-01: README, releases, latest commit (2026-12-24) and quickstart re-checked. Facts read 2026-12-22 from kiln.app (home, pricing, solutions/privacy-and-local, about), docs.kiln.app (privacy, models and AI providers, fine-tuning guide), github.com/Kiln-AI/Kiln (README, LICENSE.txt, app/LICENSE.txt, app/EULA.md, GitHub API, release v1.3.1, commits). kiln.tech redirects to kiln.app. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-21, release v1.3.1 on 2026-12-03). HQ flag CA from the governing-law clause of the EULA (laws of Canada); licensor Chesterfield Laboratories Inc.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-en.webp",
    title: "Kiln Review: Free AI Workbench for Evals, Synthetic Data and Fine-Tuning",
    seoTitle: "Kiln Review: AI Evals and Fine-Tuning, Local Option",
    intro: "Kiln is a desktop app and Python library for building and evaluating AI tasks: evals, prompts, synthetic data, fine-tuning, RAG and agents in one workspace. According to the project, datasets are local JSON files and Kiln can work fully offline with Ollama, while fine-tuning and some optional features use cloud services. This review covers licence, models, privacy and limits.",
    metaDescription: "Kiln is a free desktop app and MIT Python library for evals, synthetic data and fine-tuning: one dataset feeds the whole AI workflow, with Ollama support.",
    twitterDescription: "Kiln is a free desktop app and MIT Python library for evals, synthetic data and fine-tuning: one dataset feeds the whole AI workflow, with Ollama support.",
    audience: "Developers and product teams who want one workspace for evals, datasets and fine-tuning and need to know what runs locally, what goes to the cloud and under which licence.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "kiln review",
      "kiln ai fine tuning",
      "kiln ai evals",
      "kiln ai synthetic data",
      "kiln ai ollama offline"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln is a free desktop app and MIT-licensed Python library where one task and dataset flow through evals, prompts, fine-tuning, RAG, agents and synthetic data.** It runs on macOS, Windows and Linux, and the project says it can work fully offline with Ollama. Guided fine-tuning is sent to cloud services.",
    quickAnswerTop: {
      en: {
        question: "Does Kiln run on local models?",
        answer: "Yes, according to the project. Kiln can connect to Ollama, vLLM, llama.cpp or another OpenAI-compatible server on your own machine, and in that setup the project says your datasets never leave it. Guided fine-tuning is not local: the guide names Google Vertex, Fireworks.ai and Together AI as tuning providers.",
        bullets: [
          "Desktop app free to use under the Kiln AI Desktop EULA (source-available); Python library under MIT.",
          "Optional Kiln Pro features (AI Assistant, Eval Builder) run on the maker's servers.",
          "Latest release: 1.3.1, published on 3 December 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Kiln",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Kiln",
        anchor: "setup"
      },
      {
        label: "Hardware and Platform Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-kiln"
      },
      {
        label: "Editions and AI",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln is a free desktop app and Python library for building AI tasks with evals, synthetic data, fine-tuning, RAG and agents, working with local or cloud models."
          },
          {
            type: "plain-terms",
            text: "You describe a task, collect or generate examples, rate the outputs and compare models. Kiln keeps the data as JSON files on your computer, and you choose which model provider, local or cloud, does the work."
          }
        ],
        items: [
          "Free desktop app for macOS, Windows and Linux; the Python library is MIT, the app is source-available under the Kiln AI Desktop EULA.",
          "Local mode: connect Ollama, vLLM, llama.cpp or an OpenAI-compatible server, and the project says the work stays on your machine.",
          "Cloud is optional: per the project, provider API calls go straight from your machine to the provider; guided fine-tuning goes to Google Vertex, Fireworks.ai or Together AI.",
          "The desktop app collects UI analytics through PostHog, which the documentation says exclude dataset content, model inputs and outputs, project names and API keys.",
          "Latest release: 1.3.1 (3 December 2026); latest commit: 24 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project's website, documentation and repository; PromptQuorum has not hands-on tested Kiln."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Kiln",
        content: [
          "**Download the Kiln desktop app for macOS, Windows or Linux, or install the Python library with pip.** The 1.3.1 release lists a macOS Apple Silicon .dmg, a macOS Intel .dmg and .zip files for Windows and for Linux (x64 and ARM); the library package is called kiln-ai."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[kiln.app](https://kiln.app)"
          },
          {
            Item: "Desktop download",
            Link: "[Desktop download](https://kiln.app/download)"
          },
          {
            Item: "Price and licences",
            Link: "[Price and licences](https://kiln.app/pricing)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://docs.kiln.app)"
          },
          {
            Item: "Source code",
            Link: "[Source code](https://github.com/Kiln-AI/Kiln)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "The pricing page lists the Individual plan as free (desktop app, Python library, local datasets with Git sync, rate-limited Kiln Pro features). Team access is by request and Enterprise is custom; no prices are shown."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kiln",
        content: [
          "**The steps follow the [quickstart guide](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "Download the installer for your system from [kiln.app](https://kiln.app/download) or the releases page.",
          "Mac: drag Kiln into Applications. Windows: run the installer. Linux: read the install script from the quickstart before you run it.",
          "Open the app and create a project.",
          "Connect a model provider: Ollama for local models, or a cloud API key.",
          "Create a task with a prompt and input and output format, then run it and rate the results."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware and Platform Requirements",
        items: [
          "**Platforms.** Release builds for macOS (Apple Silicon and Intel), Windows and Linux (x64 and ARM).",
          "**Local models.** The model runs in Ollama, vLLM or llama.cpp, so memory needs follow the model you choose there.",
          "**Cloud models.** With a cloud provider the model runs on its side, not on your computer."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Kiln"
        ],
        rows: [
          {
            Attribute: "Version",
            Kiln: "1.3.1"
          },
          {
            Attribute: "Released",
            Kiln: "3 December 2026"
          },
          {
            Attribute: "Last updated",
            Kiln: "Last commit 24 December 2026"
          },
          {
            Attribute: "Licence",
            Kiln: "Python library MIT; desktop app under the Kiln AI Desktop EULA (free, source-available)"
          },
          {
            Attribute: "Platform",
            Kiln: "Desktop app for macOS, Windows, Linux; Python library"
          },
          {
            Attribute: "Price",
            Kiln: "Free for individuals; Team by request, Enterprise custom"
          },
          {
            Attribute: "Maker",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "What Kiln Does",
        content: [
          "**Kiln is a workbench for the AI development loop.** The README lists evals, prompts, RAG, fine-tuning, synthetic data generation, agents, tools and MCP, dataset management and Git-based team sync, all working on one task and dataset.",
          "The documentation describes defining a task with a prompt and input and output schema, generating synthetic examples with topic trees, rating outputs, building evals with LLM or code judges, and then comparing prompts, models and fine-tunes against those evals.",
          "Kiln also has a built-in MCP server, so an agent such as Claude Code, Codex or OpenCode can create tasks, run evals and compare models in the app, according to the README."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "Models, Providers and Fine-Tuning",
        content: [
          "**Kiln connects to many model providers; its guided fine-tuning dispatches jobs to cloud tuning services.** The documentation lists Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI and any OpenAI-compatible API such as vLLM, LM Studio or a llama.cpp server."
        ],
        columns: [
          "Item",
          "What the project says"
        ],
        rows: [
          {
            Item: "Local providers",
            "What the project says": "Ollama, vLLM, llama.cpp, other OpenAI-compatible servers"
          },
          {
            Item: "Cloud providers",
            "What the project says": "OpenAI, Anthropic, Gemini, OpenRouter and more, with your own keys"
          },
          {
            Item: "Guided fine-tuning",
            "What the project says": "Google Vertex, Fireworks.ai, Together AI; own infrastructure optional"
          },
          {
            Item: "Deploying tunes",
            "What the project says": "Fireworks and Together serverless, pay per token (docs)"
          },
          {
            Item: "Evals",
            "What the project says": "LLM and code judges; Eval Builder is a Kiln Pro feature"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Evals.** Build an eval with LLM or code judges and compare two prompts or models on it.",
          "**Synthetic data.** Use topic trees to generate more examples for a small dataset.",
          "**Fine-tuning.** Send your rated dataset to a supported tuning provider, then evaluate the result against the same evals.",
          "**Coding agent.** Connect Claude Code, Codex or OpenCode to the built-in MCP server."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Blaming the app for weak answers.** The [troubleshooting guide](https://docs.kiln.app/docs/troubleshooting-and-logs) says most reports are model failures; try a stronger model and read the error message.",
          "**Forcing structured output on any model.** A model may return invalid JSON; use a suggested JSON model, or plain text if you need no schema.",
          "**Looking for a custom Ollama model in the wrong place.** After `ollama pull`, untested models appear under “Untested”.",
          "**Giving up at a Windows warning.** An “unrecognized app” notice can appear after an update; check the file source before you choose More info."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The project says datasets stay on your machine; what leaves it depends on the providers and features you switch on.** The privacy page says Kiln stores prompts, outputs, ratings and fine-tuning jobs as plain JSON files, and that API calls go straight from your computer to the provider you choose."
        ],
        items: [
          "According to the documentation, the desktop app collects UI analytics through PostHog (pages visited, actions taken); it says analytics never include dataset content, model inputs or outputs, project names or API keys, and may be tied to an email address you register.",
          "The documentation says the Python library does not collect analytics.",
          "Kiln Pro features (AI Assistant, Eval Builder) run on the maker's servers and are described as opt-in.",
          "With a cloud provider or a cloud tuning service, the text you send does leave your machine; with Ollama or another local server on your own hardware, the project says it does not.",
          "The EULA is issued by Chesterfield Laboratories Inc., is governed by the laws of Canada and says the app is not tailored to industry rules such as HIPAA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln vs. Alternatives",
        content: [
          "These evaluation and fine-tuning tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Kiln",
            "Pick it when": "You want evals, synthetic data and guided fine-tuning in one desktop app",
            Price: "Free app; MIT library"
          },
          {
            Tool: "[Langfuse](/power-local-llm/langfuse-review)",
            "Pick it when": "You need LLM tracing and evaluations on a self-hosted server",
            Price: "Freemium; MIT core"
          },
          {
            Tool: "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            "Pick it when": "You want to fine-tune open models yourself on your own GPU",
            Price: "Free; Apache-2.0"
          },
          {
            Tool: "[Unsloth](/power-local-llm/unsloth-review)",
            "Pick it when": "You want fast local fine-tuning with code or a studio UI",
            Price: "Free; Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Kiln free?",
            a: "The desktop app is free to use under the Kiln AI Desktop EULA, the Python library is MIT, and the pricing page lists the Individual plan as free. Team access is by request and Enterprise is custom; the page shows no prices."
          },
          {
            q: "Is Kiln open source?",
            a: "Partly. The repository says the Python library and REST server are MIT-licensed, while the desktop app is source-available under the Kiln AI Desktop EULA and free to use. GitHub shows no single licence for the repository."
          },
          {
            q: "Can Kiln work offline?",
            a: "According to the project, yes: connect a local provider such as Ollama, vLLM or llama.cpp and your datasets and model calls stay on your machine. Cloud features such as guided fine-tuning and Kiln Pro need internet access."
          },
          {
            q: "Which models can Kiln fine-tune?",
            a: "The fine-tuning guide names Google Vertex (Gemini Flash models), Fireworks.ai (open-weight models such as Qwen, Kimi, GLM, Gemma and Llama) and Together AI (Llama and Qwen) as providers. The list changes, so check the current guide."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kiln suits developers and product teams who want one desktop workspace for task definition, evals, synthetic data and fine-tuning, and who either use local models through Ollama or accept cloud providers with their own API keys.",
          "The reservations: guided fine-tuning runs on cloud services, the desktop app is source-available rather than open source, it sends UI analytics (according to the documentation), Kiln Pro features run on the maker’s servers, and the EULA says the app is not tailored to rules such as HIPAA."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Project website](https://kiln.app) — features and positioning.",
          "[Pricing page](https://kiln.app/pricing) — plans.",
          "[Privacy and local mode](https://kiln.app/solutions/privacy-and-local) — local mode and telemetry.",
          "[Privacy documentation](https://docs.kiln.app/docs/privacy) — analytics and data handling.",
          "[Models and AI providers](https://docs.kiln.app/docs/models-and-ai-providers) — supported providers.",
          "[Fine-tuning guide](https://docs.kiln.app/docs/fine-tuning-guide) — tuning providers.",
          "[Desktop app EULA](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — licence and governing law.",
          "[GitHub repository](https://github.com/Kiln-AI/Kiln) — README, licence and releases."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Unsloth review](/power-local-llm/unsloth-review) — fine-tuning open models locally.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "one dataset for every technique",
      fact: "The README describes Kiln as a free, local-first workbench where a single task and dataset flow through evals, prompts, fine-tuning, RAG, agents and synthetic data.",
      sourceUrl: "https://github.com/Kiln-AI/Kiln#readme",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-de.webp",
    title: "Kiln Rezension: Kostenlose KI-Werkbank für Evals, synthetische Daten und Fine-Tuning",
    seoTitle: "Kiln Rezension: KI-Evals und Fine-Tuning, lokal möglich",
    intro: "Kiln ist eine Desktop-App mit Python-Bibliothek, um KI-Aufgaben zu bauen und zu bewerten: Evals, Prompts, synthetische Daten, Fine-Tuning, RAG und Agenten in einem Arbeitsbereich. Laut Projekt liegen die Datensätze als lokale JSON-Dateien vor und Kiln kann mit Ollama vollständig offline arbeiten; Fine-Tuning und einige optionale Funktionen nutzen Cloud-Dienste. Diese Rezension behandelt Lizenz, Modelle, Datenschutz und Grenzen.",
    metaDescription: "Kiln: kostenlose Desktop-App und MIT-Python-Bibliothek für Evals, synthetische Daten und Fine-Tuning. Ein Datensatz für den ganzen KI-Ablauf, mit Ollama.",
    twitterDescription: "Kiln: kostenlose Desktop-App und MIT-Python-Bibliothek für Evals, synthetische Daten und Fine-Tuning. Ein Datensatz für den ganzen KI-Ablauf, mit Ollama.",
    audience: "Entwickler und Produktteams, die einen Arbeitsbereich für Evals, Datensätze und Fine-Tuning suchen und wissen müssen, was lokal läuft, was in die Cloud geht und unter welcher Lizenz.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "kiln test",
      "kiln ai fine-tuning",
      "kiln ai evals",
      "kiln ai synthetische daten",
      "kiln ai ollama offline"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln ist eine kostenlose Desktop-App und MIT-lizenzierte Python-Bibliothek, in der eine Aufgabe und ein Datensatz durch Evals, Prompts, Fine-Tuning, RAG, Agenten und synthetische Daten laufen.** Sie läuft unter macOS, Windows und Linux und kann laut Projekt mit Ollama vollständig offline arbeiten. Das geführte Fine-Tuning geht an Cloud-Dienste.",
    quickAnswerTop: {
      de: {
        question: "Läuft Kiln mit lokalen Modellen?",
        answer: "Ja, laut Projekt. Kiln kann sich mit Ollama, vLLM, llama.cpp oder einem anderen OpenAI-kompatiblen Server auf Ihrem eigenen Rechner verbinden; in diesem Aufbau verlassen Ihre Datensätze ihn laut Projekt nicht. Das geführte Fine-Tuning ist nicht lokal: Die Anleitung nennt Google Vertex, Fireworks.ai und Together AI als Tuning-Anbieter.",
        bullets: [
          "Desktop-App kostenlos nutzbar unter der Kiln AI Desktop EULA (Quellcode einsehbar); Python-Bibliothek unter MIT.",
          "Optionale Kiln-Pro-Funktionen (AI Assistant, Eval Builder) laufen auf den Servern des Herstellers.",
          "Neuestes Release: 1.3.1 vom 3. Dezember 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Kiln holen",
        anchor: "get-it"
      },
      {
        label: "Kiln einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Plattformen",
        anchor: "hardware-requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-kiln"
      },
      {
        label: "Editionen und KI",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln ist eine kostenlose Desktop-App mit Python-Bibliothek, um KI-Aufgaben mit Evals, synthetischen Daten, Fine-Tuning, RAG und Agenten zu bauen, mit lokalen oder Cloud-Modellen."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben eine Aufgabe, sammeln oder erzeugen Beispiele, bewerten die Ausgaben und vergleichen Modelle. Kiln speichert die Daten als JSON-Dateien auf Ihrem Rechner, und Sie wählen, welcher Modellanbieter, lokal oder Cloud, die Arbeit erledigt."
          }
        ],
        items: [
          "Kostenlose Desktop-App für macOS, Windows und Linux; die Python-Bibliothek steht unter MIT, die App ist unter der Kiln AI Desktop EULA einsehbar (source-available).",
          "Lokaler Modus: Ollama, vLLM, llama.cpp oder ein OpenAI-kompatibler Server lassen sich anbinden; laut Projekt bleibt die Arbeit dann auf Ihrem Rechner.",
          "Die Cloud ist optional: Laut Projekt gehen API-Aufrufe direkt von Ihrem Rechner zum Anbieter; das geführte Fine-Tuning läuft über Google Vertex, Fireworks.ai oder Together AI.",
          "Die Desktop-App sendet UI-Analysedaten über PostHog; laut Dokumentation enthalten sie keine Datensatzinhalte, Modellein- und -ausgaben, Projektnamen oder API-Schlüssel.",
          "Neuestes Release: 1.3.1 (3. Dezember 2026); neuester Commit: 24. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Beruht auf Website, Dokumentation und Repository des Projekts; PromptQuorum hat Kiln nicht selbst ausprobiert."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kiln bekommen",
        content: [
          "**Laden Sie die Kiln-Desktop-App für macOS, Windows oder Linux herunter oder installieren Sie die Python-Bibliothek mit pip.** Das Release 1.3.1 enthält eine .dmg für macOS (Apple Silicon), eine .dmg für macOS (Intel) sowie .zip-Dateien für Windows und Linux (x64 und ARM); das Bibliothekspaket heißt kiln-ai."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[kiln.app](https://kiln.app)"
          },
          {
            Angebot: "Desktop-Download",
            Link: "[Desktop-Download](https://kiln.app/download)"
          },
          {
            Angebot: "Preis und Lizenzen",
            Link: "[Preis und Lizenzen](https://kiln.app/pricing)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://docs.kiln.app)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Quellcode](https://github.com/Kiln-AI/Kiln)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "Die Preisseite nennt den Individual-Tarif kostenlos (Desktop-App, Python-Bibliothek, lokale Datensätze mit Git-Sync, ratenbegrenzte Kiln-Pro-Funktionen). Team-Zugang gibt es auf Anfrage, Enterprise individuell; Preise werden nicht genannt."
      },
      setup: {
        id: "setup",
        title: "Kiln einrichten",
        content: [
          "**Die Schritte folgen der [Schnellstart-Anleitung](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "Installer für Ihr System von [kiln.app](https://kiln.app/download) oder der Release-Seite laden.",
          "Mac: Kiln in „Programme“ ziehen. Windows: Installer starten. Linux: das Installationsskript aus dem Schnellstart vor dem Ausführen lesen.",
          "App öffnen und ein Projekt anlegen.",
          "Einen Modellanbieter verbinden: Ollama für lokale Modelle oder einen Cloud-API-Schlüssel.",
          "Eine Aufgabe mit Prompt sowie Ein- und Ausgabeformat anlegen, ausführen und die Ergebnisse bewerten."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware und Plattformen",
        items: [
          "**Plattformen.** Release-Builds für macOS (Apple Silicon und Intel), Windows und Linux (x64 und ARM).",
          "**Lokale Modelle.** Das Modell läuft in Ollama, vLLM oder llama.cpp; der Speicherbedarf richtet sich nach dem dort gewählten Modell.",
          "**Cloud-Modelle.** Bei einem Cloud-Anbieter läuft das Modell dort, nicht auf Ihrem Rechner."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Kiln"
        ],
        rows: [
          {
            Merkmal: "Version",
            Kiln: "1.3.1"
          },
          {
            Merkmal: "Veröffentlicht",
            Kiln: "3. Dezember 2026"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Kiln: "Letzter Commit 24. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Kiln: "Python-Bibliothek MIT; Desktop-App unter der Kiln AI Desktop EULA (kostenlos, source-available)"
          },
          {
            Merkmal: "Plattform",
            Kiln: "Desktop-App für macOS, Windows, Linux; Python-Bibliothek"
          },
          {
            Merkmal: "Preis",
            Kiln: "Kostenlos für Einzelpersonen; Team auf Anfrage, Enterprise individuell"
          },
          {
            Merkmal: "Entwickler",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Was Kiln kann",
        content: [
          "**Kiln ist eine Werkbank für den KI-Entwicklungszyklus.** Die README nennt Evals, Prompts, RAG, Fine-Tuning, Erzeugung synthetischer Daten, Agenten, Tools und MCP, Datensatzverwaltung und Git-basierte Team-Synchronisierung, alles an einer Aufgabe und einem Datensatz.",
          "Die Dokumentation beschreibt, wie man eine Aufgabe mit Prompt sowie Ein- und Ausgabeschema definiert, synthetische Beispiele mit Themenbäumen erzeugt, Ausgaben bewertet, Evals mit LLM- oder Code-Judges baut und anschließend Prompts, Modelle und Fine-Tunes anhand dieser Evals vergleicht.",
          "Kiln hat außerdem einen integrierten MCP-Server; laut README kann ein Agent wie Claude Code, Codex oder OpenCode damit Aufgaben anlegen, Evals ausführen und Modelle in der App vergleichen."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "Modelle, Anbieter und Fine-Tuning",
        content: [
          "**Kiln verbindet sich mit vielen Modellanbietern; das geführte Fine-Tuning übergibt Aufträge an Cloud-Tuning-Dienste.** Die Dokumentation nennt Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI und jede OpenAI-kompatible API wie vLLM, LM Studio oder einen llama.cpp-Server."
        ],
        columns: [
          "Punkt",
          "Laut Projekt"
        ],
        rows: [
          {
            Punkt: "Lokale Anbieter",
            "Laut Projekt": "Ollama, vLLM, llama.cpp, andere OpenAI-kompatible Server"
          },
          {
            Punkt: "Cloud-Anbieter",
            "Laut Projekt": "OpenAI, Anthropic, Gemini, OpenRouter und mehr, mit eigenen Schlüsseln"
          },
          {
            Punkt: "Geführtes Fine-Tuning",
            "Laut Projekt": "Google Vertex, Fireworks.ai, Together AI; eigene Infrastruktur optional"
          },
          {
            Punkt: "Bereitstellung der Tunes",
            "Laut Projekt": "Fireworks und Together serverless, Abrechnung pro Token (Doku)"
          },
          {
            Punkt: "Evals",
            "Laut Projekt": "LLM- und Code-Judges; Eval Builder ist eine Kiln-Pro-Funktion"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Evals.** Einen Eval mit LLM- oder Code-Judges bauen und zwei Prompts oder Modelle damit vergleichen.",
          "**Synthetische Daten.** Mit Themenbäumen weitere Beispiele für einen kleinen Datensatz erzeugen.",
          "**Fine-Tuning.** Den bewerteten Datensatz an einen unterstützten Tuning-Anbieter senden und das Ergebnis mit denselben Evals prüfen.",
          "**Coding-Agent.** Claude Code, Codex oder OpenCode an den eingebauten MCP-Server anbinden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Schwache Antworten der App anlasten.** Laut [Fehlerbehebung](https://docs.kiln.app/docs/troubleshooting-and-logs) sind die meisten Meldungen Modellfehler; stärkeres Modell probieren und die Fehlermeldung lesen.",
          "**Strukturierte Ausgabe bei jedem Modell erzwingen.** Ein Modell kann ungültiges JSON liefern; ein empfohlenes JSON-Modell nutzen oder ohne Schema reinen Text.",
          "**Eigenes Ollama-Modell am falschen Ort suchen.** Nach `ollama pull` stehen ungetestete Modelle unter „Untested“.",
          "**Bei der Windows-Warnung aufgeben.** Nach Updates kann „Unrecognized App“ erscheinen; vor „More Info“ die Herkunft der Datei prüfen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Projekt bleiben die Datensätze auf Ihrem Rechner; was ihn verlässt, hängt von den Anbietern und Funktionen ab, die Sie aktivieren.** Die Datenschutzseite sagt, Kiln speichere Prompts, Ausgaben, Bewertungen und Fine-Tuning-Aufträge als einfache JSON-Dateien, und API-Aufrufe gingen direkt von Ihrem Rechner an den gewählten Anbieter."
        ],
        items: [
          "Laut Dokumentation erfasst die Desktop-App UI-Analysedaten über PostHog (besuchte Seiten, ausgeführte Aktionen); sie enthielten nie Datensatzinhalte, Modellein- oder -ausgaben, Projektnamen oder API-Schlüssel und könnten einer registrierten E-Mail-Adresse zugeordnet werden.",
          "Laut Dokumentation erfasst die Python-Bibliothek keine Analysedaten.",
          "Kiln-Pro-Funktionen (AI Assistant, Eval Builder) laufen auf den Servern des Herstellers und werden als Opt-in beschrieben.",
          "Bei einem Cloud-Anbieter oder Cloud-Tuning-Dienst verlässt der gesendete Text Ihren Rechner; mit Ollama oder einem anderen lokalen Server auf eigener Hardware ist das laut Projekt nicht der Fall.",
          "Die EULA stammt von Chesterfield Laboratories Inc., unterliegt kanadischem Recht und besagt, die App sei nicht auf branchenspezifische Vorschriften wie HIPAA zugeschnitten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln im Vergleich",
        content: [
          "Diese Werkzeuge für Evaluierung und Fine-Tuning stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "Kiln",
            "Wählen, wenn": "Sie wollen Evals, synthetische Daten und geführtes Fine-Tuning in einer Desktop-App",
            Preis: "Kostenlose App; MIT-Bibliothek"
          },
          {
            Tool: "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Wählen, wenn": "Sie brauchen LLM-Tracing und Evaluierungen auf einem selbst gehosteten Server",
            Preis: "Freemium; MIT-Kern"
          },
          {
            Tool: "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            "Wählen, wenn": "Sie wollen offene Modelle selbst auf der eigenen GPU feintunen",
            Preis: "Kostenlos; Apache-2.0"
          },
          {
            Tool: "[Unsloth](/de/power-local-llm/unsloth-review)",
            "Wählen, wenn": "Sie wollen schnelles lokales Fine-Tuning per Code oder Studio-Oberfläche",
            Preis: "Kostenlos; Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Kiln kostenlos?",
            a: "Die Desktop-App ist unter der Kiln AI Desktop EULA kostenlos nutzbar, die Python-Bibliothek steht unter MIT, und die Preisseite nennt den Individual-Tarif kostenlos. Team-Zugang gibt es auf Anfrage, Enterprise individuell; Preise zeigt die Seite nicht."
          },
          {
            q: "Ist Kiln Open Source?",
            a: "Teilweise. Laut Repository stehen die Python-Bibliothek und der REST-Server unter MIT, während die Desktop-App unter der Kiln AI Desktop EULA einsehbar (source-available) und kostenlos nutzbar ist. GitHub zeigt für das Repository keine einheitliche Lizenz an."
          },
          {
            q: "Funktioniert Kiln offline?",
            a: "Laut Projekt ja: Binden Sie einen lokalen Anbieter wie Ollama, vLLM oder llama.cpp an, dann bleiben Datensätze und Modellaufrufe auf Ihrem Rechner. Cloud-Funktionen wie das geführte Fine-Tuning und Kiln Pro brauchen Internet."
          },
          {
            q: "Welche Modelle kann Kiln feintunen?",
            a: "Die Fine-Tuning-Anleitung nennt Google Vertex (Gemini-Flash-Modelle), Fireworks.ai (offene Modelle wie Qwen, Kimi, GLM, Gemma und Llama) und Together AI (Llama und Qwen) als Anbieter. Die Liste ändert sich, prüfen Sie die aktuelle Anleitung."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Kiln eignet sich für Entwickler und Produktteams, die einen Desktop-Arbeitsbereich für Aufgabendefinition, Evals, synthetische Daten und Fine-Tuning suchen und entweder lokale Modelle über Ollama nutzen oder Cloud-Anbieter mit eigenen API-Schlüsseln akzeptieren.",
          "Die Vorbehalte: Das geführte Fine-Tuning läuft in Cloud-Diensten, die Desktop-App ist source-available statt Open Source, sie sendet laut Dokumentation UI-Analysedaten, Kiln-Pro-Funktionen laufen auf den Servern des Herstellers, und laut EULA ist die App nicht auf Vorschriften wie HIPAA zugeschnitten."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Projekt-Website](https://kiln.app) — Funktionen und Positionierung.",
          "[Preisseite](https://kiln.app/pricing) — Tarife.",
          "[Datenschutz und lokaler Modus](https://kiln.app/solutions/privacy-and-local) — lokaler Modus und Telemetrie.",
          "[Datenschutz-Dokumentation](https://docs.kiln.app/docs/privacy) — Analysedaten und Datenverarbeitung.",
          "[Modelle und KI-Anbieter](https://docs.kiln.app/docs/models-and-ai-providers) — unterstützte Anbieter.",
          "[Fine-Tuning-Anleitung](https://docs.kiln.app/docs/fine-tuning-guide) — Tuning-Anbieter.",
          "[EULA der Desktop-App](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — Lizenz und anwendbares Recht.",
          "[GitHub-Repository](https://github.com/Kiln-AI/Kiln) — README, Lizenz und Releases."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Unsloth Rezension](/de/power-local-llm/unsloth-review) — offene Modelle lokal feintunen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-es.webp",
    title: "Reseña de Kiln: banco de trabajo de IA gratuito para evals, datos sintéticos y fine-tuning",
    seoTitle: "Reseña de Kiln: evals y fine-tuning de IA, modo local",
    intro: "Kiln es una aplicación de escritorio con biblioteca de Python para crear y evaluar tareas de IA: evals, prompts, datos sintéticos, fine-tuning, RAG y agentes en un solo espacio de trabajo. Según el proyecto, los conjuntos de datos son archivos JSON locales y Kiln puede funcionar sin conexión con Ollama, mientras que el fine-tuning y algunas funciones opcionales usan servicios en la nube. Esta reseña cubre licencia, modelos, privacidad y límites.",
    metaDescription: "Kiln es una app gratuita de escritorio y biblioteca Python MIT para evals, datos sintéticos y fine-tuning: un dataset para todo el flujo de IA, con Ollama.",
    twitterDescription: "Kiln es una app gratuita de escritorio y biblioteca Python MIT para evals, datos sintéticos y fine-tuning: un dataset para todo el flujo de IA, con Ollama.",
    audience: "Desarrolladores y equipos de producto que quieren un solo espacio para evals, datos y fine-tuning y necesitan saber qué se ejecuta en local, qué va a la nube y con qué licencia.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "reseña kiln",
      "kiln ai fine-tuning",
      "kiln ai evals",
      "kiln ai datos sintéticos",
      "kiln ai ollama sin conexión"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln es una app de escritorio gratuita y una biblioteca Python con licencia MIT en la que una tarea y un dataset pasan por evals, prompts, fine-tuning, RAG, agentes y datos sintéticos.** Funciona en macOS, Windows y Linux, y el proyecto dice que puede trabajar sin conexión con Ollama. El fine-tuning guiado se envía a servicios en la nube.",
    quickAnswerTop: {
      es: {
        question: "¿Kiln funciona con modelos locales?",
        answer: "Sí, según el proyecto. Kiln puede conectarse a Ollama, vLLM, llama.cpp u otro servidor compatible con OpenAI en tu propio equipo, y en ese caso el proyecto dice que tus conjuntos de datos no salen de él. El fine-tuning guiado no es local: la guía nombra a Google Vertex, Fireworks.ai y Together AI como proveedores de ajuste.",
        bullets: [
          "App de escritorio gratuita bajo la Kiln AI Desktop EULA (código visible); biblioteca Python bajo MIT.",
          "Las funciones opcionales de Kiln Pro (AI Assistant, Eval Builder) se ejecutan en los servidores del fabricante.",
          "Última versión: 1.3.1, publicada el 3 de diciembre de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Kiln",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Kiln",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y plataforma",
        anchor: "hardware-requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-kiln"
      },
      {
        label: "Ediciones e IA",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln es una app de escritorio gratuita con biblioteca de Python para crear tareas de IA con evals, datos sintéticos, fine-tuning, RAG y agentes, con modelos locales o en la nube."
          },
          {
            type: "plain-terms",
            text: "Describes una tarea, reúnes o generas ejemplos, valoras las salidas y comparas modelos. Kiln guarda los datos como archivos JSON en tu equipo y tú eliges qué proveedor de modelos, local o en la nube, hace el trabajo."
          }
        ],
        items: [
          "App de escritorio gratuita para macOS, Windows y Linux; la biblioteca Python es MIT y la app es de código visible (source-available) bajo la Kiln AI Desktop EULA.",
          "Modo local: conecta Ollama, vLLM, llama.cpp o un servidor compatible con OpenAI, y según el proyecto el trabajo se queda en tu equipo.",
          "La nube es opcional: según el proyecto, las llamadas a la API van directamente de tu equipo al proveedor; el fine-tuning guiado va a Google Vertex, Fireworks.ai o Together AI.",
          "La app de escritorio recoge analíticas de la interfaz con PostHog; la documentación dice que excluyen el contenido de los datos, las entradas y salidas de los modelos, los nombres de proyecto y las claves de API.",
          "Última versión: 1.3.1 (3 de diciembre de 2026); último commit: 24 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web, la documentación y el repositorio del proyecto; PromptQuorum no ha probado Kiln."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Kiln",
        content: [
          "**Descarga la app de escritorio de Kiln para macOS, Windows o Linux, o instala la biblioteca de Python con pip.** La versión 1.3.1 incluye un .dmg para macOS Apple Silicon, un .dmg para macOS Intel y archivos .zip para Windows y Linux (x64 y ARM); el paquete de la biblioteca se llama kiln-ai."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[kiln.app](https://kiln.app)"
          },
          {
            Elemento: "Descarga de escritorio",
            Enlace: "[Descarga de escritorio](https://kiln.app/download)"
          },
          {
            Elemento: "Precio y licencias",
            Enlace: "[Precio y licencias](https://kiln.app/pricing)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://docs.kiln.app)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Código fuente](https://github.com/Kiln-AI/Kiln)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "La página de precios indica que el plan Individual es gratuito (app de escritorio, biblioteca Python, datos locales con sincronización Git, funciones de Kiln Pro con límite de uso). El acceso Team es por solicitud y Enterprise a medida; no se muestran precios."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Kiln",
        content: [
          "**Los pasos siguen la [guía de inicio rápido](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema en [kiln.app](https://kiln.app/download) o en la página de versiones.",
          "Mac: arrastra Kiln a Aplicaciones. Windows: ejecuta el instalador. Linux: lee el script de la guía antes de ejecutarlo.",
          "Abre la app y crea un proyecto.",
          "Conecta un proveedor de modelos: Ollama para modelos locales o una clave de API en la nube.",
          "Crea una tarea con prompt y formato de entrada y salida, ejecútala y valora los resultados."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware y plataforma",
        items: [
          "**Plataformas.** Versiones para macOS (Apple Silicon e Intel), Windows y Linux (x64 y ARM).",
          "**Modelos locales.** El modelo corre en Ollama, vLLM o llama.cpp, así que la memoria depende del modelo que elijas allí.",
          "**Modelos en la nube.** Con un proveedor en la nube el modelo corre en sus servidores."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Kiln"
        ],
        rows: [
          {
            Atributo: "Versión",
            Kiln: "1.3.1"
          },
          {
            Atributo: "Publicada",
            Kiln: "3 de diciembre de 2026"
          },
          {
            Atributo: "Última actualización",
            Kiln: "Último commit el 24 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Kiln: "Biblioteca Python MIT; app de escritorio bajo la Kiln AI Desktop EULA (gratuita, source-available)"
          },
          {
            Atributo: "Plataforma",
            Kiln: "App de escritorio para macOS, Windows, Linux; biblioteca Python"
          },
          {
            Atributo: "Precio",
            Kiln: "Gratis para particulares; Team por solicitud, Enterprise a medida"
          },
          {
            Atributo: "Autor",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Qué hace Kiln",
        content: [
          "**Kiln es un banco de trabajo para el ciclo de desarrollo de IA.** El README enumera evals, prompts, RAG, fine-tuning, generación de datos sintéticos, agentes, herramientas y MCP, gestión de conjuntos de datos y sincronización de equipo con Git, todo sobre una misma tarea y un mismo conjunto de datos.",
          "La documentación describe cómo definir una tarea con un prompt y un esquema de entrada y salida, generar ejemplos sintéticos con árboles de temas, valorar salidas, crear evals con jueces LLM o de código y comparar después prompts, modelos y fine-tunes con esos evals.",
          "Kiln tiene además un servidor MCP integrado, de modo que, según el README, un agente como Claude Code, Codex u OpenCode puede crear tareas, ejecutar evals y comparar modelos en la app."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "Modelos, proveedores y fine-tuning",
        content: [
          "**Kiln se conecta a muchos proveedores de modelos; su fine-tuning guiado envía los trabajos a servicios de ajuste en la nube.** La documentación enumera Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI y cualquier API compatible con OpenAI, como vLLM, LM Studio o un servidor llama.cpp."
        ],
        columns: [
          "Elemento",
          "Qué dice el proyecto"
        ],
        rows: [
          {
            Elemento: "Proveedores locales",
            "Qué dice el proyecto": "Ollama, vLLM, llama.cpp, otros servidores compatibles con OpenAI"
          },
          {
            Elemento: "Proveedores en la nube",
            "Qué dice el proyecto": "OpenAI, Anthropic, Gemini, OpenRouter y más, con tus propias claves"
          },
          {
            Elemento: "Fine-tuning guiado",
            "Qué dice el proyecto": "Google Vertex, Fireworks.ai, Together AI; infraestructura propia opcional"
          },
          {
            Elemento: "Despliegue de los ajustes",
            "Qué dice el proyecto": "Fireworks y Together serverless, pago por token (docs)"
          },
          {
            Elemento: "Evals",
            "Qué dice el proyecto": "Jueces LLM y de código; Eval Builder es una función de Kiln Pro"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Evals.** Crea un eval con jueces LLM o de código y compara dos prompts o modelos.",
          "**Datos sintéticos.** Usa árboles de temas para generar más ejemplos de un dataset pequeño.",
          "**Fine-tuning.** Envía el dataset valorado a un proveedor compatible y evalúa el resultado con los mismos evals.",
          "**Agente de código.** Conecta Claude Code, Codex u OpenCode al servidor MCP integrado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Culpar a la app de respuestas flojas.** La [guía de problemas](https://docs.kiln.app/docs/troubleshooting-and-logs) dice que la mayoría son fallos del modelo; prueba uno más potente y lee el error.",
          "**Forzar salida estructurada en cualquier modelo.** Un modelo puede devolver JSON no válido; usa uno recomendado para JSON o texto plano si no necesitas esquema.",
          "**Buscar tu modelo de Ollama en otro sitio.** Tras `ollama pull`, los modelos no probados aparecen en «Untested».",
          "**Rendirse ante el aviso de Windows.** Tras una actualización puede salir «Unrecognized App»; comprueba el origen antes de pulsar More Info."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el proyecto, los conjuntos de datos se quedan en tu equipo; lo que sale depende de los proveedores y funciones que actives.** La página de privacidad dice que Kiln guarda prompts, salidas, valoraciones y trabajos de fine-tuning como archivos JSON simples y que las llamadas a la API van directamente de tu equipo al proveedor que elijas."
        ],
        items: [
          "Según la documentación, la app de escritorio recoge analíticas de la interfaz con PostHog (páginas visitadas, acciones realizadas); afirma que nunca incluyen contenido de los datos, entradas o salidas de modelos, nombres de proyecto ni claves de API, y que pueden asociarse al correo que registres.",
          "La documentación dice que la biblioteca de Python no recoge analíticas.",
          "Las funciones de Kiln Pro (AI Assistant, Eval Builder) se ejecutan en los servidores del fabricante y se describen como opcionales.",
          "Con un proveedor en la nube o un servicio de ajuste en la nube, el texto que envías sale de tu equipo; con Ollama u otro servidor local en tu hardware, el proyecto dice que no.",
          "La EULA la emite Chesterfield Laboratories Inc., se rige por las leyes de Canadá y dice que la app no está adaptada a normas sectoriales como HIPAA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln frente a las alternativas",
        content: [
          "Estas herramientas de evaluación y fine-tuning también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Kiln",
            "Elígela cuando": "Quieres evals, datos sintéticos y fine-tuning guiado en una app de escritorio",
            Precio: "App gratuita; biblioteca MIT"
          },
          {
            Herramienta: "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Elígela cuando": "Necesitas trazas de LLM y evaluaciones en un servidor autoalojado",
            Precio: "Freemium; núcleo MIT"
          },
          {
            Herramienta: "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            "Elígela cuando": "Quieres ajustar modelos abiertos tú mismo en tu propia GPU",
            Precio: "Gratis; Apache-2.0"
          },
          {
            Herramienta: "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Elígela cuando": "Quieres fine-tuning local rápido con código o una interfaz Studio",
            Precio: "Gratis; Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Kiln es gratis?",
            a: "La app de escritorio es gratuita bajo la Kiln AI Desktop EULA, la biblioteca Python es MIT y la página de precios indica que el plan Individual es gratuito. El acceso Team es por solicitud y Enterprise a medida; la página no muestra precios."
          },
          {
            q: "¿Kiln es de código abierto?",
            a: "En parte. Según el repositorio, la biblioteca Python y el servidor REST son MIT, mientras que la app de escritorio es de código visible (source-available) bajo la Kiln AI Desktop EULA y gratuita. GitHub no muestra una única licencia para el repositorio."
          },
          {
            q: "¿Kiln funciona sin conexión?",
            a: "Según el proyecto, sí: conecta un proveedor local como Ollama, vLLM o llama.cpp y tus conjuntos de datos y llamadas a modelos se quedan en tu equipo. Las funciones en la nube, como el fine-tuning guiado y Kiln Pro, necesitan internet."
          },
          {
            q: "¿Qué modelos puede ajustar Kiln?",
            a: "La guía de fine-tuning nombra como proveedores a Google Vertex (modelos Gemini Flash), Fireworks.ai (modelos abiertos como Qwen, Kimi, GLM, Gemma y Llama) y Together AI (Llama y Qwen). La lista cambia, así que consulta la guía actual."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Kiln encaja con desarrolladores y equipos de producto que quieren un espacio de escritorio para definir tareas, hacer evals, generar datos sintéticos y ajustar modelos, y que usan modelos locales con Ollama o aceptan proveedores en la nube con sus propias claves de API.",
          "Las reservas: el fine-tuning guiado se ejecuta en servicios en la nube, la app de escritorio es source-available y no de código abierto, envía, según la documentación, analíticas de la interfaz, las funciones de Kiln Pro se ejecutan en los servidores del fabricante y la EULA dice que la app no está adaptada a normas como HIPAA."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web del proyecto](https://kiln.app) — funciones y posicionamiento.",
          "[Página de precios](https://kiln.app/pricing) — planes.",
          "[Privacidad y modo local](https://kiln.app/solutions/privacy-and-local) — modo local y telemetría.",
          "[Documentación de privacidad](https://docs.kiln.app/docs/privacy) — analíticas y tratamiento de datos.",
          "[Modelos y proveedores de IA](https://docs.kiln.app/docs/models-and-ai-providers) — proveedores compatibles.",
          "[Guía de fine-tuning](https://docs.kiln.app/docs/fine-tuning-guide) — proveedores de ajuste.",
          "[EULA de la app de escritorio](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — licencia y ley aplicable.",
          "[Repositorio de GitHub](https://github.com/Kiln-AI/Kiln) — README, licencia y versiones."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Unsloth](/es/power-local-llm/unsloth-review) — fine-tuning de modelos abiertos en local.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-fr.webp",
    title: "Avis Kiln : atelier d’IA gratuit pour les évals, les données synthétiques et le fine-tuning",
    seoTitle: "Avis Kiln : évals et fine-tuning d’IA, mode local",
    intro: "Kiln est une application de bureau avec une bibliothèque Python pour concevoir et évaluer des tâches d’IA : évals, prompts, données synthétiques, fine-tuning, RAG et agents dans un seul espace de travail. Selon le projet, les jeux de données sont des fichiers JSON locaux et Kiln peut fonctionner hors ligne avec Ollama, tandis que le fine-tuning et certaines fonctions optionnelles passent par des services cloud. Cet avis couvre la licence, les modèles, la confidentialité et les limites.",
    metaDescription: "Kiln, appli gratuite et bibliothèque Python MIT pour évals, données synthétiques et fine-tuning : un jeu de données pour tout le flux, avec Ollama.",
    twitterDescription: "Kiln, appli gratuite et bibliothèque Python MIT pour évals, données synthétiques et fine-tuning : un jeu de données pour tout le flux, avec Ollama.",
    audience: "Développeurs et équipes produit qui veulent un seul espace pour les évals, les jeux de données et le fine-tuning et doivent savoir ce qui tourne en local, ce qui part dans le cloud et sous quelle licence.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "test kiln",
      "kiln ai fine-tuning",
      "kiln ai évals",
      "kiln ai données synthétiques",
      "kiln ai ollama hors ligne"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln est une application de bureau gratuite et une bibliothèque Python sous licence MIT où une même tâche et un même jeu de données passent par les évals, les prompts, le fine-tuning, le RAG, les agents et les données synthétiques.** Elle fonctionne sous macOS, Windows et Linux et, selon le projet, hors ligne avec Ollama. Le fine-tuning guidé est envoyé à des services cloud.",
    quickAnswerTop: {
      fr: {
        question: "Kiln fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui, selon le projet. Kiln peut se connecter à Ollama, vLLM, llama.cpp ou à un autre serveur compatible OpenAI sur votre propre machine, et dans ce cas le projet indique que vos jeux de données ne la quittent pas. Le fine-tuning guidé n’est pas local : le guide cite Google Vertex, Fireworks.ai et Together AI comme fournisseurs de tuning.",
        bullets: [
          "Appli de bureau gratuite sous la Kiln AI Desktop EULA (code consultable) ; bibliothèque Python sous MIT.",
          "Les fonctions optionnelles de Kiln Pro (AI Assistant, Eval Builder) tournent sur les serveurs de l’éditeur.",
          "Dernière version : 1.3.1, publiée le 3 décembre 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Kiln",
        anchor: "get-it"
      },
      {
        label: "Installer Kiln",
        anchor: "setup"
      },
      {
        label: "Matériel et plateformes",
        anchor: "hardware-requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-kiln"
      },
      {
        label: "Éditions et IA",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln est une appli de bureau gratuite avec bibliothèque Python pour concevoir des tâches d’IA avec évals, données synthétiques, fine-tuning, RAG et agents, avec des modèles locaux ou cloud."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez une tâche, vous collectez ou générez des exemples, vous notez les sorties et vous comparez des modèles. Kiln garde les données en fichiers JSON sur votre ordinateur, et vous choisissez quel fournisseur de modèles, local ou cloud, fait le travail."
          }
        ],
        items: [
          "Appli de bureau gratuite pour macOS, Windows et Linux ; la bibliothèque Python est sous MIT, l’appli est à code consultable (source-available) sous la Kiln AI Desktop EULA.",
          "Mode local : connectez Ollama, vLLM, llama.cpp ou un serveur compatible OpenAI, et selon le projet le travail reste sur votre machine.",
          "Le cloud est optionnel : selon le projet, les appels d’API partent directement de votre machine vers le fournisseur ; le fine-tuning guidé passe par Google Vertex, Fireworks.ai ou Together AI.",
          "L’appli de bureau collecte des statistiques d’interface via PostHog ; la documentation indique qu’elles excluent le contenu des jeux de données, les entrées et sorties des modèles, les noms de projet et les clés d’API.",
          "Dernière version : 1.3.1 (3 décembre 2026) ; dernier commit : 24 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur le site, la documentation et le dépôt du projet ; PromptQuorum n’a pas essayé Kiln."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Kiln",
        content: [
          "**Téléchargez l’appli de bureau Kiln pour macOS, Windows ou Linux, ou installez la bibliothèque Python avec pip.** La version 1.3.1 propose un .dmg pour macOS Apple Silicon, un .dmg pour macOS Intel et des fichiers .zip pour Windows et Linux (x64 et ARM) ; le paquet de la bibliothèque s’appelle kiln-ai."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[kiln.app](https://kiln.app)"
          },
          {
            "Élément": "Téléchargement de bureau",
            Lien: "[Téléchargement de bureau](https://kiln.app/download)"
          },
          {
            "Élément": "Prix et licences",
            Lien: "[Prix et licences](https://kiln.app/pricing)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://docs.kiln.app)"
          },
          {
            "Élément": "Code source",
            Lien: "[Code source](https://github.com/Kiln-AI/Kiln)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "La page des tarifs indique que l’offre Individual est gratuite (appli de bureau, bibliothèque Python, jeux de données locaux avec synchronisation Git, fonctions Kiln Pro à débit limité). L’accès Team se fait sur demande et Enterprise sur mesure ; aucun prix n’est affiché."
      },
      setup: {
        id: "setup",
        title: "Installer Kiln",
        content: [
          "**Les étapes suivent le [guide de démarrage](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "Téléchargez l’installeur de votre système sur [kiln.app](https://kiln.app/download) ou sur la page des versions.",
          "Mac : glissez Kiln dans Applications. Windows : lancez l’installeur. Linux : lisez le script du guide avant de l’exécuter.",
          "Ouvrez l’application et créez un projet.",
          "Connectez un fournisseur de modèles : Ollama pour le local, ou une clé d’API cloud.",
          "Créez une tâche avec prompt et format d’entrée et de sortie, lancez-la et notez les résultats."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Matériel et plateformes",
        items: [
          "**Plateformes.** Versions pour macOS (Apple Silicon et Intel), Windows et Linux (x64 et ARM).",
          "**Modèles locaux.** Le modèle tourne dans Ollama, vLLM ou llama.cpp : la mémoire dépend du modèle choisi là.",
          "**Modèles cloud.** Chez un fournisseur cloud, le modèle tourne sur ses serveurs."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Kiln"
        ],
        rows: [
          {
            "Critère": "Version",
            Kiln: "1.3.1"
          },
          {
            "Critère": "Publiée le",
            Kiln: "3 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            Kiln: "Dernier commit le 24 décembre 2026"
          },
          {
            "Critère": "Licence",
            Kiln: "Bibliothèque Python MIT ; appli de bureau sous la Kiln AI Desktop EULA (gratuite, source-available)"
          },
          {
            "Critère": "Plateforme",
            Kiln: "Appli de bureau pour macOS, Windows, Linux ; bibliothèque Python"
          },
          {
            "Critère": "Prix",
            Kiln: "Gratuit pour les particuliers ; Team sur demande, Enterprise sur mesure"
          },
          {
            "Critère": "Auteur",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Ce que fait Kiln",
        content: [
          "**Kiln est un atelier pour la boucle de développement de l’IA.** Le README cite les évals, les prompts, le RAG, le fine-tuning, la génération de données synthétiques, les agents, les outils et MCP, la gestion des jeux de données et la synchronisation d’équipe via Git, le tout autour d’une même tâche et d’un même jeu de données.",
          "La documentation décrit comment définir une tâche avec un prompt et un schéma d’entrée et de sortie, générer des exemples synthétiques avec des arbres de thèmes, noter les sorties, construire des évals avec des juges LLM ou de code, puis comparer prompts, modèles et fine-tunes grâce à ces évals.",
          "Kiln dispose aussi d’un serveur MCP intégré : selon le README, un agent comme Claude Code, Codex ou OpenCode peut ainsi créer des tâches, lancer des évals et comparer des modèles dans l’appli."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "Modèles, fournisseurs et fine-tuning",
        content: [
          "**Kiln se connecte à de nombreux fournisseurs de modèles ; son fine-tuning guidé envoie les jobs à des services de tuning cloud.** La documentation cite Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI et toute API compatible OpenAI comme vLLM, LM Studio ou un serveur llama.cpp."
        ],
        columns: [
          "Élément",
          "Selon le projet"
        ],
        rows: [
          {
            "Élément": "Fournisseurs locaux",
            "Selon le projet": "Ollama, vLLM, llama.cpp, autres serveurs compatibles OpenAI"
          },
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "OpenAI, Anthropic, Gemini, OpenRouter et d’autres, avec vos propres clés"
          },
          {
            "Élément": "Fine-tuning guidé",
            "Selon le projet": "Google Vertex, Fireworks.ai, Together AI ; infrastructure propre en option"
          },
          {
            "Élément": "Déploiement des tunes",
            "Selon le projet": "Fireworks et Together serverless, paiement au token (docs)"
          },
          {
            "Élément": "Évals",
            "Selon le projet": "Juges LLM et de code ; Eval Builder est une fonction de Kiln Pro"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Évals.** Créez une éval avec des juges LLM ou par code et comparez deux prompts ou modèles.",
          "**Données synthétiques.** Utilisez les arbres de thèmes pour générer d’autres exemples.",
          "**Fine-tuning.** Envoyez le jeu noté à un fournisseur compatible puis évaluez le résultat avec les mêmes évals.",
          "**Agent de code.** Reliez Claude Code, Codex ou OpenCode au serveur MCP intégré."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Accuser l’application de réponses faibles.** Le [guide de dépannage](https://docs.kiln.app/docs/troubleshooting-and-logs) indique que la plupart des cas viennent du modèle ; essayez-en un plus fort et lisez l’erreur.",
          "**Imposer une sortie structurée à tout modèle.** Un modèle peut renvoyer un JSON invalide ; choisissez un modèle conseillé pour JSON, ou du texte brut.",
          "**Chercher son modèle Ollama au mauvais endroit.** Après `ollama pull`, les modèles non testés apparaissent sous « Untested ».",
          "**Abandonner devant l’avertissement Windows.** « Unrecognized App » peut apparaître après une mise à jour ; vérifiez l’origine du fichier avant More Info."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le projet, les jeux de données restent sur votre machine ; ce qui en sort dépend des fournisseurs et des fonctions que vous activez.** La page de confidentialité indique que Kiln stocke prompts, sorties, notes et jobs de fine-tuning en simples fichiers JSON, et que les appels d’API partent directement de votre ordinateur vers le fournisseur choisi."
        ],
        items: [
          "Selon la documentation, l’appli de bureau collecte des statistiques d’interface via PostHog (pages visitées, actions effectuées) ; elle précise qu’elles n’incluent jamais le contenu des jeux de données, les entrées ou sorties des modèles, les noms de projet ni les clés d’API, et qu’elles peuvent être liées à l’adresse e-mail que vous enregistrez.",
          "Selon la documentation, la bibliothèque Python ne collecte aucune statistique.",
          "Les fonctions Kiln Pro (AI Assistant, Eval Builder) tournent sur les serveurs de l’éditeur et sont décrites comme optionnelles.",
          "Avec un fournisseur cloud ou un service de tuning cloud, le texte envoyé quitte votre machine ; avec Ollama ou un autre serveur local sur votre matériel, le projet indique que ce n’est pas le cas.",
          "La EULA est émise par Chesterfield Laboratories Inc., relève du droit canadien et indique que l’appli n’est pas adaptée aux réglementations sectorielles comme HIPAA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln face aux alternatives",
        content: [
          "Ces outils d’évaluation et de fine-tuning figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Kiln",
            "À choisir si": "Vous voulez évals, données synthétiques et fine-tuning guidé dans une appli de bureau",
            Prix: "Appli gratuite ; bibliothèque MIT"
          },
          {
            Outil: "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "À choisir si": "Il vous faut du traçage LLM et des évaluations sur un serveur auto-hébergé",
            Prix: "Freemium ; cœur MIT"
          },
          {
            Outil: "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            "À choisir si": "Vous voulez affiner vous-même des modèles ouverts sur votre propre GPU",
            Prix: "Gratuit ; Apache-2.0"
          },
          {
            Outil: "[Unsloth](/fr/power-local-llm/unsloth-review)",
            "À choisir si": "Vous voulez un fine-tuning local rapide par code ou interface Studio",
            Prix: "Gratuit ; Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Kiln est-il gratuit ?",
            a: "L’appli de bureau est gratuite sous la Kiln AI Desktop EULA, la bibliothèque Python est sous MIT et la page des tarifs indique que l’offre Individual est gratuite. L’accès Team se fait sur demande et Enterprise sur mesure ; la page n’affiche pas de prix."
          },
          {
            q: "Kiln est-il open source ?",
            a: "En partie. Selon le dépôt, la bibliothèque Python et le serveur REST sont sous MIT, tandis que l’appli de bureau est à code consultable (source-available) sous la Kiln AI Desktop EULA et gratuite. GitHub n’affiche pas de licence unique pour le dépôt."
          },
          {
            q: "Kiln fonctionne-t-il hors ligne ?",
            a: "Selon le projet, oui : connectez un fournisseur local comme Ollama, vLLM ou llama.cpp et vos jeux de données et appels de modèles restent sur votre machine. Les fonctions cloud, comme le fine-tuning guidé et Kiln Pro, exigent un accès à Internet."
          },
          {
            q: "Quels modèles Kiln peut-il affiner ?",
            a: "Le guide de fine-tuning cite Google Vertex (modèles Gemini Flash), Fireworks.ai (modèles ouverts comme Qwen, Kimi, GLM, Gemma et Llama) et Together AI (Llama et Qwen). La liste évolue, consultez donc le guide actuel."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kiln convient aux développeurs et aux équipes produit qui veulent un espace de bureau pour définir des tâches, faire des évals, générer des données synthétiques et affiner des modèles, et qui utilisent des modèles locaux via Ollama ou acceptent des fournisseurs cloud avec leurs propres clés d’API.",
          "Les réserves : le fine-tuning guidé tourne sur des services cloud, l’appli de bureau est source-available et non open source, elle envoie, selon la documentation, des statistiques d’interface, les fonctions Kiln Pro tournent sur les serveurs de l’éditeur et la EULA indique que l’appli n’est pas adaptée à des règles comme HIPAA."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site du projet](https://kiln.app) — fonctions et positionnement.",
          "[Page des tarifs](https://kiln.app/pricing) — offres.",
          "[Confidentialité et mode local](https://kiln.app/solutions/privacy-and-local) — mode local et télémétrie.",
          "[Documentation sur la confidentialité](https://docs.kiln.app/docs/privacy) — statistiques et traitement des données.",
          "[Modèles et fournisseurs d’IA](https://docs.kiln.app/docs/models-and-ai-providers) — fournisseurs pris en charge.",
          "[Guide de fine-tuning](https://docs.kiln.app/docs/fine-tuning-guide) — fournisseurs de tuning.",
          "[EULA de l’appli de bureau](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — licence et droit applicable.",
          "[Dépôt GitHub](https://github.com/Kiln-AI/Kiln) — README, licence et versions."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Unsloth](/fr/power-local-llm/unsloth-review) — affiner des modèles ouverts en local.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-ja.webp",
    title: "Kilnレビュー：評価・合成データ・ファインチューニングを1つにまとめた無料のAIワークベンチ",
    seoTitle: "Kilnレビュー：AI評価とファインチューニング、ローカル対応",
    intro: "Kilnは、AIタスクの構築と評価のためのデスクトップアプリ兼Pythonライブラリです。評価（evals）、プロンプト、合成データ、ファインチューニング、RAG、エージェントを1つの作業環境で扱えます。プロジェクトによると、データセットはローカルのJSONファイルで、Ollamaを使えば完全オフラインで動作します。ファインチューニングや一部の任意機能はクラウドサービスを使います。このレビューでは、ライセンス、モデル、プライバシー、制約を確認します。",
    metaDescription: "Kilnは評価・合成データ・ファインチューニング向けの無料デスクトップアプリとMITのPythonライブラリ。1つのデータセットでAI開発を進められ、Ollamaに対応します。",
    twitterDescription: "Kilnは評価・合成データ・ファインチューニング向けの無料デスクトップアプリとMITのPythonライブラリ。1つのデータセットでAI開発を進められ、Ollamaに対応します。",
    audience: "評価、データセット、ファインチューニングを1つの環境で扱いたい開発者やプロダクトチームで、何がローカルで動き、何がクラウドに送られ、どのライセンスなのかを知りたい方。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "Kiln レビュー",
      "Kiln AI ファインチューニング",
      "Kiln AI 評価",
      "Kiln AI 合成データ",
      "Kiln AI Ollama オフライン"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kilnは無料のデスクトップアプリとMITライセンスのPythonライブラリで、1つのタスクとデータセットを評価、プロンプト、ファインチューニング、RAG、エージェント、合成データに通して使えます。** macOS、Windows、Linuxで動き、プロジェクトによるとOllamaで完全オフラインでも使えます。ガイド付きファインチューニングはクラウドサービスに送られます。",
    quickAnswerTop: {
      ja: {
        question: "Kilnはローカルモデルで動きますか？",
        answer: "はい、プロジェクトによると動きます。Kilnは自分のマシン上のOllama、vLLM、llama.cpp、その他のOpenAI互換サーバーに接続でき、その構成ではデータセットがマシンの外に出ないとプロジェクトは説明しています。ガイド付きファインチューニングはローカルではなく、ガイドはGoogle Vertex、Fireworks.ai、Together AIをチューニングプロバイダーとして挙げています。",
        bullets: [
          "デスクトップアプリはKiln AI Desktop EULAの下で無料（ソース公開）、PythonライブラリはMIT。",
          "Kiln Proの任意機能（AI Assistant、Eval Builder）は開発元のサーバーで動作します。",
          "最新リリース：1.3.1（2026年12月3日公開）。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Kilnの入手",
        anchor: "get-it"
      },
      {
        label: "Kilnの導入手順",
        anchor: "setup"
      },
      {
        label: "ハードウェアと対応環境",
        anchor: "hardware-requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-kiln"
      },
      {
        label: "エディションとAI",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
      },
      {
        label: "代替候補",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kilnは、評価、合成データ、ファインチューニング、RAG、エージェントでAIタスクを構築できる無料のデスクトップアプリ兼Pythonライブラリで、ローカルモデルにもクラウドモデルにも対応します。"
          },
          {
            type: "plain-terms",
            text: "タスクを定義し、例を集めるか生成し、出力を評価してモデルを比較します。データはお使いのPC上のJSONファイルとして保存され、ローカルかクラウドかのモデルプロバイダーは自分で選びます。"
          }
        ],
        items: [
          "macOS、Windows、Linux向けの無料デスクトップアプリ。PythonライブラリはMIT、アプリはKiln AI Desktop EULAの下でソース公開（source-available）です。",
          "ローカルモード：Ollama、vLLM、llama.cpp、OpenAI互換サーバーを接続すると、プロジェクトによれば作業はマシン内にとどまります。",
          "クラウドは任意：プロジェクトによると、APIリクエストはマシンから直接プロバイダーへ送られます。ガイド付きファインチューニングはGoogle Vertex、Fireworks.ai、Together AIに送られます。",
          "デスクトップアプリはPostHog経由でUI分析データを収集します。ドキュメントによると、データセットの内容、モデルの入出力、プロジェクト名、APIキーは含まれません。",
          "最新リリース：1.3.1（2026年12月3日）。最新コミット：2026年12月24日。"
        ],
        callouts: [
          {
            type: "note",
            text: "プロジェクトの公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはKilnの実機検証をしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kilnを入手する",
        content: [
          "**macOS、Windows、Linux向けのKilnデスクトップアプリをダウンロードするか、pipでPythonライブラリをインストールします。** 1.3.1のリリースには、macOS（Apple Silicon）用.dmg、macOS（Intel）用.dmg、Windows用とLinux（x64・ARM）用の.zipが掲載されています。ライブラリのパッケージ名はkiln-aiです。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[kiln.app](https://kiln.app)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://kiln.app/download)"
          },
          {
            "項目": "価格とライセンス",
            "リンク": "[価格とライセンス](https://kiln.app/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.kiln.app)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Kiln-AI/Kiln)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "料金ページではIndividualプランが無料（デスクトップアプリ、Pythonライブラリ、Git同期付きのローカルデータセット、利用制限付きのKiln Pro機能）とされています。Teamは申請制、Enterpriseは個別見積もりで、価格は表示されていません。"
      },
      setup: {
        id: "setup",
        title: "Kilnの導入手順",
        content: [
          "**手順は[クイックスタート](https://docs.kiln.app/docs/quickstart)に沿っています。**"
        ],
        numberedItems: [
          "[kiln.app](https://kiln.app/download)かリリースページからOS用のインストーラーをダウンロードします。",
          "Macはアプリケーションにドラッグ、Windowsはインストーラーを実行します。Linuxはガイドのスクリプトを読んでから実行します。",
          "アプリを開いてプロジェクトを作ります。",
          "モデルの提供元を接続します。ローカルならOllama、クラウドならAPIキーです。",
          "プロンプトと入出力の形式を持つタスクを作り、実行して結果を評価します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェアと対応環境",
        items: [
          "**対応OS。** macOS（AppleシリコンとIntel）、Windows、Linux（x64とARM）向けのリリースがあります。",
          "**ローカルモデル。** モデルはOllama、vLLM、llama.cppで動くため、必要メモリはそこで選ぶモデルによります。",
          "**クラウドモデル。** クラウドの提供元を使うと、モデルは提供元側で動きます。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Kiln"
        ],
        rows: [
          {
            "項目": "バージョン",
            Kiln: "1.3.1"
          },
          {
            "項目": "公開日",
            Kiln: "2026年12月3日"
          },
          {
            "項目": "最終更新",
            Kiln: "最終コミット 2026年12月24日"
          },
          {
            "項目": "ライセンス",
            Kiln: "PythonライブラリはMIT、デスクトップアプリはKiln AI Desktop EULA（無料、ソース公開）"
          },
          {
            "項目": "プラットフォーム",
            Kiln: "macOS、Windows、Linux用デスクトップアプリ、Pythonライブラリ"
          },
          {
            "項目": "価格",
            Kiln: "個人は無料、Teamは申請制、Enterpriseは個別見積もり"
          },
          {
            "項目": "作者",
            Kiln: "Chesterfield Laboratories Inc.（Kiln AI）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Kilnでできること",
        content: [
          "**Kilnは、AI開発のサイクル全体を扱うワークベンチです。** READMEには、評価、プロンプト、RAG、ファインチューニング、合成データ生成、エージェント、ツールとMCP、データセット管理、Gitベースのチーム同期が挙げられており、すべて1つのタスクとデータセットで連携します。",
          "ドキュメントでは、プロンプトと入出力スキーマでタスクを定義し、トピックツリーで合成例を生成し、出力を評価し、LLMジャッジまたはコードジャッジで評価（evals）を作り、そのevalsでプロンプト、モデル、ファインチューニング結果を比較する流れが説明されています。",
          "Kilnには内蔵のMCPサーバーもあり、READMEによると、Claude Code、Codex、OpenCodeなどのエージェントからアプリ内でタスク作成、eval実行、モデル比較ができます。"
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "モデル、プロバイダー、ファインチューニング",
        content: [
          "**Kilnは多くのモデルプロバイダーに接続でき、ガイド付きファインチューニングのジョブはクラウドのチューニングサービスに送られます。** ドキュメントには、Ollama、OpenRouter、OpenAI、Anthropic、Gemini、Groq、Fireworks.ai、Together.ai、AWS Bedrock、Azure OpenAI、Google Vertex AI、およびvLLM、LM Studio、llama.cppサーバーなどのOpenAI互換APIが挙げられています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明"
        ],
        rows: [
          {
            "項目": "ローカルプロバイダー",
            "プロジェクトの説明": "Ollama、vLLM、llama.cpp、その他のOpenAI互換サーバー"
          },
          {
            "項目": "クラウドプロバイダー",
            "プロジェクトの説明": "OpenAI、Anthropic、Gemini、OpenRouterなど（自分のAPIキーを使用）"
          },
          {
            "項目": "ガイド付きファインチューニング",
            "プロジェクトの説明": "Google Vertex、Fireworks.ai、Together AI。自前環境での学習は任意"
          },
          {
            "項目": "チューニング結果のデプロイ",
            "プロジェクトの説明": "FireworksとTogetherはサーバーレスでトークン課金（ドキュメント）"
          },
          {
            "項目": "評価（evals）",
            "プロジェクトの説明": "LLMジャッジとコードジャッジ。Eval BuilderはKiln Proの機能"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**評価。** LLMまたはコードの審査役で評価を作り、2つのプロンプトやモデルを比べます。",
          "**合成データ。** トピックツリーで小さなデータセットの例を増やします。",
          "**ファインチューニング。** 評価済みデータを対応サービスに送り、同じ評価で結果を確かめます。",
          "**コーディングエージェント。** Claude Code、Codex、OpenCodeを内蔵MCPサーバーに接続します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**弱い回答をアプリのせいにする。** [トラブルシューティング](https://docs.kiln.app/docs/troubleshooting-and-logs)では、報告の多くはモデル側の失敗です。より強いモデルを試し、エラー文を読みます。",
          "**どのモデルにも構造化出力を求める。** 無効なJSONを返すことがあります。JSON向けの推奨モデルを使うか、スキーマ不要ならテキスト出力にします。",
          "**独自のOllamaモデルを探す場所を間違える。** `ollama pull` 後、未検証モデルは「Untested」に表示されます。",
          "**Windowsの警告で諦める。** 更新後に「Unrecognized App」が出ることがあります。入手元を確認してからMore Infoを選びます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**プロジェクトによると、データセットはマシン内にとどまります。外に出るかどうかは、有効にするプロバイダーと機能次第です。** プライバシーのページには、プロンプト、出力、評価、ファインチューニングのジョブがプレーンなJSONファイルとして保存され、APIリクエストはお使いのPCから選択したプロバイダーへ直接送られると書かれています。"
        ],
        items: [
          "ドキュメントによると、デスクトップアプリはPostHog経由でUI分析データ（閲覧ページ、操作）を収集します。データセットの内容、モデルの入出力、プロジェクト名、APIキーは含まれず、登録したメールアドレスと結び付く場合があるとされています。",
          "ドキュメントによると、Pythonライブラリは分析データを収集しません。",
          "Kiln Proの機能（AI Assistant、Eval Builder）は開発元のサーバーで動作し、オプトインとされています。",
          "クラウドプロバイダーやクラウドのチューニングサービスを使うと、送信したテキストはマシンの外に出ます。自分のハードウェア上のOllamaなどのローカルサーバーでは、プロジェクトによれば出ません。",
          "EULAの発行元はChesterfield Laboratories Inc.で、カナダの法律に準拠し、HIPAAなどの業界規制には対応していないと記載されています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kilnと他のツールの比較",
        content: [
          "評価とファインチューニングに関する次のツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "Kiln",
            "こんなときに": "評価、合成データ、ガイド付きファインチューニングを1つのデスクトップアプリで行いたいとき",
            "価格": "無料アプリ、MITライブラリ"
          },
          {
            "ツール": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "こんなときに": "セルフホストのサーバーでLLMトレースと評価が必要なとき",
            "価格": "フリーミアム、コアはMIT"
          },
          {
            "ツール": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "こんなときに": "自分のGPUでオープンモデルをファインチューニングしたいとき",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "こんなときに": "コードまたはStudio UIで高速なローカルファインチューニングをしたいとき",
            "価格": "無料、Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Kilnは無料ですか？",
            a: "デスクトップアプリはKiln AI Desktop EULAの下で無料で使え、PythonライブラリはMITです。料金ページではIndividualプランが無料とされています。Teamは申請制、Enterpriseは個別見積もりで、価格は表示されていません。"
          },
          {
            q: "Kilnはオープンソースですか？",
            a: "一部です。リポジトリによると、PythonライブラリとRESTサーバーはMITですが、デスクトップアプリはKiln AI Desktop EULAの下でソース公開（source-available）かつ無料で使えるものです。GitHubではリポジトリ全体の単一ライセンスは表示されません。"
          },
          {
            q: "Kilnはオフラインで使えますか？",
            a: "プロジェクトによると使えます。Ollama、vLLM、llama.cppなどのローカルプロバイダーを接続すれば、データセットとモデル呼び出しはマシン内にとどまります。ガイド付きファインチューニングやKiln Proなどのクラウド機能にはインターネット接続が必要です。"
          },
          {
            q: "Kilnはどのモデルをファインチューニングできますか？",
            a: "ファインチューニングのガイドでは、Google Vertex（Gemini Flash系）、Fireworks.ai（Qwen、Kimi、GLM、Gemma、Llamaなどのオープンウェイトモデル）、Together AI（LlamaとQwen）がプロバイダーとして挙げられています。一覧は変わるため、最新のガイドをご確認ください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Kilnは、タスク定義、評価、合成データ、ファインチューニングを1つのデスクトップ環境で行いたい開発者やプロダクトチームに向いています。Ollamaでローカルモデルを使う場合も、自分のAPIキーでクラウドプロバイダーを使う場合も選べます。",
          "留意点：ガイド付きファインチューニングはクラウドサービス上で動くこと、デスクトップアプリはオープンソースではなくsource-availableであること、ドキュメントによればUI分析データを送信すること、Kiln Pro機能は開発元のサーバーで動くこと、EULAがHIPAAなどの規制には対応していないと述べていることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[公式サイト](https://kiln.app) — 機能と位置づけ。",
          "[料金ページ](https://kiln.app/pricing) — プラン。",
          "[プライバシーとローカルモード](https://kiln.app/solutions/privacy-and-local) — ローカルモードとテレメトリー。",
          "[プライバシーのドキュメント](https://docs.kiln.app/docs/privacy) — 分析データとデータの扱い。",
          "[モデルとAIプロバイダー](https://docs.kiln.app/docs/models-and-ai-providers) — 対応プロバイダー。",
          "[ファインチューニングガイド](https://docs.kiln.app/docs/fine-tuning-guide) — チューニングプロバイダー。",
          "[デスクトップアプリのEULA](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — ライセンスと準拠法。",
          "[GitHubリポジトリ](https://github.com/Kiln-AI/Kiln) — README、ライセンス、リリース。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Unslothレビュー](/ja/power-local-llm/unsloth-review) — オープンモデルのローカルファインチューニング。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-zh.webp",
    title: "Kiln 评测：免费的 AI 工作台，覆盖评估、合成数据和微调",
    seoTitle: "Kiln 评测：AI 评估与微调，可本地运行",
    intro: "Kiln 是一款桌面应用加 Python 库，用来构建和评估 AI 任务：评估（evals）、提示词、合成数据、微调、RAG 和智能体都在同一个工作区内。据项目介绍，数据集是本地 JSON 文件，配合 Ollama 可完全离线运行；微调和部分可选功能使用云服务。本文介绍许可证、模型、隐私和局限。",
    metaDescription: "Kiln 是用于评估、合成数据和微调的免费桌面应用与 MIT 许可 Python 库：一份数据集贯穿整个 AI 流程，支持 Ollama。",
    twitterDescription: "Kiln 是用于评估、合成数据和微调的免费桌面应用与 MIT 许可 Python 库：一份数据集贯穿整个 AI 流程，支持 Ollama。",
    audience: "希望在一个工作区里完成评估、数据集和微调的开发者与产品团队，需要了解哪些在本地运行、哪些会发送到云端以及适用什么许可证。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "Kiln 评测",
      "Kiln AI 微调",
      "Kiln AI 评估",
      "Kiln AI 合成数据",
      "Kiln AI Ollama 离线"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln 是免费的桌面应用和 MIT 许可的 Python 库，一个任务和一份数据集可以依次用于评估、提示词、微调、RAG、智能体和合成数据。** 它支持 macOS、Windows 和 Linux，项目称配合 Ollama 可完全离线运行。引导式微调会发送到云端服务。",
    quickAnswerTop: {
      zh: {
        question: "Kiln 能用本地模型运行吗？",
        answer: "可以，据项目介绍。Kiln 可连接本机上的 Ollama、vLLM、llama.cpp 或其他兼容 OpenAI 的服务器，项目称在这种配置下数据集不会离开本机。引导式微调不是本地的：指南列出 Google Vertex、Fireworks.ai 和 Together AI 作为微调服务商。",
        bullets: [
          "桌面应用可在 Kiln AI Desktop EULA 下免费使用（源码可见）；Python 库采用 MIT 许可。",
          "Kiln Pro 的可选功能（AI Assistant、Eval Builder）运行在开发方的服务器上。",
          "最新版本：1.3.1，发布于2026年12月3日。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Kiln",
        anchor: "get-it"
      },
      {
        label: "如何安装 Kiln",
        anchor: "setup"
      },
      {
        label: "硬件与平台要求",
        anchor: "hardware-requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-kiln"
      },
      {
        label: "版本与 AI",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln 是一款免费桌面应用加 Python 库，用评估、合成数据、微调、RAG 和智能体来构建 AI 任务，可搭配本地或云端模型。"
          },
          {
            type: "plain-terms",
            text: "你先描述任务，收集或生成示例，给输出打分，再比较不同模型。Kiln 把数据以 JSON 文件保存在你的电脑上，由你选择用本地还是云端的模型提供方。"
          }
        ],
        items: [
          "提供 macOS、Windows 和 Linux 的免费桌面应用；Python 库为 MIT 许可，应用在 Kiln AI Desktop EULA 下源码可见（source-available）。",
          "本地模式：连接 Ollama、vLLM、llama.cpp 或兼容 OpenAI 的服务器，据项目介绍，工作内容会留在你的机器上。",
          "云端是可选的：据项目介绍，API 请求直接从你的机器发往提供方；引导式微调会发往 Google Vertex、Fireworks.ai 或 Together AI。",
          "桌面应用通过 PostHog 收集界面使用分析；文档称其中不含数据集内容、模型输入输出、项目名称和 API 密钥。",
          "最新版本：1.3.1（2026年12月3日）；最新提交：2026年12月24日。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据项目官网、文档和仓库；PromptQuorum 未对 Kiln 做实机试用。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Kiln",
        content: [
          "**下载适用于 macOS、Windows 或 Linux 的 Kiln 桌面应用，或用 pip 安装 Python 库。** 1.3.1 版本提供 macOS（Apple Silicon）的 .dmg、macOS（Intel）的 .dmg，以及 Windows 和 Linux（x64 与 ARM）的 .zip 文件；库的包名为 kiln-ai。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[kiln.app](https://kiln.app)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://kiln.app/download)"
          },
          {
            "项目": "价格与许可证",
            "链接": "[价格与许可证](https://kiln.app/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.kiln.app)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Kiln-AI/Kiln)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "价格页显示 Individual 方案免费（桌面应用、Python 库、带 Git 同步的本地数据集、限速的 Kiln Pro 功能）。Team 需申请，Enterprise 为定制，页面未标注价格。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Kiln",
        content: [
          "**步骤依照[快速入门指南](https://docs.kiln.app/docs/quickstart)。**"
        ],
        numberedItems: [
          "从 [kiln.app](https://kiln.app/download) 或发布页下载适合系统的安装包。",
          "Mac：拖入“应用程序”。Windows：运行安装程序。Linux：运行前先阅读指南中的脚本。",
          "打开应用并新建项目。",
          "连接模型提供方：本地用 Ollama，云端填 API 密钥。",
          "创建带提示词和输入输出格式的任务，运行并给结果打分。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件与平台要求",
        items: [
          "**平台。** 提供 macOS（Apple 芯片与 Intel）、Windows 和 Linux（x64 与 ARM）版本。",
          "**本地模型。** 模型运行在 Ollama、vLLM 或 llama.cpp 中，内存需求取决于在那里选择的模型。",
          "**云端模型。** 使用云端提供方时，模型在对方服务器上运行。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Kiln"
        ],
        rows: [
          {
            "项目": "版本",
            Kiln: "1.3.1"
          },
          {
            "项目": "发布日期",
            Kiln: "2026年12月3日"
          },
          {
            "项目": "最近更新",
            Kiln: "最近一次提交：2026年12月24日"
          },
          {
            "项目": "许可证",
            Kiln: "Python 库为 MIT；桌面应用适用 Kiln AI Desktop EULA（免费，源码可见）"
          },
          {
            "项目": "平台",
            Kiln: "macOS、Windows、Linux 桌面应用；Python 库"
          },
          {
            "项目": "价格",
            Kiln: "个人免费；Team 需申请，Enterprise 定制"
          },
          {
            "项目": "作者",
            Kiln: "Chesterfield Laboratories Inc.（Kiln AI）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Kiln 能做什么",
        content: [
          "**Kiln 是覆盖 AI 开发全流程的工作台。** README 列出了评估、提示词、RAG、微调、合成数据生成、智能体、工具与 MCP、数据集管理，以及基于 Git 的团队同步，全部围绕同一个任务和数据集运作。",
          "文档介绍了如何用提示词和输入输出模式定义任务，用主题树生成合成示例，给输出打分，用 LLM 或代码评判器构建评估，再用这些评估比较提示词、模型和微调结果。",
          "据 README，Kiln 还内置 MCP 服务器，Claude Code、Codex 或 OpenCode 等智能体可以在应用中创建任务、运行评估并比较模型。"
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "模型、提供方与微调",
        content: [
          "**Kiln 可连接众多模型提供方；其引导式微调会把任务发送到云端微调服务。** 文档列出 Ollama、OpenRouter、OpenAI、Anthropic、Gemini、Groq、Fireworks.ai、Together.ai、AWS Bedrock、Azure OpenAI、Google Vertex AI，以及 vLLM、LM Studio 或 llama.cpp 服务器等任何兼容 OpenAI 的 API。"
        ],
        columns: [
          "项目",
          "项目的说法"
        ],
        rows: [
          {
            "项目": "本地提供方",
            "项目的说法": "Ollama、vLLM、llama.cpp，以及其他兼容 OpenAI 的服务器"
          },
          {
            "项目": "云端提供方",
            "项目的说法": "OpenAI、Anthropic、Gemini、OpenRouter 等，使用你自己的密钥"
          },
          {
            "项目": "引导式微调",
            "项目的说法": "Google Vertex、Fireworks.ai、Together AI；自有基础设施可选"
          },
          {
            "项目": "微调结果部署",
            "项目的说法": "Fireworks 与 Together 无服务器部署，按 token 计费（文档）"
          },
          {
            "项目": "评估（evals）",
            "项目的说法": "LLM 与代码评判器；Eval Builder 属于 Kiln Pro 功能"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**评估。** 用 LLM 或代码评判器建立评估，比较两个提示词或模型。",
          "**合成数据。** 用主题树为小数据集生成更多样例。",
          "**微调。** 把打过分的数据集发给受支持的微调服务，再用同一套评估检验结果。",
          "**编程智能体。** 把 Claude Code、Codex 或 OpenCode 连接到内置 MCP 服务器。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把回答差怪到应用上。** [故障排除指南](https://docs.kiln.app/docs/troubleshooting-and-logs)称多数问题出在模型上；换更强的模型并查看错误信息。",
          "**要求任何模型都给结构化输出。** 模型可能返回无效 JSON；使用推荐的 JSON 模型，或无需结构时用纯文本。",
          "**在错误位置找自定义 Ollama 模型。** 执行 `ollama pull` 后，未测试的模型显示在“Untested”下。",
          "**看到 Windows 警告就放弃。** 更新后可能出现“Unrecognized App”；点 More Info 前先确认文件来源。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据项目介绍，数据集留在你的机器上；是否有数据外发，取决于你启用的提供方和功能。** 隐私页称 Kiln 把提示词、输出、评分和微调任务保存为普通 JSON 文件，API 请求直接从你的电脑发往你选择的提供方。"
        ],
        items: [
          "据文档，桌面应用通过 PostHog 收集界面使用分析（访问的页面、执行的操作）；文档称分析数据不含数据集内容、模型输入输出、项目名称或 API 密钥，并可能与你注册的邮箱关联。",
          "据文档，Python 库不收集分析数据。",
          "Kiln Pro 功能（AI Assistant、Eval Builder）运行在开发方的服务器上，被描述为需主动开启。",
          "使用云端提供方或云端微调服务时，你发送的文本会离开你的机器；使用自有硬件上的 Ollama 或其他本地服务器时，据项目介绍不会。",
          "EULA 由 Chesterfield Laboratories Inc. 发布，适用加拿大法律，并称该应用并非针对 HIPAA 等行业规定而设计。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln 与其他工具对比",
        content: [
          "以下评估和微调工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "Kiln",
            "适合选它的情况": "想在一个桌面应用里完成评估、合成数据和引导式微调",
            "价格": "免费应用；MIT 库"
          },
          {
            "工具": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "适合选它的情况": "需要在自托管服务器上做 LLM 追踪和评估",
            "价格": "免费增值；核心为 MIT"
          },
          {
            "工具": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "适合选它的情况": "想在自己的 GPU 上亲自微调开源模型",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "适合选它的情况": "想用代码或 Studio 界面做快速本地微调",
            "价格": "免费；Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kiln 免费吗？",
            a: "桌面应用可在 Kiln AI Desktop EULA 下免费使用，Python 库为 MIT 许可，价格页显示 Individual 方案免费。Team 需申请，Enterprise 为定制，页面未标注价格。"
          },
          {
            q: "Kiln 是开源的吗？",
            a: "部分是。据代码仓库，Python 库和 REST 服务器为 MIT 许可，桌面应用则在 Kiln AI Desktop EULA 下源码可见（source-available）且免费使用。GitHub 没有给出整个仓库的统一许可证。"
          },
          {
            q: "Kiln 能离线使用吗？",
            a: "据项目介绍可以：连接 Ollama、vLLM 或 llama.cpp 等本地提供方后，数据集和模型调用都留在你的机器上。引导式微调和 Kiln Pro 等云功能需要联网。"
          },
          {
            q: "Kiln 能微调哪些模型？",
            a: "微调指南列出的提供方有 Google Vertex（Gemini Flash 系列）、Fireworks.ai（Qwen、Kimi、GLM、Gemma、Llama 等开放权重模型）和 Together AI（Llama 与 Qwen）。名单会变化，请查看最新指南。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Kiln 适合希望在一个桌面工作区里完成任务定义、评估、合成数据和微调的开发者与产品团队，可以通过 Ollama 使用本地模型，也可以用自己的 API 密钥接入云端提供方。",
          "需要注意：引导式微调运行在云服务上，桌面应用是 source-available 而非开源，据文档会发送界面分析数据，Kiln Pro 功能运行在开发方的服务器上，EULA 称该应用并非针对 HIPAA 等规定而设计。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[项目官网](https://kiln.app) — 功能与定位。",
          "[价格页](https://kiln.app/pricing) — 方案。",
          "[隐私与本地模式](https://kiln.app/solutions/privacy-and-local) — 本地模式与遥测。",
          "[隐私文档](https://docs.kiln.app/docs/privacy) — 分析数据与数据处理。",
          "[模型与 AI 提供方](https://docs.kiln.app/docs/models-and-ai-providers) — 支持的提供方。",
          "[微调指南](https://docs.kiln.app/docs/fine-tuning-guide) — 微调服务商。",
          "[桌面应用 EULA](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — 许可证与适用法律。",
          "[GitHub 仓库](https://github.com/Kiln-AI/Kiln) — README、许可证与发布版本。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Unsloth 评测](/zh/power-local-llm/unsloth-review) — 在本地微调开放模型。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-pt.webp",
    title: "Análise do Kiln: bancada de IA gratuita para evals, dados sintéticos e fine-tuning",
    seoTitle: "Análise do Kiln: evals e fine-tuning de IA, modo local",
    intro: "O Kiln é um aplicativo de desktop com biblioteca Python para criar e avaliar tarefas de IA: evals, prompts, dados sintéticos, fine-tuning, RAG e agentes em um só espaço de trabalho. Segundo o projeto, os conjuntos de dados são arquivos JSON locais e o Kiln pode funcionar totalmente offline com o Ollama, enquanto o fine-tuning e algumas funções opcionais usam serviços na nuvem. Esta análise cobre licença, modelos, privacidade e limites.",
    metaDescription: "Kiln é um app de desktop grátis e biblioteca Python MIT para evals, dados sintéticos e fine-tuning: um dataset para todo o fluxo de IA, com Ollama.",
    twitterDescription: "Kiln é um app de desktop grátis e biblioteca Python MIT para evals, dados sintéticos e fine-tuning: um dataset para todo o fluxo de IA, com Ollama.",
    audience: "Desenvolvedores e equipes de produto que querem um só espaço para evals, dados e fine-tuning e precisam saber o que roda localmente, o que vai para a nuvem e sob qual licença.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "análise kiln",
      "kiln ai fine-tuning",
      "kiln ai evals",
      "kiln ai dados sintéticos",
      "kiln ai ollama offline"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Kiln é um app de desktop gratuito e uma biblioteca Python sob licença MIT em que uma tarefa e um dataset passam por evals, prompts, fine-tuning, RAG, agentes e dados sintéticos.** Roda em macOS, Windows e Linux e, segundo o projeto, pode funcionar offline com o Ollama. O fine-tuning guiado vai para serviços na nuvem.",
    quickAnswerTop: {
      pt: {
        question: "O Kiln funciona com modelos locais?",
        answer: "Sim, segundo o projeto. O Kiln pode se conectar ao Ollama, vLLM, llama.cpp ou a outro servidor compatível com OpenAI no seu próprio computador e, nesse caso, o projeto diz que seus conjuntos de dados não saem dele. O fine-tuning guiado não é local: o guia cita Google Vertex, Fireworks.ai e Together AI como provedores de ajuste.",
        bullets: [
          "App de desktop gratuito sob a Kiln AI Desktop EULA (código visível); biblioteca Python sob MIT.",
          "As funções opcionais do Kiln Pro (AI Assistant, Eval Builder) rodam nos servidores do fabricante.",
          "Última versão: 1.3.1, publicada em 3 de dezembro de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Kiln",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Kiln",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e plataforma",
        anchor: "hardware-requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-kiln"
      },
      {
        label: "Edições e IA",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Kiln é um app de desktop gratuito com biblioteca Python para criar tarefas de IA com evals, dados sintéticos, fine-tuning, RAG e agentes, usando modelos locais ou na nuvem."
          },
          {
            type: "plain-terms",
            text: "Você descreve uma tarefa, reúne ou gera exemplos, avalia as saídas e compara modelos. O Kiln guarda os dados como arquivos JSON no seu computador, e você escolhe qual provedor de modelos, local ou na nuvem, faz o trabalho."
          }
        ],
        items: [
          "App de desktop gratuito para macOS, Windows e Linux; a biblioteca Python é MIT e o app é de código visível (source-available) sob a Kiln AI Desktop EULA.",
          "Modo local: conecte Ollama, vLLM, llama.cpp ou um servidor compatível com OpenAI, e, segundo o projeto, o trabalho fica no seu computador.",
          "A nuvem é opcional: segundo o projeto, as chamadas de API vão direto do seu computador ao provedor; o fine-tuning guiado vai para Google Vertex, Fireworks.ai ou Together AI.",
          "O app de desktop coleta análises da interface via PostHog; a documentação diz que elas excluem o conteúdo dos conjuntos de dados, entradas e saídas dos modelos, nomes de projeto e chaves de API.",
          "Última versão: 1.3.1 (3 de dezembro de 2026); último commit: 24 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site, na documentação e no repositório do projeto; o PromptQuorum não testou o Kiln."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Kiln",
        content: [
          "**Baixe o app de desktop do Kiln para macOS, Windows ou Linux, ou instale a biblioteca Python com pip.** A versão 1.3.1 traz um .dmg para macOS Apple Silicon, um .dmg para macOS Intel e arquivos .zip para Windows e Linux (x64 e ARM); o pacote da biblioteca se chama kiln-ai."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[kiln.app](https://kiln.app)"
          },
          {
            Item: "Download para desktop",
            Link: "[Download para desktop](https://kiln.app/download)"
          },
          {
            Item: "Preço e licenças",
            Link: "[Preço e licenças](https://kiln.app/pricing)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://docs.kiln.app)"
          },
          {
            Item: "Código-fonte",
            Link: "[Código-fonte](https://github.com/Kiln-AI/Kiln)"
          },
          {
            Item: "Versões",
            Link: "[Versões](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "A página de preços lista o plano Individual como gratuito (app de desktop, biblioteca Python, dados locais com sincronização Git, funções do Kiln Pro com limite de uso). O acesso Team é sob solicitação e o Enterprise é personalizado; não há preços."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Kiln",
        content: [
          "**Os passos seguem o [guia de início rápido](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema em [kiln.app](https://kiln.app/download) ou na página de versões.",
          "Mac: arraste o Kiln para Aplicativos. Windows: rode o instalador. Linux: leia o script do guia antes de executar.",
          "Abra o app e crie um projeto.",
          "Conecte um provedor de modelos: Ollama para modelos locais ou uma chave de API na nuvem.",
          "Crie uma tarefa com prompt e formato de entrada e saída, execute e avalie os resultados."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware e plataforma",
        items: [
          "**Plataformas.** Versões para macOS (Apple Silicon e Intel), Windows e Linux (x64 e ARM).",
          "**Modelos locais.** O modelo roda no Ollama, vLLM ou llama.cpp, então a memória depende do modelo escolhido ali.",
          "**Modelos na nuvem.** Com um provedor na nuvem, o modelo roda nos servidores dele."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Kiln"
        ],
        rows: [
          {
            Atributo: "Versão",
            Kiln: "1.3.1"
          },
          {
            Atributo: "Publicada em",
            Kiln: "3 de dezembro de 2026"
          },
          {
            Atributo: "Última atualização",
            Kiln: "Último commit em 24 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Kiln: "Biblioteca Python MIT; app de desktop sob a Kiln AI Desktop EULA (gratuito, source-available)"
          },
          {
            Atributo: "Plataforma",
            Kiln: "App de desktop para macOS, Windows, Linux; biblioteca Python"
          },
          {
            Atributo: "Preço",
            Kiln: "Grátis para pessoas físicas; Team sob solicitação, Enterprise personalizado"
          },
          {
            Atributo: "Autor",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "O que o Kiln faz",
        content: [
          "**O Kiln é uma bancada para o ciclo de desenvolvimento de IA.** O README lista evals, prompts, RAG, fine-tuning, geração de dados sintéticos, agentes, ferramentas e MCP, gerenciamento de conjuntos de dados e sincronização de equipe via Git, tudo sobre uma mesma tarefa e um mesmo conjunto de dados.",
          "A documentação descreve como definir uma tarefa com um prompt e um esquema de entrada e saída, gerar exemplos sintéticos com árvores de tópicos, avaliar saídas, criar evals com juízes LLM ou de código e depois comparar prompts, modelos e fine-tunes com esses evals.",
          "O Kiln também tem um servidor MCP integrado; segundo o README, um agente como Claude Code, Codex ou OpenCode pode criar tarefas, executar evals e comparar modelos no app."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "Modelos, provedores e fine-tuning",
        content: [
          "**O Kiln se conecta a muitos provedores de modelos; o fine-tuning guiado envia os trabalhos a serviços de ajuste na nuvem.** A documentação lista Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI e qualquer API compatível com OpenAI, como vLLM, LM Studio ou um servidor llama.cpp."
        ],
        columns: [
          "Item",
          "O que o projeto diz"
        ],
        rows: [
          {
            Item: "Provedores locais",
            "O que o projeto diz": "Ollama, vLLM, llama.cpp, outros servidores compatíveis com OpenAI"
          },
          {
            Item: "Provedores na nuvem",
            "O que o projeto diz": "OpenAI, Anthropic, Gemini, OpenRouter e mais, com suas próprias chaves"
          },
          {
            Item: "Fine-tuning guiado",
            "O que o projeto diz": "Google Vertex, Fireworks.ai, Together AI; infraestrutura própria opcional"
          },
          {
            Item: "Implantação dos ajustes",
            "O que o projeto diz": "Fireworks e Together serverless, cobrança por token (docs)"
          },
          {
            Item: "Evals",
            "O que o projeto diz": "Juízes LLM e de código; o Eval Builder é uma função do Kiln Pro"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Evals.** Crie um eval com juízes LLM ou por código e compare dois prompts ou modelos.",
          "**Dados sintéticos.** Use árvores de temas para gerar mais exemplos para um dataset pequeno.",
          "**Fine-tuning.** Envie o dataset avaliado a um provedor compatível e avalie o resultado com os mesmos evals.",
          "**Agente de código.** Conecte Claude Code, Codex ou OpenCode ao servidor MCP integrado."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Culpar o app por respostas fracas.** O [guia de problemas](https://docs.kiln.app/docs/troubleshooting-and-logs) diz que a maioria é falha do modelo; teste um mais forte e leia o erro.",
          "**Forçar saída estruturada em qualquer modelo.** Um modelo pode devolver JSON inválido; use um indicado para JSON ou texto simples.",
          "**Procurar seu modelo do Ollama no lugar errado.** Depois de `ollama pull`, modelos não testados aparecem em \"Untested\".",
          "**Desistir no aviso do Windows.** Após atualização pode surgir \"Unrecognized App\"; confira a origem do arquivo antes de More Info."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o projeto, os conjuntos de dados ficam no seu computador; o que sai dele depende dos provedores e funções que você ativar.** A página de privacidade diz que o Kiln guarda prompts, saídas, avaliações e trabalhos de fine-tuning como arquivos JSON simples e que as chamadas de API vão direto do seu computador ao provedor escolhido."
        ],
        items: [
          "Segundo a documentação, o app de desktop coleta análises da interface via PostHog (páginas visitadas, ações realizadas); ela afirma que nunca incluem conteúdo dos dados, entradas ou saídas de modelos, nomes de projeto ou chaves de API, e que podem ser associadas ao e-mail que você registrar.",
          "A documentação diz que a biblioteca Python não coleta análises.",
          "As funções do Kiln Pro (AI Assistant, Eval Builder) rodam nos servidores do fabricante e são descritas como opcionais.",
          "Com um provedor na nuvem ou um serviço de ajuste na nuvem, o texto enviado sai do seu computador; com Ollama ou outro servidor local no seu hardware, o projeto diz que não.",
          "A EULA é emitida pela Chesterfield Laboratories Inc., é regida pelas leis do Canadá e diz que o app não é adaptado a normas setoriais como a HIPAA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln e as alternativas",
        content: [
          "Estas ferramentas de avaliação e fine-tuning também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Kiln",
            "Escolha quando": "Você quer evals, dados sintéticos e fine-tuning guiado em um app de desktop",
            "Preço": "App gratuito; biblioteca MIT"
          },
          {
            Ferramenta: "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Escolha quando": "Você precisa de rastreamento de LLM e avaliações em um servidor próprio",
            "Preço": "Freemium; núcleo MIT"
          },
          {
            Ferramenta: "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            "Escolha quando": "Você quer ajustar modelos abertos por conta própria na sua GPU",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            Ferramenta: "[Unsloth](/pt/power-local-llm/unsloth-review)",
            "Escolha quando": "Você quer fine-tuning local rápido por código ou interface Studio",
            "Preço": "Grátis; Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Kiln é gratuito?",
            a: "O app de desktop é gratuito sob a Kiln AI Desktop EULA, a biblioteca Python é MIT e a página de preços lista o plano Individual como gratuito. O acesso Team é sob solicitação e o Enterprise é personalizado; a página não mostra preços."
          },
          {
            q: "O Kiln é de código aberto?",
            a: "Em parte. Segundo o repositório, a biblioteca Python e o servidor REST são MIT, enquanto o app de desktop é de código visível (source-available) sob a Kiln AI Desktop EULA e gratuito. O GitHub não mostra uma licença única para o repositório."
          },
          {
            q: "O Kiln funciona offline?",
            a: "Segundo o projeto, sim: conecte um provedor local como Ollama, vLLM ou llama.cpp e seus conjuntos de dados e chamadas de modelo ficam no seu computador. Funções na nuvem, como o fine-tuning guiado e o Kiln Pro, precisam de internet."
          },
          {
            q: "Quais modelos o Kiln consegue ajustar?",
            a: "O guia de fine-tuning cita Google Vertex (modelos Gemini Flash), Fireworks.ai (modelos abertos como Qwen, Kimi, GLM, Gemma e Llama) e Together AI (Llama e Qwen) como provedores. A lista muda, então consulte o guia atual."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Kiln serve a desenvolvedores e equipes de produto que querem um espaço de desktop para definir tarefas, fazer evals, gerar dados sintéticos e ajustar modelos, e que usam modelos locais via Ollama ou aceitam provedores na nuvem com suas próprias chaves de API.",
          "As ressalvas: o fine-tuning guiado roda em serviços na nuvem, o app de desktop é source-available e não de código aberto, envia, segundo a documentação, análises da interface, as funções do Kiln Pro rodam nos servidores do fabricante e a EULA diz que o app não é adaptado a normas como a HIPAA."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do projeto](https://kiln.app) — funções e posicionamento.",
          "[Página de preços](https://kiln.app/pricing) — planos.",
          "[Privacidade e modo local](https://kiln.app/solutions/privacy-and-local) — modo local e telemetria.",
          "[Documentação de privacidade](https://docs.kiln.app/docs/privacy) — análises e tratamento de dados.",
          "[Modelos e provedores de IA](https://docs.kiln.app/docs/models-and-ai-providers) — provedores compatíveis.",
          "[Guia de fine-tuning](https://docs.kiln.app/docs/fine-tuning-guide) — provedores de ajuste.",
          "[EULA do app de desktop](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — licença e lei aplicável.",
          "[Repositório do GitHub](https://github.com/Kiln-AI/Kiln) — README, licença e versões."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Unsloth](/pt/power-local-llm/unsloth-review) — fine-tuning de modelos abertos em local.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-ar.webp",
    title: "مراجعة Kiln: منصة ذكاء اصطناعي مجانية للتقييمات والبيانات الاصطناعية والضبط الدقيق",
    seoTitle: "مراجعة Kiln: تقييمات وضبط دقيق مع وضع محلي",
    intro: "Kiln تطبيق سطح مكتب مع مكتبة Python لبناء مهام الذكاء الاصطناعي وتقييمها: تقييمات (evals) وموجّهات وبيانات اصطناعية وضبط دقيق وRAG ووكلاء في مساحة عمل واحدة. بحسب المشروع، مجموعات البيانات ملفات JSON محلية ويمكن تشغيل Kiln دون اتصال مع Ollama، بينما يستخدم الضبط الدقيق وبعض الميزات الاختيارية خدمات سحابية. تغطي المراجعة الترخيص والنماذج والخصوصية والحدود.",
    metaDescription: "Kiln تطبيق سطح مكتب مجاني ومكتبة Python برخصة MIT للتقييمات والبيانات الاصطناعية والضبط الدقيق: مجموعة بيانات واحدة لكامل سير العمل، مع Ollama.",
    twitterDescription: "Kiln تطبيق سطح مكتب مجاني ومكتبة Python برخصة MIT للتقييمات والبيانات الاصطناعية والضبط الدقيق: مجموعة بيانات واحدة لكامل سير العمل، مع Ollama.",
    audience: "المطوّرون وفرق المنتج الذين يريدون مساحة واحدة للتقييمات والبيانات والضبط الدقيق ويحتاجون إلى معرفة ما يعمل محليًا وما يُرسل إلى السحابة وبأي ترخيص.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "مراجعة Kiln",
      "Kiln AI الضبط الدقيق",
      "Kiln AI التقييمات",
      "Kiln AI بيانات اصطناعية",
      "Kiln AI Ollama دون اتصال"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln تطبيق سطح مكتب مجاني ومكتبة Python برخصة MIT تمر فيها مهمة واحدة ومجموعة بيانات واحدة عبر التقييمات والموجّهات والضبط الدقيق وRAG والوكلاء والبيانات الاصطناعية.** يعمل على macOS وWindows وLinux، ويقول المشروع إنه يعمل دون اتصال مع Ollama. ويُرسل الضبط الدقيق الموجَّه إلى خدمات سحابية.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Kiln بنماذج محلية؟",
        answer: "نعم، بحسب المشروع. يمكن لـ Kiln الاتصال بـ Ollama أو vLLM أو llama.cpp أو خادم آخر متوافق مع OpenAI على جهازك، وفي هذه الحالة يقول المشروع إن مجموعات بياناتك لا تغادره. الضبط الدقيق الموجَّه ليس محليًا: يذكر الدليل Google Vertex وFireworks.ai وTogether AI كمزوّدين للضبط.",
        bullets: [
          "تطبيق سطح المكتب مجاني بموجب Kiln AI Desktop EULA (الشيفرة مرئية)؛ ومكتبة Python برخصة MIT.",
          "ميزات Kiln Pro الاختيارية (AI Assistant وEval Builder) تعمل على خوادم الجهة المطوّرة.",
          "أحدث إصدار: 1.3.1، نُشر في 3 ديسمبر 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Kiln",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Kiln",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والمنصات",
        anchor: "hardware-requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-kiln"
      },
      {
        label: "الإصدارات والذكاء",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln تطبيق سطح مكتب مجاني مع مكتبة Python لبناء مهام الذكاء الاصطناعي بالتقييمات والبيانات الاصطناعية والضبط الدقيق وRAG والوكلاء، مع نماذج محلية أو سحابية."
          },
          {
            type: "plain-terms",
            text: "تصف المهمة، وتجمع أمثلة أو تولّدها، وتقيّم المخرجات وتقارن النماذج. يحفظ Kiln البيانات كملفات JSON على حاسوبك، وأنت تختار مزوّد النماذج، محليًا كان أم سحابيًا."
          }
        ],
        items: [
          "تطبيق سطح مكتب مجاني لأنظمة macOS وWindows وLinux؛ مكتبة Python برخصة MIT، والتطبيق مفتوح الشيفرة للاطلاع (source-available) بموجب Kiln AI Desktop EULA.",
          "الوضع المحلي: اربط Ollama أو vLLM أو llama.cpp أو خادمًا متوافقًا مع OpenAI، وبحسب المشروع يبقى العمل على جهازك.",
          "السحابة اختيارية: بحسب المشروع تذهب طلبات API مباشرة من جهازك إلى المزوّد؛ ويذهب الضبط الدقيق الموجَّه إلى Google Vertex أو Fireworks.ai أو Together AI.",
          "يجمع تطبيق سطح المكتب تحليلات واجهة المستخدم عبر PostHog؛ وتقول الوثائق إنها لا تتضمن محتوى مجموعات البيانات ولا مدخلات النماذج ومخرجاتها ولا أسماء المشاريع ولا مفاتيح API.",
          "أحدث إصدار: 1.3.1 (3 ديسمبر 2026)؛ أحدث commit: 24 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى موقع المشروع وتوثيقه ومستودعه؛ لم تختبر PromptQuorum تطبيق Kiln عمليًا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Kiln",
        content: [
          "**نزّل تطبيق Kiln لسطح المكتب على macOS أو Windows أو Linux، أو ثبّت مكتبة Python عبر pip.** يضم الإصدار 1.3.1 ملف .dmg لنظام macOS (Apple Silicon) وملف .dmg لنظام macOS (Intel) وملفات .zip لنظامي Windows وLinux (x64 وARM)؛ واسم حزمة المكتبة kiln-ai."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[kiln.app](https://kiln.app)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://kiln.app/download)"
          },
          {
            "البند": "السعر والتراخيص",
            "الرابط": "[السعر والتراخيص](https://kiln.app/pricing)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://docs.kiln.app)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Kiln-AI/Kiln)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "تذكر صفحة الأسعار أن خطة Individual مجانية (تطبيق سطح المكتب ومكتبة Python ومجموعات بيانات محلية مع مزامنة Git وميزات Kiln Pro بحدّ للاستخدام). خطة Team عند الطلب وEnterprise بسعر مخصص، ولا تُعرض أسعار."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Kiln",
        content: [
          "**الخطوات تتبع [دليل البدء السريع](https://docs.kiln.app/docs/quickstart).**"
        ],
        numberedItems: [
          "نزّل مثبّت نظامك من [kiln.app](https://kiln.app/download) أو من صفحة الإصدارات.",
          "Mac: اسحب Kiln إلى التطبيقات. Windows: شغّل المثبّت. Linux: اقرأ سكربت الدليل قبل تشغيله.",
          "افتح التطبيق وأنشئ مشروعًا.",
          "اربط مزوّد نماذج: Ollama للنماذج المحلية أو مفتاح API سحابيًا.",
          "أنشئ مهمة بموجّه وصيغة إدخال وإخراج، ثم شغّلها وقيّم النتائج."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد والمنصات",
        items: [
          "**المنصات.** إصدارات لنظام macOS (معالجات Apple وIntel) وWindows وLinux (x64 وARM).",
          "**النماذج المحلية.** يعمل النموذج في Ollama أو vLLM أو llama.cpp، فحاجة الذاكرة تتبع النموذج المختار هناك.",
          "**النماذج السحابية.** مع مزوّد سحابي يعمل النموذج على خوادمه."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Kiln"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Kiln: "1.3.1"
          },
          {
            "البند": "تاريخ النشر",
            Kiln: "3 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            Kiln: "آخر commit في 24 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            Kiln: "مكتبة Python برخصة MIT؛ وتطبيق سطح المكتب بموجب Kiln AI Desktop EULA (مجاني، source-available)"
          },
          {
            "البند": "المنصة",
            Kiln: "تطبيق سطح مكتب لأنظمة macOS وWindows وLinux؛ ومكتبة Python"
          },
          {
            "البند": "السعر",
            Kiln: "مجاني للأفراد؛ Team عند الطلب وEnterprise بسعر مخصص"
          },
          {
            "البند": "المطوّر",
            Kiln: "Chesterfield Laboratories Inc. (Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "ما الذي يفعله Kiln",
        content: [
          "**Kiln منصة عمل لدورة تطوير الذكاء الاصطناعي.** يذكر README التقييمات والموجّهات وRAG والضبط الدقيق وتوليد البيانات الاصطناعية والوكلاء والأدوات وMCP وإدارة مجموعات البيانات ومزامنة الفريق عبر Git، وكلها تعمل على مهمة واحدة ومجموعة بيانات واحدة.",
          "يصف التوثيق تعريف مهمة بموجّه ومخطط للمدخلات والمخرجات، وتوليد أمثلة اصطناعية بأشجار المواضيع، وتقييم المخرجات، وبناء تقييمات بمحكّمين من نوع LLM أو شيفرة، ثم مقارنة الموجّهات والنماذج ونتائج الضبط بهذه التقييمات.",
          "ولدى Kiln خادم MCP مدمج؛ وبحسب README يمكن لوكيل مثل Claude Code أو Codex أو OpenCode إنشاء مهام وتشغيل تقييمات ومقارنة نماذج داخل التطبيق."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "النماذج والمزوّدون والضبط الدقيق",
        content: [
          "**يتصل Kiln بمزوّدي نماذج كثيرين؛ ويرسل الضبط الدقيق الموجَّه المهام إلى خدمات ضبط سحابية.** يذكر التوثيق Ollama وOpenRouter وOpenAI وAnthropic وGemini وGroq وFireworks.ai وTogether.ai وAWS Bedrock وAzure OpenAI وGoogle Vertex AI وأي واجهة API متوافقة مع OpenAI مثل vLLM أو LM Studio أو خادم llama.cpp."
        ],
        columns: [
          "البند",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "البند": "المزوّدون المحليون",
            "ما يقوله المشروع": "Ollama وvLLM وllama.cpp وخوادم أخرى متوافقة مع OpenAI"
          },
          {
            "البند": "المزوّدون السحابيون",
            "ما يقوله المشروع": "OpenAI وAnthropic وGemini وOpenRouter وغيرها، بمفاتيحك الخاصة"
          },
          {
            "البند": "الضبط الدقيق الموجَّه",
            "ما يقوله المشروع": "Google Vertex وFireworks.ai وTogether AI؛ والبنية الخاصة اختيارية"
          },
          {
            "البند": "نشر نتائج الضبط",
            "ما يقوله المشروع": "Fireworks وTogether بدون خوادم، والدفع لكل token (التوثيق)"
          },
          {
            "البند": "التقييمات",
            "ما يقوله المشروع": "محكّمو LLM والشيفرة؛ وEval Builder من ميزات Kiln Pro"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**التقييمات.** أنشئ تقييمًا بحكّام LLM أو شيفرة وقارن موجّهين أو نموذجين.",
          "**البيانات الاصطناعية.** استخدم أشجار المواضيع لتوليد أمثلة أكثر.",
          "**الضبط الدقيق.** أرسل البيانات المقيَّمة إلى مزوّد مدعوم ثم قيّم النتيجة بالتقييمات نفسها.",
          "**وكيل البرمجة.** اربط Claude Code أو Codex أو OpenCode بخادم MCP المدمج."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**لوم التطبيق على إجابات ضعيفة.** يقول [دليل استكشاف الأخطاء](https://docs.kiln.app/docs/troubleshooting-and-logs) إن معظم البلاغات إخفاقات للنموذج؛ جرّب نموذجًا أقوى واقرأ رسالة الخطأ.",
          "**فرض المخرجات المنظمة على أي نموذج.** قد يعيد النموذج JSON غير صالح؛ استخدم نموذجًا مقترحًا لـ JSON أو نصًا عاديًا.",
          "**البحث عن نموذج Ollama في مكان خاطئ.** بعد `ollama pull` تظهر النماذج غير المختبَرة تحت \"Untested\".",
          "**الاستسلام أمام تحذير Windows.** قد يظهر \"Unrecognized App\" بعد التحديث؛ تحقق من مصدر الملف قبل More Info."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**بحسب المشروع تبقى مجموعات البيانات على جهازك؛ وما يغادره يعتمد على المزوّدين والميزات التي تفعّلها.** تقول صفحة الخصوصية إن Kiln يحفظ الموجّهات والمخرجات والتقييمات ومهام الضبط الدقيق كملفات JSON عادية، وإن طلبات API تذهب مباشرة من حاسوبك إلى المزوّد الذي تختاره."
        ],
        items: [
          "بحسب التوثيق، يجمع تطبيق سطح المكتب تحليلات واجهة المستخدم عبر PostHog (الصفحات التي تُزار والإجراءات المنفَّذة)؛ ويقول إنها لا تتضمن أبدًا محتوى مجموعات البيانات ولا مدخلات النماذج أو مخرجاتها ولا أسماء المشاريع ولا مفاتيح API، وقد تُربط بالبريد الإلكتروني الذي تسجّله.",
          "يقول التوثيق إن مكتبة Python لا تجمع تحليلات.",
          "تعمل ميزات Kiln Pro (AI Assistant وEval Builder) على خوادم الجهة المطوّرة وتوصف بأنها اختيارية.",
          "مع مزوّد سحابي أو خدمة ضبط سحابية يغادر النص المُرسل جهازك؛ ومع Ollama أو خادم محلي آخر على عتادك يقول المشروع إنه لا يغادره.",
          "تصدر الـEULA عن Chesterfield Laboratories Inc. وتخضع لقوانين كندا وتقول إن التطبيق غير مصمم لتلبية لوائح قطاعية مثل HIPAA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln مقابل البدائل",
        content: [
          "أدوات التقييم والضبط الدقيق هذه موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Kiln",
            "اختَرها عندما": "تريد التقييمات والبيانات الاصطناعية والضبط الدقيق الموجَّه في تطبيق سطح مكتب واحد",
            "السعر": "تطبيق مجاني؛ مكتبة MIT"
          },
          {
            "الأداة": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "اختَرها عندما": "تحتاج إلى تتبّع LLM وتقييمات على خادم مستضاف ذاتيًا",
            "السعر": "مجاني جزئيًا؛ نواة MIT"
          },
          {
            "الأداة": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "اختَرها عندما": "تريد ضبط نماذج مفتوحة بنفسك على بطاقتك الرسومية",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "اختَرها عندما": "تريد ضبطًا دقيقًا محليًا سريعًا بالشيفرة أو بواجهة Studio",
            "السعر": "مجاني؛ Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Kiln مجاني؟",
            a: "تطبيق سطح المكتب مجاني بموجب Kiln AI Desktop EULA، ومكتبة Python برخصة MIT، وتذكر صفحة الأسعار أن خطة Individual مجانية. خطة Team عند الطلب وEnterprise بسعر مخصص، ولا تعرض الصفحة أسعارًا."
          },
          {
            q: "هل Kiln مفتوح المصدر؟",
            a: "جزئيًا. بحسب المستودع، مكتبة Python وخادم REST برخصة MIT، أما تطبيق سطح المكتب فمتاح الشيفرة للاطلاع (source-available) بموجب Kiln AI Desktop EULA ومجاني. ولا يعرض GitHub رخصة واحدة للمستودع كله."
          },
          {
            q: "هل يعمل Kiln دون اتصال؟",
            a: "بحسب المشروع نعم: اربط مزوّدًا محليًا مثل Ollama أو vLLM أو llama.cpp فتبقى مجموعات البيانات واستدعاءات النماذج على جهازك. أما الميزات السحابية مثل الضبط الدقيق الموجَّه وKiln Pro فتحتاج إلى الإنترنت."
          },
          {
            q: "ما النماذج التي يستطيع Kiln ضبطها؟",
            a: "يذكر دليل الضبط الدقيق Google Vertex (نماذج Gemini Flash) وFireworks.ai (نماذج مفتوحة الأوزان مثل Qwen وKimi وGLM وGemma وLlama) وTogether AI (Llama وQwen) كمزوّدين. القائمة تتغير، فراجع الدليل الحالي."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Kiln المطوّرين وفرق المنتج الذين يريدون مساحة عمل واحدة على سطح المكتب لتعريف المهام والتقييمات والبيانات الاصطناعية والضبط الدقيق، ويستخدمون نماذج محلية عبر Ollama أو يقبلون مزوّدين سحابيين بمفاتيح API الخاصة بهم.",
          "التحفظات: الضبط الدقيق الموجَّه يعمل على خدمات سحابية، وتطبيق سطح المكتب source-available لا مفتوح المصدر، ويرسل، بحسب التوثيق، تحليلات الواجهة، وميزات Kiln Pro تعمل على خوادم الجهة المطوّرة، وتقول الـEULA إن التطبيق غير مصمم للوائح مثل HIPAA."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع المشروع](https://kiln.app) — الميزات والتموضع.",
          "[صفحة الأسعار](https://kiln.app/pricing) — الخطط.",
          "[الخصوصية والوضع المحلي](https://kiln.app/solutions/privacy-and-local) — الوضع المحلي والقياس عن بُعد.",
          "[توثيق الخصوصية](https://docs.kiln.app/docs/privacy) — التحليلات ومعالجة البيانات.",
          "[النماذج ومزوّدو الذكاء الاصطناعي](https://docs.kiln.app/docs/models-and-ai-providers) — المزوّدون المدعومون.",
          "[دليل الضبط الدقيق](https://docs.kiln.app/docs/fine-tuning-guide) — مزوّدو الضبط.",
          "[EULA لتطبيق سطح المكتب](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — الترخيص والقانون المطبق.",
          "[مستودع GitHub](https://github.com/Kiln-AI/Kiln) — README والترخيص والإصدارات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Unsloth](/ar/power-local-llm/unsloth-review) — ضبط النماذج المفتوحة محليًا.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/kiln-review-hero-ko.webp",
    title: "Kiln 리뷰: 평가, 합성 데이터, 파인튜닝을 한곳에서 하는 무료 AI 워크벤치",
    seoTitle: "Kiln 리뷰: AI 평가와 파인튜닝, 로컬 가능",
    intro: "Kiln은 AI 작업을 만들고 평가하는 데스크톱 앱이자 Python 라이브러리입니다. 평가(evals), 프롬프트, 합성 데이터, 파인튜닝, RAG, 에이전트를 하나의 작업 공간에서 다룹니다. 프로젝트에 따르면 데이터셋은 로컬 JSON 파일이며 Ollama를 쓰면 완전히 오프라인으로 동작하고, 파인튜닝과 일부 선택 기능은 클라우드 서비스를 사용합니다. 이 리뷰는 라이선스, 모델, 개인정보, 한계를 다룹니다.",
    metaDescription: "Kiln은 평가, 합성 데이터, 파인튜닝용 무료 데스크톱 앱이자 MIT Python 라이브러리입니다. 하나의 데이터셋으로 AI 작업 흐름을 이어 가며 Ollama를 지원합니다.",
    twitterDescription: "Kiln은 평가, 합성 데이터, 파인튜닝용 무료 데스크톱 앱이자 MIT Python 라이브러리입니다. 하나의 데이터셋으로 AI 작업 흐름을 이어 가며 Ollama를 지원합니다.",
    audience: "평가, 데이터셋, 파인튜닝을 한 작업 공간에서 하고 싶고, 무엇이 로컬에서 실행되고 무엇이 클라우드로 가며 어떤 라이선스인지 알아야 하는 개발자와 제품 팀.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kiln review",
    targetKeywords: [
      "Kiln 리뷰",
      "Kiln AI 파인튜닝",
      "Kiln AI 평가",
      "Kiln AI 합성 데이터",
      "Kiln AI Ollama 오프라인"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kiln은 무료 데스크톱 앱이자 MIT 라이선스 Python 라이브러리로, 하나의 작업과 데이터셋이 평가, 프롬프트, 파인튜닝, RAG, 에이전트, 합성 데이터를 거칩니다.** macOS, Windows, Linux에서 실행되며 프로젝트에 따르면 Ollama로 완전히 오프라인에서도 쓸 수 있습니다. 안내형 파인튜닝은 클라우드 서비스로 전송됩니다.",
    quickAnswerTop: {
      ko: {
        question: "Kiln은 로컬 모델로 실행됩니까?",
        answer: "프로젝트에 따르면 그렇습니다. Kiln은 내 컴퓨터의 Ollama, vLLM, llama.cpp 또는 다른 OpenAI 호환 서버에 연결할 수 있으며, 이 구성에서는 데이터셋이 컴퓨터를 떠나지 않는다고 프로젝트는 설명합니다. 안내형 파인튜닝은 로컬이 아닙니다. 가이드는 Google Vertex, Fireworks.ai, Together AI를 튜닝 제공업체로 안내합니다.",
        bullets: [
          "데스크톱 앱은 Kiln AI Desktop EULA에 따라 무료(소스 공개), Python 라이브러리는 MIT.",
          "Kiln Pro 선택 기능(AI Assistant, Eval Builder)은 개발사 서버에서 실행됩니다.",
          "최신 릴리스: 1.3.1, 2026년 12월 3일 공개."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Kiln 받기",
        anchor: "get-it"
      },
      {
        label: "Kiln 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어와 플랫폼 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-kiln"
      },
      {
        label: "에디션과 AI",
        anchor: "models-and-fine-tuning"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kiln은 평가, 합성 데이터, 파인튜닝, RAG, 에이전트로 AI 작업을 만드는 무료 데스크톱 앱이자 Python 라이브러리이며, 로컬 모델과 클라우드 모델을 모두 쓸 수 있습니다."
          },
          {
            type: "plain-terms",
            text: "작업을 정의하고, 예시를 모으거나 생성하고, 출력을 평가하며 모델을 비교합니다. Kiln은 데이터를 내 컴퓨터의 JSON 파일로 보관하고, 로컬이든 클라우드든 모델 제공업체는 직접 고릅니다."
          }
        ],
        items: [
          "macOS, Windows, Linux용 무료 데스크톱 앱입니다. Python 라이브러리는 MIT이고 앱은 Kiln AI Desktop EULA에 따라 소스가 공개(source-available)되어 있습니다.",
          "로컬 모드: Ollama, vLLM, llama.cpp 또는 OpenAI 호환 서버를 연결하면 프로젝트에 따르면 작업이 내 컴퓨터에 머뭅니다.",
          "클라우드는 선택 사항입니다. 프로젝트에 따르면 API 호출은 내 컴퓨터에서 제공업체로 직접 전송되며, 안내형 파인튜닝은 Google Vertex, Fireworks.ai, Together AI로 전송됩니다.",
          "데스크톱 앱은 PostHog로 UI 분석 데이터를 수집합니다. 문서에 따르면 데이터셋 내용, 모델 입출력, 프로젝트 이름, API 키는 포함되지 않습니다.",
          "최신 릴리스: 1.3.1(2026년 12월 3일), 최신 커밋: 2026년 12월 24일."
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트의 웹사이트, 문서, 저장소를 바탕으로 하며 PromptQuorum은 Kiln을 직접 사용해 보지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kiln 받기",
        content: [
          "**macOS, Windows, Linux용 Kiln 데스크톱 앱을 내려받거나 pip로 Python 라이브러리를 설치합니다.** 1.3.1 릴리스에는 macOS(Apple Silicon)용 .dmg, macOS(Intel)용 .dmg, Windows와 Linux(x64, ARM)용 .zip 파일이 있으며, 라이브러리 패키지 이름은 kiln-ai입니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[kiln.app](https://kiln.app)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://kiln.app/download)"
          },
          {
            "항목": "가격과 라이선스",
            "링크": "[가격과 라이선스](https://kiln.app/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.kiln.app)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Kiln-AI/Kiln)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Kiln-AI/Kiln/releases)"
          }
        ],
        note: "가격 페이지는 Individual 요금제를 무료(데스크톱 앱, Python 라이브러리, Git 동기화가 되는 로컬 데이터셋, 사용량 제한이 있는 Kiln Pro 기능)로 안내합니다. Team은 신청 방식, Enterprise는 맞춤 견적이며 가격은 표시되지 않습니다."
      },
      setup: {
        id: "setup",
        title: "Kiln 설치 방법",
        content: [
          "**단계는 [빠른 시작 가이드](https://docs.kiln.app/docs/quickstart)를 따릅니다.**"
        ],
        numberedItems: [
          "[kiln.app](https://kiln.app/download) 또는 릴리스 페이지에서 시스템에 맞는 설치 파일을 내려받습니다.",
          "Mac은 응용 프로그램으로 끌어 놓고, Windows는 설치 파일을 실행합니다. Linux는 스크립트를 읽은 뒤 실행합니다.",
          "앱을 열고 프로젝트를 만듭니다.",
          "모델 제공업체를 연결합니다. 로컬은 Ollama, 클라우드는 API 키입니다.",
          "프롬프트와 입출력 형식이 있는 작업을 만들고 실행한 뒤 결과를 평가합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어와 플랫폼 요구 사항",
        items: [
          "**플랫폼.** macOS(Apple 실리콘, Intel), Windows, Linux(x64, ARM)용 릴리스가 있습니다.",
          "**로컬 모델.** 모델은 Ollama, vLLM, llama.cpp에서 실행되므로 메모리 요구량은 거기서 고른 모델에 따릅니다.",
          "**클라우드 모델.** 클라우드 제공업체를 쓰면 모델은 그쪽에서 실행됩니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Kiln"
        ],
        rows: [
          {
            "항목": "버전",
            Kiln: "1.3.1"
          },
          {
            "항목": "공개일",
            Kiln: "2026년 12월 3일"
          },
          {
            "항목": "최근 업데이트",
            Kiln: "마지막 커밋 2026년 12월 24일"
          },
          {
            "항목": "라이선스",
            Kiln: "Python 라이브러리는 MIT, 데스크톱 앱은 Kiln AI Desktop EULA(무료, source-available)"
          },
          {
            "항목": "플랫폼",
            Kiln: "macOS, Windows, Linux용 데스크톱 앱, Python 라이브러리"
          },
          {
            "항목": "가격",
            Kiln: "개인은 무료, Team은 신청 방식, Enterprise는 맞춤 견적"
          },
          {
            "항목": "개발자",
            Kiln: "Chesterfield Laboratories Inc.(Kiln AI)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kiln",
        title: "Kiln으로 할 수 있는 일",
        content: [
          "**Kiln은 AI 개발 주기 전체를 다루는 워크벤치입니다.** README에는 평가, 프롬프트, RAG, 파인튜닝, 합성 데이터 생성, 에이전트, 도구와 MCP, 데이터셋 관리, Git 기반 팀 동기화가 나와 있으며, 모두 하나의 작업과 데이터셋 위에서 함께 동작합니다.",
          "문서는 프롬프트와 입출력 스키마로 작업을 정의하고, 주제 트리로 합성 예시를 만들고, 출력을 평가하고, LLM 또는 코드 심사기로 평가(evals)를 구성한 뒤, 그 평가로 프롬프트, 모델, 파인튜닝 결과를 비교하는 흐름을 설명합니다.",
          "Kiln에는 MCP 서버도 내장되어 있어, README에 따르면 Claude Code, Codex, OpenCode 같은 에이전트가 앱에서 작업을 만들고 평가를 실행하고 모델을 비교할 수 있습니다."
        ]
      },
      details: {
        id: "models-and-fine-tuning",
        title: "모델, 제공업체, 파인튜닝",
        content: [
          "**Kiln은 많은 모델 제공업체에 연결되며, 안내형 파인튜닝은 클라우드 튜닝 서비스로 작업을 보냅니다.** 문서에는 Ollama, OpenRouter, OpenAI, Anthropic, Gemini, Groq, Fireworks.ai, Together.ai, AWS Bedrock, Azure OpenAI, Google Vertex AI, 그리고 vLLM, LM Studio, llama.cpp 서버 같은 OpenAI 호환 API가 나와 있습니다."
        ],
        columns: [
          "항목",
          "프로젝트의 설명"
        ],
        rows: [
          {
            "항목": "로컬 제공업체",
            "프로젝트의 설명": "Ollama, vLLM, llama.cpp, 기타 OpenAI 호환 서버"
          },
          {
            "항목": "클라우드 제공업체",
            "프로젝트의 설명": "OpenAI, Anthropic, Gemini, OpenRouter 등(본인 키 사용)"
          },
          {
            "항목": "안내형 파인튜닝",
            "프로젝트의 설명": "Google Vertex, Fireworks.ai, Together AI, 자체 인프라는 선택 사항"
          },
          {
            "항목": "튜닝 결과 배포",
            "프로젝트의 설명": "Fireworks와 Together 서버리스, 토큰당 과금(문서)"
          },
          {
            "항목": "평가(evals)",
            "프로젝트의 설명": "LLM 및 코드 심사기, Eval Builder는 Kiln Pro 기능"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**평가.** LLM 또는 코드 심사자로 평가를 만들고 두 프롬프트나 모델을 비교합니다.",
          "**합성 데이터.** 주제 트리로 작은 데이터셋의 예시를 늘립니다.",
          "**파인튜닝.** 평가한 데이터셋을 지원되는 서비스에 보내고 같은 평가로 결과를 확인합니다.",
          "**코딩 에이전트.** Claude Code, Codex, OpenCode를 내장 MCP 서버에 연결합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**약한 답변을 앱 탓으로 돌리기.** [문제 해결 가이드](https://docs.kiln.app/docs/troubleshooting-and-logs)에 따르면 대부분은 모델의 실패입니다. 더 강한 모델을 써 보고 오류 메시지를 읽으십시오.",
          "**어떤 모델에도 구조화 출력 강제하기.** 잘못된 JSON이 나올 수 있습니다. JSON 권장 모델이나 일반 텍스트를 쓰십시오.",
          "**사용자 Ollama 모델을 엉뚱한 곳에서 찾기.** `ollama pull` 후 검증 안 된 모델은 \"Untested\"에 나옵니다.",
          "**Windows 경고에서 포기하기.** 업데이트 후 \"Unrecognized App\"이 뜰 수 있습니다. 출처를 확인한 뒤 More Info를 누르십시오."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**프로젝트에 따르면 데이터셋은 내 컴퓨터에 머뭅니다. 밖으로 나가는 것은 켜는 제공업체와 기능에 따라 달라집니다.** 개인정보 페이지는 Kiln이 프롬프트, 출력, 평가, 파인튜닝 작업을 일반 JSON 파일로 저장하고, API 호출은 내 컴퓨터에서 선택한 제공업체로 직접 간다고 설명합니다."
        ],
        items: [
          "문서에 따르면 데스크톱 앱은 PostHog로 UI 분석 데이터(방문한 페이지, 수행한 동작)를 수집합니다. 데이터셋 내용, 모델 입출력, 프로젝트 이름, API 키는 포함되지 않으며 등록한 이메일 주소와 연결될 수 있다고 합니다.",
          "문서에 따르면 Python 라이브러리는 분석 데이터를 수집하지 않습니다.",
          "Kiln Pro 기능(AI Assistant, Eval Builder)은 개발사 서버에서 실행되며 선택 사항으로 설명됩니다.",
          "클라우드 제공업체나 클라우드 튜닝 서비스를 쓰면 보낸 텍스트가 내 컴퓨터를 떠납니다. 내 하드웨어의 Ollama 등 로컬 서버에서는 프로젝트에 따르면 떠나지 않습니다.",
          "EULA는 Chesterfield Laboratories Inc.가 발행했고 캐나다 법을 준거법으로 하며, 앱이 HIPAA 같은 업종별 규정에 맞춰져 있지 않다고 밝힙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kiln과 대안 비교",
        content: [
          "다음 평가 및 파인튜닝 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Kiln",
            "이럴 때 선택": "평가, 합성 데이터, 안내형 파인튜닝을 하나의 데스크톱 앱에서 하고 싶을 때",
            "가격": "무료 앱, MIT 라이브러리"
          },
          {
            "도구": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "이럴 때 선택": "자체 호스팅 서버에서 LLM 추적과 평가가 필요할 때",
            "가격": "프리미엄, 코어는 MIT"
          },
          {
            "도구": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "이럴 때 선택": "내 GPU에서 오픈 모델을 직접 파인튜닝하고 싶을 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "이럴 때 선택": "코드나 Studio UI로 빠른 로컬 파인튜닝을 하고 싶을 때",
            "가격": "무료, Apache-2.0 / AGPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kiln은 무료입니까?",
            a: "데스크톱 앱은 Kiln AI Desktop EULA에 따라 무료로 쓸 수 있고, Python 라이브러리는 MIT이며, 가격 페이지는 Individual 요금제를 무료로 안내합니다. Team은 신청 방식, Enterprise는 맞춤 견적이며 페이지에 가격은 없습니다."
          },
          {
            q: "Kiln은 오픈소스입니까?",
            a: "일부만 그렇습니다. 저장소에 따르면 Python 라이브러리와 REST 서버는 MIT이고, 데스크톱 앱은 Kiln AI Desktop EULA에 따라 소스가 공개(source-available)되어 있으며 무료로 쓸 수 있습니다. GitHub는 저장소 전체에 하나의 라이선스를 표시하지 않습니다."
          },
          {
            q: "Kiln은 오프라인에서 쓸 수 있습니까?",
            a: "프로젝트에 따르면 가능합니다. Ollama, vLLM, llama.cpp 같은 로컬 제공업체를 연결하면 데이터셋과 모델 호출이 내 컴퓨터에 머뭅니다. 안내형 파인튜닝과 Kiln Pro 같은 클라우드 기능에는 인터넷이 필요합니다."
          },
          {
            q: "Kiln은 어떤 모델을 파인튜닝할 수 있습니까?",
            a: "파인튜닝 가이드는 Google Vertex(Gemini Flash 계열), Fireworks.ai(Qwen, Kimi, GLM, Gemma, Llama 등 오픈 웨이트 모델), Together AI(Llama와 Qwen)를 제공업체로 안내합니다. 목록은 바뀌므로 최신 가이드를 확인하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Kiln은 작업 정의, 평가, 합성 데이터, 파인튜닝을 하나의 데스크톱 작업 공간에서 하고 싶은 개발자와 제품 팀에 맞습니다. Ollama로 로컬 모델을 쓰거나, 본인 API 키로 클라우드 제공업체를 쓰는 방식 모두 가능합니다.",
          "유의할 점은 다음과 같습니다. 안내형 파인튜닝은 클라우드 서비스에서 실행되고, 데스크톱 앱은 오픈소스가 아니라 source-available이며, 문서에 따르면 UI 분석 데이터를 전송하고, Kiln Pro 기능은 개발사 서버에서 실행되며, EULA는 HIPAA 같은 규정에 맞춰져 있지 않다고 밝힙니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[프로젝트 웹사이트](https://kiln.app) — 기능과 포지셔닝.",
          "[가격 페이지](https://kiln.app/pricing) — 요금제.",
          "[개인정보와 로컬 모드](https://kiln.app/solutions/privacy-and-local) — 로컬 모드와 텔레메트리.",
          "[개인정보 문서](https://docs.kiln.app/docs/privacy) — 분석 데이터와 데이터 처리.",
          "[모델과 AI 제공업체](https://docs.kiln.app/docs/models-and-ai-providers) — 지원 제공업체.",
          "[파인튜닝 가이드](https://docs.kiln.app/docs/fine-tuning-guide) — 튜닝 제공업체.",
          "[데스크톱 앱 EULA](https://github.com/Kiln-AI/Kiln/blob/main/app/EULA.md) — 라이선스와 준거법.",
          "[GitHub 저장소](https://github.com/Kiln-AI/Kiln) — README, 라이선스, 릴리스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Unsloth 리뷰](/ko/power-local-llm/unsloth-review) — 오픈 모델을 로컬에서 파인튜닝.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
