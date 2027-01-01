// OpenResearch Review: open-source research agent harness with local model option through OpenCode (alphaXiv)
// Slug: openresearch-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/alphaXiv/OpenResearch (README, LICENSE, releases incl. v0.3.0 notes, commits,
// issues, GitHub API) and the openresearch.sh privacy policy (company name and address only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://openresearch.sh",
    "nugget": {
      "angle": "coding agents become research agents",
      "fact": "The README says OpenResearch lets coding agents search alphaXiv, bioRxiv and PubMed, run experiments and record each one in a local SQL database.",
      "sourceUrl": "https://github.com/alphaXiv/OpenResearch",
      "readDate": "2027-01-01"
    },
    "title": "OpenResearch Review: Coding Agents as Research Agents",
    "seoTitle": "OpenResearch Review: Coding Agents as Research Agents",
    "intro": "OpenResearch is an MIT-licensed desktop app and command line from alphaXiv that runs coding agents as research agents: they read literature, form hypotheses and run experiments. Version 0.3.0 was released on 22 December 2026 and the code was last updated on 1 January 2027.",
    "metaDescription": "OpenResearch is a free MIT research agent workspace from alphaXiv. Local models run through OpenCode, and official builds send opt-out analytics.",
    "twitterDescription": "OpenResearch is a free MIT research agent workspace from alphaXiv. Local models run through OpenCode, and official builds send opt-out analytics.",
    "audience": "Researchers and machine-learning practitioners who want an agent to plan and run experiments.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenResearch review",
    "targetKeywords": [
      "OpenResearch review",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "AI research agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenResearch turns the coding agent you already use into a research agent that searches papers, runs experiments and remembers every result on your machine, according to its README.** **With OpenCode it can also use a local model through LM Studio, Ollama, oMLX, Rapid-MLX or a custom endpoint.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can OpenResearch use local models?",
        "answer": "Yes, through OpenCode, with LM Studio, oMLX, Rapid-MLX, Ollama or a custom endpoint. With Claude Code or Codex, model calls go to those vendors.",
        "bullets": [
          "Experiments can run locally, over SSH or on cluster and cloud services.",
          "The project says it does not collect your code or agent traces.",
          "Official builds send analytics you can turn off."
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
        "label": "Before You Install OpenResearch",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenResearch?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features in the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "OpenResearch is a harness that turns coding agents into research agents and records its experiments."
          },
          {
            "type": "plain-terms",
            "text": "You give a research question to an agent; it searches papers, runs experiments and keeps the logs on your computer."
          }
        ],
        "items": [
          "Agents: Claude Code, Codex, OpenCode, Grok Build and Google Antigravity (the README names these).",
          "Literature: alphaXiv, bioRxiv and PubMed.",
          "Records: experiments in a local SQL database with logs and code.",
          "Licence: MIT; managed compute is optional and paid."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested OpenResearch. This review rests on the repository, release notes and privacy policy, read on 25 December 2026 and 1 January 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenResearch",
        "content": "**Choose your agent and check the analytics setting first.**",
        "items": [
          "Local models: the project documents them for OpenCode, so use that agent if inference must stay on your hardware.",
          "Known limit: after moving to 0.3.0 you cannot go back to a 0.2.x version, per the [release notes](https://github.com/alphaXiv/OpenResearch/releases).",
          "Be careful: official builds send opt-out product analytics and agent feedback; turn both off in Settings or with `orx telemetry off`.",
          "Reported problem: an [open issue](https://github.com/alphaXiv/OpenResearch/issues/686) says deleted chats leave native sessions in the agent database.",
          "Alternatives: see the comparison below."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "What Is OpenResearch?",
        "content": [
          "**OpenResearch is a workspace around existing coding agents rather than a model of its own.** The agents search literature, propose hypotheses, run experiments and produce research artifacts.",
          "It is an alphaXiv project. The privacy policy names alphaXiv Inc., doing business as OpenResearch, in San Francisco."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the desktop app for your system; a command line version also exists.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon and Intel, macOS 11 or later"
          },
          {
            "Option": "Windows",
            "How to get it": "Setup `.exe` from the same page, listed as beta, needs Git for Windows"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage for x86_64 or arm64, glibc 2.35 or later"
          },
          {
            "Option": "Command line",
            "How to get it": "Command `orx`; `orx up` opens a dashboard at 127.0.0.1:4791"
          },
          {
            "Option": "Website",
            "How to get it": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "Option": "Price",
            "How to get it": "App free; managed compute is a paid, optional service"
          },
          {
            "Option": "Version",
            "How to get it": "0.3.0 (22 December 2026)"
          }
        ],
        "note": "You need a coding agent. A free account on the site is for email updates and managed compute."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenResearch",
        "content": [
          "**The order follows the README.**"
        ],
        "numberedItems": [
          "Download the desktop app for macOS, Windows (beta) or Linux.",
          "On macOS or Linux you can instead install the command line with `curl -LsSf https://openresearch.sh/install.sh | sh`, then run `orx up`.",
          "`orx up` opens the local dashboard at `http://127.0.0.1:4791`.",
          "Pick your coding agent; for a local model, use OpenCode and connect LM Studio, Ollama or another endpoint.",
          "To stop analytics and agent feedback, use Settings or `orx telemetry off`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Mac:** macOS 11 or later.",
          "**Windows:** beta, needs Git for Windows.",
          "**Linux:** x86_64 or ARM64 with glibc 2.35 or later.",
          "**Models:** memory and GPU needs depend on the local model and the experiments you run."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Route",
          "How it connects"
        ],
        "rows": [
          {
            "Route": "LM Studio, Ollama",
            "How it connects": "Through OpenCode"
          },
          {
            "Route": "oMLX, Rapid-MLX",
            "How it connects": "Through OpenCode"
          },
          {
            "Route": "Custom endpoint",
            "How it connects": "Through OpenCode"
          },
          {
            "Route": "Claude Code or Codex",
            "How it connects": "Calls go to those vendors"
          }
        ],
        "note": "Source: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Sources",
        "content": [
          "**The features below come from the repository.**"
        ],
        "items": [
          "Literature search through alphaXiv, bioRxiv and PubMed.",
          "Experiment history in a local database with logs, code and artifacts.",
          "Compute on your machine, SSH, Slurm, Kubernetes, Modal, Ray, Tinker or Hugging Face Jobs.",
          "A desktop view to inspect what agents did and the evidence behind results."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Literature-grounded hypotheses.** The agents search alphaXiv, bioRxiv and PubMed before proposing an experiment.",
          "**Experiment memory.** Runs are recorded in a local SQL database with logs, code and artifacts, so later agents can learn from them.",
          "**Bigger compute.** Send experiments to SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs or managed compute."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting Claude Code to stay local.** Only the OpenCode route uses a local model; other agents call their vendors.",
          "**Leaving analytics on by accident.** Official builds send them until you opt out.",
          "**Upgrading without a plan.** The release notes say you cannot go back from 0.3.0 to 0.2.x."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says projects, conversations, experiments and logs stay on your machine and that it does not collect your code or agent traces.**",
          "Usage analytics are opt-out and tied to a random installation ID, and the project says prompts, file contents and repository names are not collected. Anonymized token and message counts feed a public model ranking. Cloud agents, managed compute and remote services send data to their own providers."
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
            "App": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted deep-research agent with citations across web, arXiv, PubMed and your files."
          },
          {
            "App": "[Kady](/power-local-llm/kady-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Research assistant for scientists with local Ollama or cloud models."
          },
          {
            "App": "[AIPOCH Open-Science](/power-local-llm/aipoch-open-science-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Research workbench for scientific work with external model options."
          },
          {
            "App": "[GPT Researcher](/power-local-llm/gpt-researcher-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Agent that writes research reports from web and local sources."
          }
        ],
        "note": "None of these was tested against OpenResearch."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenResearch free?",
            "a": "The app is MIT-licensed. Managed compute is a paid option, and the agent or model you connect may bill separately."
          },
          {
            "q": "Does it work offline?",
            "a": "Not stated. A local model covers inference, but literature search uses online databases."
          },
          {
            "q": "Is Windows ready?",
            "a": "The Windows build is listed as beta and requires Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenResearch is an active, open-source choice for researchers who want experiment tracking around an agent. For local inference, use OpenCode with a local server, switch off analytics if you prefer, and expect Windows to be beta."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, license and commit history",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — releases, version and dates",
          "[openresearch.sh](https://openresearch.sh) — official website",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — privacy policy"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Deep Research](/power-local-llm/local-deep-research-review)",
          "[Kady](/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/power-local-llm/gpt-researcher-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenResearch Review: Coding Agents as Research Agents",
      "description": "OpenResearch is a free MIT research agent workspace from alphaXiv. Local models run through OpenCode, and official builds send opt-out analytics.",
      "url": "https://www.promptquorum.com/power-local-llm/openresearch-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "OpenResearch"
        },
        {
          "@type": "Thing",
          "name": "Research agent"
        },
        {
          "@type": "Thing",
          "name": "OpenCode"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openresearch-review"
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
          "name": "OpenResearch Review",
          "item": "https://www.promptquorum.com/power-local-llm/openresearch-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch Rezension: Agenten, die forschen",
    "seoTitle": "OpenResearch Rezension: Agenten, die forschen",
    "intro": "OpenResearch ist eine Desktop-App und Kommandozeile unter MIT-Lizenz von alphaXiv, die Coding-Agenten als Forschungsagenten arbeiten lässt: Sie lesen Literatur, bilden Hypothesen und führen Experimente durch. Version 0.3.0 erschien am 22. Dezember 2026, der Code wurde zuletzt am 1. Januar 2027 aktualisiert.",
    "metaDescription": "OpenResearch ist ein kostenloser MIT-Arbeitsplatz für Forschungsagenten von alphaXiv. Lokale Modelle laufen über OpenCode, Analysen sind abschaltbar.",
    "twitterDescription": "OpenResearch ist ein kostenloser MIT-Arbeitsplatz für Forschungsagenten von alphaXiv. Lokale Modelle laufen über OpenCode, Analysen sind abschaltbar.",
    "audience": "Forschende und Machine-Learning-Fachleute, die Experimente von einem Agenten planen und ausführen lassen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenResearch Test",
    "targetKeywords": [
      "OpenResearch Test",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "KI Forschungsagent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenResearch macht laut README aus dem Coding-Agenten, den Sie bereits nutzen, einen Forschungsagenten, der Literatur durchsucht, Experimente ausführt und jedes Ergebnis auf Ihrem Rechner festhält.** **Mit OpenCode kann er auch ein lokales Modell über LM Studio, Ollama, oMLX, Rapid-MLX oder einen eigenen Endpunkt nutzen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann OpenResearch lokale Modelle nutzen?",
        "answer": "Ja, über OpenCode mit LM Studio, oMLX, Rapid-MLX, Ollama oder einem eigenen Endpunkt. Bei Claude Code oder Codex gehen die Modellaufrufe an diese Anbieter.",
        "bullets": [
          "Experimente laufen lokal, per SSH oder auf Cluster- und Clouddiensten.",
          "Laut Projekt werden weder Code noch Agentenverläufe gesammelt.",
          "Offizielle Builds senden abschaltbare Analysedaten."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie OpenResearch installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenResearch?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "So richten Sie OpenResearch ein",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
        "label": "Weiterführende Artikel",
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
            "text": "OpenResearch ist ein Rahmen, der Coding-Agenten zu Forschungsagenten macht und die Experimente festhält."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben einem Agenten eine Forschungsfrage; er sucht Paper, führt Experimente aus und hält die Protokolle auf Ihrem Rechner."
          }
        ],
        "items": [
          "Agenten: Claude Code, Codex, OpenCode, Grok Build und Google Antigravity (so nennt sie das README).",
          "Literatur: alphaXiv, bioRxiv und PubMed.",
          "Aufzeichnungen: Experimente in einer lokalen SQL-Datenbank mit Logs und Code.",
          "Lizenz: MIT; verwaltete Rechenleistung ist optional und kostenpflichtig."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OpenResearch nicht selbst ausprobiert. Diese Rezension beruht auf Repository, Release-Notes und Datenschutzerklärung, gelesen am 25. Dezember 2026 und 1. Januar 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenResearch installieren",
        "content": "**Wählen Sie zuerst den Agenten und prüfen Sie die Analyse-Einstellung.**",
        "items": [
          "Lokale Modelle: Das Projekt dokumentiert sie für OpenCode; soll die Inferenz auf Ihrer Hardware bleiben, nutzen Sie diesen Agenten.",
          "Bekannte Grenze: Nach dem Wechsel auf 0.3.0 ist laut [Release Notes](https://github.com/alphaXiv/OpenResearch/releases) kein Zurück auf 0.2.x möglich.",
          "Vorsicht: Offizielle Builds senden standardmäßig Produktanalysen und Agenten-Feedback; beides lässt sich in den Einstellungen oder mit `orx telemetry off` abschalten.",
          "Gemeldetes Problem: Laut einem [offenen Issue](https://github.com/alphaXiv/OpenResearch/issues/686) hinterlassen gelöschte Chats native Sitzungen in der Agentendatenbank.",
          "Alternativen: siehe den Vergleich weiter unten."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "Was ist OpenResearch?",
        "content": [
          "**OpenResearch ist ein Arbeitsplatz rund um vorhandene Coding-Agenten, kein eigenes Modell.** Die Agenten durchsuchen Literatur, schlagen Hypothesen vor, führen Experimente aus und erzeugen Forschungsergebnisse.",
          "Es ist ein Projekt von alphaXiv. Die Datenschutzerklärung nennt alphaXiv Inc. (Geschäftsname OpenResearch) in San Francisco."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie die Desktop-App für Ihr System herunter; eine Kommandozeilenversion gibt es ebenfalls.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Mac",
            "So bekommen Sie es": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon und Intel, ab macOS 11"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "Setup-`.exe` von derselben Seite, als Beta geführt, benötigt Git for Windows"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "AppImage für x86_64 oder arm64, ab glibc 2.35"
          },
          {
            "Option": "Kommandozeile",
            "So bekommen Sie es": "Befehl `orx`; `orx up` öffnet ein Dashboard auf 127.0.0.1:4791"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "App kostenlos; verwaltete Rechenleistung ist optional und kostenpflichtig"
          },
          {
            "Option": "Version",
            "So bekommen Sie es": "0.3.0 (22. Dezember 2026)"
          }
        ],
        "note": "Sie brauchen einen Coding-Agenten. Ein kostenloses Konto auf der Website dient E-Mail-Updates und verwalteter Rechenleistung."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie OpenResearch ein",
        "content": [
          "**Die Reihenfolge folgt dem README.**"
        ],
        "numberedItems": [
          "Die Desktop-App für macOS, Windows (Beta) oder Linux herunterladen.",
          "Unter macOS oder Linux alternativ die Kommandozeile mit `curl -LsSf https://openresearch.sh/install.sh | sh` installieren und `orx up` starten.",
          "`orx up` öffnet das lokale Dashboard unter `http://127.0.0.1:4791`.",
          "Den Coding-Agenten wählen; für ein lokales Modell OpenCode nutzen und LM Studio, Ollama oder einen anderen Endpunkt anbinden.",
          "Analysen und Agenten-Feedback in den Einstellungen oder mit `orx telemetry off` abschalten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Mac:** macOS 11 oder neuer.",
          "**Windows:** Beta, benötigt Git for Windows.",
          "**Linux:** x86_64 oder ARM64 mit glibc 2.35 oder neuer.",
          "**Modelle:** Speicher- und GPU-Bedarf hängen vom lokalen Modell und den Experimenten ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Weg",
          "Anbindung"
        ],
        "rows": [
          {
            "Weg": "LM Studio, Ollama",
            "Anbindung": "Über OpenCode"
          },
          {
            "Weg": "oMLX, Rapid-MLX",
            "Anbindung": "Über OpenCode"
          },
          {
            "Weg": "Eigener Endpunkt",
            "Anbindung": "Über OpenCode"
          },
          {
            "Weg": "Claude Code oder Codex",
            "Anbindung": "Aufrufe gehen an diese Anbieter"
          }
        ],
        "note": "Quelle: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Die folgenden Funktionen stammen aus dem Repository.**"
        ],
        "items": [
          "Literatursuche über alphaXiv, bioRxiv und PubMed.",
          "Experimentverlauf in lokaler Datenbank mit Logs, Code und Artefakten.",
          "Rechenleistung auf dem Rechner, per SSH, Slurm, Kubernetes, Modal, Ray, Tinker oder Hugging Face Jobs.",
          "Desktop-Ansicht, um Agentenschritte und Belege zu prüfen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Literaturgestützte Hypothesen.** Die Agenten durchsuchen alphaXiv, bioRxiv und PubMed, bevor sie ein Experiment vorschlagen.",
          "**Experimentgedächtnis.** Läufe werden mit Logs, Code und Artefakten in einer lokalen SQL-Datenbank gespeichert.",
          "**Größere Rechenleistung.** Experimente gehen an SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs oder verwaltete Rechenleistung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Erwarten, dass Claude Code lokal bleibt.** Nur der OpenCode-Weg nutzt ein lokales Modell; andere Agenten rufen ihren Anbieter auf.",
          "**Analysen versehentlich eingeschaltet lassen.** Offizielle Builds senden sie, bis Sie widersprechen.",
          "**Ohne Plan aktualisieren.** Laut Release-Notes kann man von 0.3.0 nicht zu 0.2.x zurück."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt bleiben Projekte, Gespräche, Experimente und Logs auf Ihrem Rechner, und Code sowie Agentenverläufe werden nicht gesammelt.**",
          "Nutzungsanalysen sind standardmäßig aktiv, an eine zufällige Installations-ID gebunden; laut Projekt werden Prompts, Dateiinhalte und Repository-Namen nicht erfasst. Anonymisierte Token- und Nachrichtenzahlen fließen in ein öffentliches Modellranking. Cloud-Agenten, verwaltete Rechenleistung und Fernzugriffe übermitteln Daten an ihre Anbieter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Unterschied": "Selbst gehosteter Deep-Research-Agent mit Quellenangaben über Web, arXiv, PubMed und eigene Dateien."
          },
          {
            "App": "[Kady](/de/power-local-llm/kady-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Unterschied": "Forschungsassistent mit lokalem Ollama oder Cloud-Modellen."
          },
          {
            "App": "[AIPOCH Open-Science](/de/power-local-llm/aipoch-open-science-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Unterschied": "Arbeitsumgebung für Wissenschaft mit externen Modelloptionen."
          },
          {
            "App": "[GPT Researcher](/de/power-local-llm/gpt-researcher-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Unterschied": "Agent, der Forschungsberichte aus Web- und lokalen Quellen schreibt."
          }
        ],
        "note": "Keine davon wurde gegen OpenResearch getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenResearch kostenlos?",
            "a": "Die App steht unter MIT-Lizenz. Verwaltete Rechenleistung ist kostenpflichtig, und der angeschlossene Agent oder das Modell kann eigene Kosten verursachen."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Dazu gibt es keine Angabe. Ein lokales Modell übernimmt die Inferenz, die Literatursuche nutzt aber Online-Datenbanken."
          },
          {
            "q": "Ist Windows fertig?",
            "a": "Der Windows-Build ist als Beta ausgewiesen und benötigt Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenResearch ist eine aktive Open-Source-Wahl für Forschende, die Experimente rund um einen Agenten nachverfolgen wollen. Für lokale Inferenz nutzen Sie OpenCode mit lokalem Server, schalten Analysen bei Bedarf ab und rechnen unter Windows mit Beta-Stand."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, Lizenz und Commit-Verlauf",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — Releases, Version und Daten",
          "[openresearch.sh](https://openresearch.sh) — offizielle Website",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — Datenschutzerklärung"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
          "[Kady](/de/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/de/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/de/power-local-llm/gpt-researcher-review)",
          "[Verzeichnis für Software für lokale KI](/de/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch Avis : des agents de code qui cherchent",
    "seoTitle": "OpenResearch Avis : des agents de code qui cherchent",
    "intro": "OpenResearch est une application de bureau et une ligne de commande sous licence MIT d’alphaXiv qui font travailler des agents de code comme agents de recherche : littérature, hypothèses, expériences. La version 0.3.0 date du 22 décembre 2026 et le code a été mis à jour le 1er janvier 2027.",
    "metaDescription": "OpenResearch, espace MIT gratuit d’agents de recherche d’alphaXiv : les modèles locaux passent par OpenCode, l’analyse d’usage est désactivable.",
    "twitterDescription": "OpenResearch, espace MIT gratuit d’agents de recherche d’alphaXiv : les modèles locaux passent par OpenCode, l’analyse d’usage est désactivable.",
    "audience": "Chercheurs et praticiens du machine learning qui veulent qu’un agent planifie et lance des expériences.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OpenResearch",
    "targetKeywords": [
      "avis OpenResearch",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "agent de recherche IA"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Selon son README, OpenResearch transforme l’agent de code que vous utilisez déjà en agent de recherche qui fouille les publications, lance des expériences et garde chaque résultat sur votre machine.** **Avec OpenCode, il peut aussi utiliser un modèle local via LM Studio, Ollama, oMLX, Rapid-MLX ou un point d’accès personnalisé.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenResearch peut-il utiliser des modèles locaux ?",
        "answer": "Oui, via OpenCode, avec LM Studio, oMLX, Rapid-MLX, Ollama ou un point d’accès personnalisé. Avec Claude Code ou Codex, les appels vont à ces éditeurs.",
        "bullets": [
          "Les expériences tournent en local, en SSH ou sur des services de calcul.",
          "Le projet indique ne collecter ni code ni traces d’agents.",
          "Les builds officiels envoient des statistiques désactivables."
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
        "label": "Avant d’installer OpenResearch",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenResearch ?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "Se procurer l’application",
        "anchor": "get-it"
      },
      {
        "label": "Installer OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "OpenResearch est un cadre qui transforme des agents de code en agents de recherche et enregistre les expériences."
          },
          {
            "type": "plain-terms",
            "text": "Vous confiez une question à un agent ; il cherche des articles, lance des expériences et conserve les journaux sur votre ordinateur."
          }
        ],
        "items": [
          "Agents : Claude Code, Codex, OpenCode, Grok Build et Google Antigravity (cités par le README).",
          "Littérature : alphaXiv, bioRxiv et PubMed.",
          "Traces : expériences dans une base SQL locale avec journaux et code.",
          "Licence : MIT ; calcul géré optionnel et payant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris OpenResearch en main. Cet avis repose sur le dépôt, les notes de version et la politique de confidentialité, consultés le 25 décembre 2026 et le 1er janvier 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenResearch",
        "content": "**Choisissez d’abord l’agent et vérifiez le réglage des statistiques.**",
        "items": [
          "Modèles locaux : le projet les documente pour OpenCode ; prenez cet agent si l’inférence doit rester sur votre matériel.",
          "Limite connue : après le passage en 0.3.0, pas de retour en 0.2.x, selon les [notes de version](https://github.com/alphaXiv/OpenResearch/releases).",
          "Prudence : les builds officiels envoient par défaut des statistiques et des retours d’agent ; désactivez-les dans les réglages ou avec `orx telemetry off`.",
          "Problème signalé : un [ticket ouvert](https://github.com/alphaXiv/OpenResearch/issues/686) indique que les discussions supprimées laissent des sessions dans la base de l’agent.",
          "Alternatives : voir la comparaison plus bas."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "Qu’est-ce que OpenResearch ?",
        "content": [
          "**OpenResearch est un espace autour d’agents de code existants, pas un modèle.** Ces agents explorent la littérature, proposent des hypothèses, lancent des expériences et produisent des livrables.",
          "C’est un projet alphaXiv. La politique de confidentialité désigne alphaXiv Inc., exerçant sous le nom OpenResearch, à San Francisco."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer l’application",
        "content": [
          "**Téléchargez l’application de bureau pour votre système ; une version en ligne de commande existe aussi.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l’obtenir": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon et Intel, macOS 11 ou plus"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur `.exe` sur la même page, indiqué en bêta, nécessite Git for Windows"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage x86_64 ou arm64, glibc 2.35 ou plus"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "Commande `orx` ; `orx up` ouvre un tableau de bord sur 127.0.0.1:4791"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Application gratuite ; calcul géré optionnel et payant"
          },
          {
            "Option": "Version",
            "Comment l’obtenir": "0.3.0 (22 décembre 2026)"
          }
        ],
        "note": "Il faut un agent de code. Un compte gratuit sur le site sert aux e-mails d’actualité et au calcul géré."
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenResearch",
        "content": [
          "**L’ordre suit le README.**"
        ],
        "numberedItems": [
          "Téléchargez l’application de bureau pour macOS, Windows (bêta) ou Linux.",
          "Sous macOS ou Linux, vous pouvez plutôt installer la ligne de commande avec `curl -LsSf https://openresearch.sh/install.sh | sh`, puis lancer `orx up`.",
          "`orx up` ouvre le tableau de bord local sur `http://127.0.0.1:4791`.",
          "Choisissez votre agent ; pour un modèle local, utilisez OpenCode avec LM Studio, Ollama ou un autre point d’accès.",
          "Désactivez statistiques et retours d’agent dans les réglages ou avec `orx telemetry off`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Mac :** macOS 11 ou plus récent.",
          "**Windows :** bêta, nécessite Git for Windows.",
          "**Linux :** x86_64 ou ARM64 avec glibc 2.35 ou plus.",
          "**Modèles :** mémoire et GPU dépendent du modèle local et des expériences."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Voie",
          "Connexion"
        ],
        "rows": [
          {
            "Voie": "LM Studio, Ollama",
            "Connexion": "Via OpenCode"
          },
          {
            "Voie": "oMLX, Rapid-MLX",
            "Connexion": "Via OpenCode"
          },
          {
            "Voie": "Point d’accès personnalisé",
            "Connexion": "Via OpenCode"
          },
          {
            "Voie": "Claude Code ou Codex",
            "Connexion": "Appels envoyés à ces éditeurs"
          }
        ],
        "note": "Source : [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Les fonctions ci-dessous viennent du dépôt.**"
        ],
        "items": [
          "Recherche bibliographique via alphaXiv, bioRxiv et PubMed.",
          "Historique des expériences dans une base locale avec journaux, code et livrables.",
          "Calcul sur la machine, en SSH, Slurm, Kubernetes, Modal, Ray, Tinker ou Hugging Face Jobs.",
          "Vue bureau pour inspecter les actions des agents et les preuves des résultats."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Hypothèses fondées sur la littérature.** Les agents consultent alphaXiv, bioRxiv et PubMed avant de proposer une expérience.",
          "**Mémoire des expériences.** Les exécutions sont enregistrées dans une base SQL locale avec journaux, code et artefacts.",
          "**Calcul plus puissant.** Envoyez les expériences vers SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs ou le calcul géré."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire que Claude Code reste en local.** Seule la voie OpenCode utilise un modèle local ; les autres agents appellent leur éditeur.",
          "**Laisser les statistiques actives par oubli.** Les versions officielles les envoient tant que vous ne les refusez pas.",
          "**Mettre à jour sans prévoir.** Les notes de version disent qu’on ne peut pas revenir de la 0.3.0 à la 0.2.x."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le projet indique que projets, discussions, expériences et journaux restent sur votre machine, sans collecte du code ni des traces d’agents.**",
          "L’analyse d’usage est activée par défaut et liée à un identifiant aléatoire ; le projet dit ne pas collecter prompts, contenus de fichiers ni noms de dépôts. Des volumes anonymisés de tokens et messages alimentent un classement public des modèles. Agents cloud, calcul géré et services distants transmettent des données à leurs fournisseurs."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Agent de recherche approfondie auto-hébergé, avec citations sur web, arXiv, PubMed et vos fichiers."
          },
          {
            "Application": "[Kady](/fr/power-local-llm/kady-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Assistant de recherche avec Ollama local ou modèles cloud."
          },
          {
            "Application": "[AIPOCH Open-Science](/fr/power-local-llm/aipoch-open-science-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "Environnement pour le travail scientifique avec modèles externes."
          },
          {
            "Application": "[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "Agent qui rédige des rapports à partir de sources web et locales."
          }
        ],
        "note": "Aucune n’a été testée face à OpenResearch."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenResearch est-il gratuit ?",
            "a": "L’application est sous licence MIT. Le calcul géré est payant, et l’agent ou le modèle connecté peut facturer à part."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Ce n’est pas précisé. Un modèle local assure l’inférence, mais la recherche bibliographique utilise des bases en ligne."
          },
          {
            "q": "La version Windows est-elle prête ?",
            "a": "Elle est indiquée en bêta et requiert Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenResearch est un choix open source actif pour les chercheurs qui veulent suivre des expériences menées par un agent. Pour une inférence locale, utilisez OpenCode avec un serveur local, coupez les statistiques si vous préférez et attendez une bêta sous Windows."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, licence et historique des commits",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — versions publiées et dates",
          "[openresearch.sh](https://openresearch.sh) — site officiel",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — politique de confidentialité"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
          "[Kady](/fr/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/fr/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch Reseña: agentes de código que investigan",
    "seoTitle": "OpenResearch Reseña: agentes de código que investigan",
    "intro": "OpenResearch es una app de escritorio y línea de comandos con licencia MIT de alphaXiv que pone agentes de programación a investigar: leen literatura, plantean hipótesis y ejecutan experimentos. La versión 0.3.0 salió el 22 de diciembre de 2026 y el código se actualizó el 1 de enero de 2027.",
    "metaDescription": "OpenResearch es un espacio MIT gratuito de agentes de investigación de alphaXiv. Los modelos locales van por OpenCode y la analítica se desactiva.",
    "twitterDescription": "OpenResearch es un espacio MIT gratuito de agentes de investigación de alphaXiv. Los modelos locales van por OpenCode y la analítica se desactiva.",
    "audience": "Investigadores y profesionales del machine learning que quieren que un agente planifique y ejecute experimentos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OpenResearch",
    "targetKeywords": [
      "reseña de OpenResearch",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "agente de investigación con IA"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Según su README, OpenResearch convierte el agente de programación que ya usas en un agente de investigación que busca artículos, ejecuta experimentos y guarda cada resultado en tu equipo.** **Con OpenCode también puede usar un modelo local mediante LM Studio, Ollama, oMLX, Rapid-MLX o un endpoint propio.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OpenResearch usar modelos locales?",
        "answer": "Sí, mediante OpenCode con LM Studio, oMLX, Rapid-MLX, Ollama o un endpoint propio. Con Claude Code o Codex las llamadas van a esos proveedores.",
        "bullets": [
          "Los experimentos se ejecutan en local, por SSH o en servicios de cómputo.",
          "El proyecto dice que no recoge tu código ni los rastros de los agentes.",
          "Las versiones oficiales envían analítica que puedes apagar."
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
        "label": "Antes de instalar OpenResearch",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenResearch?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones según las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "OpenResearch es un entorno que convierte agentes de programación en agentes de investigación y registra los experimentos."
          },
          {
            "type": "plain-terms",
            "text": "Planteas una pregunta a un agente; busca artículos, ejecuta experimentos y guarda los registros en tu ordenador."
          }
        ],
        "items": [
          "Agentes: Claude Code, Codex, OpenCode, Grok Build y Google Antigravity (así los nombra el README).",
          "Literatura: alphaXiv, bioRxiv y PubMed.",
          "Registros: experimentos en una base SQL local con logs y código.",
          "Licencia: MIT; el cómputo gestionado es opcional y de pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado OpenResearch de primera mano. Esta reseña se basa en el repositorio, las notas de versión y la política de privacidad, consultados el 25 de diciembre de 2026 y el 1 de enero de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenResearch",
        "content": "**Elige primero el agente y revisa el ajuste de analítica.**",
        "items": [
          "Modelos locales: el proyecto los documenta para OpenCode; usa ese agente si la inferencia debe quedarse en tu hardware.",
          "Límite conocido: tras pasar a la 0.3.0 no se puede volver a una 0.2.x, según las [notas de versión](https://github.com/alphaXiv/OpenResearch/releases).",
          "Cuidado: las versiones oficiales envían por defecto analítica y comentarios del agente; desactívalos en Ajustes o con `orx telemetry off`.",
          "Problema notificado: una [incidencia abierta](https://github.com/alphaXiv/OpenResearch/issues/686) dice que los chats borrados dejan sesiones en la base de datos del agente.",
          "Alternativas: consulta la comparación más abajo."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "¿Qué es OpenResearch?",
        "content": [
          "**OpenResearch es un espacio alrededor de agentes de programación existentes, no un modelo propio.** Los agentes buscan literatura, proponen hipótesis, ejecutan experimentos y generan resultados de investigación.",
          "Es un proyecto de alphaXiv. La política de privacidad nombra a alphaXiv Inc., que opera como OpenResearch, en San Francisco."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga la app de escritorio para tu sistema; también hay versión de línea de comandos.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon e Intel, macOS 11 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Instalador `.exe` en la misma página, en beta, requiere Git for Windows"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "AppImage para x86_64 o arm64, glibc 2.35 o posterior"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "Comando `orx`; `orx up` abre un panel en 127.0.0.1:4791"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "App gratis; el cómputo gestionado es opcional y de pago"
          },
          {
            "Opción": "Versión",
            "Cómo conseguirlo": "0.3.0 (22 de diciembre de 2026)"
          }
        ],
        "note": "Necesitas un agente de programación. Una cuenta gratuita en la web sirve para avisos por correo y cómputo gestionado."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar OpenResearch",
        "content": [
          "**El orden sigue el README.**"
        ],
        "numberedItems": [
          "Descarga la app de escritorio para macOS, Windows (beta) o Linux.",
          "En macOS o Linux puedes instalar la línea de comandos con `curl -LsSf https://openresearch.sh/install.sh | sh` y luego ejecutar `orx up`.",
          "`orx up` abre el panel local en `http://127.0.0.1:4791`.",
          "Elige tu agente; para un modelo local usa OpenCode con LM Studio, Ollama u otro endpoint.",
          "Desactiva la analítica y los comentarios del agente en Ajustes o con `orx telemetry off`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** macOS 11 o posterior.",
          "**Windows:** beta, requiere Git for Windows.",
          "**Linux:** x86_64 o ARM64 con glibc 2.35 o posterior.",
          "**Modelos:** la memoria y la GPU dependen del modelo local y de los experimentos."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Vía",
          "Conexión"
        ],
        "rows": [
          {
            "Vía": "LM Studio, Ollama",
            "Conexión": "Mediante OpenCode"
          },
          {
            "Vía": "oMLX, Rapid-MLX",
            "Conexión": "Mediante OpenCode"
          },
          {
            "Vía": "Endpoint propio",
            "Conexión": "Mediante OpenCode"
          },
          {
            "Vía": "Claude Code o Codex",
            "Conexión": "Las llamadas van a esos proveedores"
          }
        ],
        "note": "Fuente: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según las fuentes",
        "content": [
          "**Las funciones siguientes proceden del repositorio.**"
        ],
        "items": [
          "Búsqueda de literatura en alphaXiv, bioRxiv y PubMed.",
          "Historial de experimentos en base local con logs, código y resultados.",
          "Cómputo en tu equipo, SSH, Slurm, Kubernetes, Modal, Ray, Tinker o Hugging Face Jobs.",
          "Vista de escritorio para revisar lo que hicieron los agentes y la evidencia."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Hipótesis basadas en la literatura.** Los agentes consultan alphaXiv, bioRxiv y PubMed antes de proponer un experimento.",
          "**Memoria de experimentos.** Las ejecuciones se guardan en una base SQL local con logs, código y artefactos.",
          "**Más cómputo.** Envía experimentos a SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs o cómputo gestionado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Creer que Claude Code es local.** Solo la vía OpenCode usa un modelo local; los demás agentes llaman a su proveedor.",
          "**Dejar la analítica activada sin querer.** Las compilaciones oficiales la envían hasta que la desactives.",
          "**Actualizar sin prever.** Las notas de versión dicen que no se puede volver de 0.3.0 a 0.2.x."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El proyecto indica que proyectos, conversaciones, experimentos y logs se quedan en tu equipo y que no recoge tu código ni los rastros del agente.**",
          "La analítica está activada por defecto y ligada a un identificador aleatorio; el proyecto dice que no recoge prompts, contenido de archivos ni nombres de repositorios. Recuentos anonimizados de tokens y mensajes alimentan un ranking público de modelos. Agentes en la nube, cómputo gestionado y servicios remotos envían datos a sus proveedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente de investigación profunda autoalojado con citas en web, arXiv, PubMed y tus archivos."
          },
          {
            "App": "[Kady](/es/power-local-llm/kady-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Asistente de investigación con Ollama local o modelos en la nube."
          },
          {
            "App": "[AIPOCH Open-Science](/es/power-local-llm/aipoch-open-science-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Entorno de trabajo científico con modelos externos."
          },
          {
            "App": "[GPT Researcher](/es/power-local-llm/gpt-researcher-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "Agente que redacta informes a partir de fuentes web y locales."
          }
        ],
        "note": "Ninguno se ha probado frente a OpenResearch."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis OpenResearch?",
            "a": "La app tiene licencia MIT. El cómputo gestionado es de pago y el agente o modelo que conectes puede cobrar aparte."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "No se indica. Un modelo local cubre la inferencia, pero la búsqueda de literatura usa bases en línea."
          },
          {
            "q": "¿Está lista la versión de Windows?",
            "a": "Figura como beta y requiere Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenResearch es una opción activa y de código abierto para quien quiera seguir experimentos hechos por un agente. Para inferencia local usa OpenCode con un servidor local, apaga la analítica si lo prefieres y cuenta con que Windows está en beta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, licencia e historial de commits",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — versiones y fechas",
          "[openresearch.sh](https://openresearch.sh) — sitio oficial",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — política de privacidad"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
          "[Kady](/es/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/es/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/es/power-local-llm/gpt-researcher-review)",
          "[Directorio de software de IA local](/es/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch Análise: agentes de código que pesquisam",
    "seoTitle": "OpenResearch Análise: agentes de código que pesquisam",
    "intro": "OpenResearch é um app de desktop e linha de comando sob licença MIT da alphaXiv que coloca agentes de programação para pesquisar: eles leem a literatura, criam hipóteses e rodam experimentos. A versão 0.3.0 saiu em 22 de dezembro de 2026 e o código foi atualizado em 1 de janeiro de 2027.",
    "metaDescription": "OpenResearch é um ambiente MIT gratuito de agentes de pesquisa da alphaXiv. Modelos locais passam pelo OpenCode, e a análise pode ser desligada.",
    "twitterDescription": "OpenResearch é um ambiente MIT gratuito de agentes de pesquisa da alphaXiv. Modelos locais passam pelo OpenCode, e a análise pode ser desligada.",
    "audience": "Pesquisadores e profissionais de machine learning que querem um agente planejando e executando experimentos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OpenResearch",
    "targetKeywords": [
      "análise do OpenResearch",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "agente de pesquisa com IA"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Segundo o README, o OpenResearch transforma o agente de programação que já usa num agente de investigação que pesquisa artigos, executa experiências e guarda cada resultado na sua máquina.** **Com o OpenCode também pode usar um modelo local através do LM Studio, Ollama, oMLX, Rapid-MLX ou um endpoint próprio.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenResearch usa modelos locais?",
        "answer": "Sim, pelo OpenCode com LM Studio, oMLX, Rapid-MLX, Ollama ou um endpoint próprio. Com Claude Code ou Codex, as chamadas vão para esses fornecedores.",
        "bullets": [
          "Os experimentos rodam localmente, por SSH ou em serviços de computação.",
          "O projeto diz não coletar seu código nem os rastros dos agentes.",
          "As versões oficiais enviam análises que você pode desativar."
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
        "label": "Antes de instalar o OpenResearch",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenResearch?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos segundo as fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Leituras relacionadas",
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
            "text": "O OpenResearch é uma estrutura que transforma agentes de programação em agentes de pesquisa e registra os experimentos."
          },
          {
            "type": "plain-terms",
            "text": "Você faz uma pergunta a um agente; ele busca artigos, roda experimentos e guarda os registros no seu computador."
          }
        ],
        "items": [
          "Agentes: Claude Code, Codex, OpenCode, Grok Build e Google Antigravity (assim os nomeia o README).",
          "Literatura: alphaXiv, bioRxiv e PubMed.",
          "Registros: experimentos em banco SQL local com logs e código.",
          "Licença: MIT; computação gerenciada é opcional e paga."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o OpenResearch na prática. Esta análise baseia-se no repositório, nas notas de versão e na política de privacidade, lidos em 25 de dezembro de 2026 e 1 de janeiro de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenResearch",
        "content": "**Escolha primeiro o agente e confira a configuração de análise.**",
        "items": [
          "Modelos locais: o projeto documenta-os para o OpenCode; use esse agente se a inferência precisar de ficar no seu hardware.",
          "Limite conhecido: depois de migrar para a 0.3.0 não dá para voltar à 0.2.x, segundo as [notas da versão](https://github.com/alphaXiv/OpenResearch/releases).",
          "Atenção: versões oficiais enviam por padrão análises de uso e feedback do agente; desative nas configurações ou com `orx telemetry off`.",
          "Problema relatado: uma [issue aberta](https://github.com/alphaXiv/OpenResearch/issues/686) diz que conversas apagadas deixam sessões no banco de dados do agente.",
          "Alternativas: veja a comparação abaixo."
        ],
        "note": "Consultado em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "O que é o OpenResearch?",
        "content": [
          "**O OpenResearch é um ambiente em torno de agentes de programação já existentes, não um modelo próprio.** Os agentes buscam literatura, propõem hipóteses, rodam experimentos e produzem artefatos de pesquisa.",
          "É um projeto da alphaXiv. A política de privacidade cita a alphaXiv Inc., que atua como OpenResearch, em San Francisco."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o app de desktop do seu sistema; também há versão de linha de comando.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon e Intel, macOS 11 ou superior"
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador `.exe` na mesma página, em beta, exige Git for Windows"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage para x86_64 ou arm64, glibc 2.35 ou superior"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "Comando `orx`; `orx up` abre um painel em 127.0.0.1:4791"
          },
          {
            "Opção": "Site",
            "Como obter": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "Opção": "Preço",
            "Como obter": "App grátis; a computação gerenciada é opcional e paga"
          },
          {
            "Opção": "Versão",
            "Como obter": "0.3.0 (22 de dezembro de 2026)"
          }
        ],
        "note": "É preciso um agente de programação. Uma conta gratuita no site serve para e-mails e computação gerenciada."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o OpenResearch",
        "content": [
          "**A ordem segue o README.**"
        ],
        "numberedItems": [
          "Descarregue a aplicação de desktop para macOS, Windows (beta) ou Linux.",
          "No macOS ou Linux pode instalar a linha de comandos com `curl -LsSf https://openresearch.sh/install.sh | sh` e depois executar `orx up`.",
          "`orx up` abre o painel local em `http://127.0.0.1:4791`.",
          "Escolha o agente; para um modelo local use o OpenCode com LM Studio, Ollama ou outro endpoint.",
          "Desligue a análise e o feedback do agente nas Definições ou com `orx telemetry off`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** macOS 11 ou posterior.",
          "**Windows:** beta, requer Git for Windows.",
          "**Linux:** x86_64 ou ARM64 com glibc 2.35 ou posterior.",
          "**Modelos:** a memória e a GPU dependem do modelo local e das experiências."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Via",
          "Ligação"
        ],
        "rows": [
          {
            "Via": "LM Studio, Ollama",
            "Ligação": "Através do OpenCode"
          },
          {
            "Via": "oMLX, Rapid-MLX",
            "Ligação": "Através do OpenCode"
          },
          {
            "Via": "Endpoint próprio",
            "Ligação": "Através do OpenCode"
          },
          {
            "Via": "Claude Code ou Codex",
            "Ligação": "As chamadas vão para esses fornecedores"
          }
        ],
        "note": "Fonte: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo as fontes",
        "content": [
          "**Os recursos abaixo vêm do repositório.**"
        ],
        "items": [
          "Busca de literatura no alphaXiv, bioRxiv e PubMed.",
          "Histórico de experimentos em banco local com logs, código e artefatos.",
          "Computação na máquina, SSH, Slurm, Kubernetes, Modal, Ray, Tinker ou Hugging Face Jobs.",
          "Visão no desktop para conferir o que os agentes fizeram e as evidências."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Hipóteses apoiadas na literatura.** Os agentes consultam alphaXiv, bioRxiv e PubMed antes de propor uma experiência.",
          "**Memória de experiências.** As execuções ficam numa base SQL local com logs, código e artefactos.",
          "**Mais computação.** Envie experiências para SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs ou computação gerida."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pensar que o Claude Code fica local.** Só a via OpenCode usa um modelo local; os outros agentes contactam o seu fornecedor.",
          "**Deixar a análise ligada sem querer.** As versões oficiais enviam-na até a desativar.",
          "**Atualizar sem planear.** As notas de versão dizem que não é possível voltar da 0.3.0 para a 0.2.x."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O projeto informa que projetos, conversas, experimentos e logs ficam na sua máquina e que não coleta seu código nem os rastros do agente.**",
          "A análise de uso vem ativada e ligada a um ID aleatório; o projeto diz não coletar prompts, conteúdo de arquivos nem nomes de repositórios. Contagens anônimas de tokens e mensagens alimentam um ranking público de modelos. Agentes em nuvem, computação gerenciada e serviços remotos enviam dados aos respectivos fornecedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Agente de pesquisa profunda auto-hospedado, com citações na web, arXiv, PubMed e seus arquivos."
          },
          {
            "App": "[Kady](/pt/power-local-llm/kady-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Assistente de pesquisa com Ollama local ou modelos em nuvem."
          },
          {
            "App": "[AIPOCH Open-Science](/pt/power-local-llm/aipoch-open-science-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "Ambiente para trabalho científico com modelos externos."
          },
          {
            "App": "[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "Agente que escreve relatórios a partir de fontes web e locais."
          }
        ],
        "note": "Nenhuma foi testada contra o OpenResearch."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenResearch é gratuito?",
            "a": "O app é licenciado sob MIT. A computação gerenciada é paga, e o agente ou modelo conectado pode cobrar à parte."
          },
          {
            "q": "Funciona offline?",
            "a": "Não é informado. Um modelo local faz a inferência, mas a busca de literatura usa bases online."
          },
          {
            "q": "A versão Windows está pronta?",
            "a": "Ela aparece como beta e exige Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenResearch é uma opção ativa e de código aberto para quem quer acompanhar experimentos feitos por um agente. Para inferência local, use o OpenCode com um servidor local, desligue a análise se preferir e espere o Windows em beta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, licença e histórico de commits",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — versões e datas",
          "[openresearch.sh](https://openresearch.sh) — site oficial",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — política de privacidade"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
          "[Kady](/pt/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/pt/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)",
          "[Diretório de software de IA local](/pt/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearchレビュー：研究するAIエージェント",
    "seoTitle": "OpenResearchレビュー：研究するAIエージェント",
    "intro": "OpenResearchはalphaXivがMITライセンスで公開するデスクトップアプリとコマンドラインで、コーディングエージェントを研究エージェントとして動かします。文献を読み、仮説を立て、実験を実行します。バージョン0.3.0は2026年12月22日公開、コードの最終更新は2027年1月1日です。READMEには日本語版もあります。",
    "metaDescription": "OpenResearchはalphaXivによる無料のMITライセンス研究エージェント環境です。ローカルモデルはOpenCode経由で使い、公式ビルドの利用分析は停止できます。",
    "twitterDescription": "OpenResearchはalphaXivによる無料のMITライセンス研究エージェント環境です。ローカルモデルはOpenCode経由で使い、公式ビルドの利用分析は停止できます。",
    "audience": "実験の計画と実行をエージェントに任せたい研究者や機械学習の担当者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenResearch レビュー",
    "targetKeywords": [
      "OpenResearch レビュー",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "AI 研究エージェント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**READMEによると、OpenResearchは普段使っているコーディングエージェントを、論文を検索し実験を実行して結果をすべて手元に記録する研究エージェントに変えます。****OpenCodeを使えば、LM Studio、Ollama、oMLX、Rapid-MLX、独自エンドポイント経由のローカルモデルも利用できます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenResearchはローカルモデルを使えますか？",
        "answer": "はい。OpenCodeからLM Studio、oMLX、Rapid-MLX、Ollama、独自の接続先を使います。Claude CodeやCodexではその事業者にモデル呼び出しが送られます。",
        "bullets": [
          "実験はローカル、SSH、クラスターやクラウドで実行できます。",
          "コードやエージェントの記録は収集しないとされています。",
          "公式ビルドは停止できる利用分析を送ります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenResearchを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenResearchとは",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "OpenResearchの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "公式資料にある機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "出典",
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
            "text": "OpenResearchはコーディングエージェントを研究エージェントにし、実験を記録する枠組みです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントに研究の問いを渡すと、論文を探し、実験を実行し、記録を手元に残します。"
          }
        ],
        "items": [
          "エージェント：Claude Code、Codex、OpenCode、Grok Build、Google Antigravity（READMEの記載）。",
          "文献：alphaXiv、bioRxiv、PubMed。",
          "記録：実験はローカルのSQLデータベースにログとコード付きで保存。",
          "ライセンス：MIT。マネージド計算資源は任意で有料。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOpenResearchを実機で試していません。本レビューはリポジトリ、リリースノート、プライバシーポリシー（2026年12月25日と2027年1月1日確認）に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenResearchを入れる前に",
        "content": "**まず使うエージェントを決め、分析送信の設定を確認してください。**",
        "items": [
          "ローカルモデル：プロジェクトはOpenCode向けに説明しています。推論を自分の機器内にとどめたい場合はこのエージェントを使います。",
          "既知の制限：[リリースノート](https://github.com/alphaXiv/OpenResearch/releases)によると、0.3.0に移ると0.2.xに戻せません。",
          "注意：公式ビルドは利用分析とエージェントの報告を初期状態で送ります。設定か`orx telemetry off`で停止できます。",
          "報告されている問題：[未解決のIssue](https://github.com/alphaXiv/OpenResearch/issues/686)では、削除したチャットがエージェントのデータベースにセッションを残すとされています。",
          "代替候補：下の比較をご覧ください。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "OpenResearchとは",
        "content": [
          "**OpenResearchは独自モデルではなく、既存のコーディングエージェントを囲む作業環境です。** 文献を探し、仮説を立て、実験して研究成果物を作ります。",
          "alphaXivのプロジェクトです。プライバシーポリシーには、OpenResearchとして事業を行うalphaXiv Inc.（サンフランシスコ）と記されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**お使いのOS向けのデスクトップアプリを入手します。コマンドライン版もあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest)（Apple SiliconとIntel、macOS 11以降）"
          },
          {
            "項目": "Windows",
            "入手方法": "同ページのSetup `.exe`（ベータ版扱い。Git for Windowsが必要）"
          },
          {
            "項目": "Linux",
            "入手方法": "x86_64またはarm64のAppImage（glibc 2.35以降）"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "コマンド`orx`。`orx up`で127.0.0.1:4791の画面が開く"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "項目": "価格",
            "入手方法": "アプリは無料。マネージド計算資源は任意の有料サービス"
          },
          {
            "項目": "バージョン",
            "入手方法": "0.3.0（2026年12月22日）"
          }
        ],
        "note": "コーディングエージェントが必要です。サイトの無料アカウントはメール通知とマネージド計算に使います。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenResearchの導入手順",
        "content": [
          "**順序はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "macOS、Windows（ベータ）、Linux向けのデスクトップアプリをダウンロードします。",
          "macOSとLinuxでは`curl -LsSf https://openresearch.sh/install.sh | sh`でコマンドラインを入れ、`orx up`を実行する方法もあります。",
          "`orx up`でローカルのダッシュボード`http://127.0.0.1:4791`が開きます。",
          "コーディングエージェントを選びます。ローカルモデルはOpenCodeにLM StudioやOllamaなどを接続します。",
          "分析送信とエージェントのフィードバックは設定か`orx telemetry off`で停止します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**Mac：** macOS 11以降。",
          "**Windows：** ベータ版。Git for Windowsが必要です。",
          "**Linux：** x86_64またはARM64、glibc 2.35以降。",
          "**モデル：** 必要なメモリとGPUはローカルモデルと実験内容で変わります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "経路",
          "接続方法"
        ],
        "rows": [
          {
            "経路": "LM Studio、Ollama",
            "接続方法": "OpenCode経由"
          },
          {
            "経路": "oMLX、Rapid-MLX",
            "接続方法": "OpenCode経由"
          },
          {
            "経路": "独自エンドポイント",
            "接続方法": "OpenCode経由"
          },
          {
            "経路": "Claude Code、Codex",
            "接続方法": "各社に送信される"
          }
        ],
        "note": "出典：[README](https://github.com/alphaXiv/OpenResearch)。"
      },
      "features": {
        "id": "key-features",
        "title": "公式資料にある機能",
        "content": [
          "**以下の機能はリポジトリの記載です。**"
        ],
        "items": [
          "alphaXiv、bioRxiv、PubMedで文献を検索。",
          "ログ、コード、成果物を含む実験履歴をローカルDBに保存。",
          "手元のPC、SSH、Slurm、Kubernetes、Modal、Ray、Tinker、Hugging Face Jobsで計算。",
          "エージェントの操作と結果の根拠を確認できる画面。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**文献に基づく仮説。** エージェントはalphaXiv、bioRxiv、PubMedを調べてから実験を提案します。",
          "**実験の記憶。** 実行はログ・コード・成果物とともにローカルのSQLデータベースに記録されます。",
          "**大きな計算資源。** SSH、Slurm、Kubernetes、Modal、Ray、Tinker、Hugging Face Jobs、管理計算に実験を送れます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Claude Codeもローカルだと思う。** ローカルモデルを使うのはOpenCode経路だけで、他は各社に接続します。",
          "**分析送信を知らずに残す。** 公式ビルドは停止するまで送信します。",
          "**準備なしに更新する。** 0.3.0から0.2.xへは戻れないとリリースノートにあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトは、会話、実験、ログは手元に残り、コードやエージェントの記録は収集しないとしています。**",
          "利用分析は初期状態で有効で、ランダムなインストールIDに紐づきます。プロンプト、ファイル内容、リポジトリ名は収集しないとされ、匿名化したトークン数とメッセージ数は公開ランキングに使われます。クラウドのエージェントや計算サービスには各事業者にデータが送られます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "Web、arXiv、PubMed、手元の文書を横断し引用付きで調べる自己ホスト型エージェント。"
          },
          {
            "アプリ": "[Kady](/ja/power-local-llm/kady-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ローカルのOllamaかクラウドモデルで使う研究アシスタント。"
          },
          {
            "アプリ": "[AIPOCH Open-Science](/ja/power-local-llm/aipoch-open-science-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "外部モデルも使える科学研究向けの作業環境。"
          },
          {
            "アプリ": "[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "Webや手元の資料から調査報告を書くエージェント。"
          }
        ],
        "note": "いずれもOpenResearchと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenResearchは無料ですか？",
            "a": "アプリはMITライセンスです。マネージド計算は有料で、接続するエージェントやモデルには別の料金がかかる場合があります。"
          },
          {
            "q": "オフラインで動きますか？",
            "a": "記載はありません。ローカルモデルは推論を担いますが、文献検索はオンラインのデータベースを使います。"
          },
          {
            "q": "Windows版は完成していますか？",
            "a": "ベータ版とされ、Git for Windowsが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "エージェントの実験を追跡したい研究者にとって、OpenResearchは活発なオープンソースの選択肢です。ローカル推論にはOpenCodeとローカルサーバーを使い、必要なら分析送信を止め、Windowsはベータと考えてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README、ライセンス、コミット履歴",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — リリース、バージョン、日付",
          "[openresearch.sh](https://openresearch.sh) — 公式サイト",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — プライバシーポリシー"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
          "[Kady](/ja/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/ja/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch 评测：让编码代理变身研究代理",
    "seoTitle": "OpenResearch 评测：让编码代理变身研究代理",
    "intro": "OpenResearch 是 alphaXiv 以 MIT 许可发布的桌面应用和命令行工具，让编码代理充当研究代理：阅读文献、提出假设并运行实验。0.3.0 版发布于2026年12月22日，代码最近更新于2027年1月1日。",
    "metaDescription": "OpenResearch 是 alphaXiv 推出的免费 MIT 研究代理工作区。本地模型通过 OpenCode 使用，官方版本默认发送可关闭的使用分析。本文整理安装、数据与局限。",
    "twitterDescription": "OpenResearch 是 alphaXiv 推出的免费 MIT 研究代理工作区。本地模型通过 OpenCode 使用，官方版本默认发送可关闭的使用分析。本文整理安装、数据与局限。",
    "audience": "希望让代理规划并执行实验的研究人员和机器学习从业者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenResearch 评测",
    "targetKeywords": [
      "OpenResearch 评测",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "AI 研究代理"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**据其 README，OpenResearch 把你已在用的编码代理变成研究代理：检索论文、运行实验，并把每个结果记录在你的电脑上。** **配合 OpenCode，还可以通过 LM Studio、Ollama、oMLX、Rapid-MLX 或自定义端点使用本地模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenResearch 能用本地模型吗？",
        "answer": "可以，通过 OpenCode 连接 LM Studio、oMLX、Rapid-MLX、Ollama 或自定义接口。使用 Claude Code 或 Codex 时，模型调用发给相应厂商。",
        "bullets": [
          "实验可在本地、SSH 或集群与云服务上运行。",
          "项目称不收集你的代码和代理记录。",
          "官方版本发送可关闭的使用分析。"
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
        "label": "安装 OpenResearch 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenResearch 是什么",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "资料中列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代方案",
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
        "label": "来源",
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
            "text": "OpenResearch 是把编码代理变成研究代理并记录实验的框架。"
          },
          {
            "type": "plain-terms",
            "text": "给代理一个研究问题，它会查论文、跑实验，并把日志保存在你的电脑上。"
          }
        ],
        "items": [
          "代理：Claude Code、Codex、OpenCode、Grok Build 和 Google Antigravity（README 所列）。",
          "文献来源：alphaXiv、bioRxiv 和 PubMed。",
          "记录：实验连同日志和代码存入本地 SQL 数据库。",
          "许可：MIT；托管算力为可选付费项。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有上手实测过 OpenResearch。本评测依据代码仓库、发布说明和隐私政策（2026 年 12 月 25 日与 2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenResearch 之前",
        "content": "**先确定用哪个代理，并检查分析设置。**",
        "items": [
          "本地模型：项目文档说明通过 OpenCode 使用；若推理必须留在自己的硬件上，请使用该代理。",
          "已知限制：[发布说明](https://github.com/alphaXiv/OpenResearch/releases)称升级到 0.3.0 后无法退回 0.2.x。",
          "注意：官方版本默认发送产品分析和代理反馈，可在设置中或用 `orx telemetry off` 关闭。",
          "已报告的问题：一个[未解决的 issue](https://github.com/alphaXiv/OpenResearch/issues/686) 称删除的对话会在代理数据库中留下会话。",
          "替代方案：见下方对比。"
        ],
        "note": "2026年12月25日查阅。"
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "OpenResearch 是什么",
        "content": [
          "**OpenResearch 是围绕现有编码代理的工作区，本身不是模型。** 代理检索文献、提出假设、运行实验并产出研究成果。",
          "它是 alphaXiv 的项目。隐私政策载明运营方为以 OpenResearch 名义经营的 alphaXiv Inc.（旧金山）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载对应系统的桌面应用，也提供命令行版本。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac",
            "获取方式": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest)，支持 Apple Silicon 与 Intel，macOS 11 或更高"
          },
          {
            "选项": "Windows",
            "获取方式": "同一页面的 Setup `.exe`（标注为测试版，需要 Git for Windows）"
          },
          {
            "选项": "Linux",
            "获取方式": "x86_64 或 arm64 的 AppImage，需 glibc 2.35 或更高"
          },
          {
            "选项": "命令行",
            "获取方式": "命令 `orx`；`orx up` 在 127.0.0.1:4791 打开面板"
          },
          {
            "选项": "官网",
            "获取方式": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "选项": "价格",
            "获取方式": "应用免费；托管算力为可选付费服务"
          },
          {
            "选项": "版本",
            "获取方式": "0.3.0（2026年12月22日）"
          }
        ],
        "note": "需要一个编码代理。网站免费账户用于邮件更新和托管算力。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 OpenResearch",
        "content": [
          "**步骤顺序依据 README。**"
        ],
        "numberedItems": [
          "下载 macOS、Windows（测试版）或 Linux 桌面应用。",
          "macOS 和 Linux 也可用 `curl -LsSf https://openresearch.sh/install.sh | sh` 安装命令行，然后运行 `orx up`。",
          "`orx up` 在 `http://127.0.0.1:4791` 打开本地控制台。",
          "选择编码代理；使用本地模型时，用 OpenCode 连接 LM Studio、Ollama 或其他端点。",
          "在设置中或用 `orx telemetry off` 关闭分析和代理反馈。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Mac：** macOS 11 或更高版本。",
          "**Windows：** 测试版，需要 Git for Windows。",
          "**Linux：** x86_64 或 ARM64，glibc 2.35 或更高。",
          "**模型：** 内存与显卡需求取决于本地模型和实验内容。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "途径",
          "连接方式"
        ],
        "rows": [
          {
            "途径": "LM Studio、Ollama",
            "连接方式": "通过 OpenCode"
          },
          {
            "途径": "oMLX、Rapid-MLX",
            "连接方式": "通过 OpenCode"
          },
          {
            "途径": "自定义端点",
            "连接方式": "通过 OpenCode"
          },
          {
            "途径": "Claude Code 或 Codex",
            "连接方式": "请求发送给相应厂商"
          }
        ],
        "note": "来源：[README](https://github.com/alphaXiv/OpenResearch)。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中列出的功能",
        "content": [
          "**以下功能来自代码仓库。**"
        ],
        "items": [
          "通过 alphaXiv、bioRxiv 和 PubMed 检索文献。",
          "本地数据库保存实验历史、日志、代码和成果。",
          "算力可选本机、SSH、Slurm、Kubernetes、Modal、Ray、Tinker 或 Hugging Face Jobs。",
          "桌面界面可查看代理做了什么以及结果依据。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**基于文献的假设。** 代理在提出实验前检索 alphaXiv、bioRxiv 和 PubMed。",
          "**实验记忆。** 每次运行连同日志、代码和产物记录在本地 SQL 数据库中。",
          "**更大算力。** 可把实验发往 SSH、Slurm、Kubernetes、Modal、Ray、Tinker、Hugging Face Jobs 或托管算力。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为 Claude Code 也在本地。** 只有 OpenCode 途径使用本地模型，其他代理会连接各自厂商。",
          "**无意中保留分析上报。** 官方版本在你退出前一直发送。",
          "**不做准备就升级。** 发布说明称 0.3.0 无法退回 0.2.x。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称项目、对话、实验和日志保存在你的电脑上，且不收集代码和代理记录。**",
          "使用分析默认开启，绑定随机安装 ID；项目称不收集提示、文件内容和仓库名。匿名的 token 与消息计数用于公开的模型排行。云端代理、托管算力和远程服务会把数据交给各自的提供商。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "可自托管的深度研究代理，跨网页、arXiv、PubMed 和本地文件并给出引用。"
          },
          {
            "应用": "[Kady](/zh/power-local-llm/kady-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "支持本地 Ollama 或云端模型的科研助手。"
          },
          {
            "应用": "[AIPOCH Open-Science](/zh/power-local-llm/aipoch-open-science-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "可接外部模型的科研工作台。"
          },
          {
            "应用": "[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache 2.0",
            "主要区别": "从网页和本地资料撰写研究报告的代理。"
          }
        ],
        "note": "它们未与 OpenResearch 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenResearch 免费吗？",
            "a": "应用采用 MIT 许可。托管算力收费，所接代理或模型可能另行计费。"
          },
          {
            "q": "能离线使用吗？",
            "a": "没有说明。本地模型可完成推理，但文献检索使用在线数据库。"
          },
          {
            "q": "Windows 版成熟了吗？",
            "a": "标注为测试版，需要 Git for Windows。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对想围绕代理跟踪实验的研究者，OpenResearch 是活跃的开源选择。要本地推理请用 OpenCode 加本地服务器，按需关闭分析，并把 Windows 版视为测试版。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README、许可证和提交记录",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — 发布版本与日期",
          "[openresearch.sh](https://openresearch.sh) — 官方网站",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — 隐私政策"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
          "[Kady](/zh/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/zh/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)",
          "[本地 AI 软件目录](/zh/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة OpenResearch: من وكلاء برمجة إلى وكلاء بحث",
    "seoTitle": "مراجعة OpenResearch: من وكلاء برمجة إلى وكلاء بحث",
    "intro": "OpenResearch تطبيق سطح مكتب وسطر أوامر برخصة MIT من alphaXiv يشغّل وكلاء البرمجة كوكلاء بحث: يقرؤون الأدبيات ويضعون الفرضيات وينفّذون التجارب. صدر الإصدار 0.3.0 في 22 ديسمبر 2026 وآخر تحديث للشيفرة في 1 يناير 2027.",
    "metaDescription": "OpenResearch بيئة وكلاء بحث مجانية برخصة MIT من alphaXiv. النماذج المحلية تعمل عبر OpenCode، وتحليلات الاستخدام مفعّلة ويمكن إيقافها.",
    "twitterDescription": "OpenResearch بيئة وكلاء بحث مجانية برخصة MIT من alphaXiv. النماذج المحلية تعمل عبر OpenCode، وتحليلات الاستخدام مفعّلة ويمكن إيقافها.",
    "audience": "الباحثون وممارسو تعلّم الآلة الذين يريدون وكيلًا يخطط للتجارب وينفّذها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenResearch",
    "targetKeywords": [
      "مراجعة OpenResearch",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "وكيل بحث بالذكاء الاصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**وفق README، يحوّل OpenResearch وكيل البرمجة الذي تستخدمه إلى وكيل بحث يفتّش الأوراق العلمية ويشغّل التجارب ويحفظ كل نتيجة على جهازك.** **ومع OpenCode يمكنه أيضاً استخدام نموذج محلي عبر LM Studio أو Ollama أو oMLX أو Rapid-MLX أو نقطة وصول خاصة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع OpenResearch استخدام نماذج محلية؟",
        "answer": "نعم عبر OpenCode مع LM Studio أو oMLX أو Rapid-MLX أو Ollama أو نقطة اتصال مخصصة. مع Claude Code أو Codex تذهب طلبات النموذج إلى تلك الشركات.",
        "bullets": [
          "تعمل التجارب محليًا أو عبر SSH أو على خدمات الحوسبة.",
          "يقول المشروع إنه لا يجمع شيفرتك ولا سجلات الوكلاء.",
          "الإصدارات الرسمية ترسل تحليلات يمكنك إيقافها."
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
        "label": "قبل تثبيت OpenResearch",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenResearch؟",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد OpenResearch",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات الواردة في المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "OpenResearch إطار يحوّل وكلاء البرمجة إلى وكلاء بحث ويسجّل التجارب."
          },
          {
            "type": "plain-terms",
            "text": "تطرح سؤالًا بحثيًا على وكيل فيبحث في الأوراق وينفّذ التجارب ويحفظ السجلات على حاسوبك."
          }
        ],
        "items": [
          "الوكلاء: Claude Code وCodex وOpenCode وGrok Build وGoogle Antigravity (كما يذكرها README).",
          "الأدبيات: alphaXiv وbioRxiv وPubMed.",
          "السجلات: التجارب في قاعدة SQL محلية مع السجلات والشيفرة.",
          "الترخيص: MIT؛ والحوسبة المُدارة اختيارية ومدفوعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج OpenResearch عملياً. تعتمد المراجعة على المستودع وملاحظات الإصدار وسياسة الخصوصية، بعد قراءتها في 25 ديسمبر 2026 و1 يناير 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenResearch",
        "content": "**اختر الوكيل أولًا وراجع إعداد التحليلات.**",
        "items": [
          "النماذج المحلية: يوثّقها المشروع لأجل OpenCode؛ استخدم هذا الوكيل إن كان يجب أن يبقى الاستدلال على عتادك.",
          "قيد معروف: بعد الانتقال إلى 0.3.0 لا يمكن العودة إلى 0.2.x وفق [ملاحظات الإصدار](https://github.com/alphaXiv/OpenResearch/releases).",
          "انتبه: ترسل الإصدارات الرسمية تحليلات المنتج وملاحظات الوكيل افتراضيًا؛ أوقفها من الإعدادات أو بالأمر `orx telemetry off`.",
          "مشكلة مُبلّغ عنها: تقول [مشكلة مفتوحة](https://github.com/alphaXiv/OpenResearch/issues/686) إن المحادثات المحذوفة تترك جلسات في قاعدة بيانات الوكيل.",
          "البدائل: انظر المقارنة أدناه."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "ما هو OpenResearch؟",
        "content": [
          "**OpenResearch بيئة حول وكلاء برمجة قائمين وليس نموذجًا بحد ذاته.** يبحث الوكلاء في الأدبيات ويقترحون الفرضيات وينفّذون التجارب وينتجون مخرجات بحثية.",
          "هو مشروع تابع لـ alphaXiv. وتذكر سياسة الخصوصية شركة alphaXiv Inc. العاملة باسم OpenResearch في سان فرانسيسكو."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل تطبيق سطح المكتب لنظامك، وتوجد أيضًا نسخة سطر أوامر.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest) لأجهزة Apple Silicon وIntel، macOS 11 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت `.exe` من الصفحة نفسها، مُدرج كإصدار تجريبي ويتطلب Git for Windows"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "AppImage لمعمارية x86_64 أو arm64 مع glibc 2.35 أو أحدث"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول": "الأمر `orx`؛ ويفتح `orx up` لوحة على 127.0.0.1:4791"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "التطبيق مجاني؛ والحوسبة المُدارة خدمة اختيارية مدفوعة"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "0.3.0 (22 ديسمبر 2026)"
          }
        ],
        "note": "تحتاج إلى وكيل برمجة. الحساب المجاني في الموقع لتحديثات البريد والحوسبة المُدارة."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد OpenResearch",
        "content": [
          "**الترتيب يتبع ملف README.**"
        ],
        "numberedItems": [
          "نزّل تطبيق سطح المكتب لأنظمة macOS أو Windows (تجريبي) أو Linux.",
          "على macOS أو Linux يمكنك تثبيت سطر الأوامر بـ`curl -LsSf https://openresearch.sh/install.sh | sh` ثم تشغيل `orx up`.",
          "يفتح `orx up` لوحة التحكم المحلية على `http://127.0.0.1:4791`.",
          "اختر وكيل البرمجة؛ للنموذج المحلي استخدم OpenCode مع LM Studio أو Ollama أو نقطة أخرى.",
          "أوقف التحليلات وملاحظات الوكيل من الإعدادات أو بـ`orx telemetry off`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**Mac:** ‏macOS 11 أو أحدث.",
          "**Windows:** إصدار تجريبي ويحتاج إلى Git for Windows.",
          "**Linux:** ‏x86_64 أو ARM64 مع glibc 2.35 أو أحدث.",
          "**النماذج:** تعتمد الذاكرة والمعالج الرسومي على النموذج المحلي والتجارب."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المسار",
          "طريقة الاتصال"
        ],
        "rows": [
          {
            "المسار": "LM Studio وOllama",
            "طريقة الاتصال": "عبر OpenCode"
          },
          {
            "المسار": "oMLX وRapid-MLX",
            "طريقة الاتصال": "عبر OpenCode"
          },
          {
            "المسار": "نقطة وصول خاصة",
            "طريقة الاتصال": "عبر OpenCode"
          },
          {
            "المسار": "Claude Code أو Codex",
            "طريقة الاتصال": "تذهب الطلبات إلى هذين المزوّدين"
          }
        ],
        "note": "المصدر: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الواردة في المصادر",
        "content": [
          "**الميزات التالية من المستودع.**"
        ],
        "items": [
          "بحث في الأدبيات عبر alphaXiv وbioRxiv وPubMed.",
          "سجل تجارب في قاعدة محلية مع السجلات والشيفرة والمخرجات.",
          "الحوسبة على جهازك أو عبر SSH أو Slurm أو Kubernetes أو Modal أو Ray أو Tinker أو Hugging Face Jobs.",
          "عرض مكتبي لمراجعة ما فعله الوكلاء والأدلة على النتائج."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**فرضيات مستندة إلى الأدبيات.** يبحث الوكلاء في alphaXiv وbioRxiv وPubMed قبل اقتراح تجربة.",
          "**ذاكرة التجارب.** تُسجَّل كل تجربة في قاعدة SQL محلية مع السجلات والشيفرة والمخرجات.",
          "**حوسبة أكبر.** أرسل التجارب إلى SSH أو Slurm أو Kubernetes أو Modal أو Ray أو Tinker أو Hugging Face Jobs أو الحوسبة المُدارة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقع أن يبقى Claude Code محلياً.** مسار OpenCode وحده يستخدم نموذجاً محلياً، والوكلاء الآخرون يتصلون بمزوّديهم.",
          "**ترك التحليلات مفعّلة دون قصد.** ترسلها الإصدارات الرسمية حتى توقفها.",
          "**الترقية دون تخطيط.** تقول ملاحظات الإصدار إنه لا يمكن الرجوع من 0.3.0 إلى 0.2.x."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المشروع إن المشاريع والمحادثات والتجارب والسجلات تبقى على جهازك وإنه لا يجمع شيفرتك ولا سجلات الوكيل.**",
          "تحليلات الاستخدام مفعّلة افتراضيًا ومرتبطة بمعرّف عشوائي، ويقول المشروع إن الموجّهات ومحتوى الملفات وأسماء المستودعات لا تُجمع. وتغذّي أعداد الرموز والرسائل المجهّلة ترتيبًا عامًا للنماذج. أما الوكلاء السحابيون والحوسبة المُدارة والخدمات البعيدة فترسل البيانات إلى مزوّديها."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "وكيل بحث معمّق يُستضاف ذاتيًا مع استشهادات من الويب وarXiv وPubMed وملفاتك."
          },
          {
            "التطبيق": "[Kady](/ar/power-local-llm/kady-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مساعد بحثي مع Ollama محلي أو نماذج سحابية."
          },
          {
            "التطبيق": "[AIPOCH Open-Science](/ar/power-local-llm/aipoch-open-science-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "بيئة للعمل العلمي مع خيارات نماذج خارجية."
          },
          {
            "التطبيق": "[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "وكيل يكتب تقارير بحثية من مصادر الويب والمصادر المحلية."
          }
        ],
        "note": "لم يُختبر أي منها في مقارنة مع OpenResearch."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenResearch مجاني؟",
            "a": "التطبيق برخصة MIT. الحوسبة المُدارة مدفوعة، وقد يحاسبك الوكيل أو النموذج المتصل بشكل منفصل."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "لا يُذكر ذلك. يتولى النموذج المحلي الاستدلال، لكن البحث في الأدبيات يستخدم قواعد على الإنترنت."
          },
          {
            "q": "هل نسخة Windows جاهزة؟",
            "a": "مُدرجة كإصدار تجريبي وتتطلب Git for Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "OpenResearch خيار مفتوح المصدر ونشط للباحثين الذين يريدون تتبّع تجارب ينفّذها وكيل. للاستدلال المحلي استخدم OpenCode مع خادم محلي، وأوقف التحليلات إن شئت، وتوقّع أن Windows إصدار تجريبي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — ملف README والترخيص وسجل الإيداعات",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — الإصدارات وتواريخها",
          "[openresearch.sh](https://openresearch.sh) — الموقع الرسمي",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — سياسة الخصوصية"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
          "[Kady](/ar/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/ar/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenResearch 리뷰: 코딩 에이전트를 연구 에이전트로",
    "seoTitle": "OpenResearch 리뷰: 코딩 에이전트를 연구 에이전트로",
    "intro": "OpenResearch는 alphaXiv가 MIT 라이선스로 공개한 데스크톱 앱과 명령줄 도구로, 코딩 에이전트를 연구 에이전트로 운용합니다. 문헌을 읽고 가설을 세우며 실험을 실행합니다. 0.3.0 버전은 2026년 12월 22일에 나왔고 코드는 2027년 1월 1일에 마지막으로 갱신되었습니다.",
    "metaDescription": "OpenResearch는 alphaXiv의 무료 MIT 연구 에이전트 작업 공간입니다. 로컬 모델은 OpenCode를 통해 쓰며, 공식 빌드의 사용 분석은 끌 수 있습니다.",
    "twitterDescription": "OpenResearch는 alphaXiv의 무료 MIT 연구 에이전트 작업 공간입니다. 로컬 모델은 OpenCode를 통해 쓰며, 공식 빌드의 사용 분석은 끌 수 있습니다.",
    "audience": "에이전트에게 실험 계획과 실행을 맡기려는 연구자와 머신러닝 실무자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenResearch 리뷰",
    "targetKeywords": [
      "OpenResearch 리뷰",
      "OpenResearch Ollama",
      "OpenResearch alphaXiv",
      "AI 연구 에이전트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**README에 따르면 OpenResearch는 이미 쓰는 코딩 에이전트를 논문을 검색하고 실험을 실행하며 모든 결과를 내 컴퓨터에 기록하는 연구 에이전트로 바꿉니다.** **OpenCode를 쓰면 LM Studio, Ollama, oMLX, Rapid-MLX, 사용자 지정 엔드포인트의 로컬 모델도 사용할 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenResearch에서 로컬 모델을 쓸 수 있습니까?",
        "answer": "예, OpenCode를 통해 LM Studio, oMLX, Rapid-MLX, Ollama 또는 사용자 지정 주소를 씁니다. Claude Code나 Codex는 해당 업체로 모델 호출을 보냅니다.",
        "bullets": [
          "실험은 로컬, SSH, 클러스터나 클라우드에서 실행됩니다.",
          "프로젝트는 코드와 에이전트 기록을 수집하지 않는다고 밝힙니다.",
          "공식 빌드는 끌 수 있는 사용 분석을 보냅니다."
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
        "label": "OpenResearch 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenResearch란?",
        "anchor": "what-is-openresearch"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "OpenResearch 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "공식 자료에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "OpenResearch는 코딩 에이전트를 연구 에이전트로 만들고 실험을 기록하는 틀입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트에게 연구 질문을 주면 논문을 찾고 실험을 돌리며 기록을 컴퓨터에 남깁니다."
          }
        ],
        "items": [
          "에이전트: Claude Code, Codex, OpenCode, Grok Build, Google Antigravity(README 기준).",
          "문헌: alphaXiv, bioRxiv, PubMed.",
          "기록: 로그와 코드를 포함한 실험을 로컬 SQL 데이터베이스에 저장.",
          "라이선스: MIT이며 관리형 컴퓨팅은 선택형 유료."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OpenResearch를 직접 사용해 보지 않았습니다. 이 리뷰는 저장소, 릴리스 노트, 개인정보처리방침(2026년 12월 25일, 2027년 1월 1일 확인)을 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenResearch 설치 전 확인",
        "content": "**먼저 에이전트를 고르고 분석 설정을 확인하십시오.**",
        "items": [
          "로컬 모델: 프로젝트는 OpenCode용으로 안내하므로, 추론을 내 하드웨어에 두려면 이 에이전트를 사용하세요.",
          "알려진 한계: [릴리스 노트](https://github.com/alphaXiv/OpenResearch/releases)에 따르면 0.3.0으로 올린 뒤에는 0.2.x로 되돌릴 수 없습니다.",
          "주의: 공식 빌드는 제품 분석과 에이전트 피드백을 기본으로 보냅니다. 설정이나 `orx telemetry off`로 끌 수 있습니다.",
          "보고된 문제: [열린 이슈](https://github.com/alphaXiv/OpenResearch/issues/686)에는 삭제한 대화가 에이전트 데이터베이스에 세션을 남긴다고 적혀 있습니다.",
          "대안: 아래 비교를 참고하십시오."
        ],
        "note": "2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-openresearch",
        "title": "OpenResearch란?",
        "content": [
          "**OpenResearch는 자체 모델이 아니라 기존 코딩 에이전트를 둘러싼 작업 환경입니다.** 에이전트가 문헌을 찾고 가설을 제안하며 실험을 실행해 연구 산출물을 만듭니다.",
          "alphaXiv의 프로젝트입니다. 개인정보 처리방침에는 OpenResearch라는 이름으로 사업하는 alphaXiv Inc.(샌프란시스코)가 명시되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**운영체제에 맞는 데스크톱 앱을 내려받습니다. 명령줄 버전도 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac",
            "받는 방법": "[OpenResearch.dmg](https://github.com/alphaXiv/OpenResearch/releases/latest), Apple Silicon·Intel, macOS 11 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "같은 페이지의 설치 `.exe`(베타 표기, Git for Windows 필요)"
          },
          {
            "항목": "Linux",
            "받는 방법": "x86_64 또는 arm64 AppImage, glibc 2.35 이상"
          },
          {
            "항목": "명령줄",
            "받는 방법": "명령 `orx`, `orx up`은 127.0.0.1:4791 대시보드를 엽니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[openresearch.sh](https://openresearch.sh)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/alphaXiv/OpenResearch](https://github.com/alphaXiv/OpenResearch) (MIT)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[openresearch.sh/privacy](https://openresearch.sh/privacy)"
          },
          {
            "항목": "가격",
            "받는 방법": "앱은 무료이며 관리형 컴퓨팅은 선택형 유료 서비스"
          },
          {
            "항목": "버전",
            "받는 방법": "0.3.0 (2026년 12월 22일)"
          }
        ],
        "note": "코딩 에이전트가 필요합니다. 사이트의 무료 계정은 이메일 소식과 관리형 컴퓨팅에 씁니다."
      },
      "setup": {
        "id": "setup",
        "title": "OpenResearch 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "macOS, Windows(베타), Linux용 데스크톱 앱을 내려받습니다.",
          "macOS나 Linux에서는 `curl -LsSf https://openresearch.sh/install.sh | sh`로 명령줄을 설치한 뒤 `orx up`을 실행할 수도 있습니다.",
          "`orx up`은 `http://127.0.0.1:4791`의 로컬 대시보드를 엽니다.",
          "코딩 에이전트를 고릅니다. 로컬 모델은 OpenCode에 LM Studio나 Ollama 등을 연결합니다.",
          "설정 또는 `orx telemetry off`로 분석과 에이전트 피드백을 끕니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Mac:** macOS 11 이상.",
          "**Windows:** 베타이며 Git for Windows가 필요합니다.",
          "**Linux:** glibc 2.35 이상의 x86_64 또는 ARM64.",
          "**모델:** 필요한 메모리와 GPU는 로컬 모델과 실험에 따라 다릅니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "경로",
          "연결 방식"
        ],
        "rows": [
          {
            "경로": "LM Studio, Ollama",
            "연결 방식": "OpenCode 사용"
          },
          {
            "경로": "oMLX, Rapid-MLX",
            "연결 방식": "OpenCode 사용"
          },
          {
            "경로": "사용자 지정 엔드포인트",
            "연결 방식": "OpenCode 사용"
          },
          {
            "경로": "Claude Code 또는 Codex",
            "연결 방식": "해당 업체로 전송"
          }
        ],
        "note": "출처: [README](https://github.com/alphaXiv/OpenResearch)."
      },
      "features": {
        "id": "key-features",
        "title": "공식 자료에 나온 기능",
        "content": [
          "**아래 기능은 저장소의 설명입니다.**"
        ],
        "items": [
          "alphaXiv, bioRxiv, PubMed로 문헌 검색.",
          "로그, 코드, 산출물을 포함한 실험 이력을 로컬 DB에 저장.",
          "내 컴퓨터, SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs에서 계산.",
          "에이전트가 한 일과 결과의 근거를 확인하는 데스크톱 화면."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**문헌 기반 가설.** 에이전트가 alphaXiv, bioRxiv, PubMed를 검색한 뒤 실험을 제안합니다.",
          "**실험 기억.** 실행 결과가 로그, 코드, 산출물과 함께 로컬 SQL 데이터베이스에 남습니다.",
          "**더 큰 연산.** SSH, Slurm, Kubernetes, Modal, Ray, Tinker, Hugging Face Jobs, 관리형 연산으로 실험을 보낼 수 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Claude Code도 로컬이라고 생각.** 로컬 모델은 OpenCode 경로만 쓰며 다른 에이전트는 각 업체에 연결합니다.",
          "**분석 전송을 켜 둔 채 잊기.** 공식 빌드는 끄기 전까지 보냅니다.",
          "**준비 없이 업데이트.** 릴리스 노트는 0.3.0에서 0.2.x로 돌아갈 수 없다고 밝힙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 프로젝트, 대화, 실험, 로그가 컴퓨터에 남고 코드와 에이전트 기록을 수집하지 않는다고 밝힙니다.**",
          "사용 분석은 기본으로 켜져 있고 무작위 설치 ID에 연결됩니다. 프롬프트, 파일 내용, 저장소 이름은 수집하지 않는다고 하며, 익명화된 토큰·메시지 수는 공개 모델 순위에 쓰입니다. 클라우드 에이전트와 관리형 컴퓨팅, 원격 서비스는 각 제공업체로 데이터를 보냅니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹, arXiv, PubMed, 내 문서를 인용과 함께 조사하는 셀프 호스팅 연구 에이전트."
          },
          {
            "앱": "[Kady](/ko/power-local-llm/kady-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Ollama나 클라우드 모델을 쓰는 연구 도우미."
          },
          {
            "앱": "[AIPOCH Open-Science](/ko/power-local-llm/aipoch-open-science-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "외부 모델을 선택할 수 있는 과학 연구 작업 환경."
          },
          {
            "앱": "[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "웹과 로컬 자료로 연구 보고서를 작성하는 에이전트."
          }
        ],
        "note": "OpenResearch와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenResearch는 무료입니까?",
            "a": "앱은 MIT 라이선스입니다. 관리형 컴퓨팅은 유료이고 연결한 에이전트나 모델은 별도 요금이 있을 수 있습니다."
          },
          {
            "q": "오프라인에서 동작합니까?",
            "a": "안내가 없습니다. 로컬 모델이 추론을 맡지만 문헌 검색은 온라인 데이터베이스를 사용합니다."
          },
          {
            "q": "Windows판은 완성되었습니까?",
            "a": "베타로 표기되어 있고 Git for Windows가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "에이전트의 실험을 추적하려는 연구자에게 OpenResearch는 활발한 오픈소스 선택지입니다. 로컬 추론에는 OpenCode와 로컬 서버를 쓰고, 원하면 분석을 끄며, Windows는 베타로 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/alphaXiv/OpenResearch) — README, 라이선스, 커밋 기록",
          "[Releases](https://github.com/alphaXiv/OpenResearch/releases) — 릴리스, 버전, 날짜",
          "[openresearch.sh](https://openresearch.sh) — 공식 웹사이트",
          "[openresearch.sh/privacy](https://openresearch.sh/privacy) — 개인정보 처리방침"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
          "[Kady](/ko/power-local-llm/kady-review)",
          "[AIPOCH Open-Science](/ko/power-local-llm/aipoch-open-science-review)",
          "[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
