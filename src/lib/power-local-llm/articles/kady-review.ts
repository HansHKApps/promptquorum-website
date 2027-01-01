// Kady Review: open-source AI research assistant inside K-Dense BYOK (MIT, beta)
// Slug: kady-review
// Facts read 2026-12-23 from github.com/K-Dense-AI/k-dense-byok (README, LICENSE, server/package.json, docs/local-models-ollama.md, docs/security.md, docs/installation.md, releases) and k-dense.ai. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-10-16 = 68 days; turns on after 2027-01-14). HQ flag NOT set: privacy policy and terms at app.k-dense.ai returned HTTP 503 on 2026-12-23; k-dense.ai footer shows only K-Dense.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-en.webp",
    title: "Kady Review: AI Research Assistant With a Lab Notebook",
    seoTitle: "Kady Review: AI Research Assistant With a Lab Notebook",
    intro: "Kady is the AI research assistant inside K-Dense BYOK, a free, open-source (MIT) app that runs on your computer and uses the model accounts or keys you choose, including local models through Ollama. It is labelled beta. This review covers installation, the local model setup, what the project says about data leaving your machine and what to compare.",
    metaDescription: "Kady review: open-source research assistant with a lab notebook and a record of what ran. Local Ollama or hosted models, setup and data flow.",
    twitterDescription: "Kady review: an open-source research assistant (K-Dense BYOK) that keeps a lab notebook and a separate record of what actually ran.",
    audience: "Researchers and developers who want an open-source AI assistant for analyses and papers on their own computer, can use a terminal and need to know what is sent to model providers.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "kady review",
      "k-dense byok",
      "kady ollama",
      "open source ai research assistant",
      "local ai for scientists"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady keeps a lab notebook of its reasoning and a separate record of what actually ran, so you can trace a result file back to the step that produced it, according to the [project README](https://github.com/K-Dense-AI/k-dense-byok).** It is the AI research assistant in K-Dense BYOK, a free, MIT-licensed app that runs on your computer with hosted models by key or local models through Ollama; hosted models receive the material a task needs.",
    quickAnswerTop: {
      en: {
        question: "Can Kady run with local models only?",
        answer: "It can use local models. Its strength is traceability: a lab notebook plus a record of what ran. The docs support Ollama and OpenAI-compatible servers such as LM Studio and vLLM and say the model must support tool calling, but they also say a local model does not switch off web tools, remote connectors or Modal compute, which can still send data off your machine.",
        bullets: [
          "MIT licence; the README calls the app free and labels it beta.",
          "Terminal install: clone the repository and run `./start.sh`; Node.js 22 or later is required.",
          "Cloud models receive the task material; the workspace itself stays in folders on your computer."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Kady",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Kady",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Kady Does",
        anchor: "what-is-kady"
      },
      {
        label: "Local Model Setup with Ollama",
        anchor: "local-setup"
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
            text: "Kady is an open-source AI research assistant that runs on your computer and uses local or hosted models you connect."
          },
          {
            type: "plain-terms",
            text: "You describe a task such as analysing a dataset or reviewing a manuscript, and Kady works on files in your project folder while logging what it did."
          }
        ],
        items: [
          "Free, MIT-licensed app; the README labels it beta.",
          "Keeps a lab notebook of the assistant’s reasoning and a separate record of what actually ran.",
          "Connects hosted models by key or subscription, or local models through Ollama or an OpenAI-compatible server.",
          "Supports MCP servers, optional Modal cloud compute, LaTeX writing and Office document editing.",
          "Version 0.15.0 was released on 1 October 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Kady. This review rests on the repository and documentation, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Kady",
        content: [
          "**Run `git clone https://github.com/K-Dense-AI/k-dense-byok.git`, change into the folder and start `./start.sh` (`start.cmd` on Windows) with Node.js 22 or later installed; the interface opens at `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            Item: "Source code",
            Link: "[K-Dense BYOK on GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            Item: "Documentation",
            Link: "[Local models guide](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            Item: "Installation guide",
            Link: "[Installation guide](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "There is no installer: the README starts the app from the cloned repository, with an optional `.env` file for an OpenRouter key or other settings. On Windows it also needs Git for Windows. The release page offers no download files. K-Dense also runs a separate hosted platform, K-Dense Web, which this review does not cover."
      },
      hardware: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**The [installation guide](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) lists software requirements; it names no RAM or GPU minimum.**"
        ],
        items: [
          "macOS, Linux or Windows 10/11; WSL also works.",
          "Node.js 22 or newer, 22.19 or later recommended.",
          "Git; on Windows, Git for Windows with Git Bash.",
          "Optional: a TeX distribution with latexmk for LaTeX compilation.",
          "A local model needs its own hardware, which depends on the model you pull."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kady",
        content: [
          "**The order follows the [installation guide](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "Install Node.js 22 or newer and Git.",
          "Run `git clone https://github.com/K-Dense-AI/k-dense-byok.git` and change into the folder.",
          "Start `./start.sh` on macOS or Linux, or `.\\start.cmd` on Windows, and keep the terminal open.",
          "Open http://localhost:3000 if the browser does not open by itself.",
          "Open Settings → Providers and add a key, sign in, or enter your local model server."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Kady"
        ],
        rows: [
          {
            Attribute: "Version",
            Kady: "0.15.0"
          },
          {
            Attribute: "Last updated",
            Kady: "16 October 2026"
          },
          {
            Attribute: "Licence",
            Kady: "MIT"
          },
          {
            Attribute: "Platform",
            Kady: "macOS, Linux, Windows (Node.js 22+)"
          },
          {
            Attribute: "Local models",
            Kady: "Ollama or OpenAI-compatible servers; hosted models by key"
          },
          {
            Attribute: "Price",
            Kady: "Free app; model provider charges are yours"
          },
          {
            Attribute: "Maintainer",
            Kady: "K-Dense (open-source repository owner)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "What Kady Does",
        content: [
          "**Kady works on a research task described in plain language and leaves a record you can check.** According to the README it can analyse datasets, review manuscripts, run code, make figures and write documents, and it logs hypotheses, methods and results in a lab notebook.",
          "A separate provenance record is written from the tool activity Kady actually ran, so a file can be traced to the steps that produced it. Projects, conversations and results are stored as ordinary folders on your computer.",
          "The README also lists scientific skills, guided workflow templates, specialist sub-agents, MCP connections to reference managers and databases, a LaTeX editor and editing of Word, PDF, PowerPoint and Excel files.",
          "The README reports a place on the public CompBioBench leaderboard and an internal comparison run by K-Dense with cloud models. Local models were not part of either, and the figures are the project’s own."
        ]
      },
      details: {
        id: "local-setup",
        title: "Local Model Setup with Ollama",
        content: [
          "**Add a local model under the provider settings; the docs describe Ollama and OpenAI-compatible servers such as LM Studio and vLLM.** Other parts of the app can still reach the internet."
        ],
        columns: [
          "Setting",
          "Purpose"
        ],
        rows: [
          {
            Setting: "Node.js 22+",
            Purpose: "Needed for `./start.sh`; Git for Windows on Windows"
          },
          {
            Setting: "Ollama or compatible server",
            Purpose: "LM Studio and vLLM are named in the docs"
          },
          {
            Setting: "Tool-calling model",
            Purpose: "The docs say a local model must support tool calling"
          },
          {
            Setting: "Context window",
            Purpose: "Default of 32K for local models, per the docs"
          },
          {
            Setting: "Cost display",
            Purpose: "Local model use is shown as free of charge"
          },
          {
            Setting: "Web tools, connectors, Modal",
            Purpose: "Stay on with a local model and can send data off the host"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Analyse a dataset in a project folder and check which step produced each figure.",
          "Search and read literature for a research question.",
          "Review a manuscript and log observations and decisions in the notebook.",
          "Write a document in LaTeX or edit Word, PDF, PowerPoint and Excel files."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**`start.sh: Permission denied`.** The installation guide says to run `chmod +x start.sh`.",
          "**No model available.** Check the key or local server under Providers.",
          "**Assuming a local model keeps everything local.** Web tools, connectors and Modal stay active.",
          "**Treating the sandbox as isolation.** The [limitations page](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md) says tools run as your user; use a container or VM for untrusted content and keep backups.",
          "**Taking results as verified.** The same page says neither the notebook nor provenance verifies scientific claims."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Your workspace stays on your computer, but any hosted model, web search, connector or Modal job receives the data sent to it.**"
        ],
        items: [
          "The README says projects, conversations and results live in folders on your machine and that K-Dense does not host or store them; hosted models receive the material a task needs.",
          "The security notes say web search, remote connectors and Modal receive the task data sent to them, and that keyless web search uses a shared third-party fallback.",
          "Per the README, Kady runs code with your user account’s permissions; for untrusted data or code it advises a separate account, virtual machine or container.",
          "The privacy policy and terms on app.k-dense.ai returned a server error on 1 January 2027; read them once they load, before using sensitive data.",
          "Check your rights before processing documents that contain other people’s personal data."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady vs. Alternatives",
        content: [
          "These also help with research and answer with sources."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Kady",
            "Pick it when": "You want a research assistant with a lab notebook, provenance record and local or hosted models",
            Price: "Free; model costs are yours"
          },
          {
            Tool: "[GPT Researcher](/power-local-llm/gpt-researcher-review)",
            "Pick it when": "You want an agent that writes cited research reports",
            Price: "Free"
          },
          {
            Tool: "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Pick it when": "You want multi-step cited research across the web and your documents",
            Price: "Free"
          },
          {
            Tool: "[Open Notebook](/power-local-llm/open-notebook-review)",
            "Pick it when": "You want a self-hosted research notebook with cited answers",
            Price: "Free"
          },
          {
            Tool: "[SurfSense](/power-local-llm/surfsense-review)",
            "Pick it when": "You want a desktop agent that works on your own documents",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Kady free?",
            a: "The app is MIT-licensed and the README calls it free; charges from model providers, OpenRouter credits or optional Modal compute are yours. PromptQuorum found no paid plan for this open-source app."
          },
          {
            q: "What is the difference between Kady and K-Dense BYOK?",
            a: "K-Dense BYOK is the open-source app; Kady is the AI research assistant inside it. K-Dense Web, a separate hosted platform, is not covered here."
          },
          {
            q: "Does it work on Windows?",
            a: "Yes, per the README: macOS, Linux or Windows 10 and 11, with Node.js 22 or later and, on Windows, Git for Windows."
          },
          {
            q: "Is it finished software?",
            a: "The README labels K-Dense BYOK beta, so features and behaviour may change. The latest release is version 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kady suits researchers and developers who want an open-source assistant that logs its work, can use local or hosted models and are comfortable with a terminal and Node.js.",
          "Keep in mind: it is beta, local models must support tool calling, web tools and connectors can still send data out, and the vendor’s privacy policy did not load."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, features, licence and benchmark claims.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — requirements and steps.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama and compatible servers.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — what is sent to providers and how code runs.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — version 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[GPT Researcher Review](/power-local-llm/gpt-researcher-review) — open-source research report agent.",
          "[Local Deep Research Review](/power-local-llm/local-deep-research-review) — self-hosted cited research.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "lab notebook and provenance record",
      fact: "The README says Kady logs its reasoning in a lab notebook and keeps a separate record of what actually ran, so a file can be traced to the step that produced it.",
      sourceUrl: "https://github.com/K-Dense-AI/k-dense-byok",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-de.webp",
    title: "Kady Rezension: KI-Forschungsassistent mit Laborjournal",
    seoTitle: "Kady Rezension: KI-Forschungsassistent mit Laborjournal",
    intro: "Kady ist der KI-Forschungsassistent in K-Dense BYOK, einer kostenlosen Open-Source-App (MIT), die auf Ihrem Rechner läuft und die Modellkonten oder Schlüssel nutzt, die Sie wählen, auch lokale Modelle über Ollama. Sie ist als Beta gekennzeichnet. Diese Rezension zeigt Installation, lokale Modelleinrichtung, was das Projekt zum Datenabfluss sagt und was sich zu vergleichen lohnt.",
    metaDescription: "Kady Rezension: Open-Source-Forschungsassistent mit Laborjournal und Protokoll der Ausführung. Lokal über Ollama oder gehostet, Einrichtung, Datenfluss.",
    twitterDescription: "Kady Rezension: Open-Source-Forschungsassistent (K-Dense BYOK) mit Laborjournal und separatem Protokoll dessen, was tatsächlich lief.",
    audience: "Forschende und Entwickler, die einen Open-Source-KI-Assistenten für Analysen und Texte auf dem eigenen Rechner wollen, ein Terminal nutzen können und wissen müssen, was an Modellanbieter gesendet wird.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "kady rezension",
      "k-dense byok",
      "kady ollama",
      "open source ki forschungsassistent",
      "lokale ki für wissenschaftler"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady führt ein Laborjournal seiner Überlegungen und separat ein Protokoll dessen, was tatsächlich lief, sodass sich laut [Projekt-README](https://github.com/K-Dense-AI/k-dense-byok) eine Ergebnisdatei bis zum erzeugenden Schritt zurückverfolgen lässt.** Es ist der KI-Forschungsassistent in K-Dense BYOK, einer kostenlosen App unter MIT-Lizenz auf Ihrem Rechner, mit gehosteten Modellen per Schlüssel oder lokalen über Ollama; gehostete Modelle erhalten das für eine Aufgabe nötige Material.",
    quickAnswerTop: {
      de: {
        question: "Läuft Kady nur mit lokalen Modellen?",
        answer: "Lokale Modelle sind möglich. Die Stärke ist die Nachvollziehbarkeit: Laborjournal plus Ausführungsprotokoll. Die Doku unterstützt Ollama und OpenAI-kompatible Server wie LM Studio und vLLM und verlangt Tool-Calling-fähige Modelle, sagt aber auch, dass ein lokales Modell Web-Werkzeuge, entfernte Konnektoren und Modal-Rechenleistung nicht abschaltet; darüber können weiterhin Daten Ihren Rechner verlassen.",
        bullets: [
          "MIT-Lizenz; die README nennt die App kostenlos und kennzeichnet sie als Beta.",
          "Terminal-Installation: Repository klonen und `./start.sh` ausführen; Node.js 22 oder neuer ist nötig.",
          "Cloud-Modelle erhalten das Aufgabenmaterial; der Arbeitsbereich selbst bleibt in Ordnern auf Ihrem Rechner."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Kady holen",
        anchor: "get-it"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Kady einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Kady macht",
        anchor: "what-is-kady"
      },
      {
        label: "Lokales Modell mit Ollama einrichten",
        anchor: "local-setup"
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
            text: "Kady ist ein Open-Source-KI-Forschungsassistent, der auf Ihrem Rechner läuft und lokale oder gehostete Modelle nutzt, die Sie anbinden."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben eine Aufgabe wie die Analyse eines Datensatzes oder die Prüfung eines Manuskripts, und Kady arbeitet an Dateien im Projektordner und protokolliert dabei, was es getan hat."
          }
        ],
        items: [
          "Kostenlose App unter MIT-Lizenz; die README kennzeichnet sie als Beta.",
          "Führt ein Laborjournal über die Überlegungen des Assistenten und ein getrenntes Protokoll dessen, was tatsächlich ausgeführt wurde.",
          "Bindet gehostete Modelle per Schlüssel oder Abo an, oder lokale Modelle über Ollama oder einen OpenAI-kompatiblen Server.",
          "Unterstützt MCP-Server, optionale Modal-Cloud-Rechenleistung, LaTeX-Schreiben und Bearbeitung von Office-Dokumenten.",
          "Version 0.15.0 erschien am 1. Oktober 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Kady nicht selbst ausprobiert. Grundlage dieser Rezension sind Repository und Dokumentation, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kady holen",
        content: [
          "**Führen Sie `git clone https://github.com/K-Dense-AI/k-dense-byok.git` aus, wechseln Sie in den Ordner und starten Sie `./start.sh` (unter Windows `start.cmd`) mit installiertem Node.js 22 oder neuer; die Oberfläche öffnet sich unter `http://localhost:3000`.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            Angebot: "Quellcode",
            Link: "[K-Dense BYOK auf GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Anleitung für lokale Modelle](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Installationsanleitung](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "Es gibt keinen Installer: Die README startet die App aus dem geklonten Repository, mit optionaler `.env`-Datei für einen OpenRouter-Schlüssel oder andere Einstellungen. Unter Windows wird zusätzlich Git for Windows gebraucht. Die Release-Seite bietet keine Download-Dateien. K-Dense betreibt außerdem eine eigene gehostete Plattform, K-Dense Web, die diese Rezension nicht behandelt."
      },
      hardware: {
        id: "requirements",
        title: "Voraussetzungen",
        content: [
          "**Die [Installationsanleitung](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) nennt Software-Anforderungen, aber kein Minimum für RAM oder GPU.**"
        ],
        items: [
          "macOS, Linux oder Windows 10/11; auch WSL funktioniert.",
          "Node.js 22 oder neuer, empfohlen 22.19 oder neuer.",
          "Git; unter Windows Git for Windows mit Git Bash.",
          "Optional eine TeX-Distribution mit latexmk für LaTeX.",
          "Ein lokales Modell braucht passende Hardware, abhängig vom gewählten Modell."
        ]
      },
      setup: {
        id: "setup",
        title: "Kady einrichten",
        content: [
          "**Die Reihenfolge folgt der [Installationsanleitung](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "Installieren Sie Node.js 22 oder neuer und Git.",
          "Führen Sie `git clone https://github.com/K-Dense-AI/k-dense-byok.git` aus und wechseln Sie in den Ordner.",
          "Starten Sie `./start.sh` (macOS/Linux) oder `.\\start.cmd` (Windows) und lassen Sie das Terminal offen.",
          "Öffnen Sie http://localhost:3000, falls der Browser nicht selbst startet.",
          "Unter Einstellungen → Provider Schlüssel hinzufügen, anmelden oder lokalen Modellserver eintragen."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Kady"
        ],
        rows: [
          {
            Merkmal: "Version",
            Kady: "0.15.0"
          },
          {
            Merkmal: "Letztes Update",
            Kady: "16. Oktober 2026"
          },
          {
            Merkmal: "Lizenz",
            Kady: "MIT"
          },
          {
            Merkmal: "Plattform",
            Kady: "macOS, Linux, Windows (Node.js 22+)"
          },
          {
            Merkmal: "Lokale Modelle",
            Kady: "Ollama oder OpenAI-kompatible Server; gehostete Modelle per Schlüssel"
          },
          {
            Merkmal: "Preis",
            Kady: "App kostenlos; Kosten der Modellanbieter tragen Sie"
          },
          {
            Merkmal: "Betreiber",
            Kady: "K-Dense (Inhaber des Open-Source-Repositorys)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Was Kady macht",
        content: [
          "**Kady bearbeitet eine in normaler Sprache beschriebene Forschungsaufgabe und hinterlässt ein überprüfbares Protokoll.** Laut README kann es Datensätze analysieren, Manuskripte prüfen, Code ausführen, Abbildungen erzeugen und Dokumente schreiben, und es hält Hypothesen, Methoden und Ergebnisse in einem Laborjournal fest.",
          "Ein getrenntes Herkunftsprotokoll entsteht aus der Werkzeugaktivität, die Kady tatsächlich ausgeführt hat; so lässt sich eine Datei zu den Schritten zurückverfolgen, die sie erzeugt haben. Projekte, Unterhaltungen und Ergebnisse liegen als gewöhnliche Ordner auf Ihrem Rechner.",
          "Die README nennt außerdem wissenschaftliche Skills, geführte Workflow-Vorlagen, spezialisierte Sub-Agenten, MCP-Anbindungen an Literaturverwaltung und Datenbanken, einen LaTeX-Editor und das Bearbeiten von Word-, PDF-, PowerPoint- und Excel-Dateien.",
          "Die README berichtet einen Platz in der öffentlichen CompBioBench-Rangliste und einen internen Vergleich, den K-Dense mit Cloud-Modellen durchgeführt hat. Lokale Modelle waren an beidem nicht beteiligt, und die Zahlen stammen vom Projekt selbst."
        ]
      },
      details: {
        id: "local-setup",
        title: "Lokales Modell mit Ollama einrichten",
        content: [
          "**Fügen Sie ein lokales Modell in den Anbieter-Einstellungen hinzu; die Doku beschreibt Ollama und OpenAI-kompatible Server wie LM Studio und vLLM.** Andere Teile der App können trotzdem ins Internet gelangen."
        ],
        columns: [
          "Einstellung",
          "Zweck"
        ],
        rows: [
          {
            Einstellung: "Node.js 22+",
            Zweck: "Nötig für `./start.sh`; unter Windows Git for Windows"
          },
          {
            Einstellung: "Ollama oder kompatibler Server",
            Zweck: "LM Studio und vLLM nennt die Doku"
          },
          {
            Einstellung: "Tool-Calling-Modell",
            Zweck: "Laut Doku muss ein lokales Modell Tool Calling beherrschen"
          },
          {
            Einstellung: "Kontextfenster",
            Zweck: "Standard 32K bei lokalen Modellen, laut Doku"
          },
          {
            Einstellung: "Kostenanzeige",
            Zweck: "Nutzung lokaler Modelle wird als kostenlos angezeigt"
          },
          {
            Einstellung: "Web-Werkzeuge, Konnektoren, Modal",
            Zweck: "Bleiben bei lokalem Modell aktiv und können Daten nach außen senden"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Einen Datensatz im Projektordner auswerten und prüfen, welcher Schritt welche Abbildung erzeugt hat.",
          "Literatur zu einer Forschungsfrage suchen und lesen.",
          "Ein Manuskript begutachten und Beobachtungen und Entscheidungen im Journal festhalten.",
          "Ein Dokument in LaTeX schreiben oder Word-, PDF-, PowerPoint- und Excel-Dateien bearbeiten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**`start.sh: Permission denied`.** Laut Anleitung hilft `chmod +x start.sh`.",
          "**Kein Modell verfügbar.** Prüfen Sie Schlüssel oder lokalen Server unter Provider.",
          "**Annehmen, ein lokales Modell halte alles lokal.** Web-Werkzeuge, Konnektoren und Modal bleiben aktiv.",
          "**Die Sandbox für Isolation halten.** Laut [Einschränkungen](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md) laufen Werkzeuge mit Ihren Rechten; für fremde Inhalte Container oder VM nutzen und Backups halten.",
          "**Ergebnisse für geprüft halten.** Laut derselben Seite verifizieren weder Journal noch Protokoll wissenschaftliche Aussagen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Ihr Arbeitsbereich bleibt auf Ihrem Rechner, doch jedes gehostete Modell, jede Websuche, jeder Konnektor und jeder Modal-Job erhält die gesendeten Daten.**"
        ],
        items: [
          "Laut README liegen Projekte, Unterhaltungen und Ergebnisse in Ordnern auf Ihrem Rechner, und K-Dense hostet oder speichert sie nicht; gehostete Modelle erhalten das Material, das eine Aufgabe braucht.",
          "Die Sicherheitshinweise sagen, Websuche, entfernte Konnektoren und Modal erhalten die an sie gesendeten Aufgabendaten, und die schlüssellose Websuche nutzt einen gemeinsamen Ausweichdienst eines Drittanbieters.",
          "Laut README führt Kady Code mit den Rechten Ihres Benutzerkontos aus; bei nicht vertrauenswürdigen Daten oder Code rät es zu einem separaten Konto, einer virtuellen Maschine oder einem Container.",
          "Datenschutzerklärung und Bedingungen auf app.k-dense.ai lieferten am 1. Januar 2027 einen Serverfehler; lesen Sie sie vor der Nutzung sensibler Daten, sobald sie laden.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter verarbeiten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady im Vergleich mit Alternativen",
        content: [
          "Auch diese Werkzeuge helfen bei der Recherche und antworten mit Quellen."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Kady",
            "Sinnvoll, wenn": "Sie einen Forschungsassistenten mit Laborjournal, Herkunftsprotokoll und lokalen oder gehosteten Modellen wollen",
            Preis: "Kostenlos; Modellkosten tragen Sie"
          },
          {
            Werkzeug: "[GPT Researcher](/de/power-local-llm/gpt-researcher-review)",
            "Sinnvoll, wenn": "Sie einen Agenten wollen, der belegte Recherche-Berichte schreibt",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Sinnvoll, wenn": "Sie mehrstufige, belegte Recherche über Web und eigene Dokumente wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            "Sinnvoll, wenn": "Sie ein selbst gehostetes Recherche-Notizbuch mit belegten Antworten wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[SurfSense](/de/power-local-llm/surfsense-review)",
            "Sinnvoll, wenn": "Sie einen Desktop-Agenten für Ihre eigenen Dokumente wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Kady kostenlos?",
            a: "Die App steht unter MIT-Lizenz, und die README nennt sie kostenlos; Gebühren von Modellanbietern, OpenRouter-Guthaben oder optionaler Modal-Rechenleistung tragen Sie. PromptQuorum fand keinen Bezahltarif für diese Open-Source-App."
          },
          {
            q: "Was ist der Unterschied zwischen Kady und K-Dense BYOK?",
            a: "K-Dense BYOK ist die Open-Source-App; Kady ist der KI-Forschungsassistent darin. K-Dense Web, eine eigene gehostete Plattform, wird hier nicht behandelt."
          },
          {
            q: "Läuft es unter Windows?",
            a: "Ja, laut README: macOS, Linux oder Windows 10 und 11, mit Node.js 22 oder neuer und unter Windows zusätzlich Git for Windows."
          },
          {
            q: "Ist es fertige Software?",
            a: "Die README kennzeichnet K-Dense BYOK als Beta, Funktionen und Verhalten können sich also ändern. Das neueste Release ist Version 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Kady passt zu Forschenden und Entwicklern, die einen Open-Source-Assistenten wollen, der seine Arbeit protokolliert, lokale oder gehostete Modelle nutzen kann und die mit Terminal und Node.js zurechtkommen.",
          "Zu bedenken: Beta-Status, lokale Modelle müssen Tool Calling beherrschen, Web-Werkzeuge und Konnektoren können weiterhin Daten senden, und die Datenschutzerklärung des Anbieters ließ sich nicht laden."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, Funktionen, Lizenz und Benchmark-Angaben.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — Anforderungen und Schritte.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama und kompatible Server.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — was an Anbieter gesendet wird und wie Code läuft.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — Version 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[GPT Researcher Rezension](/de/power-local-llm/gpt-researcher-review) — Open-Source-Agent für Recherche-Berichte.",
          "[Local Deep Research Rezension](/de/power-local-llm/local-deep-research-review) — selbst gehostete belegte Recherche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-es.webp",
    title: "Kady Reseña: asistente científico con cuaderno de lab",
    seoTitle: "Kady Reseña: asistente científico con cuaderno de lab",
    intro: "Kady es el asistente de investigación con IA dentro de K-Dense BYOK, una app gratuita y de código abierto (MIT) que se ejecuta en tu equipo y usa las cuentas o claves de modelos que elijas, incluidos modelos locales con Ollama. Está marcada como beta. Esta reseña cubre la instalación, la configuración local, lo que el proyecto dice sobre los datos que salen de tu equipo y qué comparar.",
    metaDescription: "Reseña de Kady: asistente de investigación de código abierto con cuaderno de laboratorio y registro de ejecución. Ollama o modelos alojados, datos.",
    twitterDescription: "Reseña de Kady: un asistente de investigación de código abierto (K-Dense BYOK) con cuaderno de laboratorio y registro aparte de lo ejecutado.",
    audience: "Investigadores y desarrolladores que quieren un asistente de IA de código abierto para análisis y textos en su propio equipo, saben usar un terminal y necesitan saber qué se envía a los proveedores de modelos.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "reseña kady",
      "k-dense byok",
      "kady ollama",
      "asistente de investigación ia código abierto",
      "ia local para científicos"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady lleva un cuaderno de laboratorio de su razonamiento y un registro aparte de lo que realmente se ejecutó: según el [README del proyecto](https://github.com/K-Dense-AI/k-dense-byok), un archivo de resultados puede rastrearse hasta el paso que lo generó.** Es el asistente de investigación de IA de K-Dense BYOK, una app gratuita con licencia MIT que corre en tu equipo, con modelos alojados mediante clave o locales con Ollama; los modelos alojados reciben el material que la tarea necesita.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Kady funcionar solo con modelos locales?",
        answer: "Puede usar modelos locales. Su punto fuerte es la trazabilidad: cuaderno de laboratorio y registro de lo ejecutado. La documentación admite Ollama y servidores compatibles con OpenAI como LM Studio y vLLM, y exige que el modelo admita llamadas a herramientas, pero también dice que un modelo local no desactiva las herramientas web, los conectores remotos ni el cómputo de Modal, que aún pueden enviar datos fuera de tu equipo.",
        bullets: [
          "Licencia MIT; el README la llama gratuita y la marca como beta.",
          "Instalación por terminal: clona el repositorio y ejecuta `./start.sh`; hace falta Node.js 22 o posterior.",
          "Los modelos en la nube reciben el material de la tarea; el espacio de trabajo queda en carpetas de tu equipo."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Kady",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Kady",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Kady",
        anchor: "what-is-kady"
      },
      {
        label: "Modelo local con Ollama",
        anchor: "local-setup"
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
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kady es un asistente de investigación con IA de código abierto que se ejecuta en tu equipo y usa los modelos locales o alojados que conectes."
          },
          {
            type: "plain-terms",
            text: "Describes una tarea como analizar un conjunto de datos o revisar un manuscrito, y Kady trabaja con archivos de la carpeta del proyecto y registra lo que hizo."
          }
        ],
        items: [
          "App gratuita con licencia MIT; el README la marca como beta.",
          "Mantiene un cuaderno de laboratorio con el razonamiento del asistente y un registro aparte de lo que se ejecutó de verdad.",
          "Conecta modelos alojados por clave o suscripción, o modelos locales con Ollama o un servidor compatible con OpenAI.",
          "Admite servidores MCP, cómputo opcional en la nube con Modal, escritura en LaTeX y edición de documentos de Office.",
          "La versión 0.15.0 se publicó el 1 de octubre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Kady de forma práctica. Esta reseña se basa en el repositorio y la documentación, consultados el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Kady",
        content: [
          "**Ejecuta `git clone https://github.com/K-Dense-AI/k-dense-byok.git`, entra en la carpeta e inicia `./start.sh` (`start.cmd` en Windows) con Node.js 22 o posterior instalado; la interfaz se abre en `http://localhost:3000`.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[K-Dense BYOK en GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Guía de modelos locales](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Guía de instalación](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "No hay instalador: el README inicia la app desde el repositorio clonado, con un archivo `.env` opcional para una clave de OpenRouter u otros ajustes. En Windows hace falta además Git for Windows. La página de versiones no ofrece archivos para descargar. K-Dense también ofrece una plataforma alojada aparte, K-Dense Web, que esta reseña no cubre."
      },
      hardware: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**La [guía de instalación](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) enumera los requisitos de software; no indica mínimo de RAM ni de GPU.**"
        ],
        items: [
          "macOS, Linux o Windows 10/11; WSL también sirve.",
          "Node.js 22 o posterior, se recomienda 22.19 o superior.",
          "Git; en Windows, Git for Windows con Git Bash.",
          "Opcional: una distribución TeX con latexmk para LaTeX.",
          "Un modelo local necesita el hardware que pida el modelo elegido."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Kady",
        content: [
          "**El orden sigue la [guía de instalación](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "Instala Node.js 22 o posterior y Git.",
          "Ejecuta `git clone https://github.com/K-Dense-AI/k-dense-byok.git` y entra en la carpeta.",
          "Arranca `./start.sh` (macOS/Linux) o `.\\start.cmd` (Windows) y deja el terminal abierto.",
          "Abre http://localhost:3000 si el navegador no se abre solo.",
          "En Ajustes → Providers, añade una clave, inicia sesión o indica tu servidor de modelo local."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Kady"
        ],
        rows: [
          {
            Atributo: "Versión",
            Kady: "0.15.0"
          },
          {
            Atributo: "Última actualización",
            Kady: "16 de octubre de 2026"
          },
          {
            Atributo: "Licencia",
            Kady: "MIT"
          },
          {
            Atributo: "Plataforma",
            Kady: "macOS, Linux, Windows (Node.js 22+)"
          },
          {
            Atributo: "Modelos locales",
            Kady: "Ollama o servidores compatibles con OpenAI; modelos alojados por clave"
          },
          {
            Atributo: "Precio",
            Kady: "App gratuita; los cargos de los proveedores de modelos son tuyos"
          },
          {
            Atributo: "Mantenedor",
            Kady: "K-Dense (titular del repositorio de código abierto)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Qué hace Kady",
        content: [
          "**Kady trabaja en una tarea de investigación descrita en lenguaje sencillo y deja un registro que puedes comprobar.** Según el README puede analizar conjuntos de datos, revisar manuscritos, ejecutar código, crear figuras y redactar documentos, y anota hipótesis, métodos y resultados en un cuaderno de laboratorio.",
          "Un registro de procedencia aparte se escribe a partir de la actividad de herramientas que Kady ejecutó de verdad, de modo que un archivo se puede rastrear hasta los pasos que lo produjeron. Los proyectos, conversaciones y resultados se guardan como carpetas normales en tu equipo.",
          "El README cita además habilidades científicas, plantillas de flujos guiados, subagentes especializados, conexiones MCP con gestores de referencias y bases de datos, un editor de LaTeX y la edición de archivos de Word, PDF, PowerPoint y Excel.",
          "El README informa de un puesto en la clasificación pública CompBioBench y de una comparación interna hecha por K-Dense con modelos en la nube. Los modelos locales no formaron parte de ninguna, y las cifras son del propio proyecto."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelo local con Ollama",
        content: [
          "**Añade un modelo local en los ajustes de proveedores; la documentación describe Ollama y servidores compatibles con OpenAI como LM Studio y vLLM.** Otras partes de la app aún pueden conectarse a internet."
        ],
        columns: [
          "Ajuste",
          "Para qué sirve"
        ],
        rows: [
          {
            Ajuste: "Node.js 22+",
            "Para qué sirve": "Necesario para `./start.sh`; Git for Windows en Windows"
          },
          {
            Ajuste: "Ollama o servidor compatible",
            "Para qué sirve": "La documentación nombra LM Studio y vLLM"
          },
          {
            Ajuste: "Modelo con llamadas a herramientas",
            "Para qué sirve": "Según la documentación, un modelo local debe admitirlas"
          },
          {
            Ajuste: "Ventana de contexto",
            "Para qué sirve": "Por defecto 32K en modelos locales, según la documentación"
          },
          {
            Ajuste: "Visualización de costes",
            "Para qué sirve": "El uso de modelos locales se muestra como gratuito"
          },
          {
            Ajuste: "Herramientas web, conectores, Modal",
            "Para qué sirve": "Siguen activos con un modelo local y pueden enviar datos fuera"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Analizar un conjunto de datos del proyecto y comprobar qué paso generó cada figura.",
          "Buscar y leer literatura sobre una pregunta de investigación.",
          "Revisar un manuscrito y anotar observaciones y decisiones en el cuaderno.",
          "Escribir un documento en LaTeX o editar archivos Word, PDF, PowerPoint y Excel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**`start.sh: Permission denied`.** La guía indica `chmod +x start.sh`.",
          "**No hay modelo disponible.** Revisa la clave o el servidor local en Providers.",
          "**Creer que un modelo local deja todo en local.** Las herramientas web, los conectores y Modal siguen activos.",
          "**Tomar el entorno de trabajo por aislamiento.** Según las [limitaciones](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md), las herramientas corren con tu usuario; usa contenedor o máquina virtual para contenido dudoso y guarda copias.",
          "**Dar los resultados por verificados.** La misma página dice que ni el cuaderno ni el registro verifican afirmaciones científicas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Tu espacio de trabajo queda en tu equipo, pero cualquier modelo alojado, búsqueda web, conector o trabajo de Modal recibe los datos que se le envían.**"
        ],
        items: [
          "El README dice que los proyectos, conversaciones y resultados viven en carpetas de tu equipo y que K-Dense no los aloja ni almacena; los modelos alojados reciben el material que necesita una tarea.",
          "Las notas de seguridad dicen que la búsqueda web, los conectores remotos y Modal reciben los datos de la tarea que se les envían, y que la búsqueda web sin clave usa un servicio alternativo compartido de un tercero.",
          "Según el README, Kady ejecuta código con los permisos de tu cuenta de usuario; para datos o código no fiables aconseja una cuenta aparte, una máquina virtual o un contenedor.",
          "La política de privacidad y los términos de app.k-dense.ai daban error de servidor el 1 de enero de 2027; léelos antes de usar datos sensibles, cuando carguen.",
          "Comprueba tus derechos antes de procesar documentos que contengan datos personales de terceros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady frente a las alternativas",
        content: [
          "Estas herramientas también ayudan a investigar y responden con fuentes."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Kady",
            "Elígela si": "quieres un asistente de investigación con cuaderno de laboratorio, registro de procedencia y modelos locales o alojados",
            Precio: "Gratis; los costes de modelos son tuyos"
          },
          {
            Herramienta: "[GPT Researcher](/es/power-local-llm/gpt-researcher-review)",
            "Elígela si": "quieres un agente que redacte informes de investigación con citas",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Elígela si": "quieres investigación citada en varios pasos sobre la web y tus documentos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            "Elígela si": "quieres un cuaderno de investigación autoalojado con respuestas citadas",
            Precio: "Gratis"
          },
          {
            Herramienta: "[SurfSense](/es/power-local-llm/surfsense-review)",
            "Elígela si": "quieres un agente de escritorio que trabaje con tus documentos",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Kady?",
            a: "La app tiene licencia MIT y el README la llama gratuita; los cargos de proveedores de modelos, créditos de OpenRouter o el cómputo opcional de Modal corren por tu cuenta. PromptQuorum no encontró un plan de pago para esta app de código abierto."
          },
          {
            q: "¿Qué diferencia hay entre Kady y K-Dense BYOK?",
            a: "K-Dense BYOK es la app de código abierto; Kady es el asistente de investigación con IA que contiene. K-Dense Web, una plataforma alojada aparte, no se trata aquí."
          },
          {
            q: "¿Funciona en Windows?",
            a: "Sí, según el README: macOS, Linux o Windows 10 y 11, con Node.js 22 o posterior y, en Windows, Git for Windows."
          },
          {
            q: "¿Es un software terminado?",
            a: "El README marca K-Dense BYOK como beta, así que las funciones y el comportamiento pueden cambiar. La última versión es la 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Kady encaja con investigadores y desarrolladores que quieren un asistente de código abierto que registre su trabajo, use modelos locales o alojados y se manejen con terminal y Node.js.",
          "Ten en cuenta: es beta, los modelos locales deben admitir llamadas a herramientas, las herramientas web y los conectores aún pueden enviar datos y la política de privacidad del proveedor no cargó."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, funciones, licencia y afirmaciones de rendimiento.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — requisitos y pasos.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama y servidores compatibles.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — qué se envía a los proveedores y cómo se ejecuta el código.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — versión 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de GPT Researcher](/es/power-local-llm/gpt-researcher-review) — agente de código abierto para informes de investigación.",
          "[Reseña de Local Deep Research](/es/power-local-llm/local-deep-research-review) — investigación citada autoalojada.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-fr.webp",
    title: "Kady Avis : assistant de recherche avec carnet de labo",
    seoTitle: "Kady Avis : assistant de recherche avec carnet de labo",
    intro: "Kady est l’assistant de recherche IA de K-Dense BYOK, une application gratuite et open source (MIT) qui s’exécute sur votre ordinateur et utilise les comptes ou clés de modèles que vous choisissez, y compris des modèles locaux via Ollama. Elle est signalée comme bêta. Cet avis couvre l’installation, la configuration locale, ce que le projet dit des données qui quittent votre machine et quoi comparer.",
    metaDescription: "Avis Kady : assistant de recherche open source avec carnet de laboratoire et journal des exécutions. Ollama ou modèles hébergés, installation, données.",
    twitterDescription: "Avis Kady : un assistant de recherche open source (K-Dense BYOK) avec carnet de laboratoire et trace séparée de ce qui a réellement tourné.",
    audience: "Chercheurs et développeurs qui veulent un assistant IA open source pour leurs analyses et textes sur leur propre ordinateur, savent utiliser un terminal et doivent savoir ce qui est envoyé aux fournisseurs de modèles.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "avis kady",
      "k-dense byok",
      "kady ollama",
      "assistant de recherche ia open source",
      "ia locale pour scientifiques"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady tient un carnet de laboratoire de son raisonnement et une trace séparée de ce qui a réellement été exécuté : selon le [README du projet](https://github.com/K-Dense-AI/k-dense-byok), un fichier de résultat peut être relié à l’étape qui l’a produit.** C’est l’assistant de recherche IA de K-Dense BYOK, une application gratuite sous licence MIT sur votre ordinateur, avec des modèles hébergés via clé ou locaux via Ollama ; les modèles hébergés reçoivent le contenu nécessaire à la tâche.",
    quickAnswerTop: {
      fr: {
        question: "Kady peut-il fonctionner uniquement avec des modèles locaux ?",
        answer: "Il peut utiliser des modèles locaux. Son atout est la traçabilité : un carnet de labo et la trace de ce qui a tourné. La documentation prend en charge Ollama et les serveurs compatibles OpenAI comme LM Studio et vLLM, et exige un modèle gérant l’appel d’outils, mais elle précise aussi qu’un modèle local ne désactive pas les outils web, les connecteurs distants ni le calcul Modal, qui peuvent encore envoyer des données hors de votre machine.",
        bullets: [
          "Licence MIT ; le README la dit gratuite et la signale comme bêta.",
          "Installation par terminal : cloner le dépôt et lancer `./start.sh` ; Node.js 22 ou plus récent est requis.",
          "Les modèles cloud reçoivent le matériel de la tâche ; l’espace de travail reste dans des dossiers sur votre ordinateur."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Kady",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Kady",
        anchor: "setup"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Kady",
        anchor: "what-is-kady"
      },
      {
        label: "Modèle local avec Ollama",
        anchor: "local-setup"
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
        label: "À lire aussi",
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
            text: "Kady est un assistant de recherche IA open source qui s’exécute sur votre ordinateur et utilise les modèles locaux ou hébergés que vous connectez."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez une tâche comme analyser un jeu de données ou relire un manuscrit, et Kady travaille sur les fichiers du dossier du projet en consignant ce qu’il a fait."
          }
        ],
        items: [
          "Application gratuite sous licence MIT ; le README la signale comme bêta.",
          "Tient un cahier de laboratoire du raisonnement de l’assistant et un registre distinct de ce qui a réellement été exécuté.",
          "Connecte des modèles hébergés par clé ou abonnement, ou des modèles locaux via Ollama ou un serveur compatible OpenAI.",
          "Prend en charge les serveurs MCP, le calcul cloud Modal en option, la rédaction LaTeX et l’édition de documents Office.",
          "La version 0.15.0 est sortie le 1er octobre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main Kady. Cet article repose sur le dépôt et la documentation, consultés le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Kady",
        content: [
          "**Exécutez `git clone https://github.com/K-Dense-AI/k-dense-byok.git`, entrez dans le dossier et lancez `./start.sh` (`start.cmd` sous Windows) avec Node.js 22 ou plus récent installé ; l’interface s’ouvre à l’adresse `http://localhost:3000`.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            "Élément": "Code source",
            Lien: "[K-Dense BYOK sur GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Guide des modèles locaux](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Guide d’installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "Il n’y a pas d’installeur : le README lance l’application depuis le dépôt cloné, avec un fichier `.env` facultatif pour une clé OpenRouter ou d’autres réglages. Sous Windows, Git for Windows est aussi nécessaire. La page des versions ne propose aucun fichier à télécharger. K-Dense exploite aussi une plateforme hébergée distincte, K-Dense Web, que cet avis ne couvre pas."
      },
      hardware: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Le [guide d’installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) liste les prérequis logiciels, sans minimum de RAM ni de GPU.**"
        ],
        items: [
          "macOS, Linux ou Windows 10/11 ; WSL fonctionne aussi.",
          "Node.js 22 ou plus récent, 22.19 ou plus recommandé.",
          "Git ; sous Windows, Git for Windows avec Git Bash.",
          "En option, une distribution TeX avec latexmk pour LaTeX.",
          "Un modèle local demande le matériel adapté au modèle choisi."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Kady",
        content: [
          "**L’ordre suit le [guide d’installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "Installez Node.js 22 ou plus récent et Git.",
          "Exécutez `git clone https://github.com/K-Dense-AI/k-dense-byok.git` et entrez dans le dossier.",
          "Lancez `./start.sh` (macOS/Linux) ou `.\\start.cmd` (Windows) et gardez le terminal ouvert.",
          "Ouvrez http://localhost:3000 si le navigateur ne s’ouvre pas seul.",
          "Dans Réglages → Providers, ajoutez une clé, connectez-vous ou indiquez votre serveur de modèle local."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Kady"
        ],
        rows: [
          {
            Attribut: "Version",
            Kady: "0.15.0"
          },
          {
            Attribut: "Dernière mise à jour",
            Kady: "16 octobre 2026"
          },
          {
            Attribut: "Licence",
            Kady: "MIT"
          },
          {
            Attribut: "Plateforme",
            Kady: "macOS, Linux, Windows (Node.js 22+)"
          },
          {
            Attribut: "Modèles locaux",
            Kady: "Ollama ou serveurs compatibles OpenAI ; modèles hébergés par clé"
          },
          {
            Attribut: "Prix",
            Kady: "Application gratuite ; les frais des fournisseurs de modèles sont à votre charge"
          },
          {
            Attribut: "Mainteneur",
            Kady: "K-Dense (propriétaire du dépôt open source)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Ce que fait Kady",
        content: [
          "**Kady traite une tâche de recherche décrite en langage courant et laisse une trace que vous pouvez vérifier.** Selon le README, il peut analyser des jeux de données, relire des manuscrits, exécuter du code, produire des figures et rédiger des documents, et il consigne hypothèses, méthodes et résultats dans un cahier de laboratoire.",
          "Un registre de provenance distinct est écrit à partir de l’activité des outils réellement exécutés par Kady, de sorte qu’un fichier peut être relié aux étapes qui l’ont produit. Projets, conversations et résultats sont stockés comme des dossiers ordinaires sur votre ordinateur.",
          "Le README cite aussi des compétences scientifiques, des modèles de flux guidés, des sous-agents spécialisés, des connexions MCP à des gestionnaires de références et des bases de données, un éditeur LaTeX et l’édition de fichiers Word, PDF, PowerPoint et Excel.",
          "Le README fait état d’une place au classement public CompBioBench et d’une comparaison interne menée par K-Dense avec des modèles cloud. Les modèles locaux n’y figuraient pas, et ces chiffres sont ceux du projet."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modèle local avec Ollama",
        content: [
          "**Ajoutez un modèle local dans les réglages des fournisseurs ; la documentation décrit Ollama et les serveurs compatibles OpenAI comme LM Studio et vLLM.** D’autres parties de l’application peuvent tout de même accéder à Internet."
        ],
        columns: [
          "Réglage",
          "Rôle"
        ],
        rows: [
          {
            "Réglage": "Node.js 22+",
            "Rôle": "Requis pour `./start.sh` ; Git for Windows sous Windows"
          },
          {
            "Réglage": "Ollama ou serveur compatible",
            "Rôle": "La doc cite LM Studio et vLLM"
          },
          {
            "Réglage": "Modèle avec appel d’outils",
            "Rôle": "Selon la doc, un modèle local doit le gérer"
          },
          {
            "Réglage": "Fenêtre de contexte",
            "Rôle": "Par défaut 32K pour les modèles locaux, selon la doc"
          },
          {
            "Réglage": "Affichage des coûts",
            "Rôle": "L’usage d’un modèle local est affiché comme gratuit"
          },
          {
            "Réglage": "Outils web, connecteurs, Modal",
            "Rôle": "Restent actifs avec un modèle local et peuvent envoyer des données au dehors"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Analyser un jeu de données du dossier projet et vérifier quelle étape a produit chaque figure.",
          "Chercher et lire la littérature sur une question de recherche.",
          "Relire un manuscrit et noter observations et décisions dans le carnet.",
          "Rédiger un document en LaTeX ou modifier des fichiers Word, PDF, PowerPoint et Excel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**`start.sh: Permission denied`.** Le guide indique `chmod +x start.sh`.",
          "**Aucun modèle disponible.** Vérifiez la clé ou le serveur local dans Providers.",
          "**Croire qu’un modèle local garde tout en local.** Outils web, connecteurs et Modal restent actifs.",
          "**Prendre le bac à sable pour une isolation.** Selon les [limites](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md), les outils s’exécutent avec vos droits ; conteneur ou VM pour du contenu douteux, et des sauvegardes.",
          "**Considérer les résultats comme vérifiés.** La même page précise que ni le carnet ni la trace ne vérifient les affirmations scientifiques."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Votre espace de travail reste sur votre ordinateur, mais tout modèle hébergé, recherche web, connecteur ou tâche Modal reçoit les données qui lui sont envoyées.**"
        ],
        items: [
          "Le README dit que projets, conversations et résultats vivent dans des dossiers sur votre machine et que K-Dense ne les héberge ni ne les stocke ; les modèles hébergés reçoivent le matériel dont une tâche a besoin.",
          "Les notes de sécurité disent que la recherche web, les connecteurs distants et Modal reçoivent les données de tâche qui leur sont envoyées, et que la recherche web sans clé passe par un service de secours partagé d’un tiers.",
          "Selon le README, Kady exécute du code avec les droits de votre compte utilisateur ; pour des données ou du code non fiables, il conseille un compte séparé, une machine virtuelle ou un conteneur.",
          "La politique de confidentialité et les conditions sur app.k-dense.ai renvoyaient une erreur serveur le 1er janvier 2027 ; lisez-les avant d’utiliser des données sensibles, dès qu’elles se chargent.",
          "Vérifiez vos droits avant de traiter des documents contenant des données personnelles de tiers."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady face aux alternatives",
        content: [
          "Ces outils aident eux aussi à la recherche et répondent avec des sources."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Kady",
            "À choisir si": "vous voulez un assistant de recherche avec cahier de laboratoire, registre de provenance et modèles locaux ou hébergés",
            Prix: "Gratuit ; coûts des modèles à votre charge"
          },
          {
            Outil: "[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)",
            "À choisir si": "vous voulez un agent qui rédige des rapports de recherche cités",
            Prix: "Gratuit"
          },
          {
            Outil: "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "À choisir si": "vous voulez une recherche citée en plusieurs étapes sur le web et vos documents",
            Prix: "Gratuit"
          },
          {
            Outil: "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            "À choisir si": "vous voulez un carnet de recherche auto-hébergé avec réponses citées",
            Prix: "Gratuit"
          },
          {
            Outil: "[SurfSense](/fr/power-local-llm/surfsense-review)",
            "À choisir si": "vous voulez un agent de bureau qui travaille sur vos propres documents",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Kady est-il gratuit ?",
            a: "L’application est sous licence MIT et le README la dit gratuite ; les frais des fournisseurs de modèles, les crédits OpenRouter ou le calcul Modal facultatif sont à votre charge. PromptQuorum n’a trouvé aucun forfait payant pour cette application open source."
          },
          {
            q: "Quelle différence entre Kady et K-Dense BYOK ?",
            a: "K-Dense BYOK est l’application open source ; Kady est l’assistant de recherche IA qu’elle contient. K-Dense Web, une plateforme hébergée distincte, n’est pas traitée ici."
          },
          {
            q: "Fonctionne-t-il sous Windows ?",
            a: "Oui, selon le README : macOS, Linux ou Windows 10 et 11, avec Node.js 22 ou plus récent et, sous Windows, Git for Windows."
          },
          {
            q: "Est-ce un logiciel abouti ?",
            a: "Le README signale K-Dense BYOK comme bêta ; les fonctions et le comportement peuvent donc changer. La dernière version est la 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kady convient aux chercheurs et développeurs qui veulent un assistant open source qui consigne son travail, peut utiliser des modèles locaux ou hébergés et sont à l’aise avec un terminal et Node.js.",
          "À garder en tête : version bêta, modèles locaux avec appel d’outils obligatoire, outils web et connecteurs pouvant encore envoyer des données, et politique de confidentialité de l’éditeur impossible à charger."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, fonctions, licence et affirmations de performance.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — prérequis et étapes.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama et serveurs compatibles.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — ce qui est envoyé aux fournisseurs et comment le code s’exécute.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — version 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur GPT Researcher](/fr/power-local-llm/gpt-researcher-review) — agent open source de rapports de recherche.",
          "[Avis sur Local Deep Research](/fr/power-local-llm/local-deep-research-review) — recherche citée auto-hébergée.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-ja.webp",
    title: "Kadyレビュー：研究ノート付きのAI研究アシスタント",
    seoTitle: "Kadyレビュー：研究ノート付きのAI研究アシスタント",
    intro: "Kadyは、K-Dense BYOKに搭載されたAI研究アシスタントです。K-Dense BYOKは自分のコンピューターで動く無料のオープンソース（MIT）アプリで、選んだモデルのアカウントやキーを使い、Ollama経由のローカルモデルにも対応します。ベータ版と明記されています。このレビューでは、導入、ローカルモデルの設定、手元から出るデータについてプロジェクトが述べていること、比較すべき点をまとめます。",
    metaDescription: "Kadyレビュー。ラボノートと実行記録を持つオープンソースの研究アシスタント。Ollamaのローカルモデルやホスト型モデル、導入手順、データの流れを紹介します。",
    twitterDescription: "Kadyレビュー：ラボノートと、実際に実行された内容の別記録を持つオープンソースの研究アシスタント（K-Dense BYOK）。",
    audience: "自分のコンピューターで解析や執筆にオープンソースのAIアシスタントを使いたく、ターミナルを扱えて、モデル提供元に何が送られるかを知りたい研究者や開発者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "kady レビュー",
      "k-dense byok",
      "kady ollama",
      "オープンソース ai 研究アシスタント",
      "科学者向け ローカルai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kadyは推論の過程をラボノートに残し、実際に実行された内容を別の記録として保持します。[プロジェクトのREADME](https://github.com/K-Dense-AI/k-dense-byok)によると、結果ファイルを生成した手順までたどれます。** K-Dense BYOKに搭載されたAI研究アシスタントで、自分のコンピューターで動くMITライセンスの無料アプリです。キーで接続するホスト型モデルか、Ollama経由のローカルモデルを使い、ホスト型モデルにはタスクに必要な資料が渡ります。",
    quickAnswerTop: {
      ja: {
        question: "Kadyはローカルモデルだけで動かせますか？",
        answer: "ローカルモデルは使えます。強みは追跡できることで、ラボノートと実行記録を備えています。ドキュメントはOllamaと、LM StudioやvLLMなどOpenAI互換サーバーに対応し、ツール呼び出しに対応したモデルを求めています。ただしローカルモデルを選んでもWebツール、リモートコネクタ、Modalの計算は無効にならず、これらを通じてデータが手元の外に出ることがあるとも書かれています。",
        bullets: [
          "MITライセンス。READMEは無料のアプリとし、ベータ版と明記しています。",
          "ターミナルで導入。リポジトリをクローンして `./start.sh` を実行します。Node.js 22以上が必要です。",
          "クラウドモデルにはタスクの資料が渡ります。作業スペース自体は手元のフォルダーに残ります。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Kadyの入手",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "Kadyの導入手順",
        anchor: "setup"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Kadyでできること",
        anchor: "what-is-kady"
      },
      {
        label: "Ollamaでローカルモデルを使う",
        anchor: "local-setup"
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
        label: "プライバシーと制約",
        anchor: "privacy"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "Kadyは、自分のコンピューターで動き、接続したローカルまたはホスト型のモデルを使うオープンソースのAI研究アシスタントです。"
          },
          {
            type: "plain-terms",
            text: "データセットの解析や原稿の査読などのタスクを普通の言葉で伝えると、Kadyがプロジェクトフォルダー内のファイルで作業し、行ったことを記録します。"
          }
        ],
        items: [
          "無料のMITライセンスのアプリで、READMEはベータ版と明記しています。",
          "アシスタントの推論を記すラボノートと、実際に実行された内容を記す別の記録を持ちます。",
          "ホスト型モデルはキーまたはサブスクリプションで、ローカルモデルはOllamaやOpenAI互換サーバーで接続します。",
          "MCPサーバー、任意のModalクラウド計算、LaTeX執筆、Office文書の編集に対応します。",
          "バージョン0.15.0は2026年10月1日にリリースされました。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはKadyを実機で試していません。このレビューはリポジトリとドキュメント（2027年1月1日確認）に基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kadyの入手",
        content: [
          "**Node.js 22以上を入れた状態で `git clone https://github.com/K-Dense-AI/k-dense-byok.git` を実行してフォルダーに移動し、`./start.sh`（Windowsでは `start.cmd`）を起動します。画面は `http://localhost:3000` で開きます。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのK-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ローカルモデルのガイド](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "インストーラーはなく、READMEはクローンしたリポジトリからアプリを起動します。OpenRouterのキーなどを設定する場合は任意の `.env` ファイルを使います。WindowsではGit for Windowsも必要です。リリースページにダウンロード用ファイルはありません。K-Denseは別にホスト型のK-Dense Webも運営していますが、このレビューでは扱いません。"
      },
      hardware: {
        id: "requirements",
        title: "動作要件",
        content: [
          "**[インストールガイド](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)はソフトウェア要件を示していますが、RAMやGPUの最低条件は書かれていません。**"
        ],
        items: [
          "macOS、Linux、Windows 10/11。WSLも利用できます。",
          "Node.js 22以降（22.19以降を推奨）。",
          "Git。WindowsではGit BashつきのGit for Windows。",
          "任意：LaTeX用のlatexmkを含むTeX環境。",
          "ローカルモデルは選ぶモデルに応じたハードウェアが必要です。"
        ]
      },
      setup: {
        id: "setup",
        title: "Kadyの導入手順",
        content: [
          "**順序は[インストールガイド](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)に沿っています。**"
        ],
        numberedItems: [
          "Node.js 22以降とGitを入れます。",
          "`git clone https://github.com/K-Dense-AI/k-dense-byok.git` を実行し、フォルダーに移動します。",
          "`./start.sh`（macOS/Linux）か `.\\start.cmd`（Windows）を起動し、ターミナルは開いたままにします。",
          "ブラウザが自動で開かなければ http://localhost:3000 を開きます。",
          "設定→Providersでキーを追加するか、サインインするか、ローカルモデルサーバーを指定します。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Kady"
        ],
        rows: [
          {
            "項目": "バージョン",
            Kady: "0.15.0"
          },
          {
            "項目": "最終更新",
            Kady: "2026年10月16日"
          },
          {
            "項目": "ライセンス",
            Kady: "MIT"
          },
          {
            "項目": "対応環境",
            Kady: "macOS、Linux、Windows（Node.js 22以上）"
          },
          {
            "項目": "ローカルモデル",
            Kady: "OllamaまたはOpenAI互換サーバー、ホスト型モデルはキーで接続"
          },
          {
            "項目": "価格",
            Kady: "アプリは無料、モデル提供元の料金は利用者負担"
          },
          {
            "項目": "開発元",
            Kady: "K-Dense（オープンソースリポジトリの所有者）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Kadyでできること",
        content: [
          "**Kadyは、普通の言葉で伝えた研究タスクに取り組み、確認できる記録を残します。** READMEによると、データセットの解析、原稿の査読、コードの実行、図の作成、文書の執筆ができ、仮説、方法、結果をラボノートに記録します。",
          "Kadyが実際に実行したツールの操作から、別の来歴記録が作られます。これにより、ファイルをそれを生成した手順までたどれます。プロジェクト、会話、結果は、コンピューター上の通常のフォルダーとして保存されます。",
          "READMEには、科学分野のスキル、手順付きのワークフローテンプレート、専門のサブエージェント、文献管理ツールやデータベースへのMCP接続、LaTeXエディター、Word・PDF・PowerPoint・Excelファイルの編集も挙げられています。",
          "READMEは、公開リーダーボードCompBioBenchでの順位と、K-Denseがクラウドモデルで行った社内比較を報告しています。どちらもローカルモデルは対象外で、数値はプロジェクト自身のものです。"
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollamaでローカルモデルを使う",
        content: [
          "**プロバイダー設定でローカルモデルを追加します。ドキュメントはOllamaと、LM StudioやvLLMなどOpenAI互換サーバーを説明しています。** アプリの他の部分は、それでもインターネットに接続し得ます。"
        ],
        columns: [
          "設定",
          "目的"
        ],
        rows: [
          {
            "設定": "Node.js 22以上",
            "目的": "`./start.sh` に必要。WindowsではGit for Windowsも"
          },
          {
            "設定": "Ollamaまたは互換サーバー",
            "目的": "ドキュメントはLM StudioとvLLMを挙げる"
          },
          {
            "設定": "ツール呼び出し対応モデル",
            "目的": "ドキュメントによるとローカルモデルは対応が必要"
          },
          {
            "設定": "コンテキスト長",
            "目的": "ローカルモデルの既定は32K（ドキュメントより）"
          },
          {
            "設定": "コスト表示",
            "目的": "ローカルモデルの利用は無料として表示"
          },
          {
            "設定": "Webツール、コネクタ、Modal",
            "目的": "ローカルモデルでも有効のままで、データが外に出ることがある"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "プロジェクトのデータを解析し、どの手順がどの図を作ったか確認する。",
          "研究課題の文献を検索して読む。",
          "原稿を査読し、観察と判断をノートに記録する。",
          "LaTeXで文書を書く、またはWord、PDF、PowerPoint、Excelを編集する。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**`start.sh: Permission denied`。**ガイドは `chmod +x start.sh` を案内しています。",
          "**モデルが使えない。**Providersでキーやローカルサーバーを確認します。",
          "**ローカルモデルならすべて手元だと思う。**Webツール、コネクタ、Modalは有効なままです。",
          "**作業用フォルダーを隔離環境と考える。**[制限事項](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md)によるとツールは自分の権限で動きます。信頼できない内容はコンテナやVMで扱い、バックアップを残します。",
          "**結果を検証済みとみなす。**同ページによると、ノートも実行記録も科学的な主張を検証しません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**作業スペースは手元に残りますが、ホスト型モデル、Web検索、コネクタ、Modalのジョブには、送ったデータが渡ります。**"
        ],
        items: [
          "READMEによると、プロジェクト、会話、結果はお使いのマシンのフォルダーにあり、K-Denseはそれらをホストも保存もしません。ホスト型モデルにはタスクに必要な資料が渡ります。",
          "セキュリティの注記によると、Web検索、リモートコネクタ、Modalには、それぞれに送られたタスクのデータが渡り、キー不要のWeb検索は第三者の共有フォールバックを使います。",
          "READMEによると、Kadyはお使いのユーザーアカウントの権限でコードを実行します。信頼できないデータやコードには、別のアカウント、仮想マシン、コンテナーの利用を勧めています。",
          "app.k-dense.aiのプライバシーポリシーと利用規約は2027年1月1日時点でサーバーエラーでした。機密データを扱う前に、表示できるようになったら確認してください。",
          "他人の個人データを含む文書を処理する前に、自分の権限を確認してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kadyと代替ツールの比較",
        content: [
          "これらも調査を助け、出典付きで回答します。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "Kady",
            "向いている場合": "ラボノート、来歴記録、ローカルまたはホスト型モデルを備えた研究アシスタントが欲しい",
            "価格": "無料、モデル費用は利用者負担"
          },
          {
            "ツール": "[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)",
            "向いている場合": "出典付きの調査レポートを書くエージェントが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "向いている場合": "Webと自分の文書にまたがる出典付きの多段階調査をしたい",
            "価格": "無料"
          },
          {
            "ツール": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "向いている場合": "出典付きの回答を返すセルフホスト型の調査ノートが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[SurfSense](/ja/power-local-llm/surfsense-review)",
            "向いている場合": "自分の文書を扱うデスクトップ型エージェントが欲しい",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Kadyは無料ですか？",
            a: "アプリはMITライセンスで、READMEは無料としています。モデル提供元の料金、OpenRouterのクレジット、任意のModal計算は利用者負担です。PromptQuorumはこのオープンソースアプリの有料プランを見つけていません。"
          },
          {
            q: "KadyとK-Dense BYOKの違いは？",
            a: "K-Dense BYOKがオープンソースのアプリで、Kadyはその中のAI研究アシスタントです。別のホスト型プラットフォームであるK-Dense Webは、ここでは扱いません。"
          },
          {
            q: "Windowsで動きますか？",
            a: "はい。READMEによると、macOS、Linux、Windows 10と11で動き、Node.js 22以上が必要で、WindowsではGit for Windowsも要ります。"
          },
          {
            q: "完成したソフトウェアですか？",
            a: "READMEはK-Dense BYOKをベータ版と明記しているため、機能や挙動は変わる可能性があります。最新リリースはバージョン0.15.0です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "Kadyは、作業内容を記録するオープンソースのアシスタントを求め、ローカルまたはホスト型モデルを使え、ターミナルとNode.jsを扱える研究者や開発者に向いています。",
          "注意点は、ベータ版であること、ローカルモデルはツール呼び出し対応が必要なこと、Webツールやコネクタ経由でデータが外に出得ること、提供元のプライバシーポリシーを読み込めなかったことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README、機能、ライセンス、性能に関する記述。",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — 要件と手順。",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollamaと互換サーバー。",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — 提供元に送られる内容とコードの実行方法。",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — バージョン0.15.0。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[GPT Researcherレビュー](/ja/power-local-llm/gpt-researcher-review) — オープンソースの調査レポートエージェント。",
          "[Local Deep Researchレビュー](/ja/power-local-llm/local-deep-research-review) — セルフホスト型の出典付き調査。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-zh.webp",
    title: "Kady 评测：自带实验记录本的 AI 研究助手",
    seoTitle: "Kady 评测：自带实验记录本的 AI 研究助手",
    intro: "Kady 是 K-Dense BYOK 内置的 AI 研究助手。K-Dense BYOK 是一款在你自己电脑上运行的免费开源（MIT）应用，使用你选择的模型账号或密钥，也支持通过 Ollama 使用本地模型，并标注为测试版。本文介绍安装、本地模型设置、项目对数据外流的说明，以及值得对比的工具。",
    metaDescription: "Kady 评测：开源研究助手，自带实验记录本和实际运行记录，可用 Ollama 本地模型或云端托管模型。本文依据仓库和文档介绍运行要求、安装步骤、数据流向和局限。",
    twitterDescription: "Kady 评测：开源研究助手（K-Dense BYOK），带实验记录本和独立的实际运行记录。",
    audience: "想在自己电脑上用开源 AI 助手做分析和写作、会用终端、并想知道哪些内容会发给模型提供方的研究人员和开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "kady 评测",
      "k-dense byok",
      "kady ollama",
      "开源 ai 研究助手",
      "科研人员 本地 ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady 用实验记录本记下推理过程，另外单独记录实际执行过的操作；据[项目 README](https://github.com/K-Dense-AI/k-dense-byok)，结果文件可以追溯到生成它的步骤。** 它是 K-Dense BYOK 中的 AI 研究助手，这是一款在你电脑上运行的免费 MIT 许可应用，可用密钥接入托管模型，或通过 Ollama 使用本地模型；托管模型会收到任务所需的材料。",
    quickAnswerTop: {
      zh: {
        question: "Kady 能只用本地模型运行吗？",
        answer: "可以使用本地模型。它的长处是可追溯：实验记录本加上运行记录。文档支持 Ollama 以及 LM Studio、vLLM 等兼容 OpenAI 的服务器，并要求模型支持工具调用，但也说明选用本地模型不会关闭网页工具、远程连接器和 Modal 计算，这些仍可能把数据发到你的电脑之外。",
        bullets: [
          "MIT 许可证；README 称该应用免费，并标注为测试版。",
          "终端安装：克隆仓库并运行 `./start.sh`；需要 Node.js 22 或更高版本。",
          "云端模型会收到任务材料；工作区本身保存在你电脑上的文件夹里。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Kady",
        anchor: "get-it"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "如何安装 Kady",
        anchor: "setup"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "Kady 的功能",
        anchor: "what-is-kady"
      },
      {
        label: "用 Ollama 设置本地模型",
        anchor: "local-setup"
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
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "替代方案",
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
            text: "Kady 是一款在你电脑上运行、使用你所连接的本地或托管模型的开源 AI 研究助手。"
          },
          {
            type: "plain-terms",
            text: "你描述一个任务，比如分析数据集或审阅稿件，Kady 就在项目文件夹中处理文件，并记录自己做了什么。"
          }
        ],
        items: [
          "免费的 MIT 许可应用；README 标注为测试版。",
          "保留助手推理过程的实验笔记，以及另一份记录实际执行内容的日志。",
          "可用密钥或订阅连接托管模型，也可通过 Ollama 或兼容 OpenAI 的服务器使用本地模型。",
          "支持 MCP 服务器、可选的 Modal 云计算、LaTeX 写作和 Office 文档编辑。",
          "0.15.0 版发布于 2026年10月1日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Kady 做过上手实测。本评测依据代码仓库和文档（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Kady",
        content: [
          "**安装 Node.js 22 或更高版本后，运行 `git clone https://github.com/K-Dense-AI/k-dense-byok.git`，进入目录并启动 `./start.sh`（Windows 上用 `start.cmd`）；界面会在 `http://localhost:3000` 打开。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            "项目": "文档",
            "链接": "[本地模型指南](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            "项目": "发布页",
            "链接": "[发布页](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "没有安装程序：README 从克隆的仓库启动应用，可用可选的 `.env` 文件填写 OpenRouter 密钥等设置。在 Windows 上还需要 Git for Windows。发布页没有可下载的文件。K-Dense 另有独立的托管平台 K-Dense Web，本文不涉及。"
      },
      hardware: {
        id: "requirements",
        title: "运行要求",
        content: [
          "**[安装指南](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)列出了软件要求，没有给出内存或显卡下限。**"
        ],
        items: [
          "macOS、Linux 或 Windows 10/11，也可用 WSL。",
          "Node.js 22 或更高版本，建议 22.19 以上。",
          "Git；Windows 上需带 Git Bash 的 Git for Windows。",
          "可选：带 latexmk 的 TeX 发行版，用于编译 LaTeX。",
          "本地模型所需硬件取决于所选模型。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何安装 Kady",
        content: [
          "**顺序依据[安装指南](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)。**"
        ],
        numberedItems: [
          "安装 Node.js 22 以上和 Git。",
          "运行 `git clone https://github.com/K-Dense-AI/k-dense-byok.git` 并进入目录。",
          "启动 `./start.sh`（macOS/Linux）或 `.\\start.cmd`（Windows），保持终端打开。",
          "若浏览器未自动打开，访问 http://localhost:3000。",
          "在“设置 → Providers”中添加密钥、登录，或填写本地模型服务器。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Kady"
        ],
        rows: [
          {
            "属性": "版本",
            Kady: "0.15.0"
          },
          {
            "属性": "最近更新",
            Kady: "2026年10月16日"
          },
          {
            "属性": "许可证",
            Kady: "MIT"
          },
          {
            "属性": "平台",
            Kady: "macOS、Linux、Windows（Node.js 22+）"
          },
          {
            "属性": "本地模型",
            Kady: "Ollama 或兼容 OpenAI 的服务器；托管模型用密钥连接"
          },
          {
            "属性": "价格",
            Kady: "应用免费；模型提供方的费用由你承担"
          },
          {
            "属性": "维护方",
            Kady: "K-Dense（开源仓库所有者）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Kady 的功能",
        content: [
          "**Kady 处理你用日常语言描述的研究任务，并留下可核查的记录。** 据 README，它能分析数据集、审阅稿件、运行代码、制作图表和撰写文档，并把假设、方法和结果记入实验笔记。",
          "另一份来源记录根据 Kady 实际执行的工具操作生成，因此可以把文件追溯到产生它的步骤。项目、对话和结果以普通文件夹的形式保存在你的电脑上。",
          "README 还列出科研技能、引导式工作流模板、专门的子智能体、与文献管理工具和数据库的 MCP 连接、LaTeX 编辑器，以及 Word、PDF、PowerPoint 和 Excel 文件编辑。",
          "README 报告了在公开榜单 CompBioBench 上的名次，以及 K-Dense 用云端模型做的内部对比。两者都不包含本地模型，数字由项目方自己给出。"
        ]
      },
      details: {
        id: "local-setup",
        title: "用 Ollama 设置本地模型",
        content: [
          "**在提供方设置中添加本地模型；文档介绍了 Ollama，以及 LM Studio、vLLM 等兼容 OpenAI 的服务器。** 应用的其他部分仍可能访问互联网。"
        ],
        columns: [
          "设置",
          "用途"
        ],
        rows: [
          {
            "设置": "Node.js 22+",
            "用途": "运行 `./start.sh` 所需；Windows 另需 Git for Windows"
          },
          {
            "设置": "Ollama 或兼容服务器",
            "用途": "文档提到 LM Studio 和 vLLM"
          },
          {
            "设置": "支持工具调用的模型",
            "用途": "文档称本地模型必须支持工具调用"
          },
          {
            "设置": "上下文窗口",
            "用途": "本地模型默认 32K（据文档）"
          },
          {
            "设置": "费用显示",
            "用途": "本地模型的使用显示为免费"
          },
          {
            "设置": "网页工具、连接器、Modal",
            "用途": "使用本地模型时仍保持开启，可能向外发送数据"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "分析项目文件夹里的数据集，并核对每张图由哪一步生成。",
          "针对研究问题检索并阅读文献。",
          "审阅论文稿件，把观察和决定记入记录本。",
          "用 LaTeX 撰写文档，或编辑 Word、PDF、PowerPoint、Excel 文件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**`start.sh: Permission denied`。**指南建议运行 `chmod +x start.sh`。",
          "**没有可用模型。**在 Providers 中检查密钥或本地服务器。",
          "**以为用了本地模型就全部留在本机。**网页工具、连接器和 Modal 仍然启用。",
          "**把工作目录当成隔离环境。**[局限说明](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md)称工具以你的用户身份运行；处理不可信内容请用容器或虚拟机，并保留备份。",
          "**把结果当作已验证。**同一页面称记录本和运行记录都不验证科学结论。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**你的工作区留在你的电脑上，但任何托管模型、网页搜索、连接器或 Modal 任务都会收到发给它们的数据。**"
        ],
        items: [
          "README 称项目、对话和结果存放在你机器上的文件夹里，K-Dense 不托管也不存储；托管模型会收到任务所需的材料。",
          "安全说明称，网页搜索、远程连接器和 Modal 会收到发给它们的任务数据，无密钥的网页搜索使用共享的第三方备用服务。",
          "据 README，Kady 以你的用户账户权限运行代码；对于不可信的数据或代码，建议使用单独的账户、虚拟机或容器。",
          "2027 年 1 月 1 日，app.k-dense.ai 的隐私政策和条款返回服务器错误；处理敏感数据前，请等页面可访问后阅读。",
          "处理包含他人个人数据的文档之前，请先确认你有相应权限。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady 与替代方案对比",
        content: [
          "这些工具同样能协助研究并附带来源作答。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Kady",
            "适合场景": "需要带实验笔记、来源记录并可用本地或托管模型的研究助手",
            "价格": "免费；模型费用自付"
          },
          {
            "工具": "[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)",
            "适合场景": "需要撰写带引用研究报告的智能体",
            "价格": "免费"
          },
          {
            "工具": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "适合场景": "需要跨网页和自有文档的多步骤带引用研究",
            "价格": "免费"
          },
          {
            "工具": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "适合场景": "需要自托管、回答带引用的研究笔记本",
            "价格": "免费"
          },
          {
            "工具": "[SurfSense](/zh/power-local-llm/surfsense-review)",
            "适合场景": "需要处理自有文档的桌面智能体",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kady 免费吗？",
            a: "该应用采用 MIT 许可，README 称其免费；模型提供方的费用、OpenRouter 额度或可选的 Modal 计算由你承担。PromptQuorum 没有发现这款开源应用的付费方案。"
          },
          {
            q: "Kady 和 K-Dense BYOK 有什么区别？",
            a: "K-Dense BYOK 是开源应用，Kady 是其中的 AI 研究助手。独立的托管平台 K-Dense Web 不在本文范围内。"
          },
          {
            q: "能在 Windows 上运行吗？",
            a: "可以。据 README，支持 macOS、Linux 和 Windows 10、11，需要 Node.js 22 或更高版本，Windows 上还需 Git for Windows。"
          },
          {
            q: "它是成熟的软件吗？",
            a: "README 把 K-Dense BYOK 标注为测试版，功能和行为可能变化。最新版本是 0.15.0。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Kady 适合想要一个会记录工作过程、可用本地或托管模型、并且能熟练使用终端和 Node.js 的研究人员和开发者。",
          "需要注意：仍是测试版，本地模型必须支持工具调用，网页工具和连接器仍可能向外发送数据，厂商的隐私政策也无法加载。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README、功能、许可证和性能说法。",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — 要求与步骤。",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama 与兼容服务器。",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — 发给提供方的内容以及代码如何运行。",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — 0.15.0 版。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[GPT Researcher 评测](/zh/power-local-llm/gpt-researcher-review) — 开源研究报告智能体。",
          "[Local Deep Research 评测](/zh/power-local-llm/local-deep-research-review) — 自托管的带引用研究。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-pt.webp",
    title: "Kady Análise: assistente científico com diário de lab",
    seoTitle: "Kady Análise: assistente científico com diário de lab",
    intro: "O Kady é o assistente de pesquisa com IA dentro do K-Dense BYOK, um app gratuito e de código aberto (MIT) que roda no seu computador e usa as contas ou chaves de modelos que você escolher, inclusive modelos locais com Ollama. Ele é marcado como beta. Esta análise cobre a instalação, a configuração local, o que o projeto diz sobre dados que saem da sua máquina e o que comparar.",
    metaDescription: "Análise do Kady: assistente de pesquisa de código aberto com caderno de laboratório e registro de execução. Ollama ou modelos hospedados, dados.",
    twitterDescription: "Análise do Kady: um assistente de pesquisa de código aberto (K-Dense BYOK) com caderno de laboratório e registro separado do que rodou.",
    audience: "Pesquisadores e desenvolvedores que querem um assistente de IA de código aberto para análises e textos no próprio computador, sabem usar o terminal e precisam saber o que é enviado aos provedores de modelos.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "análise kady",
      "k-dense byok",
      "kady ollama",
      "assistente de pesquisa ia código aberto",
      "ia local para cientistas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Kady mantém um caderno de laboratório do raciocínio e um registro separado do que de fato foi executado: segundo o [README do projeto](https://github.com/K-Dense-AI/k-dense-byok), um arquivo de resultado pode ser rastreado até a etapa que o gerou.** É o assistente de pesquisa de IA do K-Dense BYOK, um app gratuito com licença MIT que roda no seu computador, com modelos hospedados por chave ou locais via Ollama; modelos hospedados recebem o material que a tarefa exige.",
    quickAnswerTop: {
      pt: {
        question: "O Kady funciona só com modelos locais?",
        answer: "Ele pode usar modelos locais. O ponto forte é a rastreabilidade: caderno de laboratório e registro do que rodou. A documentação oferece suporte a Ollama e a servidores compatíveis com OpenAI, como LM Studio e vLLM, e exige que o modelo aceite chamadas de ferramentas, mas também diz que um modelo local não desliga as ferramentas web, os conectores remotos nem a computação do Modal, que ainda podem enviar dados para fora da sua máquina.",
        bullets: [
          "Licença MIT; o README chama o app de gratuito e o marca como beta.",
          "Instalação pelo terminal: clone o repositório e execute `./start.sh`; é preciso Node.js 22 ou mais recente.",
          "Modelos na nuvem recebem o material da tarefa; o espaço de trabalho fica em pastas no seu computador."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Kady",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Kady",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Kady faz",
        anchor: "what-is-kady"
      },
      {
        label: "Modelo local com Ollama",
        anchor: "local-setup"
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
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
            text: "O Kady é um assistente de pesquisa com IA de código aberto que roda no seu computador e usa os modelos locais ou hospedados que você conectar."
          },
          {
            type: "plain-terms",
            text: "Você descreve uma tarefa, como analisar um conjunto de dados ou revisar um manuscrito, e o Kady trabalha com arquivos da pasta do projeto e registra o que fez."
          }
        ],
        items: [
          "App gratuito com licença MIT; o README o marca como beta.",
          "Mantém um caderno de laboratório com o raciocínio do assistente e um registro separado do que de fato foi executado.",
          "Conecta modelos hospedados por chave ou assinatura, ou modelos locais com Ollama ou um servidor compatível com OpenAI.",
          "Oferece suporte a servidores MCP, computação opcional na nuvem com Modal, escrita em LaTeX e edição de documentos do Office.",
          "A versão 0.15.0 foi lançada em 1 de outubro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Kady na prática. Esta análise se baseia no repositório e na documentação, consultados em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Kady",
        content: [
          "**Execute `git clone https://github.com/K-Dense-AI/k-dense-byok.git`, entre na pasta e inicie `./start.sh` (`start.cmd` no Windows) com Node.js 22 ou mais recente instalado; a interface abre em `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            Item: "Código-fonte",
            Link: "[K-Dense BYOK no GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            Item: "Documentação",
            Link: "[Guia de modelos locais](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Guia de instalação](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            Item: "Versões",
            Link: "[Versões](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "Não há instalador: o README inicia o app a partir do repositório clonado, com um arquivo `.env` opcional para uma chave do OpenRouter ou outras configurações. No Windows também é preciso Git for Windows. A página de versões não traz arquivos para baixar. A K-Dense também mantém uma plataforma hospedada separada, o K-Dense Web, que esta análise não cobre."
      },
      hardware: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**O [guia de instalação](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) lista os requisitos de software; não informa mínimo de RAM nem de GPU.**"
        ],
        items: [
          "macOS, Linux ou Windows 10/11; o WSL também funciona.",
          "Node.js 22 ou superior, recomendado 22.19 ou mais.",
          "Git; no Windows, Git for Windows com Git Bash.",
          "Opcional: uma distribuição TeX com latexmk para LaTeX.",
          "Um modelo local precisa do hardware que o modelo escolhido exigir."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Kady",
        content: [
          "**A ordem segue o [guia de instalação](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "Instale o Node.js 22 ou superior e o Git.",
          "Rode `git clone https://github.com/K-Dense-AI/k-dense-byok.git` e entre na pasta.",
          "Inicie `./start.sh` (macOS/Linux) ou `.\\start.cmd` (Windows) e deixe o terminal aberto.",
          "Abra http://localhost:3000 se o navegador não abrir sozinho.",
          "Em Configurações → Providers, adicione uma chave, faça login ou informe seu servidor de modelo local."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Kady"
        ],
        rows: [
          {
            Atributo: "Versão",
            Kady: "0.15.0"
          },
          {
            Atributo: "Última atualização",
            Kady: "16 de outubro de 2026"
          },
          {
            Atributo: "Licença",
            Kady: "MIT"
          },
          {
            Atributo: "Plataforma",
            Kady: "macOS, Linux, Windows (Node.js 22+)"
          },
          {
            Atributo: "Modelos locais",
            Kady: "Ollama ou servidores compatíveis com OpenAI; modelos hospedados por chave"
          },
          {
            Atributo: "Preço",
            Kady: "App gratuito; as cobranças dos provedores de modelos são suas"
          },
          {
            Atributo: "Mantenedor",
            Kady: "K-Dense (titular do repositório de código aberto)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "O que o Kady faz",
        content: [
          "**O Kady trabalha em uma tarefa de pesquisa descrita em linguagem simples e deixa um registro que você pode conferir.** Segundo o README, ele pode analisar conjuntos de dados, revisar manuscritos, executar código, gerar figuras e escrever documentos, e anota hipóteses, métodos e resultados em um caderno de laboratório.",
          "Um registro de proveniência separado é gerado a partir da atividade de ferramentas que o Kady de fato executou, de modo que um arquivo pode ser rastreado até as etapas que o produziram. Projetos, conversas e resultados ficam em pastas comuns no seu computador.",
          "O README cita ainda habilidades científicas, modelos de fluxo guiado, subagentes especializados, conexões MCP com gerenciadores de referências e bancos de dados, um editor de LaTeX e a edição de arquivos Word, PDF, PowerPoint e Excel.",
          "O README relata uma colocação no ranking público CompBioBench e uma comparação interna feita pela K-Dense com modelos na nuvem. Modelos locais não fizeram parte de nenhum dos dois, e os números são do próprio projeto."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelo local com Ollama",
        content: [
          "**Adicione um modelo local nas configurações de provedores; a documentação descreve o Ollama e servidores compatíveis com OpenAI, como LM Studio e vLLM.** Outras partes do app ainda podem acessar a internet."
        ],
        columns: [
          "Ajuste",
          "Finalidade"
        ],
        rows: [
          {
            Ajuste: "Node.js 22+",
            Finalidade: "Necessário para `./start.sh`; Git for Windows no Windows"
          },
          {
            Ajuste: "Ollama ou servidor compatível",
            Finalidade: "A documentação cita LM Studio e vLLM"
          },
          {
            Ajuste: "Modelo com chamada de ferramentas",
            Finalidade: "Segundo a documentação, um modelo local deve aceitá-la"
          },
          {
            Ajuste: "Janela de contexto",
            Finalidade: "Padrão de 32K em modelos locais, segundo a documentação"
          },
          {
            Ajuste: "Exibição de custos",
            Finalidade: "O uso de modelos locais aparece como gratuito"
          },
          {
            Ajuste: "Ferramentas web, conectores, Modal",
            Finalidade: "Continuam ativos com um modelo local e podem enviar dados para fora"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Analisar um conjunto de dados do projeto e conferir qual etapa gerou cada figura.",
          "Buscar e ler a literatura sobre uma pergunta de pesquisa.",
          "Revisar um manuscrito e registrar observações e decisões no caderno.",
          "Escrever um documento em LaTeX ou editar arquivos Word, PDF, PowerPoint e Excel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**`start.sh: Permission denied`.** O guia manda rodar `chmod +x start.sh`.",
          "**Nenhum modelo disponível.** Confira a chave ou o servidor local em Providers.",
          "**Achar que um modelo local mantém tudo local.** Ferramentas web, conectores e Modal continuam ativos.",
          "**Tratar a área de trabalho como isolamento.** Segundo as [limitações](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md), as ferramentas rodam com seu usuário; use contêiner ou VM para conteúdo suspeito e mantenha backups.",
          "**Considerar os resultados verificados.** A mesma página diz que nem o caderno nem o registro verificam afirmações científicas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O seu espaço de trabalho fica no seu computador, mas qualquer modelo hospedado, busca na web, conector ou job do Modal recebe os dados enviados a ele.**"
        ],
        items: [
          "O README diz que projetos, conversas e resultados ficam em pastas na sua máquina e que a K-Dense não os hospeda nem armazena; modelos hospedados recebem o material de que uma tarefa precisa.",
          "As notas de segurança dizem que a busca na web, os conectores remotos e o Modal recebem os dados da tarefa enviados a eles, e que a busca na web sem chave usa um serviço alternativo compartilhado de terceiros.",
          "Segundo o README, o Kady executa código com as permissões da sua conta de usuário; para dados ou código não confiáveis, aconselha uma conta separada, uma máquina virtual ou um contêiner.",
          "A política de privacidade e os termos em app.k-dense.ai retornaram erro de servidor em 1º de janeiro de 2027; leia-os antes de usar dados sensíveis, quando carregarem.",
          "Confirme seus direitos antes de processar documentos que contenham dados pessoais de terceiros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady e alternativas",
        content: [
          "Estas ferramentas também ajudam na pesquisa e respondem com fontes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Kady",
            "Escolha se": "você quer um assistente de pesquisa com caderno de laboratório, registro de proveniência e modelos locais ou hospedados",
            "Preço": "Grátis; custos de modelos são seus"
          },
          {
            Ferramenta: "[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)",
            "Escolha se": "você quer um agente que escreve relatórios de pesquisa com citações",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Escolha se": "você quer pesquisa citada em várias etapas na web e nos seus documentos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            "Escolha se": "você quer um caderno de pesquisa auto-hospedado com respostas citadas",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[SurfSense](/pt/power-local-llm/surfsense-review)",
            "Escolha se": "você quer um agente de desktop que trabalhe com seus documentos",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Kady é gratuito?",
            a: "O app tem licença MIT e o README o chama de gratuito; cobranças de provedores de modelos, créditos do OpenRouter ou a computação opcional do Modal ficam por sua conta. A PromptQuorum não encontrou plano pago para este app de código aberto."
          },
          {
            q: "Qual a diferença entre Kady e K-Dense BYOK?",
            a: "O K-Dense BYOK é o app de código aberto; o Kady é o assistente de pesquisa com IA que há nele. O K-Dense Web, uma plataforma hospedada separada, não é tratado aqui."
          },
          {
            q: "Funciona no Windows?",
            a: "Sim, segundo o README: macOS, Linux ou Windows 10 e 11, com Node.js 22 ou mais recente e, no Windows, Git for Windows."
          },
          {
            q: "É um software finalizado?",
            a: "O README marca o K-Dense BYOK como beta, então recursos e comportamento podem mudar. A versão mais recente é a 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Kady serve a pesquisadores e desenvolvedores que querem um assistente de código aberto que registra seu trabalho, usa modelos locais ou hospedados e se dão bem com terminal e Node.js.",
          "Vale lembrar: é beta, modelos locais precisam de chamada de ferramentas, ferramentas web e conectores ainda podem enviar dados e a política de privacidade do fornecedor não carregou."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, recursos, licença e alegações de desempenho.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — requisitos e passos.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama e servidores compatíveis.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — o que é enviado aos provedores e como o código é executado.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — versão 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do GPT Researcher](/pt/power-local-llm/gpt-researcher-review) — agente de código aberto para relatórios de pesquisa.",
          "[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review) — pesquisa citada auto-hospedada.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-ar.webp",
    title: "مراجعة Kady: مساعد بحثي مزود بدفتر مختبر",
    seoTitle: "مراجعة Kady: مساعد بحثي مزود بدفتر مختبر",
    intro: "Kady هو المساعد البحثي بالذكاء الاصطناعي داخل K-Dense BYOK، وهو تطبيق مجاني مفتوح المصدر (MIT) يعمل على حاسوبك ويستخدم حسابات النماذج أو المفاتيح التي تختارها، بما في ذلك النماذج المحلية عبر Ollama. وهو موسوم بأنه نسخة تجريبية. تتناول هذه المراجعة التثبيت، وإعداد النموذج المحلي، وما يقوله المشروع عن البيانات التي تغادر جهازك، وما تنبغي مقارنته.",
    metaDescription: "مراجعة Kady: مساعد بحثي مفتوح المصدر بدفتر مختبر وسجل لما نُفّذ فعلًا. نماذج محلية عبر Ollama أو مستضافة، مع خطوات الإعداد وتدفق البيانات.",
    twitterDescription: "مراجعة Kady: مساعد بحثي مفتوح المصدر (K-Dense BYOK) بدفتر مختبر وسجل منفصل لما نُفّذ فعلًا.",
    audience: "الباحثون والمطوّرون الذين يريدون مساعد ذكاء اصطناعي مفتوح المصدر للتحليل والكتابة على حاسوبهم، ويجيدون استخدام الطرفية، ويحتاجون إلى معرفة ما يُرسل إلى مزوّدي النماذج.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "مراجعة kady",
      "k-dense byok",
      "kady ollama",
      "مساعد بحثي مفتوح المصدر بالذكاء الاصطناعي",
      "ذكاء اصطناعي محلي للعلماء"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يحتفظ Kady بدفتر مختبر لاستدلاله وبسجل منفصل لما نُفّذ فعلًا، فيمكن بحسب [README المشروع](https://github.com/K-Dense-AI/k-dense-byok) تتبع ملف النتيجة إلى الخطوة التي أنتجته.** وهو مساعد البحث في K-Dense BYOK، تطبيق مجاني برخصة MIT يعمل على حاسوبك بنماذج مستضافة عبر مفتاح أو محلية عبر Ollama، وتتلقى النماذج المستضافة المواد التي تحتاجها المهمة.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Kady بالنماذج المحلية فقط؟",
        answer: "يمكنه استخدام نماذج محلية. وقوته في إمكان التتبع: دفتر مختبر وسجل لما نُفّذ. تدعم الوثائق Ollama والخوادم المتوافقة مع OpenAI مثل LM Studio وvLLM، وتشترط نموذجًا يدعم استدعاء الأدوات، لكنها تقول أيضًا إن اختيار نموذج محلي لا يوقف أدوات الويب ولا الموصّلات البعيدة ولا حوسبة Modal، وقد تظل ترسل بيانات خارج جهازك.",
        bullets: [
          "ترخيص MIT؛ ويصف README التطبيق بأنه مجاني ويصنّفه تجريبيًا.",
          "تثبيت عبر الطرفية: استنسخ المستودع وشغّل `./start.sh`؛ ويلزم Node.js 22 أو أحدث.",
          "النماذج السحابية تتلقى مواد المهمة؛ أما مساحة العمل نفسها فتبقى في مجلدات على حاسوبك."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Kady",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة إعداد Kady",
        anchor: "setup"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله Kady",
        anchor: "what-is-kady"
      },
      {
        label: "إعداد النموذج المحلي مع Ollama",
        anchor: "local-setup"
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
        label: "الخصوصية والقيود",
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
            text: "Kady مساعد بحثي مفتوح المصدر بالذكاء الاصطناعي يعمل على حاسوبك ويستخدم النماذج المحلية أو المستضافة التي تربطها."
          },
          {
            type: "plain-terms",
            text: "تصف مهمة مثل تحليل مجموعة بيانات أو مراجعة مخطوطة، فيعمل Kady على ملفات في مجلد المشروع ويسجّل ما فعله."
          }
        ],
        items: [
          "تطبيق مجاني بترخيص MIT؛ ويصنّفه README نسخة تجريبية.",
          "يحتفظ بدفتر مختبر لاستدلال المساعد وبسجل منفصل لما نُفّذ فعلًا.",
          "يربط نماذج مستضافة بمفتاح أو اشتراك، أو نماذج محلية عبر Ollama أو خادم متوافق مع OpenAI.",
          "يدعم خوادم MCP وحوسبة Modal السحابية الاختيارية والكتابة بـ LaTeX وتحرير مستندات Office.",
          "صدر الإصدار 0.15.0 في 1 أكتوبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum أداة Kady عمليًا. تستند هذه المراجعة إلى المستودع والوثائق، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Kady",
        content: [
          "**بعد تثبيت Node.js 22 أو أحدث، شغّل `git clone https://github.com/K-Dense-AI/k-dense-byok.git` ثم ادخل المجلد وابدأ `./start.sh` (أو `start.cmd` على Windows)؛ تُفتح الواجهة على `http://localhost:3000`.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[K-Dense BYOK على GitHub](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[دليل النماذج المحلية](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "لا يوجد مثبّت: يشغّل README التطبيق من المستودع المستنسخ، مع ملف `.env` اختياري لمفتاح OpenRouter أو إعدادات أخرى. وعلى Windows يلزم أيضًا Git for Windows. ولا تقدّم صفحة الإصدارات ملفات للتنزيل. وتشغّل K-Dense كذلك منصة مستضافة منفصلة هي K-Dense Web، لا تغطيها هذه المراجعة."
      },
      hardware: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**يسرد [دليل التثبيت](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) متطلبات البرمجيات دون حد أدنى للذاكرة أو البطاقة الرسومية.**"
        ],
        items: [
          "macOS أو Linux أو Windows 10/11، ويعمل WSL أيضًا.",
          "Node.js 22 أو أحدث، ويوصى بـ22.19 فما فوق.",
          "Git، وعلى Windows حزمة Git for Windows مع Git Bash.",
          "اختياري: توزيعة TeX مع latexmk لترجمة LaTeX.",
          "يحتاج النموذج المحلي إلى عتاد يناسب النموذج المختار."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Kady",
        content: [
          "**الترتيب يتبع [دليل التثبيت](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md).**"
        ],
        numberedItems: [
          "ثبّت Node.js 22 أو أحدث وGit.",
          "نفّذ `git clone https://github.com/K-Dense-AI/k-dense-byok.git` وانتقل إلى المجلد.",
          "شغّل `./start.sh` على macOS أو Linux أو `.\\start.cmd` على Windows وأبقِ الطرفية مفتوحة.",
          "افتح http://localhost:3000 إن لم يفتح المتصفح تلقائيًا.",
          "من الإعدادات ← Providers أضف مفتاحًا أو سجّل الدخول أو أدخل خادم نموذجك المحلي."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "السمة",
          "Kady"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Kady: "0.15.0"
          },
          {
            "السمة": "آخر تحديث",
            Kady: "16 أكتوبر 2026"
          },
          {
            "السمة": "الرخصة",
            Kady: "MIT"
          },
          {
            "السمة": "المنصة",
            Kady: "macOS وLinux وWindows (Node.js 22+)"
          },
          {
            "السمة": "النماذج المحلية",
            Kady: "Ollama أو خوادم متوافقة مع OpenAI؛ نماذج مستضافة بمفتاح"
          },
          {
            "السمة": "السعر",
            Kady: "التطبيق مجاني؛ ورسوم مزوّدي النماذج على عاتقك"
          },
          {
            "السمة": "الجهة المطوّرة",
            Kady: "K-Dense (مالكة المستودع المفتوح المصدر)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "ما الذي يفعله Kady",
        content: [
          "**يعمل Kady على مهمة بحثية تصفها بلغة عادية ويترك سجلًّا يمكنك التحقق منه.** بحسب README يمكنه تحليل مجموعات البيانات ومراجعة المخطوطات وتشغيل الشيفرة وإنتاج الأشكال وكتابة المستندات، ويدوّن الفرضيات والطرق والنتائج في دفتر مختبر.",
          "يُكتب سجل مصدر منفصل من نشاط الأدوات الذي نفّذه Kady فعلًا، فيمكن تتبّع الملف إلى الخطوات التي أنتجته. وتُحفظ المشاريع والمحادثات والنتائج في مجلدات عادية على حاسوبك.",
          "ويذكر README أيضًا مهارات علمية وقوالب سير عمل موجّهة ووكلاء فرعيين متخصصين واتصالات MCP بمديري المراجع وقواعد البيانات ومحرر LaTeX وتحرير ملفات Word وPDF وPowerPoint وExcel.",
          "ويورد README ترتيبًا في لوحة CompBioBench العامة ومقارنة داخلية أجرتها K-Dense بنماذج سحابية. ولم تكن النماذج المحلية جزءًا منهما، والأرقام من المشروع نفسه."
        ]
      },
      details: {
        id: "local-setup",
        title: "إعداد النموذج المحلي مع Ollama",
        content: [
          "**أضف نموذجًا محليًا من إعدادات المزوّدين؛ وتصف الوثائق Ollama والخوادم المتوافقة مع OpenAI مثل LM Studio وvLLM.** وقد تظل أجزاء أخرى من التطبيق تتصل بالإنترنت."
        ],
        columns: [
          "الإعداد",
          "الغرض"
        ],
        rows: [
          {
            "الإعداد": "Node.js 22+",
            "الغرض": "لازم لتشغيل `./start.sh`؛ وGit for Windows على Windows"
          },
          {
            "الإعداد": "Ollama أو خادم متوافق",
            "الغرض": "تذكر الوثائق LM Studio وvLLM"
          },
          {
            "الإعداد": "نموذج يدعم استدعاء الأدوات",
            "الغرض": "تقول الوثائق إن النموذج المحلي يجب أن يدعمه"
          },
          {
            "الإعداد": "نافذة السياق",
            "الغرض": "الافتراضي 32K للنماذج المحلية بحسب الوثائق"
          },
          {
            "الإعداد": "عرض التكلفة",
            "الغرض": "يظهر استخدام النماذج المحلية مجانيًا"
          },
          {
            "الإعداد": "أدوات الويب والموصّلات وModal",
            "الغرض": "تبقى مفعّلة مع النموذج المحلي وقد ترسل بيانات إلى الخارج"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "حلّل مجموعة بيانات في مجلد المشروع وتحقق من الخطوة التي أنتجت كل شكل.",
          "ابحث عن الأدبيات حول سؤال بحثي واقرأها.",
          "راجع مخطوطة ودوّن الملاحظات والقرارات في الدفتر.",
          "اكتب مستندًا بـLaTeX أو حرّر ملفات Word وPDF وPowerPoint وExcel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**`start.sh: Permission denied`.** يوجّه الدليل إلى `chmod +x start.sh`.",
          "**لا يتوفر نموذج.** تحقق من المفتاح أو الخادم المحلي في Providers.",
          "**الظن أن النموذج المحلي يبقي كل شيء محليًا.** تبقى أدوات الويب والموصّلات وModal نشطة.",
          "**اعتبار مساحة العمل عزلًا.** تقول [صفحة القيود](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md) إن الأدوات تعمل بصلاحيات مستخدمك، فاستخدم حاوية أو جهازًا افتراضيًا للمحتوى غير الموثوق واحتفظ بنسخ احتياطية.",
          "**اعتبار النتائج مُتحقَّقًا منها.** تقول الصفحة نفسها إن الدفتر والسجل لا يتحققان من الادعاءات العلمية."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**تبقى مساحة عملك على حاسوبك، لكن أي نموذج مستضاف أو بحث ويب أو موصّل أو مهمة Modal يتلقى البيانات المرسلة إليه.**"
        ],
        items: [
          "يقول README إن المشاريع والمحادثات والنتائج توجد في مجلدات على جهازك وإن K-Dense لا تستضيفها ولا تخزّنها؛ وتتلقى النماذج المستضافة المواد التي تحتاجها المهمة.",
          "تقول ملاحظات الأمان إن بحث الويب والموصّلات البعيدة وModal تتلقى بيانات المهمة المرسلة إليها، وإن بحث الويب دون مفتاح يستخدم خدمة بديلة مشتركة تابعة لطرف ثالث.",
          "بحسب README ينفّذ Kady الشيفرة بصلاحيات حساب المستخدم لديك؛ وللبيانات أو الشيفرة غير الموثوقة ينصح بحساب منفصل أو آلة افتراضية أو حاوية.",
          "أعادت سياسة الخصوصية والشروط على app.k-dense.ai خطأ في الخادم في 1 يناير 2027، فاقرأها عندما تُحمَّل قبل استخدام بيانات حساسة.",
          "تحقق من صلاحياتك قبل معالجة مستندات تتضمن بيانات شخصية لأطراف أخرى."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady مقابل البدائل",
        content: [
          "هذه الأدوات تساعد أيضًا في البحث وتجيب مع المصادر."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Kady",
            "اخترها عندما": "تريد مساعدًا بحثيًا بدفتر مختبر وسجل مصدر ونماذج محلية أو مستضافة",
            "السعر": "مجاني؛ تكاليف النماذج عليك"
          },
          {
            "الأداة": "[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)",
            "اخترها عندما": "تريد وكيلًا يكتب تقارير بحثية موثّقة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "اخترها عندما": "تريد بحثًا موثّقًا متعدد الخطوات عبر الويب ومستنداتك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "اخترها عندما": "تريد دفتر بحث ذاتي الاستضافة بإجابات موثّقة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[SurfSense](/ar/power-local-llm/surfsense-review)",
            "اخترها عندما": "تريد وكيل سطح مكتب يعمل على مستنداتك",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Kady مجاني؟",
            a: "التطبيق بترخيص MIT ويصفه README بأنه مجاني؛ ورسوم مزوّدي النماذج أو رصيد OpenRouter أو حوسبة Modal الاختيارية على عاتقك. لم تجد PromptQuorum خطة مدفوعة لهذا التطبيق المفتوح المصدر."
          },
          {
            q: "ما الفرق بين Kady وK-Dense BYOK؟",
            a: "K-Dense BYOK هو التطبيق المفتوح المصدر، وKady هو المساعد البحثي بالذكاء الاصطناعي داخله. أما K-Dense Web، وهي منصة مستضافة منفصلة، فلا تُغطّى هنا."
          },
          {
            q: "هل يعمل على Windows؟",
            a: "نعم، بحسب README: macOS أو Linux أو Windows 10 و11، مع Node.js 22 أو أحدث، وGit for Windows على Windows."
          },
          {
            q: "هل هو برنامج مكتمل؟",
            a: "يصنّف README البرنامج K-Dense BYOK نسخة تجريبية، فقد تتغير الميزات والسلوك. وأحدث إصدار هو 0.15.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Kady الباحثين والمطوّرين الذين يريدون مساعدًا مفتوح المصدر يسجّل عمله ويستخدم نماذج محلية أو مستضافة ويجيدون الطرفية وNode.js.",
          "ما ينبغي تذكّره: النسخة تجريبية، ويجب أن تدعم النماذج المحلية استدعاء الأدوات، وقد ترسل أدوات الويب والموصّلات البيانات إلى الخارج، ولم تُحمَّل سياسة خصوصية المزوّد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README والميزات والترخيص وادعاءات الأداء.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — المتطلبات والخطوات.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama والخوادم المتوافقة.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — ما يُرسل إلى المزوّدين وكيف تُنفَّذ الشيفرة.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — الإصدار 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة GPT Researcher](/ar/power-local-llm/gpt-researcher-review) — وكيل مفتوح المصدر لتقارير البحث.",
          "[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review) — بحث موثّق ذاتي الاستضافة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/kady-review-hero-ko.webp",
    title: "Kady 리뷰: 연구 노트를 갖춘 AI 연구 도우미",
    seoTitle: "Kady 리뷰: 연구 노트를 갖춘 AI 연구 도우미",
    intro: "Kady는 K-Dense BYOK에 들어 있는 AI 연구 어시스턴트입니다. K-Dense BYOK는 내 컴퓨터에서 실행되는 무료 오픈소스(MIT) 앱으로, 직접 고른 모델 계정이나 키를 쓰고 Ollama를 통한 로컬 모델도 지원합니다. 베타로 표시되어 있습니다. 이 리뷰는 설치, 로컬 모델 설정, 내 기기 밖으로 나가는 데이터에 대해 프로젝트가 밝힌 내용, 비교할 도구를 다룹니다.",
    metaDescription: "Kady 리뷰: 연구 노트와 실행 기록을 남기는 오픈소스 연구 어시스턴트. Ollama 로컬 모델이나 호스팅 모델, 설치 단계와 데이터 흐름을 정리했습니다.",
    twitterDescription: "Kady 리뷰: 연구 노트와 실제 실행 내용의 별도 기록을 남기는 오픈소스 연구 어시스턴트(K-Dense BYOK).",
    audience: "내 컴퓨터에서 분석과 글쓰기에 오픈소스 AI 어시스턴트를 쓰고 싶고, 터미널을 다룰 수 있으며, 모델 제공자에게 무엇이 전송되는지 알아야 하는 연구자와 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kady review",
    targetKeywords: [
      "kady 리뷰",
      "k-dense byok",
      "kady ollama",
      "오픈소스 ai 연구 어시스턴트",
      "과학자용 로컬 ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kady는 추론 과정을 연구 노트에 남기고 실제 실행된 내용을 별도로 기록합니다. [프로젝트 README](https://github.com/K-Dense-AI/k-dense-byok)에 따르면 결과 파일이 어느 단계에서 나왔는지 추적할 수 있습니다.** K-Dense BYOK에 들어 있는 AI 연구 어시스턴트로, 내 컴퓨터에서 실행되는 MIT 라이선스의 무료 앱입니다. 키로 연결한 호스팅 모델이나 Ollama의 로컬 모델을 쓰며, 호스팅 모델에는 작업에 필요한 자료가 전달됩니다.",
    quickAnswerTop: {
      ko: {
        question: "Kady를 로컬 모델만으로 쓸 수 있나요?",
        answer: "로컬 모델을 쓸 수 있습니다. 강점은 추적 가능성으로, 연구 노트와 실행 기록을 갖췄습니다. 문서는 Ollama와 LM Studio, vLLM 같은 OpenAI 호환 서버를 지원하며 도구 호출을 지원하는 모델을 요구합니다. 다만 로컬 모델을 골라도 웹 도구, 원격 커넥터, Modal 연산은 꺼지지 않아 데이터가 내 기기 밖으로 나갈 수 있다고도 밝힙니다.",
        bullets: [
          "MIT 라이선스. README는 앱을 무료라고 하며 베타로 표시합니다.",
          "터미널 설치: 저장소를 복제하고 `./start.sh`를 실행합니다. Node.js 22 이상이 필요합니다.",
          "클라우드 모델은 작업 자료를 받고, 작업 공간 자체는 내 컴퓨터의 폴더에 남습니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Kady 받기",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Kady 설치 방법",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Kady가 하는 일",
        anchor: "what-is-kady"
      },
      {
        label: "Ollama로 로컬 모델 설정",
        anchor: "local-setup"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 제약",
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
        label: "총평",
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
            text: "Kady는 내 컴퓨터에서 실행되며 연결한 로컬 또는 호스팅 모델을 쓰는 오픈소스 AI 연구 어시스턴트입니다."
          },
          {
            type: "plain-terms",
            text: "데이터셋 분석이나 원고 검토 같은 작업을 말로 설명하면 Kady가 프로젝트 폴더의 파일로 작업하고 한 일을 기록합니다."
          }
        ],
        items: [
          "무료 MIT 라이선스 앱이며 README는 베타로 표시합니다.",
          "어시스턴트의 추론을 담은 실험 노트와, 실제로 실행된 내용을 담은 별도 기록을 유지합니다.",
          "호스팅 모델은 키나 구독으로, 로컬 모델은 Ollama나 OpenAI 호환 서버로 연결합니다.",
          "MCP 서버, 선택형 Modal 클라우드 연산, LaTeX 작성, Office 문서 편집을 지원합니다.",
          "버전 0.15.0은 2026년 10월 1일에 릴리스되었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Kady를 직접 테스트하지 않았습니다. 이 리뷰는 저장소와 문서(2027년 1월 1일 확인)를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kady 받기",
        content: [
          "**Node.js 22 이상을 설치한 뒤 `git clone https://github.com/K-Dense-AI/k-dense-byok.git`를 실행하고 폴더로 이동해 `./start.sh`(Windows는 `start.cmd`)를 시작하세요. 화면은 `http://localhost:3000`에서 열립니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[k-dense.ai](https://www.k-dense.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok)"
          },
          {
            "항목": "문서",
            "링크": "[로컬 모델 가이드](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치 가이드](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/K-Dense-AI/k-dense-byok/releases)"
          }
        ],
        note: "설치 프로그램은 없고, README는 복제한 저장소에서 앱을 시작합니다. OpenRouter 키 등 설정은 선택적인 `.env` 파일로 합니다. Windows에서는 Git for Windows도 필요합니다. 릴리스 페이지에는 내려받을 파일이 없습니다. K-Dense는 별도의 호스팅 플랫폼 K-Dense Web도 운영하지만 이 리뷰에서는 다루지 않습니다."
      },
      hardware: {
        id: "requirements",
        title: "요구 사항",
        content: [
          "**[설치 가이드](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)는 소프트웨어 요구 사항을 안내하며, RAM이나 GPU 최소 사양은 적지 않았습니다.**"
        ],
        items: [
          "macOS, Linux 또는 Windows 10/11. WSL도 가능합니다.",
          "Node.js 22 이상, 22.19 이상 권장.",
          "Git. Windows에서는 Git Bash가 포함된 Git for Windows.",
          "선택: LaTeX용 latexmk가 있는 TeX 배포판.",
          "로컬 모델은 선택한 모델에 맞는 하드웨어가 필요합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Kady 설치 방법",
        content: [
          "**순서는 [설치 가이드](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md)를 따릅니다.**"
        ],
        numberedItems: [
          "Node.js 22 이상과 Git을 설치합니다.",
          "`git clone https://github.com/K-Dense-AI/k-dense-byok.git`을 실행하고 폴더로 이동합니다.",
          "`./start.sh`(macOS/Linux) 또는 `.\\start.cmd`(Windows)를 실행하고 터미널을 열어 둡니다.",
          "브라우저가 자동으로 열리지 않으면 http://localhost:3000을 엽니다.",
          "설정 → Providers에서 키를 추가하거나 로그인하거나 로컬 모델 서버를 지정합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Kady"
        ],
        rows: [
          {
            "항목": "버전",
            Kady: "0.15.0"
          },
          {
            "항목": "마지막 업데이트",
            Kady: "2026년 10월 16일"
          },
          {
            "항목": "라이선스",
            Kady: "MIT"
          },
          {
            "항목": "플랫폼",
            Kady: "macOS, Linux, Windows(Node.js 22+)"
          },
          {
            "항목": "로컬 모델",
            Kady: "Ollama 또는 OpenAI 호환 서버, 호스팅 모델은 키로 연결"
          },
          {
            "항목": "가격",
            Kady: "앱은 무료, 모델 제공자 요금은 사용자 부담"
          },
          {
            "항목": "개발 주체",
            Kady: "K-Dense(오픈소스 저장소 소유자)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kady",
        title: "Kady가 하는 일",
        content: [
          "**Kady는 일상 언어로 설명한 연구 작업을 수행하고 확인할 수 있는 기록을 남깁니다.** README에 따르면 데이터셋 분석, 원고 검토, 코드 실행, 그림 제작, 문서 작성을 할 수 있고 가설, 방법, 결과를 실험 노트에 기록합니다.",
          "Kady가 실제로 실행한 도구 활동으로부터 별도의 출처 기록이 만들어져, 파일을 그것을 만든 단계까지 추적할 수 있습니다. 프로젝트, 대화, 결과는 내 컴퓨터의 일반 폴더로 저장됩니다.",
          "README에는 과학 분야 스킬, 단계별 워크플로 템플릿, 전문 하위 에이전트, 참고문헌 관리 도구와 데이터베이스에 대한 MCP 연결, LaTeX 편집기, Word·PDF·PowerPoint·Excel 파일 편집도 나옵니다.",
          "README는 공개 리더보드 CompBioBench에서의 순위와, K-Dense가 클라우드 모델로 수행한 내부 비교를 보고합니다. 두 결과 모두 로컬 모델은 대상이 아니었고, 수치는 프로젝트 측의 것입니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollama로 로컬 모델 설정",
        content: [
          "**제공자 설정에서 로컬 모델을 추가합니다. 문서는 Ollama와 LM Studio, vLLM 같은 OpenAI 호환 서버를 설명합니다.** 앱의 다른 부분은 여전히 인터넷에 연결할 수 있습니다."
        ],
        columns: [
          "설정",
          "용도"
        ],
        rows: [
          {
            "설정": "Node.js 22+",
            "용도": "`./start.sh`에 필요. Windows는 Git for Windows도"
          },
          {
            "설정": "Ollama 또는 호환 서버",
            "용도": "문서는 LM Studio와 vLLM을 언급"
          },
          {
            "설정": "도구 호출 지원 모델",
            "용도": "문서에 따르면 로컬 모델이 지원해야 함"
          },
          {
            "설정": "컨텍스트 창",
            "용도": "로컬 모델 기본값 32K(문서 기준)"
          },
          {
            "설정": "비용 표시",
            "용도": "로컬 모델 사용은 무료로 표시"
          },
          {
            "설정": "웹 도구, 커넥터, Modal",
            "용도": "로컬 모델에서도 켜져 있으며 데이터가 밖으로 나갈 수 있음"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "프로젝트 폴더의 데이터를 분석하고 각 그림이 어느 단계에서 나왔는지 확인하기.",
          "연구 질문에 관한 문헌을 찾아 읽기.",
          "원고를 검토하고 관찰과 결정을 노트에 기록하기.",
          "LaTeX로 문서를 쓰거나 Word, PDF, PowerPoint, Excel 파일 편집하기."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**`start.sh: Permission denied`.** 가이드는 `chmod +x start.sh`를 안내합니다.",
          "**사용할 모델이 없음.** Providers에서 키나 로컬 서버를 확인하십시오.",
          "**로컬 모델이면 전부 로컬이라고 생각하기.** 웹 도구, 커넥터, Modal은 계속 켜져 있습니다.",
          "**작업 공간을 격리 환경으로 여기기.** [제한 사항](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/limitations.md)에 따르면 도구는 내 사용자 권한으로 실행됩니다. 신뢰할 수 없는 자료는 컨테이너나 VM에서 다루고 백업해 두십시오.",
          "**결과를 검증된 것으로 여기기.** 같은 페이지는 노트와 실행 기록 모두 과학적 주장을 검증하지 않는다고 밝힙니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 제약",
        content: [
          "**작업 공간은 내 컴퓨터에 남지만, 호스팅 모델, 웹 검색, 커넥터, Modal 작업은 보낸 데이터를 받습니다.**"
        ],
        items: [
          "README에 따르면 프로젝트, 대화, 결과는 내 기기의 폴더에 있고 K-Dense는 이를 호스팅하거나 저장하지 않습니다. 호스팅 모델은 작업에 필요한 자료를 받습니다.",
          "보안 안내에 따르면 웹 검색, 원격 커넥터, Modal은 각자에게 전송된 작업 데이터를 받으며, 키 없는 웹 검색은 공유되는 제3자 대체 서비스를 씁니다.",
          "README에 따르면 Kady는 내 사용자 계정의 권한으로 코드를 실행합니다. 신뢰할 수 없는 데이터나 코드에는 별도 계정, 가상 머신, 컨테이너를 권합니다.",
          "app.k-dense.ai의 개인정보 처리방침과 약관은 2027년 1월 1일 서버 오류를 반환했습니다. 민감한 데이터를 쓰기 전에 열리면 읽어 보십시오.",
          "타인의 개인정보가 담긴 문서를 처리하기 전에 처리 권한이 있는지 확인하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Kady와 대안 비교",
        content: [
          "이 도구들도 조사를 돕고 출처와 함께 답합니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Kady",
            "이럴 때 선택": "실험 노트, 출처 기록, 로컬 또는 호스팅 모델을 갖춘 연구 어시스턴트가 필요할 때",
            "가격": "무료, 모델 비용은 사용자 부담"
          },
          {
            "도구": "[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)",
            "이럴 때 선택": "출처가 있는 연구 보고서를 쓰는 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "이럴 때 선택": "웹과 내 문서를 아우르는 출처 있는 다단계 조사가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "이럴 때 선택": "출처 있는 답변을 주는 자체 호스팅 연구 노트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[SurfSense](/ko/power-local-llm/surfsense-review)",
            "이럴 때 선택": "내 문서로 작업하는 데스크톱 에이전트가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kady는 무료인가요?",
            a: "앱은 MIT 라이선스이며 README는 무료라고 합니다. 모델 제공자 요금, OpenRouter 크레딧, 선택형 Modal 연산 비용은 사용자 부담입니다. PromptQuorum은 이 오픈소스 앱의 유료 요금제를 찾지 못했습니다."
          },
          {
            q: "Kady와 K-Dense BYOK는 무엇이 다른가요?",
            a: "K-Dense BYOK가 오픈소스 앱이고 Kady는 그 안의 AI 연구 어시스턴트입니다. 별도의 호스팅 플랫폼인 K-Dense Web은 여기서 다루지 않습니다."
          },
          {
            q: "Windows에서 동작하나요?",
            a: "네. README에 따르면 macOS, Linux, Windows 10과 11에서 동작하며 Node.js 22 이상이 필요하고 Windows에서는 Git for Windows도 필요합니다."
          },
          {
            q: "완성된 소프트웨어인가요?",
            a: "README는 K-Dense BYOK를 베타로 표시하므로 기능과 동작이 바뀔 수 있습니다. 최신 릴리스는 버전 0.15.0입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Kady는 작업을 기록하는 오픈소스 어시스턴트를 원하고, 로컬 또는 호스팅 모델을 쓸 수 있으며, 터미널과 Node.js에 익숙한 연구자와 개발자에게 맞습니다.",
          "유의할 점은 베타 상태, 로컬 모델의 도구 호출 지원 필요, 웹 도구와 커넥터를 통한 데이터 전송 가능성, 제공사의 개인정보 처리방침이 열리지 않은 점입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/K-Dense-AI/k-dense-byok) — README, 기능, 라이선스, 성능 주장.",
          "[Installation](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/installation.md) — 요건과 단계.",
          "[Local models](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/local-models-ollama.md) — Ollama와 호환 서버.",
          "[Security](https://github.com/K-Dense-AI/k-dense-byok/blob/main/docs/security.md) — 제공자에게 전송되는 내용과 코드 실행 방식.",
          "[Releases](https://github.com/K-Dense-AI/k-dense-byok/releases) — 버전 0.15.0."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[GPT Researcher 리뷰](/ko/power-local-llm/gpt-researcher-review) — 오픈소스 연구 보고서 에이전트.",
          "[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review) — 자체 호스팅 출처 있는 조사.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
